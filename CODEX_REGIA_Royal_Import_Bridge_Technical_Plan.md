# CODEX REGIA --- Royal Import Bridge

## Technical Implementation Plan v1.0

**Status:** Architecture decisions confirmed\
**Target browsers:** Microsoft Edge + Google Chrome\
**Source:** Google Gemini\
**Destination:** New lesson in CODEX REGIA\
**Content format:** Rich content\
**Subject selection:** Manual\
**Import modes:** Single-response Quick Import + multi-response
Collection Import

------------------------------------------------------------------------

## 1. Confirmed architecture decisions

  -----------------------------------------------------------------------
  Decision                Confirmed choice        Implementation
                                                  consequence
  ----------------------- ----------------------- -----------------------
  Destination             New                     Every import opens the
                                                  New Lesson flow; do not
                                                  overwrite an existing
                                                  lesson

  Content                 Rich                    Preserve headings,
                                                  paragraphs, lists,
                                                  tables, code, LaTeX,
                                                  links and supported
                                                  images

  Subject                 Manual                  User selects the
                                                  subject/category in
                                                  CODEX REGIA

  Browser                 Both                    One Manifest V3
                                                  codebase for Edge and
                                                  Chrome

  Multi-response import   Yes                     Support selecting,
                                                  ordering and importing
                                                  multiple Gemini
                                                  responses as one lesson
  -----------------------------------------------------------------------

### Architectural principles

1.  Reuse CODEX REGIA's existing lesson creation and persistence
    mechanisms.
2.  Do not require a Gemini API key; extract only content already
    rendered in the user's Gemini page.
3.  Keep the extension independent of CODEX REGIA's internal frontend
    implementation through a versioned local API.
4.  Treat page content as untrusted input and sanitize HTML before
    rendering.
5.  Keep Quick Import fast and make Collection Mode an optional
    workflow.
6.  Do not save a lesson until the user reviews it and explicitly
    confirms.
7.  Preserve the order and boundaries of imported responses.

------------------------------------------------------------------------

## 2. Target architecture

``` text
Google Gemini page
       |
       v
Browser Extension (Manifest V3)
  - Gemini DOM adapter
  - Response extractor
  - Import button injector
  - Collection manager
  - Popup / options
  - Background service worker
       |
       | authenticated localhost API
       v
CODEX REGIA Flask backend
  - Pairing / token validation
  - Import session API
  - Payload validation
  - HTML sanitization
  - Session lifecycle
       |
       v
CODEX REGIA frontend
  - Import route
  - New Lesson Editor
  - Manual subject selection
  - Content review
       |
       v
Existing lesson save mechanism
       |
       v
study_notes.json
```

The extension should communicate with CODEX REGIA through a small,
versioned API. It should not directly manipulate CODEX REGIA's DOM from
the Gemini tab.

------------------------------------------------------------------------

## 3. User experience

### 3.1 Quick Import

The default workflow is one click on an import icon attached to a
completed Gemini response:

1.  User clicks the response-level import icon.
2.  Extension extracts the selected response.
3.  Extension normalizes its content into the import schema.
4.  Extension sends the payload to Flask.
5.  Flask creates a temporary import session and returns an import ID.
6.  Extension opens CODEX REGIA at the import route.
7.  CODEX REGIA fetches the session and opens the New Lesson Editor.
8.  The title and rich content are prefilled.
9.  User manually selects the subject.
10. User reviews and edits the content, then saves using the existing
    lesson-save function.

### 3.2 Collection Mode

Collection Mode allows the user to collect multiple Gemini responses
before importing them as one lesson.

Required features:

-   Add a response to the collection from its response-level icon.
-   Display the number of collected responses.
-   Remove individual responses.
-   Reorder responses.
-   Preserve the original content and source metadata for each response.
-   Import the collection as one new lesson.
-   Keep response boundaries visible in the resulting lesson.
-   Persist collection state in `chrome.storage.local`, not only in
    service-worker memory.

The collection UI should be optional and must not add steps to Quick
Import.

