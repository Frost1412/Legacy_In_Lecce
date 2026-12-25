import io
import json
import os
import tempfile
import unittest
import zipfile
from unittest import mock

import app as learning_app
import backup
import import_bridge

SESSION = "a" * 32
HEADERS = {"X-Codex-Action": "backup"}


def lesson(lesson_id="bai-1", **changes):
    return {
        "id": lesson_id, "title": "Phối cảnh", "tags": ["Toán"], "gemini_url": "", "gemini_anchor": "",
        "content": "Nội dung gốc", "notes": "Ghi chú gốc", "attachments": [], "chat_history": [],
        "study_sections": [], "completed": False, "pinned": False,
        "created_at": "2026-12-01T10:00:00+01:00", "updated_at": "2026-12-01T10:00:00+01:00", **changes,
    }


class DataSafetyCase(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.use_install("mot", [lesson()])

    def use_install(self, name, lessons, **config):
        """Point the app at a separate, isolated installation."""
        root = os.path.join(self.temp.name, name)
        data = os.path.join(root, "data")
        os.makedirs(os.path.join(data, "uploads"))
        patcher = mock.patch.multiple(
            learning_app,
            DATA_DIR=data,
            DATA_FILE=os.path.join(data, "study_notes.json"),
            UPLOAD_DIR=os.path.join(data, "uploads"),
            FILE_STUDY_DIR=os.path.join(data, "file_study_sessions"),
            CONFIG_FILE=os.path.join(root, "config.json"),
            LEGACY_DATA_FILE=os.path.join(root, "none.json"),
            LEGACY_UPLOAD_DIR=os.path.join(root, "none"),
            ROMANTIC_PHOTO_PATH=os.path.join(root, "static", "photo.jpg"),
        )
        patcher.start()
        self.addCleanup(patcher.stop)
        self.data = data
        self.write("study_notes.json", json.dumps(lessons))
        with open(os.path.join(root, "config.json"), "w", encoding="utf-8") as file:
            json.dump({"subjects": ["Toán", "Python"], **config}, file)
        self.client = learning_app.app.test_client()

    def write(self, relative, content):
        path = os.path.join(self.data, *relative.split("/"))
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "wb") as file:
            file.write(content if isinstance(content, bytes) else content.encode("utf-8"))

    def read(self, relative):
        with open(os.path.join(self.data, *relative.split("/")), "rb") as file:
            return file.read()

    def lessons(self):
        return json.loads(self.read("study_notes.json"))

    def snapshot(self):
        """Every file under data/ except the safety copies."""
        found = {}
        for folder, _dirs, names in os.walk(self.data):
            for name in names:
                relative = os.path.relpath(os.path.join(folder, name), self.data).replace(os.sep, "/")
                if not relative.startswith("backups/"):
                    found[relative] = self.read(relative)
        return found


class ConcurrentEditTests(DataSafetyCase):
    def save(self, base, **mine):
        return self.client.put("/api/lessons/bai-1", json={**base, **mine, "base": base})

    def test_edits_to_different_fields_in_two_tabs_are_merged(self):
        base = lesson()
        self.assertEqual(self.save(base, content="Nội dung từ tab A").status_code, 200)
        response = self.save(base, notes="Ghi chú từ tab B")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.get_json()["kept_fields"], ["content"])
        stored = self.lessons()[0]
        self.assertEqual((stored["content"], stored["notes"]), ("Nội dung từ tab A", "Ghi chú từ tab B"))
        self.assertNotIn("kept_fields", stored)

    def test_same_field_conflict_changes_nothing_and_returns_both_sides(self):
        base = lesson()
        self.save(base, content="Bản A")
        before = self.lessons()
        response = self.save(base, content="Bản B", notes="Ghi chú B")
        self.assertEqual(response.status_code, 409)
        body = response.get_json()
        self.assertEqual(body["conflict_fields"], ["content"])
        self.assertEqual(body["lesson"]["content"], "Bản A")
        self.assertEqual(self.lessons(), before)

    def test_browser_line_breaks_and_tag_order_are_not_edits(self):
        self.write("study_notes.json", json.dumps([lesson(content="Dòng 1\r\nDòng 2", tags=["Toán", "Python"])]))
        base = self.lessons()[0]
        response = self.save(base, content="Dòng 1\nDòng 2", tags=["Python", "Toán"], notes="Mới")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(self.lessons()[0]["content"], "Dòng 1\r\nDòng 2")
        self.assertEqual(self.lessons()[0]["notes"], "Mới")

    def test_update_without_base_still_overwrites(self):
        response = self.client.put("/api/lessons/bai-1", json={"title": "Mới", "tags": ["Toán"], "content": "X"})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(self.lessons()[0]["content"], "X")


