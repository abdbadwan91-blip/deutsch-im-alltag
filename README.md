# Deutsch im Alltag – محادثات ألمانية (B1)

تطبيق ويب ثابت (بدون خادم وبدون إنترنت) لتعلّم المحادثة الألمانية بمستوى B1.

## التشغيل
- افتح `index.html` مباشرة في المتصفح، أو
- `cd /workspace/deutsch-app && python3 -m http.server 8765` ثم افتح http://localhost:8765

## الميزات
- 18 حواراً في 3 مستويات (B1.1 / B1.2 / B1+) + مكان محجوز لـ B2.
- نقر على أي كلمة ← ترجمة عربية، der/die/das، نوع الكلمة، ملاحظة، ومعنى الجملة.
- تظليل كلمتين أو أكثر (أو زر «تحديد عبارة» على الهاتف) ← ترجمة العبارة:
  جملة كاملة / عبارة محفوظة = «ترجمة دقيقة»، وإلا تفكيك إلى أجزاء + معنى الجملة الصحيح («تقريبية»).
  ترجمة آلية عبر MyMemory اختيارية وبضغطة زر فقط.
- صوت: تسجيلات MP3 مدمجة لكل جملة (Piper TTS، أصوات ذكر/أنثى)، سرعة قابلة للتعديل، تشغيل الحوار كاملاً؛
  نطق الكلمات/العبارات بصوت المتصفح الألماني (Web Speech API).
- ترجمة كاملة (إظهار/إخفاء)، طباعة/PDF لأي حوار (مع المفردات والأسئلة ومفتاح الإجابات)، «كلماتي»، حفظ التقدم في localStorage.

## البنية
```
index.html            css/app.css            js/core.js (بيانات، تقطيع، ترجمة العبارات)   js/app.js (الواجهة)
data/meta.js          المستويات والمواضيع
data/level1..3.js     الحوارات (انظر data/README.md)
data/lexicon.js       القاموس (كلمة|معنى|نوع|ملاحظة)
data/phrases.js       عبارات عامة        data/chunks.js   أجزاء جمل لترجمة التظليل
data/audio.js         عدد ملفات الصوت (مولّد)   assets/audio/<id>/<n>.mp3
tools/                سكربتات: توليد الصوت، فحص الكلمات الناقصة، اختبار Playwright
```
## إضافة حوار أو مستوى B2
1. أضف حواراً إلى `data/levelX.js` (أو ملفاً جديداً `data/level4.js` وأضفه في index.html، وأزل `locked` من المستوى 4 في meta.js).
2. `node tools/tokens.js` يطبع الكلمات غير الموجودة في القاموس → أضفها إلى lexicon.js.
3. ولّد الصوت: `node -e '…'` لإنشاء lines.json ثم `python tools/gen_audio.py` (يحتاج venv فيه piper-tts وأصوات Piper في /workspace/deutsch-tools/voices).

## الأقسام الجديدة (Sammlungen und Listen)
- 3 أقسام × 50 حواراً: عند الطبيب (`#/list/med`)، الجوب سنتر والدوائر (`#/list/amt`)، المقابلات والمراجعات الرسمية (`#/list/int`).
- قائمتان: تعليم السياقة (`#/list/fahrschule`) ولغة الشارع (`#/list/umgang`) مع تصنيفات، بحث، نطق، طباعة، وترجمة الكلمة/العبارة.
- المصدر النصي في `content/` (صيغة مختصرة) ← `python3 tools/build_content.py` يولّد `data/med.js, amt.js, int.js, list_*.js`.
- القاموس الإضافي: `content/lexicon2/*.txt` ← `python3 tools/build_lex2.py` يولّد `data/lexicon2.js`؛ `node tools/missing2.js` يعرض الكلمات الناقصة.
- الصوت: `tools/gen_audio2.py` (Piper TTS + ffmpeg) يولّد `assets/audio/<id>/<i>.mp3` ويكتب `data/audio.js`.
- الفحص: `node tools/validate.js` (البيانات) و `node tools/test2.js` (متصفح بدون واجهة، الصور في `screenshots/` غير مرفوعة).
- المحتوى للتدريب اللغوي فقط — ليس نصيحة طبية أو قانونية.
