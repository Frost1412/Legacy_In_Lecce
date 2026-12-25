import io
import json
import os
import unittest
from datetime import date, timedelta
from unittest import mock

import app as learning_app
import review_schedule as rs
from tests.test_data_safety import HEADERS, SESSION, DataSafetyCase, lesson

START = date(2026, 12, 25)
QUESTIONS = [
    {"id": f"lq{i}", "source_section": "", "question": f"Câu {i}", "options": list("abcd"), "correct_index": 0,
     "explanation": "vì a"} for i in range(1, 11)
]


def quiz(**changes):
    return {"quiz_title": "Ôn", "focus_mode": "toan_dien", "custom_focus": "", "created_at": "2026-12-02T10:00:00+01:00",
            "questions": QUESTIONS, "last_attempt": None, **changes}


class ReviewScheduleTests(DataSafetyCase):
    def setUp(self):
        super().setUp()
        self.today = START
        patcher = mock.patch.multiple(
            learning_app, _today=lambda: self.today, _now_iso=lambda: f"{self.today.isoformat()}T21:00:00+01:00",
        )
        patcher.start()
        self.addCleanup(patcher.stop)

    def saved(self):
        return json.loads(self.read("study_notes.json"))[0]

    def review(self):
        return self.saved().get("review", {})

    def due_in(self):
        return (date.fromisoformat(self.review()["due"]) - self.today).days

    def complete(self, value=True):
        return self.client.patch("/api/lessons/bai-1/status", json={"completed": value})

    def post(self, status=200, **body):
        response = self.client.post("/api/lessons/bai-1/review", json=body)
        self.assertEqual(response.status_code, status, response.get_data(as_text=True))
        return response.get_json()

    def attempt(self, right):
        answers = {q["id"]: 0 if i < right else 1 for i, q in enumerate(QUESTIONS)}
        response = self.client.post("/api/lessons/bai-1/quiz-attempt", json={"answers": answers})
        self.assertEqual(response.status_code, 200)

    def wait_until_due(self):
        self.today = date.fromisoformat(self.review()["due"])

    def test_remembering_well_spaces_reviews_further_apart(self):
        self.complete()
        gaps = [self.due_in()]
        for _ in range(8):
            self.wait_until_due()
            self.post(grade="good")
            gaps.append(self.due_in())
        self.assertEqual(gaps, [1, 3, 7, 14, 30, 60, 120, 120, 120])
        self.assertEqual([item["kind"] for item in self.review()["history"]], ["read"] + ["self"] * 8)

    def test_partial_memory_repeats_and_forgetting_starts_over(self):
        self.complete()
        for _ in range(2):
            self.wait_until_due()
            self.post(grade="good")
        self.wait_until_due()
        self.post(grade="hard")
        self.assertEqual(self.due_in(), 7)
        self.wait_until_due()
        self.post(grade="again")
        self.assertEqual((self.due_in(), self.review()["stage"]), (1, 0))

    def test_late_review_counts_from_the_day_it_happened(self):
        self.complete()
        self.today += timedelta(days=20)
        self.post(grade="good")
        self.assertEqual(self.due_in(), 3)

    def test_quiz_score_moves_the_schedule(self):
        for right, expected in ((8, 3), (7, 1), (5, 1), (4, 1)):
            with self.subTest(right=right):
                self.use_install(f"q{right}", [lesson(lesson_quiz=quiz())])
                self.today = START
                self.complete()
                self.wait_until_due()
                self.attempt(right)
                self.assertEqual(self.due_in(), expected)
                last = self.review()["history"][-1]
                self.assertEqual((last["kind"], last["score"], last["total"]), ("quiz", right, 10))

    def test_cramming_does_not_push_the_next_review_away_but_failing_brings_it_closer(self):
        self.use_install("hai", [lesson(lesson_quiz=quiz())])
        self.complete()
        self.wait_until_due()
        for _ in range(4):
            self.attempt(10)
        self.assertEqual((self.due_in(), len(self.review()["history"])), (3, 5))
        self.attempt(2)
        self.assertEqual(self.due_in(), 1)

    def test_scores_are_kept_before_a_lesson_counts_as_studied(self):
        self.use_install("hai", [lesson(lesson_quiz=quiz())])
        self.attempt(9)
        self.assertNotIn("due", self.review())
        self.complete()
        self.assertEqual((self.due_in(), [item["kind"] for item in self.review()["history"]]), (1, ["quiz", "read"]))

    def test_toggling_by_mistake_keeps_the_schedule(self):
        self.complete()
        self.wait_until_due()
        self.post(grade="good")
        before = {k: v for k, v in self.review().items() if k != "previous"}
        self.complete(False)
        self.complete(True)
        self.complete(True)
        self.assertEqual({k: v for k, v in self.review().items() if k != "previous"}, before)

    def test_older_lessons_keep_their_last_score_when_the_questions_change(self):
        old = {"answers": {}, "score": 6, "total": 10, "submitted_at": "2026-12-03T20:00:00+01:00"}
        new_quiz = {"questions": QUESTIONS}
        steps = {
            "nhap": lambda: self.client.post("/api/lessons/bai-1/import-quiz", json={"lesson_quiz": new_quiz}),
            "xoa": lambda: self.client.delete("/api/lessons/bai-1/lesson-quiz"),
            "lam": lambda: self.attempt(10),
        }
        for name, step in steps.items():
            with self.subTest(name):
                self.use_install(name, [lesson(completed=True, lesson_quiz=quiz(last_attempt=old))])
                step()
                self.assertEqual(self.review()["history"][0], {
                    "at": old["submitted_at"], "kind": "quiz", "score": 6, "total": 10})

    def test_older_completed_lesson_is_reviewed_from_the_first_stage(self):
        self.use_install("hai", [lesson(completed=True)])
        self.post(grade="good")
        self.assertEqual(self.due_in(), 3)

    def test_postpone_and_undo(self):
        self.complete()
        self.today += timedelta(days=5)
        before = self.review()
        self.post(postpone_days=1)
        self.assertEqual((self.due_in(), self.review()["stage"]), (1, 0))
        self.post(undo=True)
        self.assertEqual(self.review(), before)
        self.post(grade="again")
        self.post(undo=True)
        self.assertEqual(self.review(), before)
        self.post(409, undo=True)

    def test_undo_never_removes_a_quiz_result(self):
        self.use_install("hai", [lesson(lesson_quiz=quiz())])
        self.complete()
        self.wait_until_due()
        self.post(grade="again")
        self.attempt(9)
        self.post(409, undo=True)
        self.assertEqual([item["kind"] for item in self.review()["history"]], ["read", "self", "quiz"])

    def test_invalid_requests_change_nothing(self):
        self.post(409, grade="good")
        self.complete()
        before = self.saved()
        for body in ({}, {"grade": "easy"}, {"grade": ["good"]}, {"postpone_days": 0}, {"postpone_days": 31},
                     {"postpone_days": True}, {"postpone_days": "1"}, {"grade": "good", "undo": True}, {"undo": "có"}):
            with self.subTest(body=body):
                self.post(400, **body)
        self.assertEqual(self.client.post("/api/lessons/khong-co/review", json={"grade": "good"}).status_code, 404)
        self.assertEqual(self.saved(), before)

    def test_file_study_result_is_recorded(self):
        study = {"session_id": SESSION, "questions": [{"id": "q1"}], "result": None}
        self.use_install("hai", [lesson(completed=True, file_study=study)])
        os.makedirs(learning_app.FILE_STUDY_DIR)
        with open(os.path.join(learning_app.FILE_STUDY_DIR, f"{SESSION}.json"), "w", encoding="utf-8") as file:
            json.dump({"lesson_id": "bai-1", "questions": [{"id": "q1", "correct_index": 2, "explanation": ""}]}, file)
        response = self.client.post(
            "/api/lessons/bai-1/file-study/grade", json={"session_id": SESSION, "answers": {"q1": 2}})
        self.assertEqual(response.status_code, 200)
        self.assertEqual((self.review()["history"][-1]["kind"], self.due_in()), ("file", 3))

    def test_editing_a_lesson_keeps_its_schedule(self):
        self.complete()
        before = self.review()
        body = {"title": "Tên mới", "tags": ["Toán"], "content": "Khác", "notes": "", "gemini_url": "", "gemini_anchor": ""}
        self.assertEqual(self.client.put("/api/lessons/bai-1", json=body).status_code, 200)
        self.assertEqual((self.saved()["title"], self.review()), ("Tên mới", before))

    def test_new_lesson_marked_as_studied_enters_the_calendar(self):
        created = self.client.post("/api/lessons", json={"title": "B", "tags": ["Toán"], "completed": True}).get_json()
        self.assertEqual(created["review"]["due"], "2026-12-26")
        self.assertEqual(self.client.get("/api/lessons").get_json()["review_intervals"], list(rs.INTERVALS))

    def test_history_is_bounded(self):
        self.use_install("hai", [lesson(lesson_quiz=quiz())])
        with mock.patch.object(rs, "HISTORY_LIMIT", 3):
            for right in range(5):
                self.attempt(right)
        self.assertEqual([item["score"] for item in self.review()["history"]], [2, 3, 4])

    def test_restore_keeps_good_records_and_drops_damaged_ones(self):
        good = {"stage": 2, "due": "2026-12-30", "history": [
            {"at": "2026-12-20T10:00:00+01:00", "kind": "quiz", "grade": "good", "score": 9, "total": 10}]}
        damaged = {"stage": -1, "due": "<b>", "history": [
            "x", {"kind": "quiz"}, {"at": "2026-12-20T10:00:00+01:00", "kind": "self", "score": 5, "total": 1}], "x": 1}
        package = [lesson("a", completed=True, review=good), lesson("b", review=damaged), lesson("c", review="hỏng")]
        response = self.client.post(
            "/api/backup/restore", headers=HEADERS,
            data={"file": (io.BytesIO(json.dumps(package).encode()), "a.json")})
        self.assertEqual(response.status_code, 200, response.get_data(as_text=True))
        a, b, c = json.loads(self.read("study_notes.json"))
        self.assertEqual(a["review"], good)
        self.assertEqual(b["review"], {"history": [{"at": "2026-12-20T10:00:00+01:00", "kind": "self"}]})
        self.assertNotIn("review", c)


class PrivatePhotoTests(DataSafetyCase):
    def test_a_personal_photo_is_never_written_to_the_published_folder(self):
        static = os.path.dirname(learning_app.ROMANTIC_PHOTO_PATH)
        self.assertEqual(self.client.get("/api/romantic-photo").status_code, 404)
        self.client.post("/api/romantic-photo", data={"file": (io.BytesIO(b"anh"), "a.jpg")})
        with self.client.get("/api/romantic-photo") as served:
            self.assertEqual(served.data, b"anh")
        self.assertFalse(os.path.exists(static))


del DataSafetyCase  # Imported as a base only; its own tests run from their module.

if __name__ == "__main__":
    unittest.main()
