"""Spaced review: when a finished lesson should come back, and what happened each time it did.

A lesson that has been marked as studied carries one `review` record:

    stage    position in INTERVALS
    due      local date (YYYY-MM-DD) of the next review
    history  what was done and when, newest last: {at, kind, grade?, score?, total?}
    previous schedule before the last self-grade or postponement, so it can be undone

Remembering well moves one stage up, a partial memory repeats the stage, forgetting starts over.
Reviewing ahead of time can bring the next review closer but never pushes it further away, so
retaking the same quiz five times in an evening does not count as five spaced reviews.
"""

from __future__ import annotations

from datetime import date, datetime, timedelta

INTERVALS = (1, 3, 7, 14, 30, 60, 120)
GRADES = ("again", "hard", "good")
KINDS = ("read", "quiz", "file", "self")
HISTORY_LIMIT = 100
MAX_POSTPONE_DAYS = 30


def grade_for_score(score: int, total: int) -> str:
    share = score / total if total else 0
    return "good" if share >= 0.8 else "hard" if share >= 0.5 else "again"


def _day(value) -> date | None:
    try:
        return date.fromisoformat(value)
    except (TypeError, ValueError):
        return None


def _is_count(value) -> bool:
    return isinstance(value, int) and not isinstance(value, bool) and value >= 0


def _clean_entry(raw) -> dict | None:
    if not isinstance(raw, dict) or raw.get("kind") not in KINDS:
        return None
    try:
        datetime.fromisoformat(raw.get("at"))
    except (TypeError, ValueError):
        return None
    entry = {"at": raw["at"], "kind": raw["kind"]}
    if raw.get("grade") in GRADES:
        entry["grade"] = raw["grade"]
    score, total = raw.get("score"), raw.get("total")
    if _is_count(score) and _is_count(total) and 0 < total and score <= total:
        entry.update(score=score, total=total)
    return entry


def _clean_schedule(raw) -> dict:
    """Return {stage, due} when both are usable, otherwise an empty dict."""
    if not isinstance(raw, dict) or not _day(raw.get("due")) or not _is_count(raw.get("stage")):
        return {}
    return {"stage": min(raw["stage"], len(INTERVALS) - 1), "due": raw["due"]}


def clean(raw) -> dict | None:
    """Keep only what this module wrote; used for data that comes from a backup file."""
    if not isinstance(raw, dict):
        return None
    history = raw.get("history")
    entries = [_clean_entry(item) for item in history] if isinstance(history, list) else []
    return {**_clean_schedule(raw), "history": [item for item in entries if item][-HISTORY_LIMIT:]}


def _seed_history(lesson: dict) -> list[dict]:
    """Versions before the calendar kept only the latest result of each question set."""
    quiz = lesson.get("lesson_quiz")
    study = lesson.get("file_study")
    attempt = quiz.get("last_attempt") if isinstance(quiz, dict) else None
    result = study.get("result") if isinstance(study, dict) else None
    entries = []
    if isinstance(attempt, dict):
        entries.append(_clean_entry({
            "at": attempt.get("submitted_at"), "kind": "quiz",
            "score": attempt.get("score"), "total": attempt.get("total"),
        }))
    if isinstance(result, dict):
        entries.append(_clean_entry({
            "at": result.get("graded_at"), "kind": "file",
            "score": result.get("correct_count"), "total": result.get("question_count"),
        }))
    return sorted((item for item in entries if item), key=lambda item: datetime.fromisoformat(item["at"]).timestamp())


def ensure(lesson: dict) -> dict:
    """Return the lesson's review record. Call before replacing a question set, or its score is lost."""
    review = lesson.get("review")
    if not isinstance(review, dict) or not isinstance(review.get("history"), list):
        review = {"history": _seed_history(lesson)}
        lesson["review"] = review
    return review


def _add_entry(review: dict, entry: dict) -> None:
    review["history"] = [*review["history"], entry][-HISTORY_LIMIT:]


def _set_due(review: dict, stage: int, today: date, days: int | None = None) -> None:
    review["stage"] = stage
    review["due"] = (today + timedelta(days=INTERVALS[stage] if days is None else days)).isoformat()


def _apply_grade(review: dict, grade: str, today: date) -> None:
    schedule = _clean_schedule(review) or {"stage": 0, "due": today.isoformat()}
    stage, due = schedule["stage"], _day(schedule["due"])
    if grade == "again":
        _set_due(review, 0, today)
    elif today >= due:
        _set_due(review, stage if grade == "hard" else min(stage + 1, len(INTERVALS) - 1), today)
    elif grade == "hard" and today + timedelta(days=INTERVALS[stage]) < due:
        _set_due(review, stage, today)


def mark_studied(lesson: dict, now: str, today: date) -> None:
    """The lesson was just marked as studied. Un-marking and re-marking by mistake changes nothing."""
    review = ensure(lesson)
    schedule = _clean_schedule(review)
    if schedule and _day(schedule["due"]) > today:
        return
    review.pop("previous", None)
    _add_entry(review, {"at": now, "kind": "read"})
    _set_due(review, schedule.get("stage", 0), today)


def record_score(lesson: dict, kind: str, score: int, total: int, now: str, today: date) -> None:
    """A graded question set. It moves the schedule only once the lesson counts as studied."""
    review = ensure(lesson)
    grade = grade_for_score(score, total)
    review.pop("previous", None)
    _add_entry(review, {"at": now, "kind": kind, "grade": grade, "score": score, "total": total})
    if lesson.get("completed"):
        _apply_grade(review, grade, today)


def self_grade(lesson: dict, grade: str, now: str, today: date) -> None:
    review = ensure(lesson)
    previous = _clean_schedule(review)
    _apply_grade(review, grade, today)
    _add_entry(review, {"at": now, "kind": "self", "grade": grade})
    review["previous"] = {**previous, "graded": True}


def postpone(lesson: dict, days: int, today: date) -> None:
    review = ensure(lesson)
    previous = _clean_schedule(review)
    start = max(today, _day(previous["due"])) if previous else today
    _set_due(review, previous.get("stage", 0), start, days)
    review["previous"] = {**previous, "graded": False}


def undo(lesson: dict) -> bool:
    """Take back the last self-grade or postponement."""
    review = ensure(lesson)
    previous = review.pop("previous", None)
    if not isinstance(previous, dict):
        return False
    if previous.get("graded") and review["history"] and review["history"][-1].get("kind") == "self":
        review["history"] = review["history"][:-1]
    review.pop("stage", None)
    review.pop("due", None)
    review.update(_clean_schedule(previous))
    return True
