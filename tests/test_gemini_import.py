import json
import os
import tempfile
import unittest
from datetime import datetime, timedelta, timezone
from unittest import mock

import app as learning_app
import import_bridge


class GeminiImportBridgeTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.data_dir = os.path.join(self.temp_dir.name, "data")
        os.makedirs(self.data_dir, exist_ok=True)
        self.config_file = os.path.join(self.temp_dir.name, "config.json")
        self.data_file = os.path.join(self.data_dir, "study_notes.json")
        with open(self.config_file, "w", encoding="utf-8") as f:
            json.dump({"subjects": ["Python", "Toán"], "bridge_tokens": []}, f)
        with open(self.data_file, "w", encoding="utf-8") as f:
            json.dump([], f)

        self.patcher = mock.patch.multiple(
            learning_app,
            DATA_DIR=self.data_dir,
            DATA_FILE=self.data_file,
            CONFIG_FILE=self.config_file,
        )
        self.patcher.start()
        import_bridge._pairing_codes.clear()
        import_bridge._idempotency_cache.clear()
        self.client = learning_app.app.test_client()

    def tearDown(self):
        self.patcher.stop()
        self.temp_dir.cleanup()

    def _pair_extension(self):
        code_resp = self.client.post("/api/v1/pairing/code")
        self.assertEqual(code_resp.status_code, 201)
        code = code_resp.get_json()["code"]
        ex_resp = self.client.post(
            "/api/v1/pairing/exchange",
            json={"code": code, "label": "Test Edge"},
            headers={"Origin": "extension://abcdefabcdefabcdefabcdefabcdefab"},
        )
        self.assertEqual(ex_resp.status_code, 201)
        return ex_resp.get_json()["token"]

    def test_health_and_cors_allowlist(self):
        ok_resp = self.client.get(
            "/api/v1/health",
            headers={"Origin": "chrome-extension://abcdefabcdefabcdefabcdefabcdefab"},
        )
        self.assertEqual(ok_resp.status_code, 200)
        self.assertEqual(
            ok_resp.headers.get("Access-Control-Allow-Origin"),
            "chrome-extension://abcdefabcdefabcdefabcdefabcdefab",
        )

        bad_resp = self.client.get(
            "/api/v1/health",
            headers={"Origin": "https://evil.example.com"},
        )
        self.assertEqual(bad_resp.status_code, 200)
        self.assertIsNone(bad_resp.headers.get("Access-Control-Allow-Origin"))

    def test_pairing_rejects_invalid_code_and_supports_revoke(self):
        bad = self.client.post("/api/v1/pairing/exchange", json={"code": "0000-0000"})
        self.assertEqual(bad.status_code, 401)

        token = self._pair_extension()
        status = self.client.get("/api/v1/pairing/status").get_json()
        self.assertEqual(status["paired_count"], 1)

        rev = self.client.post("/api/v1/pairing/revoke", json={})
        self.assertEqual(rev.status_code, 200)
        self.assertEqual(rev.get_json()["paired_count"], 0)

        denied = self.client.post(
            "/api/v1/imports",
            headers={"Authorization": f"Bearer {token}"},
            json={"schema_version": 1, "source": "gemini", "mode": "single", "responses": [{"html": "<p>Hi</p>"}]},
        )
        self.assertEqual(denied.status_code, 401)

    def test_single_import_sanitizes_html_and_preserves_rich_content(self):
        token = self._pair_extension()
        rich_html = (
            '<h2>DataFrame</h2>'
            '<p>Học <strong>Pandas</strong> với công thức $E = mc^2$ và '
            '<a href="https://pandas.pydata.org" onclick="alert(1)">tài liệu</a> '
            'cùng <a href="javascript:alert(2)">link xấu</a>.</p>'
            '<script>alert("xss")</script>'
            '<iframe src="https://evil.example"></iframe>'
            '<table><thead><tr><th>Cột</th><th>Kiểu</th></tr></thead>'
            '<tbody><tr><td>age</td><td>int</td></tr></tbody></table>'
            '<pre><code class="language-python">print("hello")\n</code></pre>'
        )
        resp = self.client.post(
            "/api/v1/imports",
            headers={
                "Authorization": f"Bearer {token}",
                "X-Idempotency-Key": "idem-123",
            },
            json={
                "schema_version": 1,
                "source": "gemini",
                "mode": "single",
                "title": "DataFrame trong Pandas",
                "responses": [{"response_id": "r001", "position": 1, "html": rich_html}],
                "conversation": {"url": "https://gemini.google.com/app/123", "title": "Data Science"},
            },
        )
        self.assertEqual(resp.status_code, 201)
        data = resp.get_json()
        import_id = data["import_id"]

        # Duplicate request with same idempotency key returns same import_id
        dup = self.client.post(
            "/api/v1/imports",
            headers={
                "Authorization": f"Bearer {token}",
                "X-Idempotency-Key": "idem-123",
            },
            json={
                "schema_version": 1,
                "source": "gemini",
                "mode": "single",
                "title": "DataFrame trong Pandas",
                "responses": [{"response_id": "r001", "position": 1, "html": rich_html}],
            },
        )
        self.assertEqual(dup.status_code, 200)
        self.assertEqual(dup.get_json()["import_id"], import_id)

        # Fetch session as CODEX REGIA frontend
        get_resp = self.client.get(f"/api/v1/imports/{import_id}")
        self.assertEqual(get_resp.status_code, 200)
        session = get_resp.get_json()
        self.assertEqual(session["status"], "opened")
        md = session["combined_markdown"]
        self.assertIn("## DataFrame", md)
        self.assertIn("**Pandas**", md)
        self.assertIn("$E = mc^2$", md)
        self.assertIn("[tài liệu](https://pandas.pydata.org)", md)
        self.assertIn("| Cột | Kiểu |", md)
        self.assertIn("```python\nprint(\"hello\")\n```", md)
        self.assertNotIn("<script", session["responses"][0]["html"])
        self.assertNotIn("onclick", session["responses"][0]["html"])
        self.assertNotIn("javascript:", md)
        self.assertNotIn("alert(", md)

        # Complete session -> subsequent GET returns 409
        comp = self.client.post(
            f"/api/v1/imports/{import_id}/complete",
            json={"lesson_id": "lesson-xyz"},
        )
        self.assertEqual(comp.status_code, 200)
        again = self.client.get(f"/api/v1/imports/{import_id}")
        self.assertEqual(again.status_code, 409)
        self.assertEqual(again.get_json()["lesson_id"], "lesson-xyz")

    def test_collection_import_preserves_order_and_boundaries(self):
        token = self._pair_extension()
        resp = self.client.post(
            "/api/v1/imports",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "schema_version": 1,
                "source": "gemini",
                "mode": "collection",
                "title": "Tổng hợp Python",
                "responses": [
                    {"response_id": "r1", "position": 1, "html": "<h2>Phần 1</h2><p>Đầu tiên</p>"},
                    {"response_id": "r2", "position": 2, "html": "<h2>Phần 2</h2><p>Thứ hai</p>"},
                ],
            },
        )
        self.assertEqual(resp.status_code, 201)
        import_id = resp.get_json()["import_id"]
        session = self.client.get(f"/api/v1/imports/{import_id}").get_json()
        md = session["combined_markdown"]
        self.assertIn("Phản hồi 1 / 2", md)
        self.assertIn("Phản hồi 2 / 2", md)
        self.assertLess(md.index("Đầu tiên"), md.index("Thứ hai"))

    def test_validation_expiry_and_cancel(self):
        token = self._pair_extension()
        # Missing / invalid fields
        bad = self.client.post(
            "/api/v1/imports",
            headers={"Authorization": f"Bearer {token}"},
            json={"schema_version": 2, "source": "gemini", "mode": "single", "responses": []},
        )
        self.assertEqual(bad.status_code, 400)
        self.assertEqual(self.client.get("/api/v1/imports/unknown_id_123").status_code, 404)

        # Create & expire manually
        created = self.client.post(
            "/api/v1/imports",
            headers={"Authorization": f"Bearer {token}"},
            json={"schema_version": 1, "source": "gemini", "mode": "single", "responses": [{"html": "<p>Test</p>"}]},
        ).get_json()
        import_id = created["import_id"]
        pending_path = os.path.join(self.data_dir, "gemini_imports", "pending", f"{import_id}.json")
        with open(pending_path, "r", encoding="utf-8") as f:
            doc = json.load(f)
        doc["expires_at"] = (datetime.now(timezone.utc) - timedelta(seconds=10)).isoformat()
        with open(pending_path, "w", encoding="utf-8") as f:
            json.dump(doc, f)

        expired = self.client.get(f"/api/v1/imports/{import_id}")
        self.assertEqual(expired.status_code, 410)

        # Create & cancel
        created2 = self.client.post(
            "/api/v1/imports",
            headers={"Authorization": f"Bearer {token}"},
            json={"schema_version": 1, "source": "gemini", "mode": "single", "responses": [{"html": "<p>Cancel me</p>"}]},
        ).get_json()
        del_resp = self.client.delete(
            f"/api/v1/imports/{created2['import_id']}",
            headers={"Authorization": f"Bearer {token}"},
        )
        self.assertEqual(del_resp.status_code, 200)
        self.assertEqual(self.client.get(f"/api/v1/imports/{created2['import_id']}").status_code, 404)


    def test_html_list_items_with_inner_paragraphs_stay_inline(self):
        gemini_html = (
            '<h3>0. Bản đồ 5 thì trên trục thời gian</h3>'
            '<ul>'
            '  <li>\n    <p><strong>Imperfetto:</strong> Khung nền quá khứ.</p>\n  </li>'
            '  <li><p><strong>Passato prossimo:</strong> Sự kiện dứt điểm.</p></li>'
            '</ul>'
            '<blockquote>\n  <p>Ghi chú quan trọng.</p>\n</blockquote>'
        )
        md = import_bridge.html_to_codex_markdown(import_bridge.sanitize_import_html(gemini_html))
        self.assertIn("- **Imperfetto:** Khung nền quá khứ.", md)
        self.assertIn("- **Passato prossimo:** Sự kiện dứt điểm.", md)
        self.assertNotIn("-\n", md)
        self.assertIn("> Ghi chú quan trọng.", md)

    def test_conversation_prompt_anchor_url_and_prompt_text_preserved(self):
        token = self._pair_extension()
        jump_url = "https://gemini.google.com/app/947636edf08e9ac6#codex_prompt=Gi%E1%BA%A3i%20th%C3%ADch%20numpy"
        resp = self.client.post(
            "/api/v1/imports",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "schema_version": 1,
                "source": "gemini",
                "mode": "single",
                "title": "Numpy Python",
                "responses": [{"html": "<p>Nội dung Numpy</p>"}],
                "conversation": {
                    "url": jump_url,
                    "title": "Học Data Science",
                    "prompt_text": "Giải thích numpy",
                },
            },
        )
        self.assertEqual(resp.status_code, 201)
        import_id = resp.get_json()["import_id"]
        session = self.client.get(f"/api/v1/imports/{import_id}").get_json()
        self.assertEqual(session["conversation"]["url"], jump_url)
        self.assertEqual(session["conversation"]["prompt_text"], "Giải thích numpy")

    def test_import_caches_data_images_and_serves_them(self):
        token = self._pair_extension()
        tiny_png_b64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII="
        html_with_img = f'<figure><img src="data:image/png;base64,{tiny_png_b64}" alt="Carbonara"><figcaption>Món Ý</figcaption></figure>'
        resp = self.client.post(
            "/api/v1/imports",
            headers={"Authorization": f"Bearer {token}"},
            json={
                "schema_version": 1,
                "source": "gemini",
                "mode": "single",
                "title": "Món ăn Ý",
                "responses": [{"html": html_with_img}],
            },
        )
        self.assertEqual(resp.status_code, 201)
        import_id = resp.get_json()["import_id"]
        session = self.client.get(f"/api/v1/imports/{import_id}").get_json()
        md = session["combined_markdown"]
        self.assertIn("![Carbonara](/api/v1/import-images/", md)
        self.assertIn("*Món Ý*", md)

        import re
        m = re.search(r"/api/v1/import-images/([a-f0-9]+\.png)", md)
        self.assertIsNotNone(m)
        img_resp = self.client.get(f"/api/v1/import-images/{m.group(1)}")
        self.assertEqual(img_resp.status_code, 200)
        img_resp.close()


if __name__ == "__main__":
    unittest.main()
