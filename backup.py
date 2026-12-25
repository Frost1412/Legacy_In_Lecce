"""Whole-study backup and restore.

A backup is a zip holding lessons, attachments, file-study answer keys, imported images, the two
personal cover photos and the non-secret settings. The Gemini key and the browser pairing tokens are
never written to it. Restoring validates the whole package first, writes a safety copy of the current
study, then swaps everything in and rolls back if any step fails.
"""
import json
import os
import re
import shutil
import tempfile
import threading
import time
import urllib.parse
import uuid
import zipfile
from datetime import datetime, timezone

from flask import Blueprint, jsonify, request, send_file

import review_schedule

BACKUP_FORMAT = "codex-regia-backup"
BACKUP_VERSION = 1
MAX_UPLOAD_BYTES = 2 * 1024 * 1024 * 1024
MAX_UNPACKED_BYTES = 4 * 1024 * 1024 * 1024
MAX_JSON_BYTES = 256 * 1024 * 1024
MAX_ENTRIES = 50_000
COPY_CHUNK = 1024 * 1024

SAFE_SETTINGS = (
    "subjects", "pomodoro_sessions", "last_lesson_id", "last_scroll",
    "lesson_bookmarks", "gemini_model", "default_gemini_url",
)
PHOTO_NAMES = ("codex-cover-portrait.webp", "romantic-photo.jpg")

_ID_RE = re.compile(r"[A-Za-z0-9_-]{1,64}")
_SEGMENT_RE = re.compile(r"[A-Za-z0-9_-][A-Za-z0-9_.-]{0,254}")
_SESSION_RE = re.compile(r"[0-9a-f]{32}")
_ENTRY_RES = (
    re.compile(r"uploads/[^/]+/[^/]+"),
    re.compile(r"file_study_sessions/[0-9a-f]{32}\.json"),
    re.compile(r"gemini_imports/images/[a-f0-9]{16,64}\.(?:png|jpg|jpeg|webp|gif)"),
    re.compile(r"photos/(?:codex-cover-portrait\.webp|romantic-photo\.jpg)"),
)
_WINDOWS_DEVICE_RE = re.compile(r"(?:con|prn|aux|nul|com\d|lpt\d)(?:\..*)?", re.IGNORECASE)

_restore_lock = threading.Lock()


class BackupError(ValueError):
    """The package cannot be used; the message is shown to the user."""


def _safe_segment(name) -> bool:
    return (
        isinstance(name, str)
        and bool(_SEGMENT_RE.fullmatch(name))
        and not name.endswith(".")
        and not _WINDOWS_DEVICE_RE.fullmatch(name)
    )


def _validate_lessons(raw) -> list[dict]:
    if not isinstance(raw, list):
        raise BackupError("Danh sách bài học trong gói không đúng định dạng.")
    seen = set()
    for index, lesson in enumerate(raw, start=1):
        where = f"Bài thứ {index}"
        if not isinstance(lesson, dict):
            raise BackupError(f"{where} không đúng định dạng.")
        lesson_id = lesson.get("id")
        if not isinstance(lesson_id, str) or not _ID_RE.fullmatch(lesson_id) or lesson_id in seen:
            raise BackupError(f"{where} có mã bài không hợp lệ hoặc bị trùng.")
        seen.add(lesson_id)
        if not isinstance(lesson.get("title"), str) or not lesson["title"].strip():
            raise BackupError(f"{where} không có tiêu đề.")
        for field in ("content", "notes", "gemini_url", "gemini_anchor"):
            if not isinstance(lesson.get(field, ""), str):
                raise BackupError(f"{where} có trường “{field}” không hợp lệ.")
        tags = lesson.get("tags", [])
        if not isinstance(tags, list) or not all(isinstance(tag, str) for tag in tags):
            raise BackupError(f"{where} có danh sách môn không hợp lệ.")
        attachments = lesson.get("attachments", [])
        if not isinstance(attachments, list):
            raise BackupError(f"{where} có danh sách tệp không hợp lệ.")
        for attachment in attachments:
            if (
                not isinstance(attachment, dict)
                or not _safe_segment(attachment.get("stored_name"))
                or not isinstance(attachment.get("id"), str)
                or not isinstance(attachment.get("filename"), str)
            ):
                raise BackupError(f"{where} có tệp đính kèm không hợp lệ.")
        for field in ("study_sections", "chat_history"):
            if not isinstance(lesson.get(field, []), list):
                raise BackupError(f"{where} có trường “{field}” không hợp lệ.")
        study = lesson.get("file_study")
        if study is not None and (
            not isinstance(study, dict) or not _SESSION_RE.fullmatch(str(study.get("session_id", "")))
        ):
            raise BackupError(f"{where} có phiên Học từ file không hợp lệ.")
        if not isinstance(lesson.get("lesson_quiz") or {}, dict):
            raise BackupError(f"{where} có bộ câu hỏi không hợp lệ.")
        review = review_schedule.clean(lesson.pop("review", None))
        if review:
            lesson["review"] = review
    return raw


