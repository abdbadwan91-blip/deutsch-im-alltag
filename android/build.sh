#!/usr/bin/env bash
# Baut das signierte APK ohne Gradle: aapt2 → javac → d8 → zipalign → apksigner.
# Benötigt: JDK 17+, Android SDK (build-tools 35.0.0, platforms/android-35), Node.
# Schlüssel: KEYSTORE (Standard /workspace/android-keys/release.jks) + KS_PASS_FILE (Passwortdatei, nie ins Repo!).
set -euo pipefail
cd "$(dirname "$0")"
VNAME="${VNAME:-1.1.0}"; VCODE="${VCODE:-2}"
SDK="${ANDROID_HOME:-/workspace/android/sdk}"; BT="$SDK/build-tools/35.0.0"; JAR="$SDK/platforms/android-35/android.jar"
KEYSTORE="${KEYSTORE:-/workspace/android-keys/release.jks}"; KS_PASS_FILE="${KS_PASS_FILE:-/workspace/android-keys/store.pass}"
OUT="${OUT:-../app/deutsch-im-alltag.apk}"
B=build; rm -rf "$B"; mkdir -p "$B"/{assets/www,res,gen,classes,src/com/abdbadwan/deutsch}

echo "▸ Inhalte (cards.json + Web-App ohne Audio)"
node tools/make_cards.js
cp app/assets/cards.json "$B/assets/"
( cd .. && cp -r index.html css js data "android/$B/assets/www/" && mkdir -p "android/$B/assets/www/assets" && cp -r assets/fonts assets/icons assets/favicon.svg "android/$B/assets/www/assets/" )

echo "▸ Ressourcen"
sed -e "s/@VCODE@/$VCODE/" -e "s/@VNAME@/$VNAME/" app/AndroidManifest.xml > "$B/AndroidManifest.xml"
"$BT/aapt2" compile --dir app/res -o "$B/res.zip"
"$BT/aapt2" link -I "$JAR" --manifest "$B/AndroidManifest.xml" -A "$B/assets" --java "$B/gen" -o "$B/base.apk" "$B/res.zip" --min-sdk-version 26 --target-sdk-version 35 -0 woff2 -0 mp3

echo "▸ Java"
cp app/src/com/abdbadwan/deutsch/*.java "$B/src/com/abdbadwan/deutsch/"
printf 'package com.abdbadwan.deutsch;\npublic final class BuildConfig { public static final String VERSION = "%s"; }\n' "$VNAME" > "$B/src/com/abdbadwan/deutsch/BuildConfig.java"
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
echo "✓ $OUT ($(du -h "$OUT" | cut -f1)), Version $VNAME ($VCODE)"
