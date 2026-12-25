import base64
import hashlib
import hmac
import html
import json
import os
import re
import secrets
import threading
import time
import urllib.parse
import urllib.request
from datetime import datetime, timedelta, timezone
from html.parser import HTMLParser
from flask import Blueprint, jsonify, request, send_from_directory

IMPORT_BRIDGE_VERSION = "1.0.0"
IMPORT_SESSION_TTL_SECONDS = 3600  # 1 hour
PAIRING_CODE_TTL_SECONDS = 300   # 5 minutes
MAX_IMPORT_PAYLOAD_BYTES = 8 * 1024 * 1024  # 8 MB
MAX_IMPORT_IMAGE_BYTES = 5 * 1024 * 1024    # 5 MB per image
MAX_COLLECTION_RESPONSES = 50

_bridge_lock = threading.RLock()
_pairing_codes: dict[str, dict] = {}
_idempotency_cache: dict[str, dict] = {}

_STRIP_CONTENT_TAGS = {
    "script", "style", "iframe", "object", "embed", "svg", "noscript",
    "template", "form", "input", "button", "select", "textarea", "option",
}
_VOID_TAGS = {"br", "hr", "img"}
_ALLOWED_TAGS = {
    "h1", "h2", "h3", "h4", "h5", "h6",
    "p", "br", "hr",
    "strong", "b", "em", "i", "u", "s", "del",
    "code", "pre", "blockquote",
    "ul", "ol", "li",
    "table", "thead", "tbody", "tfoot", "tr", "th", "td",
    "a", "img", "figure", "figcaption", "span", "div", "sup", "sub", "cite",
}
_SAFE_LINK_SCHEMES = {"http", "https", "mailto"}
_SAFE_IMAGE_DATA_RE = re.compile(
    r"^data:image/(?:png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$",
    re.IGNORECASE,
)


def _utc_now() -> datetime:
    return datetime.now(timezone.utc)


def _to_iso(dt: datetime) -> str:
    return dt.isoformat()


def _parse_iso(value: str) -> datetime | None:
    if not value:
        return None
    try:
        dt = datetime.fromisoformat(value)
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt
    except ValueError:
        return None


def _hash_token(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


def _is_safe_url(url: str, *, allow_image_data: bool = False) -> bool:
    if not url or not isinstance(url, str):
        return False
    candidate = url.strip()
    if not candidate or len(candidate) > 4096:
        return False
    if allow_image_data and _SAFE_IMAGE_DATA_RE.match(candidate):
        return True
    parsed = urllib.parse.urlparse(candidate)
    return parsed.scheme.lower() in _SAFE_LINK_SCHEMES and bool(parsed.netloc or parsed.scheme.lower() == "mailto")


def _extract_code_language(attrs: dict[str, str]) -> str:
    for key in ("data-lang", "data-language"):
        val = (attrs.get(key) or "").strip()
        if val and re.match(r"^[a-zA-Z0-9_+-]{1,32}$", val):
            return val.lower()
    cls = attrs.get("class") or ""
    match = re.search(r"(?:^|\s)(?:language-|lang-)([a-zA-Z0-9_+-]{1,32})(?:\s|$)", cls)
    if match:
        return match.group(1).lower()
    return ""


class _SanitizingHTMLParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=False)
        self.parts: list[str] = []
        self._skip_depth = 0
        self._open_stack: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        tag = tag.lower()
        if tag in _STRIP_CONTENT_TAGS:
            self._skip_depth += 1
            return
        if self._skip_depth > 0 or tag not in _ALLOWED_TAGS:
            return

        attr_map = {k.lower(): (v or "") for k, v in attrs if k and not k.lower().startswith("on")}
        safe_attrs: list[str] = []
        if tag == "a":
            href = attr_map.get("href", "").strip()
            if _is_safe_url(href):
                safe_attrs.append(f'href="{html.escape(href, quote=True)}"')
        elif tag == "img":
            src = attr_map.get("src", "").strip()
            if not _is_safe_url(src, allow_image_data=True):
                return
            safe_attrs.append(f'src="{html.escape(src, quote=True)}"')
            alt = attr_map.get("alt", "").strip()[:200]
            if alt:
                safe_attrs.append(f'alt="{html.escape(alt, quote=True)}"')
        elif tag in {"code", "pre"}:
            lang = _extract_code_language(attr_map)
            if lang:
                safe_attrs.append(f'data-lang="{html.escape(lang, quote=True)}"')

        attr_str = (" " + " ".join(safe_attrs)) if safe_attrs else ""
        if tag in _VOID_TAGS:
            self.parts.append(f"<{tag}{attr_str}>")
        else:
            self._open_stack.append(tag)
            self.parts.append(f"<{tag}{attr_str}>")

    def handle_endtag(self, tag: str) -> None:
        tag = tag.lower()
        if tag in _STRIP_CONTENT_TAGS:
            if self._skip_depth > 0:
                self._skip_depth -= 1
            return
        if self._skip_depth > 0 or tag not in _ALLOWED_TAGS or tag in _VOID_TAGS:
            return
        if tag in self._open_stack:
            while self._open_stack:
                top = self._open_stack.pop()
                self.parts.append(f"</{top}>")
                if top == tag:
                    break

    def handle_data(self, data: str) -> None:
        if self._skip_depth == 0:
            self.parts.append(html.escape(data, quote=False))

    def handle_entityref(self, name: str) -> None:
        if self._skip_depth == 0:
            self.parts.append(f"&{name};")

    def handle_charref(self, name: str) -> None:
        if self._skip_depth == 0:
            self.parts.append(f"&#{name};")


