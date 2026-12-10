import io
import json
import os
import tempfile
import unittest
import zipfile
from unittest import mock

import app as learning_app


class StudySectionTests(unittest.TestCase):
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
                return_value="## Bài tập\nPhần mới\n===NOTES===\n- Ôn bài tập",
            ) as gemini_call:
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.post("/api/lessons/lesson-1/generate", json={})

            self.assertEqual(response.status_code, 200)
            result = response.get_json()
            self.assertTrue(result["notes_updated"])
            self.assertTrue(result["study_sections"][0]["learned"])
            self.assertEqual(result["study_sections"][1]["title"], "Bài tập")
            self.assertEqual(result["notes"], "- Ôn bài tập")
            sent_parts = gemini_call.call_args.args[2]
            self.assertTrue(any("Gemini giải thích phép chia động từ." in part.get("text", "") for part in sent_parts))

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
                return_value="## Khái niệm\nNội dung mới\n===NOTES===\n- Điểm chính",
            ) as gemini_call:
                learning_app._write_lessons([lesson])
                with learning_app.app.test_client() as client:
                    response = client.post("/api/lessons/lesson-1/generate", json={})

            self.assertEqual(response.status_code, 200)
            sent_text = "\n".join(part.get("text", "") for part in gemini_call.call_args.args[2])
            self.assertIn("Tạo bài học mới từ tài liệu tham khảo.", sent_text)
            self.assertIn("Hội thoại đầy đủ để làm nguồn", sent_text)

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
