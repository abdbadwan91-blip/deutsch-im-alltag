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


## الإصدار 1.6.0
- تحميل كسول: عند الفتح تُحمَّل النواة والفهارس فقط (`data/catalog.js`، يُولَّد بـ `node tools/gen_catalog.js`)، ثم ملف كل مجموعة عند فتحها. البحث والمراجعة يحمّلان ما يلزم، مع تحميل صامت في أوقات الخمول. أضف الحوارات الجديدة إلى الملف المناسب ثم أعد توليد الفهرس.
- تحديث المحتوى دون تثبيت APK: `content/manifest.json` (SHA-256 لكل ملف، `contentVersion`، `minNativeVersion`). التفاصيل في `android/README.md`.
- مراجعة ذكية (متباعدة، شبه SM-2): بعد إظهار المعنى «نسيت / صعب / سهل»، و«حفظتها» يبعد البطاقة. البطاقات القديمة تُرحَّل دون ضياع وتُعدّ مستحقة اليوم.
- إصلاح انهيار خدمة بطاقة القفل بعد استبدال الحزمة على أندرويد 10.

## الإصدار 1.8.0

أيقونة جديدة للتطبيق (بومة بسمّاعات وبادئة كلام)، واسم التطبيق والاختصار على الشاشة: **Deutsch im Alltag**.

## الإصدار 1.7.0
- احكي الدور: في الحوار تختار المتحدث أ أو ب؛ تُشغَّل جمل الآخرين، وعند دورك تقول الجملة مع تلوين الكلمات (أخضر/برتقالي) ونسبة إن توفّر التعرّف على الكلام، وإلا تسجيل واستماع محلي.
- قلّد: استمع للأصل، سجّل، ثم استمع لتسجيلك والأصل. التسجيلات على الجهاز فقط وتُحذف تلقائياً.
- خبّي الألماني: يخفي النص الألماني في الحوار والمراجعة السريعة ويُظهر العربي حتى تكشفه.
- إحصاءات بسيطة (أيام متتالية، دقائق/بطاقات اليوم، كلمات تعلّمتها، حوارات مكتملة، متوسط الاختبارات).
- نسخ احتياطي / نقل يدوي بلا حساب ولا خادم (ملف، مشاركة، رمز نسخ، وQR إذا كانت البيانات قصيرة). الدمج يُبقي الأحدث.
- اختصار «جملة اليوم» على الشاشة الرئيسية (من مصادر بطاقة القفل، مع تفضيل المستحق في المراجعة الذكية).

## البنية
```
index.html            css/app.css            js/core.js (بيانات، تقطيع، ترجمة العبارات)   js/app.js (الواجهة)
data/meta.js          المستويات والمواضيع
data/catalog.js       فهرس خفيف للحوارات والقوائم (تحميل كسول)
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
- ثلاث قوائم: تعليم السياقة (`#/list/fahrschule`) ولغة الشارع (`#/list/umgang`) والإسلام بالألماني (`#/list/islam`) مع تصنيفات، بحث، نطق، طباعة، وترجمة الكلمة/العبارة.
- المصدر النصي في `content/` (صيغة مختصرة) ← `python3 tools/build_content.py` يولّد `data/med.js, amt.js, int.js, list_*.js`.
- القاموس الإضافي: `content/lexicon2/*.txt` ← `python3 tools/build_lex2.py` يولّد `data/lexicon2.js`؛ `node tools/missing2.js` يعرض الكلمات الناقصة.
- الصوت: `tools/gen_audio2.py` (Piper TTS + ffmpeg) يولّد `assets/audio/<id>/<i>.mp3` ويكتب `data/audio.js`.
- الفحص: `node tools/validate.js` (البيانات) و `node tools/test2.js` (متصفح بدون واجهة، الصور في `screenshots/` غير مرفوعة).
- المحتوى للتدريب اللغوي فقط — ليس نصيحة طبية أو قانونية.

## الأصوات والتحديد بالسحب (الإصدار 3)
- كل التسجيلات (بما فيها d01–d18) أعيد توليدها بأصوات ألمانية أصلية: Thorsten (رجل، thorsten-high)، Lila (امرأة، lila_hokuspokus-high)، ونسخ معدّلة الطبقة للمتحدث الثاني/الثالث. `tools/gen_audio3.py` (متوازٍ، تزايدي).
- تسجيل لكل كلمة (`assets/audio/w/`, `data/wordaudio.js`) لنطق الكلمات المفردة بصوت أصلي.
- الإعدادات: تسجيلات التطبيق (موصى بها) أو صوت ألماني من الجهاز فقط (de-DE/de-AT/de-CH)، مع زر تجربة.
- قائمة المواضيع: زر «المواضيع والأقسام» يفتح قائمة عمودية؛ كل موضوع له صفحة `#/topic/<id>`.
- اضغط مطوّلاً على كلمة واسحب لتحديد عبارة؛ عند رفع الإصبع تظهر الترجمة.