def sanitize_import_html(raw_html: str) -> str:
    if not raw_html or not isinstance(raw_html, str):
        return ""
    parser = _SanitizingHTMLParser()
    parser.feed(raw_html)
    parser.close()
    while parser._open_stack:
        parser.parts.append(f"</{parser._open_stack.pop()}>")
    return "".join(parser.parts).strip()


class _HTMLToMarkdownParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.out: list[str] = []
        self._in_pre = False
        self._pre_lang = ""
        self._pre_buf: list[str] = []
        self._in_code_inline = False
        self._list_stack: list[tuple[str, int]] = []
        self._li_depth = 0
        self._li_at_start = False
        self._in_link = False
        self._link_href = ""
        self._link_text: list[str] = []
        self._in_blockquote = False
        self._bq_at_start = False
        self._in_table = False
        self._table_rows: list[list[str]] = []
        self._current_row: list[str] = []
        self._in_cell = False
        self._cell_buf: list[str] = []

    def _emit(self, text: str) -> None:
        if self._in_pre:
            self._pre_buf.append(text)
        elif self._in_cell:
            self._cell_buf.append(text)
        elif self._in_link:
            self._link_text.append(text)
        else:
            self.out.append(text)

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        tag = tag.lower()
        attr_map = {k.lower(): (v or "") for k, v in attrs}

        if tag == "pre":
            self._in_pre = True
            self._pre_lang = _extract_code_language(attr_map)
            self._pre_buf = []
            return
        if tag == "code":
            if self._in_pre:
                if not self._pre_lang:
                    self._pre_lang = _extract_code_language(attr_map)
            else:
                self._in_code_inline = True
                self._emit("`")
            return
        if self._in_pre:
            if tag == "br":
                self._pre_buf.append("\n")
            return

        if tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            level = int(tag[1])
            self._emit(f"\n\n{'#' * level} ")
        elif tag == "p":
            if self._in_cell:
                if self._cell_buf:
                    self._cell_buf.append(" ")
            elif self._li_depth > 0:
                if self._li_at_start:
                    self._li_at_start = False
                else:
                    indent = "  " * max(1, len(self._list_stack))
                    self._emit(f"\n{indent}")
            elif self._in_blockquote:
                if self._bq_at_start:
                    self._bq_at_start = False
                else:
                    self._emit("\n> ")
            else:
                self._emit("\n\n")
        elif tag == "br":
            self._emit(" " if self._in_cell else "\n")
        elif tag == "hr":
            self._emit("\n\n---\n\n")
        elif tag in {"strong", "b"}:
            self._li_at_start = False
            self._bq_at_start = False
            self._emit("**")
        elif tag in {"em", "i"}:
            self._li_at_start = False
            self._bq_at_start = False
            self._emit("*")
        elif tag in {"s", "del"}:
            self._li_at_start = False
            self._bq_at_start = False
            self._emit("~~")
        elif tag == "blockquote":
            self._in_blockquote = True
            self._bq_at_start = True
            self._emit("\n\n> ")
        elif tag == "ul":
            self._li_at_start = False
            self._list_stack.append(("ul", 0))
            if len(self._list_stack) == 1:
                self._emit("\n")
        elif tag == "ol":
            self._li_at_start = False
            self._list_stack.append(("ol", 0))
            if len(self._list_stack) == 1:
                self._emit("\n")
        elif tag == "li":
            self._li_depth += 1
            self._li_at_start = True
            indent = "  " * max(0, len(self._list_stack) - 1)
            if self._list_stack:
                kind, count = self._list_stack[-1]
                count += 1
                self._list_stack[-1] = (kind, count)
                marker = f"{count}." if kind == "ol" else "-"
            else:
                marker = "-"
            self._emit(f"\n{indent}{marker} ")
        elif tag == "a":
            href = attr_map.get("href", "").strip()
            if _is_safe_url(href):
                self._in_link = True
                self._link_href = href
                self._link_text = []
        elif tag == "img":
            src = attr_map.get("src", "").strip()
            alt = (attr_map.get("alt", "").strip() or "image").replace("\n", " ").replace("[", "(").replace("]", ")")
            if _is_safe_url(src, allow_image_data=True):
                self._emit(f"\n\n![{alt}]({src})\n\n")
        elif tag == "figcaption":
            self._emit("\n*")
        elif tag == "table":
            self._in_table = True
            self._table_rows = []
        elif tag == "tr" and self._in_table:
            self._current_row = []
        elif tag in {"th", "td"} and self._in_table:
            self._in_cell = True
            self._cell_buf = []

    def handle_endtag(self, tag: str) -> None:
        tag = tag.lower()
        if tag == "pre":
            code_text = "".join(self._pre_buf).strip("\r\n")
            fence = f"```{self._pre_lang}\n{code_text}\n```"
            self._in_pre = False
            self._pre_lang = ""
            self._pre_buf = []
            self._emit(f"\n\n{fence}\n\n")
            return
        if tag == "code":
            if not self._in_pre and self._in_code_inline:
                self._in_code_inline = False
                self._emit("`")
            return
        if self._in_pre:
            return

        if tag in {"h1", "h2", "h3", "h4", "h5", "h6"}:
            self._emit("\n\n")
        elif tag == "p" and not self._in_cell:
            if self._li_depth == 0 and not self._in_blockquote:
                self._emit("\n\n")
        elif tag == "li":
            if self._li_depth > 0:
                self._li_depth -= 1
            self._li_at_start = False
        elif tag in {"strong", "b"}:
            self._emit("**")
        elif tag in {"em", "i"}:
            self._emit("*")
        elif tag in {"s", "del"}:
            self._emit("~~")
        elif tag == "blockquote":
            self._in_blockquote = False
            self._bq_at_start = False
            self._emit("\n\n")
        elif tag == "figcaption":
            self._emit("*\n\n")
        elif tag in {"ul", "ol"}:
            if self._list_stack:
                self._list_stack.pop()
            if not self._list_stack:
                self._emit("\n\n")
        elif tag == "a" and self._in_link:
            label = "".join(self._link_text).strip() or self._link_href
            href = self._link_href
            self._in_link = False
            self._link_href = ""
            self._link_text = []
            self._emit(f"[{label}]({href})")
        elif tag in {"th", "td"} and self._in_cell:
            cell = " ".join("".join(self._cell_buf).split()).replace("|", "\\|")
            self._current_row.append(cell)
            self._in_cell = False
            self._cell_buf = []
        elif tag == "tr" and self._in_table:
            if self._current_row:
                self._table_rows.append(self._current_row)
            self._current_row = []
        elif tag == "table" and self._in_table:
            self._in_table = False
            if self._table_rows:
                col_count = max(len(r) for r in self._table_rows)
                lines = []
                for idx, row in enumerate(self._table_rows):
                    padded = row + [""] * (col_count - len(row))
                    lines.append("| " + " | ".join(padded) + " |")
                    if idx == 0:
                        lines.append("| " + " | ".join(["---"] * col_count) + " |")
                self._emit("\n\n" + "\n".join(lines) + "\n\n")
            self._table_rows = []

    def handle_data(self, data: str) -> None:
        if self._in_pre:
            self._pre_buf.append(data)
            return
        if self._li_at_start:
            data = data.lstrip()
            if not data:
                return
            self._li_at_start = False
        if self._bq_at_start:
            data = data.lstrip()
            if not data:
                return
            self._bq_at_start = False
        if self._in_blockquote and "\n" in data:
            data = data.replace("\n", "\n> ")
        self._emit(data)


