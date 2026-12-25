# Copilot Instructions

## Build and run

- This is a Windows-first Flask application with no packaging/build step.
- Preferred setup and launch:
  - `start_learning_master.bat`
- Manual setup and launch:
  - `py -3 -m venv .venv`
  - `.\.venv\Scripts\python.exe -m pip install -r requirements.txt`
  - `.\.venv\Scripts\python.exe app.py`
- The app listens on `http://127.0.0.1:5000`.
- Set `LEARNING_MASTER_DEBUG=1` only when Flask debug/auto-reloader behavior is needed. Debug is off by default.
- `GEMINI_API_KEY` supplies the Gemini key when `config.json` does not contain one.
- Do not commit `config.json`, `.env*`, or anything under `data/`; they are ignored and may contain personal study data or credentials.
- If `.venv` was moved from another checkout or breaks, recreate it instead of reusing the old Scripts or `pyvenv.cfg`.

## Test commands

- Run the full suite:
  - `test_learning_master.bat`
  - `".venv\Scripts\python.exe" -m unittest discover -s tests -v`
- Run one test file:
  - `".venv\Scripts\python.exe" -m unittest discover -s tests -p "test_app.py" -v`
  - `".venv\Scripts\python.exe" -m unittest discover -s tests -p "test_gemini_import.py" -v`
- Run one named test:
  - `".venv\Scripts\python.exe" -m unittest -v tests.test_app.StudySectionTests.test_replace_markdown_section_preserves_unrelated_content_verbatim`
- There is no separate lint or build command/configuration in the repository.

## Architecture

- `app.py` is the monolithic Flask backend and primary integration point. It owns lesson, subject, attachment, statistics, Gemini, file-study, media, painting, and quiz routes.
- `templates/index.html`, `static/app.js`, `static/codex.css`, and `static/style.css` are the browser UI. `style.css` is imported into `@layer base` and supplies structure; `codex.css` is unlayered, so it always wins. Make visual changes in `codex.css`, and do not add `!important` to `style.css`, because inside a layer it would outrank the theme. `app.js` is plain JavaScript in a single IIFE; it owns navigation, persisted UI state, Markdown/LaTeX rendering helpers, quiz behavior, and API calls. There is no frontend framework or bundler.
- `import_bridge.py` defines a Flask Blueprint for the Gemini import bridge and is registered into `app.py` at startup. It provides pairing, CORS-allowlisted extension endpoints, HTML sanitization, Markdown conversion, import sessions, and idempotency handling.
- `review_schedule.py` holds the spaced-review rules as pure functions over a lesson's `review` record (`stage`, `due`, `history`, `previous`). Set `completed` only through `_set_completed()`, record every graded question set with `record_score()`, and call `ensure()` before replacing or deleting a question set so its last score is kept. The browser only displays the schedule; it never computes a new due date.
- `backup.py` is a second Blueprint for whole-study backup and restore. It validates the entire package before touching anything, writes a safety copy to `data/backups/`, and rolls back on failure. Never add `gemini_api_key` or `bridge_tokens` to a package; a new persistent file or folder must be added here too, or it will be missing from backups.
- `gemini-codex-bridge/` is an independent Manifest V3 browser extension for importing content from Gemini. It uses vanilla JavaScript modules and is loaded unpacked; it has no npm build step.
- The repository uses local JSON files rather than a database:
  - `data/study_notes.json`: lessons and study state
  - `config.json`: subjects, Gemini settings, bookmarks, and bridge tokens
  - `data/uploads/`: lesson attachments
  - `data/file_study_sessions/`: file-study answers and sessions
  - `data/gemini_imports/`: pending/completed imports
- Gemini access is backend-mediated. `app.py` distinguishes light tasks from heavy tasks, prioritizes model lists by task tier, tracks in-RAM model cooldowns for HTTP 429/500/503 responses, and retries JSON-heavy operations with larger output limits. Configured models are not overwritten when a fallback is selected.
- Office extraction and file-study limits are enforced in `app.py`; supported modern Office types are `.docx`, `.xlsx`, and `.pptx`, while legacy `.doc`, `.xls`, and `.ppt` are not supported.

## Key repository conventions

- Persistence changes should be made through the existing JSON helpers. `_read_lessons()`/`_write_lessons()` use `_file_lock = threading.RLock()`, and writes go to a `.tmp` file before `os.replace()`. Preserve that locking and atomic-write pattern for new persistent files.
- `_ensure_data_file()` migrates legacy root-level `study_notes.json` and `uploads/` into `data/`. Tests patch `DATA_DIR`, `DATA_FILE`, `CONFIG_FILE`, `UPLOAD_DIR`, and legacy paths, so backend changes should keep path constants patchable and avoid hidden absolute paths.
- `PUT /api/lessons/<id>` takes an optional `base` (the editable fields as they were when editing began) and does a three-way merge per field; a 409 with `conflict_fields` means both sides changed the same field. `POST /api/lessons` takes a `client_request_id` so a retry cannot create a second lesson. Keep sending both from the editor.
- Unsaved work lives in `localStorage`: `lm_draft:<target>:<page id>` for lessons, `lm_quiz_draft:*` for answers (stamped with the question set), and `lm_timer_run` for the running timer. Leave the editor through `leaveEditor()`/`endEditing()`.
- The extension keeps collected responses until `/api/v1/imports/<id>/status` reports `completed`, and then removes only the ones that were sent.
- Personal photos belong in `data/`. Never write one to `static/` or any other tracked folder: the repository is public.
- `POST /api/stats/pomodoro` takes a `run_id`, because several tabs can finish the same timer run at the same moment.
- Preserve Markdown verbatim around targeted updates. `_replace_markdown_section()`, `_insert_into_markdown_section()`, `_append_lesson_content()`, and `_merge_study_sections()` have specific newline and progress-preservation behavior covered by tests.
- API routes are grouped directly in `app.py` and return JSON through `jsonify`; the import bridge has routes under `/api/v1/`. When adding bridge behavior, keep pairing/token checks, payload limits, idempotency, sanitization, and the extension origin allowlist intact.
- Uploaded files and Gemini parts use the existing MIME allowlists and 25 MB upload limit. Do not add unrestricted file parsing or raw HTML rendering.
- The browser UI keeps theme, font size, hidden-notes state, and timer duration in `localStorage`; navigation state is persisted through URL hashes and `lm_nav_state` in `sessionStorage`. When changing navigation, preserve F5 recovery and scroll/bookmark behavior.
- The UI uses custom confirmation and rank-result components rather than native `window.confirm()`/`window.alert()` for destructive or quiz flows.
- Server-rendered asset cache busting derives a version from the modification times of `static/style.css`, `static/codex.css`, and `static/app.js` in `index()`.
- The extension and bridge are paired locally with short-lived pairing codes and bearer bridge tokens. Import HTML must pass the allowlist/sanitizer before Markdown conversion or storage.