### 3.3 Collection ordering and section boundaries

The default output should preserve the sequence selected by the user.
Each response should remain a separately identifiable section.

Avoid blindly adding headings that conflict with headings already
present in the source. Prefer explicit section-boundary metadata in the
import model, with rendering handled by CODEX REGIA's existing
editor/parser.

------------------------------------------------------------------------

## 4. Extension project structure

``` text
gemini-codex-bridge/
├── manifest.json
├── background/
│   ├── service-worker.js
│   ├── api-client.js
│   └── tab-manager.js
├── content/
│   ├── content.js
│   ├── gemini-adapter.js
│   ├── dom-observer.js
│   ├── extractor.js
│   └── content.css
├── collection/
│   ├── collection-manager.js
│   └── collection-store.js
├── popup/
│   ├── popup.html
│   ├── popup.css
│   └── popup.js
├── options/
│   ├── options.html
│   ├── options.css
│   └── options.js
├── shared/
│   ├── constants.js
│   ├── messages.js
│   ├── validators.js
│   └── utils.js
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

### Module responsibilities

  -----------------------------------------------------------------------
  Module                              Responsibility
  ----------------------------------- -----------------------------------
  `service-worker.js`                 Coordinate extension messages and
                                      lifecycle

  `api-client.js`                     Authenticated communication with
                                      Flask

  `tab-manager.js`                    Open CODEX REGIA and navigate to
                                      the import route

  `gemini-adapter.js`                 Identify Gemini response containers
                                      and controls

  `dom-observer.js`                   Detect dynamically rendered
                                      responses and re-renders

  `extractor.js`                      Extract and normalize rich response
                                      content

  `collection-manager.js`             Add, remove and reorder responses

  `collection-store.js`               Persist collection state

  `popup.js`                          Expose Quick Import status and
                                      Collection Mode controls

  `options.js`                        Configure local endpoint and
                                      pairing
  -----------------------------------------------------------------------

### Manifest V3 starting point

This is a scaffold, not a final manifest. Confirm the actual local port,
URL patterns, CSP and required permissions during implementation.

``` json
{
  "manifest_version": 3,
  "name": "CODEX REGIA — Royal Import Bridge",
  "version": "1.0.0",
  "description": "Import Gemini responses into CODEX REGIA.",
  "permissions": ["storage", "tabs"],
  "host_permissions": [
    "https://gemini.google.com/*",
    "http://127.0.0.1:5000/*"
  ],
  "background": {
    "service_worker": "background/service-worker.js"
  },
  "content_scripts": [
    {
      "matches": ["https://gemini.google.com/*"],
      "js": ["content/content.js"],
      "css": ["content/content.css"],
      "run_at": "document_idle"
    }
  ],
  "action": {
    "default_popup": "popup/popup.html"
  },
  "options_page": "options/options.html"
}
```

Use the cross-browser `chrome.*` API surface supported by both Edge and
Chrome. Verify exact permission needs rather than requesting broad
permissions pre-emptively.

------------------------------------------------------------------------

## 5. Gemini DOM adapter

Gemini is a dynamic single-page application. DOM structure and CSS
classes can change, so the extension must not depend on one brittle
selector.

### 5.1 Selector strategy

Use this priority order:

1.  Stable semantic elements and accessibility attributes.
2.  Stable structural relationships within a response container.
3.  CSS selectors as fallbacks.
4.  Carefully bounded DOM heuristics as a last resort.

The adapter must identify:

-   The response container.
-   The response content region.
-   The response toolbar or insertion location for the import icon.
-   Whether the response is still streaming.
-   The response's stable identity for duplicate prevention.

### 5.2 MutationObserver

Use a single observer per relevant page context. Process only relevant
mutations and avoid rescanning the entire document for every change.

``` javascript
function observeGemini() {
  const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      detectNewResponses(mutation);
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  return observer;
}
```

Implementation requirements:

-   Detect newly rendered responses.
-   Reattach controls after Gemini re-renders a response.
-   Avoid inserting duplicate buttons.
-   Avoid observer loops caused by the extension's own DOM changes.
-   Disconnect or pause observers when the page context is no longer
    relevant.
-   Debounce or batch expensive DOM work.

### 5.3 Streaming detection

Do not rely only on a short period of DOM inactivity. Combine available
signals:

-   Gemini's visible stop-generation control, where present.
-   Relevant accessibility or DOM state.
-   Response content stability over a configurable interval.
-   Adapter-specific signals validated against the current Gemini UI.

If completion cannot be established confidently, disable import or ask
the user to wait.

------------------------------------------------------------------------

## 6. Rich content extraction

### 6.1 Normalized response model

Normalize each extracted response before sending it to Flask.

``` json
{
  "response_id": "response_001",
  "source": "gemini",
  "title": "DataFrame trong Pandas",
  "content": {
    "html": "<h2>...</h2><p>...</p>",
    "markdown": "## ...",
    "text": "..."
  },
  "metadata": {
    "conversation_url": "https://gemini.google.com/...",
    "captured_at": "ISO-8601 timestamp",
    "position": 1
  }
}
```

HTML is the preferred rich representation where the destination editor
supports it. Markdown is a useful portable fallback. Plain text is
useful for search, diagnostics and fallback display. Avoid sending
redundant representations if payload size becomes a concern.

### 6.2 Content mapping

  -----------------------------------------------------------------------
  Gemini content                      Import behavior
  ----------------------------------- -----------------------------------
  Headings                            Preserve heading level

  Paragraphs                          Preserve paragraph boundaries

  Bold / italic                       Preserve emphasis

  Ordered / unordered lists           Preserve list type and nesting

  Tables                              Preserve rows, columns and cell
                                      content

  Code blocks                         Preserve code, line breaks and
                                      language where available

  Inline code                         Preserve inline code formatting

  LaTeX                               Preserve delimiters and expression
                                      text

  Links                               Preserve label and validated
                                      destination URL

  Images                              Preserve only supported, valid
                                      image references

  Citations                           Preserve citation text and source
                                      links where available
  -----------------------------------------------------------------------

### 6.3 Tables

Do not flatten tables into whitespace-aligned plain text. Preserve table
structure and cell order. Verify compatibility with CODEX REGIA's
existing Markdown/table parser, including any support for merged cells.

### 6.4 Code blocks

Preserve:

-   Exact code characters.
-   Newlines and indentation.
-   Language metadata when available.
-   Code-block boundaries.

Do not convert code into ordinary paragraphs or escape it in a way that
changes the content.

### 6.5 LaTeX

Preserve the original math delimiters and expression text, including
`$...$`, `$$...$$`, `\\(...\\)` and `\\[...\\]` where present. Verify
how the existing CODEX REGIA renderer handles each form before
converting anything.

### 6.6 HTML security

Treat all extracted HTML as untrusted.

Before rendering:

-   Remove `script`, `iframe`, `object`, `embed` and other active
    content.
-   Remove event-handler attributes such as `onclick` and `onerror`.
-   Reject dangerous URL schemes such as `javascript:`.
-   Allow only a reviewed set of HTML elements and attributes.
-   Validate links and image URLs.
-   Do not copy Gemini's interactive controls or application UI.
-   Do not inject unsanitized content with `innerHTML`.

Use an established sanitizer if one is already present in the project;
otherwise select and document a suitable sanitizer rather than
implementing an incomplete HTML sanitizer from scratch.

------------------------------------------------------------------------

## 7. Flask Import API

Use a versioned API prefix:

``` text
/api/v1/imports
```

### 7.1 Proposed endpoints

  Method     Endpoint                          Purpose
  ---------- --------------------------------- ----------------------------------------
  `GET`      `/api/v1/health`                  Check whether CODEX REGIA is available
  `POST`     `/api/v1/imports`                 Create an import session
  `GET`      `/api/v1/imports/{id}`            Retrieve a pending import
  `POST`     `/api/v1/imports/{id}/complete`   Mark import as completed
  `DELETE`   `/api/v1/imports/{id}`            Cancel an import session

The exact route names should be reconciled with existing Flask
conventions before implementation.

### 7.2 Single-response request

``` json
{
  "schema_version": 1,
  "source": "gemini",
  "mode": "single",
  "title": "DataFrame trong Pandas",
  "responses": [
    {
      "response_id": "r001",
      "position": 1,
      "html": "<h2>DataFrame</h2>",
      "markdown": "## DataFrame"
    }
  ],
  "conversation": {
    "url": "https://gemini.google.com/...",
    "title": "Học Data Science"
  }
}
```

### 7.3 Collection request

``` json
{
  "schema_version": 1,
  "source": "gemini",
  "mode": "collection",
  "title": "DataFrame trong Pandas",
  "responses": [
    {
      "response_id": "r001",
      "position": 1,
      "html": "<h2>Tổng quan</h2>"
    },
    {
      "response_id": "r002",
      "position": 2,
      "html": "<h2>Thao tác cơ bản</h2>"
    },
    {
      "response_id": "r003",
      "position": 3,
      "html": "<h2>Ví dụ thực hành</h2>"
    }
  ]
}
```

### 7.4 Import session model

``` json
{
  "import_id": "opaque-random-id",
  "status": "pending",
  "source": "gemini",
  "mode": "collection",
  "created_at": "ISO-8601 timestamp",
  "expires_at": "ISO-8601 timestamp",
  "response_count": 3,
  "subject_id": null
}
```

Suggested states:

-   `pending`
-   `opened`
-   `completed`
-   `expired`
-   `cancelled`

The import ID is an identifier, not an authentication credential.

### 7.5 Pairing and authentication

Recommended local pairing flow:

1.  CODEX REGIA creates a short-lived pairing code.
2.  User enters the code in the extension's Options page.
3.  Flask validates the code.
4.  Flask issues a dedicated extension token.
5.  Extension stores the token in `chrome.storage.local`.
6.  Subsequent requests use an authorization header.

Security requirements:

-   Bind Flask to `127.0.0.1` unless the existing deployment requires
    otherwise.
-   Do not put tokens in URLs or imported content.
-   Support token revocation and re-pairing.
-   Enforce payload size limits and request validation.
-   Expire temporary import sessions.
-   Validate request origin and CORS behavior for extension-originated
    requests.
-   Do not use wildcard CORS as a shortcut.
-   Do not treat CORS as authentication.

------------------------------------------------------------------------

## 8. CODEX REGIA frontend integration

The destination must be the existing New Lesson Editor, not a separate
lesson-storage implementation.

### 8.1 Import flow

``` text
User clicks Import
       |
       v
