#!/usr/bin/env python3
"""Schreibt content/manifest.json (OTA-Inhalte für die WebView)."""
import argparse, hashlib, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PAGES = "https://abdbadwan91-blip.github.io/deutsch-im-alltag/"

def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

def collect():
    files = ["index.html", "css/app.css", "js/core.js", "js/app.js"]
    data = os.path.join(ROOT, "data")
    for name in sorted(os.listdir(data)):
        if name.endswith(".js"):
            files.append("data/" + name)
    icon = os.path.join(ROOT, "assets", "icons")
    if os.path.isdir(icon):
        for name in sorted(os.listdir(icon)):
            if name.endswith(".js") or name.endswith(".svg"):
                files.append("assets/icons/" + name)
    return files

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--version", type=int, default=int(os.environ.get("CONTENT_VERSION", "1")))
    p.add_argument("--min-native", type=int, default=int(os.environ.get("VCODE", os.environ.get("MIN_NATIVE", "7"))))
    p.add_argument("--notes", default=os.environ.get("CONTENT_NOTES", ""))
    p.add_argument("--out", default=os.path.join(ROOT, "content", "manifest.json"))
    a = p.parse_args()
    items = []
    for rel in collect():
        path = os.path.join(ROOT, rel)
        if not os.path.isfile(path):
            raise SystemExit("missing " + rel)
        items.append({"path": rel, "sha256": sha256(path), "size": os.path.getsize(path)})
    man = {
        "contentVersion": a.version,
        "minNativeVersion": a.min_native,
        "notes": a.notes,
        "base": PAGES,
        "files": items,
    }
    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    with open(a.out, "w", encoding="utf-8") as f:
        json.dump(man, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print("content/manifest.json", "v"+str(a.version), "files", len(items), "minNative", a.min_native)

if __name__ == "__main__":
    main()