class CreateRetryTests(DataSafetyCase):
    payload = {"title": "Bài mới", "tags": ["Toán"], "content": "A", "client_request_id": "12345678-abcd"}

    def test_retry_returns_the_same_lesson(self):
        first = self.client.post("/api/lessons", json=self.payload)
        again = self.client.post("/api/lessons", json=self.payload)
        self.assertEqual((first.status_code, again.status_code), (201, 200))
        self.assertEqual(first.get_json()["id"], again.get_json()["id"])
        self.assertEqual(len(self.lessons()), 2)

    def test_retry_with_more_text_updates_the_untouched_lesson(self):
        first = self.client.post("/api/lessons", json=self.payload).get_json()
        again = self.client.post("/api/lessons", json={**self.payload, "content": "A và B"}).get_json()
        self.assertEqual(again["id"], first["id"])
        self.assertEqual(self.lessons()[0]["content"], "A và B")

    def test_retry_never_overwrites_a_lesson_edited_since(self):
        first = self.client.post("/api/lessons", json=self.payload).get_json()
        stored = self.lessons()
        stored[0].update(content="Đã sửa ở nơi khác", updated_at="2030-01-01T00:00:00+00:00")
        self.write("study_notes.json", json.dumps(stored))
        again = self.client.post("/api/lessons", json={**self.payload, "content": "Khác"}).get_json()
        self.assertNotEqual(again["id"], first["id"])
        self.assertEqual({item["content"] for item in self.lessons()[:2]}, {"Đã sửa ở nơi khác", "Khác"})


class ImportStatusTests(DataSafetyCase):
    def test_status_follows_the_review_without_returning_content(self):
        import_bridge._pairing_codes.clear()
        origin = {"Origin": "extension://abcdefabcdefabcdefabcdefabcdefab"}
        code = self.client.post("/api/v1/pairing/code").get_json()["code"]
        token = self.client.post("/api/v1/pairing/exchange", json={"code": code}, headers=origin).get_json()["token"]
        auth = {**origin, "Authorization": f"Bearer {token}"}
        import_id = self.client.post("/api/v1/imports", headers=auth, json={
            "schema_version": 1, "source": "gemini", "mode": "single", "title": "T", "responses": [{"text": "bí mật"}],
        }).get_json()["import_id"]
        url = f"/api/v1/imports/{import_id}"

        self.assertEqual(self.client.get(f"{url}/status", headers=origin).status_code, 401)
        pending = self.client.get(f"{url}/status", headers=auth)
        self.assertEqual(pending.get_json()["status"], "pending")
        self.assertNotIn("bí mật", pending.get_data(as_text=True))
        self.client.get(url)
        self.assertEqual(self.client.get(f"{url}/status", headers=auth).get_json()["status"], "opened")
        self.client.post(f"{url}/complete", json={"lesson_id": "bai-1"})
        done = self.client.get(f"{url}/status", headers=auth).get_json()
        self.assertEqual((done["status"], done["lesson_id"]), ("completed", "bai-1"))
        missing = self.client.get("/api/v1/imports/khong-ton-tai/status", headers=auth)
        self.assertEqual(missing.get_json()["status"], "missing")


class FocusTimerTests(DataSafetyCase):
    def test_a_run_finished_in_several_tabs_counts_once(self):
        def finish(**kwargs):
            return self.client.post("/api/stats/pomodoro", **kwargs).get_json()["pomodoro_sessions"]

        self.assertEqual([finish(json={"run_id": "a"}), finish(json={"run_id": "a"}), finish(json={"run_id": "b"})], [1, 1, 2])
        self.assertEqual([finish(), finish(), finish(json=["b"])], [3, 4, 5])


class PersonalPhotoTests(DataSafetyCase):
    def test_new_photo_is_kept_in_the_ignored_data_folder(self):
        response = self.client.post("/api/romantic-photo", data={"file": (io.BytesIO(b"anh moi"), "a.jpg")})
        self.assertEqual(response.status_code, 200)
        self.assertEqual(self.read("romantic-photo.jpg"), b"anh moi")
        self.assertFalse(os.path.exists(learning_app.ROMANTIC_PHOTO_PATH))
        with self.client.get("/api/romantic-photo") as served:
            self.assertEqual(served.data, b"anh moi")