Flask creates import session
       |
       v
Extension opens CODEX REGIA import route
       |
       v
Frontend reads import ID
       |
       v
GET /api/v1/imports/{id}
       |
       v
Validate and prepare content
       |
       v
Open New Lesson Editor
       |
       v
User manually selects subject
       |
       v
Prefill title and rich content
       |
       v
User reviews and edits
       |
       v
Existing Save Lesson Function
       |
       v
Existing persistence layer
```

### 8.2 Manual subject selection

Do not infer or automatically select a subject based on:

-   Gemini conversation title.
-   Response content.
-   Previously selected subject.
-   A default subject.

The user must select the subject in CODEX REGIA. Existing validation
should prevent saving if the required subject is missing.

### 8.3 Review-before-save

The editor should show:

-   Import source (Gemini).
-   Number of imported responses.
-   Editable lesson title.
-   Existing subject selector, initially unselected.
-   Rich imported content.
-   A clear indication that the lesson has not yet been saved.

Use the existing save function and validation. Do not create a parallel
save path.

### 8.4 Refresh and recovery

Use CODEX REGIA's existing URL/hash routing conventions if suitable.

Requirements:

-   Import ID is available after page refresh.
-   Pending session can be fetched again.
-   Completed sessions are not silently imported a second time.
-   Expired sessions show a clear message.
-   Unsaved user edits are protected using the application's existing
    draft/persistence behavior.
-   Leaving the editor with unsaved edits should follow the existing
    warning behavior.

------------------------------------------------------------------------

## 9. Files likely to change

  -----------------------------------------------------------------------
  File                                Expected change
  ----------------------------------- -----------------------------------
  `app.py`                            Add import API, pairing and session
                                      handling

  `templates/index.html`              Modify only if the existing page
                                      structure requires it

  `static/app.js`                     Handle import route, fetch session
                                      and prefill editor

  `static/style.css`                  Style import status and review
                                      indicators

  `requirements.txt`                  Add dependencies only when
                                      justified

  `config.json`                       Extend configuration only if
                                      appropriate

  `.gitignore`                        Exclude temporary imports and
                                      secrets

  `tests/test_gemini_import.py`       Add API and session tests
  -----------------------------------------------------------------------

These are candidate files, not confirmed edit locations. Confirm the
actual repository structure and existing function names during the
codebase audit.

### Temporary data

A possible layout:

``` text
data/
├── study_notes.json
└── gemini_imports/
    ├── pending/
    └── completed/
