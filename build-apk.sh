#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export JAVA_HOME="$HOME/workspace/tools/jdk17"
export PATH="$JAVA_HOME/bin:$PATH"
SDK="$HOME/workspace/tools/sdk"
BT="$SDK/build-tools/android-14"
AJ="$SDK/platforms/android-34/android.jar"
chmod -R +x "$BT" 2>/dev/null || true
rm -rf build
mkdir -p build/classes build/dex build/gen
"$BT/aapt2" compile --dir app/src/main/res -o build/res.zip
sed 's|<manifest |<manifest package="br.com.leaozinho01.lilostitch3d" |' app/src/main/AndroidManifest.xml > build/AndroidManifest.xml
"$BT/aapt2" link -o build/unsigned.apk -I "$AJ" \
  --manifest build/AndroidManifest.xml \
  --java build/gen \
  --min-sdk-version 21 \
  --target-sdk-version 34 \
  --version-code 4 \
  --version-name 4.0.0 \
  -A app/src/main/assets \
  build/res.zip
find app/src/main/java build/gen -name '*.java' > build/sources.txt
javac -encoding UTF-8 -source 17 -target 17 -classpath "$AJ" -d build/classes @build/sources.txt
"$BT/d8" --lib "$AJ" --min-api 21 --output build/dex $(find build/classes -name '*.class')
cd build/dex && zip -q ../unsigned.apk classes.dex && cd ../..
"$BT/zipalign" -f -p 4 build/unsigned.apk build/aligned.apk
if [ ! -f debug.keystore ]; then
  keytool -genkeypair -keystore debug.keystore -storepass android -keypass android \
    -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 \
    -dname "CN=Android Debug,O=Android,C=BR" >/dev/null 2>&1
fi
"$BT/apksigner" sign --ks debug.keystore --ks-pass pass:android --key-pass pass:android \
  --out LiloStitch3D-Kauai-4.0.0.apk build/aligned.apk
"$BT/apksigner" verify --verbose LiloStitch3D-Kauai-4.0.0.apk
"$BT/zipalign" -c -p 4 LiloStitch3D-Kauai-4.0.0.apk
ls -lh LiloStitch3D-Kauai-4.0.0.apk
sha256sum LiloStitch3D-Kauai-4.0.0.apk
