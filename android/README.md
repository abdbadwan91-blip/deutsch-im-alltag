# تطبيق الهاتف (أندرويد) – Deutsch im Alltag

APK جاهز للتحميل: **https://abdbadwan91-blip.github.io/deutsch-im-alltag/app/deutsch-im-alltag.apk**
(اسمح للمتصفح بتثبيت التطبيقات من «مصادر غير معروفة» عند أول تثبيت.)

## الوظائف
- **التطبيق نفسه**: نسخة من موقع الويب مضمّنة في الـAPK (WebView)، تعمل دون إنترنت. التسجيلات الصوتية (~100 MB) غير مضمّنة؛ تُحمَّل من GitHub Pages عند أول استماع ثم تُحفظ على الهاتف.
- **بطاقة شاشة القفل** (مطفأة افتراضياً، تُفعَّل من «إعدادات تطبيق الهاتف»): عند إيقاظ الهاتف تظهر جملة ألمانية فوق شاشة القفل، والمعنى العربي عند اللمس.
  - الزر الأخضر «إخفاء» يغلق البطاقة فقط → تظهر شاشة القفل العادية، والـPIN/النمط/البصمة مطلوبة كالمعتاد. التطبيق **لا** يتجاوز القفل ولا يستبدله (`showWhenLocked` فقط، دون `turnScreenOn` ودون إلغاء القفل).
  - «التالي» يعرض بطاقة أخرى. زر الترس الصغير: جمل / أسئلة / مختلط، القوائم (الحوارات الأساسية d01–d18، الطبيب، الجوب سنتر، المقابلات، الأكثر طلباً، تعليم السياقة، لغة الشارع) والمواضيع. «إعدادات أكثر» يطلب فتح القفل أولاً.
  - لا تظهر البطاقة في وضع «عدم الإزعاج» (قابل للتغيير) ولا أثناء مكالمة.
  - منذ 1.6.0 تستدعي الخدمة `startForeground` فوراً في `onCreate` و`onStartCommand` (مع `foregroundServiceType` على أندرويد 14+)، ويُلتقَط فشل البدء من الخلفية على أندرويد 12+ حتى لا تنهار الخدمة بعد استبدال الحزمة على أندرويد 10.
- **قائمة المراجعة والجمل المفضلة** (منذ 1.1.0): كل كلمة تُنقر وكل عبارة تُترجم في التطبيق تُحفظ تلقائياً في «قائمة المراجعة»، والنجمة ☆ بجانب أي جملة تحفظها في «الجمل المفضلة». الواجهة (WebView) تنسخهما عبر الجسر `AndroidApp.saveReview/saveFavs` إلى `files/review.json` و`files/favs.json`، فتختارهما البطاقة كقائمتين ضمن القوائم. على البطاقة: «حفظتها» و«حذف» لعناصر المراجعة، ونجمة لإضافة الجملة المعروضة إلى المفضلة؛ تُجمع هذه الأفعال في `files/ops.json` وتطبّقها الواجهة عند فتح التطبيق (`AndroidApp.takeReviewOps`). إذا كانت القائمة المختارة فارغة تعرض البطاقة تنبيهاً وجملة من القوائم الأخرى.
- **الإسلام بالألماني** (seit 1.2.0, erweitert 1.3.0): القائمة `islam` وقسم الحوارات `isl` متاحان كمصدرين لبطاقة شاشة القفل؛ بطاقات قائمة الإسلام تعرض المصدر (السورة:الآية أو رقم الحديث).
- **التحديث من داخل التطبيق** (منذ 1.4.0): زر «آخر التحديثات» في الصفحة الرئيسية وفي إعدادات الهاتف يتحقق من `app/version.json` على GitHub Pages (مرة كل 6 ساعات تقريباً، أو عند الضغط). إذا وُجدت نسخة أحدث يومض الزر ويعرض الملاحظات، ثم يحمّل الـAPK ويتحقق من SHA-256 ويفتح مثبّت النظام. البيانات (المراجعة، المفضلة، الإعدادات) تبقى لأن التوقيع والحزمة هما نفسهما. بعد تثبيت 1.4.0 مرة واحدة من الموقع، تأتي التحديثات التالية من الزر.
- **تحديث المحتوى دون تثبيت APK** (منذ 1.6.0): عند فتح التطبيق يتحقق (مثل فحص النسخة، كل نحو 6 ساعات) من `content/manifest.json` على GitHub Pages. إذا كان `contentVersion` أحدث و`minNativeVersion` لا يتجاوز نسخة التطبيق، تُحمَّل الملفات المتغيّرة (data، js، css، index.html) عبر HTTPS فقط، ويُتحقق من SHA-256 لكل ملف، ثم تُستبدل ذرّياً في `files/content/live`. عند الفشل يُعاد آخر نسخة سليمة أو المحتوى المضمّن في الـAPK. إذا لزم تغيير أصلي أو جسر JS يظهر التحديث عبر الـAPK (`minNativeVersion`). بعد التحديث تظهر رسالة «تم تحديث المحتوى» وتُعاد تحميل الواجهة. يُولَّد البيان بـ `android/tools/write_content_manifest.py` أثناء `build.sh` (متغيرات `CONTENT_VERSION` و`CONTENT_URL`).
- **منبّه الدراسة**: تذكير يومي بوقت تختاره (منبّه دقيق `setExactAndAllowWhileIdle`)، يُعاد جدولته بعد إعادة التشغيل أو التحديث أو تغيير الوقت.