```

Temporary import data should be cleaned up according to session expiry.
The existing lesson repository remains the authoritative storage for
saved lessons.

------------------------------------------------------------------------

## 10. Error handling and recovery

  -----------------------------------------------------------------------
  Scenario                            Expected behavior
  ----------------------------------- -----------------------------------
  Gemini is still generating          Disable or reject import

  DOM selector no longer matches      Do not inject a misleading control;
                                      show a diagnosable failure

  Extracted content is empty          Reject import

  Collection is empty                 Disable collection import

  Flask is unavailable                Explain that CODEX REGIA must be
                                      running

  Request times out                   Retain captured content and allow
                                      retry

  Service worker is suspended         Restore collection from extension
                                      storage

  CODEX tab cannot open               Keep the pending session available

  Session expires                     Explain expiry and allow a fresh
                                      import

  User closes destination tab         Do not immediately delete the
                                      session

  Duplicate submission                Detect idempotently or ask for
                                      confirmation

  Lesson save fails                   Keep editor content intact
  -----------------------------------------------------------------------

Use an idempotency key or equivalent duplicate-submission protection so
retries do not create multiple unintended sessions or lessons.

------------------------------------------------------------------------

## 11. Testing and acceptance criteria

### 11.1 Extension tests

-   Detect Gemini response containers.
-   Add exactly one import control per response.
-   Never attach the control to user prompts.
-   Disable import while a response is streaming.
-   Recover after Gemini DOM re-render.
-   Add, remove and reorder collection items.
-   Keep Quick Import independent of Collection Mode.
-   Restore collection after extension service-worker suspension.
-   Work after browser restart and extension reload.

### 11.2 Content fidelity tests

  Content type     Acceptance criterion
  ---------------- ------------------------------------------------------
  Text             No unintended content loss
  Headings         Correct hierarchy
  Tables           Rows, columns and cell order preserved
  Code             Characters, indentation and line breaks preserved
  LaTeX            Expression and delimiters preserved
  Links            Valid destination URLs preserved
  Lists            Type and nesting preserved
  Multi-response   Correct response order and boundaries
  HTML             No active or dangerous content survives sanitization

### 11.3 Flask tests

-   Valid request.
-   Missing required fields.
-   Invalid token.
-   Revoked token.
-   Oversized payload.
-   Unknown import ID.
-   Expired session.
-   Duplicate request.
-   Complete and cancel operations.
-   Invalid HTML and dangerous URLs.
-   Concurrent import requests.

### 11.4 Integration tests

-   Edge → Flask → CODEX REGIA.
-   Chrome → Flask → CODEX REGIA.
-   Single-response import.
-   Multi-response import.
-   Multiple imports in quick succession.
-   Destination tab switching.
-   Refresh after import.
-   Manual subject selection.
-   Save lesson and verify persisted data.
-   Run all existing tests to detect regressions.

### 11.5 Definition of Done

-   [ ] One click imports one completed Gemini response.
-   [ ] Collection Mode imports multiple selected responses.
-   [ ] Rich content is preserved to the supported fidelity level.
-   [ ] Subject selection remains manual.
-   [ ] CODEX REGIA opens directly in New Lesson Editor.
-   [ ] No existing lesson is overwritten.
-   [ ] Unsaved content survives recoverable failures.
-   [ ] Collection survives service-worker suspension.
-   [ ] Edge and Chrome are supported.
-   [ ] Existing tests pass without regression.

------------------------------------------------------------------------

## 12. Implementation milestones

  -----------------------------------------------------------------------
  Milestone               Work                    Deliverable
  ----------------------- ----------------------- -----------------------
  M1 --- DOM audit        Inspect Gemini response Verified selectors and
                          DOM and toolbar         completion signals

  M2 --- Extension        Manifest, content       Icon appears in the
  skeleton                script and response     correct location
                          icon                    

  M3 --- Extraction       Extract and normalize   Reliable
  engine                  rich content            single-response payload

  M4 --- Collection       Add, remove, reorder    Working multi-response
  manager                 and persist items       collection

  M5 --- Flask API        Pairing, validation and Authenticated local
                          import sessions         import API

  M6 --- CODEX            Import route and editor End-to-end Quick Import
  integration             prefill                 

  M7 --- Security and     Sanitization, expiry,   Hardened import flow
  recovery                retry and recovery      

  M8 --- QA and polish    Cross-browser and       Release candidate
                          regression testing      
  -----------------------------------------------------------------------

### Recommended order

Complete M1 before committing to the extension's DOM implementation.
Complete a vertical-slice Quick Import (M2--M3, M5--M6) before polishing
Collection Mode. This validates the entire route from Gemini to the
existing lesson editor early.

------------------------------------------------------------------------

## 13. Codebase audit required before implementation

The README and high-level architecture are not enough to safely
determine exact integration points. Inspect the actual source before
editing.

Priority files:

1.  `app.py`
2.  `static/app.js`
3.  `templates/index.html`
4.  `static/style.css`
5.  Existing tests
6.  Current lesson data schema and save functions
7.  Existing routing, hash navigation and refresh-persistence
    implementation

The audit must identify:

-   The actual New Lesson Editor initialization function.
-   The existing lesson save function and validation rules.
-   Subject selection data and behavior.
-   The current content editor and supported formats.
-   Existing table, code and LaTeX rendering support.
-   Flask startup host and port.
-   Existing authentication, CORS and request-size settings.
-   Existing test commands and regression coverage.

After the audit, produce an implementation specification with exact file
paths, functions, API contracts, data transformations and test cases. Do
not guess function names or replace existing behavior based only on this
plan.

------------------------------------------------------------------------

## 14. Future extensibility

The architecture can later support other AI sources without changing the
destination workflow:

``` text
Gemini adapter ───┐
ChatGPT adapter ──┼──> Universal Import Engine
Claude adapter ───┘       |
                          v
                 Normalization
                 Collection
                 Validation
                          |
                          v
                    CODEX REGIA
```

This is a future direction, not part of v1.0. The first release should
focus on a reliable Gemini adapter and a stable import contract.

------------------------------------------------------------------------

## 15. Final v1.0 scope

**CODEX REGIA --- Royal Import Bridge v1.0**

-   Microsoft Edge and Google Chrome support.
-   Response-level import button on Gemini.
-   One-click Quick Import.
-   Multi-response Collection Mode.
-   Rich HTML/Markdown extraction.
-   Preservation of tables, code and LaTeX where supported by the
    destination.
-   Manual subject selection.
-   Direct navigation to New Lesson Editor.
-   Review before saving.
-   Authenticated localhost API.
-   Temporary import sessions, expiry and retry.
-   Sanitization and regression testing.

**Immediate next action:** provide the CODEX REGIA source repository as
a ZIP. Perform the codebase audit first, then prepare the exact
implementation specification before modifying the application.
