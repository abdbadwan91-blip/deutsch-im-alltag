#!/usr/bin/env bash
# Baut das signierte APK ohne Gradle: aapt2 → javac → d8 → zipalign → apksigner.
# Benötigt: JDK 17+, Android SDK (build-tools 35.0.0, platforms/android-35), Node.
# Schlüssel: KEYSTORE (Standard /workspace/android-keys/release.jks) + KS_PASS_FILE (Passwortdatei, nie ins Repo!).
set -euo pipefail
cd "$(dirname "$0")"
VNAME="${VNAME:-1.8.0}"; VCODE="${VCODE:-9}"
UPDATE_URL="${UPDATE_URL:-https://abdbadwan91-blip.github.io/deutsch-im-alltag/app/version.json}"
CONTENT_URL="${CONTENT_URL:-https://abdbadwan91-blip.github.io/deutsch-im-alltag/content/manifest.json}"
CONTENT_VERSION="${CONTENT_VERSION:-4}"
CLEARTEXT="${CLEARTEXT:-0}"
NOTES="${NOTES:-}"
SDK="${ANDROID_HOME:-/workspace/android/sdk}"; BT="$SDK/build-tools/35.0.0"; JAR="$SDK/platforms/android-35/android.jar"
KEYSTORE="${KEYSTORE:-/workspace/android-keys/release.jks}"; KS_PASS_FILE="${KS_PASS_FILE:-/workspace/android-keys/store.pass}"
OUT="${OUT:-../app/deutsch-im-alltag.apk}"
B=build; rm -rf "$B"; mkdir -p "$B"/{assets/www,res,gen,classes,src/com/abdbadwan/deutsch}

echo "▸ Katalog + Content-Manifest"
node ../tools/gen_catalog.js
python3 tools/write_content_manifest.py --version "$CONTENT_VERSION" --min-native "$VCODE"

echo "▸ Inhalte (cards.json + Web-App ohne Audio)"
node tools/make_cards.js
cp app/assets/cards.json "$B/assets/"
( cd .. && cp -r index.html css js data "android/$B/assets/www/" && mkdir -p "android/$B/assets/www/assets" && cp -r assets/fonts assets/icons assets/favicon.svg assets/favicon.png assets/favicon-32.png assets/apple-touch-icon.png assets/icon-192.png assets/icon-512.png "android/$B/assets/www/assets/" && mkdir -p "android/$B/assets/www/content" && cp content/manifest.json "android/$B/assets/www/content/" )

echo "▸ Ressourcen"
sed -e "s/@VCODE@/$VCODE/" -e "s/@VNAME@/$VNAME/" app/AndroidManifest.xml > "$B/AndroidManifest.xml"
if [ "$CLEARTEXT" = "1" ]; then
  sed -i 's/android:usesCleartextTraffic="false"/android:usesCleartextTraffic="true"/' "$B/AndroidManifest.xml"
  echo "  (cleartext traffic enabled – nur für lokalen Test)"
fi
"$BT/aapt2" compile --dir app/res -o "$B/res.zip"
"$BT/aapt2" link -I "$JAR" --manifest "$B/AndroidManifest.xml" -A "$B/assets" --java "$B/gen" -o "$B/base.apk" "$B/res.zip" --min-sdk-version 26 --target-sdk-version 35 -0 woff2 -0 mp3

echo "▸ Java"
cp app/src/com/abdbadwan/deutsch/*.java "$B/src/com/abdbadwan/deutsch/"
python3 - "$B" "$VNAME" "$VCODE" "$UPDATE_URL" "$CONTENT_URL" "$CONTENT_VERSION" <<'PY'
import sys
b, name, code, url, curl, cver = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4], sys.argv[5], sys.argv[6]
open(f"{b}/src/com/abdbadwan/deutsch/BuildConfig.java","w").write(
    "package com.abdbadwan.deutsch;\n"
    "public final class BuildConfig {\n"
    f"  public static final String VERSION = \"{name}\";\n"
    f"  public static final int VERSION_CODE = {int(code)};\n"
    f"  public static final String UPDATE_URL = \"{url}\";\n"
    f"  public static final String CONTENT_URL = \"{curl}\";\n"
    f"  public static final int CONTENT_VERSION = {int(cver)};\n"
    "}\n"
)
PY
javac -nowarn --release 11 -encoding UTF-8 -classpath "$JAR" -d "$B/classes" $(find "$B/src" "$B/gen" -name '*.java')
"$BT/d8" --release --min-api 26 --lib "$JAR" --output "$B" $(find "$B/classes" -name '*.class')

echo "▸ Paket + Signatur"
python3 - "$B" <<'PY'
import sys, zipfile, shutil
b = sys.argv[1]; shutil.copy(f'{b}/base.apk', f'{b}/unsigned.apk')
with zipfile.ZipFile(f'{b}/unsigned.apk', 'a', zipfile.ZIP_DEFLATED) as z: z.write(f'{b}/classes.dex', 'classes.dex')
PY
"$BT/zipalign" -f -p 4 "$B/unsigned.apk" "$B/aligned.apk"
"$BT/apksigner" sign --ks "$KEYSTORE" --ks-key-alias deutsch --ks-pass "file:$KS_PASS_FILE" --out "$B/signed.apk" "$B/aligned.apk"
"$BT/apksigner" verify --min-sdk-version 26 "$B/signed.apk"
mkdir -p "$(dirname "$OUT")"; cp "$B/signed.apk" "$OUT"
python3 tools/write_version.py --apk "$OUT" --vname "$VNAME" --vcode "$VCODE" --notes "$NOTES" --content-version "$CONTENT_VERSION"
echo "✓ $OUT ($(du -h "$OUT" | cut -f1)), Version $VNAME ($VCODE)"
