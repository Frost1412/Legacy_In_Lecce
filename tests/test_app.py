import io
import json
import os
import sys
import tempfile
import types
import unittest
import zipfile
from unittest import mock

import app as learning_app


class StudySectionTests(unittest.TestCase):
    def test_replace_markdown_section_preserves_unrelated_content_verbatim(self):
        original = (
            "# Bài học\n\nĐoạn mở đầu.\n\n"
            "## Cơ bản\nNội dung gốc.\n\n"
            "## Ứng dụng\nVí dụ cần giữ nguyên.\n"
        )

        updated = learning_app._replace_markdown_section(
            original,
            "Cơ bản",
            "Nội dung được sửa.",
        )

        self.assertEqual(
            updated,
            "# Bài học\n\nĐoạn mở đầu.\n\n"
            "## Cơ bản\nNội dung được sửa.\n\n"
            "## Ứng dụng\nVí dụ cần giữ nguyên.\n",
        )

    def test_insert_into_markdown_section_preserves_unrelated_content_verbatim(self):
        original = (
            "## Cơ bản\nNội dung gốc.\n\n"
            "## Ứng dụng\nVí dụ cần giữ nguyên.\n"
        )

        updated = learning_app._insert_into_markdown_section(
            original,
            "Cơ bản",
            "Bổ sung vào đúng mục.",
        )

        self.assertEqual(
            updated,
            "## Cơ bản\nNội dung gốc.\n\nBổ sung vào đúng mục.\n\n"
            "## Ứng dụng\nVí dụ cần giữ nguyên.\n",
        )

    def test_append_lesson_content_keeps_existing_content_verbatim(self):
        original = "# Bài học\r\n\r\nĐoạn gốc có định dạng riêng.  \r\n"

        updated = learning_app._append_lesson_content(original, "## Phần mới\nBổ sung.")

        self.assertEqual(
            updated,
            "# Bài học\r\n\r\nĐoạn gốc có định dạng riêng.  \r\n\n## Phần mới\nBổ sung.",
        )

    def test_file_study_markdown_normalizes_escaped_line_breaks_outside_code(self):
        markdown = "## Quy tắc\\nGiải thích\\n```python\\nprint('x')\\n```"

        self.assertEqual(
            learning_app._normalize_file_study_markdown(markdown),
            "## Quy tắc\nGiải thích\n```python\\nprint('x')\\n```",
        )

    def test_available_models_exclude_text_to_speech_variants(self):
        response = mock.MagicMock()
        response.__enter__.return_value = response
        response.read.return_value = json.dumps({
            "models": [
                {
                    "name": "models/gemini-2.5-flash-preview-tts",
                    "supportedGenerationMethods": ["generateContent"],
                },
                {
                    "name": "models/gemini-2.5-flash",
                    "supportedGenerationMethods": ["generateContent"],
                },
            ],
        }).encode("utf-8")

        with mock.patch.object(learning_app.urllib.request, "urlopen", return_value=response):
            models = learning_app._pick_available_models("test-key")

        self.assertIn("gemini-2.5-flash", models)
        self.assertFalse(any("tts" in model.lower() for model in models))

    def test_stored_tts_model_falls_back_for_image_generation_requests(self):
        response = mock.MagicMock()
        response.__enter__.return_value = response
        response.read.return_value = json.dumps({
            "candidates": [{"content": {"parts": [{"text": "Bài học đã soạn."}]}}],
        }).encode("utf-8")
        config = {"gemini_api_key": "test-key", "gemini_model": "gemini-2.5-flash-preview-tts"}

        with mock.patch.object(learning_app.urllib.request, "urlopen", return_value=response) as urlopen, \
             mock.patch.object(learning_app, "_read_config", return_value=config), \
             mock.patch.object(learning_app, "_write_config") as write_config:
            result = learning_app._call_gemini(
                "test-key",
                "gemini-2.5-flash-preview-tts",
                [{"inline_data": {"mime_type": "image/png", "data": "aW1hZ2U="}}],
            )

        self.assertEqual(result, "Bài học đã soạn.")
        requested_url = urlopen.call_args.args[0].full_url
        self.assertIn(f"/models/{learning_app.HEAVY_MODEL_PRIORITY[0]}:generateContent", requested_url)
        self.assertEqual(config["gemini_model"], "gemini-2.5-flash-preview-tts")
        write_config.assert_not_called()

    def test_gemini_json_mode_requests_structured_json_output(self):
        response = mock.MagicMock()
        response.__enter__.return_value = response
        response.read.return_value = json.dumps({
            "candidates": [{"content": {"parts": [{"text": '{"topic":"Toán"}'}]}}],
        }).encode("utf-8")

        with mock.patch.object(learning_app.urllib.request, "urlopen", return_value=response) as urlopen:
            result = learning_app._call_gemini(
                "test-key",
                "gemini-2.5-flash",
                [{"text": "Trả về JSON"}],
                response_mime_type="application/json",
                response_json_schema={
                    "type": "object",
                    "properties": {"topic": {"type": "string"}},
                    "required": ["topic"],
                },
                max_output_tokens=4096,
            )

        request = json.loads(urlopen.call_args.args[0].data.decode("utf-8"))
        self.assertEqual(result, '{"topic":"Toán"}')
        self.assertEqual(
            request["generationConfig"]["responseMimeType"],
            "application/json",
        )
        self.assertEqual(
            request["generationConfig"]["responseJsonSchema"]["required"],
            ["topic"],
        )
        self.assertEqual(request["generationConfig"]["maxOutputTokens"], 4096)

    def test_gemini_json_mode_reports_truncated_responses(self):
        response = mock.MagicMock()
        response.__enter__.return_value = response
        response.read.return_value = json.dumps({
            "candidates": [{
                "finishReason": "MAX_TOKENS",
                "content": {"parts": [{"text": '{"topic":'}]},
            }],
        }).encode("utf-8")

        with mock.patch.object(learning_app.urllib.request, "urlopen", return_value=response):
            with self.assertRaisesRegex(ValueError, "chạm giới hạn độ dài"):
                learning_app._call_gemini(
                    "test-key",
                    "gemini-2.5-flash",
                    [{"text": "Trả về JSON"}],
                    response_mime_type="application/json",
                    response_json_schema={"type": "object"},
                )

    def test_imported_lesson_quiz_shuffles_options_on_server(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            os.makedirs(data_dir)
            data_file = os.path.join(data_dir, "study_notes.json")
            with open(data_file, "w", encoding="utf-8") as file:
                json.dump([{
                    "id": "lesson-1",
                    "title": "Bài học thử",
                    "content": "Nội dung đủ dài để tạo một bộ câu hỏi ôn tập.",
                }], file, ensure_ascii=False)

            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                UPLOAD_DIR=os.path.join(data_dir, "uploads"),
                LEGACY_DATA_FILE=os.path.join(temp_dir, "old.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "old-uploads"),
            ), mock.patch.object(
                learning_app.random,
                "shuffle",
                side_effect=lambda values: values.reverse(),
            ):
                with learning_app.app.test_client() as client:
                    response = client.post(
                        "/api/lessons/lesson-1/import-quiz",
                        json={
                            "lesson_quiz": {
                                "quiz_title": "Đề thử",
                                "questions": [{
                                    "question": "Đáp án đúng là gì?",
                                    "options": ["Đúng", "Sai 1", "Sai 2", "Sai 3"],
                                    "correct_index": 0,
                                    "explanation": "Vì đây là đáp án đúng.",
                                }],
                            },
                        },
                    )

            self.assertEqual(response.status_code, 200)
            question = response.get_json()["lesson"]["lesson_quiz"]["questions"][0]
            self.assertEqual(question["options"], ["Sai 3", "Sai 2", "Sai 1", "Đúng"])
            self.assertEqual(question["correct_index"], 3)

    def test_merge_preserves_learned_status_and_adds_new_sections(self):
        existing = [{
            "id": "learned-1",
            "title": "Cơ bản",
            "content": "## Cơ bản\nNội dung cũ",
            "learned": True,
            "archived": False,
        }]

        merged = learning_app._merge_study_sections(
            existing,
            "## Cơ bản\nNội dung cập nhật\n\n## Nâng cao\nPhần mới",
        )

        self.assertEqual(len(merged), 2)
        self.assertTrue(merged[0]["learned"])
        self.assertEqual(merged[0]["content"], "## Cơ bản\nNội dung cũ")
        self.assertFalse(merged[1]["learned"])
        self.assertEqual(merged[1]["title"], "Nâng cao")

    def test_docx_text_is_extracted(self):
        document_xml = (
            '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
            "<w:body><w:p><w:r><w:t>Nội dung bài học</w:t></w:r></w:p></w:body></w:document>"
        )
        buffer = io.BytesIO()
        with zipfile.ZipFile(buffer, "w") as archive:
            archive.writestr("word/document.xml", document_xml)

        self.assertEqual(
            learning_app._extract_office_text("lesson.docx", buffer.getvalue()),
            "Nội dung bài học",
        )

    def test_docx_rejects_oversized_xml_before_reading_it(self):
        buffer = io.BytesIO()
        with zipfile.ZipFile(buffer, "w") as archive:
            archive.writestr(
                "word/document.xml",
                b"x" * (learning_app.MAX_OFFICE_XML_BYTES + 1),
            )

        with self.assertRaisesRegex(learning_app.OfficeArchiveLimitError, "vượt giới hạn"):
            learning_app._extract_office_text("large.docx", buffer.getvalue())

    def test_office_archive_limits_reject_too_many_entries_and_uncompressed_data(self):
        many_entries = io.BytesIO()
        with zipfile.ZipFile(many_entries, "w") as archive:
            archive.writestr("word/document.xml", "<document/>")
            archive.writestr("extra.xml", "<extra/>")
        with mock.patch.object(learning_app, "MAX_OFFICE_ARCHIVE_ENTRIES", 1):
            with self.assertRaisesRegex(learning_app.OfficeArchiveLimitError, "quá nhiều"):
                learning_app._extract_office_text("lesson.docx", many_entries.getvalue())

        oversized_archive = io.BytesIO()
        with zipfile.ZipFile(oversized_archive, "w") as archive:
            archive.writestr("word/document.xml", "<document/>")
        with mock.patch.object(learning_app, "MAX_OFFICE_UNCOMPRESSED_BYTES", 4):
            with self.assertRaisesRegex(learning_app.OfficeArchiveLimitError, "giải nén"):
                learning_app._extract_office_text("lesson.docx", oversized_archive.getvalue())

    def test_xlsx_text_is_extracted(self):
        sheet_xml = (
            '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
            "<sheetData><row><c r=\"A1\" t=\"inlineStr\"><is><t>Môn học</t></is></c>"
            "<c r=\"B1\"><v>42</v></c></row></sheetData></worksheet>"
        )
        buffer = io.BytesIO()
        with zipfile.ZipFile(buffer, "w") as archive:
            archive.writestr("xl/worksheets/sheet1.xml", sheet_xml)

        self.assertEqual(
            learning_app._extract_office_text("lesson.xlsx", buffer.getvalue()),
            "Môn học | 42",
        )

    def test_system_media_endpoint_returns_current_track_metadata(self):
        media = {
            "title": "Bài nhạc",
            "artist": "Nghệ sĩ",
            "source": "Spotify",
            "status": "playing",
        }
        with mock.patch.object(
            learning_app, "os", types.SimpleNamespace(name="nt")
        ), mock.patch.object(
            learning_app,
            "_read_windows_media_session",
            return_value=media,
        ):
            with learning_app.app.test_client() as client:
                response = client.get("/api/system-media")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.get_json(), {
            "available": True,
            "has_session": True,
            **media,
        })

    def test_system_media_endpoint_reports_when_no_session_is_active(self):
        with mock.patch.object(
            learning_app, "os", types.SimpleNamespace(name="nt")
        ), mock.patch.object(
            learning_app,
            "_read_windows_media_session",
            return_value=None,
        ):
            with learning_app.app.test_client() as client:
                response = client.get("/api/system-media")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            response.get_json(),
            {"available": True, "has_session": False},
        )

    def test_system_media_endpoint_explains_missing_windows_dependency(self):
        with mock.patch.object(
            learning_app, "os", types.SimpleNamespace(name="nt")
        ), mock.patch.object(
            learning_app,
            "_read_windows_media_session",
            side_effect=ModuleNotFoundError("No module named 'winrt'"),
        ):
            with learning_app.app.test_client() as client:
                response = client.get("/api/system-media")

        self.assertEqual(response.status_code, 200)
        self.assertIn("start_learning_master.bat", response.get_json()["message"])

    def test_file_study_timeout_keeps_source_file_and_lesson_unchanged(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            uploads_dir = os.path.join(data_dir, "uploads")
            lesson_upload_dir = os.path.join(uploads_dir, "lesson-1")
            os.makedirs(lesson_upload_dir)
            data_file = os.path.join(data_dir, "study_notes.json")
            source_path = os.path.join(lesson_upload_dir, "att-1.pdf")
            with open(source_path, "wb") as file:
                file.write(b"%PDF-1.4 source")
            lesson = {
                "id": "lesson-1",
                "title": "Bài học từ file",
                "content": "",
                "attachments": [{
                    "id": "att-1",
                    "filename": "source.pdf",
                    "stored_name": "att-1.pdf",
                    "mime_type": "application/pdf",
                }],
            }

            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                UPLOAD_DIR=uploads_dir,
                FILE_STUDY_DIR=os.path.join(data_dir, "file_study_sessions"),
                LEGACY_DATA_FILE=os.path.join(temp_dir, "old.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "old-uploads"),
            ), mock.patch.object(
                learning_app,
                "_read_config",
                return_value={"gemini_api_key": "test-key", "gemini_model": "test-model"},
            ), mock.patch.object(
                learning_app,
                "_call_gemini",
                side_effect=TimeoutError,
            ) as gemini_call:
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.post(
                        "/api/lessons/lesson-1/file-study",
                        json={"attachment_id": "att-1", "question_count": 3},
                    )
                stored_lesson = learning_app._read_lessons()[0]

            gemini_call.assert_called_once()
            self.assertEqual(response.status_code, 504)
            self.assertIn("5 phút", response.get_json()["error"])
            self.assertTrue(os.path.exists(source_path))
            self.assertNotIn("file_study", stored_lesson)
            self.assertEqual(stored_lesson["attachments"][0]["id"], "att-1")

    def test_windows_media_reader_skips_empty_current_session_and_finds_playing_track(self):
        class FakeSession:
            def __init__(self, app_id, status, properties):
                self.source_app_user_model_id = app_id
                self.status = status
                self.properties = properties

            def get_playback_info(self):
                return types.SimpleNamespace(
                    playback_status=types.SimpleNamespace(name=self.status)
                )

            async def try_get_media_properties_async(self):
                return self.properties

        empty_current = FakeSession("Browser.exe", "PAUSED", None)
        spotify = FakeSession(
            "Spotify.exe",
            "PLAYING",
            types.SimpleNamespace(
                title="Full Moon Full Life",
                artist="Azumi Takahashi",
                album_artist="",
            ),
        )
        manager = types.SimpleNamespace(
            get_current_session=lambda: empty_current,
            get_sessions=lambda: [empty_current, spotify],
        )

        class FakeSessionManager:
            @staticmethod
            async def request_async():
                return manager

        packages = {
            "winrt": types.ModuleType("winrt"),
            "winrt.windows": types.ModuleType("winrt.windows"),
            "winrt.windows.media": types.ModuleType("winrt.windows.media"),
            "winrt.windows.media.control": types.ModuleType(
                "winrt.windows.media.control"
            ),
            "winsdk": types.ModuleType("winsdk"),
            "winsdk.windows": types.ModuleType("winsdk.windows"),
            "winsdk.windows.media": types.ModuleType("winsdk.windows.media"),
            "winsdk.windows.media.control": types.ModuleType(
                "winsdk.windows.media.control"
            ),
        }
        for package in packages.values():
            package.__path__ = []
        packages["winrt.windows.media.control"].GlobalSystemMediaTransportControlsSessionManager = FakeSessionManager
        packages["winsdk.windows.media.control"].GlobalSystemMediaTransportControlsSessionManager = FakeSessionManager

        with mock.patch.dict(sys.modules, packages):
            media = learning_app._read_windows_media_session()

        self.assertEqual(media, {
            "title": "Full Moon Full Life",
            "artist": "Azumi Takahashi",
            "source": "Spotify",
            "status": "playing",
        })

    def test_bookmark_endpoint_persists_position_for_each_lesson(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            os.makedirs(data_dir)
            data_file = os.path.join(data_dir, "study_notes.json")
            config_file = os.path.join(temp_dir, "config.json")
            lesson = {
                "id": "lesson-1",
                "title": "Bài học",
                "content": "",
                "attachments": [],
                "chat_history": [],
            }
            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                CONFIG_FILE=config_file,
                UPLOAD_DIR=os.path.join(data_dir, "uploads"),
                LEGACY_DATA_FILE=os.path.join(temp_dir, "legacy.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "legacy-uploads"),
            ):
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.post(
                        "/api/stats/bookmark",
                        json={"lesson_id": "lesson-1", "scroll": 345},
                    )
                    lessons_response = client.get("/api/lessons")
                    invalid_position = client.post(
                        "/api/stats/bookmark",
                        json={"lesson_id": "lesson-1", "scroll": "invalid"},
                    )
                    unknown_lesson = client.post(
                        "/api/stats/bookmark",
                        json={"lesson_id": "missing", "scroll": 100},
                    )

            self.assertEqual(response.status_code, 200)
            self.assertEqual(response.get_json()["lesson_bookmark"], 345)
            self.assertEqual(
                lessons_response.get_json()["lesson_bookmarks"],
                {"lesson-1": 345},
            )
            self.assertEqual(invalid_position.status_code, 400)
            self.assertEqual(unknown_lesson.status_code, 404)

    def test_read_config_migrates_legacy_bookmark(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            config_file = os.path.join(temp_dir, "config.json")
            with open(config_file, "w", encoding="utf-8") as file:
                json.dump({"last_lesson_id": "lesson-old", "last_scroll": 240}, file)

            with mock.patch.object(learning_app, "CONFIG_FILE", config_file):
                config = learning_app._read_config()

        self.assertEqual(config["lesson_bookmarks"], {"lesson-old": 240})

    def test_generated_update_preserves_progress_and_saves_notes(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            os.makedirs(data_dir)
            data_file = os.path.join(data_dir, "study_notes.json")
            lesson = {
                "id": "lesson-1",
                "title": "Ôn tập",
                "tags": ["Tài liệu"],
                "content": "## Cơ bản\nĐã học",
                "notes": "Ghi chú cũ",
                "study_sections": [{
                    "id": "section-1",
                    "title": "Cơ bản",
                    "content": "## Cơ bản\nĐã học",
                    "learned": True,
                    "archived": False,
                }],
                "gemini_transcript": "Gemini giải thích phép chia động từ.",
                "attachments": [],
                "chat_history": [],
            }

            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                UPLOAD_DIR=os.path.join(data_dir, "uploads"),
                LEGACY_DATA_FILE=os.path.join(temp_dir, "old.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "old-uploads"),
            ), mock.patch.object(
                learning_app,
                "_read_config",
                return_value={"gemini_api_key": "test-key", "gemini_model": "test-model"},
            ), mock.patch.object(
                learning_app,
                "_call_gemini",
                return_value=json.dumps({
                    "action": "append",
                    "target_section": "",
                    "content": "## Bài tập\nPhần mới",
                    "notes": "- Ôn bài tập",
                }),
            ) as gemini_call:
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.post("/api/lessons/lesson-1/generate", json={})

            self.assertEqual(response.status_code, 200)
            result = response.get_json()
            self.assertTrue(result["notes_updated"])
            self.assertTrue(result["study_sections"][0]["learned"])
            self.assertEqual(result["study_sections"][1]["title"], "Bài tập")
            self.assertEqual(
                result["content"],
                "## Cơ bản\nĐã học\n\n## Bài tập\nPhần mới",
            )
            self.assertEqual(result["notes"], "- Ôn bài tập")
            sent_parts = gemini_call.call_args.args[2]
            self.assertTrue(any("Gemini giải thích phép chia động từ." in part.get("text", "") for part in sent_parts))
            self.assertIn(r"\(...\)", sent_parts[0]["text"])
            self.assertIn(r"\[...\]", sent_parts[0]["text"])
            self.assertIn("không biên tập lại câu chữ", sent_parts[0]["text"])
            self.assertEqual(
                gemini_call.call_args.kwargs["response_json_schema"],
                learning_app._lesson_generation_response_schema(),
            )

    def test_imported_gemini_transcript_replaces_previous_copy_without_changing_chat(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            os.makedirs(data_dir)
            data_file = os.path.join(data_dir, "study_notes.json")
            lesson = {
                "id": "lesson-1",
                "title": "Ôn tập",
                "content": "",
                "notes": "",
                "gemini_transcript": "Bản cũ",
                "chat_history": [{"role": "user", "text": "Chat trong app"}],
            }

            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                UPLOAD_DIR=os.path.join(data_dir, "uploads"),
                LEGACY_DATA_FILE=os.path.join(temp_dir, "old.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "old-uploads"),
            ):
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.post(
                        "/api/lessons/lesson-1/sync-gemini",
                        json={"text": "Bản mới đầy đủ", "target": "transcript"},
                    )
                stored = learning_app._read_lessons()[0]

            self.assertEqual(response.status_code, 200)
            self.assertEqual(stored["gemini_transcript"], "Bản mới đầy đủ")
            self.assertEqual(stored["chat_history"], [{"role": "user", "text": "Chat trong app"}])

    def test_gemini_chat_uses_selected_saved_attachment_without_auto_appending(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            uploads_dir = os.path.join(data_dir, "uploads")
            lesson_upload_dir = os.path.join(uploads_dir, "lesson-1")
            os.makedirs(lesson_upload_dir)
            data_file = os.path.join(data_dir, "study_notes.json")
            with open(os.path.join(lesson_upload_dir, "att-1_notes.txt"), "w", encoding="utf-8") as file:
                file.write("Nội dung gốc của tài liệu.")
            lesson = {
                "id": "lesson-1",
                "title": "Bài học từ file",
                "tags": ["Tài liệu"],
                "content": "Nội dung bài học hiện có.",
                "notes": "",
                "attachments": [{
                    "id": "att-1",
                    "filename": "notes.txt",
                    "stored_name": "att-1_notes.txt",
                    "mime_type": "text/plain",
                }],
                "chat_history": [{"role": "user", "text": "Trao đổi cũ không được gửi."}],
            }

            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                UPLOAD_DIR=uploads_dir,
                LEGACY_DATA_FILE=os.path.join(temp_dir, "old.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "old-uploads"),
            ), mock.patch.object(
                learning_app,
                "_read_config",
                return_value={"gemini_api_key": "test-key", "gemini_model": "test-model"},
            ), mock.patch.object(
                learning_app,
                "_call_gemini",
                return_value="Tóm tắt tài liệu.",
            ) as gemini_call:
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.post(
                        "/api/gemini/chat",
                        data={
                            "prompt": "Tóm tắt file này.",
                            "lesson_id": "lesson-1",
                            "include_context": "true",
                            "include_history": "false",
                            "auto_append": "false",
                            "attachment_ids": json.dumps(["att-1"]),
                        },
                    )

                stored = learning_app._read_lessons()[0]

            self.assertEqual(response.status_code, 200)
            self.assertEqual(response.get_json()["reply"], "Tóm tắt tài liệu.")
            sent_parts = gemini_call.call_args.args[2]
            self.assertTrue(any("Nội dung gốc của tài liệu." in part.get("text", "") for part in sent_parts))
            self.assertFalse(any("Trao đổi cũ không được gửi." in part.get("text", "") for part in sent_parts))
            self.assertEqual(stored["content"], "Nội dung bài học hiện có.")
            self.assertEqual(stored["chat_history"][-2]["files"], ["notes.txt"])

    def test_new_lesson_generation_uses_imported_transcript_as_source(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            os.makedirs(data_dir)
            data_file = os.path.join(data_dir, "study_notes.json")
            lesson = {
                "id": "lesson-1",
                "title": "Bài học từ Gemini",
                "tags": ["Tài liệu"],
                "content": "",
                "notes": "",
                "gemini_transcript": "Hội thoại đầy đủ để làm nguồn",
                "attachments": [],
                "chat_history": [],
            }

            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                UPLOAD_DIR=os.path.join(data_dir, "uploads"),
                LEGACY_DATA_FILE=os.path.join(temp_dir, "old.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "old-uploads"),
            ), mock.patch.object(
                learning_app,
                "_read_config",
                return_value={"gemini_api_key": "test-key", "gemini_model": "test-model"},
            ), mock.patch.object(
                learning_app,
                "_call_gemini",
                return_value=json.dumps({
                    "action": "append",
                    "target_section": "",
                    "content": "## Khái niệm\nNội dung mới",
                    "notes": "- Điểm chính",
                }),
            ) as gemini_call:
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.post("/api/lessons/lesson-1/generate", json={})

            self.assertEqual(response.status_code, 200)
            sent_text = "\n".join(part.get("text", "") for part in gemini_call.call_args.args[2])
            self.assertIn("Tạo bài học mới từ tài liệu tham khảo.", sent_text)
            self.assertIn("Hội thoại đầy đủ để làm nguồn", sent_text)

    def test_file_generation_can_limit_source_to_selected_attachment(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            uploads_dir = os.path.join(data_dir, "uploads")
            lesson_upload_dir = os.path.join(uploads_dir, "lesson-1")
            os.makedirs(lesson_upload_dir)
            data_file = os.path.join(data_dir, "study_notes.json")
            with open(os.path.join(lesson_upload_dir, "att-theory.txt"), "w", encoding="utf-8") as file:
                file.write("Chỉ file lý thuyết được chọn.")
            with open(os.path.join(lesson_upload_dir, "att-exercise.txt"), "w", encoding="utf-8") as file:
                file.write("File bài tập không được gửi.")
            lesson = {
                "id": "lesson-1",
                "title": "Bài học từ file",
                "tags": ["Tài liệu"],
                "content": "",
                "notes": "",
                "gemini_transcript": "Chat cũ không được dùng làm nguồn.",
                "attachments": [
                    {
                        "id": "att-theory",
                        "filename": "theory.txt",
                        "stored_name": "att-theory.txt",
                        "mime_type": "text/plain",
                    },
                    {
                        "id": "att-exercise",
                        "filename": "exercise.txt",
                        "stored_name": "att-exercise.txt",
                        "mime_type": "text/plain",
                    },
                ],
            }

            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                UPLOAD_DIR=uploads_dir,
                LEGACY_DATA_FILE=os.path.join(temp_dir, "old.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "old-uploads"),
            ), mock.patch.object(
                learning_app,
                "_read_config",
                return_value={"gemini_api_key": "test-key", "gemini_model": "test-model"},
            ), mock.patch.object(
                learning_app,
                "_call_gemini",
                return_value=json.dumps({
                    "action": "append",
                    "target_section": "",
                    "content": "## Khái niệm\nNội dung mới",
                    "notes": "- Ôn bài",
                }),
            ) as gemini_call:
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.post(
                        "/api/lessons/lesson-1/generate",
                        json={
                            "prompt": "Tạo bài học từ file đã chọn.",
                            "attachment_ids": ["att-theory"],
                        },
                    )

            self.assertEqual(response.status_code, 200)
            sent_parts = gemini_call.call_args.args[2]
            sent_text = "\n".join(part.get("text", "") for part in sent_parts)
            self.assertIn("Chỉ file lý thuyết được chọn.", sent_text)
            self.assertNotIn("File bài tập không được gửi.", sent_text)
            self.assertNotIn("Chat cũ không được dùng làm nguồn.", sent_text)

    def test_file_generation_rejects_unknown_selected_attachment(self):
        lesson = {
            "id": "lesson-1",
            "title": "Bài học",
            "attachments": [],
        }
        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            os.makedirs(data_dir)
            data_file = os.path.join(data_dir, "study_notes.json")

            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                UPLOAD_DIR=os.path.join(data_dir, "uploads"),
                LEGACY_DATA_FILE=os.path.join(temp_dir, "old.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "old-uploads"),
            ), mock.patch.object(
                learning_app,
                "_read_config",
                return_value={"gemini_api_key": "test-key", "gemini_model": "test-model"},
            ), mock.patch.object(learning_app, "_call_gemini") as gemini_call:
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.post(
                        "/api/lessons/lesson-1/generate",
                        json={"prompt": "Tạo bài", "attachment_ids": ["missing"]},
                    )

            self.assertEqual(response.status_code, 404)
            gemini_call.assert_not_called()

    def test_file_study_identifies_topic_hides_answer_key_and_grades_submission(self):
        questions = [
            {
                "question": f"Domanda {index}",
                "options": [f"Phương án {option}" for option in range(4)],
                "correct_index": index - 1,
                "explanation": f"Giải thích {index} dựa trên nội dung tài liệu.",
            }
            for index in range(1, 4)
        ]
        generated = {
            "title": "Tiếng Ý - Presente indicativo",
            "subject": "Tiếng Ý",
            "category": "Multidimensional",
            "document_type": "theory",
            "topic": "Chia động từ bất quy tắc ở thì hiện tại",
            "summary": "Tài liệu trình bày cách chia một số động từ bất quy tắc.",
            "theory_markdown": "## Quy tắc\\nGiải thích chi tiết và ví dụ.",
            "questions": questions,
        }

        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            uploads_dir = os.path.join(data_dir, "uploads")
            lesson_upload_dir = os.path.join(uploads_dir, "lesson-1")
            os.makedirs(lesson_upload_dir)
            data_file = os.path.join(data_dir, "study_notes.json")
            with open(os.path.join(lesson_upload_dir, "att-1.pdf"), "wb") as file:
                file.write(b"source material")
            lesson = {
                "id": "lesson-1",
                "title": "random_98713",
                "tags": ["Tài liệu"],
                "content": "",
                "notes": "",
                "attachments": [{
                    "id": "att-1",
                    "filename": "random_98713.pdf",
                    "stored_name": "att-1.pdf",
                    "mime_type": "text/plain",
                }],
                "chat_history": [],
                "file_lesson": True,
            }

            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                UPLOAD_DIR=uploads_dir,
                FILE_STUDY_DIR=os.path.join(data_dir, "file_study_sessions"),
                LEGACY_DATA_FILE=os.path.join(temp_dir, "old.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "old-uploads"),
            ), mock.patch.object(
                learning_app,
                "_read_config",
                return_value={
                    "gemini_api_key": "test-key",
                    "gemini_model": "test-model",
                    "subjects": ["Multidimensional", "Coding per data"],
                },
            ), mock.patch.object(
                learning_app,
                "_call_gemini",
                return_value=json.dumps(generated),
            ) as gemini_call:
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.post(
                        "/api/lessons/lesson-1/file-study",
                        json={
                            "attachment_id": "att-1",
                            "question_count": 3,
                            "kind": "adaptive",
                            "difficulty": "adaptive",
                        },
                    )

                    self.assertEqual(response.status_code, 200)
                    study = response.get_json()["study"]
                    self.assertEqual(study["topic"], generated["topic"])
                    self.assertEqual(
                        study["theory_markdown"],
                        "## Quy tắc\nGiải thích chi tiết và ví dụ.",
                    )
                    self.assertEqual(study["document_type"], "theory")
                    self.assertEqual(study["category"], "Multidimensional")
                    self.assertNotIn("correct_index", study["questions"][0])
                    prompt = gemini_call.call_args.args[2][1]["text"]
                    self.assertIn('"Multidimensional"', prompt)
                    self.assertIn('"Coding per data"', prompt)
                    self.assertIn("không dựa vào tên file", prompt)
                    self.assertIn("không viết kiểu tóm tắt vài gạch đầu dòng", prompt)
                    self.assertIn("định nghĩa mọi ký hiệu", prompt)
                    self.assertIn("tối đa khoảng 1.600 từ", prompt)
                    self.assertIn("Tạo đúng 3 câu trắc nghiệm", prompt)
                    self.assertEqual(
                        gemini_call.call_args.kwargs["response_mime_type"],
                        "application/json",
                    )
                    response_schema = gemini_call.call_args.kwargs["response_json_schema"]
                    self.assertIn("Multidimensional", response_schema["properties"]["category"]["enum"])
                    self.assertIn("", response_schema["properties"]["category"]["enum"])
                    self.assertEqual(gemini_call.call_args.kwargs["max_output_tokens"], 24576)
                    self.assertEqual(
                        gemini_call.call_args.kwargs["timeout_seconds"],
                        learning_app.FILE_STUDY_GEMINI_TIMEOUT_SECONDS,
                    )
                    stored_after_generation = learning_app._read_lessons()[0]
                    self.assertEqual(stored_after_generation["title"], generated["title"])
                    self.assertEqual(stored_after_generation["tags"], ["Multidimensional"])
                    self.assertEqual(stored_after_generation["attachments"][0]["ai_category"], "Multidimensional")
                    self.assertEqual(stored_after_generation["attachments"][0]["ai_document_type"], "theory")
                    self.assertNotIn("correct_index", stored_after_generation["file_study"]["questions"][0])

                    answers = {
                        q["id"]: q["options"].index(f"Phương án {idx}")
                        for idx, q in enumerate(study["questions"])
                    }
                    grade_response = client.post(
                        "/api/lessons/lesson-1/file-study/grade",
                        json={
                            "session_id": study["session_id"],
                            "answers": answers,
                        },
                    )

                    self.assertEqual(grade_response.status_code, 200)
                    self.assertEqual(grade_response.get_json()["result"]["score"], 100)
                    self.assertEqual(learning_app._read_lessons()[0]["file_study"]["result"]["correct_count"], 3)

                    previous_key = f"{study['session_id']}.json"
                    study_request = {"attachment_id": "att-1", "question_count": 3}
                    with mock.patch.object(learning_app, "_write_lessons", side_effect=OSError("disk full")):
                        failed = client.post("/api/lessons/lesson-1/file-study", json=study_request)
                    self.assertEqual(failed.status_code, 500)
                    self.assertEqual(os.listdir(learning_app.FILE_STUDY_DIR), [previous_key])
                    self.assertEqual(learning_app._read_lessons()[0]["file_study"]["session_id"], study["session_id"])

                    replacement = client.post("/api/lessons/lesson-1/file-study", json=study_request)
                    self.assertEqual(replacement.status_code, 200)
                    replacement_id = replacement.get_json()["study"]["session_id"]
                    self.assertNotEqual(replacement_id, study["session_id"])
                    self.assertEqual(os.listdir(learning_app.FILE_STUDY_DIR), [f"{replacement_id}.json"])
                    stale_grade = client.post(
                        "/api/lessons/lesson-1/file-study/grade",
                        json={"session_id": study["session_id"], "answers": answers},
                    )
                    self.assertEqual(stale_grade.status_code, 409)

                    deleted = client.delete("/api/lessons/lesson-1")
                    self.assertEqual(deleted.status_code, 200)
                    self.assertEqual(os.listdir(learning_app.FILE_STUDY_DIR), [])

    def test_file_study_grade_requires_all_answers(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            os.makedirs(data_dir)
            data_file = os.path.join(data_dir, "study_notes.json")
            lesson = {"id": "lesson-1", "file_study": None}
            session_id = "a" * 32
            sessions_dir = os.path.join(data_dir, "file_study_sessions")
            os.makedirs(sessions_dir)
            with open(os.path.join(sessions_dir, f"{session_id}.json"), "w", encoding="utf-8") as file:
                json.dump({
                    "lesson_id": "lesson-1",
                    "questions": [{"id": "q1", "correct_index": 0, "explanation": "Giải thích."}],
                }, file)

            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                FILE_STUDY_DIR=sessions_dir,
                LEGACY_DATA_FILE=os.path.join(temp_dir, "old.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "old-uploads"),
            ):
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.post(
                        "/api/lessons/lesson-1/file-study/grade",
                        json={"session_id": session_id, "answers": {}},
                    )

            self.assertEqual(response.status_code, 400)
            self.assertIn("trả lời đầy đủ", response.get_json()["error"])

    def test_attachment_classification_uses_current_categories_and_rejects_new_ones(self):
        classified = {
            "subject": "Data science",
            "category": "statistics",
            "document_type": "exercise",
            "topic": "Phân cụm dữ liệu",
            "summary": "Bài tập yêu cầu phân tích các cụm trong bộ dữ liệu.",
        }
        invented_category = dict(classified, category="New field")

        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            uploads_dir = os.path.join(data_dir, "uploads")
            lesson_upload_dir = os.path.join(uploads_dir, "lesson-1")
            os.makedirs(lesson_upload_dir)
            data_file = os.path.join(data_dir, "study_notes.json")
            with open(os.path.join(lesson_upload_dir, "att-1.txt"), "w", encoding="utf-8") as file:
                file.write("Esercizi di clustering")
            lesson = {
                "id": "lesson-1",
                "title": "Materiale",
                "tags": ["Tài liệu"],
                "file_lesson": True,
                "attachments": [{
                    "id": "att-1",
                    "filename": "file_123.txt",
                    "stored_name": "att-1.txt",
                    "mime_type": "text/plain",
                    "uploaded_at": "2026-12-10T12:00:00+01:00",
                }],
            }

            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                UPLOAD_DIR=uploads_dir,
                LEGACY_DATA_FILE=os.path.join(temp_dir, "old.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "old-uploads"),
            ), mock.patch.object(
                learning_app,
                "_read_config",
                return_value={
                    "gemini_api_key": "test-key",
                    "gemini_model": "test-model",
                    "subjects": ["Statistics", "Machine Learning"],
                },
            ), mock.patch.object(
                learning_app,
                "_call_gemini",
                side_effect=[json.dumps(classified), json.dumps(invented_category)],
            ) as gemini_call:
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.post(
                        "/api/lessons/lesson-1/attachments/att-1/classify",
                    )
                    self.assertEqual(response.status_code, 200)
                    self.assertEqual(response.get_json()["category"], "Statistics")
                    prompt = gemini_call.call_args.args[2][1]["text"]
                    self.assertIn('"Statistics"', prompt)
                    self.assertIn('"Machine Learning"', prompt)
                    stored = learning_app._read_lessons()[0]
                    self.assertEqual(stored["tags"], ["Statistics"])
                    self.assertEqual(stored["attachments"][0]["ai_document_type"], "exercise")

                    response = client.post(
                        "/api/lessons/lesson-1/attachments/att-1/classify",
                    )

                self.assertEqual(response.status_code, 200)
                self.assertIsNone(response.get_json()["category"])
                self.assertIsNone(learning_app._read_lessons()[0]["attachments"][0]["ai_category"])

    def test_generation_timeout_returns_error_without_changing_lesson(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            os.makedirs(data_dir)
            data_file = os.path.join(data_dir, "study_notes.json")
            lesson = {
                "id": "lesson-1",
                "title": "Ôn tập",
                "tags": ["Tài liệu"],
                "content": "Nội dung cũ",
                "notes": "Ghi chú cần giữ",
            }

            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                UPLOAD_DIR=os.path.join(data_dir, "uploads"),
                LEGACY_DATA_FILE=os.path.join(temp_dir, "old.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "old-uploads"),
            ), mock.patch.object(
                learning_app,
                "_read_config",
                return_value={"gemini_api_key": "test-key", "gemini_model": "test-model"},
            ), mock.patch.object(
                learning_app,
                "_call_gemini",
                side_effect=TimeoutError,
            ):
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.post("/api/lessons/lesson-1/generate", json={})
                stored = learning_app._read_lessons()[0]

            self.assertEqual(response.status_code, 504)
            self.assertEqual(stored["content"], "Nội dung cũ")
            self.assertEqual(stored["notes"], "Ghi chú cần giữ")

    def test_archiving_learned_section_keeps_its_progress(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            os.makedirs(data_dir)
            data_file = os.path.join(data_dir, "study_notes.json")
            lesson = {
                "id": "lesson-1",
                "title": "Ôn tập",
                "tags": ["Tài liệu"],
                "content": "## Cơ bản\nĐã học",
                "study_sections": [{
                    "id": "section-1",
                    "title": "Cơ bản",
                    "content": "## Cơ bản\nĐã học",
                    "learned": True,
                    "archived": False,
                }],
            }

            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                UPLOAD_DIR=os.path.join(data_dir, "uploads"),
                LEGACY_DATA_FILE=os.path.join(temp_dir, "old.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "old-uploads"),
            ):
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.patch(
                        "/api/lessons/lesson-1/sections/section-1",
                        json={"archived": True},
                    )

            self.assertEqual(response.status_code, 200)
            result = response.get_json()
            self.assertEqual(result["content"], "")
            self.assertTrue(result["study_sections"][0]["learned"])
            self.assertTrue(result["study_sections"][0]["archived"])

    def test_legacy_data_moves_into_project_data_folder(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            legacy_data = os.path.join(temp_dir, "study_notes.json")
            legacy_uploads = os.path.join(temp_dir, "uploads")
            with open(legacy_data, "w", encoding="utf-8") as file:
                file.write("[]")
            os.makedirs(legacy_uploads)
            with open(os.path.join(legacy_uploads, "old-file.pdf"), "wb") as file:
                file.write(b"pdf")

            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=os.path.join(data_dir, "study_notes.json"),
                UPLOAD_DIR=os.path.join(data_dir, "uploads"),
                LEGACY_DATA_FILE=legacy_data,
                LEGACY_UPLOAD_DIR=legacy_uploads,
            ):
                learning_app._ensure_data_file()

            self.assertTrue(os.path.isfile(os.path.join(data_dir, "study_notes.json")))
            self.assertTrue(os.path.isfile(os.path.join(data_dir, "uploads", "old-file.pdf")))
            self.assertFalse(os.path.exists(legacy_data))
            self.assertFalse(os.path.exists(legacy_uploads))

    def test_file_lesson_can_be_previewed_and_sent_to_gemini(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            data_dir = os.path.join(temp_dir, "data")
            os.makedirs(data_dir)
            data_file = os.path.join(data_dir, "study_notes.json")
            with mock.patch.multiple(
                learning_app,
                DATA_DIR=data_dir,
                DATA_FILE=data_file,
                UPLOAD_DIR=os.path.join(data_dir, "uploads"),
                LEGACY_DATA_FILE=os.path.join(temp_dir, "old.json"),
                LEGACY_UPLOAD_DIR=os.path.join(temp_dir, "old-uploads"),
            ), mock.patch.object(
                learning_app,
                "_read_config",
                return_value={
                    "gemini_api_key": "test-key",
                    "gemini_model": "test-model",
                    "subjects": ["Tài liệu"],
                },
            ), mock.patch.object(
                learning_app,
                "_call_gemini",
                return_value="Phân tích xong",
            ) as gemini_call:
                with learning_app.app.test_client() as client:
                    created = client.post(
                        "/api/file-lessons",
                        data={"file": (io.BytesIO(b"Noi dung tai lieu"), "source.txt")},
                        content_type="multipart/form-data",
                    )
                    lesson = created.get_json()
                    attachment = lesson["attachments"][0]
                    preview = client.get(
                        f"/api/lessons/{lesson['id']}/attachments/{attachment['id']}/preview"
                    )
                    chat = client.post(
                        "/api/gemini/chat",
                        data={
                            "lesson_id": lesson["id"],
                            "prompt": "Tóm tắt file này",
                            "attachment_ids": json.dumps([attachment["id"]]),
                        },
                    )

            self.assertEqual(created.status_code, 201)
            self.assertEqual(preview.get_json()["text"], "Noi dung tai lieu")
            self.assertEqual(chat.status_code, 200)
            self.assertTrue(any("Noi dung tai lieu" in part.get("text", "") for part in gemini_call.call_args.args[2]))


if __name__ == "__main__":
    unittest.main()
