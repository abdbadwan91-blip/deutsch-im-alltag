#!/usr/bin/env python3
"""Schreibt app/version.json (für In-App-Update und GitHub Pages)."""
import argparse, hashlib, json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
DEFAULT_URL = "https://abdbadwan91-blip.github.io/deutsch-im-alltag/app/deutsch-im-alltag.apk"

def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--apk", required=True)
    p.add_argument("--vname", required=True)
    p.add_argument("--vcode", required=True, type=int)
    p.add_argument("--notes", default="")
    p.add_argument("--url", default=DEFAULT_URL)
    p.add_argument("--out", default=os.path.join(ROOT, "app", "version.json"))
    p.add_argument("--content-version", type=int, default=int(os.environ.get("CONTENT_VERSION") or "0"))
    p.add_argument("--content-url", default=os.environ.get("CONTENT_MANIFEST_URL") or "https://abdbadwan91-blip.github.io/deutsch-im-alltag/content/manifest.json")
    a = p.parse_args()
    if not os.path.isfile(a.apk):
        sys.exit("APK not found: " + a.apk)
    notes = (a.notes or os.environ.get("NOTES") or "").strip()
    info = {
        "versionCode": a.vcode,
        "versionName": a.vname,
        "apkUrl": a.url,
        "sha256": sha256(a.apk),
        "size": os.path.getsize(a.apk),
        "notes": notes,
        "contentVersion": a.content_version,
        "contentUrl": a.content_url,
    }
    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    with open(a.out, "w", encoding="utf-8") as f:
        json.dump(info, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print("version.json", info["versionName"], info["versionCode"], info["sha256"], info["size"])

if __name__ == "__main__":
    main()