def _clean_settings(raw) -> dict:
    """Keep only known, well-typed, non-secret settings."""
    if not isinstance(raw, dict):
        return {}
    clean = {}
    for key in SAFE_SETTINGS:
        value = raw.get(key)
        if key == "subjects":
            if isinstance(value, list) and all(isinstance(item, str) for item in value):
                clean[key] = value
        elif key == "lesson_bookmarks":
            if isinstance(value, dict):
                clean[key] = {
                    str(lesson_id): max(0, scroll) for lesson_id, scroll in value.items()
                    if isinstance(scroll, int) and not isinstance(scroll, bool)
                }
        elif key in {"pomodoro_sessions", "last_scroll"}:
            if isinstance(value, int) and not isinstance(value, bool):
                clean[key] = max(0, value)
        elif isinstance(value, str):
            clean[key] = value
    return clean


def _load_json(archive: zipfile.ZipFile, name: str):
    if archive.getinfo(name).file_size > MAX_JSON_BYTES:
        raise BackupError(f"{name} trong gói quá lớn.")
    try:
        return json.loads(archive.read(name).decode("utf-8-sig"))
    except (ValueError, UnicodeDecodeError) as exc:
        raise BackupError(f"Không đọc được {name} trong gói.") from exc


class Package:
    """A validated backup: either the full zip or the older lessons-only JSON export."""

    def __init__(self, stream):
        self.archive = None
        self.settings: dict = {}
        self.entries: list[str] = []
        self.ignored = 0
        self.created_at = ""
        stream.seek(0)
        head = stream.read(4)
        stream.seek(0)
        if head.startswith(b"PK"):
            self.kind = "full"
            self._open_zip(stream)
        else:
            self.kind = "lessons"
            raw = stream.read(MAX_JSON_BYTES + 1)
            if len(raw) > MAX_JSON_BYTES:
                raise BackupError("Tệp JSON quá lớn.")
            try:
                data = json.loads(raw.decode("utf-8-sig"))
            except (ValueError, UnicodeDecodeError) as exc:
                raise BackupError("Đây không phải gói sao lưu Codex Regia hoặc tệp bài học JSON.") from exc
            self.lessons = _validate_lessons(data)

    def _open_zip(self, stream) -> None:
        try:
            self.archive = zipfile.ZipFile(stream)
        except zipfile.BadZipFile as exc:
            raise BackupError("Tệp .zip bị hỏng hoặc chưa tải xong.") from exc
        infos = [info for info in self.archive.infolist() if not info.is_dir()]
        names = [info.filename for info in infos]
        if len(infos) > MAX_ENTRIES or sum(info.file_size for info in infos) > MAX_UNPACKED_BYTES:
            raise BackupError("Gói sao lưu vượt quá giới hạn kích thước.")
        if len({name.casefold() for name in names}) != len(names):
            raise BackupError("Gói sao lưu có tệp bị trùng tên.")
        if "manifest.json" not in names or "study_notes.json" not in names:
            raise BackupError("Tệp .zip này không phải gói sao lưu Codex Regia.")
        manifest = _load_json(self.archive, "manifest.json")
        if not isinstance(manifest, dict) or manifest.get("format") != BACKUP_FORMAT:
            raise BackupError("Tệp .zip này không phải gói sao lưu Codex Regia.")
        if manifest.get("version") != BACKUP_VERSION:
            raise BackupError("Gói này được tạo bởi phiên bản Codex Regia khác nên chưa khôi phục được.")
        self.created_at = str(manifest.get("created_at", ""))[:40]
        self.lessons = _validate_lessons(_load_json(self.archive, "study_notes.json"))
        if "settings.json" in names:
            self.settings = _clean_settings(_load_json(self.archive, "settings.json"))
        for name in names:
            if name in {"manifest.json", "study_notes.json", "settings.json"}:
                continue
            if "\\" in name or ".." in name.split("/") or name.startswith("/") or ":" in name:
                raise BackupError("Gói sao lưu chứa đường dẫn không an toàn.")
            if not any(pattern.fullmatch(name) for pattern in _ENTRY_RES):
                self.ignored += 1
                continue
            if name.startswith("uploads/") and not all(_safe_segment(part) for part in name.split("/")[1:]):
                raise BackupError("Gói sao lưu chứa tên tệp không an toàn.")
            self.entries.append(name)

    def attachments(self) -> list[str]:
        return [
            f"uploads/{lesson['id']}/{attachment['stored_name']}"
            for lesson in self.lessons for attachment in lesson.get("attachments", [])
        ]

    def count(self, prefix: str) -> int:
        return sum(name.startswith(prefix) for name in self.entries)

    def extract(self, staging: str) -> None:
        written = 0
        for name in self.entries:
            target = os.path.join(staging, *name.split("/"))
            os.makedirs(os.path.dirname(target), exist_ok=True)
            with self.archive.open(name) as source, open(target, "wb") as output:
                while chunk := source.read(COPY_CHUNK):
                    written += len(chunk)
                    if written > MAX_UNPACKED_BYTES:
                        raise BackupError("Gói sao lưu vượt quá giới hạn kích thước.")
                    output.write(chunk)