def html_to_codex_markdown(sanitized_html: str) -> str:
    if not sanitized_html:
        return ""
    parser = _HTMLToMarkdownParser()
    parser.feed(sanitized_html)
    parser.close()
    raw = "".join(parser.out)
    raw = re.sub(r"\n{3,}", "\n\n", raw)
    return raw.strip()


def _allowed_cors_origin(origin: str) -> str | None:
    if not origin:
        return None
    origin = origin.strip()
    if origin in {"http://127.0.0.1:5000", "http://localhost:5000"}:
        return origin
    if re.match(r"^(?:chrome-extension|extension|moz-extension)://[a-zA-Z0-9_-]{8,64}$", origin):
        return origin
    return None


def register_import_bridge(app, *, get_data_dir, read_config, write_config, file_lock):
    bp = Blueprint("import_bridge", __name__)

    def _imports_root() -> str:
        return os.path.join(get_data_dir(), "gemini_imports")

    def _pending_dir() -> str:
        return os.path.join(_imports_root(), "pending")

    def _completed_dir() -> str:
        return os.path.join(_imports_root(), "completed")

    def _images_dir() -> str:
        return os.path.join(_imports_root(), "images")

    def _ensure_dirs() -> None:
        os.makedirs(_pending_dir(), exist_ok=True)
        os.makedirs(_completed_dir(), exist_ok=True)
        os.makedirs(_images_dir(), exist_ok=True)

    def _cache_single_image(src: str) -> str:
        os.makedirs(_images_dir(), exist_ok=True)
        ext_map = {
            "image/png": "png",
            "image/jpeg": "jpg",
            "image/jpg": "jpg",
            "image/webp": "webp",
            "image/gif": "gif",
        }
        m_data = re.match(r"^data:(image/(?:png|jpeg|jpg|webp|gif));base64,([A-Za-z0-9+/=]+)$", src, re.IGNORECASE)
        if m_data:
            mime = m_data.group(1).lower()
            try:
                raw_bytes = base64.b64decode(m_data.group(2), validate=True)
            except Exception:
                return src
            if not raw_bytes or len(raw_bytes) > MAX_IMPORT_IMAGE_BYTES:
                return src
            ext = ext_map.get(mime, "png")
            fname = f"{hashlib.sha256(raw_bytes).hexdigest()[:24]}.{ext}"
            fpath = os.path.join(_images_dir(), fname)
            if not os.path.isfile(fpath):
                with open(fpath, "wb") as f:
                    f.write(raw_bytes)
            return f"/api/v1/import-images/{fname}"

        if src.startswith("http://") or src.startswith("https://"):
            try:
                req = urllib.request.Request(
                    src,
                    headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"},
                )
                with urllib.request.urlopen(req, timeout=6) as resp:
                    ctype = (resp.headers.get("Content-Type") or "").split(";")[0].strip().lower()
                    raw_bytes = resp.read(MAX_IMPORT_IMAGE_BYTES + 1)
                if not raw_bytes or len(raw_bytes) > MAX_IMPORT_IMAGE_BYTES:
                    return src
                if ctype and not ctype.startswith("image/"):
                    return src
                ext = ext_map.get(ctype)
                if not ext:
                    url_ext = os.path.splitext(urllib.parse.urlparse(src).path)[1].lower().lstrip(".")
                    ext = url_ext if url_ext in {"png", "jpg", "jpeg", "webp", "gif"} else "jpg"
                fname = f"{hashlib.sha256(raw_bytes).hexdigest()[:24]}.{ext}"
                fpath = os.path.join(_images_dir(), fname)
                if not os.path.isfile(fpath):
                    with open(fpath, "wb") as f:
                        f.write(raw_bytes)
                return f"/api/v1/import-images/{fname}"
            except Exception:
                return src
        return src

    def _cache_markdown_images(md_text: str) -> str:
        def _repl(match):
            alt, url = match.group(1), match.group(2).strip()
            cached = _cache_single_image(url)
            return f"![{alt}]({cached})"
        return re.sub(r"!\[([^\]]*)\]\(([^)]+)\)", _repl, md_text)

    def _cleanup_expired_pending() -> None:
        pending_dir = _pending_dir()
        if not os.path.isdir(pending_dir):
            return
        now = _utc_now()
        for fname in os.listdir(pending_dir):
            if not fname.endswith(".json"):
                continue
            fpath = os.path.join(pending_dir, fname)
            try:
                with open(fpath, "r", encoding="utf-8") as f:
                    session = json.load(f)
                exp = _parse_iso(session.get("expires_at", ""))
                if exp and now > exp:
                    os.remove(fpath)
            except Exception:
                continue

    def _extract_bearer_token() -> str:
        auth = request.headers.get("Authorization", "")
        if auth.lower().startswith("bearer "):
            return auth[7:].strip()
        return ""

    def _verify_extension_token() -> dict | None:
        token = _extract_bearer_token()
        if not token:
            return None
        token_hash = _hash_token(token)
        with file_lock:
            cfg = read_config()
            tokens = cfg.get("bridge_tokens", [])
            if not isinstance(tokens, list):
                return None
            for entry in tokens:
                stored_hash = entry.get("token_hash", "")
                if stored_hash and hmac.compare_digest(stored_hash, token_hash):
                    entry["last_used_at"] = _to_iso(_utc_now())
                    write_config(cfg)
                    return entry
        return None

    def _is_same_origin_browser_request() -> bool:
        origin = request.headers.get("Origin", "").strip()
        if origin and origin not in {"http://127.0.0.1:5000", "http://localhost:5000"}:
            return False
        return True

    @bp.after_request
    def _apply_bridge_cors(response):
        origin = request.headers.get("Origin", "").strip()
        allowed = _allowed_cors_origin(origin)
        if allowed:
            response.headers["Access-Control-Allow-Origin"] = allowed
            response.headers["Vary"] = "Origin"
            response.headers["Access-Control-Allow-Methods"] = "GET, POST, DELETE, OPTIONS"
            response.headers["Access-Control-Allow-Headers"] = "Authorization, Content-Type, X-Idempotency-Key"
        return response

    @bp.route("/api/v1/health", methods=["GET", "OPTIONS"])
    def v1_health():
        if request.method == "OPTIONS":
            return ("", 204)
        return jsonify({
            "status": "ok",
            "app": "CODEX REGIA",
            "version": IMPORT_BRIDGE_VERSION,
        }), 200

    @bp.route("/api/v1/pairing/status", methods=["GET"])
    def v1_pairing_status():
        if not _is_same_origin_browser_request():
            return jsonify({"error": "Forbidden origin."}), 403
        cfg = read_config()
        tokens = cfg.get("bridge_tokens", [])
        if not isinstance(tokens, list):
            tokens = []
        safe_tokens = [
            {
                "id": t.get("id", ""),
                "label": t.get("label", "Browser Extension"),
                "created_at": t.get("created_at", ""),
                "last_used_at": t.get("last_used_at", ""),
            }
            for t in tokens
        ]
        return jsonify({"paired_count": len(safe_tokens), "tokens": safe_tokens}), 200

    @bp.route("/api/v1/pairing/code", methods=["POST"])
    def v1_create_pairing_code():
        if not _is_same_origin_browser_request():
            return jsonify({"error": "Forbidden origin."}), 403
        now = time.time()
        code = f"{secrets.randbelow(9000) + 1000}-{secrets.randbelow(9000) + 1000}"
        with _bridge_lock:
            expired = [k for k, v in _pairing_codes.items() if v["expires_at"] <= now]
            for k in expired:
                _pairing_codes.pop(k, None)
            _pairing_codes[code] = {"expires_at": now + PAIRING_CODE_TTL_SECONDS}
        return jsonify({"code": code, "expires_in": PAIRING_CODE_TTL_SECONDS}), 201

    @bp.route("/api/v1/pairing/exchange", methods=["POST", "OPTIONS"])
    def v1_exchange_pairing_code():
        if request.method == "OPTIONS":
            return ("", 204)
        payload = request.get_json(silent=True) or {}
        code = str(payload.get("code", "")).strip()
        label = str(payload.get("label", "Chrome/Edge Extension")).strip()[:60] or "Browser Extension"
        now = time.time()
        with _bridge_lock:
            entry = _pairing_codes.get(code)
            if not entry or entry["expires_at"] <= now:
                _pairing_codes.pop(code, None)
                return jsonify({"error": "Mã ghép nối không hợp lệ hoặc đã hết hạn."}), 401
            _pairing_codes.pop(code, None)

        raw_token = secrets.token_urlsafe(32)
        token_id = secrets.token_hex(6)
        now_iso = _to_iso(_utc_now())
        with file_lock:
            cfg = read_config()
            tokens = cfg.get("bridge_tokens")
            if not isinstance(tokens, list):
                tokens = []
            tokens.append({
                "id": token_id,
                "token_hash": _hash_token(raw_token),
                "label": label,
                "created_at": now_iso,
                "last_used_at": "",
            })
            cfg["bridge_tokens"] = tokens
            write_config(cfg)

        return jsonify({
            "token": raw_token,
            "token_id": token_id,
            "label": label,
            "created_at": now_iso,
        }), 201

    @bp.route("/api/v1/pairing/revoke", methods=["POST"])
    def v1_revoke_pairing_tokens():
        if not _is_same_origin_browser_request():
            return jsonify({"error": "Forbidden origin."}), 403
        payload = request.get_json(silent=True) or {}
        target_id = str(payload.get("token_id", "")).strip()
        with file_lock:
            cfg = read_config()
            tokens = cfg.get("bridge_tokens", [])
            if not isinstance(tokens, list):
                tokens = []
            if target_id:
                cfg["bridge_tokens"] = [t for t in tokens if t.get("id") != target_id]
            else:
                cfg["bridge_tokens"] = []
            write_config(cfg)
        return jsonify({"revoked": True, "paired_count": len(cfg["bridge_tokens"])}), 200

    @bp.route("/api/v1/imports", methods=["POST", "OPTIONS"])
    def v1_create_import():
        if request.method == "OPTIONS":
            return ("", 204)
        if not _verify_extension_token():
            return jsonify({"error": "Token xác thực không hợp lệ hoặc đã bị thu hồi."}), 401
        if request.content_length and request.content_length > MAX_IMPORT_PAYLOAD_BYTES:
            return jsonify({"error": "Dữ liệu import vượt quá giới hạn 2 MB."}), 413

        payload = request.get_json(silent=True)
        if not isinstance(payload, dict):
            return jsonify({"error": "Payload JSON không hợp lệ."}), 400
        if payload.get("schema_version") != 1:
            return jsonify({"error": "schema_version phải bằng 1."}), 400
        if payload.get("source") != "gemini":
            return jsonify({"error": "Nguồn import không được hỗ trợ (chỉ hỗ trợ 'gemini')."}), 400
        mode = payload.get("mode")
        if mode not in {"single", "collection"}:
            return jsonify({"error": "mode phải là 'single' hoặc 'collection'."}), 400

        responses = payload.get("responses")
        if not isinstance(responses, list) or not responses:
            return jsonify({"error": "Danh sách responses không được để trống."}), 400
        if len(responses) > MAX_COLLECTION_RESPONSES:
            return jsonify({"error": f"Tối đa {MAX_COLLECTION_RESPONSES} phản hồi trong một lần import."}), 400

        idem_key = (
            request.headers.get("X-Idempotency-Key", "").strip()
            or str(payload.get("idempotency_key", "")).strip()
        )
        if idem_key:
            with _bridge_lock:
                cached = _idempotency_cache.get(idem_key)
                if cached and cached["expires_at"] > time.time():
                    pending_path = os.path.join(_pending_dir(), f"{cached['import_id']}.json")
                    if os.path.isfile(pending_path):
                        return jsonify(cached["response"]), 200

        normalized_responses: list[dict] = []
        markdown_sections: list[str] = []
        total = len(responses)
        for idx, item in enumerate(responses, start=1):
            if not isinstance(item, dict):
                return jsonify({"error": f"Phản hồi thứ {idx} không hợp lệ."}), 400
            raw_html = str(item.get("html", "")).strip()
            raw_md = str(item.get("markdown", "")).strip()
            raw_text = str(item.get("text", "")).strip()

            clean_html = sanitize_import_html(raw_html) if raw_html else ""
            md_content = html_to_codex_markdown(clean_html) if clean_html else ""
            if not md_content:
                md_content = raw_md or raw_text
            if not md_content:
                return jsonify({"error": f"Phản hồi thứ {idx} có nội dung rỗng."}), 400
            md_content = _cache_markdown_images(md_content)

            resp_id = str(item.get("response_id", f"r{idx:03d}")).strip()[:80] or f"r{idx:03d}"
            position = item.get("position")
            if not isinstance(position, int) or position < 1:
                position = idx

            normalized_responses.append({
                "response_id": resp_id,
                "position": position,
                "html": clean_html,
                "markdown": md_content,
            })
            if mode == "collection" and total > 1:
                markdown_sections.append(f"> **Phản hồi {idx} / {total}**\n\n{md_content}")
            else:
                markdown_sections.append(md_content)

        combined_markdown = "\n\n---\n\n".join(markdown_sections)
        title = str(payload.get("title", "")).strip()[:200] or "Bài học từ Gemini"
        conv = payload.get("conversation") if isinstance(payload.get("conversation"), dict) else {}
        conv_url = str(conv.get("url", "")).strip()
        if conv_url and not _is_safe_url(conv_url):
            conv_url = ""
        conv_title = str(conv.get("title", "")).strip()[:200]
        prompt_text = str(conv.get("prompt_text", "")).strip()[:200]

        now_dt = _utc_now()
        exp_dt = now_dt + timedelta(seconds=IMPORT_SESSION_TTL_SECONDS)
        import_id = secrets.token_urlsafe(16)

        session_doc = {
            "import_id": import_id,
            "status": "pending",
            "source": "gemini",
            "mode": mode,
            "title": title,
            "response_count": len(normalized_responses),
            "responses": normalized_responses,
            "combined_markdown": combined_markdown,
            "conversation": {
                "url": conv_url,
                "title": conv_title,
                "prompt_text": prompt_text,
            },
            "subject_id": None,
            "lesson_id": None,
            "created_at": _to_iso(now_dt),
            "expires_at": _to_iso(exp_dt),
        }

        with _bridge_lock:
            _ensure_dirs()
            _cleanup_expired_pending()
            pending_path = os.path.join(_pending_dir(), f"{import_id}.json")
            with open(pending_path, "w", encoding="utf-8") as f:
                json.dump(session_doc, f, ensure_ascii=False, indent=2)

            resp_body = {
                "import_id": import_id,
                "status": "pending",
                "source": "gemini",
                "mode": mode,
                "response_count": len(normalized_responses),
                "created_at": session_doc["created_at"],
                "expires_at": session_doc["expires_at"],
                "import_url": f"http://127.0.0.1:5000/#import={import_id}",
            }
            if idem_key:
                _idempotency_cache[idem_key] = {
                    "import_id": import_id,
                    "expires_at": time.time() + 300,
                    "response": resp_body,
                }

        return jsonify(resp_body), 201

    @bp.route("/api/v1/imports/<import_id>", methods=["GET", "OPTIONS"])
    def v1_get_import(import_id: str):
        if request.method == "OPTIONS":
            return ("", 204)
        if not re.match(r"^[A-Za-z0-9_-]{8,64}$", import_id):
            return jsonify({"error": "Import ID không hợp lệ."}), 400
        if not _is_same_origin_browser_request() and not _verify_extension_token():
            return jsonify({"error": "Không có quyền truy cập phiên import."}), 401

        with _bridge_lock:
            _ensure_dirs()
            completed_path = os.path.join(_completed_dir(), f"{import_id}.json")
            if os.path.isfile(completed_path):
                with open(completed_path, "r", encoding="utf-8") as f:
                    completed_doc = json.load(f)
                return jsonify({
                    "error": "Phiên import này đã được lưu thành bài học.",
                    "status": "completed",
                    "lesson_id": completed_doc.get("lesson_id"),
                }), 409

            pending_path = os.path.join(_pending_dir(), f"{import_id}.json")
            if not os.path.isfile(pending_path):
                return jsonify({"error": "Không tìm thấy phiên import hoặc phiên đã bị hủy."}), 404

            with open(pending_path, "r", encoding="utf-8") as f:
                session_doc = json.load(f)

            exp_dt = _parse_iso(session_doc.get("expires_at", ""))
            if exp_dt and _utc_now() > exp_dt:
                os.remove(pending_path)
                return jsonify({"error": "Phiên import đã hết hạn. Hãy thực hiện import lại từ Gemini.", "status": "expired"}), 410

            if session_doc.get("status") == "pending":
                session_doc["status"] = "opened"
                with open(pending_path, "w", encoding="utf-8") as f:
                    json.dump(session_doc, f, ensure_ascii=False, indent=2)

        return jsonify(session_doc), 200

    @bp.route("/api/v1/imports/<import_id>/status", methods=["GET", "OPTIONS"])
    def v1_import_status(import_id: str):
        """Tell the extension how far a review got without sending the content back."""
        if request.method == "OPTIONS":
            return ("", 204)
        if not re.match(r"^[A-Za-z0-9_-]{8,64}$", import_id):
            return jsonify({"error": "Import ID không hợp lệ."}), 400
        if not _is_same_origin_browser_request() and not _verify_extension_token():
            return jsonify({"error": "Không có quyền truy cập phiên import."}), 401

        with _bridge_lock:
            for folder in (_completed_dir(), _pending_dir()):
                path = os.path.join(folder, f"{import_id}.json")
                if not os.path.isfile(path):
                    continue
                with open(path, "r", encoding="utf-8") as f:
                    doc = json.load(f)
                expires = _parse_iso(doc.get("expires_at", ""))
                if doc.get("status") != "completed" and expires and _utc_now() > expires:
                    break
                return jsonify({
                    "import_id": import_id,
                    "status": doc.get("status", "pending"),
                    "lesson_id": doc.get("lesson_id"),
                }), 200
        return jsonify({"import_id": import_id, "status": "missing", "lesson_id": None}), 200

    @bp.route("/api/v1/imports/<import_id>/complete", methods=["POST", "OPTIONS"])
    def v1_complete_import(import_id: str):
        if request.method == "OPTIONS":
            return ("", 204)
        if not re.match(r"^[A-Za-z0-9_-]{8,64}$", import_id):
            return jsonify({"error": "Import ID không hợp lệ."}), 400
        if not _is_same_origin_browser_request() and not _verify_extension_token():
            return jsonify({"error": "Không có quyền hoàn tất phiên import."}), 401

        payload = request.get_json(silent=True) or {}
        lesson_id = str(payload.get("lesson_id", "")).strip() or None

        with _bridge_lock:
            _ensure_dirs()
            pending_path = os.path.join(_pending_dir(), f"{import_id}.json")
            completed_path = os.path.join(_completed_dir(), f"{import_id}.json")
            if os.path.isfile(completed_path):
                with open(completed_path, "r", encoding="utf-8") as f:
                    doc = json.load(f)
                return jsonify({"import_id": import_id, "status": "completed", "lesson_id": doc.get("lesson_id")}), 200

            if not os.path.isfile(pending_path):
                return jsonify({"error": "Không tìm thấy phiên import."}), 404

            with open(pending_path, "r", encoding="utf-8") as f:
                session_doc = json.load(f)
            session_doc["status"] = "completed"
            session_doc["lesson_id"] = lesson_id
            session_doc["completed_at"] = _to_iso(_utc_now())

            with open(completed_path, "w", encoding="utf-8") as f:
                json.dump(session_doc, f, ensure_ascii=False, indent=2)
            os.remove(pending_path)

        return jsonify({"import_id": import_id, "status": "completed", "lesson_id": lesson_id}), 200

    @bp.route("/api/v1/imports/<import_id>", methods=["DELETE"])
    def v1_cancel_import(import_id: str):
        if not re.match(r"^[A-Za-z0-9_-]{8,64}$", import_id):
            return jsonify({"error": "Import ID không hợp lệ."}), 400
        if not _is_same_origin_browser_request() and not _verify_extension_token():
            return jsonify({"error": "Không có quyền hủy phiên import."}), 401

        with _bridge_lock:
            _ensure_dirs()
            pending_path = os.path.join(_pending_dir(), f"{import_id}.json")
            if not os.path.isfile(pending_path):
                return jsonify({"error": "Không tìm thấy phiên import đang chờ."}), 404
            os.remove(pending_path)
        return jsonify({"import_id": import_id, "status": "cancelled"}), 200

    @bp.route("/api/v1/import-images/<filename>", methods=["GET"])
    def v1_get_import_image(filename: str):
        if not re.match(r"^[a-f0-9]{16,64}\.(?:png|jpg|jpeg|webp|gif)$", filename):
            return jsonify({"error": "Tên ảnh không hợp lệ."}), 400
        return send_from_directory(_images_dir(), filename)

    app.register_blueprint(bp)
