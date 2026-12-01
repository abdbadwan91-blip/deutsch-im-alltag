# تطبيق الهاتف (أندرويد) – Deutsch im Alltag

APK جاهز للتحميل: **https://abdbadwan91-blip.github.io/deutsch-im-alltag/app/deutsch-im-alltag.apk**
(اسمح للمتصفح بتثبيت التطبيقات من «مصادر غير معروفة» عند أول تثبيت.)

## الوظائف
- **التطبيق نفسه**: نسخة من موقع الويب مضمّنة في الـAPK (WebView)، تعمل دون إنترنت. التسجيلات الصوتية (~100 MB) غير مضمّنة؛ تُحمَّل من GitHub Pages عند أول استماع ثم تُحفظ على الهاتف.
- **بطاقة شاشة القفل** (مطفأة افتراضياً، تُفعَّل من «إعدادات تطبيق الهاتف»): عند إيقاظ الهاتف تظهر جملة ألمانية فوق شاشة القفل، والمعنى العربي عند اللمس.
  - الزر الأخضر «إخفاء» يغلق البطاقة فقط → تظهر شاشة القفل العادية، والـPIN/النمط/البصمة مطلوبة كالمعتاد. التطبيق **لا** يتجاوز القفل ولا يستبدله (`showWhenLocked` فقط، دون `turnScreenOn` ودون إلغاء القفل).
  - «التالي» يعرض بطاقة أخرى. زر الترس الصغير: جمل / أسئلة / مختلط، القوائم (الحوارات الأساسية d01–d18، الطبيب، الجوب سنتر، المقابلات، الأكثر طلباً، تعليم السياقة، لغة الشارع) والمواضيع. «إعدادات أكثر» يطلب فتح القفل أولاً.
  - لا تظهر البطاقة في وضع «عدم الإزعاج» (قابل للتغيير) ولا أثناء مكالمة.
- **قائمة المراجعة والجمل المفضلة** (منذ 1.1.0): كل كلمة تُنقر وكل عبارة تُترجم في التطبيق تُحفظ تلقائياً في «قائمة المراجعة»، والنجمة ☆ بجانب أي جملة تحفظها في «الجمل المفضلة». الواجهة (WebView) تنسخهما عبر الجسر `AndroidApp.saveReview/saveFavs` إلى `files/review.json` و`files/favs.json`، فتختارهما البطاقة كقائمتين ضمن القوائم. على البطاقة: «حفظتها» و«حذف» لعناصر المراجعة، ونجمة لإضافة الجملة المعروضة إلى المفضلة؛ تُجمع هذه الأفعال في `files/ops.json` وتطبّقها الواجهة عند فتح التطبيق (`AndroidApp.takeReviewOps`). إذا كانت القائمة المختارة فارغة تعرض البطاقة تنبيهاً وجملة من القوائم الأخرى.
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
| `INTERNET` | تحميل التسجيلات الصوتية فقط. |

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
VNAME=1.1.1 VCODE=3 ANDROID_HOME=/workspace/android/sdk ./build.sh   # → ../app/deutsch-im-alltag.apk
```
مهم: التحديثات يجب أن تُوقَّع **بنفس** `release.jks`، وإلا يرفض أندرويد التحديث (يلزم حذف التطبيق أولاً). احفظ نسخة احتياطية من المفتاح وملف كلمة المرور في مكان آمن.
`KEYSTORE` و`KS_PASS_FILE` قابلان للتغيير بمتغيرات البيئة.

## الملفات
- `app/AndroidManifest.xml`، `app/res/` (أيقونات Lucide كـVectorDrawable، ISC)، `app/src/com/abdbadwan/deutsch/*.java`
- `tools/make_cards.js` – يولّد `assets/cards.json` (جمل الحوارات والقوائم + أسئلة الاختبارات؛ عبارات «للفهم فقط» والعبارات الفظّة لا تُعرض على شاشة القفل).
- `tools/lucide2vd.py` – تحويل أيقونات Lucide إلى VectorDrawable.