## الأذونات ولماذا
| الإذن | السبب |
|---|---|
| `SYSTEM_ALERT_WINDOW` («الظهور فوق التطبيقات») | أندرويد 10+ يمنع فتح شاشة من الخلفية؛ هذا الإذن هو الاستثناء الرسمي. يمنحه المستخدم من الإعدادات. |
| `USE_FULL_SCREEN_INTENT` | بديل إن لم يُمنح الإذن السابق (على أندرويد 14+ يحتاج موافقة المستخدم). |
| `FOREGROUND_SERVICE` + `FOREGROUND_SERVICE_SPECIAL_USE` | خدمة صغيرة تستقبل حدث إطفاء الشاشة (نوع `specialUse` على أندرويد 14+). إشعار صامت دائم. |
| `POST_NOTIFICATIONS` | أندرويد 13+: إشعار الخدمة والمنبّه. |
| `USE_EXACT_ALARM` (33+) / `SCHEDULE_EXACT_ALARM` (≤32) | منبّه الدراسة في الدقيقة المحددة. بدونه: ±10 دقائق. |
| `RECEIVE_BOOT_COMPLETED` | إعادة جدولة المنبّه وتشغيل الخدمة بعد إعادة التشغيل. |
| `REQUEST_IGNORE_BATTERY_OPTIMIZATIONS` | اختياري، يُنصح به على سامسونج/شاومي وغيرها حتى لا تُوقف الخدمة. |
| `INTERNET` | تحميل التسجيلات الصوتية، والتحقق من التحديثات وتنزيل الـAPK. |
| `REQUEST_INSTALL_PACKAGES` | تثبيت التحديث من داخل التطبيق عبر مثبّت النظام (بعد التحقق من SHA-256). |

## البناء (بدون Gradle)
المتطلبات: JDK 17+، Android SDK مع `build-tools;35.0.0` و`platforms;android-35`، Node.

```bash
# مرة واحدة: مفتاح التوقيع (خارج المستودع! لا ترفعه أبداً)
mkdir -p /workspace/android-keys && cd /workspace/android-keys
(umask 077; python3 -c "import secrets;print(secrets.token_urlsafe(24))" > store.pass)
keytool -genkeypair -keystore release.jks -storetype PKCS12 -alias deutsch -keyalg RSA -keysize 3072 \
  -validity 10000 -storepass:file store.pass -keypass:file store.pass -dname "CN=Abdelrahman Badwan, O=Deutsch im Alltag, C=DE"

# كل مرة: يبني cards.json من بيانات الموقع، ينسخ الموقع (بدون الصوت)، يترجم ويوقّع
cd deutsch-app/android
VNAME=1.6.0 VCODE=7 ANDROID_HOME=/workspace/android/sdk ./build.sh   # → ../app/deutsch-im-alltag.apk + ../app/version.json + content/manifest.json
```
بعد البناء يُكتب `app/version.json` (versionCode، versionName، رابط الـAPK على Pages، sha256، الحجم، وملاحظات عربية قصيرة). انشر هذا الملف مع الـAPK على Pages في كل إصدار، حتى يجد التطبيق التحديث. يمكن تمرير الملاحظات بـ `NOTES='…' ./build.sh`.

مهم: التحديثات يجب أن تُوقَّع **بنفس** `release.jks`، وإلا يرفض أندرويد التحديث (يلزم حذف التطبيق أولاً). احفظ نسخة احتياطية من المفتاح وملف كلمة المرور في مكان آمن.
`KEYSTORE` و`KS_PASS_FILE` قابلان للتغيير بمتغيرات البيئة.

## الملفات
- `app/AndroidManifest.xml`، `app/res/` (أيقونات Lucide كـVectorDrawable، ISC)، `app/src/com/abdbadwan/deutsch/*.java`
- `tools/write_version.py` – يولّد `app/version.json` بعد توقيع الـAPK (ومعها contentVersion وcontentUrl).
- `tools/write_content_manifest.py` – يولّد `content/manifest.json` (قائمة ملفات الويب وSHA-256 وcontentVersion وminNativeVersion).
- `tools/make_cards.js` – يولّد `assets/cards.json` (جمل الحوارات والقوائم + أسئلة الاختبارات؛ عبارات «للفهم فقط» والعبارات الفظّة لا تُعرض على شاشة القفل).
- `tools/lucide2vd.py` – تحويل أيقونات Lucide إلى VectorDrawable.