def register_backup(app, *, get_paths, read_config, write_config, read_lessons, write_lessons, file_lock):
    bp = Blueprint("backup", __name__)

    def _write_archive(output) -> dict:
        """Write the current study into an open binary file and return its manifest."""
        paths = get_paths()
        with file_lock:
            lessons = read_lessons()
            files: list[tuple[str, str]] = []
            for lesson_dir in sorted(_listdir(paths["uploads"])):
                full_dir = os.path.join(paths["uploads"], lesson_dir)
                if _safe_segment(lesson_dir) and os.path.isdir(full_dir):
                    files += [
                        (f"uploads/{lesson_dir}/{name}", os.path.join(full_dir, name))
                        for name in sorted(_listdir(full_dir))
                        if _safe_segment(name) and os.path.isfile(os.path.join(full_dir, name))
                    ]
            images_dir = os.path.join(paths["data"], "gemini_imports", "images")
            for prefix, folder in (("file_study_sessions", paths["file_study"]), ("gemini_imports/images", images_dir)):
                for name in sorted(_listdir(folder)):
                    entry = f"{prefix}/{name}"
                    if any(pattern.fullmatch(entry) for pattern in _ENTRY_RES):
                        files.append((entry, os.path.join(folder, name)))
            for name in PHOTO_NAMES:
                source = os.path.join(paths["data"], name)
                if name == "romantic-photo.jpg" and not os.path.isfile(source):
                    source = paths["legacy_photo"]
                if os.path.isfile(source):
                    files.append((f"photos/{name}", source))

            stored = {entry for entry, _source in files}
            wanted = [
                f"uploads/{lesson.get('id')}/{attachment.get('stored_name')}"
                for lesson in lessons for attachment in lesson.get("attachments", [])
            ]
            manifest = {
                "format": BACKUP_FORMAT,
                "version": BACKUP_VERSION,
                "created_at": datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds"),
                "lessons": len(lessons),
                "attachments": len(wanted),
                "missing_attachments": [entry for entry in wanted if entry not in stored],
            }
            settings = _clean_settings(read_config())
            with zipfile.ZipFile(output, "w", zipfile.ZIP_DEFLATED) as archive:
                archive.writestr("manifest.json", json.dumps(manifest, ensure_ascii=False, indent=2))
                archive.writestr("study_notes.json", json.dumps(lessons, ensure_ascii=False, indent=2))
                archive.writestr("settings.json", json.dumps(settings, ensure_ascii=False, indent=2))
                for entry, source in files:
                    archive.write(source, entry)
        return manifest

    def _summary(package: Package) -> dict:
        paths = get_paths()
        wanted = package.attachments()
        available = set(package.entries)
        if package.kind == "lessons":
            available = {
                entry for entry in wanted
                if os.path.isfile(os.path.join(paths["uploads"], *entry.split("/")[1:]))
            }
        current = read_lessons()
        return {
            "kind": package.kind,
            "created_at": package.created_at,
            "lessons": len(package.lessons),
            "titles": [lesson["title"][:160] for lesson in package.lessons[:6]],
            "attachments": len(wanted),
            "missing_attachments": sum(entry not in available for entry in wanted),
            "file_study_sessions": package.count("file_study_sessions/"),
            "images": package.count("gemini_imports/images/"),
            "photos": package.count("photos/"),
            "ignored": package.ignored,
            "current": {
                "lessons": len(current),
                "attachments": sum(len(lesson.get("attachments", [])) for lesson in current),
            },
        }

    def _apply(package: Package) -> str:
        """Swap the package in. Returns the safety copy's file name."""
        paths = get_paths()
        os.makedirs(paths["data"], exist_ok=True)
        staging = os.path.join(paths["data"], f".restore-{uuid.uuid4().hex[:8]}")
        retired = os.path.join(staging, "_retired")
        os.makedirs(retired)
        undo: list = []
        undo_failed = False
        try:
            package.extract(staging)
            with file_lock:
                safety_dir = os.path.join(paths["data"], "backups")
                os.makedirs(safety_dir, exist_ok=True)
                safety_name = f"truoc-khoi-phuc-{datetime.now():%Y%m%d-%H%M%S}-{uuid.uuid4().hex[:4]}.zip"
                with open(os.path.join(safety_dir, safety_name), "xb") as output:
                    _write_archive(output)
                previous_lessons = read_lessons()
                previous_config = read_config()
                try:
                    if package.kind == "full":
                        for key, folder in (("uploads", "uploads"), ("file_study", "file_study_sessions")):
                            fresh = os.path.join(staging, folder)
                            os.makedirs(fresh, exist_ok=True)
                            _swap(paths[key], fresh, os.path.join(retired, folder), undo)
                        for name in PHOTO_NAMES:
                            fresh = os.path.join(staging, "photos", name)
                            if os.path.isfile(fresh):
                                _swap(os.path.join(paths["data"], name), fresh, os.path.join(retired, name), undo)
                        # Image names are content hashes, so adding the missing ones cannot replace anything.
                        fresh_images = os.path.join(staging, "gemini_imports", "images")
                        images_dir = os.path.join(paths["data"], "gemini_imports", "images")
                        for name in _listdir(fresh_images):
                            os.makedirs(images_dir, exist_ok=True)
                            target = os.path.join(images_dir, name)
                            if not os.path.exists(target):
                                undo.append(lambda path=target: os.path.exists(path) and os.remove(path))
                                shutil.copyfile(os.path.join(fresh_images, name), target)

                    undo.append(lambda: write_lessons(previous_lessons))
                    write_lessons(package.lessons)
                    undo.append(lambda: write_config(previous_config))
                    write_config(_restored_config(previous_config, package))
                except Exception:
                    for step in reversed(undo):
                        try:
                            step()
                        except OSError:
                            undo_failed = True
                            app.logger.exception("Could not undo a restore step; safety copy: %s", safety_name)
                    raise
            return safety_name
        finally:
            # After a failed undo this folder may hold the only live copy of the previous files.
            if not undo_failed:
                shutil.rmtree(staging, ignore_errors=True)

    def _restored_config(current: dict, package: Package) -> dict:
        config = {**current, **package.settings}
        subjects, seen = [], set()
        lesson_tags = [tag for lesson in package.lessons for tag in lesson.get("tags", [])]
        for subject in [*config.get("subjects", []), *lesson_tags]:
            name = subject.strip()
            if name and name.casefold() not in seen:
                seen.add(name.casefold())
                subjects.append(name)
        config["subjects"] = subjects
        return config

    def _refuse_foreign_request():
        """Restoring replaces everything, so another site must not be able to trigger it."""
        origin = request.headers.get("Origin", "").strip()
        same_origin = not origin or urllib.parse.urlsplit(origin).netloc == request.host
        if request.headers.get("X-Codex-Action") != "backup" or not same_origin:
            return jsonify({"error": "Chỉ có thể khôi phục từ trang Codex Regia."}), 403
        return None

    def _with_package(action):
        refused = _refuse_foreign_request()
        if refused:
            return refused
        request.max_content_length = MAX_UPLOAD_BYTES
        uploaded = request.files.get("file")
        if not uploaded or not uploaded.filename:
            return jsonify({"error": "Hãy chọn gói sao lưu."}), 400
        try:
            return action(Package(uploaded.stream))
        except BackupError as exc:
            return jsonify({"error": str(exc)}), 400
        except (zipfile.BadZipFile, EOFError, RuntimeError):
            app.logger.warning("Unusable backup package", exc_info=True)
            return jsonify({"error": "Gói sao lưu bị hỏng. Dữ liệu hiện tại vẫn được giữ nguyên."}), 400
        except OSError:
            app.logger.exception("Restore failed")
            return jsonify({
                "error": "Không ghi được dữ liệu, có thể một tệp đang được mở. Dữ liệu hiện tại đã được giữ lại.",
            }), 500

    @bp.route("/api/backup", methods=["GET"])
    def download_backup():
        output = tempfile.TemporaryFile()
        try:
            _write_archive(output)
            size = output.tell()
            output.seek(0)
            response = send_file(
                output,
                mimetype="application/zip",
                as_attachment=True,
                download_name=f"codex-regia-{datetime.now():%Y%m%d-%H%M}.zip",
            )
        except BaseException:
            output.close()
            raise
        response.content_length = size
        response.headers["Cache-Control"] = "no-store"
        return response

    @bp.route("/api/backup/inspect", methods=["POST"])
    def inspect_backup():
        return _with_package(lambda package: (jsonify(_summary(package)), 200))

    @bp.route("/api/backup/restore", methods=["POST"])
    def restore_backup():
        def run(package: Package):
            if not _restore_lock.acquire(blocking=False):
                return jsonify({"error": "Một lượt khôi phục khác đang chạy."}), 409
            try:
                safety_name = _apply(package)
            finally:
                _restore_lock.release()
            return jsonify({"restored": True, "lessons": len(package.lessons), "safety_copy": safety_name}), 200
        return _with_package(run)

    app.register_blueprint(bp)


def _listdir(folder: str) -> list[str]:
    try:
        return os.listdir(folder)
    except FileNotFoundError:
        return []


def _rename(source: str, target: str) -> None:
    """Windows refuses to move a folder while one of its files is open, so wait briefly for downloads."""
    for attempt in range(6):
        try:
            os.rename(source, target)
            return
        except PermissionError:
            if attempt == 5:
                raise
            time.sleep(0.2)


def _swap(current: str, fresh: str, retired: str, undo: list) -> None:
    if os.path.exists(current):
        _rename(current, retired)
        undo.append(lambda: _rename(retired, current))
    os.makedirs(os.path.dirname(current), exist_ok=True)
    _rename(fresh, current)
    undo.append(lambda: _rename(current, fresh))
