#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
فرحتي — وضع الديمو (stub) محليًا.
سيرفر ستاتيك + API صغير على data/db.json — نفس شكل استدعاءات Supabase في assets/data.js.
في الوضع الحقيقي (FH_CONFIG.mode = 'supabase') الملف ده مش مستخدم خالص.

تشغيل:  python3 server.py
"""
import base64
import datetime
import json
import os
import re
import socket
import threading
import webbrowser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import unquote, urlparse, parse_qs

ROOT = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(ROOT, "data", "db.json")
SEED_PATH = os.path.join(ROOT, "data", "seed.json")
MEDIA_DIR = os.path.join(ROOT, "media", "uploads")
LOCK = threading.Lock()

DEFAULTS = {
    "published": False, "template_id": "classic-romantic", "event_type": "wedding",
    "name1": "", "name2": "", "tagline": "", "starts_at": "", "timezone": "Africa/Cairo",
    "venue": "", "address": "", "map_url": "", "message": "", "cover_url": "",
    "video_url": "", "music_url": "", "music_enabled": False,
    "reminder_hours": 24, "duration_hours": 4, "sections": None, "theme": None,
}


def now():
    return datetime.datetime.now(datetime.timezone.utc).isoformat()


def load():
    if not os.path.exists(DB_PATH):
        with open(SEED_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
        save(data)
        return data
    with open(DB_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def save(data):
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    tmp = DB_PATH + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    os.replace(tmp, DB_PATH)


def unique_slug(data, base, ignore=None):
    base = re.sub(r"[^a-z0-9-]+", "-", (base or "invitation").lower()).strip("-") or "invitation"
    slug, n = base, 2
    while any(v.get("slug") == slug and v.get("id") != ignore for v in data["invitations"]):
        slug = "%s-%d" % (base, n)
        n += 1
    return slug


def decorate(data, v):
    client = next((c for c in data["clients"] if c["id"] == v.get("client_id")), None)
    photos = [m["url"] for m in sorted(
        [m for m in data.get("media", []) if m["invitation_id"] == v["id"]], key=lambda m: m.get("position", 0))]
    return dict(v, client_name=(client or {}).get("name", ""), client_active=(client or {}).get("active", True), photos=photos)


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=ROOT, **kw)

    def _json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def _body(self):
        n = int(self.headers.get("Content-Length") or 0)
        if not n:
            return {}
        try:
            return json.loads(self.rfile.read(n).decode())
        except Exception:
            return {}

    def log_message(self, fmt, *args):
        if "/api/" in (self.path or ""):
            print("  api:", self.command, self.path.split("?")[0])

    # ---------- GET ----------
    def do_GET(self):
        u = urlparse(self.path)
        path, q = u.path, parse_qs(u.query)

        if path == "/api/clients":
            with LOCK:
                data = load()
            rows = data["clients"]
            s = (q.get("search") or [""])[0].strip()
            if s:
                rows = [c for c in rows if s in (c.get("name") or "") or s in (c.get("phone") or "")]
            return self._json(rows)

        if path == "/api/invitations":
            with LOCK:
                data = load()
            if "slug" in q:
                slug = q["slug"][0]
                v = next((x for x in data["invitations"] if x.get("slug") == slug), None)
                if not v or not v.get("published"):
                    return self._json(None)
                return self._json(decorate(data, v))
            rows = [decorate(data, v) for v in data["invitations"]]
            s = (q.get("search") or [""])[0].strip()
            status = (q.get("status") or ["all"])[0]
            if status == "live":
                rows = [r for r in rows if r.get("published")]
            elif status == "off":
                rows = [r for r in rows if not r.get("published")]
            if s:
                rows = [r for r in rows if s in " ".join([r.get("name1") or "", r.get("name2") or "", r.get("slug") or "", r.get("client_name") or ""])]
            rows.sort(key=lambda r: r.get("created_at") or "", reverse=True)
            return self._json(rows)

        m = re.match(r"^/api/invitations/([^/]+)$", path)
        if m:
            with LOCK:
                data = load()
            v = next((x for x in data["invitations"] if x["id"] == m.group(1)), None)
            return self._json(decorate(data, v) if v else None)

        if re.match(r"^/i/[^/]+/?$", path):
            return self._serve_invite()

        return super().do_GET()

    def _serve_invite(self):
        with open(os.path.join(ROOT, "invite.html"), "r", encoding="utf-8") as f:
            html = f.read().replace("<head>", '<head>\n<base href="/">', 1)
        body = html.encode()
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    # ---------- POST ----------
    def do_POST(self):
        path = urlparse(self.path).path
        payload = self._body()

        if path == "/api/clients":
            with LOCK:
                data = load()
                c = dict({"id": "cl_%s" % os.urandom(3).hex(), "active": True, "created_at": now()}, **payload)
                data["clients"].append(c)
                save(data)
            return self._json(c, 201)

        if path == "/api/invitations":
            with LOCK:
                data = load()
                v = dict(DEFAULTS)
                v.update(payload or {})
                v["id"] = "inv_%s" % os.urandom(3).hex()
                v["slug"] = unique_slug(data, v.get("slug") or v.get("name1"))
                v["created_at"] = now()
                v["updated_at"] = now()
                data["invitations"].append(v)
                for i, url in enumerate(payload.get("photos") or []):
                    data.setdefault("media", []).append(
                        {"id": "md_%s" % os.urandom(3).hex(), "invitation_id": v["id"], "kind": "photo", "url": url, "position": i})
                save(data)
            return self._json(decorate(data, v), 201)

        if path == "/api/media":
            data_url = payload.get("dataUrl") or ""
            m = re.match(r"data:(image|video)/([a-z0-9.+-]+);base64,(.*)$", data_url, re.S)
            if not m:
                return self._json({"error": "bad data url"}, 400)
            kind, ext, b64 = m.group(1), m.group(2).replace("jpeg", "jpg"), m.group(3)
            os.makedirs(MEDIA_DIR, exist_ok=True)
            name = "%s-%s.%s" % (kind, os.urandom(4).hex(), ext)
            with open(os.path.join(MEDIA_DIR, name), "wb") as f:
                f.write(base64.b64decode(b64))
            return self._json({"url": "/media/uploads/" + name})

        if path == "/api/reset":
            with LOCK:
                with open(SEED_PATH, "r", encoding="utf-8") as f:
                    save(json.load(f))
            return self._json({"ok": True})

        return self._json({"error": "not found"}, 404)

    # ---------- PATCH ----------
    def do_PATCH(self):
        u = urlparse(self.path)
        m = re.match(r"^/api/clients/([^/]+)$", u.path)
        if m:
            payload = self._body()
            with LOCK:
                data = load()
                for c in data["clients"]:
                    if c["id"] == m.group(1):
                        c.update(payload)
                        save(data)
                        return self._json(c)
            return self._json({"error": "not found"}, 404)

        m = re.match(r"^/api/invitations/([^/]+)$", u.path)
        if m:
            payload = self._body() or {}
            payload.pop("slug", None)   # اللينك ثابت
            payload.pop("id", None)
            with LOCK:
                data = load()
                for v in data["invitations"]:
                    if v["id"] == m.group(1):
                        v.update(payload)
                        v["updated_at"] = now()
                        if "photos" in payload:
                            data["media"] = [x for x in data.get("media", []) if x["invitation_id"] != v["id"]]
                            for i, url in enumerate(payload.get("photos") or []):
                                data["media"].append({"id": "md_%s" % os.urandom(3).hex(), "invitation_id": v["id"],
                                                      "kind": "photo", "url": url, "position": i})
                        save(data)
                        return self._json(decorate(data, v))
            return self._json({"error": "not found"}, 404)

        return self._json({"error": "not found"}, 404)


def free_port(start=8787, tries=12):
    for p in range(start, start + tries):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("127.0.0.1", p))
                return p
            except OSError:
                continue
    return start


def main():
    port = int(os.environ.get('PORT') or free_port())
    httpd = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    url = "http://localhost:%d/" % port
    print("\n  فرحتي شغال:  %s\n  (اقفل الشباك ده عشان توقف)\n" % url)
    try:
        webbrowser.open(url)
    except Exception:
        pass
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