class BackupTests(DataSafetyCase):
    def setUp(self):
        super().setUp()
        self.full_lesson = lesson(
            attachments=[{"id": "tep1", "filename": "Bài đọc.txt", "stored_name": "tep1_bai.txt",
                          "size": 7, "mime_type": "text/plain", "uploaded_at": ""}],
            file_study={"session_id": SESSION, "attachment_id": "tep1", "topic": "T",
                        "questions": [{"id": "q1", "question": "?", "options": ["a", "b", "c", "d"]}], "result": None},
        )
        self.use_install("day-du", [self.full_lesson], gemini_api_key="KHOA-BI-MAT",
                         bridge_tokens=[{"id": "t", "token_hash": "BAM-BI-MAT"}], pomodoro_sessions=4)
        self.write("uploads/bai-1/tep1_bai.txt", "tài liệu")
        self.write(f"file_study_sessions/{SESSION}.json", json.dumps({
            "lesson_id": "bai-1", "attachment_id": "tep1",
            "questions": [{"id": "q1", "correct_index": 2, "explanation": "vì thế"}],
        }))
        self.write("gemini_imports/images/0123456789abcdef.png", b"png")
        self.write("codex-cover-portrait.webp", b"bia")

    def download(self):
        with self.client.get("/api/backup") as response:
            self.assertEqual(response.status_code, 200)
            self.assertEqual(int(response.headers["Content-Length"]), len(response.data))
            return response.data

    def send(self, action, content, headers=HEADERS, name="goi.zip"):
        return self.client.post(
            f"/api/backup/{action}", data={"file": (io.BytesIO(content), name)}, headers=headers,
        )

    def repack(self, package, **changes):
        """Copy a package, replacing or adding entries."""
        output = io.BytesIO()
        with zipfile.ZipFile(io.BytesIO(package)) as source, zipfile.ZipFile(output, "w") as target:
            for name in source.namelist():
                if name not in changes:
                    target.writestr(name, source.read(name))
            for name, content in changes.items():
                target.writestr(name, content)
        return output.getvalue()

    def test_package_has_everything_except_secrets(self):
        package = self.download()
        with zipfile.ZipFile(io.BytesIO(package)) as archive:
            self.assertEqual(set(archive.namelist()), {
                "manifest.json", "study_notes.json", "settings.json", "uploads/bai-1/tep1_bai.txt",
                f"file_study_sessions/{SESSION}.json", "gemini_imports/images/0123456789abcdef.png",
                "photos/codex-cover-portrait.webp",
            })
            everything = b"".join(archive.read(name) for name in archive.namelist())
        self.assertNotIn(b"BI-MAT", everything)

    def test_restores_into_an_empty_install_and_the_study_works(self):
        package = self.download()
        self.use_install("trong", [], gemini_api_key="KHOA-MAY-MOI")
        summary = self.send("inspect", package).get_json()
        self.assertEqual((summary["lessons"], summary["attachments"], summary["missing_attachments"]), (1, 1, 0))
        self.assertEqual(self.lessons(), [])

        response = self.send("restore", package)
        self.assertEqual(response.status_code, 200, response.get_json())
        with self.client.get("/api/lessons/bai-1/attachments/tep1") as attachment:
            self.assertEqual(attachment.data.decode("utf-8"), "tài liệu")
        graded = self.client.post(
            "/api/lessons/bai-1/file-study/grade", json={"session_id": SESSION, "answers": {"q1": 2}},
        )
        self.assertEqual(graded.status_code, 200, graded.get_json())
        config = learning_app._read_config()
        self.assertEqual((config["gemini_api_key"], config["pomodoro_sessions"]), ("KHOA-MAY-MOI", 4))
        self.assertEqual(self.read("gemini_imports/images/0123456789abcdef.png"), b"png")
        self.assertFalse([name for name in os.listdir(self.data) if name.startswith(".restore-")])

    def test_safety_copy_can_undo_a_restore(self):
        package = self.download()
        self.use_install("khac", [lesson("bai-cu", title="Bài cũ")])
        self.write("uploads/bai-cu/cu.txt", "cũ")
        before = self.snapshot()
        name = self.send("restore", package).get_json()["safety_copy"]
        self.assertEqual([item["id"] for item in self.lessons()], ["bai-1"])
        self.assertEqual(self.send("restore", self.read(f"backups/{name}")).status_code, 200)
        self.assertEqual([item["id"] for item in self.lessons()], ["bai-cu"])
        self.assertEqual(self.read("uploads/bai-cu/cu.txt"), before["uploads/bai-cu/cu.txt"])

    def test_failure_midway_rolls_everything_back(self):
        package = self.download()
        self.use_install("loi", [lesson("bai-cu", title="Bài cũ")], pomodoro_sessions=9)
        self.write("uploads/bai-cu/cu.txt", "cũ")
        self.write("codex-cover-portrait.webp", b"bia cu")
        before = self.snapshot()
        with mock.patch.object(learning_app.json, "dump", self._dump_failing_on_config()):
            with mock.patch.object(learning_app.app.logger, "exception"):
                response = self.send("restore", package)
        self.assertEqual(response.status_code, 500)
        after = self.snapshot()
        self.assertEqual(json.loads(after.pop("study_notes.json"))[0]["title"],
                         json.loads(before.pop("study_notes.json"))[0]["title"])
        self.assertEqual(after, before)
        self.assertEqual(learning_app._read_config()["pomodoro_sessions"], 9)

    @staticmethod
    def _dump_failing_on_config():
        real_dump, failed = json.dump, []

        def dump(value, *args, **kwargs):
            if isinstance(value, dict) and "bridge_tokens" in value and not failed:
                failed.append(True)
                raise OSError("đĩa đầy")
            return real_dump(value, *args, **kwargs)
        return dump

    def test_unsafe_or_damaged_packages_change_nothing(self):
        package = self.download()
        bad_name = lesson(attachments=[{"id": "x", "filename": "x", "stored_name": "../../config.json"}])
        flipped = bytearray(self.repack(package, **{"uploads/bai-1/tep1_bai.txt": b"Z" * 400}))
        flipped[flipped.index(b"Z" * 400) + 5] ^= 1
        cases = {
            "path traversal": self.repack(package, **{"uploads/../../x.txt": b"x"}),
            "device name": self.repack(package, **{"uploads/bai-1/nul.txt": b"x"}),
            "stored name": self.repack(package, **{"study_notes.json": json.dumps([bad_name])}),
            "duplicate id": self.repack(package, **{"study_notes.json": json.dumps([lesson(), lesson()])}),
            "newer version": self.repack(package, **{"manifest.json": json.dumps({"format": backup.BACKUP_FORMAT, "version": 99})}),
            "other zip": self.repack(package, **{"manifest.json": "{}"}),
            "truncated": package[: len(package) // 2],
            "bad checksum": bytes(flipped),
            "plain text": b"khong phai goi",
        }
        self.use_install("giu-nguyen", [lesson("bai-cu")])
        before = self.snapshot()
        for label, content in cases.items():
            with self.subTest(label), mock.patch.object(learning_app.app.logger, "warning"):
                self.assertEqual(self.send("restore", content).status_code, 400)
                self.assertEqual(self.snapshot(), before)

    def test_other_websites_cannot_trigger_a_restore(self):
        package = self.download()
        before = self.snapshot()
        self.assertEqual(self.send("restore", package, headers={}).status_code, 403)
        foreign = {**HEADERS, "Origin": "https://example.com"}
        self.assertEqual(self.send("restore", package, headers=foreign).status_code, 403)
        self.assertEqual(self.snapshot(), before)

    def test_older_json_export_replaces_lessons_and_keeps_files(self):
        exported = json.dumps([lesson(title="Từ bản JSON", tags=["Môn chưa có"])]).encode("utf-8")
        self.assertEqual(self.send("inspect", exported, name="b.json").get_json()["kind"], "lessons")
        self.assertEqual(self.send("restore", exported, name="b.json").status_code, 200)
        self.assertEqual(self.lessons()[0]["title"], "Từ bản JSON")
        self.assertEqual(self.read("uploads/bai-1/tep1_bai.txt").decode("utf-8"), "tài liệu")
        self.assertIn("Môn chưa có", learning_app._read_config()["subjects"])

    def test_large_package_is_not_blocked_by_the_attachment_limit(self):
        self.write("uploads/bai-1/tep1_bai.txt", os.urandom(26 * 1024 * 1024))
        self.assertEqual(self.send("inspect", self.download()).status_code, 200)


if __name__ == "__main__":
    unittest.main()