## Sammlung „top“ – Die gefragtesten Alltagsgespräche (50 Dialoge)
Quelle: `content/top_*.txt` → `python3 tools/build_content.py` → `data/top.js`. Wörter: `content/lexicon2/b6.txt`, `b7.txt` → `python3 tools/build_lex2.py`.
Audio: `tools/gen_audio3.py` (inkrementell, gleiche Stimmen wie alle anderen Dialoge).

Auswahl nach Recherche (Nov. 2026), welche Gesprächssituationen Lernende am häufigsten brauchen und die App noch nicht hatte:
- Kursinhalte von Babbel (Bäckerei/Café/Restaurant bestellen, Weg fragen, Fahrkarte, Kleidung, Einkaufen), Duolingo-Guidebook (Restaurant, Einkaufen, Reisen, Post, Bank), DW „Nicos Weg“ B1 (Gehalt, Benehmen im Restaurant, Bankgespräche, Arbeitsplatz),
- Prüfungen: Goethe-Zertifikat B1 / DTZ Sprechen Teil 3 („gemeinsam etwas planen“: Feier, Besuch), BAMF-Rahmencurriculum (Handlungsfelder Einkaufen, Banken, Mobilität, Wohnen, Arbeit),
- Lernerforen (r/German, r/germany: Telefonieren mit Hausverwaltung/Handwerker/Hotline als größte Angst), Easy German (Bäckerei, Supermarkt, Pfandautomat), Phrasen-Guides „erster Monat in Deutschland“.
Alle Dialoge sind eigene Texte (keine Übernahme aus diesen Apps/Kursen). Neue Themen in `data/meta.js`: essen, einkaufen, reise, service, telefon, freizeit.

## Liste „islam“ (الإسلام بالألماني) und Sammlung „isl“ (Fragen zum Islam im Alltag, 12 Dialoge)
Quelle: `content/list_islam.txt` → `data/list_islam.js`, `content/isl_*.txt` → `data/isl.js` (`python3 tools/build_content.py`). Wörter: `content/lexicon2/b8.txt`.
Inhalt: Grundbegriffe, die fünf Säulen, die sechs Glaubensgrundsätze, Gebet/Freitagsgebet, Ramadan, Feste, Essen, wichtige Sätze (Bismillah, Alhamdulillah, Inschallah, Maschallah, Salam …) mit deutscher Erklärung, wann man sie sagt, Werte aus Koran und Sunna, häufige Fragen.
**Rote Linie:** nur Koran (Sure:Vers) und Hadithe aus Sahih al-Buchari/Sahih Muslim mit Nummer; keine Fatwas, kein strittiger Fiqh; deutsche Koranstellen als „Sinngemäß“ markiert; Arbeitssätze = Sprachübung, keine Rechtsberatung. Alle Belege geprüft: `docs/islam-quellen.md`.

Erweiterung 1.3.0: nach einem Themenvergleich mit dem Kanal „Dawah auf Deutsch“ (Khaled Dawa) nur neue Themen ergänzt (Dschihad, Hadsch/Umra, Jesus und Maria, Tawakkul, weitere Fragen; Dialoge isl13–isl18). Keine Wiederholung vorhandener Themen. Wortlaut der Videos wurde nicht übernommen.


## تطبيق الهاتف (أندرويد)

منذ 1.4.0: زر «آخر التحديثات» داخل التطبيق يحمّل النسخة الجديدة بعد التحقق من SHA-256 (ملفات الإصدار: `app/version.json`). بعد تثبيت 1.4.0 مرة من الموقع، لا حاجة لتنزيل الـAPK يدوياً في كل مرة.

منذ 1.5.0: الصفحة الرئيسية منظمة في مجموعات ملوّنة (اليوميات، الدوائر، العمل، الصحة، تعليم السياقة، لغة الشارع، الإسلام، قوائمي)، مع شريط تنقّل أسفل الشاشة (الرئيسية / مراجعة / المفضلة / المزيد) ومظهر داكن اختياري يتبع النظام.

- تحميل مباشر: [deutsch-im-alltag.apk](https://abdbadwan91-blip.github.io/deutsch-im-alltag/app/deutsch-im-alltag.apk) (~1.3 MB، يعمل دون إنترنت؛ اسمح بالتثبيت من مصادر غير معروفة).
- «قائمة المراجعة» (كل كلمة/عبارة تترجمها تُحفظ تلقائياً) و«الجمل المفضلة» (النجمة ☆ بجانب كل جملة) – في الموقع والتطبيق، ويمكن عرضهما على بطاقة شاشة القفل.
- منبّه دراسة يومي، وبطاقة اختيارية فوق شاشة القفل (زر أخضر يخفيها فقط – القفل يبقى)، «التالي»، وإعدادات صغيرة لاختيار الجمل/الأسئلة والقوائم والمواضيع.
- المصدر وطريقة البناء والتوقيع: [`android/README.md`](android/README.md).
