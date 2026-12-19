/* Liste C – Vorstellungsgespräche & Behördengespräche
   automatisch erzeugt aus content/int_*.txt mit tools/build_content.py – bitte dort bearbeiten.
   Format: siehe data/README.md */
DA.addDialogues([
{
  id: "int01", col: "int", level: 1, topic: "bewerbung",
  title: "Vorstellungsgespräch im Lager", title_ar: "مقابلة عمل في مستودع",
  setting_ar: "السيد ماهر يتقدم لوظيفة عامل مستودع في شركة لوجستية قرب فيزل. يجلس مع رئيس الوردية.",
  speakers: { A: { name: "Herr Schröder", role: "رئيس الوردية", g: "m" }, B: { name: "Herr Maher", role: "متقدم للوظيفة", g: "m" } },
  lines: [
    ["A", "Guten Tag, Herr Maher, schön, dass Sie da sind. | Bitte nehmen Sie Platz.", "نهارك سعيد يا سيد ماهر، جميل أنك هنا. | تفضّل اجلس."],
    ["B", "Guten Tag, vielen Dank für die Einladung.", "نهارك سعيد، شكراً جزيلاً على الدعوة."],
    ["A", "Erzählen Sie mal kurz: | Haben Sie schon im Lager gearbeitet?", "احكِ لي باختصار: | هل عملت في مستودع من قبل؟"],
    ["B", "Ja, ein Jahr bei einer Zeitarbeitsfirma. | Ich habe Pakete kommissioniert und Lkw beladen.", "نعم، سنة في شركة عمل مؤقت. | جهّزت الطلبيات وحمّلت الشاحنات."],
    ["A", "Sehr gut. | Haben Sie einen Staplerschein?", "ممتاز. | هل عندك رخصة الرافعة الشوكية؟"],
    ["B", "Noch nicht, aber ich würde ihn gern machen.", "ليس بعد، لكنني أود أن أحصل عليها."],
    ["A", "Das können wir intern organisieren. | Bei uns gibt es Schichtarbeit: Früh-, Spät- und manchmal Nachtschicht. | Ist das ein Problem für Sie?", "يمكننا تنظيم ذلك داخلياً. | عندنا عمل بالورديات: صباحية ومسائية وأحياناً ليلية. | هل هذه مشكلة بالنسبة لك؟"],
    ["B", "Nein, ich bin flexibel. | Wie komme ich nachts hierher? | Ich habe noch kein Auto.", "لا، أنا مرن. | كيف أصل إلى هنا ليلاً؟ | ليس عندي سيارة بعد."],
    ["A", "Viele Kollegen bilden Fahrgemeinschaften. | Und es gibt einen Werksbus von Wesel Bahnhof.", "كثير من الزملاء يشكّلون مجموعات سفر مشتركة. | ويوجد باص للشركة من محطة فيزل."],
    ["B", "Das ist super. | Darf ich fragen, wann ich anfangen könnte?", "هذا رائع. | هل يمكنني أن أسأل متى يمكنني أن أبدأ؟"],
    ["A", "Wenn alles passt, schon am Ersten nächsten Monats. | Sie hören bis Freitag von uns.", "إذا كان كل شيء مناسباً، فمنذ أول الشهر القادم. | ستسمع منا حتى يوم الجمعة."]
  ],
  phrases: [
    ["Bitte nehmen Sie Platz", "تفضّل اجلس"],
    ["Vielen Dank für die Einladung", "شكراً على الدعوة"],
    ["Erzählen Sie mal kurz", "احكِ باختصار"],
    ["Ich würde ihn gern machen", "أود أن أحصل عليه"],
    ["Ist das ein Problem für Sie?", "هل هذه مشكلة لك؟"],
    ["Ich bin flexibel", "أنا مرن"],
    ["Darf ich fragen, wann ich anfangen könnte?", "هل أستطيع أن أسأل متى أبدأ؟"],
    ["Sie hören bis Freitag von uns", "ستسمع منا حتى الجمعة"]
  ],
  vocab: [
    ["das Lager, -", "المستودع"],
    ["kommissionieren", "يجهّز الطلبيات"],
    ["beladen", "يحمّل"],
    ["der Staplerschein", "رخصة الرافعة الشوكية"],
    ["die Schichtarbeit", "العمل بالورديات"],
    ["die Fahrgemeinschaft, -en", "مجموعة سفر مشترك"],
    ["der Werksbus", "باص الشركة"]
  ],
  tip: "في المقابلة أجب بجمل قصيرة وواضحة واذكر خبرة عملية: «Ich habe … gemacht». وفي النهاية اسأل سؤالاً واحداً على الأقل — هذا يُظهر اهتماماً.",
  quiz: [
    { q: "Wo hat Herr Maher schon gearbeitet?", qa: "أين عمل من قبل؟", o: ["In einem Restaurant", "Bei einer Zeitarbeitsfirma im Lager", "In einer Schule"], a: 1, e: "«ein Jahr bei einer Zeitarbeitsfirma»." },
    { q: "Hat er einen Staplerschein?", qa: "هل عنده رخصة الرافعة؟", o: ["Ja", "Noch nicht", "Er will keinen"], a: 1, e: "«Noch nicht»." },
    { q: "Wie kommt er nachts zur Arbeit?", qa: "كيف يصل ليلاً؟", o: ["Mit dem Taxi", "Mit dem Werksbus oder einer Fahrgemeinschaft", "Zu Fuß"], a: 1, e: "هذا ما قاله رئيس الوردية." },
    { q: "Was bedeutet „Ich bin flexibel“?", qa: "ما معناها؟", o: ["أنا مرن", "أنا متعب", "أنا مشغول"], a: 0, e: "flexibel = مرن." },
    { q: "Bis wann hört er von der Firma?", qa: "حتى متى يسمع منهم؟", t: 1, a: ["freitag", "bis freitag"], s: "Bis Freitag.", e: "«Sie hören bis Freitag von uns»." }
  ]
},
{
  id: "int02", col: "int", level: 2, topic: "bewerbung",
  title: "Bewerbung als Pflegehelferin", title_ar: "التقدم كمساعدة تمريض",
  setting_ar: "السيدة هالة تتقدم لوظيفة مساعدة تمريض في دار للمسنين. تتحدث مع مديرة قسم التمريض.",
  speakers: { A: { name: "Frau Wagner", role: "مديرة التمريض", g: "f" }, B: { name: "Frau Hala", role: "متقدمة", g: "f" } },
  lines: [
    ["A", "Frau Hala, warum möchten Sie in der Pflege arbeiten?", "سيدة هالة، لماذا تريدين العمل في التمريض؟"],
    ["B", "Ich arbeite gern mit Menschen. | In Syrien habe ich meine Großmutter jahrelang gepflegt. | Das hat mir gezeigt, wie wichtig diese Arbeit ist.", "أحب العمل مع الناس. | في سوريا اعتنيت بجدتي سنوات طويلة. | وهذا أظهر لي كم هذا العمل مهم."],
    ["A", "Das ist eine gute Motivation. | Haben Sie schon in Deutschland in der Pflege gearbeitet?", "هذا دافع جيد. | هل عملتِ في التمريض في ألمانيا من قبل؟"],
    ["B", "Ja, ich habe ein dreimonatiges Praktikum in einem Pflegeheim in Hamminkeln gemacht.", "نعم، قمت بتدريب لمدة ثلاثة أشهر في دار رعاية في هامنكلن."],
    ["A", "Was waren dort Ihre Aufgaben?", "ما كانت مهامك هناك؟"],
    ["B", "Ich habe bei der Körperpflege geholfen, Essen verteilt und mit den Bewohnern gesprochen und gespielt.", "ساعدت في العناية الجسدية، ووزعت الطعام، وتحدثت مع المقيمين ولعبت معهم."],
    ["A", "Wie gehen Sie mit Stress um, zum Beispiel wenn mehrere Bewohner gleichzeitig klingeln?", "كيف تتعاملين مع الضغط، مثلاً إذا رنّ عدة مقيمين في الوقت نفسه؟"],
    ["B", "Ich bleibe ruhig und überlege, was am dringendsten ist. | Wenn ich unsicher bin, frage ich eine Fachkraft.", "أبقى هادئة وأفكر ما هو الأكثر إلحاحاً. | وإذا لم أكن متأكدة، أسأل ممرضة متخصصة."],
    ["A", "Sehr gut, das ist genau richtig. | Später könnten Sie auch eine Ausbildung zur Pflegefachfrau machen.", "ممتاز، هذا صحيح تماماً. | لاحقاً يمكنك أيضاً أن تقومي بتدريب مهني لتصبحي ممرضة متخصصة."],
    ["B", "Das wäre mein Ziel. | Wie sind die Arbeitszeiten hier?", "هذا سيكون هدفي. | كيف أوقات العمل هنا؟"],
    ["A", "Wir arbeiten im Schichtdienst, auch am Wochenende, aber Sie bekommen den Dienstplan vier Wochen im Voraus.", "نعمل بنظام الورديات، أيضاً في عطلة نهاية الأسبوع، لكنك تحصلين على جدول الدوام قبل أربعة أسابيع."]
  ],
  phrases: [
    ["Warum möchten Sie … arbeiten?", "لماذا تريدين العمل في …؟"],
    ["Ich arbeite gern mit Menschen", "أحب العمل مع الناس"],
    ["Das hat mir gezeigt, wie wichtig … ist", "هذا أظهر لي كم … مهم"],
    ["Was waren Ihre Aufgaben?", "ما كانت مهامك؟"],
    ["Wie gehen Sie mit Stress um?", "كيف تتعامل مع الضغط؟"],
    ["was am dringendsten ist", "ما هو الأكثر إلحاحاً"],
    ["Das wäre mein Ziel", "هذا سيكون هدفي"],
    ["vier Wochen im Voraus", "قبل أربعة أسابيع"]
  ],
  vocab: [
    ["die Pflege", "التمريض / الرعاية"],
    ["das Pflegeheim, -e", "دار الرعاية"],
    ["die Körperpflege", "العناية الجسدية"],
    ["der Bewohner, -", "المقيم"],
    ["die Fachkraft, -kräfte", "الموظف المتخصص"],
    ["der Schichtdienst", "نظام الورديات"],
    ["der Dienstplan", "جدول الدوام"]
  ],
  tip: "سؤال «Wie gehen Sie mit Stress um?» شائع جداً. الجواب الجيد: مثال عملي + «Ich bleibe ruhig» + «Ich frage, wenn ich unsicher bin». الصدق مع الرغبة في التعلم يترك انطباعاً جيداً.",
  quiz: [
    { q: "Wen hat Frau Hala in Syrien gepflegt?", qa: "بمن اعتنت في سوريا؟", o: ["Ihre Mutter", "Ihre Großmutter", "Ihren Onkel"], a: 1, e: "«meine Großmutter»." },
    { q: "Wie lange war ihr Praktikum?", qa: "كم كان تدريبها؟", o: ["Ein Monat", "Drei Monate", "Ein Jahr"], a: 1, e: "«dreimonatiges Praktikum»." },
    { q: "Was macht sie, wenn sie unsicher ist?", qa: "ماذا تفعل إذا لم تكن متأكدة؟", o: ["Sie geht nach Hause", "Sie fragt eine Fachkraft", "Sie wartet"], a: 1, e: "«frage ich eine Fachkraft»." },
    { q: "Wann bekommt man den Dienstplan?", qa: "متى يحصل المرء على الجدول؟", o: ["Am selben Tag", "Vier Wochen im Voraus", "Nie"], a: 1, e: "«vier Wochen im Voraus»." },
    { q: "Was wäre ihr Ziel? (eine Ausbildung zur …)", qa: "ما هدفها؟", t: 1, a: ["pflegefachfrau", "zur pflegefachfrau"], s: "Pflegefachfrau", e: "ممرضة متخصصة." }
  ]
},
{
  id: "int03", col: "int", level: 3, topic: "bewerbung",
  title: "Elektriker mit ausländischem Abschluss", title_ar: "كهربائي بشهادة أجنبية",
  setting_ar: "السيد وائل كهربائي من سوريا. يتقدم لشركة كهرباء في فيزل. صاحب الشركة يسأل عن خبرته والاعتراف بشهادته.",
  speakers: { A: { name: "Herr Krämer", role: "صاحب الشركة", g: "m" }, B: { name: "Herr Wael", role: "كهربائي", g: "m" } },
  lines: [
    ["A", "Herr Wael, Sie haben in Syrien als Elektriker gearbeitet. | Wie lange?", "سيد وائل، عملت في سوريا ككهربائي. | كم من الوقت؟"],
    ["B", "Acht Jahre, hauptsächlich in der Gebäudeinstallation. | Ich habe Leitungen verlegt, Sicherungskästen installiert und Fehler gesucht.", "ثماني سنوات، بشكل أساسي في تمديدات المباني. | مددت الأسلاك، وركبت علب الفيوزات، وبحثت عن الأعطال."],
    ["A", "Ist Ihr Abschluss in Deutschland anerkannt?", "هل شهادتك معترف بها في ألمانيا؟"],
    ["B", "Ich habe eine teilweise Anerkennung bekommen. | Mir fehlen noch Kenntnisse in den deutschen Normen und Vorschriften.", "حصلت على اعتراف جزئي. | ما زالت تنقصني معرفة بالمعايير واللوائح الألمانية."],
    ["A", "Das ist ehrlich, danke. | Wie wollen Sie das nachholen?", "هذا صادق، شكراً. | كيف تريد تعويض ذلك؟"],
    ["B", "Es gibt eine Anpassungsqualifizierung bei der Handwerkskammer. | Am besten würde ich sie berufsbegleitend machen, also während ich bei Ihnen arbeite.", "يوجد تأهيل تكميلي في غرفة الحرف. | الأفضل أن أقوم به بالتوازي مع العمل، أي أثناء عملي عندكم."],
    ["A", "Das klingt vernünftig. | Am Anfang könnten Sie als Helfer unter Aufsicht eines Gesellen arbeiten.", "هذا يبدو معقولاً. | في البداية يمكنك أن تعمل كمساعد تحت إشراف حِرَفي مؤهل."],
    ["B", "Damit bin ich einverstanden. | Mir ist wichtig, dass ich mich weiterentwickeln kann.", "أنا موافق على ذلك. | المهم بالنسبة لي أن أستطيع أن أتطور."],
    ["A", "Wie sieht es mit Ihren Deutschkenntnissen bei Fachbegriffen aus?", "كيف وضع لغتك الألمانية في المصطلحات التقنية؟"],
    ["B", "Ich lerne jeden Tag Fachwortschatz. | Manche Wörter kenne ich noch nicht, aber ich frage nach und schreibe sie auf.", "أتعلم كل يوم مفردات مهنية. | بعض الكلمات لا أعرفها بعد، لكنني أسأل وأكتبها."],
    ["A", "Gut. | Ich schlage vor, Sie kommen zwei Tage zum Probearbeiten auf eine Baustelle.", "جيد. | أقترح أن تأتي يومين للعمل التجريبي في ورشة بناء."]
  ],
  phrases: [
    ["hauptsächlich in …", "بشكل أساسي في …"],
    ["Ist Ihr Abschluss anerkannt?", "هل شهادتك معترف بها؟"],
    ["Mir fehlen noch Kenntnisse in …", "تنقصني معرفة بـ …"],
    ["Wie wollen Sie das nachholen?", "كيف تريد تعويض ذلك؟"],
    ["berufsbegleitend", "بالتوازي مع العمل"],
    ["Das klingt vernünftig", "يبدو معقولاً"],
    ["Damit bin ich einverstanden", "أنا موافق على ذلك"],
    ["Wie sieht es mit … aus?", "كيف وضع …؟"]
  ],
  vocab: [
    ["die Gebäudeinstallation", "تمديدات المباني"],
    ["die Leitung, -en", "السلك / الخط"],
    ["der Sicherungskasten", "علبة الفيوزات"],
    ["die Anerkennung", "الاعتراف (بالشهادة)"],
    ["die Vorschrift, -en", "اللائحة / التعليمات"],
    ["die Anpassungsqualifizierung", "التأهيل التكميلي"],
    ["der Geselle, -n", "الحِرَفي المؤهل"],
    ["der Fachbegriff, -e", "المصطلح التقني"]
  ],
  tip: "إذا كان اعتراف شهادتك جزئياً، قل ذلك بصراحة واشرح خطتك. عبارة «Ich frage nach und schreibe es auf» تُظهر أنك تتعلم بجدية.",
  quiz: [
    { q: "Wie lange hat Herr Wael als Elektriker gearbeitet?", qa: "كم سنة عمل؟", o: ["Drei Jahre", "Acht Jahre", "Zwölf Jahre"], a: 1, e: "«Acht Jahre»." },
    { q: "Was für eine Anerkennung hat er?", qa: "أي اعتراف حصل؟", o: ["Volle", "Teilweise", "Keine"], a: 1, e: "«eine teilweise Anerkennung»." },
    { q: "Wie möchte er die Qualifizierung machen?", qa: "كيف يريد التأهيل؟", o: ["Vollzeit ohne Arbeit", "Berufsbegleitend", "Im Ausland"], a: 1, e: "«berufsbegleitend»." },
    { q: "Was schlägt Herr Krämer vor?", qa: "ماذا يقترح؟", o: ["Einen Sprachkurs", "Zwei Tage Probearbeiten", "Eine Absage"], a: 1, e: "«zwei Tage zum Probearbeiten»." },
    { q: "Wo gibt es die Anpassungsqualifizierung? (bei der …)", qa: "أين يوجد التأهيل؟", t: 1, a: ["handwerkskammer", "bei der handwerkskammer"], s: "Bei der Handwerkskammer.", e: "غرفة الحرف." }
  ]
},
{
  id: "int04", col: "int", level: 1, topic: "bewerbung",
  title: "Küchenhilfe im Restaurant", title_ar: "مساعد مطبخ في مطعم",
  setting_ar: "السيد يزن يتقدم كمساعد مطبخ في مطعم إيطالي. الطاهي يجري معه محادثة قصيرة.",
  speakers: { A: { name: "Herr Rossi", role: "الطاهي", g: "m" }, B: { name: "Herr Yazan", role: "متقدم", g: "m" } },
  lines: [
    ["A", "Hallo, du bist Yazan, oder? | Wir duzen uns hier in der Küche, okay?", "مرحباً، أنت يزن، صحيح؟ | نحن نتخاطب بـ«أنت» هنا في المطبخ، اتفقنا؟"],
    ["B", "Ja, klar, gern. | Hallo!", "نعم، طبعاً، بكل سرور. | مرحباً!"],
    ["A", "Hast du schon mal in einer Küche gearbeitet?", "هل عملت في مطبخ من قبل؟"],
    ["B", "Ja, in einem Imbiss in Dinslaken. | Ich habe Gemüse geschnitten, gespült und die Küche sauber gemacht.", "نعم، في مطعم وجبات سريعة في دينسلاكن. | قطّعت الخضار، وغسلت الصحون، ونظّفت المطبخ."],
    ["A", "Gut. | Bei uns ist es abends sehr stressig, besonders am Wochenende. | Kannst du schnell arbeiten?", "جيد. | عندنا المساء مزدحم جداً، خاصة في عطلة الأسبوع. | هل تستطيع أن تعمل بسرعة؟"],
    ["B", "Ja, und ich arbeite sauber. | Hygiene ist mir wichtig.", "نعم، وأعمل بنظافة. | النظافة مهمة لي."],
    ["A", "Hast du eine Belehrung vom Gesundheitsamt?", "هل عندك شهادة التوعية الصحية من مكتب الصحة؟"],
    ["B", "Noch nicht. | Wo bekomme ich die?", "ليس بعد. | أين أحصل عليها؟"],
    ["A", "Beim Gesundheitsamt in Wesel, man kann sie oft auch online machen. | Die brauchst du, bevor du anfängst.", "في مكتب الصحة في فيزل، وغالباً يمكن القيام بها عبر الإنترنت. | تحتاجها قبل أن تبدأ."],
    ["B", "Okay, ich kümmere mich diese Woche darum.", "حسناً، سأهتم بذلك هذا الأسبوع."],
    ["A", "Super. | Komm am Samstag um 16 Uhr zum Probearbeiten, mit schwarzer Hose und festen Schuhen.", "ممتاز. | تعال يوم السبت الساعة 16 للعمل التجريبي، ببنطال أسود وأحذية متينة."]
  ],
  phrases: [
    ["Wir duzen uns hier", "نتخاطب بـ«أنت» هنا"],
    ["Hast du schon mal … gearbeitet?", "هل عملت من قبل …؟"],
    ["Kannst du schnell arbeiten?", "هل تستطيع العمل بسرعة؟"],
    ["Hygiene ist mir wichtig", "النظافة مهمة لي"],
    ["Wo bekomme ich die?", "أين أحصل عليها؟"],
    ["bevor du anfängst", "قبل أن تبدأ"],
    ["Ich kümmere mich darum", "سأهتم بذلك"],
    ["mit festen Schuhen", "بأحذية متينة"]
  ],
  vocab: [
    ["die Küchenhilfe", "مساعد المطبخ"],
    ["duzen", "يخاطب بـ«du»"],
    ["der Imbiss", "مطعم الوجبات السريعة"],
    ["spülen", "يغسل الصحون"],
    ["stressig", "مرهق / مزدحم"],
    ["die Belehrung (Gesundheitsamt)", "شهادة التوعية الصحية"],
    ["das Probearbeiten", "العمل التجريبي"]
  ],
  tip: "في المطاعم والمطابخ يستخدم الزملاء غالباً «du». إذا عرض عليك ذلك قل «Ja, gern». أما في الدوائر فدائماً «Sie». من يعمل مع الطعام يحتاج «Belehrung nach Infektionsschutzgesetz».",
  quiz: [
    { q: "Wo hat Yazan schon gearbeitet?", qa: "أين عمل؟", o: ["In einem Hotel", "In einem Imbiss", "In einer Bäckerei"], a: 1, e: "«in einem Imbiss»." },
    { q: "Was ist ihm wichtig?", qa: "ما المهم له؟", o: ["Geld", "Hygiene", "Musik"], a: 1, e: "«Hygiene ist mir wichtig»." },
    { q: "Was braucht er vom Gesundheitsamt?", qa: "ماذا يحتاج من مكتب الصحة؟", o: ["Einen Impfpass", "Eine Belehrung", "Einen Termin beim Arzt"], a: 1, e: "«eine Belehrung»." },
    { q: "Was soll er zum Probearbeiten anziehen?", qa: "ماذا يلبس؟", o: ["Anzug", "Schwarze Hose und feste Schuhe", "Sportkleidung"], a: 1, e: "هذا ما قاله الطاهي." },
    { q: "Wann ist das Probearbeiten? (Tag)", qa: "متى العمل التجريبي؟", t: 1, a: ["samstag", "am samstag"], s: "Am Samstag.", e: "um 16 Uhr." }
  ]
},
{
  id: "int05", col: "int", level: 1, topic: "bewerbung",
  title: "Reinigungskraft im Büro", title_ar: "عاملة تنظيف في مكاتب",
  setting_ar: "السيدة نور تتقدم لعمل تنظيف مسائي في مبنى مكاتب. تتحدث مع مسؤول المنطقة في شركة التنظيف.",
  speakers: { A: { name: "Herr Brückner", role: "مسؤول المنطقة", g: "m" }, B: { name: "Frau Nour", role: "متقدمة", g: "f" } },
  lines: [
    ["A", "Guten Abend, Frau Nour. | Sie interessieren sich für die Stelle als Reinigungskraft?", "مساء الخير يا سيدة نور. | أنت مهتمة بوظيفة عاملة التنظيف؟"],
    ["B", "Ja, genau. | Ich suche eine Arbeit am Abend, weil meine Kinder dann bei meinem Mann sind.", "نعم، بالضبط. | أبحث عن عمل في المساء، لأن أطفالي يكونون عندها مع زوجي."],
    ["A", "Das passt gut. | Die Arbeitszeit ist von 18 bis 21 Uhr, montags bis freitags.", "هذا مناسب. | أوقات العمل من الساعة 18 حتى 21، من الإثنين إلى الجمعة."],
    ["B", "Was gehört genau zu den Aufgaben?", "ماذا يدخل بالضبط في المهام؟"],
    ["A", "Büros saugen und wischen, Mülleimer leeren und die Toiletten und Küchen reinigen.", "كنس المكاتب بالمكنسة الكهربائية ومسحها، وتفريغ سلال المهملات، وتنظيف الحمامات والمطابخ."],
    ["B", "Das habe ich schon gemacht, in einer Arztpraxis.", "قمت بذلك من قبل، في عيادة طبيب."],
    ["A", "Prima. | Sie arbeiten allein im Gebäude und bekommen einen Schlüssel. | Wir müssen Ihnen also vertrauen können.", "ممتاز. | ستعملين وحدك في المبنى وتحصلين على مفتاح. | لذلك يجب أن نستطيع أن نثق بك."],
    ["B", "Das verstehe ich. | Ich bin zuverlässig und pünktlich, das kann Ihnen meine frühere Chefin bestätigen.", "أفهم ذلك. | أنا موثوقة ودقيقة في المواعيد، ويمكن لمديرتي السابقة أن تؤكد لك ذلك."],
    ["A", "Sehr gut. | Haben Sie noch Fragen an mich?", "ممتاز. | هل عندك أسئلة لي؟"],
    ["B", "Ist das eine Stelle mit Arbeitsvertrag und Sozialversicherung?", "هل هذه وظيفة بعقد عمل وتأمين اجتماعي؟"],
    ["A", "Ja, natürlich, mit schriftlichem Vertrag. | Reinigungsmittel und Arbeitskleidung bekommen Sie von uns.", "نعم، طبعاً، بعقد مكتوب. | مواد التنظيف وملابس العمل تحصلين عليها منا."]
  ],
  phrases: [
    ["Sie interessieren sich für die Stelle?", "أنت مهتمة بالوظيفة؟"],
    ["Das passt gut", "هذا مناسب"],
    ["Was gehört genau zu den Aufgaben?", "ماذا يدخل في المهام بالضبط؟"],
    ["Das habe ich schon gemacht", "قمت بذلك من قبل"],
    ["Wir müssen Ihnen vertrauen können", "يجب أن نثق بك"],
    ["Ich bin zuverlässig und pünktlich", "أنا موثوق ودقيق في المواعيد"],
    ["Das kann … bestätigen", "يمكن لـ … أن يؤكد ذلك"],
    ["mit schriftlichem Vertrag", "بعقد مكتوب"]
  ],
  vocab: [
    ["die Reinigungskraft, -kräfte", "عامل(ة) التنظيف"],
    ["saugen", "يكنس بالمكنسة الكهربائية"],
    ["wischen", "يمسح"],
    ["der Mülleimer, -", "سلة المهملات"],
    ["zuverlässig", "موثوق"],
    ["das Reinigungsmittel, -", "مادة التنظيف"],
    ["die Sozialversicherung", "التأمين الاجتماعي"]
  ],
  tip: "اسأل دائماً عن العقد المكتوب والتأمين: «Ist das eine Stelle mit Arbeitsvertrag?» العمل بدون عقد (Schwarzarbeit) غير قانوني ولا يحميك.",
  quiz: [
    { q: "Warum sucht Frau Nour Arbeit am Abend?", qa: "لماذا المساء؟", o: ["Sie schläft lange", "Die Kinder sind dann bei ihrem Mann", "Sie hat morgens Kurs"], a: 1, e: "هذا ما قالته." },
    { q: "Wie lange ist die Arbeitszeit?", qa: "كم وقت العمل؟", o: ["8 bis 12", "18 bis 21 Uhr", "14 bis 22 Uhr"], a: 1, e: "«von 18 bis 21 Uhr»." },
    { q: "Wo hat sie schon geputzt?", qa: "أين نظّفت من قبل؟", o: ["In einer Schule", "In einer Arztpraxis", "In einem Hotel"], a: 1, e: "«in einer Arztpraxis»." },
    { q: "Was bedeutet „zuverlässig“?", qa: "ما معنى zuverlässig؟", o: ["موثوق", "سريع", "قوي"], a: 0, e: "zuverlässig = موثوق." },
    { q: "Was bekommt sie, weil sie allein arbeitet?", qa: "ماذا تحصل لأنها تعمل وحدها؟", t: 1, a: ["schlüssel", "einen schlüssel"], s: "Einen Schlüssel.", e: "der Schlüssel = المفتاح." }
  ]
},
{
  id: "int06", col: "int", level: 3, topic: "bewerbung",
  title: "Kauffrau für Büromanagement", title_ar: "موظفة إدارة مكتب",
  setting_ar: "السيدة دانة درست إدارة الأعمال في الأردن. تتقدم لوظيفة في قسم الإدارة في شركة متوسطة. مقابلة مع مديرة الموارد البشرية.",
  speakers: { A: { name: "Frau Engel", role: "مديرة الموارد البشرية", g: "f" }, B: { name: "Frau Dana", role: "متقدمة", g: "f" } },
  lines: [
    ["A", "Frau Dana, bitte stellen Sie sich kurz vor.", "سيدة دانة، عرّفي بنفسك باختصار من فضلك."],
    ["B", "Gern. | Ich habe in Jordanien Betriebswirtschaft studiert und vier Jahre in der Buchhaltung gearbeitet. | Seit drei Jahren lebe ich in Wesel und habe die B2-Prüfung bestanden.", "بكل سرور. | درست إدارة الأعمال في الأردن وعملت أربع سنوات في المحاسبة. | منذ ثلاث سنوات أعيش في فيزل ونجحت في امتحان B2."],
    ["A", "Welche Programme können Sie bedienen?", "ما البرامج التي تستطيعين استخدامها؟"],
    ["B", "Ich arbeite sicher mit Word und Excel. | Mit DATEV habe ich in einer Weiterbildung erste Erfahrungen gesammelt.", "أعمل بثقة مع Word وExcel. | ومع برنامج DATEV اكتسبت أولى الخبرات في دورة تدريبية."],
    ["A", "Was ist Ihre größte Stärke?", "ما أكبر نقطة قوة عندك؟"],
    ["B", "Ich bin sehr strukturiert. | In meiner letzten Stelle habe ich ein neues Ablagesystem eingeführt, dadurch haben wir viel Zeit gespart.", "أنا منظمة جداً. | في وظيفتي الأخيرة أدخلت نظام أرشفة جديداً، وبذلك وفرنا وقتاً كثيراً."],
    ["A", "Und eine Schwäche?", "ونقطة ضعف؟"],
    ["B", "Am Telefon bin ich manchmal noch unsicher, wenn jemand sehr schnell oder mit Dialekt spricht. | Deshalb übe ich gezielt Telefongespräche.", "على الهاتف ما زلت أحياناً غير واثقة، إذا تكلم أحد بسرعة كبيرة أو بلهجة. | لذلك أتدرب بشكل مقصود على المكالمات."],
    ["A", "Das ist eine ehrliche Antwort. | Wo sehen Sie sich in fünf Jahren?", "هذا جواب صادق. | أين ترين نفسك بعد خمس سنوات؟"],
    ["B", "Ich möchte mich in der Buchhaltung weiterentwickeln und vielleicht eine Fortbildung zur Bilanzbuchhalterin machen.", "أريد أن أتطور في المحاسبة وربما أقوم بدورة لأصبح محاسبة ميزانيات."],
    ["A", "Haben Sie noch Fragen an uns?", "هل لديك أسئلة لنا؟"],
    ["B", "Ja. | Wie würde die Einarbeitung aussehen, und gibt es die Möglichkeit, teilweise im Homeoffice zu arbeiten?", "نعم. | كيف سيكون التأهيل في البداية، وهل توجد إمكانية للعمل جزئياً من المنزل؟"]
  ],
  phrases: [
    ["Bitte stellen Sie sich kurz vor", "عرّف بنفسك باختصار"],
    ["Ich arbeite sicher mit …", "أعمل بثقة مع …"],
    ["erste Erfahrungen gesammelt", "اكتسبت أولى الخبرات"],
    ["Was ist Ihre größte Stärke?", "ما أكبر نقطة قوة عندك؟"],
    ["dadurch haben wir viel Zeit gespart", "بذلك وفرنا وقتاً كثيراً"],
    ["Deshalb übe ich gezielt …", "لذلك أتدرب بشكل مقصود …"],
    ["Wo sehen Sie sich in fünf Jahren?", "أين ترى نفسك بعد خمس سنوات؟"],
    ["Wie würde die Einarbeitung aussehen?", "كيف سيكون التأهيل في البداية؟"]
  ],
  vocab: [
    ["die Betriebswirtschaft", "إدارة الأعمال"],
    ["die Buchhaltung", "المحاسبة"],
    ["bedienen", "يستخدم / يشغّل"],
    ["die Stärke, -n", "نقطة القوة"],
    ["die Schwäche, -n", "نقطة الضعف"],
    ["das Ablagesystem", "نظام الأرشفة"],
    ["die Einarbeitung", "التأهيل الأولي في الوظيفة"],
    ["das Homeoffice", "العمل من المنزل"]
  ],
  tip: "عند سؤال نقطة الضعف: اذكر ضعفاً حقيقياً لكن غير خطير، ثم قل ماذا تفعل لتحسينه («Deshalb übe ich …»). لا تقل «Ich habe keine Schwächen».",
  quiz: [
    { q: "Was hat Frau Dana studiert?", qa: "ماذا درست؟", o: ["Medizin", "Betriebswirtschaft", "Informatik"], a: 1, e: "«Betriebswirtschaft»." },
    { q: "Was ist ihre Stärke?", qa: "ما نقطة قوتها؟", o: ["Sie ist laut", "Sie ist strukturiert", "Sie ist schnell müde"], a: 1, e: "«sehr strukturiert»." },
    { q: "Was ist ihre Schwäche?", qa: "ما نقطة ضعفها؟", o: ["Excel", "Telefonieren mit schnellen Sprechern", "Pünktlichkeit"], a: 1, e: "هذا ما قالته." },
    { q: "Was fragt sie am Ende?", qa: "ماذا تسأل في النهاية؟", o: ["Nach dem Urlaub", "Nach Einarbeitung und Homeoffice", "Nach dem Auto"], a: 1, e: "هذا ما سألته." },
    { q: "Welche Prüfung hat sie bestanden?", qa: "أي امتحان نجحت فيه؟", t: 1, a: ["b2", "die b2-prüfung", "b2-prüfung"], s: "B2", e: "«die B2-Prüfung»." }
  ]
},
{
  id: "int07", col: "int", level: 1, topic: "bewerbung",
  title: "Verkäuferin im Supermarkt", title_ar: "بائعة في سوبرماركت",
  setting_ar: "السيدة أسماء تتقدم كبائعة في سوبرماركت. مدير الفرع يسألها أسئلة قصيرة.",
  speakers: { A: { name: "Herr Ott", role: "مدير الفرع", g: "m" }, B: { name: "Frau Asmaa", role: "متقدمة", g: "f" } },
  lines: [
    ["A", "Guten Tag, Frau Asmaa. | Warum möchten Sie bei uns arbeiten?", "نهارك سعيد يا سيدة أسماء. | لماذا تريدين العمل عندنا؟"],
    ["B", "Ich kaufe selbst oft hier ein und finde die Atmosphäre sehr angenehm. | Außerdem mag ich den Kontakt mit Kunden.", "أنا نفسي أتسوق هنا كثيراً وأجد الجو لطيفاً جداً. | وفوق ذلك أحب التعامل مع الزبائن."],
    ["A", "Schön. | Haben Sie schon an der Kasse gearbeitet?", "جميل. | هل عملت على الصندوق من قبل؟"],
    ["B", "Nein, aber ich lerne schnell. | Ich habe in einer Bäckerei verkauft und mit Geld gearbeitet.", "لا، لكنني أتعلم بسرعة. | بعت في مخبز وتعاملت مع المال."],
    ["A", "Bei uns muss man auch Ware einräumen und manchmal schwere Kisten tragen.", "عندنا يجب أيضاً ترتيب البضائع على الرفوف وأحياناً حمل صناديق ثقيلة."],
    ["B", "Das ist kein Problem für mich.", "هذا ليس مشكلة بالنسبة لي."],
    ["A", "Was machen Sie, wenn ein Kunde unfreundlich ist?", "ماذا تفعلين إذا كان زبون غير لطيف؟"],
    ["B", "Ich bleibe freundlich und versuche, das Problem zu lösen. | Wenn ich es nicht lösen kann, rufe ich einen Kollegen oder die Filialleitung.", "أبقى لطيفة وأحاول أن أحل المشكلة. | وإذا لم أستطع حلها، أنادي زميلاً أو إدارة الفرع."],
    ["A", "Sehr gut. | Wann könnten Sie arbeiten?", "ممتاز. | متى يمكنك أن تعملي؟"],
    ["B", "Vormittags und nachmittags, samstags auch. | Nur sonntags nicht, aber da ist ja sowieso zu.", "صباحاً وبعد الظهر، والسبت أيضاً. | فقط ليس يوم الأحد، لكن المحل مغلق يومها على أي حال."],
    ["A", "Stimmt! | Dann probieren wir es mit einem Probetag am Dienstag.", "صحيح! | إذن نجرب بيوم تجريبي يوم الثلاثاء."]
  ],
  phrases: [
    ["Warum möchten Sie bei uns arbeiten?", "لماذا تريد العمل عندنا؟"],
    ["Ich mag den Kontakt mit Kunden", "أحب التعامل مع الزبائن"],
    ["Ich lerne schnell", "أتعلم بسرعة"],
    ["Das ist kein Problem für mich", "هذا ليس مشكلة لي"],
    ["Ich bleibe freundlich", "أبقى لطيفاً"],
    ["Wann könnten Sie arbeiten?", "متى يمكنك العمل؟"],
    ["Da ist sowieso zu", "مغلق على أي حال"],
    ["Dann probieren wir es", "إذن نجرب"]
  ],
  vocab: [
    ["die Verkäuferin, -nen", "البائعة"],
    ["die Kasse, -n", "الصندوق (للدفع)"],
    ["die Ware, -n", "البضاعة"],
    ["einräumen", "يرتب على الرفوف"],
    ["die Kiste, -n", "الصندوق (للحمل)"],
    ["die Filialleitung", "إدارة الفرع"],
    ["der Probetag", "اليوم التجريبي"]
  ],
  tip: "«Ich lerne schnell» عبارة ممتازة عندما تنقصك خبرة. وفي سؤال الزبون الصعب: ابقَ لطيفاً + حاول الحل + اطلب المساعدة. هذا هو الجواب الذي يريدونه.",
  quiz: [
    { q: "Warum möchte Frau Asmaa dort arbeiten?", qa: "لماذا تريد العمل هناك؟", o: ["Weil es nah ist", "Sie mag die Atmosphäre und Kunden", "Wegen des Geldes"], a: 1, e: "هذا ما قالته." },
    { q: "Hat sie an der Kasse gearbeitet?", qa: "هل عملت على الصندوق؟", o: ["Ja", "Nein", "Ein Jahr"], a: 1, e: "«Nein, aber ich lerne schnell»." },
    { q: "Wo hat sie verkauft?", qa: "أين باعت؟", o: ["In einer Apotheke", "In einer Bäckerei", "Auf dem Markt"], a: 1, e: "«in einer Bäckerei»." },
    { q: "Was macht sie bei einem unfreundlichen Kunden?", qa: "ماذا تفعل مع زبون غير لطيف؟", o: ["Sie geht weg", "Sie bleibt freundlich und holt Hilfe", "Sie schreit"], a: 1, e: "هذا ما قالته." },
    { q: "Wann ist der Probetag? (Tag)", qa: "متى اليوم التجريبي؟", t: 1, a: ["dienstag", "am dienstag"], s: "Am Dienstag.", e: "der Dienstag = الثلاثاء." }
  ]
},
{
  id: "int08", col: "int", level: 2, topic: "bewerbung",
  title: "Berufskraftfahrer", title_ar: "سائق شاحنة محترف",
  setting_ar: "السيد فراس كان سائق شاحنة في بلده. يتقدم لشركة نقل. مدير الأسطول يسأل عن الرخص والتجربة.",
  speakers: { A: { name: "Herr Janssen", role: "مدير الأسطول", g: "m" }, B: { name: "Herr Firas", role: "سائق", g: "m" } },
  lines: [
    ["A", "Herr Firas, Sie wollen bei uns Lkw fahren. | Welchen Führerschein haben Sie?", "سيد فراس، تريد أن تقود شاحنات عندنا. | ما الرخصة التي عندك؟"],
    ["B", "Ich habe den deutschen Führerschein Klasse B. | Die Klasse CE mache ich gerade, die Prüfung ist im nächsten Monat.", "عندي الرخصة الألمانية فئة B. | فئة CE أقوم بها الآن، والامتحان الشهر القادم."],
    ["A", "Wer bezahlt das?", "من يدفع ذلك؟"],
    ["B", "Das wird über einen Bildungsgutschein von der Agentur für Arbeit gefördert, zusammen mit der Berufskraftfahrer-Qualifikation.", "ذلك مدعوم بقسيمة تعليم من وكالة العمل، مع مؤهل السائق المحترف."],
    ["A", "Sehr gut. | Wie lange sind Sie in Syrien gefahren?", "ممتاز. | كم سنة قدت في سوريا؟"],
    ["B", "Zehn Jahre, vor allem lange Strecken bis nach Jordanien und in den Libanon.", "عشر سنوات، خاصة مسافات طويلة حتى الأردن ولبنان."],
    ["A", "Bei uns fahren Sie zuerst regional, also im Nahverkehr. | Sie sind abends zu Hause.", "عندنا تقود أولاً محلياً، أي في النقل القريب. | تكون في البيت مساءً."],
    ["B", "Das gefällt mir, wegen meiner Familie. | Wie früh fängt die Tour an?", "هذا يعجبني، بسبب عائلتي. | كم مبكراً تبدأ الجولة؟"],
    ["A", "Meistens um fünf Uhr morgens. | Und die Lenk- und Ruhezeiten müssen Sie genau einhalten, das kontrollieren wir über den Fahrtenschreiber.", "غالباً الساعة الخامسة صباحاً. | وأوقات القيادة والراحة يجب أن تلتزم بها بدقة، ونحن نتحقق منها عبر جهاز تسجيل الرحلات."],
    ["B", "Selbstverständlich. | Sicherheit geht vor.", "طبعاً. | السلامة أولاً."],
    ["A", "Dann melden Sie sich bitte, sobald Sie die Prüfung bestanden haben.", "إذن تواصل معنا من فضلك حالما تنجح في الامتحان."]
  ],
  phrases: [
    ["Welchen Führerschein haben Sie?", "ما الرخصة التي عندك؟"],
    ["Die Prüfung ist im nächsten Monat", "الامتحان الشهر القادم"],
    ["Wer bezahlt das?", "من يدفع ذلك؟"],
    ["Das wird … gefördert", "ذلك مدعوم …"],
    ["vor allem lange Strecken", "خاصة مسافات طويلة"],
    ["Das gefällt mir", "هذا يعجبني"],
    ["Sicherheit geht vor", "السلامة أولاً"],
    ["sobald Sie die Prüfung bestanden haben", "حالما تنجح في الامتحان"]
  ],
  vocab: [
    ["der Berufskraftfahrer, -", "السائق المحترف"],
    ["der Lkw, -s", "الشاحنة"],
    ["der Bildungsgutschein", "قسيمة التعليم"],
    ["der Nahverkehr", "النقل القريب / المحلي"],
    ["die Tour, -en", "الجولة / الرحلة"],
    ["die Lenk- und Ruhezeiten", "أوقات القيادة والراحة"],
    ["der Fahrtenschreiber", "جهاز تسجيل الرحلات"]
  ],
  tip: "«Sicherheit geht vor» عبارة يحبها كل صاحب عمل في النقل. قسيمة التعليم (Bildungsgutschein) يمكن أن تسأل عنها في وكالة العمل أو الجوب سنتر — الشروط تختلف حسب الحالة.",
  quiz: [
    { q: "Welchen Führerschein hat Herr Firas schon?", qa: "أي رخصة عنده؟", o: ["CE", "B", "A"], a: 1, e: "«Klasse B»." },
    { q: "Wie lange ist er in Syrien gefahren?", qa: "كم سنة قاد في سوريا؟", o: ["Fünf", "Zehn", "Zwanzig"], a: 1, e: "«Zehn Jahre»." },
    { q: "Wann fängt die Tour meistens an?", qa: "متى تبدأ الجولة؟", o: ["8 Uhr", "5 Uhr", "12 Uhr"], a: 1, e: "«um fünf Uhr morgens»." },
    { q: "Was kontrolliert der Fahrtenschreiber?", qa: "ماذا يراقب الجهاز؟", o: ["Die Geschwindigkeit der Kollegen", "Lenk- und Ruhezeiten", "Das Wetter"], a: 1, e: "هذا ما قاله المدير." },
    { q: "Ergänzen Sie: „Sicherheit geht …“", qa: "أكمل", t: 1, a: ["vor"], s: "vor", e: "السلامة أولاً." }
  ]
},
{
  id: "int09", col: "int", level: 3, topic: "bewerbung",
  title: "Junior-IT-Support", title_ar: "دعم تقني مبتدئ",
  setting_ar: "السيد عمرو أنهى دورة تقنية معلومات بعد شهادة جامعية في الهندسة. مقابلة فيديو مع قائد الفريق.",
  speakers: { A: { name: "Herr Lindner", role: "قائد الفريق", g: "m" }, B: { name: "Herr Amr", role: "متقدم", g: "m" } },
  lines: [
    ["A", "Herr Amr, warum möchten Sie im IT-Support arbeiten?", "سيد عمرو، لماذا تريد العمل في الدعم التقني؟"],
    ["B", "Ich löse gern Probleme und erkläre Technik so, dass auch Menschen ohne Vorkenntnisse sie verstehen.", "أحب حل المشكلات وأشرح التقنية بحيث يفهمها حتى من ليس لديه معرفة مسبقة."],
    ["A", "Stellen Sie sich vor, eine Kollegin ruft an und sagt: „Mein Drucker geht nicht.“ | Wie gehen Sie vor?", "تخيّل أن زميلة تتصل وتقول: «طابعتي لا تعمل». | كيف تتصرف؟"],
    ["B", "Zuerst frage ich ruhig nach: Was genau passiert, gibt es eine Fehlermeldung? | Dann prüfe ich die einfachen Dinge: Strom, Papier, Verbindung. | Wenn das nicht hilft, schaue ich mir das per Fernwartung an.", "أولاً أسأل بهدوء: ماذا يحدث بالضبط، هل توجد رسالة خطأ؟ | ثم أتحقق من الأشياء البسيطة: الكهرباء، الورق، الاتصال. | وإذا لم يساعد ذلك، أنظر إليه عبر الصيانة عن بعد."],
    ["A", "Gut strukturiert. | Was machen Sie, wenn Sie die Lösung nicht kennen?", "منظَّم جيداً. | ماذا تفعل إذا لم تعرف الحل؟"],
    ["B", "Dann sage ich das ehrlich, dokumentiere das Problem im Ticketsystem und gebe es an den Second-Level-Support weiter.", "عندها أقول ذلك بصدق، وأوثّق المشكلة في نظام التذاكر وأحوّلها إلى مستوى الدعم الثاني."],
    ["A", "Wie sind Ihre Deutschkenntnisse am Telefon? | Unsere Nutzer sprechen nicht immer langsam.", "كيف ألمانيتك على الهاتف؟ | مستخدمونا لا يتكلمون دائماً ببطء."],
    ["B", "Ich habe C1 und telefoniere jeden Tag. | Wenn ich etwas nicht verstehe, fasse ich zusammen: „Habe ich richtig verstanden, dass …?“", "عندي C1 وأتكلم بالهاتف كل يوم. | وإذا لم أفهم شيئاً، ألخّص: «هل فهمت صحيحاً أن …؟»"],
    ["A", "Das ist eine gute Strategie. | Was sind Ihre Gehaltsvorstellungen?", "هذه استراتيجية جيدة. | ما توقعاتك للراتب؟"],
    ["B", "Ich habe mich über übliche Einstiegsgehälter in der Region informiert. | Ich stelle mir ein Bruttojahresgehalt in diesem Rahmen vor, bin aber offen für Gespräche.", "اطلعت على رواتب البداية المعتادة في المنطقة. | أتصور راتباً سنوياً إجمالياً في هذا الإطار، لكنني منفتح على النقاش."],
    ["A", "Danke, wir melden uns nächste Woche bei Ihnen.", "شكراً، سنتواصل معك الأسبوع القادم."]
  ],
  phrases: [
    ["ohne Vorkenntnisse", "بدون معرفة مسبقة"],
    ["Stellen Sie sich vor, …", "تخيّل أن …"],
    ["Wie gehen Sie vor?", "كيف تتصرف؟"],
    ["Gibt es eine Fehlermeldung?", "هل توجد رسالة خطأ؟"],
    ["Ich gebe es weiter an …", "أحوّله إلى …"],
    ["Habe ich richtig verstanden, dass …?", "هل فهمت صحيحاً أن …؟"],
    ["Was sind Ihre Gehaltsvorstellungen?", "ما توقعاتك للراتب؟"],
    ["Ich bin offen für Gespräche", "أنا منفتح على النقاش"]
  ],
  vocab: [
    ["der IT-Support", "الدعم التقني"],
    ["die Fehlermeldung, -en", "رسالة الخطأ"],
    ["die Fernwartung", "الصيانة عن بعد"],
    ["das Ticketsystem", "نظام التذاكر"],
    ["dokumentieren", "يوثّق"],
    ["das Einstiegsgehalt", "راتب البداية"],
    ["brutto", "إجمالي (قبل الضرائب)"]
  ],
  tip: "عند سؤال الراتب: اطّلع قبل المقابلة على الرواتب المعتادة لوظيفتك ومنطقتك، وأعطِ نطاقاً لا رقماً واحداً، وقل «brutto pro Jahr». الجملة الذهبية لفهم أفضل: «Habe ich richtig verstanden, dass …?»",
  quiz: [
    { q: "Was prüft Herr Amr zuerst beim Drucker?", qa: "بماذا يبدأ؟", o: ["Er kauft einen neuen", "Einfache Dinge: Strom, Papier, Verbindung", "Er ruft den Chef"], a: 1, e: "هذا ما قاله." },
    { q: "Was macht er, wenn er die Lösung nicht kennt?", qa: "ماذا يفعل إذا لم يعرف الحل؟", o: ["Er rät", "Er dokumentiert und gibt weiter", "Er legt auf"], a: 1, e: "هذا ما قاله." },
    { q: "Welches Sprachniveau hat er?", qa: "أي مستوى لغة؟", o: ["B1", "B2", "C1"], a: 2, e: "«Ich habe C1»." },
    { q: "Wie spricht er über das Gehalt?", qa: "كيف يتكلم عن الراتب؟", o: ["Er nennt keine Idee", "Er hat sich informiert und ist offen", "Er verlangt das Doppelte"], a: 1, e: "هذا ما قاله." },
    { q: "Ergänzen Sie: „Habe ich richtig …, dass …?“", qa: "أكمل", t: 1, a: ["verstanden"], s: "verstanden", e: "هل فهمت صحيحاً أن …؟" }
  ]
},
{
  id: "int10", col: "int", level: 2, topic: "bewerbung",
  title: "Das erste Telefoninterview", title_ar: "أول مقابلة هاتفية",
  setting_ar: "يرن هاتف السيدة رغد. إنها شركة تقدمت إليها لوظيفة موظفة استقبال في فندق.",
  speakers: { A: { name: "Frau Becker", role: "موظفة توظيف في الفندق", g: "f" }, B: { name: "Frau Raghad", role: "متقدمة", g: "f" } },
  lines: [
    ["A", "Guten Tag, hier ist Becker vom Hotel am Rhein. | Spreche ich mit Frau Raghad?", "نهارك سعيد، هنا بيكر من فندق «Am Rhein». | هل أتكلم مع السيدة رغد؟"],
    ["B", "Ja, am Apparat. | Guten Tag, Frau Becker!", "نعم، أنا على الخط. | نهارك سعيد يا سيدة بيكر!"],
    ["A", "Sie haben sich bei uns als Rezeptionistin beworben. | Passt es Ihnen gerade für ein kurzes Gespräch, etwa zehn Minuten?", "تقدمتِ عندنا كموظفة استقبال. | هل يناسبك الآن حديث قصير، نحو عشر دقائق؟"],
    ["B", "Ja, sehr gern. | Einen Moment, ich gehe nur kurz in einen ruhigen Raum.", "نعم، بكل سرور. | لحظة، سأذهب فقط إلى غرفة هادئة."],
    ["A", "Kein Problem. | Welche Sprachen sprechen Sie?", "لا مشكلة. | ما اللغات التي تتكلمينها؟"],
    ["B", "Arabisch als Muttersprache, Deutsch auf B2-Niveau und gutes Englisch.", "العربية كلغة أم، والألمانية بمستوى B2، وإنجليزية جيدة."],
    ["A", "Prima, wir haben viele internationale Gäste. | Können Sie auch Frühdienst ab 6 Uhr machen?", "ممتاز، عندنا ضيوف دوليون كثيرون. | هل تستطيعين أيضاً العمل في الوردية الصباحية من الساعة 6؟"],
    ["B", "Ja, das ist möglich. | Entschuldigung, die Verbindung war kurz schlecht. | Könnten Sie die letzte Frage bitte wiederholen?", "نعم، هذا ممكن. | عذراً، الاتصال كان سيئاً للحظة. | هل يمكنك تكرار السؤال الأخير من فضلك؟"],
    ["A", "Natürlich: Sind Sie auch am Wochenende verfügbar?", "طبعاً: هل أنت متاحة أيضاً في عطلة نهاية الأسبوع؟"],
    ["B", "Ja, jedes zweite Wochenende wäre gut.", "نعم، كل عطلة أسبوع ثانية ستكون جيدة."],
    ["A", "Gut. | Ich würde Sie gern zu einem persönlichen Gespräch einladen. | Passt Ihnen Donnerstag um 14 Uhr?", "جيد. | أود أن أدعوك إلى مقابلة شخصية. | هل يناسبك الخميس الساعة 14؟"],
    ["B", "Ja, Donnerstag um 14 Uhr passt. | Ich notiere es mir. | Vielen Dank, bis Donnerstag!", "نعم، الخميس الساعة 14 مناسب. | سأسجله. | شكراً جزيلاً، إلى الخميس!"]
  ],
  phrases: [
    ["Spreche ich mit …?", "هل أتكلم مع …؟"],
    ["Ja, am Apparat", "نعم، أنا على الخط"],
    ["Passt es Ihnen gerade?", "هل يناسبك الآن؟"],
    ["Einen Moment, ich gehe in einen ruhigen Raum", "لحظة، أذهب إلى غرفة هادئة"],
    ["Die Verbindung war schlecht", "الاتصال كان سيئاً"],
    ["Könnten Sie die Frage wiederholen?", "هل يمكنك تكرار السؤال؟"],
    ["Sind Sie am Wochenende verfügbar?", "هل أنت متاح في عطلة الأسبوع؟"],
    ["Ich notiere es mir", "سأسجله"]
  ],
  vocab: [
    ["das Telefoninterview", "المقابلة الهاتفية"],
    ["die Rezeptionistin", "موظفة الاستقبال"],
    ["die Muttersprache", "اللغة الأم"],
    ["das Niveau", "المستوى"],
    ["der Frühdienst", "الوردية الصباحية"],
    ["verfügbar", "متاح"],
    ["das persönliche Gespräch", "المقابلة الشخصية"]
  ],
  tip: "إذا اتصلت شركة في وقت غير مناسب قل: «Darf ich Sie in 10 Minuten zurückrufen?» وإذا لم تسمع جيداً، اطلب التكرار بأدب — هذا طبيعي جداً على الهاتف.",
  quiz: [
    { q: "Von welchem Hotel ruft Frau Becker an?", qa: "من أي فندق؟", o: ["Hotel Wesel", "Hotel am Rhein", "Hotel Krone"], a: 1, e: "«vom Hotel am Rhein»." },
    { q: "Was macht Frau Raghad zuerst?", qa: "ماذا تفعل أولاً؟", o: ["Sie legt auf", "Sie geht in einen ruhigen Raum", "Sie ruft zurück"], a: 1, e: "هذا ما قالته." },
    { q: "Warum bittet sie um Wiederholung?", qa: "لماذا تطلب التكرار؟", o: ["Sie war müde", "Die Verbindung war schlecht", "Sie hat kein Deutsch verstanden"], a: 1, e: "«die Verbindung war kurz schlecht»." },
    { q: "Wann ist das persönliche Gespräch?", qa: "متى المقابلة الشخصية؟", o: ["Mittwoch 10 Uhr", "Donnerstag 14 Uhr", "Freitag 14 Uhr"], a: 1, e: "«Donnerstag um 14 Uhr»." },
    { q: "Was sagt man am Telefon für „نعم، أنا“? (Ja, am …)", qa: "أكمل", t: 1, a: ["apparat", "am apparat"], s: "Ja, am Apparat.", e: "der Apparat = الجهاز." }
  ]
},
{
  id: "int11", col: "int", level: 3, topic: "bewerbung",
  title: "Die Lücke im Lebenslauf", title_ar: "الفجوة في السيرة الذاتية",
  setting_ar: "في سيرة السيد خالد الذاتية فجوة مدتها أربع سنوات (الهروب واللجوء وتعلّم اللغة). مدير قسم في شركة إنتاج يسأل عنها.",
  speakers: { A: { name: "Herr Fuchs", role: "مدير قسم", g: "m" }, B: { name: "Herr Khaled", role: "متقدم", g: "m" } },
  lines: [
    ["A", "Herr Khaled, in Ihrem Lebenslauf sehe ich zwischen 2019 und 2023 keine Arbeitsstelle. | Was haben Sie in dieser Zeit gemacht?", "سيد خالد، في سيرتك الذاتية لا أرى عملاً بين 2019 و2023. | ماذا فعلت في هذه الفترة؟"],
    ["B", "Das ist eine berechtigte Frage. | 2019 musste ich mein Land verlassen. | Danach war ich ein Jahr unterwegs und kam 2020 nach Deutschland.", "هذا سؤال مشروع. | في 2019 اضطررت لمغادرة بلدي. | بعدها كنت سنة في الطريق ووصلت إلى ألمانيا في 2020."],
    ["A", "Verstehe. | Und nach Ihrer Ankunft?", "فهمت. | وبعد وصولك؟"],
    ["B", "Ich habe mich auf die Sprache konzentriert. | Ich habe den Integrationskurs und danach einen Berufssprachkurs B2 abgeschlossen. | Nebenbei habe ich ehrenamtlich in einer Fahrradwerkstatt geholfen.", "ركزت على اللغة. | أنهيت دورة الاندماج ثم دورة اللغة المهنية B2. | وإلى جانب ذلك ساعدت تطوعياً في ورشة دراجات."],
    ["A", "Was haben Sie in der Fahrradwerkstatt gelernt?", "ماذا تعلمت في ورشة الدراجات؟"],
    ["B", "Viel Fachwortschatz und Teamarbeit. | Ich habe Räder repariert und neue Leute angelernt. | Das hat mir gezeigt, dass ich gern handwerklich arbeite.", "مفردات مهنية كثيرة والعمل الجماعي. | أصلحت دراجات ودرّبت أشخاصاً جدداً. | وهذا أظهر لي أنني أحب العمل اليدوي."],
    ["A", "Das ist eine gute Erklärung. | Am besten schreiben Sie das auch so in Ihren Lebenslauf, dann sieht man keine Lücke mehr.", "هذا شرح جيد. | الأفضل أن تكتب ذلك هكذا في سيرتك الذاتية، فلا تُرى فجوة بعد ذلك."],
    ["B", "Danke für den Tipp. | Das mache ich.", "شكراً على النصيحة. | سأفعل ذلك."],
    ["A", "Ihre Situation war nicht leicht. | Wie gehen Sie heute mit schwierigen Situationen um?", "وضعك لم يكن سهلاً. | كيف تتعامل اليوم مع المواقف الصعبة؟"],
    ["B", "Ich habe gelernt, geduldig zu bleiben und Schritt für Schritt Lösungen zu suchen. | Das hilft mir auch bei der Arbeit.", "تعلمت أن أبقى صبوراً وأن أبحث عن الحلول خطوة خطوة. | وهذا يساعدني أيضاً في العمل."]
  ],
  phrases: [
    ["Das ist eine berechtigte Frage", "هذا سؤال مشروع"],
    ["Ich musste mein Land verlassen", "اضطررت لمغادرة بلدي"],
    ["Ich habe mich auf … konzentriert", "ركزت على …"],
    ["nebenbei", "إلى جانب ذلك"],
    ["Das hat mir gezeigt, dass …", "هذا أظهر لي أن …"],
    ["Danke für den Tipp", "شكراً على النصيحة"],
    ["Wie gehen Sie mit … um?", "كيف تتعامل مع …؟"],
    ["Schritt für Schritt", "خطوة خطوة"]
  ],
  vocab: [
    ["der Lebenslauf", "السيرة الذاتية"],
    ["die Lücke, -n", "الفجوة"],
    ["die Ankunft", "الوصول"],
    ["ehrenamtlich", "تطوعياً"],
    ["die Fahrradwerkstatt", "ورشة الدراجات"],
    ["anlernen", "يدرّب (شخصاً جديداً)"],
    ["handwerklich", "يدوي / حِرَفي"],
    ["geduldig", "صبور"]
  ],
  tip: "لا تخفِ الفجوات. اذكرها بهدوء وباختصار، ثم تحدث عن ما تعلمته: اللغة، الدورات، العمل التطوعي. لا يجب أن تحكي تفاصيل خاصة عن الهروب إذا لم ترد.",
  quiz: [
    { q: "Wann kam Herr Khaled nach Deutschland?", qa: "متى وصل؟", o: ["2019", "2020", "2023"], a: 1, e: "«kam 2020 nach Deutschland»." },
    { q: "Welchen Kurs hat er nach dem Integrationskurs gemacht?", qa: "أي دورة بعد دورة الاندماج؟", o: ["Einen Computerkurs", "Einen Berufssprachkurs B2", "Einen Führerscheinkurs"], a: 1, e: "هذا ما قاله." },
    { q: "Wo hat er ehrenamtlich geholfen?", qa: "أين تطوع؟", o: ["In einer Küche", "In einer Fahrradwerkstatt", "In einem Kindergarten"], a: 1, e: "«in einer Fahrradwerkstatt»." },
    { q: "Was empfiehlt Herr Fuchs?", qa: "ماذا ينصح؟", o: ["Die Lücke löschen", "Das so in den Lebenslauf schreiben", "Nichts sagen"], a: 1, e: "هذا ما نصحه." },
    { q: "Ergänzen Sie: „Schritt für …“", qa: "أكمل", t: 1, a: ["schritt"], s: "Schritt", e: "خطوة خطوة." }
  ]
},
{
  id: "int12", col: "int", level: 3, topic: "bewerbung",
  title: "Eine unzulässige Frage", title_ar: "سؤال غير مسموح به",
  setting_ar: "السيدة سلمى في مقابلة لوظيفة صيدلانية مساعدة (PTA). صاحب الصيدلية يسأل فجأة عن تخطيطها العائلي. تجيب بأدب وثقة.",
  speakers: { A: { name: "Herr Brenner", role: "صاحب الصيدلية", g: "m" }, B: { name: "Frau Salma", role: "متقدمة", g: "f" } },
  lines: [
    ["A", "Ihre Qualifikationen gefallen mir sehr. | Sagen Sie mal, Sie sind ja verheiratet. | Planen Sie in nächster Zeit Kinder?", "مؤهلاتك تعجبني كثيراً. | قولي لي، أنت متزوجة. | هل تخططين لإنجاب أطفال قريباً؟"],
    ["B", "Ich verstehe, dass Sie für Ihr Team planen möchten. | Aber diese Frage ist im Vorstellungsgespräch eigentlich nicht zulässig.", "أفهم أنك تريد التخطيط لفريقك. | لكن هذا السؤال في الحقيقة غير مسموح به في مقابلة العمل."],
    ["A", "Oh, entschuldigen Sie. | Das war nicht böse gemeint.", "أوه، عذراً. | لم أقصد سوءاً."],
    ["B", "Das glaube ich Ihnen. | Ich kann Ihnen aber sagen: | Ich möchte mich langfristig in dieser Apotheke engagieren.", "أصدّقك. | لكن أستطيع أن أقول لك: | أريد أن ألتزم على المدى الطويل في هذه الصيدلية."],
    ["A", "Das freut mich. | Dann zurück zu den fachlichen Fragen. | Wie würden Sie einen Kunden beraten, der ein Mittel gegen Erkältung möchte?", "هذا يسعدني. | إذن نعود إلى الأسئلة المهنية. | كيف ستنصحين زبوناً يريد دواء للزكام؟"],
    ["B", "Ich frage zuerst nach den Symptomen, nach anderen Medikamenten und ob er Vorerkrankungen hat, zum Beispiel hohen Blutdruck. | Bei Unsicherheit ziehe ich den Apotheker hinzu.", "أسأل أولاً عن الأعراض، وعن أدوية أخرى، وإن كان لديه أمراض سابقة، مثلاً ضغط دم مرتفع. | وعند عدم التأكد أستعين بالصيدلي."],
    ["A", "Genau so machen wir das. | Und sprechen Sie mit Kunden auch Arabisch?", "هكذا بالضبط نفعل. | وهل تتكلمين مع الزبائن بالعربية أيضاً؟"],
    ["B", "Ja, wenn es hilft. | Viele ältere Kunden verstehen die Einnahmehinweise dann besser.", "نعم، إذا كان ذلك يساعد. | كثير من الزبائن المسنين يفهمون عندها تعليمات الاستخدام بشكل أفضل."],
    ["A", "Das ist ein echter Vorteil für uns. | Ich melde mich bis Mittwoch.", "هذه ميزة حقيقية لنا. | سأتواصل معك حتى الأربعاء."],
    ["B", "Vielen Dank für das offene Gespräch.", "شكراً جزيلاً على الحديث الصريح."]
  ],
  phrases: [
    ["Ihre Qualifikationen gefallen mir", "مؤهلاتك تعجبني"],
    ["Ich verstehe, dass Sie … möchten", "أفهم أنك تريد …"],
    ["Diese Frage ist nicht zulässig", "هذا السؤال غير مسموح به"],
    ["Das war nicht böse gemeint", "لم أقصد سوءاً"],
    ["Das glaube ich Ihnen", "أصدّقك"],
    ["mich langfristig engagieren", "الالتزام على المدى الطويل"],
    ["Bei Unsicherheit", "عند عدم التأكد"],
    ["Vielen Dank für das offene Gespräch", "شكراً على الحديث الصريح"]
  ],
  vocab: [
    ["unzulässig / nicht zulässig", "غير مسموح به"],
    ["die PTA (pharmazeutisch-technische Assistentin)", "مساعدة صيدلانية فنية"],
    ["langfristig", "على المدى الطويل"],
    ["die Vorerkrankung, -en", "مرض سابق"],
    ["hinzuziehen", "يستعين بـ"],
    ["der Einnahmehinweis, -e", "تعليمات تناول الدواء"],
    ["der Vorteil, -e", "الميزة"]
  ],
  tip: "أسئلة عن الحمل أو تخطيط الأطفال أو الدين غالباً غير مسموح بها في المقابلة. يمكنك أن ترفض بأدب: «Diese Frage ist eigentlich nicht zulässig», ثم تعيد الحديث إلى العمل. ابقَ هادئاً ومهذباً.",
  quiz: [
    { q: "Was fragt Herr Brenner?", qa: "ماذا يسأل؟", o: ["Nach ihrem Gehalt", "Ob sie Kinder plant", "Nach ihrem Auto"], a: 1, e: "«Planen Sie in nächster Zeit Kinder?»" },
    { q: "Wie reagiert Frau Salma?", qa: "كيف تتصرف؟", o: ["Sie wird laut", "Sie sagt höflich, dass die Frage nicht zulässig ist", "Sie geht"], a: 1, e: "هذا ما فعلته." },
    { q: "Was fragt sie zuerst bei einem erkälteten Kunden?", qa: "بماذا تسأل أولاً؟", o: ["Nach dem Namen", "Nach Symptomen und Medikamenten", "Nach dem Geld"], a: 1, e: "هذا ما قالته." },
    { q: "Was ist ein Vorteil für die Apotheke?", qa: "ما الميزة؟", o: ["Ihr Auto", "Sie spricht Arabisch", "Sie wohnt nah"], a: 1, e: "«Das ist ein echter Vorteil für uns»." },
    { q: "Ergänzen Sie: „Das war nicht böse …“", qa: "أكمل", t: 1, a: ["gemeint"], s: "gemeint", e: "لم أقصد سوءاً." }
  ]
},
{
  id: "int13", col: "int", level: 3, topic: "arbeit",
  title: "Gehaltsverhandlung nach der Zusage", title_ar: "التفاوض على الراتب بعد القبول",
  setting_ar: "تلقى السيد عماد عرض عمل كفني تدفئة. يتصل بصاحب العمل ليتحدث عن الراتب قبل التوقيع.",
  speakers: { A: { name: "Herr Imad", role: "فني", g: "m" }, B: { name: "Frau Hartmann", role: "مديرة الشركة", g: "f" } },
  lines: [
    ["A", "Frau Hartmann, vielen Dank für das Angebot. | Ich freue mich sehr darüber. | Bevor ich unterschreibe, möchte ich gern noch über das Gehalt sprechen.", "سيدة هارتمان، شكراً جزيلاً على العرض. | أنا سعيد جداً به. | قبل أن أوقّع، أود أن أتحدث عن الراتب."],
    ["B", "Natürlich, gern. | Was ist Ihre Frage?", "طبعاً، بكل سرور. | ما سؤالك؟"],
    ["A", "Im Vertrag steht der Lohn für einen Helfer. | Ich habe aber fünf Jahre Berufserfahrung und meine Ausbildung ist jetzt voll anerkannt.", "في العقد مكتوب أجر مساعد. | لكن عندي خمس سنوات خبرة مهنية وشهادتي الآن معترف بها بالكامل."],
    ["B", "Das stimmt, Ihre Anerkennung ist gestern gekommen, oder?", "هذا صحيح، اعترافك وصل أمس، أليس كذلك؟"],
    ["A", "Genau. | Deshalb würde ich mir eine Einstufung als Facharbeiter wünschen, so wie bei den anderen Gesellen.", "بالضبط. | لذلك أتمنى أن أُصنَّف كعامل مختص، مثل الحرفيين الآخرين."],
    ["B", "Das ist nachvollziehbar. | Ich kann Ihnen den Facharbeiterlohn anbieten, aber erst nach der Probezeit.", "هذا مفهوم. | أستطيع أن أعرض عليك أجر العامل المختص، لكن فقط بعد فترة التجربة."],
    ["A", "Könnten wir einen Kompromiss finden? | Zum Beispiel den Facharbeiterlohn ab dem ersten Tag, und dafür übernehme ich ab und zu Bereitschaftsdienst.", "هل يمكننا أن نجد حلاً وسطاً؟ | مثلاً أجر العامل المختص من اليوم الأول، ومقابل ذلك أقوم أحياناً بخدمة المناوبة."],
    ["B", "Hm, das ist ein interessanter Vorschlag. | Bereitschaft brauchen wir tatsächlich im Winter.", "همم، هذا اقتراح مثير للاهتمام. | المناوبة نحتاجها فعلاً في الشتاء."],
    ["A", "Und wird der Bereitschaftsdienst extra bezahlt?", "وهل تُدفع المناوبة بشكل إضافي؟"],
    ["B", "Ja, mit einer Pauschale pro Woche. | Gut, wir machen es so. | Ich schicke Ihnen morgen einen neuen Vertrag.", "نعم، بمبلغ مقطوع عن كل أسبوع. | حسناً، سنفعلها هكذا. | سأرسل لك غداً عقداً جديداً."],
    ["A", "Vielen Dank, das freut mich sehr!", "شكراً جزيلاً، هذا يسعدني جداً!"]
  ],
  phrases: [
    ["Vielen Dank für das Angebot", "شكراً على العرض"],
    ["Bevor ich unterschreibe", "قبل أن أوقّع"],
    ["Ich würde mir … wünschen", "أتمنى …"],
    ["Das ist nachvollziehbar", "هذا مفهوم"],
    ["erst nach der Probezeit", "فقط بعد فترة التجربة"],
    ["Könnten wir einen Kompromiss finden?", "هل نجد حلاً وسطاً؟"],
    ["ab und zu", "أحياناً"],
    ["Wir machen es so", "سنفعلها هكذا"]
  ],
  vocab: [
    ["die Gehaltsverhandlung", "التفاوض على الراتب"],
    ["der Lohn", "الأجر"],
    ["die Berufserfahrung", "الخبرة المهنية"],
    ["die Einstufung", "التصنيف"],
    ["der Facharbeiter, -", "العامل المختص"],
    ["die Probezeit", "فترة التجربة"],
    ["der Bereitschaftsdienst", "خدمة المناوبة"],
    ["die Pauschale", "المبلغ المقطوع"]
  ],
  tip: "التفاوض على الراتب طبيعي في ألمانيا. كن مهذباً، قدّم أسباباً (خبرة، اعتراف)، واعرض حلاً وسطاً. اقرأ العقد جيداً قبل التوقيع واسأل عن أي شيء غير واضح.",
  quiz: [
    { q: "Was steht zuerst im Vertrag?", qa: "ماذا مكتوب في العقد أولاً؟", o: ["Facharbeiterlohn", "Lohn für einen Helfer", "Kein Lohn"], a: 1, e: "«der Lohn für einen Helfer»." },
    { q: "Warum möchte Herr Imad mehr?", qa: "لماذا يريد أكثر؟", o: ["Er hat Kinder", "Erfahrung und volle Anerkennung", "Er wohnt weit weg"], a: 1, e: "هذا ما قاله." },
    { q: "Welchen Kompromiss schlägt er vor?", qa: "أي حل وسط؟", o: ["Weniger Urlaub", "Mehr Lohn und dafür Bereitschaftsdienst", "Homeoffice"], a: 1, e: "هذا ما اقترحه." },
    { q: "Wie wird Bereitschaft bezahlt?", qa: "كيف تُدفع المناوبة؟", o: ["Gar nicht", "Mit einer Pauschale pro Woche", "Pro Stunde doppelt"], a: 1, e: "«mit einer Pauschale pro Woche»." },
    { q: "Wann schickt Frau Hartmann den neuen Vertrag?", qa: "متى ترسل العقد؟", t: 1, a: ["morgen"], s: "morgen", e: "«Ich schicke Ihnen morgen einen neuen Vertrag»." }
  ]
},
{
  id: "int14", col: "int", level: 1, topic: "arbeit",
  title: "Probearbeiten im Gartenbau", title_ar: "العمل التجريبي في البستنة",
  setting_ar: "السيد حسن في يومه التجريبي في شركة حدائق. رئيس العمال يشرح له المهام.",
  speakers: { A: { name: "Herr Peters", role: "رئيس العمال", g: "m" }, B: { name: "Herr Hassan", role: "عامل تجريبي", g: "m" } },
  lines: [
    ["A", "Moin! | Du bist heute zum Probearbeiten hier, oder?", "صباح الخير (تحية الشمال)! | أنت هنا اليوم للعمل التجريبي، صحيح؟"],
    ["B", "Ja, guten Morgen! | Ich bin Hassan.", "نعم، صباح الخير! | أنا حسن."],
    ["A", "Ich bin Jan. | Hier sind Handschuhe und Gehörschutz. | Ohne die arbeiten wir nicht.", "أنا يان. | هذه قفازات وواقيات للأذنين. | بدونها لا نعمل."],
    ["B", "Alles klar. | Was machen wir heute?", "تمام. | ماذا نفعل اليوم؟"],
    ["A", "Zuerst schneiden wir die Hecke bei einem Kunden, dann mähen wir den Rasen. | Am Nachmittag pflanzen wir Bäume.", "أولاً نقص السياج النباتي عند زبون، ثم نجزّ العشب. | وبعد الظهر نزرع أشجاراً."],
    ["B", "Mit dem Rasenmäher kenne ich mich aus. | Die Heckenschere habe ich noch nie benutzt.", "أعرف التعامل مع جزازة العشب. | أما مقص السياج فلم أستخدمه من قبل."],
    ["A", "Kein Problem, ich zeige es dir. | Halt sie immer mit beiden Händen und nie über Schulterhöhe.", "لا مشكلة، سأريك. | أمسكه دائماً بكلتا يديك وأبداً فوق مستوى الكتف."],
    ["B", "Okay, mit beiden Händen, nicht zu hoch. | Und wo kommen die Äste hin?", "حسناً، بكلتا اليدين، ليس عالياً جداً. | وأين توضع الأغصان؟"],
    ["A", "Die kommen auf den Anhänger. | Pause machen wir um neun und um zwölf.", "توضع على المقطورة. | نأخذ استراحة الساعة التاسعة والساعة الثانية عشرة."],
    ["B", "Gut. | Sag mir bitte, wenn ich etwas falsch mache.", "جيد. | قل لي من فضلك إذا فعلت شيئاً خطأ."],
    ["A", "Mach ich. | Aber du siehst aus, als ob du anpacken kannst!", "سأفعل. | لكن يبدو أنك تستطيع أن تعمل بجد!"]
  ],
  phrases: [
    ["Ohne die arbeiten wir nicht", "بدونها لا نعمل"],
    ["Was machen wir heute?", "ماذا نفعل اليوم؟"],
    ["Damit kenne ich mich aus", "أعرف التعامل مع ذلك"],
    ["Ich habe … noch nie benutzt", "لم أستخدم … من قبل"],
    ["Ich zeige es dir", "سأريك"],
    ["Wo kommen die Äste hin?", "أين توضع الأغصان؟"],
    ["Sag mir, wenn ich etwas falsch mache", "قل لي إذا أخطأت"],
    ["Du kannst anpacken", "تستطيع أن تعمل بجد"]
  ],
  vocab: [
    ["der Gartenbau", "البستنة"],
    ["die Handschuhe (Pl.)", "القفازات"],
    ["der Gehörschutz", "واقي الأذنين"],
    ["die Hecke, -n", "السياج النباتي"],
    ["mähen", "يجزّ (العشب)"],
    ["der Rasenmäher", "جزازة العشب"],
    ["die Heckenschere", "مقص السياج"],
    ["der Anhänger, -", "المقطورة"]
  ],
  tip: "«Moin» تحية شمالية تُستخدم في كل وقت من اليوم. في اليوم التجريبي قل بصراحة ما لا تعرفه واطلب الملاحظات: «Sag mir bitte, wenn ich etwas falsch mache». هذا يُظهر الجدية.",
  quiz: [
    { q: "Was bekommt Hassan zuerst?", qa: "ماذا يحصل أولاً؟", o: ["Geld", "Handschuhe und Gehörschutz", "Einen Vertrag"], a: 1, e: "هذا ما أعطاه يان." },
    { q: "Was hat Hassan noch nie benutzt?", qa: "ماذا لم يستخدم من قبل؟", o: ["Den Rasenmäher", "Die Heckenschere", "Den Besen"], a: 1, e: "«Die Heckenschere habe ich noch nie benutzt»." },
    { q: "Wie hält man die Heckenschere?", qa: "كيف يُمسك المقص؟", o: ["Mit einer Hand", "Mit beiden Händen, nicht über Schulterhöhe", "Über dem Kopf"], a: 1, e: "هذا ما شرحه." },
    { q: "Wohin kommen die Äste?", qa: "أين توضع الأغصان؟", o: ["In die Tonne", "Auf den Anhänger", "Auf die Straße"], a: 1, e: "«auf den Anhänger»." },
    { q: "Was sagt man im Norden zur Begrüßung?", qa: "ما التحية في الشمال؟", t: 1, a: ["moin", "moin moin"], s: "Moin!", e: "تحية في كل وقت." }
  ]
},
{
  id: "int15", col: "int", level: 2, topic: "bewerbung",
  title: "Bewerbung um einen Ausbildungsplatz", title_ar: "التقدم لمقعد تدريب مهني",
  setting_ar: "مصطفى (19 سنة) يتقدم لتدريب مهني كميكانيكي سيارات. مقابلة مع مدير الورشة.",
  speakers: { A: { name: "Herr Kowalski", role: "مدير الورشة", g: "m" }, B: { name: "Mustafa", role: "متقدم", g: "m" } },
  lines: [
    ["A", "Hallo Mustafa. | Warum möchtest du Kfz-Mechatroniker werden?", "مرحباً مصطفى. | لماذا تريد أن تصبح ميكانيكي سيارات؟"],
    ["B", "Ich interessiere mich schon lange für Autos. | Mit meinem Onkel habe ich oft an seinem Auto geschraubt.", "أنا مهتم بالسيارات منذ زمن طويل. | مع عمي كثيراً ما أصلحت سيارته."],
    ["A", "Was machst du gerade?", "ماذا تفعل حالياً؟"],
    ["B", "Ich mache im Sommer meinen Hauptschulabschluss nach Klasse 10 am Berufskolleg.", "سأحصل في الصيف على شهادة المدرسة الأساسية بعد الصف العاشر في الكلية المهنية."],
    ["A", "Wie sind deine Noten in Mathe und Physik?", "كيف علاماتك في الرياضيات والفيزياء؟"],
    ["B", "In Mathe habe ich eine Zwei, in Physik eine Drei. | Deutsch ist noch schwer, aber ich verbessere mich jedes Halbjahr.", "في الرياضيات علامتي اثنان (جيد)، وفي الفيزياء ثلاثة (مقبول جيد). | الألمانية ما زالت صعبة، لكنني أتحسن كل فصل دراسي."],
    ["A", "Die Ausbildung dauert dreieinhalb Jahre. | Du bist im Betrieb und an bestimmten Tagen in der Berufsschule. | Weißt du, was das heißt?", "التدريب يستغرق ثلاث سنوات ونصفاً. | تكون في الشركة وفي أيام محددة في المدرسة المهنية. | هل تعرف ماذا يعني ذلك؟"],
    ["B", "Ja, das ist die duale Ausbildung. | Theorie in der Schule, Praxis in der Werkstatt.", "نعم، هذا هو التدريب المزدوج. | النظرية في المدرسة، والتطبيق في الورشة."],
    ["A", "Genau. | Hast du schon ein Praktikum gemacht?", "بالضبط. | هل قمت بتدريب عملي من قبل؟"],
    ["B", "Ja, zwei Wochen in einer Werkstatt in Voerde. | Dort habe ich Reifen gewechselt und beim Ölwechsel geholfen.", "نعم، أسبوعين في ورشة في فوردي. | هناك بدّلت إطارات وساعدت في تغيير الزيت."],
    ["A", "Super. | Komm doch eine Woche zum Praktikum zu uns, dann sehen wir weiter.", "رائع. | تعال أسبوعاً للتدريب العملي عندنا، ثم نرى."]
  ],
  phrases: [
    ["Ich interessiere mich für …", "أنا مهتم بـ …"],
    ["an einem Auto schrauben", "يصلح سيارة (بالعامية)"],
    ["Wie sind deine Noten?", "كيف علاماتك؟"],
    ["Ich verbessere mich", "أتحسن"],
    ["Die Ausbildung dauert …", "التدريب يستغرق …"],
    ["Weißt du, was das heißt?", "هل تعرف ماذا يعني ذلك؟"],
    ["Theorie in der Schule, Praxis in der Werkstatt", "النظرية في المدرسة والتطبيق في الورشة"],
    ["dann sehen wir weiter", "ثم نرى"]
  ],
  vocab: [
    ["der Ausbildungsplatz", "مقعد التدريب المهني"],
    ["der Kfz-Mechatroniker", "ميكانيكي السيارات"],
    ["der Hauptschulabschluss", "شهادة المدرسة الأساسية"],
    ["das Berufskolleg", "الكلية المهنية"],
    ["die Note, -n", "العلامة"],
    ["die duale Ausbildung", "التدريب المزدوج"],
    ["die Berufsschule", "المدرسة المهنية"],
    ["der Reifen, -", "الإطار"]
  ],
  tip: "العلامات في ألمانيا: 1 = ممتاز، 6 = راسب. التدريب المزدوج (Ausbildung) يمنحك راتب تدريب ومهنة معترفاً بها. التدريب العملي (Praktikum) قبله يزيد فرصك كثيراً.",
  quiz: [
    { q: "Wer hat Mustafa für Autos begeistert?", qa: "من شجعه على السيارات؟", o: ["Sein Vater", "Sein Onkel", "Sein Lehrer"], a: 1, e: "«mit meinem Onkel»." },
    { q: "Welche Note hat er in Mathe?", qa: "ما علامته في الرياضيات؟", o: ["Eins", "Zwei", "Vier"], a: 1, e: "«eine Zwei»." },
    { q: "Wie lange dauert die Ausbildung?", qa: "كم يستغرق التدريب؟", o: ["Zwei Jahre", "Dreieinhalb Jahre", "Fünf Jahre"], a: 1, e: "«dreieinhalb Jahre»." },
    { q: "Was ist die duale Ausbildung?", qa: "ما التدريب المزدوج؟", o: ["Nur Schule", "Theorie in der Schule und Praxis im Betrieb", "Zwei Berufe"], a: 1, e: "هذا ما شرحه مصطفى." },
    { q: "Wie lange war sein Praktikum in Voerde?", qa: "كم كان تدريبه؟", t: 1, a: ["zwei wochen", "2 wochen"], s: "Zwei Wochen.", e: "«zwei Wochen»." }
  ]
},
{
  id: "int16", col: "int", level: 2, topic: "bewerbung",
  title: "Vorstellungsgespräch per Video", title_ar: "مقابلة عمل عبر الفيديو",
  setting_ar: "السيدة ميار في مقابلة فيديو لوظيفة في خدمة العملاء. في البداية توجد مشكلة تقنية صغيرة.",
  speakers: { A: { name: "Frau Roth", role: "مسؤولة التوظيف", g: "f" }, B: { name: "Frau Mayar", role: "متقدمة", g: "f" } },
  lines: [
    ["A", "Guten Morgen, Frau Mayar. | Können Sie mich gut hören?", "صباح الخير يا سيدة ميار. | هل تسمعينني جيداً؟"],
    ["B", "Guten Morgen! | Ich höre Sie, aber ich sehe Sie leider nicht. | Ihre Kamera ist vielleicht noch aus.", "صباح الخير! | أسمعك، لكنني للأسف لا أراك. | ربما الكاميرا عندك ما زالت مطفأة."],
    ["A", "Oh, danke für den Hinweis. | Jetzt?", "أوه، شكراً على التنبيه. | والآن؟"],
    ["B", "Ja, jetzt sehe ich Sie.", "نعم، الآن أراك."],
    ["A", "Schön. | Sie haben sich für den Kundenservice beworben. | Haben Sie Erfahrung mit Beschwerden?", "جميل. | تقدمتِ لخدمة العملاء. | هل عندك خبرة مع الشكاوى؟"],
    ["B", "Ja, ich habe zwei Jahre in einem Callcenter gearbeitet. | Wichtig ist mir, dass der Kunde sich ernst genommen fühlt.", "نعم، عملت سنتين في مركز اتصالات. | المهم بالنسبة لي أن يشعر الزبون بأنه مأخوذ على محمل الجد."],
    ["A", "Können Sie ein Beispiel geben?", "هل يمكنك أن تعطي مثالاً؟"],
    ["B", "Ein Kunde war wütend, weil sein Paket nicht ankam. | Ich habe ihm zugehört, mich entschuldigt und sofort eine Lösung angeboten: einen neuen Versand mit Expresslieferung.", "زبون كان غاضباً لأن طرده لم يصل. | استمعت إليه، واعتذرت، وعرضت فوراً حلاً: إرسال جديد بالتوصيل السريع."],
    ["A", "Sehr gut. | Die Stelle ist zu 50 Prozent im Homeoffice. | Haben Sie zu Hause einen ruhigen Arbeitsplatz?", "ممتاز. | الوظيفة 50 بالمئة من المنزل. | هل عندك في البيت مكان عمل هادئ؟"],
    ["B", "Ja, ich habe ein kleines Arbeitszimmer mit schnellem Internet.", "نعم، عندي غرفة عمل صغيرة مع إنترنت سريع."],
    ["A", "Perfekt. | Wir melden uns innerhalb von einer Woche per E-Mail.", "ممتاز. | سنتواصل معك خلال أسبوع بالبريد الإلكتروني."]
  ],
  phrases: [
    ["Können Sie mich gut hören?", "هل تسمعني جيداً؟"],
    ["Ihre Kamera ist noch aus", "الكاميرا عندك مطفأة"],
    ["Danke für den Hinweis", "شكراً على التنبيه"],
    ["dass der Kunde sich ernst genommen fühlt", "أن يشعر الزبون بأنه مأخوذ على محمل الجد"],
    ["Können Sie ein Beispiel geben?", "هل تعطي مثالاً؟"],
    ["Ich habe ihm zugehört", "استمعت إليه"],
    ["eine Lösung anbieten", "عرض حل"],
    ["innerhalb von einer Woche", "خلال أسبوع"]
  ],
  vocab: [
    ["das Video-Interview", "المقابلة عبر الفيديو"],
    ["die Kamera", "الكاميرا"],
    ["der Kundenservice", "خدمة العملاء"],
    ["die Beschwerde, -n", "الشكوى"],
    ["wütend", "غاضب"],
    ["der Versand", "الإرسال / الشحن"],
    ["das Arbeitszimmer", "غرفة العمل"]
  ],
  tip: "قبل مقابلة الفيديو: جرّب الكاميرا والصوت، واجلس في مكان هادئ ومضيء. إذا كانت هناك مشكلة تقنية قلها بهدوء: «Ich höre Sie, aber ich sehe Sie nicht». واستخدم في الأمثلة البنية: الموقف — ما فعلته — النتيجة.",
  quiz: [
    { q: "Was ist das technische Problem?", qa: "ما المشكلة التقنية؟", o: ["Kein Ton", "Die Kamera von Frau Roth ist aus", "Kein Internet"], a: 1, e: "هذا ما قالته ميار." },
    { q: "Wo hat Frau Mayar gearbeitet?", qa: "أين عملت؟", o: ["In einem Hotel", "In einem Callcenter", "In einer Bank"], a: 1, e: "«in einem Callcenter»." },
    { q: "Warum war der Kunde wütend?", qa: "لماذا كان الزبون غاضباً؟", o: ["Die Rechnung war falsch", "Sein Paket kam nicht an", "Er wartete lange"], a: 1, e: "هذا ما حكته." },
    { q: "Wie viel Prozent ist Homeoffice?", qa: "كم نسبة العمل من المنزل؟", o: ["20", "50", "100"], a: 1, e: "«zu 50 Prozent»." },
    { q: "Wie meldet sich die Firma? (per …)", qa: "كيف تتواصل الشركة؟", t: 1, a: ["e-mail", "per e-mail", "email"], s: "Per E-Mail.", e: "البريد الإلكتروني." }
  ]
},
{
  id: "int17", col: "int", level: 1, topic: "arbeit",
  title: "Bei der Zeitarbeitsfirma", title_ar: "في شركة العمل المؤقت",
  setting_ar: "السيد علاء يسجل في شركة توظيف مؤقت (Zeitarbeit). الموظفة تشرح كيف يعمل ذلك.",
  speakers: { A: { name: "Frau Hensel", role: "موظفة في شركة العمل المؤقت", g: "f" }, B: { name: "Herr Alaa", role: "باحث عن عمل", g: "m" } },
  lines: [
    ["A", "Hallo Herr Alaa. | Waren Sie schon mal bei einer Zeitarbeitsfirma?", "مرحباً سيد علاء. | هل كنت في شركة عمل مؤقت من قبل؟"],
    ["B", "Nein, noch nie. | Wie funktioniert das genau?", "لا، أبداً. | كيف يعمل ذلك بالضبط؟"],
    ["A", "Sie haben einen Arbeitsvertrag mit uns. | Wir schicken Sie dann zu verschiedenen Firmen, zum Beispiel in die Produktion oder ins Lager.", "عندك عقد عمل معنا. | ثم نرسلك إلى شركات مختلفة، مثلاً في الإنتاج أو المستودع."],
    ["B", "Und wer bezahlt mich?", "ومن يدفع لي؟"],
    ["A", "Wir bezahlen Sie, jeden Monat. | Auch wenn Sie mal ein paar Tage keinen Einsatz haben.", "نحن ندفع لك، كل شهر. | حتى إذا لم يكن عندك مهمة لبضعة أيام."],
    ["B", "Ah, gut zu wissen. | Wie lange dauert ein Einsatz?", "آه، جيد أن أعرف. | كم تستغرق المهمة؟"],
    ["A", "Das ist unterschiedlich, manchmal eine Woche, manchmal ein Jahr. | Manchmal übernimmt die Firma die Mitarbeiter auch fest.", "هذا يختلف، أحياناً أسبوع، وأحياناً سنة. | وأحياناً توظّف الشركة العمال بشكل دائم."],
    ["B", "Das wäre mein Ziel. | Was brauchen Sie von mir?", "هذا سيكون هدفي. | ماذا تحتاجون مني؟"],
    ["A", "Ihren Lebenslauf, den Aufenthaltstitel, Ihre Steuer-ID und Ihre Sozialversicherungsnummer. | Haben Sie Sicherheitsschuhe?", "سيرتك الذاتية، ووثيقة الإقامة، ورقمك الضريبي، ورقم التأمين الاجتماعي. | هل عندك أحذية سلامة؟"],
    ["B", "Nein, leider nicht.", "لا، للأسف."],
    ["A", "Die bekommen Sie von uns. | Lesen Sie den Vertrag in Ruhe zu Hause und bringen Sie ihn morgen unterschrieben mit.", "ستحصل عليها منا. | اقرأ العقد بهدوء في البيت وأحضره غداً موقّعاً."]
  ],
  phrases: [
    ["Wie funktioniert das genau?", "كيف يعمل ذلك بالضبط؟"],
    ["Wir schicken Sie zu verschiedenen Firmen", "نرسلك إلى شركات مختلفة"],
    ["Wer bezahlt mich?", "من يدفع لي؟"],
    ["gut zu wissen", "جيد أن أعرف"],
    ["Das ist unterschiedlich", "هذا يختلف"],
    ["Die Firma übernimmt Sie fest", "الشركة توظفك بشكل دائم"],
    ["Was brauchen Sie von mir?", "ماذا تحتاجون مني؟"],
    ["in Ruhe zu Hause lesen", "القراءة بهدوء في البيت"]
  ],
  vocab: [
    ["die Zeitarbeitsfirma", "شركة العمل المؤقت"],
    ["der Einsatz, Einsätze", "المهمة / فترة العمل"],
    ["die Produktion", "الإنتاج"],
    ["übernehmen", "يوظّف بشكل دائم / يتولى"],
    ["fest", "دائم / ثابت"],
    ["die Sicherheitsschuhe (Pl.)", "أحذية السلامة"]
  ],
  tip: "في العمل المؤقت صاحب عملك هو شركة العمل المؤقت، لا الشركة التي تعمل فيها. اقرأ العقد دائماً قبل التوقيع، ولا توقّع شيئاً لا تفهمه.",
  quiz: [
    { q: "Mit wem hat man den Vertrag?", qa: "مع من العقد؟", o: ["Mit der Produktionsfirma", "Mit der Zeitarbeitsfirma", "Mit dem Jobcenter"], a: 1, e: "«einen Arbeitsvertrag mit uns»." },
    { q: "Wer bezahlt Herrn Alaa?", qa: "من يدفع له؟", o: ["Das Lager", "Die Zeitarbeitsfirma", "Niemand ohne Einsatz"], a: 1, e: "«Wir bezahlen Sie»." },
    { q: "Was ist sein Ziel?", qa: "ما هدفه؟", o: ["Nur kurz arbeiten", "Fest übernommen werden", "Selbstständig sein"], a: 1, e: "«Das wäre mein Ziel»." },
    { q: "Was soll er mit dem Vertrag machen?", qa: "ماذا يفعل بالعقد؟", o: ["Sofort unterschreiben", "Zu Hause lesen und morgen mitbringen", "Wegwerfen"], a: 1, e: "هذا ما قالته." },
    { q: "Was bekommt er von der Firma für die Füße?", qa: "ماذا يحصل لقدميه؟", t: 1, a: ["sicherheitsschuhe", "die sicherheitsschuhe"], s: "Sicherheitsschuhe", e: "أحذية السلامة." }
  ]
},
{
  id: "int18", col: "int", level: 2, topic: "arbeit",
  title: "Den Arbeitsvertrag besprechen", title_ar: "مناقشة عقد العمل",
  setting_ar: "قُبل السيد نزار في وظيفة سائق توصيل. قبل التوقيع يسأل مسؤولة الموظفين عن بعض النقاط في العقد.",
  speakers: { A: { name: "Herr Nizar", role: "موظف جديد", g: "m" }, B: { name: "Frau Kühn", role: "مسؤولة الموظفين", g: "f" } },
  lines: [
    ["A", "Ich habe den Vertrag gelesen und habe noch ein paar Fragen.", "قرأت العقد وعندي بعض الأسئلة."],
    ["B", "Sehr gut, fragen Sie ruhig.", "ممتاز، اسأل بلا تردد."],
    ["A", "Hier steht „befristet auf ein Jahr“. | Was passiert danach?", "هنا مكتوب «محدد بسنة». | ماذا يحدث بعد ذلك؟"],
    ["B", "Wenn alles gut läuft, möchten wir Sie danach unbefristet übernehmen. | Das können wir aber heute noch nicht versprechen.", "إذا سار كل شيء جيداً، نريد بعدها أن نوظفك بعقد غير محدد. | لكن لا نستطيع أن نعد بذلك اليوم."],
    ["A", "Verstehe. | Und wie lange ist die Probezeit?", "فهمت. | وكم فترة التجربة؟"],
    ["B", "Sechs Monate. | In dieser Zeit kann man mit zwei Wochen Frist kündigen.", "ستة أشهر. | في هذه الفترة يمكن إنهاء العقد بمهلة أسبوعين."],
    ["A", "Wie viele Urlaubstage habe ich?", "كم يوم إجازة عندي؟"],
    ["B", "Bei einer Fünf-Tage-Woche sind es 26 Tage im Jahr. | Das steht in Paragraf 7.", "مع أسبوع عمل من خمسة أيام هي 26 يوماً في السنة. | هذا مكتوب في المادة 7."],
    ["A", "Und Überstunden? | Werden die bezahlt?", "والساعات الإضافية؟ | هل تُدفع؟"],
    ["B", "Überstunden werden auf einem Arbeitszeitkonto gesammelt. | Sie können sie später als Freizeit nehmen oder auszahlen lassen.", "الساعات الإضافية تُجمع في حساب وقت العمل. | يمكنك أن تأخذها لاحقاً كوقت فراغ أو أن تطلب دفعها."],
    ["A", "Das klingt fair. | Dann unterschreibe ich jetzt.", "هذا يبدو عادلاً. | إذن أوقّع الآن."],
    ["B", "Prima. | Hier bekommen Sie Ihre Kopie. | Willkommen im Team!", "ممتاز. | هذه نسختك. | أهلاً بك في الفريق!"]
  ],
  phrases: [
    ["Fragen Sie ruhig", "اسأل بلا تردد"],
    ["Was passiert danach?", "ماذا يحدث بعد ذلك؟"],
    ["Wenn alles gut läuft", "إذا سار كل شيء جيداً"],
    ["Das können wir nicht versprechen", "لا نستطيع أن نعد بذلك"],
    ["mit zwei Wochen Frist kündigen", "إنهاء العقد بمهلة أسبوعين"],
    ["Das steht in Paragraf 7", "هذا مكتوب في المادة 7"],
    ["auszahlen lassen", "طلب الدفع"],
    ["Willkommen im Team!", "أهلاً بك في الفريق!"]
  ],
  vocab: [
    ["der Arbeitsvertrag", "عقد العمل"],
    ["befristet", "محدد المدة"],
    ["unbefristet", "غير محدد المدة"],
    ["die Probezeit", "فترة التجربة"],
    ["kündigen", "ينهي العقد / يستقيل"],
    ["der Urlaubstag, -e", "يوم الإجازة"],
    ["die Überstunde, -n", "الساعة الإضافية"],
    ["das Arbeitszeitkonto", "حساب وقت العمل"]
  ],
  tip: "أهم ما يُقرأ في العقد: المدة (befristet/unbefristet)، فترة التجربة، الأجر، ساعات العمل، الإجازة، والساعات الإضافية. خذ نسختك دائماً واحتفظ بها.",
  quiz: [
    { q: "Wie lange ist der Vertrag befristet?", qa: "كم مدة العقد؟", o: ["Sechs Monate", "Ein Jahr", "Zwei Jahre"], a: 1, e: "«befristet auf ein Jahr»." },
    { q: "Wie lange ist die Probezeit?", qa: "كم فترة التجربة؟", o: ["Drei Monate", "Sechs Monate", "Ein Jahr"], a: 1, e: "«Sechs Monate»." },
    { q: "Wie viele Urlaubstage hat er?", qa: "كم يوم إجازة؟", o: ["20", "26", "30"], a: 1, e: "«26 Tage im Jahr»." },
    { q: "Was passiert mit Überstunden?", qa: "ماذا يحدث للساعات الإضافية؟", o: ["Sie verfallen", "Sie kommen auf ein Arbeitszeitkonto", "Sie sind verboten"], a: 1, e: "هذا ما شرحته." },
    { q: "Wie heißt das Gegenteil von „befristet“?", qa: "ما عكس befristet؟", t: 1, a: ["unbefristet"], s: "unbefristet", e: "unbefristet = غير محدد المدة." }
  ]
},
{
  id: "int19", col: "int", level: 2, topic: "bewerbung",
  title: "Nach einer Absage nachfragen", title_ar: "السؤال بعد الرفض",
  setting_ar: "تلقت السيدة رهف رفضاً لوظيفة في روضة أطفال. تتصل بأدب لتسأل عن الأسباب وتتعلم منها.",
  speakers: { A: { name: "Frau Rahaf", role: "متقدمة", g: "f" }, B: { name: "Frau Scholz", role: "مديرة الروضة", g: "f" } },
  lines: [
    ["A", "Guten Tag, Frau Scholz, hier ist Rahaf. | Ich hatte mich bei Ihnen als Kinderpflegerin beworben und gestern Ihre Absage bekommen.", "نهارك سعيد يا سيدة شولتس، هنا رهف. | كنت تقدمت عندكم كمساعدة تربوية ووصلني أمس رفضكم."],
    ["B", "Ach ja, Frau Rahaf, ich erinnere mich. | Das tut mir leid.", "آه نعم، السيدة رهف، أتذكر. | آسفة لذلك."],
    ["A", "Kein Problem. | Ich wollte fragen, ob Sie mir kurz ein Feedback geben könnten. | Das würde mir für die nächsten Bewerbungen sehr helfen.", "لا مشكلة. | أردت أن أسأل إن كان يمكنك أن تعطيني ملاحظات قصيرة. | هذا سيساعدني كثيراً في الطلبات القادمة."],
    ["B", "Gern. | Sie haben einen sehr freundlichen Eindruck gemacht. | Wir haben uns aber für jemanden mit mehr Erfahrung im U3-Bereich entschieden.", "بكل سرور. | تركتِ انطباعاً لطيفاً جداً. | لكننا اخترنا شخصاً لديه خبرة أكثر في رعاية من هم دون الثالثة."],
    ["A", "Verstehe. | Gab es noch etwas, was ich verbessern kann?", "فهمت. | هل يوجد شيء آخر يمكنني تحسينه؟"],
    ["B", "Ihre Bewerbungsmappe war etwas unübersichtlich. | Es fehlten Ihre Zeugnisse vom Praktikum.", "ملف طلبك كان غير منظم قليلاً. | كانت تنقص شهادات التدريب العملي."],
    ["A", "Oh, das ist ein wichtiger Hinweis. | Die hatte ich vergessen.", "أوه، هذه ملاحظة مهمة. | كنت قد نسيتها."],
    ["B", "Wenn Sie möchten, behalten wir Ihre Unterlagen für zukünftige Stellen. | Im Sommer suchen wir oft Vertretungen.", "إذا أردتِ، نحتفظ بأوراقك للوظائف المستقبلية. | في الصيف نبحث غالباً عن بدلاء."],
    ["A", "Ja, sehr gern! | Darf ich Ihnen meine vollständige Mappe noch einmal schicken?", "نعم، بكل سرور! | هل يمكنني أن أرسل لك ملفي الكامل مرة أخرى؟"],
    ["B", "Natürlich, gern per E-Mail.", "طبعاً، بالبريد الإلكتروني بكل سرور."],
    ["A", "Vielen Dank für Ihre Zeit und Ihre Offenheit!", "شكراً جزيلاً على وقتك وصراحتك!"]
  ],
  phrases: [
    ["Ich hatte mich beworben", "كنت قد تقدمت"],
    ["ob Sie mir ein Feedback geben könnten", "إن كان يمكنك إعطائي ملاحظات"],
    ["Das würde mir sehr helfen", "هذا سيساعدني كثيراً"],
    ["einen freundlichen Eindruck machen", "ترك انطباع لطيف"],
    ["Wir haben uns für jemanden entschieden", "اخترنا شخصاً"],
    ["Was kann ich verbessern?", "ماذا أستطيع أن أحسّن؟"],
    ["für zukünftige Stellen", "للوظائف المستقبلية"],
    ["Vielen Dank für Ihre Zeit", "شكراً على وقتك"]
  ],
  vocab: [
    ["die Absage, -n", "الرفض"],
    ["die Kinderpflegerin", "المساعدة التربوية"],
    ["das Feedback", "الملاحظات / التقييم"],
    ["der Eindruck", "الانطباع"],
    ["der U3-Bereich", "رعاية من هم دون الثالثة"],
    ["die Bewerbungsmappe", "ملف طلب التوظيف"],
    ["das Zeugnis, -se", "الشهادة / التقييم"],
    ["die Vertretung, -en", "البديل"]
  ],
  tip: "الرفض ليس نهاية! الاتصال بأدب لطلب ملاحظات يترك انطباعاً جيداً جداً، وأحياناً يجلب فرصة لاحقة. تأكد دائماً أن ملفك كامل: سيرة ذاتية، رسالة، شهادات.",
  quiz: [
    { q: "Für welche Stelle hatte sich Frau Rahaf beworben?", qa: "لأي وظيفة تقدمت؟", o: ["Lehrerin", "Kinderpflegerin", "Köchin"], a: 1, e: "«als Kinderpflegerin»." },
    { q: "Warum hat sie die Stelle nicht bekommen?", qa: "لماذا لم تحصل عليها؟", o: ["Sie war unfreundlich", "Eine andere Person hatte mehr U3-Erfahrung", "Sie war zu spät"], a: 1, e: "هذا ما شرحته المديرة." },
    { q: "Was fehlte in ihrer Mappe?", qa: "ماذا نقص في ملفها؟", o: ["Ein Foto", "Zeugnisse vom Praktikum", "Der Lebenslauf"], a: 1, e: "«Es fehlten Ihre Zeugnisse vom Praktikum»." },
    { q: "Wann sucht die Kita oft Vertretungen?", qa: "متى تبحث عن بدلاء؟", o: ["Im Winter", "Im Sommer", "Nie"], a: 1, e: "«Im Sommer»." },
    { q: "Was hat Frau Rahaf gestern bekommen? (eine …)", qa: "ماذا وصلها أمس؟", t: 1, a: ["absage", "eine absage"], s: "Eine Absage.", e: "الرفض." }
  ]
},
{
  id: "int20", col: "int", level: 1, topic: "arbeit",
  title: "Der erste Arbeitstag", title_ar: "يوم العمل الأول",
  setting_ar: "اليوم هو أول يوم عمل للسيدة لمى في مخبز كبير. زميلة تريها كل شيء.",
  speakers: { A: { name: "Frau Lama", role: "موظفة جديدة", g: "f" }, B: { name: "Frau Schmitz", role: "زميلة", g: "f" } },
  lines: [
    ["A", "Guten Morgen! | Ich bin Lama, ich fange heute hier an.", "صباح الخير! | أنا لمى، أبدأ العمل هنا اليوم."],
    ["B", "Morgen, Lama! | Ich bin Tanja. | Wir sagen hier alle „du“, okay?", "صباح الخير يا لمى! | أنا تانيا. | كلنا نقول هنا «أنت»، اتفقنا؟"],
    ["A", "Ja, gern.", "نعم، بكل سرور."],
    ["B", "Komm, ich zeig dir alles. | Hier ist der Umkleideraum, dein Spind ist die Nummer 12.", "تعالي، سأريك كل شيء. | هنا غرفة تبديل الملابس، وخزانتك رقم 12."],
    ["A", "Danke. | Wo kann ich mich einstempeln?", "شكراً. | أين أسجّل وقت وصولي؟"],
    ["B", "Da vorne an der Wand, mit deiner Karte. | Immer beim Kommen und beim Gehen.", "هناك في الأمام على الحائط، ببطاقتك. | دائماً عند المجيء وعند الذهاب."],
    ["A", "Und wo ist der Pausenraum?", "وأين غرفة الاستراحة؟"],
    ["B", "Gleich hier links. | Die Kaffeemaschine darfst du benutzen, aber jeder spült seine Tasse selbst.", "هنا مباشرة على اليسار. | يمكنك استخدام آلة القهوة، لكن كل واحد يغسل كوبه بنفسه."],
    ["A", "Alles klar. | Was mache ich heute?", "تمام. | ماذا أفعل اليوم؟"],
    ["B", "Heute bist du mit mir an der Theke. | Du schaust erst mal zu, und ab Mittag bedienst du selbst.", "اليوم أنت معي عند الكاونتر. | تشاهدين أولاً، ومن الظهر تخدمين الزبائن بنفسك."],
    ["A", "Ich bin ein bisschen nervös.", "أنا متوترة قليلاً."],
    ["B", "Das ist ganz normal. | Frag einfach, wenn du etwas nicht weißt. | Hier hilft jeder jedem.", "هذا طبيعي تماماً. | اسألي ببساطة إذا لم تعرفي شيئاً. | هنا الكل يساعد الكل."]
  ],
  phrases: [
    ["Ich fange heute hier an", "أبدأ العمل هنا اليوم"],
    ["Ich zeig dir alles", "سأريك كل شيء"],
    ["Wo kann ich mich einstempeln?", "أين أسجّل وقت وصولي؟"],
    ["beim Kommen und beim Gehen", "عند المجيء وعند الذهاب"],
    ["Jeder spült seine Tasse selbst", "كل واحد يغسل كوبه بنفسه"],
    ["Du schaust erst mal zu", "تشاهد أولاً"],
    ["Ich bin ein bisschen nervös", "أنا متوتر قليلاً"],
    ["Hier hilft jeder jedem", "هنا الكل يساعد الكل"]
  ],
  vocab: [
    ["der Arbeitstag", "يوم العمل"],
    ["der Umkleideraum", "غرفة تبديل الملابس"],
    ["der Spind, -e", "الخزانة (للموظف)"],
    ["einstempeln", "يسجّل وقت الوصول"],
    ["der Pausenraum", "غرفة الاستراحة"],
    ["die Theke", "الكاونتر"],
    ["bedienen", "يخدم (الزبائن)"]
  ],
  tip: "في اليوم الأول: كن دقيقاً في الموعد، واكتب أسماء الزملاء، واسأل كثيراً. «einstempeln/ausstempeln» = تسجيل الدخول والخروج — لا تنسَه أبداً، لأنه أساس ساعات عملك.",
  quiz: [
    { q: "Wie heißt die Kollegin?", qa: "ما اسم الزميلة؟", o: ["Sabine", "Tanja", "Petra"], a: 1, e: "«Ich bin Tanja»." },
    { q: "Welche Nummer hat Lamas Spind?", qa: "ما رقم خزانتها؟", o: ["2", "12", "20"], a: 1, e: "«Nummer 12»." },
    { q: "Wann stempelt man?", qa: "متى يسجّل المرء؟", o: ["Nur morgens", "Beim Kommen und beim Gehen", "Einmal pro Woche"], a: 1, e: "هذا ما قالته تانيا." },
    { q: "Was macht Lama ab Mittag?", qa: "ماذا تفعل من الظهر؟", o: ["Sie geht nach Hause", "Sie bedient selbst", "Sie backt Brot"], a: 1, e: "«ab Mittag bedienst du selbst»." },
    { q: "Wo ist der Pausenraum? (gleich hier …)", qa: "أين غرفة الاستراحة؟", t: 1, a: ["links", "gleich hier links"], s: "links", e: "«Gleich hier links»." }
  ]
},
{
  id: "int21", col: "int", level: 1, topic: "bewerbung",
  title: "Paketzusteller werden", title_ar: "أن تصبح موزع طرود",
  setting_ar: "السيد ريان يتقدم لوظيفة موزع طرود في مركز توزيع. مسؤول المحطة يجري معه محادثة قصيرة.",
  speakers: { A: { name: "Herr Möller", role: "مسؤول المحطة", g: "m" }, B: { name: "Herr Rayan", role: "متقدم", g: "m" } },
  lines: [
    ["A", "Herr Rayan, haben Sie einen Führerschein?", "سيد ريان، هل عندك رخصة قيادة؟"],
    ["B", "Ja, Klasse B, seit drei Jahren in Deutschland.", "نعم، فئة B، منذ ثلاث سنوات في ألمانيا."],
    ["A", "Gut. | Unsere Transporter dürfen Sie damit fahren. | Kennen Sie sich in Wesel aus?", "جيد. | يمكنك بها قيادة شاحنات النقل الصغيرة عندنا. | هل تعرف فيزل جيداً؟"],
    ["B", "Ja, ich wohne seit fünf Jahren hier. | Und ich benutze das Navi auf dem Scanner.", "نعم، أسكن هنا منذ خمس سنوات. | وأستخدم الملاحة على جهاز المسح."],
    ["A", "Der Job ist körperlich anstrengend. | Pro Tag liefern Sie über hundert Pakete aus, manche sind schwer.", "العمل مرهق جسدياً. | في اليوم توزع أكثر من مئة طرد، وبعضها ثقيل."],
    ["B", "Das macht mir nichts aus. | Ich bin sportlich und gern draußen.", "لا يزعجني ذلك. | أنا رياضي وأحب أن أكون في الخارج."],
    ["A", "Was machen Sie, wenn niemand zu Hause ist?", "ماذا تفعل إذا لم يكن أحد في البيت؟"],
    ["B", "Ich frage bei einem Nachbarn, ob er das Paket annimmt. | Sonst werfe ich eine Benachrichtigungskarte ein.", "أسأل جاراً إن كان يستلم الطرد. | وإلا أضع بطاقة إشعار في صندوق البريد."],
    ["A", "Genau. | Und immer im Scanner eintragen, wo das Paket ist!", "بالضبط. | ودائماً سجّل في الجهاز أين الطرد!"],
    ["B", "Natürlich. | Wann beginnt die Schicht?", "طبعاً. | متى تبدأ الوردية؟"],
    ["A", "Um halb sieben wird der Wagen beladen. | Fertig sind Sie meistens am Nachmittag.", "الساعة السادسة والنصف تُحمَّل السيارة. | وتنتهي غالباً بعد الظهر."]
  ],
  phrases: [
    ["Kennen Sie sich in Wesel aus?", "هل تعرف فيزل جيداً؟"],
    ["Der Job ist körperlich anstrengend", "العمل مرهق جسدياً"],
    ["Das macht mir nichts aus", "لا يزعجني ذلك"],
    ["Ich bin gern draußen", "أحب أن أكون في الخارج"],
    ["wenn niemand zu Hause ist", "إذا لم يكن أحد في البيت"],
    ["ob er das Paket annimmt", "إن كان يستلم الطرد"],
    ["Wann beginnt die Schicht?", "متى تبدأ الوردية؟"],
    ["um halb sieben", "الساعة السادسة والنصف"]
  ],
  vocab: [
    ["der Paketzusteller, -", "موزع الطرود"],
    ["der Transporter, -", "شاحنة النقل الصغيرة"],
    ["das Navi", "جهاز الملاحة"],
    ["der Scanner, -", "جهاز المسح"],
    ["ausliefern", "يوزّع / يسلّم"],
    ["die Benachrichtigungskarte", "بطاقة الإشعار"],
    ["beladen", "يحمّل"]
  ],
  tip: "انتبه: «halb sieben» = السادسة والنصف (نصف ساعة قبل السابعة)، لا السابعة والنصف! هذا خطأ شائع جداً.",
  quiz: [
    { q: "Welchen Führerschein hat Herr Rayan?", qa: "أي رخصة؟", o: ["A", "B", "C"], a: 1, e: "«Klasse B»." },
    { q: "Wie viele Pakete liefert man pro Tag?", qa: "كم طرداً في اليوم؟", o: ["Etwa zehn", "Über hundert", "Tausend"], a: 1, e: "«über hundert Pakete»." },
    { q: "Was macht er, wenn niemand da ist?", qa: "ماذا يفعل إذا لم يكن أحد؟", o: ["Er nimmt es wieder mit, immer", "Er fragt einen Nachbarn oder wirft eine Karte ein", "Er lässt es vor der Tür"], a: 1, e: "هذا ما قاله." },
    { q: "Wann wird der Wagen beladen?", qa: "متى تُحمَّل السيارة؟", o: ["7:30", "6:30", "5:30"], a: 1, e: "«halb sieben» = 6:30." },
    { q: "Was bedeutet „halb sieben“ als Uhrzeit? (z. B. 6:30)", qa: "ما معناها كوقت؟", t: 1, a: ["6:30", "6.30", "sechs uhr dreißig"], s: "6:30", e: "نصف ساعة قبل السابعة." }
  ]
},
{
  id: "int22", col: "int", level: 1, topic: "bewerbung",
  title: "Im Friseursalon", title_ar: "في صالون الحلاقة",
  setting_ar: "السيد جود كان حلاقاً في حلب. يتقدم لصالون حلاقة رجالي في فيزل. صاحب الصالون يريد أن يرى كيف يعمل.",
  speakers: { A: { name: "Herr Demir", role: "صاحب الصالون", g: "m" }, B: { name: "Herr Joud", role: "حلاق", g: "m" }, C: { name: "Kunde", role: "زبون", g: "m" } },
  lines: [
    ["A", "Salam, Joud! | Du warst Friseur in Aleppo, richtig?", "سلام يا جود! | كنت حلاقاً في حلب، صحيح؟"],
    ["B", "Ja, zwölf Jahre, ich hatte meinen eigenen Laden.", "نعم، اثنتا عشرة سنة، كان عندي محلي الخاص."],
    ["A", "Super. | Hier in Deutschland brauchst du für einen eigenen Salon einen Meister, aber als Angestellter kannst du bei mir arbeiten.", "رائع. | هنا في ألمانيا تحتاج لصالونك الخاص شهادة «Meister»، لكن كموظف يمكنك أن تعمل عندي."],
    ["B", "Das weiß ich. | Vielleicht mache ich den Meister später.", "أعرف ذلك. | ربما أحصل على Meister لاحقاً."],
    ["A", "Zeig mir mal, was du kannst. | Der Kunde da möchte einen Fade mit Bartrasur.", "أرني ماذا تستطيع. | الزبون هناك يريد تدرّجاً (Fade) مع حلاقة اللحية."],
    ["B", "Kein Problem. | Hallo! | Wie kurz soll es an den Seiten sein?", "لا مشكلة. | مرحباً! | كم تريده قصيراً على الجانبين؟"],
    ["C", "Ganz kurz, Null auf Null, und oben nur ein bisschen kürzer.", "قصير جداً، صفر على صفر، ومن فوق أقصر قليلاً فقط."],
    ["B", "Alles klar. | Und den Bart nur trimmen oder die Konturen auch mit dem Messer?", "تمام. | واللحية تشذيب فقط أم الحواف أيضاً بالموس؟"],
    ["C", "Mit Messer, bitte.", "بالموس، من فضلك."],
    ["B", "Gern. | Sagen Sie Bescheid, wenn das Wasser zu heiß ist.", "بكل سرور. | أخبرني إذا كان الماء ساخناً جداً."],
    ["A", "Sehr sauber gearbeitet, Joud. | Du kannst nächsten Montag anfangen.", "عمل نظيف جداً يا جود. | تستطيع أن تبدأ الإثنين القادم."]
  ],
  phrases: [
    ["Zeig mir mal, was du kannst", "أرني ماذا تستطيع"],
    ["Wie kurz soll es sein?", "كم تريده قصيراً؟"],
    ["an den Seiten", "على الجانبين"],
    ["oben nur ein bisschen kürzer", "من فوق أقصر قليلاً فقط"],
    ["nur trimmen", "تشذيب فقط"],
    ["Sagen Sie Bescheid, wenn …", "أخبرني إذا …"],
    ["Sehr sauber gearbeitet", "عمل نظيف جداً"]
  ],
  vocab: [
    ["der Friseur, -e", "الحلاق"],
    ["der Salon", "الصالون"],
    ["der Meister", "شهادة المعلم الحِرفي / المعلم"],
    ["der Angestellte, -n", "الموظف"],
    ["der Fade", "التدرج (قصة)"],
    ["die Bartrasur", "حلاقة اللحية"],
    ["das Messer", "الموس / السكين"],
    ["die Kontur, -en", "الحافة / الخط"]
  ],
  tip: "«Sagen Sie Bescheid, wenn …» = أخبرني إذا … عبارة مفيدة في كل مهنة خدمية. لفتح صالون خاص في ألمانيا توجد قواعد للحرف، فاسأل غرفة الحرف عن وضعك.",
  quiz: [
    { q: "Wie lange war Joud Friseur?", qa: "كم سنة كان حلاقاً؟", o: ["Fünf", "Zwölf", "Zwanzig"], a: 1, e: "«zwölf Jahre»." },
    { q: "Was möchte der Kunde?", qa: "ماذا يريد الزبون؟", o: ["Lange Haare", "Einen Fade mit Bartrasur", "Nur waschen"], a: 1, e: "هذا ما قاله صاحب الصالون." },
    { q: "Wie kurz an den Seiten?", qa: "كم قصيراً على الجانبين؟", o: ["Lang", "Ganz kurz", "Mittel"], a: 1, e: "«Ganz kurz»." },
    { q: "Wann kann Joud anfangen?", qa: "متى يبدأ؟", o: ["Heute", "Nächsten Montag", "Nächstes Jahr"], a: 1, e: "«nächsten Montag»." },
    { q: "Womit soll Joud die Konturen machen? (mit dem …)", qa: "بماذا الحواف؟", t: 1, a: ["messer", "mit dem messer", "mit messer"], s: "Mit dem Messer.", e: "الموس." }
  ]
},
{
  id: "int23", col: "int", level: 3, topic: "bewerbung",
  title: "Erzieherin mit Anerkennungsjahr", title_ar: "مربية مع سنة الاعتراف",
  setting_ar: "السيدة سوزان كانت معلمة روضة في العراق. حصلت على اعتراف جزئي وتحتاج فترة تكيّف. تتحدث مع مسؤولة التربية في جهة حاضنة لعدة رياض.",
  speakers: { A: { name: "Frau Dr. Albers", role: "مسؤولة التربية", g: "f" }, B: { name: "Frau Suzan", role: "مربية", g: "f" } },
  lines: [
    ["A", "Frau Suzan, Sie haben im Irak zehn Jahre im Kindergarten gearbeitet. | Was hat Ihnen die Anerkennungsstelle mitgeteilt?", "سيدة سوزان، عملت عشر سنوات في روضة في العراق. | ماذا أبلغتك جهة الاعتراف؟"],
    ["B", "Mein Abschluss wurde als gleichwertig mit Auflagen eingestuft. | Ich muss eine Anpassungszeit in einer Kita machen, bevor ich die volle Anerkennung bekomme.", "صُنفت شهادتي كمعادلة بشروط. | يجب أن أقضي فترة تكيّف في روضة قبل أن أحصل على الاعتراف الكامل."],
    ["A", "Genau dafür haben wir Plätze. | Was ist Ihnen in der pädagogischen Arbeit wichtig?", "لهذا بالضبط عندنا أماكن. | ما المهم لك في العمل التربوي؟"],
    ["B", "Mir ist wichtig, dass Kinder sich sicher fühlen und selbstständig werden. | Ich beobachte viel und gebe den Kindern Raum, eigene Ideen auszuprobieren.", "المهم لي أن يشعر الأطفال بالأمان وأن يصبحوا مستقلين. | أراقب كثيراً وأعطي الأطفال مساحة ليجربوا أفكارهم."],
    ["A", "In Deutschland dokumentieren wir die Entwicklung der Kinder sehr genau. | Haben Sie damit Erfahrung?", "في ألمانيا نوثّق تطور الأطفال بدقة كبيرة. | هل عندك خبرة في ذلك؟"],
    ["B", "Noch wenig. | Im Irak war das weniger üblich. | Ich habe aber eine Fortbildung zur Bildungsdokumentation gebucht.", "ما زالت قليلة. | في العراق كان ذلك أقل شيوعاً. | لكنني حجزت دورة عن توثيق التعلم."],
    ["A", "Sehr gut. | Wie würden Sie mit Eltern sprechen, die kaum Deutsch können?", "ممتاز. | كيف ستتكلمين مع أهل بالكاد يعرفون الألمانية؟"],
    ["B", "Mit einfachen Sätzen, Bildern und, wenn möglich, mit einem Dolmetscher. | Arabisch und Kurdisch kann ich selbst. | Wichtig ist, dass Eltern Vertrauen bekommen.", "بجمل بسيطة وصور، وإذا أمكن بمترجم. | العربية والكردية أتكلمهما بنفسي. | المهم أن يكتسب الأهل الثقة."],
    ["A", "Das ist für unsere Kitas ein großer Gewinn. | Ich schlage Ihnen die Kita am Lippeufer vor.", "هذا مكسب كبير لرياضنا. | أقترح عليك روضة «Am Lippeufer»."],
    ["B", "Darf ich vorher einen Tag hospitieren, um das Team kennenzulernen?", "هل يمكنني قبل ذلك أن أحضر يوماً كمراقبة لأتعرف على الفريق؟"],
    ["A", "Selbstverständlich, das ist sogar sehr sinnvoll.", "طبعاً، هذا في الحقيقة مفيد جداً."]
  ],
  phrases: [
    ["Was hat Ihnen … mitgeteilt?", "ماذا أبلغك …؟"],
    ["gleichwertig mit Auflagen", "معادل بشروط"],
    ["Was ist Ihnen wichtig?", "ما المهم لك؟"],
    ["dass Kinder sich sicher fühlen", "أن يشعر الأطفال بالأمان"],
    ["Raum geben, … auszuprobieren", "إعطاء مساحة لتجربة …"],
    ["Das war weniger üblich", "كان ذلك أقل شيوعاً"],
    ["dass Eltern Vertrauen bekommen", "أن يكتسب الأهل الثقة"],
    ["ein großer Gewinn", "مكسب كبير"]
  ],
  vocab: [
    ["die Erzieherin, -nen", "المربية"],
    ["die Anerkennungsstelle", "جهة الاعتراف"],
    ["gleichwertig", "معادل"],
    ["die Auflage, -n", "الشرط"],
    ["die Anpassungszeit", "فترة التكيّف"],
    ["pädagogisch", "تربوي"],
    ["selbstständig", "مستقل"],
    ["hospitieren", "يحضر كمراقب / زائر"]
  ],
  tip: "«gleichwertig mit Auflagen» يعني أن شهادتك قريبة من الألمانية لكن ينقصك جزء. اطلب «Hospitation» (يوم مراقبة) قبل البدء — هذا يُظهر اهتماماً ويساعدك على معرفة الفريق.",
  quiz: [
    { q: "Wo hat Frau Suzan gearbeitet?", qa: "أين عملت؟", o: ["In Syrien", "Im Irak", "In der Türkei"], a: 1, e: "«im Irak»." },
    { q: "Was muss sie für die volle Anerkennung machen?", qa: "ماذا يجب لاعتراف كامل؟", o: ["Eine Prüfung in Mathe", "Eine Anpassungszeit in einer Kita", "Nichts"], a: 1, e: "هذا ما قالته." },
    { q: "Wie spricht sie mit Eltern ohne Deutsch?", qa: "كيف تتكلم مع الأهل؟", o: ["Gar nicht", "Einfache Sätze, Bilder, Dolmetscher", "Nur schriftlich"], a: 1, e: "هذا ما قالته." },
    { q: "Was möchte sie vorher machen?", qa: "ماذا تريد قبل البدء؟", o: ["Urlaub", "Einen Tag hospitieren", "Einen Test"], a: 1, e: "«einen Tag hospitieren»." },
    { q: "Welche Sprachen spricht sie außer Deutsch? (… und Kurdisch)", qa: "ما اللغات؟", t: 1, a: ["arabisch", "arabisch und kurdisch"], s: "Arabisch und Kurdisch.", e: "هذا ما قالته." }
  ]
},
{
  id: "int24", col: "int", level: 2, topic: "bewerbung",
  title: "Im Sicherheitsdienst", title_ar: "في خدمات الأمن والحراسة",
  setting_ar: "السيد مراد يتقدم كحارس أمن في مركز تسوق. مدير الفرع يسأل عن الشهادة والسلوك في المواقف الصعبة.",
  speakers: { A: { name: "Herr Kaiser", role: "مدير الفرع", g: "m" }, B: { name: "Herr Murad", role: "متقدم", g: "m" } },
  lines: [
    ["A", "Herr Murad, haben Sie die Unterrichtung nach Paragraf 34a?", "سيد مراد، هل عندك شهادة التأهيل حسب المادة 34a؟"],
    ["B", "Ja, ich habe sie bei der IHK gemacht. | Hier ist die Bescheinigung.", "نعم، قمت بها في غرفة الصناعة والتجارة. | هذه الشهادة."],
    ["A", "Danke. | Außerdem brauchen wir ein Führungszeugnis. | Das prüft dann noch das Ordnungsamt.", "شكراً. | نحتاج أيضاً شهادة حسن سيرة وسلوك. | وسيتحقق منها مكتب النظام العام."],
    ["B", "Das habe ich schon beantragt.", "طلبتها بالفعل."],
    ["A", "Gut. | Stellen Sie sich vor, ein Jugendlicher klaut etwas und rennt weg. | Was tun Sie?", "جيد. | تخيّل أن شاباً يسرق شيئاً ويهرب. | ماذا تفعل؟"],
    ["B", "Ich bleibe ruhig und sichere mich zuerst selbst. | Ich spreche ihn laut und klar an, informiere über Funk die Kollegen und rufe wenn nötig die Polizei.", "أبقى هادئاً وأحمي نفسي أولاً. | أخاطبه بصوت عالٍ وواضح، وأبلغ الزملاء عبر اللاسلكي، وأتصل بالشرطة عند الحاجة."],
    ["A", "Dürfen Sie ihn festhalten?", "هل يحق لك أن تمسكه؟"],
    ["B", "Nur in engen Grenzen, wie jeder Bürger bei einer frischen Tat, und nur bis die Polizei kommt. | Gewalt vermeide ich, Deeskalation ist das Wichtigste.", "فقط ضمن حدود ضيقة، مثل أي مواطن في حالة تلبس، وفقط حتى تأتي الشرطة. | أتجنب العنف، وتهدئة الموقف هي الأهم."],
    ["A", "Sehr gute Antwort. | Wie gehen Sie mit Beleidigungen um?", "جواب ممتاز. | كيف تتعامل مع الإهانات؟"],
    ["B", "Ich nehme sie nicht persönlich. | Ich bleibe sachlich und dokumentiere den Vorfall.", "لا آخذها بشكل شخصي. | أبقى موضوعياً وأوثّق الحادثة."],
    ["A", "Das ist genau die Haltung, die wir brauchen.", "هذا بالضبط الموقف الذي نحتاجه."]
  ],
  phrases: [
    ["Das habe ich schon beantragt", "طلبتها بالفعل"],
    ["Stellen Sie sich vor, …", "تخيّل أن …"],
    ["Was tun Sie?", "ماذا تفعل؟"],
    ["Ich sichere mich zuerst selbst", "أحمي نفسي أولاً"],
    ["wenn nötig", "عند الحاجة"],
    ["in engen Grenzen", "ضمن حدود ضيقة"],
    ["Ich nehme sie nicht persönlich", "لا آخذها بشكل شخصي"],
    ["Ich bleibe sachlich", "أبقى موضوعياً"]
  ],
  vocab: [
    ["der Sicherheitsdienst", "خدمات الأمن"],
    ["die Unterrichtung", "التأهيل / الدورة الإلزامية"],
    ["die IHK (Industrie- und Handelskammer)", "غرفة الصناعة والتجارة"],
    ["das Führungszeugnis", "شهادة حسن السيرة والسلوك"],
    ["klauen", "يسرق (عامية)"],
    ["der Funk", "اللاسلكي"],
    ["die Deeskalation", "تهدئة الموقف"],
    ["der Vorfall, Vorfälle", "الحادثة"]
  ],
  tip: "في وظائف الأمن يسألون كثيراً عن المواقف الصعبة. الكلمات المفتاحية: «ruhig bleiben», «Deeskalation», «Polizei rufen», «dokumentieren». لا تقل أبداً إنك ستستخدم القوة — الحقوق محدودة جداً.",
  quiz: [
    { q: "Wo hat Herr Murad die Unterrichtung gemacht?", qa: "أين قام بالتأهيل؟", o: ["Beim Jobcenter", "Bei der IHK", "In der Schule"], a: 1, e: "«bei der IHK»." },
    { q: "Was macht er zuerst, wenn jemand klaut?", qa: "ماذا يفعل أولاً؟", o: ["Er rennt sofort hinterher", "Er bleibt ruhig und sichert sich", "Er schreit"], a: 1, e: "هذا ما قاله." },
    { q: "Was ist für ihn das Wichtigste?", qa: "ما الأهم؟", o: ["Gewalt", "Deeskalation", "Geld"], a: 1, e: "«Deeskalation ist das Wichtigste»." },
    { q: "Wie reagiert er auf Beleidigungen?", qa: "كيف يتصرف مع الإهانات؟", o: ["Er beleidigt zurück", "Er bleibt sachlich und dokumentiert", "Er kündigt"], a: 1, e: "هذا ما قاله." },
    { q: "Welches Dokument hat er beantragt? (das …)", qa: "أي وثيقة طلب؟", t: 1, a: ["führungszeugnis", "das führungszeugnis", "fuehrungszeugnis"], s: "Das Führungszeugnis.", e: "شهادة حسن السيرة." }
  ]
},
{
  id: "int25", col: "int", level: 1, topic: "arbeit",
  title: "Sich beim Chef krankmelden", title_ar: "الإبلاغ عن المرض للمدير",
  setting_ar: "السيد عبدالله استيقظ بحمى عالية. يتصل بمديره قبل بدء الوردية.",
  speakers: { A: { name: "Herr Abdullah", role: "عامل", g: "m" }, B: { name: "Frau Winter", role: "المديرة", g: "f" } },
  lines: [
    ["A", "Guten Morgen, Frau Winter, hier ist Abdullah. | Ich kann heute leider nicht zur Arbeit kommen. | Ich habe hohes Fieber.", "صباح الخير يا سيدة فينتر، هنا عبدالله. | للأسف لا أستطيع أن آتي إلى العمل اليوم. | عندي حمى عالية."],
    ["B", "Oh, das tut mir leid. | Gute Besserung! | Gehen Sie zum Arzt?", "أوه، آسفة لذلك. | سلامتك! | هل ستذهب إلى الطبيب؟"],
    ["A", "Ja, ich habe um zehn Uhr einen Termin. | Ich melde mich danach und sage Ihnen, wie lange ich krank bin.", "نعم، عندي موعد الساعة العاشرة. | سأتصل بعدها وأخبرك كم من الوقت سأكون مريضاً."],
    ["B", "Gut. | Die Krankmeldung bekommen wir ja elektronisch von der Krankenkasse.", "جيد. | شهادة المرض نحصل عليها إلكترونياً من شركة التأمين."],
    ["A", "Ja, genau. | Muss ich Ihnen trotzdem etwas schicken?", "نعم، بالضبط. | هل يجب أن أرسل لك شيئاً مع ذلك؟"],
    ["B", "Nein, aber sagen Sie mir bitte heute noch, bis wann der Arzt Sie krankschreibt.", "لا، لكن أخبرني من فضلك اليوم حتى متى يكتبك الطبيب مريضاً."],
    ["A", "Mache ich. | Ich hatte heute die Lieferung von der Firma Müller eingeplant. | Kann Dennis das übernehmen?", "سأفعل. | كنت قد خططت اليوم لتوصيل طلبية شركة مولر. | هل يمكن لدينيس أن يتولى ذلك؟"],
    ["B", "Ich frage ihn. | Danke, dass Sie daran gedacht haben.", "سأسأله. | شكراً لأنك فكرت في ذلك."],
    ["A", "Die Papiere liegen in der blauen Mappe auf meinem Schreibtisch.", "الأوراق في الملف الأزرق على مكتبي."],
    ["B", "Alles klar. | Jetzt kurieren Sie sich erst mal aus!", "تمام. | الآن اعتنِ بنفسك حتى تتعافى!"]
  ],
  phrases: [
    ["Ich kann heute nicht zur Arbeit kommen", "لا أستطيع المجيء إلى العمل اليوم"],
    ["Gute Besserung!", "سلامتك! / أتمنى لك الشفاء"],
    ["Ich melde mich danach", "سأتصل بعدها"],
    ["wie lange ich krank bin", "كم من الوقت سأكون مريضاً"],
    ["bis wann der Arzt Sie krankschreibt", "حتى متى يكتبك الطبيب مريضاً"],
    ["Kann … das übernehmen?", "هل يمكن لـ … أن يتولى ذلك؟"],
    ["Danke, dass Sie daran gedacht haben", "شكراً لأنك فكرت في ذلك"],
    ["Kurieren Sie sich aus!", "اعتنِ بنفسك حتى تتعافى!"]
  ],
  vocab: [
    ["sich krankmelden", "يبلّغ عن المرض"],
    ["das Fieber", "الحمى"],
    ["die Krankmeldung", "شهادة المرض / الإبلاغ عن المرض"],
    ["elektronisch", "إلكتروني"],
    ["krankschreiben", "يكتب إجازة مرضية"],
    ["die Lieferung, -en", "التوصيل / الطلبية"],
    ["die Mappe, -n", "الملف"]
  ],
  tip: "أبلغ مديرك بالمرض فوراً قبل بدء العمل — بالهاتف، لا برسالة متأخرة. شهادة المرض الإلكترونية (eAU) تصل لصاحب العمل، لكن عليك أنت أن تخبره بأنك مريض وكم المدة.",
  quiz: [
    { q: "Was hat Herr Abdullah?", qa: "ما به؟", o: ["Zahnschmerzen", "Hohes Fieber", "Einen Unfall"], a: 1, e: "«hohes Fieber»." },
    { q: "Wann hat er einen Arzttermin?", qa: "متى موعده؟", o: ["Um acht", "Um zehn", "Am Nachmittag"], a: 1, e: "«um zehn Uhr»." },
    { q: "Wie bekommt die Firma die Krankmeldung?", qa: "كيف تحصل الشركة على الشهادة؟", o: ["Per Post vom Mitarbeiter", "Elektronisch von der Krankenkasse", "Gar nicht"], a: 1, e: "«elektronisch von der Krankenkasse»." },
    { q: "Wo liegen die Papiere?", qa: "أين الأوراق؟", o: ["Im Auto", "In der blauen Mappe auf dem Schreibtisch", "Zu Hause"], a: 1, e: "هذا ما قاله." },
    { q: "Was sagt man zu einem kranken Menschen? (Gute …)", qa: "ماذا يُقال للمريض؟", t: 1, a: ["besserung", "gute besserung"], s: "Gute Besserung!", e: "سلامتك." }
  ]
},
{
  id: "int26", col: "int", level: 2, topic: "polizei",
  title: "Allgemeine Verkehrskontrolle", title_ar: "تفتيش مروري عام",
  setting_ar: "السيد سامي يقود سيارته مساءً في فيزل. توقفه دورية شرطة لتفتيش مروري عادي. يبقى هادئاً ومهذباً.",
  speakers: { A: { name: "Polizeikommissarin Lang", role: "شرطية", g: "f" }, B: { name: "Herr Sami", role: "سائق", g: "m" } },
  lines: [
    ["A", "Guten Abend. | Allgemeine Verkehrskontrolle. | Bitte schalten Sie den Motor aus.", "مساء الخير. | تفتيش مروري عام. | أطفئ المحرك من فضلك."],
    ["B", "Guten Abend. | Ja, natürlich.", "مساء الخير. | نعم، طبعاً."],
    ["A", "Ihren Führerschein und die Fahrzeugpapiere, bitte.", "رخصة القيادة وأوراق السيارة من فضلك."],
    ["B", "Die Papiere sind im Handschuhfach. | Darf ich sie herausnehmen?", "الأوراق في درج السيارة. | هل يمكنني أن أخرجها؟"],
    ["A", "Ja, bitte.", "نعم، من فضلك."],
    ["B", "Hier, bitte: mein Führerschein und der Fahrzeugschein.", "تفضّلي: رخصتي ورخصة السيارة."],
    ["A", "Danke. | Haben Sie heute Alkohol getrunken?", "شكراً. | هل شربت كحولاً اليوم؟"],
    ["B", "Nein, ich trinke keinen Alkohol.", "لا، أنا لا أشرب الكحول."],
    ["A", "Gut. | Können Sie mir bitte noch das Warndreieck und den Verbandskasten zeigen?", "جيد. | هل يمكنك أن تريني أيضاً مثلث التحذير وحقيبة الإسعافات؟"],
    ["B", "Ja, die sind im Kofferraum. | Soll ich aussteigen?", "نعم، هما في صندوق السيارة. | هل أنزل؟"],
    ["A", "Ja, bitte, und ziehen Sie die Warnweste an.", "نعم، من فضلك، والبس سترة التحذير."],
    ["B", "Hier ist alles. | Der Verbandskasten ist neu.", "هذا كل شيء. | حقيبة الإسعافات جديدة."],
    ["A", "Alles in Ordnung. | Ihr rechtes Rücklicht ist allerdings kaputt. | Bitte lassen Sie es reparieren. | Gute Fahrt!", "كل شيء على ما يرام. | لكن الضوء الخلفي الأيمن معطّل. | أصلحه من فضلك. | رحلة موفقة!"]
  ],
  phrases: [
    ["Bitte schalten Sie den Motor aus", "أطفئ المحرك من فضلك"],
    ["Ihren Führerschein, bitte", "رخصتك من فضلك"],
    ["Darf ich sie herausnehmen?", "هل يمكنني أن أخرجها؟"],
    ["Haben Sie Alkohol getrunken?", "هل شربت كحولاً؟"],
    ["Soll ich aussteigen?", "هل أنزل؟"],
    ["Ziehen Sie die Warnweste an", "البس سترة التحذير"],
    ["Alles in Ordnung", "كل شيء على ما يرام"],
    ["Lassen Sie es reparieren", "أصلحه (عند مختص)"]
  ],
  vocab: [
    ["die Verkehrskontrolle", "التفتيش المروري"],
    ["die Fahrzeugpapiere (Pl.)", "أوراق السيارة"],
    ["das Handschuhfach", "درج السيارة الأمامي"],
    ["der Fahrzeugschein", "رخصة السيارة (وثيقة التسجيل الجزء I)"],
    ["das Warndreieck", "مثلث التحذير"],
    ["der Verbandskasten", "حقيبة الإسعافات الأولية"],
    ["die Warnweste", "سترة التحذير"],
    ["das Rücklicht", "الضوء الخلفي"]
  ],
  tip: "في التفتيش: ابقَ في السيارة، ويداك على المقود، وقل قبل أي حركة ماذا ستفعل («Darf ich …?»). كن هادئاً ومهذباً. إذا لم تفهم شيئاً قل: «Können Sie das bitte wiederholen?»",
  quiz: [
    { q: "Was soll Herr Sami zuerst machen?", qa: "ماذا يفعل أولاً؟", o: ["Aussteigen", "Den Motor ausschalten", "Hupen"], a: 1, e: "«Bitte schalten Sie den Motor aus»." },
    { q: "Wo sind die Papiere?", qa: "أين الأوراق؟", o: ["Im Kofferraum", "Im Handschuhfach", "Zu Hause"], a: 1, e: "«im Handschuhfach»." },
    { q: "Was will die Polizistin noch sehen?", qa: "ماذا تريد أن ترى أيضاً؟", o: ["Das Radio", "Warndreieck und Verbandskasten", "Den Reifen"], a: 1, e: "هذا ما طلبته." },
    { q: "Was ist kaputt?", qa: "ما المعطّل؟", o: ["Der Blinker", "Das rechte Rücklicht", "Der Spiegel"], a: 1, e: "«Ihr rechtes Rücklicht ist kaputt»." },
    { q: "Was zieht man an, wenn man aussteigt? (die …)", qa: "ماذا يلبس عند النزول؟", t: 1, a: ["warnweste", "die warnweste"], s: "Die Warnweste.", e: "سترة التحذير." }
  ]
},
{
  id: "int27", col: "int", level: 1, topic: "polizei",
  title: "Anzeige: Das Fahrrad ist gestohlen", title_ar: "بلاغ: الدراجة مسروقة",
  setting_ar: "سُرقت دراجة السيدة بشرى من أمام المحطة. تذهب إلى مركز الشرطة لتقديم بلاغ.",
  speakers: { A: { name: "Herr Polizeihauptmeister Graf", role: "شرطي", g: "m" }, B: { name: "Frau Bushra", role: "مُبلِّغة", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Wie kann ich Ihnen helfen?", "نهارك سعيد. | كيف يمكنني مساعدتك؟"],
    ["B", "Guten Tag. | Mein Fahrrad wurde gestohlen. | Ich möchte Anzeige erstatten.", "نهارك سعيد. | سُرقت دراجتي. | أريد أن أقدم بلاغاً."],
    ["A", "Das tut mir leid. | Wann und wo ist das passiert?", "آسف لذلك. | متى وأين حدث ذلك؟"],
    ["B", "Heute zwischen acht und vierzehn Uhr, am Bahnhof Wesel. | Es war abgeschlossen.", "اليوم بين الثامنة والرابعة عشرة، في محطة فيزل. | كانت مقفلة."],
    ["A", "Wie sieht das Fahrrad aus?", "كيف شكل الدراجة؟"],
    ["B", "Ein schwarzes Damenrad, Marke Gazelle, mit einem braunen Korb vorne.", "دراجة نسائية سوداء، ماركة Gazelle، مع سلة بنية في الأمام."],
    ["A", "Haben Sie die Rahmennummer oder einen Fahrradpass?", "هل عندك رقم الإطار أو جواز الدراجة؟"],
    ["B", "Ja, ich habe die Rechnung mit der Rahmennummer fotografiert. | Hier auf dem Handy.", "نعم، صورت الفاتورة مع رقم الإطار. | هنا على الهاتف."],
    ["A", "Sehr gut, das hilft uns sehr. | Ich nehme die Anzeige jetzt auf. | Sie bekommen eine Vorgangsnummer.", "ممتاز، هذا يساعدنا كثيراً. | سأسجل البلاغ الآن. | ستحصلين على رقم ملف."],
    ["B", "Brauche ich die Nummer für die Versicherung?", "هل أحتاج الرقم لشركة التأمين؟"],
    ["A", "Ja, wenn Sie eine Hausratversicherung mit Fahrraddiebstahl haben, brauchen Sie die Nummer. | Und wenn wir das Rad finden, melden wir uns bei Ihnen.", "نعم، إذا كان عندك تأمين على محتويات المنزل يشمل سرقة الدراجات، فأنت تحتاج الرقم. | وإذا وجدنا الدراجة، نتواصل معك."]
  ],
  phrases: [
    ["Wie kann ich Ihnen helfen?", "كيف يمكنني مساعدتك؟"],
    ["Mein Fahrrad wurde gestohlen", "سُرقت دراجتي"],
    ["Anzeige erstatten", "تقديم بلاغ"],
    ["Wann und wo ist das passiert?", "متى وأين حدث ذلك؟"],
    ["Es war abgeschlossen", "كانت مقفلة"],
    ["Wie sieht … aus?", "كيف شكل …؟"],
    ["Das hilft uns sehr", "هذا يساعدنا كثيراً"],
    ["Wir melden uns bei Ihnen", "نتواصل معك"]
  ],
  vocab: [
    ["die Anzeige, -n", "البلاغ"],
    ["stehlen (gestohlen)", "يسرق (مسروق)"],
    ["abschließen", "يقفل"],
    ["das Damenrad", "الدراجة النسائية"],
    ["der Korb, Körbe", "السلة"],
    ["die Rahmennummer", "رقم الإطار (للدراجة)"],
    ["die Vorgangsnummer", "رقم الملف"],
    ["die Hausratversicherung", "تأمين محتويات المنزل"]
  ],
  tip: "صوّر رقم إطار دراجتك (Rahmennummer) وفاتورتها الآن! بدونه يصعب جداً على الشرطة أن تعيدها. يمكن في NRW تقديم بلاغات بسيطة أيضاً عبر «Internetwache».",
  quiz: [
    { q: "Wo wurde das Fahrrad gestohlen?", qa: "أين سُرقت؟", o: ["Vor der Schule", "Am Bahnhof Wesel", "Im Keller"], a: 1, e: "«am Bahnhof Wesel»." },
    { q: "Welche Farbe hat das Fahrrad?", qa: "ما لون الدراجة؟", o: ["Rot", "Schwarz", "Blau"], a: 1, e: "«Ein schwarzes Damenrad»." },
    { q: "Was hat Frau Bushra fotografiert?", qa: "ماذا صوّرت؟", o: ["Den Dieb", "Die Rechnung mit der Rahmennummer", "Den Bahnhof"], a: 1, e: "هذا ما قالته." },
    { q: "Wofür braucht sie die Vorgangsnummer?", qa: "لماذا تحتاج الرقم؟", o: ["Für die Schule", "Für die Versicherung", "Für den Bus"], a: 1, e: "هذا ما قاله الشرطي." },
    { q: "Was möchte sie erstatten?", qa: "ماذا تريد أن تقدّم؟", t: 1, a: ["anzeige", "eine anzeige"], s: "Anzeige", e: "Anzeige erstatten = تقديم بلاغ." }
  ]
},
{
  id: "int28", col: "int", level: 2, topic: "polizei",
  title: "Zeuge eines Unfalls", title_ar: "شاهد على حادث",
  setting_ar: "رأى السيد زياد حادثاً صغيراً عند تقاطع. الشرطة تسأله كشاهد.",
  speakers: { A: { name: "Polizeioberkommissar Wolf", role: "شرطي", g: "m" }, B: { name: "Herr Ziad", role: "شاهد", g: "m" } },
  lines: [
    ["A", "Sie haben den Unfall gesehen?", "أنت رأيت الحادث؟"],
    ["B", "Ja, ich stand hier an der Ampel.", "نعم، كنت واقفاً هنا عند الإشارة."],
    ["A", "Können Sie mir bitte genau erzählen, was passiert ist?", "هل يمكنك أن تحكي لي بالضبط ماذا حدث؟"],
    ["B", "Der rote Kleinwagen wollte links abbiegen. | Der weiße Lieferwagen kam von rechts und ist bei Rot über die Ampel gefahren.", "السيارة الصغيرة الحمراء أرادت أن تنعطف يساراً. | وشاحنة التوصيل البيضاء جاءت من اليمين وعبرت الإشارة وهي حمراء."],
    ["A", "Sind Sie sicher, dass die Ampel für den Lieferwagen rot war?", "هل أنت متأكد أن الإشارة كانت حمراء للشاحنة؟"],
    ["B", "Ja, ganz sicher. | Für die Fußgänger auf meiner Seite war es schon grün.", "نعم، متأكد تماماً. | للمشاة على جهتي كانت قد أصبحت خضراء."],
    ["A", "Wie schnell war der Lieferwagen ungefähr?", "كم كانت سرعة الشاحنة تقريباً؟"],
    ["B", "Das kann ich nicht genau sagen. | Ich schätze, etwas schneller als die anderen Autos.", "لا أستطيع أن أقول بالضبط. | أقدّر أنها كانت أسرع قليلاً من السيارات الأخرى."],
    ["A", "Danke, das ist eine ehrliche Aussage. | Wurde jemand verletzt?", "شكراً، هذه إفادة صادقة. | هل أُصيب أحد؟"],
    ["B", "Die Fahrerin des Kleinwagens hat über Schmerzen im Nacken geklagt. | Ich habe ihr Wasser gegeben.", "سائقة السيارة الصغيرة اشتكت من ألم في الرقبة. | أعطيتها ماء."],
    ["A", "Gut. | Ich brauche noch Ihre Personalien. | Vielleicht müssen Sie später noch eine schriftliche Aussage machen.", "جيد. | أحتاج أيضاً بياناتك الشخصية. | ربما يجب عليك لاحقاً أن تقدم إفادة مكتوبة."]
  ],
  phrases: [
    ["Ich stand an der Ampel", "كنت واقفاً عند الإشارة"],
    ["Erzählen Sie genau, was passiert ist", "احكِ بالضبط ماذا حدث"],
    ["links abbiegen", "الانعطاف يساراً"],
    ["bei Rot über die Ampel fahren", "تجاوز الإشارة الحمراء"],
    ["Sind Sie sicher, dass …?", "هل أنت متأكد أن …؟"],
    ["Das kann ich nicht genau sagen", "لا أستطيع أن أقول بالضبط"],
    ["Ich schätze, …", "أقدّر أن …"],
    ["über Schmerzen klagen", "يشتكي من ألم"]
  ],
  vocab: [
    ["der Zeuge, -n", "الشاهد"],
    ["der Unfall, Unfälle", "الحادث"],
    ["die Ampel, -n", "الإشارة الضوئية"],
    ["der Kleinwagen", "السيارة الصغيرة"],
    ["der Lieferwagen", "شاحنة التوصيل"],
    ["der Fußgänger, -", "المشاة"],
    ["die Aussage, -n", "الإفادة"],
    ["die Personalien (Pl.)", "البيانات الشخصية"]
  ],
  tip: "كشاهد: قل فقط ما رأيته فعلاً. إذا لم تكن متأكداً قل: «Das kann ich nicht genau sagen» — هذا أفضل من التخمين. «Ich schätze …» = أقدّر …",
  quiz: [
    { q: "Wo stand Herr Ziad?", qa: "أين كان واقفاً؟", o: ["Im Auto", "An der Ampel", "Im Geschäft"], a: 1, e: "«an der Ampel»." },
    { q: "Welches Auto ist bei Rot gefahren?", qa: "أي سيارة عبرت الإشارة الحمراء؟", o: ["Der rote Kleinwagen", "Der weiße Lieferwagen", "Ein Bus"], a: 1, e: "هذا ما قاله الشاهد." },
    { q: "Weiß er die Geschwindigkeit genau?", qa: "هل يعرف السرعة بالضبط؟", o: ["Ja, 80 km/h", "Nein, er schätzt nur", "Ja, 30 km/h"], a: 1, e: "«Das kann ich nicht genau sagen»." },
    { q: "Wo hatte die Fahrerin Schmerzen?", qa: "أين كان ألمها؟", o: ["Im Bein", "Im Nacken", "Im Bauch"], a: 1, e: "«Schmerzen im Nacken»." },
    { q: "Was braucht der Polizist noch von ihm? (seine …)", qa: "ماذا يحتاج الشرطي؟", t: 1, a: ["personalien", "seine personalien", "die personalien"], s: "Seine Personalien.", e: "البيانات الشخصية." }
  ]
},
{
  id: "int29", col: "int", level: 3, topic: "polizei",
  title: "Geblitzt: Der Anhörungsbogen", title_ar: "تم التصوير بالرادار: استمارة الاستماع",
  setting_ar: "وصلت السيد أنور رسالة «Anhörungsbogen» لأنه صُوّر وهو يتجاوز السرعة. يسأل في مكتب النظام العام ماذا يعني ذلك.",
  speakers: { A: { name: "Herr Anwar", role: "سائق", g: "m" }, B: { name: "Frau Seidel", role: "موظفة في Bußgeldstelle", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ich habe diesen Brief bekommen, einen Anhörungsbogen. | Ich verstehe nicht genau, was ich machen soll.", "نهارك سعيد. | وصلتني هذه الرسالة، استمارة استماع. | لا أفهم بالضبط ماذا يجب أن أفعل."],
    ["B", "Ich erkläre es Ihnen. | Ihr Auto wurde in einer 50er-Zone mit 68 Kilometern pro Stunde geblitzt. | Wir wollen wissen, wer gefahren ist.", "سأشرح لك. | سيارتك صُوّرت في منطقة سرعتها 50 بسرعة 68 كيلومتراً في الساعة. | نريد أن نعرف من كان يقود."],
    ["A", "Ich bin selbst gefahren. | Das Foto zeigt mich.", "أنا من كان يقود. | الصورة تظهرني."],
    ["B", "Dann füllen Sie bitte die Angaben zur Person aus. | Diese Angaben sind Pflicht.", "إذن املأ من فضلك البيانات الشخصية. | هذه البيانات إلزامية."],
    ["A", "Und muss ich auch etwas zum Vorwurf schreiben?", "وهل يجب أن أكتب شيئاً عن التهمة أيضاً؟"],
    ["B", "Nein, Angaben zur Sache sind freiwillig. | Sie können etwas erklären, müssen aber nicht.", "لا، البيانات عن الواقعة طوعية. | يمكنك أن تشرح شيئاً، لكنك لست مجبراً."],
    ["A", "Was passiert danach?", "ماذا يحدث بعد ذلك؟"],
    ["B", "Danach bekommen Sie einen Bußgeldbescheid. | Wie hoch das Bußgeld ist und ob es Punkte gibt, steht im Bußgeldkatalog.", "بعدها يصلك قرار الغرامة. | قيمة الغرامة وإن كانت هناك نقاط مكتوبة في كتالوج الغرامات."],
    ["A", "Bekomme ich ein Fahrverbot?", "هل سأُمنع من القيادة؟"],
    ["B", "Das kann ich Ihnen jetzt nicht verbindlich sagen. | Sie sind aber noch in der Probezeit, oder? | Dann kann es zusätzlich ein Aufbauseminar geben.", "لا أستطيع أن أقول لك ذلك الآن بشكل ملزم. | لكنك ما زلت في فترة التجربة للرخصة، صحيح؟ | عندها قد تكون هناك أيضاً دورة تأهيلية."],
    ["A", "Oh je. | Ab jetzt fahre ich vorsichtiger.", "يا إلهي. | من الآن سأقود بحذر أكثر."],
    ["B", "Das ist die beste Entscheidung. | Schicken Sie den Bogen bitte innerhalb der Frist zurück.", "هذا أفضل قرار. | أرسل الاستمارة من فضلك ضمن المهلة."]
  ],
  phrases: [
    ["Ich verstehe nicht genau, was ich machen soll", "لا أفهم بالضبط ماذا أفعل"],
    ["Ich erkläre es Ihnen", "سأشرح لك"],
    ["Wir wollen wissen, wer gefahren ist", "نريد أن نعرف من كان يقود"],
    ["Diese Angaben sind Pflicht", "هذه البيانات إلزامية"],
    ["Angaben zur Sache sind freiwillig", "البيانات عن الواقعة طوعية"],
    ["Das kann ich nicht verbindlich sagen", "لا أستطيع أن أقول ذلك بشكل ملزم"],
    ["Ab jetzt fahre ich vorsichtiger", "من الآن أقود بحذر أكثر"],
    ["innerhalb der Frist", "ضمن المهلة"]
  ],
  vocab: [
    ["blitzen (geblitzt)", "يصوّر بالرادار"],
    ["der Anhörungsbogen", "استمارة الاستماع"],
    ["der Vorwurf, Vorwürfe", "التهمة / المؤاخذة"],
    ["der Bußgeldbescheid", "قرار الغرامة"],
    ["der Bußgeldkatalog", "كتالوج الغرامات"],
    ["der Punkt, -e (in Flensburg)", "النقطة (في سجل المخالفات)"],
    ["das Fahrverbot", "المنع من القيادة"],
    ["das Aufbauseminar", "الدورة التأهيلية (للسائقين الجدد)"]
  ],
  tip: "في استمارة الاستماع: البيانات الشخصية إلزامية، أما الكلام عن المخالفة فطوعي. الغرامات والنقاط تتغير — تحقق دائماً من الكتالوج الرسمي الحالي. في فترة التجربة (Probezeit) تكون العواقب أشد.",
  quiz: [
    { q: "Wie schnell ist Herr Anwar gefahren?", qa: "بأي سرعة قاد؟", o: ["50 km/h", "68 km/h", "86 km/h"], a: 1, e: "«mit 68 Kilometern pro Stunde»." },
    { q: "Welche Angaben sind Pflicht?", qa: "أي بيانات إلزامية؟", o: ["Zur Sache", "Zur Person", "Keine"], a: 1, e: "«Angaben zur Person … Pflicht»." },
    { q: "Wo steht die Höhe des Bußgelds?", qa: "أين قيمة الغرامة؟", o: ["Im Pass", "Im Bußgeldkatalog", "Im Mietvertrag"], a: 1, e: "«im Bußgeldkatalog»." },
    { q: "Was kann es in der Probezeit zusätzlich geben?", qa: "ماذا قد يكون إضافياً في فترة التجربة؟", o: ["Einen Preis", "Ein Aufbauseminar", "Ein neues Auto"], a: 1, e: "«ein Aufbauseminar»." },
    { q: "Wie heißt der Brief, den er bekommen hat? (der …)", qa: "ما اسم الرسالة؟", t: 1, a: ["anhörungsbogen", "der anhörungsbogen", "anhoerungsbogen"], s: "Der Anhörungsbogen.", e: "استمارة الاستماع." }
  ]
},
{
  id: "int30", col: "int", level: 2, topic: "polizei",
  title: "Ausweiskontrolle am Bahnhof", title_ar: "تفتيش الهويات في المحطة",
  setting_ar: "في محطة دويسبورغ الرئيسية تطلب الشرطة الاتحادية من السيد يحيى إبراز هويته. يبقى هادئاً ويسأل بأدب عن السبب.",
  speakers: { A: { name: "Bundespolizist Hahn", role: "شرطي اتحادي", g: "m" }, B: { name: "Herr Yahya", role: "مسافر", g: "m" } },
  lines: [
    ["A", "Guten Tag, Bundespolizei. | Ausweiskontrolle. | Können Sie sich bitte ausweisen?", "نهارك سعيد، الشرطة الاتحادية. | تفتيش هويات. | هل يمكنك أن تبرز هويتك من فضلك؟"],
    ["B", "Guten Tag. | Ja, einen Moment, ich hole meinen Aufenthaltstitel aus der Tasche.", "نهارك سعيد. | نعم، لحظة، سأخرج وثيقة إقامتي من الحقيبة."],
    ["A", "Danke. | Wohin sind Sie unterwegs?", "شكراً. | إلى أين أنت ذاهب؟"],
    ["B", "Nach Wesel, nach Hause. | Ich war bei meinem Bruder in Köln. | Darf ich fragen, warum Sie gerade mich kontrollieren?", "إلى فيزل، إلى البيت. | كنت عند أخي في كولونيا. | هل يمكنني أن أسأل لماذا تفتشني أنا بالذات؟"],
    ["A", "Wir kontrollieren heute stichprobenartig hier im Bahnhof. | Das betrifft viele Reisende.", "نحن نفتش اليوم بشكل عشوائي هنا في المحطة. | وهذا يشمل مسافرين كثيرين."],
    ["B", "Verstehe. | Danke für die Erklärung.", "فهمت. | شكراً على التوضيح."],
    ["A", "Ihr Dokument ist gültig. | Ich gleiche nur kurz die Daten ab.", "وثيقتك سارية. | سأطابق البيانات فقط بسرعة."],
    ["B", "Kein Problem. | Mein Zug fährt in zehn Minuten.", "لا مشكلة. | قطاري يغادر بعد عشر دقائق."],
    ["A", "Das schaffen Sie. | So, alles in Ordnung. | Hier ist Ihr Dokument zurück. | Gute Fahrt!", "ستلحق به. | هكذا، كل شيء على ما يرام. | تفضّل وثيقتك. | رحلة موفقة!"],
    ["B", "Danke, Ihnen auch einen schönen Tag.", "شكراً، ولك أيضاً يوماً جميلاً."]
  ],
  phrases: [
    ["Können Sie sich ausweisen?", "هل يمكنك إبراز هويتك؟"],
    ["Wohin sind Sie unterwegs?", "إلى أين أنت ذاهب؟"],
    ["Darf ich fragen, warum …?", "هل يمكنني أن أسأل لماذا …؟"],
    ["Das betrifft viele Reisende", "هذا يشمل مسافرين كثيرين"],
    ["Danke für die Erklärung", "شكراً على التوضيح"],
    ["Ich gleiche die Daten ab", "أطابق البيانات"],
    ["Das schaffen Sie", "ستلحق / ستنجح"],
    ["Ihnen auch einen schönen Tag", "ولك أيضاً يوماً جميلاً"]
  ],
  vocab: [
    ["die Bundespolizei", "الشرطة الاتحادية"],
    ["die Ausweiskontrolle", "تفتيش الهويات"],
    ["sich ausweisen", "يبرز هويته"],
    ["unterwegs", "في الطريق"],
    ["stichprobenartig", "بشكل عشوائي (عينات)"],
    ["der Reisende, -n", "المسافر"],
    ["gültig", "ساري المفعول"]
  ],
  tip: "كأجنبي يجب أن تحمل جوازك أو وثيقة إقامتك وأن تبرزها عند الطلب. ابقَ هادئاً، ويمكنك أن تسأل بأدب: «Darf ich fragen, warum?» إذا شعرت بمعاملة غير عادلة، دوّن اسم الشرطي أو رقمه واطلب استشارة لاحقاً.",
  quiz: [
    { q: "Wer kontrolliert Herrn Yahya?", qa: "من يفتشه؟", o: ["Der Zoll", "Die Bundespolizei", "Das Ordnungsamt"], a: 1, e: "«Bundespolizei»." },
    { q: "Woher kommt er?", qa: "من أين جاء؟", o: ["Aus Düsseldorf", "Aus Köln, von seinem Bruder", "Aus Essen"], a: 1, e: "«bei meinem Bruder in Köln»." },
    { q: "Warum wird er kontrolliert?", qa: "لماذا يُفتَّش؟", o: ["Er hat etwas gestohlen", "Stichprobenartige Kontrolle", "Sein Ticket fehlt"], a: 1, e: "«stichprobenartig»." },
    { q: "Ist sein Dokument gültig?", qa: "هل وثيقته سارية؟", o: ["Nein", "Ja", "Das weiß man nicht"], a: 1, e: "«Ihr Dokument ist gültig»." },
    { q: "Wann fährt sein Zug? (in … Minuten)", qa: "متى قطاره؟", t: 1, a: ["zehn", "10", "in zehn minuten"], s: "in zehn Minuten", e: "«in zehn Minuten»." }
  ]
},
{
  id: "int31", col: "int", level: 2, topic: "schule",
  title: "Elternsprechtag", title_ar: "يوم لقاء الأهل بالمعلمين",
  setting_ar: "السيد بلال يتحدث مع معلمة ابنته (الصف الرابع) في يوم لقاء الأهل. الموضوع: التوصية للمدرسة الثانوية.",
  speakers: { A: { name: "Frau Lehmann", role: "معلمة الصف", g: "f" }, B: { name: "Herr Bilal", role: "أب", g: "m" } },
  lines: [
    ["A", "Schön, dass Sie gekommen sind, Herr Bilal. | Ich möchte mit Ihnen über Lina sprechen.", "جميل أنك أتيت يا سيد بلال. | أريد أن أتحدث معك عن لينا."],
    ["B", "Gern. | Wie geht es ihr in der Schule?", "بكل سرور. | كيف حالها في المدرسة؟"],
    ["A", "Lina ist sehr fleißig und hilfsbereit. | In Mathe ist sie eine der Besten in der Klasse.", "لينا مجتهدة جداً وتحب المساعدة. | في الرياضيات هي من أفضل التلاميذ في الصف."],
    ["B", "Das freut mich sehr! | Und in Deutsch?", "هذا يسعدني جداً! | وفي الألمانية؟"],
    ["A", "Beim Lesen hat sie große Fortschritte gemacht. | Beim Schreiben macht sie noch einige Rechtschreibfehler.", "في القراءة أحرزت تقدماً كبيراً. | في الكتابة ما زالت ترتكب بعض الأخطاء الإملائية."],
    ["B", "Wie können wir sie zu Hause unterstützen?", "كيف يمكننا أن ندعمها في البيت؟"],
    ["A", "Lassen Sie sie jeden Tag eine Viertelstunde laut lesen. | Und die Stadtbibliothek hat tolle Kinderbücher, kostenlos für Kinder.", "دعوها تقرأ بصوت عالٍ ربع ساعة كل يوم. | ومكتبة المدينة فيها كتب أطفال رائعة، مجانية للأطفال."],
    ["B", "Das machen wir. | Was ist mit der weiterführenden Schule? | Wir wissen nicht, welche Schule die richtige ist.", "سنفعل ذلك. | وماذا عن المدرسة الثانوية؟ | لا نعرف أي مدرسة هي المناسبة."],
    ["A", "Ich empfehle für Lina die Realschule oder die Gesamtschule. | Mit guten Leistungen kann sie später auch Abitur machen.", "أوصي للينا بالمدرسة الإعدادية Realschule أو المدرسة الشاملة. | مع نتائج جيدة يمكنها لاحقاً أن تحصل على الثانوية العامة (Abitur)."],
    ["B", "Und wer entscheidet am Ende?", "ومن يقرر في النهاية؟"],
    ["A", "In NRW entscheiden die Eltern. | Die Empfehlung ist nur eine Beratung. | Besuchen Sie am besten die Tage der offenen Tür.", "في NRW يقرر الأهل. | التوصية مجرد استشارة. | الأفضل أن تزوروا أيام الأبواب المفتوحة."]
  ],
  phrases: [
    ["Schön, dass Sie gekommen sind", "جميل أنك أتيت"],
    ["Wie geht es ihr in der Schule?", "كيف حالها في المدرسة؟"],
    ["eine der Besten in der Klasse", "من أفضل التلاميذ في الصف"],
    ["große Fortschritte machen", "إحراز تقدم كبير"],
    ["Wie können wir sie unterstützen?", "كيف ندعمها؟"],
    ["eine Viertelstunde laut lesen", "القراءة بصوت عالٍ ربع ساعة"],
    ["Wer entscheidet am Ende?", "من يقرر في النهاية؟"],
    ["die Tage der offenen Tür", "أيام الأبواب المفتوحة"]
  ],
  vocab: [
    ["der Elternsprechtag", "يوم لقاء الأهل"],
    ["fleißig", "مجتهد"],
    ["hilfsbereit", "يحب المساعدة"],
    ["der Fortschritt, -e", "التقدم"],
    ["der Rechtschreibfehler, -", "الخطأ الإملائي"],
    ["die weiterführende Schule", "المدرسة الثانوية (بعد الابتدائية)"],
    ["die Gesamtschule", "المدرسة الشاملة"],
    ["die Empfehlung", "التوصية"]
  ],
  tip: "بعد الصف الرابع يختار الأهل في NRW المدرسة الثانوية. التوصية من المعلمة مهمة لكنها غير ملزمة هناك. زوروا أيام الأبواب المفتوحة واسألوا عن الدعم اللغوي.",
  quiz: [
    { q: "In welchem Fach ist Lina sehr gut?", qa: "في أي مادة لينا ممتازة؟", o: ["Sport", "Mathe", "Musik"], a: 1, e: "«In Mathe ist sie eine der Besten»." },
    { q: "Was soll Lina zu Hause machen?", qa: "ماذا تفعل في البيت؟", o: ["Fernsehen", "Jeden Tag laut lesen", "Mehr Mathe"], a: 1, e: "«eine Viertelstunde laut lesen»." },
    { q: "Welche Schulen empfiehlt die Lehrerin?", qa: "أي مدارس توصي؟", o: ["Nur Hauptschule", "Realschule oder Gesamtschule", "Nur Gymnasium"], a: 1, e: "هذا ما قالته." },
    { q: "Wer entscheidet in NRW?", qa: "من يقرر في NRW؟", o: ["Die Lehrerin", "Die Eltern", "Die Stadt"], a: 1, e: "«In NRW entscheiden die Eltern»." },
    { q: "Wo gibt es kostenlose Kinderbücher? (die …)", qa: "أين الكتب المجانية؟", t: 1, a: ["stadtbibliothek", "die stadtbibliothek", "bibliothek"], s: "Die Stadtbibliothek.", e: "مكتبة المدينة." }
  ]
},
{
  id: "int32", col: "int", level: 1, topic: "schule",
  title: "Eingewöhnung in der Kita", title_ar: "فترة التعوّد في الروضة",
  setting_ar: "ابن السيدة إسراء (سنة ونصف) يبدأ في الروضة. المربية تشرح كيف تسير فترة التعوّد.",
  speakers: { A: { name: "Frau Jansen", role: "مربية", g: "f" }, B: { name: "Frau Israa", role: "أم", g: "f" } },
  lines: [
    ["A", "Herzlich willkommen, Frau Israa, und hallo, kleiner Adam!", "أهلاً وسهلاً يا سيدة إسراء، ومرحباً يا آدم الصغير!"],
    ["B", "Hallo. | Adam ist ein bisschen schüchtern. | Er war noch nie ohne mich.", "مرحباً. | آدم خجول قليلاً. | لم يكن أبداً بدوني."],
    ["A", "Das ist ganz normal. | Deshalb machen wir eine Eingewöhnung. | In den ersten Tagen bleiben Sie die ganze Zeit dabei.", "هذا طبيعي تماماً. | لذلك نقوم بفترة تعوّد. | في الأيام الأولى تبقين معه طوال الوقت."],
    ["B", "Wie lange dauert das?", "كم يستغرق ذلك؟"],
    ["A", "Meistens zwei bis vier Wochen. | Das hängt von Adam ab.", "غالباً من أسبوعين إلى أربعة. | يتوقف ذلك على آدم."],
    ["B", "Und wann gehe ich das erste Mal weg?", "ومتى أذهب أول مرة؟"],
    ["A", "Vielleicht am vierten Tag, nur für zehn Minuten. | Verabschieden Sie sich bitte immer kurz und klar, nicht heimlich gehen.", "ربما في اليوم الرابع، لعشر دقائق فقط. | ودّعيه دائماً من فضلك بشكل قصير وواضح، لا تذهبي خفية."],
    ["B", "Okay. | Was soll ich mitbringen?", "حسناً. | ماذا يجب أن أحضر؟"],
    ["A", "Wechselkleidung, Windeln, Hausschuhe und gern ein Kuscheltier von zu Hause.", "ملابس احتياطية، وحفاضات، وخفاً، ويُستحسن دمية محبوبة من البيت."],
    ["B", "Er isst kein Schweinefleisch. | Ist das ein Problem?", "هو لا يأكل لحم الخنزير. | هل هذه مشكلة؟"],
    ["A", "Überhaupt nicht. | Das notieren wir, und es gibt immer eine Alternative.", "أبداً. | نسجل ذلك، ويوجد دائماً بديل."]
  ],
  phrases: [
    ["Er ist ein bisschen schüchtern", "هو خجول قليلاً"],
    ["Er war noch nie ohne mich", "لم يكن أبداً بدوني"],
    ["Das ist ganz normal", "هذا طبيعي تماماً"],
    ["Sie bleiben die ganze Zeit dabei", "تبقين معه طوال الوقت"],
    ["Das hängt von Adam ab", "يتوقف على آدم"],
    ["nicht heimlich gehen", "لا تذهبي خفية"],
    ["Was soll ich mitbringen?", "ماذا أحضر؟"],
    ["Überhaupt nicht", "أبداً / إطلاقاً"]
  ],
  vocab: [
    ["die Eingewöhnung", "فترة التعوّد"],
    ["schüchtern", "خجول"],
    ["sich verabschieden", "يودّع"],
    ["heimlich", "خفية / سراً"],
    ["die Wechselkleidung", "الملابس الاحتياطية"],
    ["die Windel, -n", "الحفاضة"],
    ["das Kuscheltier", "الدمية المحبوبة"],
    ["die Alternative", "البديل"]
  ],
  tip: "الوداع القصير والواضح أفضل للطفل من الذهاب خفية. وأخبري الروضة بالحساسيات أو أمور الطعام الدينية — هذا عادي جداً.",
  quiz: [
    { q: "Wie alt ist Adam ungefähr?", qa: "كم عمر آدم تقريباً؟", o: ["Ein halbes Jahr", "Anderthalb Jahre", "Drei Jahre"], a: 1, e: "في المقدمة: سنة ونصف." },
    { q: "Wie lange dauert die Eingewöhnung meistens?", qa: "كم تستغرق غالباً؟", o: ["Ein Tag", "Zwei bis vier Wochen", "Drei Monate"], a: 1, e: "هذا ما قالته المربية." },
    { q: "Wie soll sich die Mutter verabschieden?", qa: "كيف تودّع الأم؟", o: ["Heimlich", "Kurz und klar", "Gar nicht"], a: 1, e: "«kurz und klar»." },
    { q: "Was soll sie NICHT unbedingt mitbringen?", qa: "ماذا ليس في القائمة؟", o: ["Windeln", "Hausschuhe", "Einen Fernseher"], a: 2, e: "القائمة: ملابس، حفاضات، خف، دمية." },
    { q: "Was darf Adam von zu Hause mitbringen? (ein …)", qa: "ماذا يحضر من البيت؟", t: 1, a: ["kuscheltier", "ein kuscheltier"], s: "Ein Kuscheltier.", e: "الدمية المحبوبة." }
  ]
},
{
  id: "int33", col: "int", level: 3, topic: "schule",
  title: "Gespräch mit der Schulsozialarbeiterin", title_ar: "حديث مع الأخصائية الاجتماعية في المدرسة",
  setting_ar: "ابن السيدة وفاء (12 سنة) يتعرض للمضايقة في المدرسة. تتحدث مع الأخصائية الاجتماعية في المدرسة.",
  speakers: { A: { name: "Frau Wafaa", role: "أم", g: "f" }, B: { name: "Frau Pohl", role: "أخصائية اجتماعية مدرسية", g: "f" } },
  lines: [
    ["A", "Ich mache mir große Sorgen um meinen Sohn Ali. | Er will morgens nicht mehr zur Schule gehen.", "أنا قلقة جداً على ابني علي. | لم يعد يريد الذهاب إلى المدرسة صباحاً."],
    ["B", "Danke, dass Sie gekommen sind. | Hat er Ihnen erzählt, was los ist?", "شكراً لأنك أتيت. | هل حكى لك ماذا يحدث؟"],
    ["A", "Ein paar Jungen aus der Klasse lachen ihn aus und schreiben gemeine Sachen in der Klassengruppe im Handy.", "بعض الأولاد في الصف يسخرون منه ويكتبون أشياء مؤذية في مجموعة الصف على الهاتف."],
    ["B", "Das klingt nach Mobbing, auch Cybermobbing. | Das nehmen wir sehr ernst. | Haben Sie Screenshots von den Nachrichten?", "يبدو هذا تنمّراً، وتنمّراً إلكترونياً أيضاً. | نحن نأخذ ذلك بجدية كبيرة. | هل عندك لقطات شاشة للرسائل؟"],
    ["A", "Ja, ich habe sie gespeichert. | Soll ich die Eltern der Jungen anrufen?", "نعم، حفظتها. | هل أتصل بأهالي الأولاد؟"],
    ["B", "Ich würde Ihnen davon abraten, das kann die Situation verschärfen. | Besser ist, wenn wir als Schule das Gespräch führen.", "أنصحك بعدم فعل ذلك، فقد يزيد الموقف سوءاً. | الأفضل أن نتولى نحن كمدرسة الحديث."],
    ["A", "Was werden Sie konkret tun?", "ماذا ستفعلون بالتحديد؟"],
    ["B", "Zuerst spreche ich allein mit Ali. | Dann informiere ich die Klassenlehrerin, und wir sprechen mit den beteiligten Schülern. | Bei Bedarf gibt es auch ein Gespräch mit allen Eltern.", "أولاً أتكلم مع علي وحده. | ثم أبلغ معلمة الصف، ونتكلم مع التلاميذ المعنيين. | وعند الحاجة يوجد أيضاً لقاء مع كل الأهالي."],
    ["A", "Und wenn es nicht aufhört?", "وإذا لم يتوقف؟"],
    ["B", "Dann gibt es weitere Maßnahmen, bis hin zu Ordnungsmaßnahmen der Schule. | Bei Bedrohungen kann man auch die Polizei einschalten.", "عندها توجد إجراءات أخرى، تصل إلى إجراءات تأديبية من المدرسة. | وفي حالة التهديد يمكن أيضاً إشراك الشرطة."],
    ["A", "Danke. | Ich fühle mich nicht mehr so allein damit.", "شكراً. | لم أعد أشعر أنني وحيدة في هذا الأمر."]
  ],
  phrases: [
    ["Ich mache mir Sorgen um …", "أنا قلق على …"],
    ["Was ist los?", "ماذا يحدث؟"],
    ["jemanden auslachen", "يسخر من أحد"],
    ["Das klingt nach …", "يبدو هذا …"],
    ["Das nehmen wir sehr ernst", "نأخذ ذلك بجدية كبيرة"],
    ["Ich würde Ihnen davon abraten", "أنصحك بعدم فعل ذلك"],
    ["die Situation verschärfen", "يزيد الموقف سوءاً"],
    ["bei Bedarf", "عند الحاجة"]
  ],
  vocab: [
    ["die Schulsozialarbeiterin", "الأخصائية الاجتماعية المدرسية"],
    ["das Mobbing", "التنمر"],
    ["das Cybermobbing", "التنمر الإلكتروني"],
    ["gemein", "مؤذٍ / لئيم"],
    ["der Screenshot, -s", "لقطة الشاشة"],
    ["beteiligt", "معني / مشارك"],
    ["die Ordnungsmaßnahme, -n", "الإجراء التأديبي"],
    ["die Bedrohung, -en", "التهديد"]
  ],
  tip: "عند التنمر: احفظ الأدلة (لقطات شاشة)، وتكلم مع المدرسة، ولا تواجه الأهالي الآخرين وحدك. «Ich mache mir Sorgen um …» عبارة مهمة لكل حديث مع المدرسة أو الطبيب.",
  quiz: [
    { q: "Wie heißt der Sohn?", qa: "ما اسم الابن؟", o: ["Omar", "Ali", "Adam"], a: 1, e: "«meinen Sohn Ali»." },
    { q: "Wo schreiben die Jungen gemeine Sachen?", qa: "أين يكتبون الأشياء المؤذية؟", o: ["An die Tafel", "In der Klassengruppe im Handy", "In Briefe"], a: 1, e: "هذا ما قالته الأم." },
    { q: "Was rät die Sozialarbeiterin zu den Eltern der Jungen?", qa: "بماذا تنصح بخصوص الأهالي؟", o: ["Sofort anrufen", "Nicht selbst anrufen", "Einen Brief schreiben"], a: 1, e: "«Ich würde Ihnen davon abraten»." },
    { q: "Mit wem spricht sie zuerst?", qa: "مع من تتكلم أولاً؟", o: ["Mit der Polizei", "Mit Ali allein", "Mit dem Direktor"], a: 1, e: "«Zuerst spreche ich allein mit Ali»." },
    { q: "Was hat die Mutter gespeichert?", qa: "ماذا حفظت الأم؟", t: 1, a: ["screenshots", "die screenshots", "screenshot"], s: "Screenshots", e: "لقطات الشاشة." }
  ]
},
{
  id: "int34", col: "int", level: 1, topic: "schule",
  title: "Das Kind in der Schule krankmelden", title_ar: "الإبلاغ عن مرض الطفل للمدرسة",
  setting_ar: "ابنة السيد جمال مريضة. يتصل صباحاً بسكرتارية المدرسة.",
  speakers: { A: { name: "Frau Kurz", role: "سكرتيرة المدرسة", g: "f" }, B: { name: "Herr Jamal", role: "أب", g: "m" } },
  lines: [
    ["A", "Gesamtschule Wesel, Kurz am Apparat, guten Morgen.", "المدرسة الشاملة في فيزل، كورتس على الخط، صباح الخير."],
    ["B", "Guten Morgen, hier ist Jamal. | Ich möchte meine Tochter Sara krankmelden. | Sie ist in der Klasse 6b.", "صباح الخير، هنا جمال. | أريد أن أبلغ عن مرض ابنتي سارة. | هي في الصف 6b."],
    ["A", "Gute Besserung an Sara. | Was hat sie denn?", "الشفاء لسارة. | ما بها؟"],
    ["B", "Sie hat Bauchschmerzen und hat sich in der Nacht übergeben.", "عندها ألم في البطن وتقيأت في الليل."],
    ["A", "Oh, die arme. | Wie lange bleibt sie voraussichtlich zu Hause?", "أوه، المسكينة. | كم ستبقى في البيت على الأرجح؟"],
    ["B", "Ich denke, heute und morgen. | Ich melde mich, wenn es länger dauert.", "أعتقد اليوم وغداً. | سأتصل إذا طالت المدة."],
    ["A", "Gut. | Bitte geben Sie ihr eine schriftliche Entschuldigung mit, wenn sie wiederkommt.", "جيد. | أعطها من فضلك عذراً مكتوباً عندما تعود."],
    ["B", "Reicht ein Zettel von mir oder braucht sie ein Attest vom Arzt?", "هل تكفي ورقة مني أم تحتاج شهادة طبية من الطبيب؟"],
    ["A", "Bei ein paar Tagen reicht Ihre Entschuldigung. | Bei längerer Krankheit oder vor Klassenarbeiten kann die Schule ein Attest verlangen.", "لبضعة أيام يكفي عذرك. | في المرض الأطول أو قبل الامتحانات الصفية قد تطلب المدرسة شهادة طبية."],
    ["B", "Morgen schreibt sie eine Mathearbeit. | Was passiert dann?", "غداً عندها امتحان رياضيات. | ماذا يحدث عندها؟"],
    ["A", "Dann bringen Sie bitte ein Attest mit, dann darf sie die Arbeit nachschreiben. | Ich gebe der Klassenlehrerin Bescheid.", "إذن أحضر من فضلك شهادة طبية، عندها يُسمح لها بأن تعيد الامتحان لاحقاً. | سأبلغ معلمة الصف."]
  ],
  phrases: [
    ["Kurz am Apparat", "كورتس على الخط"],
    ["Ich möchte meine Tochter krankmelden", "أريد الإبلاغ عن مرض ابنتي"],
    ["Was hat sie denn?", "ما بها؟"],
    ["Sie hat sich übergeben", "تقيأت"],
    ["Wie lange bleibt sie voraussichtlich zu Hause?", "كم ستبقى في البيت على الأرجح؟"],
    ["Ich melde mich, wenn es länger dauert", "سأتصل إذا طالت المدة"],
    ["eine schriftliche Entschuldigung", "عذر مكتوب"],
    ["Ich gebe … Bescheid", "سأبلغ …"]
  ],
  vocab: [
    ["krankmelden", "يبلّغ عن المرض"],
    ["sich übergeben", "يتقيأ"],
    ["voraussichtlich", "على الأرجح / من المتوقع"],
    ["die Entschuldigung", "العذر (المكتوب)"],
    ["das Attest", "الشهادة الطبية"],
    ["die Klassenarbeit", "الامتحان الصفي"],
    ["nachschreiben", "يعيد الامتحان لاحقاً"]
  ],
  tip: "أبلغ المدرسة بالمرض في الصباح نفسه قبل بدء الدروس. وعند الامتحانات اسأل دائماً إن كانت المدرسة تحتاج «Attest». القواعد تختلف قليلاً بين المدارس.",
  quiz: [
    { q: "In welcher Klasse ist Sara?", qa: "في أي صف سارة؟", o: ["5a", "6b", "7c"], a: 1, e: "«Klasse 6b»." },
    { q: "Was hat Sara?", qa: "ما بها؟", o: ["Zahnschmerzen", "Bauchschmerzen und Erbrechen", "Fieber"], a: 1, e: "هذا ما قاله الأب." },
    { q: "Wann braucht man ein Attest?", qa: "متى تُحتاج الشهادة الطبية؟", o: ["Immer", "Bei längerer Krankheit oder vor Klassenarbeiten", "Nie"], a: 1, e: "هذا ما قالته السكرتيرة." },
    { q: "Was darf Sara mit Attest machen?", qa: "ماذا يُسمح لها مع الشهادة؟", o: ["Früher gehen", "Die Arbeit nachschreiben", "Ferien machen"], a: 1, e: "«die Arbeit nachschreiben»." },
    { q: "Was schreibt Sara morgen? (eine …)", qa: "ماذا عندها غداً؟", t: 1, a: ["mathearbeit", "eine mathearbeit"], s: "Eine Mathearbeit.", e: "امتحان رياضيات." }
  ]
},
{
  id: "int35", col: "int", level: 2, topic: "schule",
  title: "Fragen zur Klassenfahrt", title_ar: "أسئلة عن الرحلة المدرسية",
  setting_ar: "ابن السيدة منى سيذهب في رحلة مدرسية لثلاثة أيام. الأم عندها أسئلة وتتحدث مع المعلم.",
  speakers: { A: { name: "Frau Mona", role: "أم", g: "f" }, B: { name: "Herr Arnold", role: "معلم الصف", g: "m" } },
  lines: [
    ["A", "Herr Arnold, ich habe ein paar Fragen zur Klassenfahrt nach Xanten.", "سيد أرنولد، عندي بعض الأسئلة عن الرحلة المدرسية إلى كسانتن."],
    ["B", "Gern, fragen Sie.", "بكل سرور، اسألي."],
    ["A", "Wo schlafen die Kinder, und schlafen Jungen und Mädchen getrennt?", "أين ينام الأطفال، وهل ينام الأولاد والبنات بشكل منفصل؟"],
    ["B", "In einer Jugendherberge. | Jungen und Mädchen haben natürlich getrennte Zimmer, und wir Lehrkräfte sind immer dabei.", "في بيت شباب. | للأولاد والبنات طبعاً غرف منفصلة، ونحن المعلمين موجودون دائماً."],
    ["A", "Das beruhigt mich. | Und das Essen? | Mein Sohn isst halal.", "هذا يطمئنني. | والطعام؟ | ابني يأكل حلالاً."],
    ["B", "Das haben wir der Jugendherberge schon gemeldet. | Es gibt vegetarische Alternativen und kein Schweinefleisch für ihn.", "أبلغنا بيت الشباب بذلك. | توجد بدائل نباتية ولا لحم خنزير له."],
    ["A", "Danke. | Die Fahrt kostet 180 Euro. | Das ist für uns gerade sehr viel.", "شكراً. | الرحلة تكلف 180 يورو. | هذا كثير جداً علينا حالياً."],
    ["B", "Das verstehe ich. | Wenn Sie Grundsicherungsgeld, Wohngeld oder Kinderzuschlag bekommen, können Sie Bildung und Teilhabe beantragen. | Dann werden die Kosten übernommen.", "أفهم ذلك. | إذا كنتم تحصلون على Grundsicherungsgeld أو بدل السكن أو علاوة الأطفال، يمكنكم طلب مساعدات التعليم والمشاركة. | عندها تُتحمّل التكاليف."],
    ["A", "Wir bekommen Wohngeld. | Wo stelle ich den Antrag?", "نحن نحصل على بدل السكن. | أين أقدم الطلب؟"],
    ["B", "Bei der Stadt, im Bürgerbüro oder online. | Ich gebe Ihnen eine Bestätigung über die Kosten der Fahrt mit.", "في البلدية، في مكتب المواطنين أو عبر الإنترنت. | سأعطيك تأكيداً بتكاليف الرحلة."],
    ["A", "Super, vielen Dank für Ihre Hilfe!", "ممتاز، شكراً جزيلاً على مساعدتك!"]
  ],
  phrases: [
    ["ein paar Fragen zu …", "بعض الأسئلة عن …"],
    ["getrennte Zimmer", "غرف منفصلة"],
    ["Das beruhigt mich", "هذا يطمئنني"],
    ["Mein Sohn isst halal", "ابني يأكل حلالاً"],
    ["Das haben wir schon gemeldet", "أبلغنا بذلك"],
    ["Das ist für uns gerade sehr viel", "هذا كثير علينا حالياً"],
    ["Dann werden die Kosten übernommen", "عندها تُتحمّل التكاليف"],
    ["eine Bestätigung über die Kosten", "تأكيد بالتكاليف"]
  ],
  vocab: [
    ["die Klassenfahrt", "الرحلة المدرسية"],
    ["die Jugendherberge", "بيت الشباب"],
    ["getrennt", "منفصل"],
    ["die Lehrkraft, -kräfte", "المعلم / الكادر التعليمي"],
    ["vegetarisch", "نباتي"],
    ["Bildung und Teilhabe (BuT)", "التعليم والمشاركة"],
    ["die Bestätigung", "التأكيد"]
  ],
  tip: "الرحلات المدرسية مهمة للاندماج. إذا كان المال مشكلة فلا تمنع طفلك — اسأل عن «Bildung und Teilhabe». وأخبر المدرسة بأمور الطعام مبكراً.",
  quiz: [
    { q: "Wohin geht die Klassenfahrt?", qa: "إلى أين الرحلة؟", o: ["Köln", "Xanten", "Berlin"], a: 1, e: "«nach Xanten»." },
    { q: "Wo schlafen die Kinder?", qa: "أين ينامون؟", o: ["Im Hotel", "In einer Jugendherberge", "Im Zelt"], a: 1, e: "«In einer Jugendherberge»." },
    { q: "Was kostet die Fahrt?", qa: "كم تكلف؟", o: ["80 Euro", "180 Euro", "280 Euro"], a: 1, e: "«180 Euro»." },
    { q: "Welche Leistung bekommt die Familie?", qa: "أي مساعدة تحصل العائلة؟", o: ["Kinderzuschlag", "Wohngeld", "Grundsicherungsgeld"], a: 1, e: "«Wir bekommen Wohngeld»." },
    { q: "Was isst der Sohn?", qa: "ماذا يأكل الابن؟", t: 1, a: ["halal"], s: "halal", e: "«Mein Sohn isst halal»." }
  ]
},
{
  id: "int36", col: "int", level: 2, topic: "amt",
  title: "Es fehlen Unterlagen", title_ar: "أوراق ناقصة",
  setting_ar: "السيد مهند في موعد لتمديد إقامته في مكتب الأجانب. الموظفة تلاحظ أن بعض الأوراق ناقصة.",
  speakers: { A: { name: "Frau Brandes", role: "موظفة في مكتب الأجانب", g: "f" }, B: { name: "Herr Muhannad", role: "مُراجع", g: "m" } },
  lines: [
    ["A", "Guten Tag, Herr Muhannad. | Ich schaue mir Ihre Unterlagen an.", "نهارك سعيد يا سيد مهند. | سأنظر في أوراقك."],
    ["B", "Gern. | Ich hoffe, alles ist vollständig.", "بكل سرور. | أتمنى أن يكون كل شيء كاملاً."],
    ["A", "Leider fehlen noch zwei Dinge: | Ihre aktuelle Gehaltsabrechnung und der Nachweis über Ihre Krankenversicherung.", "للأسف ما زال ينقص شيئان: | كشف راتبك الحالي وإثبات تأمينك الصحي."],
    ["B", "Oh, die Gehaltsabrechnung habe ich auf dem Handy. | Kann ich sie Ihnen zeigen?", "أوه، كشف الراتب عندي على الهاتف. | هل يمكنني أن أريك إياه؟"],
    ["A", "Zeigen reicht leider nicht, wir brauchen eine Kopie für die Akte. | Sie können sie mir aber per E-Mail schicken.", "العرض للأسف لا يكفي، نحتاج نسخة للملف. | لكن يمكنك أن ترسلها لي بالبريد الإلكتروني."],
    ["B", "Das mache ich sofort. | Und die Bescheinigung von der Krankenkasse?", "سأفعل ذلك فوراً. | وشهادة شركة التأمين الصحي؟"],
    ["A", "Die können Sie bei Ihrer Krankenkasse anfordern, oft geht das online in der App.", "يمكنك أن تطلبها من شركة التأمين، وغالباً يمكن ذلك عبر الإنترنت في التطبيق."],
    ["B", "Bis wann muss ich sie nachreichen? | Meine Aufenthaltserlaubnis läuft nächste Woche ab.", "حتى متى يجب أن أقدمها لاحقاً؟ | إقامتي تنتهي الأسبوع القادم."],
    ["A", "Bitte innerhalb von 14 Tagen. | Weil Sie den Antrag rechtzeitig gestellt haben, bekommen Sie heute eine Fiktionsbescheinigung.", "من فضلك خلال 14 يوماً. | لأنك قدمت الطلب في الوقت المناسب، ستحصل اليوم على شهادة الاستمرار المؤقت."],
    ["B", "Darf ich damit weiter arbeiten?", "هل يُسمح لي بها أن أستمر في العمل؟"],
    ["A", "Ja, die bisherige Erlaubnis gilt weiter, bis wir entschieden haben. | Das steht auch auf der Bescheinigung.", "نعم، التصريح السابق يبقى سارياً حتى نقرر. | وهذا مكتوب أيضاً على الشهادة."],
    ["B", "Vielen Dank, dann schicke ich alles so schnell wie möglich.", "شكراً جزيلاً، إذن سأرسل كل شيء بأسرع ما يمكن."]
  ],
  phrases: [
    ["Ich schaue mir … an", "سأنظر في …"],
    ["Ich hoffe, alles ist vollständig", "أتمنى أن يكون كل شيء كاملاً"],
    ["Leider fehlen noch zwei Dinge", "للأسف ينقص شيئان"],
    ["Zeigen reicht leider nicht", "العرض للأسف لا يكفي"],
    ["Bis wann muss ich sie nachreichen?", "حتى متى أقدمها لاحقاً؟"],
    ["Meine Erlaubnis läuft ab", "إقامتي تنتهي"],
    ["rechtzeitig gestellt", "قُدّم في الوقت المناسب"],
    ["so schnell wie möglich", "بأسرع ما يمكن"]
  ],
  vocab: [
    ["vollständig", "كامل"],
    ["die Akte, -n", "الملف"],
    ["anfordern", "يطلب"],
    ["nachreichen", "يقدّم لاحقاً"],
    ["ablaufen", "ينتهي (صلاحية)"],
    ["die Fiktionsbescheinigung", "شهادة الاستمرار المؤقت"],
    ["bisherig", "السابق / الحالي حتى الآن"]
  ],
  tip: "قدّم طلب التمديد دائماً قبل انتهاء الإقامة! إذا قدمته في الوقت المناسب تحصل عادة على «Fiktionsbescheinigung». واسأل دائماً: «Bis wann muss ich das nachreichen?»",
  quiz: [
    { q: "Was fehlt?", qa: "ماذا ينقص؟", o: ["Pass und Foto", "Gehaltsabrechnung und Krankenversicherungsnachweis", "Mietvertrag"], a: 1, e: "هذا ما قالته الموظفة." },
    { q: "Reicht es, die Abrechnung auf dem Handy zu zeigen?", qa: "هل يكفي العرض على الهاتف؟", o: ["Ja", "Nein, man braucht eine Kopie", "Nur mit Stempel"], a: 1, e: "«Zeigen reicht leider nicht»." },
    { q: "Bis wann muss er die Papiere nachreichen?", qa: "حتى متى؟", o: ["3 Tage", "14 Tage", "3 Monate"], a: 1, e: "«innerhalb von 14 Tagen»." },
    { q: "Darf er mit der Fiktionsbescheinigung arbeiten?", qa: "هل يعمل بها؟", o: ["Nein", "Ja, die bisherige Erlaubnis gilt weiter", "Nur Minijob"], a: 1, e: "هذا ما قالته." },
    { q: "Was bekommt er heute? (eine …)", qa: "ماذا يحصل اليوم؟", t: 1, a: ["fiktionsbescheinigung", "eine fiktionsbescheinigung"], s: "Eine Fiktionsbescheinigung.", e: "شهادة الاستمرار المؤقت." }
  ]
},
{
  id: "int37", col: "int", level: 2, topic: "amt",
  title: "Einen Reiseausweis beantragen", title_ar: "طلب وثيقة سفر",
  setting_ar: "السيدة جنى لاجئة معترف بها وتريد زيارة أختها في هولندا. تطلب «وثيقة السفر للاجئين» في مكتب الأجانب.",
  speakers: { A: { name: "Frau Jana", role: "مُراجعة", g: "f" }, B: { name: "Herr Lorenz", role: "موظف في مكتب الأجانب", g: "m" } },
  lines: [
    ["A", "Guten Tag. | Ich möchte einen Reiseausweis beantragen. | Ich möchte meine Schwester in den Niederlanden besuchen.", "نهارك سعيد. | أريد أن أطلب وثيقة سفر. | أريد أن أزور أختي في هولندا."],
    ["B", "Guten Tag. | Sie sind als Flüchtling anerkannt?", "نهارك سعيد. | أنت معترف بك كلاجئة؟"],
    ["A", "Ja, hier ist mein Aufenthaltstitel.", "نعم، هذه وثيقة إقامتي."],
    ["B", "Gut. | Dann bekommen Sie den blauen Reiseausweis für Flüchtlinge. | Haben Sie ein biometrisches Passfoto dabei?", "جيد. | إذن تحصلين على وثيقة السفر الزرقاء للاجئين. | هل معك صورة شخصية بيومترية؟"],
    ["A", "Ja, hier.", "نعم، تفضّل."],
    ["B", "Ich nehme jetzt noch Ihre Fingerabdrücke. | Bitte legen Sie den linken Zeigefinger auf das Gerät.", "سآخذ الآن بصمات أصابعك. | ضعي من فضلك سبابتك اليسرى على الجهاز."],
    ["A", "So?", "هكذا؟"],
    ["B", "Ja, genau, und jetzt den rechten. | Die Gebühr bezahlen Sie bitte an der Kasse im Erdgeschoss.", "نعم، بالضبط، والآن اليمنى. | الرسوم ادفعيها من فضلك عند الصندوق في الطابق الأرضي."],
    ["A", "Wie lange dauert es, bis der Ausweis fertig ist?", "كم يستغرق حتى تجهز الوثيقة؟"],
    ["B", "Ungefähr vier bis sechs Wochen. | Sie bekommen eine SMS, wenn Sie ihn abholen können.", "تقريباً من أربعة إلى ستة أسابيع. | ستصلك رسالة نصية عندما يمكنك استلامها."],
    ["A", "Darf ich damit auch in mein Herkunftsland reisen?", "هل يُسمح لي بها أن أسافر إلى بلدي الأصلي؟"],
    ["B", "Nein, das ist ausdrücklich ausgeschlossen und steht auch im Ausweis. | Eine Reise dorthin kann Ihren Schutzstatus gefährden. | Lassen Sie sich im Zweifel beraten.", "لا، هذا مستثنى صراحة ومكتوب في الوثيقة أيضاً. | السفر إلى هناك قد يعرّض وضع الحماية للخطر. | عند الشك اطلبي استشارة."]
  ],
  phrases: [
    ["Ich möchte … besuchen", "أريد أن أزور …"],
    ["Sie sind als Flüchtling anerkannt?", "أنت معترف بك كلاجئ؟"],
    ["Haben Sie … dabei?", "هل معك …؟"],
    ["Bitte legen Sie … auf das Gerät", "ضع … على الجهاز"],
    ["Wie lange dauert es, bis …?", "كم يستغرق حتى …؟"],
    ["wenn Sie ihn abholen können", "عندما يمكنك استلامها"],
    ["Das ist ausdrücklich ausgeschlossen", "هذا مستثنى صراحة"],
    ["Lassen Sie sich im Zweifel beraten", "عند الشك اطلب استشارة"]
  ],
  vocab: [
    ["der Reiseausweis", "وثيقة السفر"],
    ["die Niederlande", "هولندا"],
    ["biometrisch", "بيومتري"],
    ["der Fingerabdruck, -abdrücke", "بصمة الإصبع"],
    ["der Zeigefinger", "السبابة"],
    ["die Gebühr, -en", "الرسوم"],
    ["das Herkunftsland", "البلد الأصلي"],
    ["der Schutzstatus", "وضع الحماية"]
  ],
  tip: "معلومة مهمة: وثيقة السفر للاجئين لا تصلح للسفر إلى البلد الأصلي، والسفر إليه قد يعرّض الحماية للخطر. اسأل دائماً استشارة قبل أي سفر غير واضح.",
  quiz: [
    { q: "Wen möchte Frau Jana besuchen?", qa: "من تريد أن تزور؟", o: ["Ihre Mutter", "Ihre Schwester", "Ihre Freundin"], a: 1, e: "«meine Schwester»." },
    { q: "Welche Farbe hat der Reiseausweis für Flüchtlinge?", qa: "ما لون الوثيقة؟", o: ["Rot", "Blau", "Grün"], a: 1, e: "«den blauen Reiseausweis»." },
    { q: "Wie lange dauert es?", qa: "كم يستغرق؟", o: ["Ein Tag", "Vier bis sechs Wochen", "Ein Jahr"], a: 1, e: "هذا ما قاله الموظف." },
    { q: "Darf sie in ihr Herkunftsland reisen?", qa: "هل تسافر إلى بلدها؟", o: ["Ja", "Nein", "Nur kurz"], a: 1, e: "«ausdrücklich ausgeschlossen»." },
    { q: "Wo bezahlt sie die Gebühr? (an der …)", qa: "أين تدفع الرسوم؟", t: 1, a: ["kasse", "an der kasse"], s: "An der Kasse.", e: "الصندوق." }
  ]
},
{
  id: "int38", col: "int", level: 2, topic: "familie",
  title: "Die Geburt beim Standesamt anmelden", title_ar: "تسجيل الولادة في مكتب الأحوال المدنية",
  setting_ar: "وُلدت ابنة السيد محمود قبل أربعة أيام. يذهب إلى مكتب الأحوال المدنية لتسجيل الولادة.",
  speakers: { A: { name: "Herr Mahmoud", role: "أب", g: "m" }, B: { name: "Frau Zimmermann", role: "موظفة في Standesamt", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Meine Tochter ist am Montag geboren. | Ich möchte die Geburt anmelden.", "نهارك سعيد. | ابنتي وُلدت يوم الإثنين. | أريد أن أسجل الولادة."],
    ["B", "Herzlichen Glückwunsch! | Das Krankenhaus hat uns die Geburt schon gemeldet. | Ich brauche jetzt noch Ihre Unterlagen.", "مبروك! | المستشفى أبلغنا بالولادة. | أحتاج الآن أوراقكم."],
    ["A", "Ich habe unsere Pässe, die Aufenthaltstitel und unsere Heiratsurkunde dabei.", "معي جوازاتنا، ووثائق الإقامة، وعقد زواجنا."],
    ["B", "Ist die Heiratsurkunde übersetzt?", "هل عقد الزواج مترجم؟"],
    ["A", "Ja, von einem vereidigten Übersetzer.", "نعم، من مترجم محلّف."],
    ["B", "Sehr gut. | Welchen Vornamen bekommt Ihre Tochter?", "ممتاز. | ما الاسم الأول لابنتك؟"],
    ["A", "Sie heißt Rima. | R-I-M-A.", "اسمها ريما. | R-I-M-A."],
    ["B", "Ein schöner Name. | Und welchen Familiennamen soll sie tragen?", "اسم جميل. | وأي اسم عائلة ستحمل؟"],
    ["A", "Meinen Familiennamen, Al-Hassan, mit Bindestrich.", "اسم عائلتي، Al-Hassan، مع شرطة."],
    ["B", "Gut, ich trage das so ein. | Sie bekommen mehrere Geburtsurkunden, eine davon für das Kindergeld und eine für die Krankenkasse.", "جيد، سأسجله هكذا. | ستحصلون على عدة شهادات ميلاد، واحدة لمخصصات الأطفال وواحدة لشركة التأمين الصحي."],
    ["A", "Muss ich die Tochter auch beim Bürgerbüro anmelden?", "هل يجب أن أسجل ابنتي في مكتب المواطنين أيضاً؟"],
    ["B", "Nein, das machen wir automatisch. | Aber denken Sie an die Ausländerbehörde, wegen eines Aufenthaltstitels für Ihre Tochter.", "لا، نحن نفعل ذلك تلقائياً. | لكن لا تنسَ مكتب الأجانب، من أجل وثيقة إقامة لابنتك."]
  ],
  phrases: [
    ["Meine Tochter ist am Montag geboren", "ابنتي وُلدت يوم الإثنين"],
    ["die Geburt anmelden", "تسجيل الولادة"],
    ["Herzlichen Glückwunsch!", "مبروك!"],
    ["Ist … übersetzt?", "هل … مترجم؟"],
    ["Welchen Vornamen bekommt sie?", "ما الاسم الأول لها؟"],
    ["mit Bindestrich", "مع شرطة"],
    ["Ich trage das so ein", "سأسجله هكذا"],
    ["Denken Sie an …", "لا تنسَ …"]
  ],
  vocab: [
    ["das Standesamt", "مكتب الأحوال المدنية"],
    ["die Geburt", "الولادة"],
    ["die Heiratsurkunde", "عقد الزواج / وثيقة الزواج"],
    ["der vereidigte Übersetzer", "المترجم المحلّف"],
    ["der Vorname, -n", "الاسم الأول"],
    ["der Familienname", "اسم العائلة"],
    ["die Geburtsurkunde", "شهادة الميلاد"],
    ["eintragen", "يسجّل"]
  ],
  tip: "الولادة تُسجّل خلال أسبوع في مكتب الأحوال المدنية (غالباً بمساعدة المستشفى). أحضر الأوراق المترجمة. بعدها: مخصصات الأطفال، التأمين الصحي، ومكتب الأجانب.",
  quiz: [
    { q: "Wann ist die Tochter geboren?", qa: "متى وُلدت؟", o: ["Am Freitag", "Am Montag", "Gestern"], a: 1, e: "«am Montag»." },
    { q: "Wer hat die Geburt schon gemeldet?", qa: "من أبلغ عن الولادة؟", o: ["Der Vater", "Das Krankenhaus", "Die Hebamme"], a: 1, e: "«Das Krankenhaus hat uns die Geburt schon gemeldet»." },
    { q: "Wie heißt die Tochter?", qa: "ما اسمها؟", o: ["Rana", "Rima", "Rasha"], a: 1, e: "«Sie heißt Rima»." },
    { q: "Wohin muss der Vater noch gehen?", qa: "إلى أين يجب أن يذهب أيضاً؟", o: ["Zum Bürgerbüro", "Zur Ausländerbehörde", "Zur Schule"], a: 1, e: "«denken Sie an die Ausländerbehörde»." },
    { q: "Buchstabieren Sie den Namen der Tochter.", qa: "تهجّى الاسم", t: 1, a: ["rima", "r-i-m-a"], s: "R-I-M-A", e: "Rima." }
  ]
},
{
  id: "int39", col: "int", level: 3, topic: "amt",
  title: "Heiraten in Deutschland: die Anmeldung", title_ar: "الزواج في ألمانيا: التسجيل",
  setting_ar: "السيد أيمن وخطيبته الألمانية يريدان الزواج في مكتب الأحوال المدنية. يسألان عن الأوراق المطلوبة.",
  speakers: { A: { name: "Herr Ayman", role: "خطيب", g: "m" }, B: { name: "Frau Hesse", role: "موظفة في Standesamt", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Meine Verlobte und ich möchten heiraten. | Was müssen wir dafür tun?", "نهارك سعيد. | خطيبتي وأنا نريد أن نتزوج. | ماذا يجب أن نفعل لذلك؟"],
    ["B", "Herzlichen Glückwunsch! | Zuerst melden Sie die Eheschließung bei uns an. | Ihre Verlobte ist Deutsche, Sie haben die syrische Staatsangehörigkeit, richtig?", "مبروك! | أولاً تسجلان الزواج عندنا. | خطيبتك ألمانية، وأنت تحمل الجنسية السورية، صحيح؟"],
    ["A", "Ja, genau.", "نعم، بالضبط."],
    ["B", "Dann ist es etwas aufwendiger. | Sie brauchen in der Regel ein Ehefähigkeitszeugnis oder eine Befreiung davon. | Die Befreiung beantragen wir für Sie beim Oberlandesgericht.", "إذن الأمر أكثر تعقيداً قليلاً. | تحتاج عادة شهادة أهلية للزواج أو إعفاء منها. | الإعفاء نطلبه لك من المحكمة الإقليمية العليا."],
    ["A", "Was heißt Ehefähigkeitszeugnis?", "ماذا تعني «شهادة أهلية الزواج»؟"],
    ["B", "Ein Dokument aus Ihrem Heimatland, das bestätigt, dass Sie heiraten dürfen, also zum Beispiel nicht schon verheiratet sind. | Wenn Ihr Land so etwas nicht ausstellt, kommt die Befreiung in Frage.", "وثيقة من بلدك تؤكد أنه يُسمح لك بالزواج، مثلاً أنك لست متزوجاً بالفعل. | إذا كان بلدك لا يصدر شيئاً كهذا، فالإعفاء هو الحل."],
    ["A", "Welche Unterlagen brauche ich noch?", "ما الأوراق الأخرى التي أحتاجها؟"],
    ["B", "Ihren Pass, die Geburtsurkunde mit Übersetzung und eine Meldebescheinigung mit Familienstand. | Ich gebe Ihnen eine Liste mit, weil es je nach Fall Unterschiede gibt.", "جوازك، وشهادة الميلاد مع ترجمة، وشهادة السكن مع الحالة الاجتماعية. | سأعطيك قائمة، لأنه توجد فروق حسب الحالة."],
    ["A", "Wie lange dauert das alles?", "كم يستغرق كل ذلك؟"],
    ["B", "Mit Befreiung oft einige Monate. | Planen Sie deshalb Ihren Hochzeitstermin nicht zu knapp.", "مع الإعفاء غالباً بضعة أشهر. | لذلك لا تحددا موعد الزفاف قريباً جداً."],
    ["A", "Danke für den Hinweis. | Dann sammeln wir zuerst alle Dokumente.", "شكراً على التنبيه. | إذن نجمع أولاً كل الوثائق."]
  ],
  phrases: [
    ["Was müssen wir dafür tun?", "ماذا يجب أن نفعل لذلك؟"],
    ["die Eheschließung anmelden", "تسجيل الزواج"],
    ["Das ist etwas aufwendiger", "هذا أكثر تعقيداً قليلاً"],
    ["Was heißt …?", "ماذا تعني …؟"],
    ["das bestätigt, dass …", "يؤكد أن …"],
    ["kommt in Frage", "هو الحل / ممكن"],
    ["je nach Fall", "حسب الحالة"],
    ["nicht zu knapp planen", "لا تخطط بوقت ضيق"]
  ],
  vocab: [
    ["die Verlobte", "الخطيبة"],
    ["die Eheschließung", "عقد الزواج"],
    ["die Staatsangehörigkeit", "الجنسية"],
    ["aufwendig", "معقد / يتطلب جهداً"],
    ["das Ehefähigkeitszeugnis", "شهادة أهلية الزواج"],
    ["das Oberlandesgericht", "المحكمة الإقليمية العليا"],
    ["der Familienstand", "الحالة الاجتماعية"],
    ["knapp", "ضيق / قليل"]
  ],
  tip: "الزواج مع جنسية أجنبية يحتاج أوراقاً كثيرة ووقتاً. اسأل مكتب الأحوال المدنية عن قائمتك الخاصة («je nach Fall»)، ولا تحدد موعد الحفل قبل أن تكتمل الأوراق.",
  quiz: [
    { q: "Welche Staatsangehörigkeit hat Herr Ayman?", qa: "ما جنسيته؟", o: ["Deutsch", "Syrisch", "Irakisch"], a: 1, e: "«die syrische Staatsangehörigkeit»." },
    { q: "Was bestätigt das Ehefähigkeitszeugnis?", qa: "ماذا تؤكد الشهادة؟", o: ["Das Einkommen", "Dass man heiraten darf", "Die Adresse"], a: 1, e: "هذا ما شرحته." },
    { q: "Wer entscheidet über die Befreiung?", qa: "من يقرر الإعفاء؟", o: ["Das Jobcenter", "Das Oberlandesgericht", "Die Botschaft"], a: 1, e: "«beim Oberlandesgericht»." },
    { q: "Wie lange dauert es mit Befreiung oft?", qa: "كم يستغرق؟", o: ["Eine Woche", "Einige Monate", "Zwei Tage"], a: 1, e: "«oft einige Monate»." },
    { q: "Wie nennt man die Frau, die man heiraten will? (die …)", qa: "ماذا تسمى؟", t: 1, a: ["verlobte", "die verlobte"], s: "Die Verlobte.", e: "الخطيبة." }
  ]
},
{
  id: "int40", col: "int", level: 3, topic: "jobcenter",
  title: "Anhörung wegen eines verpassten Termins", title_ar: "الاستماع بسبب موعد فائت",
  setting_ar: "وصلت السيد رامي رسالة «Anhörung» من الجوب سنتر لأنه لم يحضر موعداً. يذهب إلى الاستشارة ليفهم ويكتب الرد.",
  speakers: { A: { name: "Herr Rami", role: "مستفيد", g: "m" }, B: { name: "Frau Krüger", role: "مستشارة اجتماعية", g: "f" } },
  lines: [
    ["A", "Ich habe diesen Brief vom Jobcenter bekommen: „Anhörung“. | Ich habe Angst, dass sie mir das Geld kürzen.", "وصلتني هذه الرسالة من الجوب سنتر: «استماع». | أخاف أن يخفّضوا مالي."],
    ["B", "Lassen Sie uns das zusammen anschauen. | Eine Anhörung bedeutet: Sie dürfen erklären, warum Sie nicht gekommen sind, bevor das Jobcenter entscheidet.", "دعنا ننظر فيها معاً. | الاستماع يعني: يُسمح لك أن تشرح لماذا لم تأتِ، قبل أن يقرر الجوب سنتر."],
    ["A", "Ich war an dem Tag im Krankenhaus mit meinem Sohn. | Er hatte einen Asthmaanfall.", "كنت في ذلك اليوم في المستشفى مع ابني. | كانت عنده نوبة ربو."],
    ["B", "Das ist ein wichtiger Grund. | Haben Sie einen Nachweis, zum Beispiel eine Bescheinigung vom Krankenhaus?", "هذا سبب مهم. | هل عندك إثبات، مثلاً شهادة من المستشفى؟"],
    ["A", "Ja, ich habe den Entlassungsbrief.", "نعم، عندي تقرير الخروج."],
    ["B", "Sehr gut. | Wir schreiben jetzt eine kurze Antwort: | Datum, was passiert ist, und den Nachweis als Anlage.", "ممتاز. | سنكتب الآن رداً قصيراً: | التاريخ، وما حدث، والإثبات كمرفق."],
    ["A", "Muss ich dem Jobcenter auch die Krankheit meines Sohnes genau erklären?", "هل يجب أن أشرح للجوب سنتر مرض ابني بالتفصيل؟"],
    ["B", "Nein, so viel Detail ist nicht nötig. | Es reicht, dass ein medizinischer Notfall Ihres Kindes vorlag und Sie es belegen können.", "لا، هذا القدر من التفاصيل ليس ضرورياً. | يكفي أنه كانت هناك حالة طبية طارئة لطفلك وأنك تستطيع إثباتها."],
    ["A", "Und warum habe ich nicht angerufen? | Ich habe es ehrlich gesagt vergessen.", "ولماذا لم أتصل؟ | بصراحة نسيت."],
    ["B", "Schreiben Sie das ehrlich: dass Sie in der Notsituation nicht daran gedacht haben. | Und bitten Sie um einen neuen Termin.", "اكتب ذلك بصدق: أنك في الموقف الطارئ لم تفكر في ذلك. | واطلب موعداً جديداً."],
    ["A", "Bis wann muss die Antwort dort sein?", "حتى متى يجب أن يصل الرد؟"],
    ["B", "Die Frist steht im Brief: zwei Wochen. | Schicken Sie die Antwort aber am besten heute noch über das Online-Postfach.", "المهلة مكتوبة في الرسالة: أسبوعان. | لكن الأفضل أن ترسل الرد اليوم عبر صندوق البريد الإلكتروني."]
  ],
  phrases: [
    ["Ich habe Angst, dass …", "أخاف أن …"],
    ["Lassen Sie uns das zusammen anschauen", "دعنا ننظر فيها معاً"],
    ["bevor das Jobcenter entscheidet", "قبل أن يقرر الجوب سنتر"],
    ["Das ist ein wichtiger Grund", "هذا سبب مهم"],
    ["als Anlage", "كمرفق"],
    ["So viel Detail ist nicht nötig", "هذا القدر من التفاصيل ليس ضرورياً"],
    ["ehrlich gesagt", "بصراحة"],
    ["um einen neuen Termin bitten", "طلب موعد جديد"]
  ],
  vocab: [
    ["die Anhörung", "الاستماع (فرصة للتوضيح)"],
    ["kürzen", "يخفّض"],
    ["der Asthmaanfall", "نوبة الربو"],
    ["der Nachweis, -e", "الإثبات"],
    ["der Entlassungsbrief", "تقرير الخروج من المستشفى"],
    ["die Anlage, -n", "المرفق"],
    ["die Notsituation", "الموقف الطارئ"],
    ["das Online-Postfach", "صندوق البريد الإلكتروني (في البوابة)"]
  ],
  tip: "«Anhörung» ليست عقوبة بعد، بل فرصة للتوضيح. أجب دائماً ضمن المهلة، بإيجاز وصدق، وأرفق الإثباتات. واحتفظ بنسخة. القواعد والعواقب الدقيقة تتغير — اطلب استشارة.",
  quiz: [
    { q: "Warum hat Herr Rami den Termin verpasst?", qa: "لماذا فاته الموعد؟", o: ["Er hat verschlafen", "Er war mit seinem Sohn im Krankenhaus", "Er war im Urlaub"], a: 1, e: "هذا ما قاله." },
    { q: "Was ist eine Anhörung?", qa: "ما الاستماع؟", o: ["Eine Strafe", "Eine Möglichkeit, sich zu erklären", "Ein Termin beim Arzt"], a: 1, e: "هذا ما شرحته المستشارة." },
    { q: "Welchen Nachweis hat er?", qa: "أي إثبات عنده؟", o: ["Ein Foto", "Den Entlassungsbrief", "Nichts"], a: 1, e: "«den Entlassungsbrief»." },
    { q: "Wie lange ist die Frist?", qa: "كم المهلة؟", o: ["Drei Tage", "Zwei Wochen", "Ein Monat"], a: 1, e: "«zwei Wochen»." },
    { q: "Was soll er am Ende der Antwort erbitten? (einen neuen …)", qa: "ماذا يطلب؟", t: 1, a: ["termin", "einen neuen termin"], s: "Einen neuen Termin.", e: "موعد جديد." }
  ]
},
{
  id: "int41", col: "int", level: 3, topic: "amt",
  title: "Widerspruch zur Niederschrift", title_ar: "تقديم الاعتراض شفهياً للتسجيل",
  setting_ar: "السيد حمزة يرى أن قرار بدل السكن خاطئ. لا يعرف كيف يكتب الاعتراض، فيذهب إلى البلدية ليقدّمه شفهياً ويُسجَّل.",
  speakers: { A: { name: "Herr Hamza", role: "مُراجع", g: "m" }, B: { name: "Frau Peters", role: "موظفة في Wohngeldstelle", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ich möchte gegen meinen Wohngeldbescheid Widerspruch einlegen. | Ich kann aber keinen guten Brief auf Deutsch schreiben.", "نهارك سعيد. | أريد أن أعترض على قرار بدل السكن. | لكنني لا أستطيع أن أكتب رسالة جيدة بالألمانية."],
    ["B", "Das ist kein Problem. | Sie können den Widerspruch hier bei mir zur Niederschrift erklären. | Ich schreibe auf, was Sie sagen, und Sie unterschreiben.", "هذه ليست مشكلة. | يمكنك أن تقدّم الاعتراض هنا عندي شفهياً للتسجيل. | أكتب ما تقوله، وأنت توقّع."],
    ["A", "Sehr gut, danke. | Der Bescheid ist vom 3. November.", "ممتاز، شكراً. | القرار بتاريخ 3 تشرين الثاني."],
    ["B", "Dann ist die Frist von einem Monat noch nicht vorbei. | Was ist Ihrer Meinung nach falsch?", "إذن مهلة الشهر لم تنتهِ بعد. | ما الخاطئ برأيك؟"],
    ["A", "Sie haben mit fünf Personen gerechnet. | Aber seit September wohnt auch meine Schwiegermutter bei uns, also sind wir sechs.", "حسبتم خمسة أشخاص. | لكن منذ أيلول تسكن عندنا حماتي أيضاً، إذن نحن ستة."],
    ["B", "Haben Sie uns das damals mitgeteilt?", "هل أبلغتنا بذلك آنذاك؟"],
    ["A", "Ich dachte, die Stadt weiß das durch die Anmeldung.", "ظننت أن البلدية تعرف ذلك من تسجيل السكن."],
    ["B", "Leider nicht automatisch. | Ich schreibe: „Seit September lebt eine weitere Person im Haushalt, die Anmeldung liegt bei.“ | Haben Sie die Meldebescheinigung dabei?", "للأسف ليس تلقائياً. | سأكتب: «منذ أيلول يعيش شخص إضافي في البيت، وشهادة السكن مرفقة». | هل معك شهادة السكن؟"],
    ["A", "Ja, hier. | Und hat ihr Einkommen einen Einfluss? | Sie bekommt eine kleine Rente.", "نعم، تفضّلي. | وهل لدخلها تأثير؟ | هي تحصل على معاش صغير."],
    ["B", "Ja, das muss auch angegeben werden. | Bitte reichen Sie den Rentenbescheid nach. | Lesen Sie jetzt die Niederschrift durch und unterschreiben Sie, wenn alles stimmt.", "نعم، يجب ذكر ذلك أيضاً. | قدّم من فضلك قرار المعاش لاحقاً. | اقرأ الآن التسجيل ووقّع إذا كان كل شيء صحيحاً."],
    ["A", "Alles richtig. | Kann ich eine Kopie bekommen?", "كل شيء صحيح. | هل يمكنني الحصول على نسخة؟"],
    ["B", "Selbstverständlich, mit Eingangsstempel.", "طبعاً، مع ختم الاستلام."]
  ],
  phrases: [
    ["Widerspruch einlegen", "تقديم اعتراض"],
    ["zur Niederschrift erklären", "التصريح شفهياً للتسجيل"],
    ["Die Frist ist noch nicht vorbei", "المهلة لم تنتهِ بعد"],
    ["Was ist Ihrer Meinung nach falsch?", "ما الخاطئ برأيك؟"],
    ["Haben Sie uns das mitgeteilt?", "هل أبلغتنا بذلك؟"],
    ["Die Anmeldung liegt bei", "شهادة السكن مرفقة"],
    ["einen Einfluss haben", "يكون له تأثير"],
    ["wenn alles stimmt", "إذا كان كل شيء صحيحاً"]
  ],
  vocab: [
    ["die Niederschrift", "التسجيل الكتابي (لكلام شفهي)"],
    ["der Wohngeldbescheid", "قرار بدل السكن"],
    ["die Schwiegermutter", "الحماة"],
    ["der Haushalt", "البيت / الأسرة المعيشية"],
    ["beiliegen", "يكون مرفقاً"],
    ["der Rentenbescheid", "قرار المعاش"],
    ["der Eingangsstempel", "ختم الاستلام"]
  ],
  tip: "إذا لم تستطع كتابة الاعتراض، يمكنك في كثير من الدوائر تقديمه شفهياً «zur Niederschrift». انتبه للمهلة (غالباً شهر، مكتوبة في القرار)، وخذ دائماً نسخة مختومة.",
  quiz: [
    { q: "Gegen welchen Bescheid legt Herr Hamza Widerspruch ein?", qa: "على أي قرار يعترض؟", o: ["Jobcenter", "Wohngeld", "Kindergeld"], a: 1, e: "«gegen meinen Wohngeldbescheid»." },
    { q: "Mit wie vielen Personen hat die Stadt gerechnet?", qa: "كم شخصاً حسبت البلدية؟", o: ["Vier", "Fünf", "Sechs"], a: 1, e: "«mit fünf Personen»." },
    { q: "Wer wohnt seit September bei ihm?", qa: "من يسكن عنده منذ أيلول؟", o: ["Sein Bruder", "Seine Schwiegermutter", "Ein Freund"], a: 1, e: "«meine Schwiegermutter»." },
    { q: "Was muss er nachreichen?", qa: "ماذا يقدم لاحقاً؟", o: ["Den Pass", "Den Rentenbescheid", "Den Mietvertrag"], a: 1, e: "«den Rentenbescheid»." },
    { q: "Welchen Stempel hat die Kopie? (mit …)", qa: "أي ختم؟", t: 1, a: ["eingangsstempel", "mit eingangsstempel"], s: "Mit Eingangsstempel.", e: "ختم الاستلام." }
  ]
},
{
  id: "int42", col: "int", level: 1, topic: "amt",
  title: "Ein Paket beim Zoll abholen", title_ar: "استلام طرد من الجمارك",
  setting_ar: "أرسلت والدة السيدة ريم طرداً من خارج الاتحاد الأوروبي. يجب أن تستلمه من مكتب الجمارك.",
  speakers: { A: { name: "Frau Reem", role: "مُستلِمة", g: "f" }, B: { name: "Herr Ziegler", role: "موظف جمارك", g: "m" } },
  lines: [
    ["A", "Guten Tag. | Ich habe diese Benachrichtigung bekommen. | Mein Paket ist hier beim Zoll.", "نهارك سعيد. | وصلني هذا الإشعار. | طردي هنا عند الجمارك."],
    ["B", "Guten Tag. | Ihren Ausweis bitte. | Danke, hier ist Ihr Paket. | Wissen Sie, was drin ist?", "نهارك سعيد. | هويتك من فضلك. | شكراً، هذا طردك. | هل تعرفين ماذا بداخله؟"],
    ["A", "Ja, meine Mutter hat mir Kleidung für die Kinder, Gewürze und Süßigkeiten geschickt.", "نعم، أمي أرسلت لي ملابس للأطفال، وتوابل، وحلويات."],
    ["B", "Ist es ein Geschenk oder haben Sie etwas gekauft?", "هل هو هدية أم اشتريتِ شيئاً؟"],
    ["A", "Es ist ein Geschenk. | Ich habe nichts bezahlt.", "إنه هدية. | لم أدفع شيئاً."],
    ["B", "Bitte öffnen Sie das Paket hier vor mir.", "افتحي الطرد من فضلك هنا أمامي."],
    ["A", "Natürlich. | Hier sind die Sachen.", "طبعاً. | هذه الأشياء."],
    ["B", "Danke. | Für private Geschenke bis zu einem bestimmten Wert fallen keine Abgaben an. | Das hier liegt darunter.", "شكراً. | للهدايا الخاصة حتى قيمة معينة لا تُدفع رسوم. | وهذا أقل من ذلك."],
    ["A", "Also muss ich nichts bezahlen?", "إذن لا يجب أن أدفع شيئاً؟"],
    ["B", "Genau. | Aber Achtung: Fleisch- und Milchprodukte aus Nicht-EU-Ländern dürfen grundsätzlich nicht verschickt werden. | Sagen Sie das Ihrer Mutter beim nächsten Mal.", "بالضبط. | لكن انتبهي: منتجات اللحوم والحليب من دول خارج الاتحاد الأوروبي ممنوع إرسالها من حيث المبدأ. | قولي ذلك لأمك في المرة القادمة."]
  ],
  phrases: [
    ["Ich habe diese Benachrichtigung bekommen", "وصلني هذا الإشعار"],
    ["Wissen Sie, was drin ist?", "هل تعرف ماذا بداخله؟"],
    ["Ist es ein Geschenk?", "هل هو هدية؟"],
    ["Bitte öffnen Sie das Paket", "افتح الطرد من فضلك"],
    ["Es fallen keine Abgaben an", "لا تُدفع رسوم"],
    ["Das liegt darunter", "هذا أقل من ذلك"],
    ["Muss ich nichts bezahlen?", "ألا يجب أن أدفع شيئاً؟"],
    ["beim nächsten Mal", "في المرة القادمة"]
  ],
  vocab: [
    ["der Zoll", "الجمارك"],
    ["die Benachrichtigung", "الإشعار"],
    ["das Gewürz, -e", "التوابل"],
    ["die Süßigkeiten (Pl.)", "الحلويات"],
    ["das Geschenk, -e", "الهدية"],
    ["die Abgabe, -n", "الرسم / الضريبة"],
    ["der Wert", "القيمة"],
    ["die Milchprodukte (Pl.)", "منتجات الحليب"]
  ],
  tip: "الطرود من خارج الاتحاد الأوروبي قد تبقى في الجمارك. أحضر الإشعار والهوية، وإذا أمكن إثبات القيمة. حدود القيمة والقواعد تتغير — تحقق على موقع zoll.de.",
  quiz: [
    { q: "Woher kommt das Paket?", qa: "من أين الطرد؟", o: ["Aus Frankreich", "Von der Mutter, außerhalb der EU", "Aus einem Online-Shop"], a: 1, e: "المقدمة: من خارج الاتحاد الأوروبي." },
    { q: "Was ist im Paket?", qa: "ماذا في الطرد؟", o: ["Elektronik", "Kleidung, Gewürze und Süßigkeiten", "Medikamente"], a: 1, e: "هذا ما قالته." },
    { q: "Muss Frau Reem etwas bezahlen?", qa: "هل تدفع؟", o: ["Ja, viel", "Nein", "Ja, 10 Euro"], a: 1, e: "«Genau» = لا تدفع." },
    { q: "Was darf man grundsätzlich nicht schicken?", qa: "ماذا ممنوع؟", o: ["Kleidung", "Fleisch- und Milchprodukte", "Bücher"], a: 1, e: "هذا ما قاله الموظف." },
    { q: "Was soll sie vor dem Beamten machen? (das Paket …)", qa: "ماذا تفعل أمامه؟", t: 1, a: ["öffnen", "das paket öffnen", "oeffnen"], s: "öffnen", e: "«Bitte öffnen Sie das Paket»." }
  ]
},
{
  id: "int43", col: "int", level: 2, topic: "wohnung",
  title: "Beim Ordnungsamt: Lärm in der Nacht", title_ar: "في مكتب النظام العام: ضجيج في الليل",
  setting_ar: "منذ أسابيع يقيم جار السيدة رحاب حفلات صاخبة في الليل. الحديث معه لم يساعد. تتصل بمكتب النظام العام.",
  speakers: { A: { name: "Frau Rehab", role: "جارة", g: "f" }, B: { name: "Herr Brinkmann", role: "موظف في Ordnungsamt", g: "m" } },
  lines: [
    ["A", "Guten Tag, ich möchte mich über Lärm beschweren. | Mein Nachbar feiert fast jedes Wochenende bis drei Uhr morgens.", "نهارك سعيد، أريد أن أشتكي من الضجيج. | جاري يحتفل تقريباً كل عطلة أسبوع حتى الساعة الثالثة صباحاً."],
    ["B", "Das ist sehr unangenehm. | Haben Sie schon mit ihm gesprochen?", "هذا مزعج جداً. | هل تكلمتِ معه؟"],
    ["A", "Ja, zweimal, freundlich. | Er hat sich entschuldigt, aber es ist wieder passiert.", "نعم، مرتين، بلطف. | اعتذر، لكن ذلك تكرر."],
    ["B", "Haben Sie auch den Vermieter informiert?", "هل أبلغتِ المؤجر أيضاً؟"],
    ["A", "Ja, per E-Mail, aber er hat nicht geantwortet.", "نعم، بالبريد الإلكتروني، لكنه لم يرد."],
    ["B", "Ich empfehle Ihnen, ein Lärmprotokoll zu führen: | Datum, Uhrzeit, was für ein Lärm und wie lange. | Wenn möglich, mit Zeugen aus dem Haus.", "أنصحك أن تكتبي سجلاً للضجيج: | التاريخ، والوقت، ونوع الضجيج، وكم استمر. | وإذا أمكن مع شهود من العمارة."],
    ["A", "Und was mache ich, wenn es mitten in der Nacht laut ist?", "وماذا أفعل إذا كان الصوت عالياً في منتصف الليل؟"],
    ["B", "Bei akuter nächtlicher Ruhestörung können Sie die Polizei unter der 110 rufen, wenn wir nicht erreichbar sind. | Das ist kein Missbrauch des Notrufs.", "عند الإزعاج الليلي الحاد يمكنك الاتصال بالشرطة على 110 إذا لم نكن متاحين. | وهذا ليس إساءة لاستخدام رقم الطوارئ."],
    ["A", "Gut zu wissen. | Ab wann gilt die Nachtruhe?", "جيد أن أعرف. | من متى يبدأ وقت الهدوء الليلي؟"],
    ["B", "Grundsätzlich ab 22 Uhr. | Genaue Ruhezeiten stehen auch in Ihrer Hausordnung.", "من حيث المبدأ من الساعة 22. | وأوقات الهدوء الدقيقة مكتوبة أيضاً في نظام العمارة."],
    ["A", "Danke, dann fange ich heute mit dem Protokoll an.", "شكراً، إذن أبدأ اليوم بالسجل."]
  ],
  phrases: [
    ["sich über Lärm beschweren", "الشكوى من الضجيج"],
    ["bis drei Uhr morgens", "حتى الثالثة صباحاً"],
    ["Haben Sie schon mit ihm gesprochen?", "هل تكلمت معه؟"],
    ["Es ist wieder passiert", "تكرر ذلك"],
    ["ein Lärmprotokoll führen", "كتابة سجل للضجيج"],
    ["mitten in der Nacht", "في منتصف الليل"],
    ["wenn wir nicht erreichbar sind", "إذا لم نكن متاحين"],
    ["Ab wann gilt …?", "من متى يسري …؟"]
  ],
  vocab: [
    ["das Ordnungsamt", "مكتب النظام العام"],
    ["der Lärm", "الضجيج"],
    ["feiern", "يحتفل"],
    ["unangenehm", "مزعج"],
    ["das Lärmprotokoll", "سجل الضجيج"],
    ["die Ruhestörung", "إزعاج الهدوء"],
    ["die Nachtruhe", "الهدوء الليلي"],
    ["die Hausordnung", "نظام العمارة"]
  ],
  tip: "الترتيب الصحيح: تكلم مع الجار بلطف ← أبلغ المؤجر ← اكتب سجل الضجيج ← مكتب النظام العام. في الإزعاج الليلي الحاد يمكن الاتصال بالشرطة. ابقَ دائماً مهذباً.",
  quiz: [
    { q: "Bis wann feiert der Nachbar?", qa: "حتى متى يحتفل؟", o: ["Mitternacht", "Drei Uhr morgens", "Sechs Uhr"], a: 1, e: "«bis drei Uhr morgens»." },
    { q: "Wie oft hat Frau Rehab mit ihm gesprochen?", qa: "كم مرة تكلمت معه؟", o: ["Nie", "Zweimal", "Zehnmal"], a: 1, e: "«Ja, zweimal»." },
    { q: "Was soll sie führen?", qa: "ماذا تكتب؟", o: ["Ein Tagebuch über sich", "Ein Lärmprotokoll", "Eine Liste mit Nachbarn"], a: 1, e: "«ein Lärmprotokoll»." },
    { q: "Ab wann gilt grundsätzlich die Nachtruhe?", qa: "من متى؟", o: ["20 Uhr", "22 Uhr", "24 Uhr"], a: 1, e: "«ab 22 Uhr»." },
    { q: "Welche Nummer kann sie bei akuter Ruhestörung nachts rufen?", qa: "أي رقم؟", t: 1, a: ["110"], s: "110", e: "الشرطة." }
  ]
},
{
  id: "int44", col: "int", level: 1, topic: "amt",
  title: "Im Fundbüro", title_ar: "في مكتب المفقودات",
  setting_ar: "نسيت السيدة نور حقيبتها في الحافلة. تذهب إلى مكتب المفقودات في البلدية.",
  speakers: { A: { name: "Frau Nour", role: "زائرة", g: "f" }, B: { name: "Herr Fink", role: "موظف في Fundbüro", g: "m" } },
  lines: [
    ["A", "Guten Tag. | Ich habe gestern meine Tasche im Bus vergessen. | Wurde sie vielleicht abgegeben?", "نهارك سعيد. | نسيت أمس حقيبتي في الحافلة. | هل سلّمها أحد ربما؟"],
    ["B", "Guten Tag. | Welche Buslinie war das, und um wie viel Uhr?", "نهارك سعيد. | أي خط حافلة كان، وفي أي ساعة؟"],
    ["A", "Die Linie 81, gegen 17 Uhr, Richtung Bahnhof.", "الخط 81، نحو الساعة 17، باتجاه المحطة."],
    ["B", "Wie sieht die Tasche aus?", "كيف شكل الحقيبة؟"],
    ["A", "Es ist eine braune Lederhandtasche mit einem goldenen Reißverschluss.", "هي حقيبة يد جلدية بنية مع سحّاب ذهبي."],
    ["B", "Was war drin?", "ماذا كان فيها؟"],
    ["A", "Mein Geldbeutel mit etwa 30 Euro, eine Sonnenbrille und mein Schlüssel mit einem roten Anhänger.", "محفظتي مع نحو 30 يورو، ونظارة شمسية، ومفتاحي مع ميدالية حمراء."],
    ["B", "Einen Moment, ich schaue im Regal nach. | Ist das Ihre Tasche?", "لحظة، سأبحث في الرف. | هل هذه حقيبتك؟"],
    ["A", "Ja! | Das ist sie! | Ich bin so erleichtert.", "نعم! | هذه هي! | أنا مرتاحة جداً."],
    ["B", "Ein Fahrgast hat sie beim Busfahrer abgegeben. | Bitte unterschreiben Sie hier. | Es gibt eine kleine Gebühr.", "راكب سلّمها لسائق الحافلة. | وقّعي هنا من فضلك. | توجد رسوم صغيرة."],
    ["A", "Kein Problem. | Kann ich dem Finder danken?", "لا مشكلة. | هل يمكنني أن أشكر من وجدها؟"],
    ["B", "Er wollte anonym bleiben, aber ich kann Ihren Dank weitergeben.", "أراد أن يبقى مجهولاً، لكن يمكنني أن أنقل شكرك."]
  ],
  phrases: [
    ["Ich habe … vergessen", "نسيت …"],
    ["Wurde sie abgegeben?", "هل سلّمها أحد؟"],
    ["Um wie viel Uhr?", "في أي ساعة؟"],
    ["Wie sieht die Tasche aus?", "كيف شكل الحقيبة؟"],
    ["Was war drin?", "ماذا كان فيها؟"],
    ["Ich schaue im Regal nach", "أبحث في الرف"],
    ["Ich bin so erleichtert", "أنا مرتاح جداً"],
    ["Ihren Dank weitergeben", "نقل شكرك"]
  ],
  vocab: [
    ["das Fundbüro", "مكتب المفقودات"],
    ["die Buslinie", "خط الحافلة"],
    ["die Lederhandtasche", "حقيبة اليد الجلدية"],
    ["der Reißverschluss", "السحّاب"],
    ["der Geldbeutel", "المحفظة"],
    ["der Anhänger", "الميدالية / المعلّقة"],
    ["der Fahrgast, -gäste", "الراكب"],
    ["der Finder", "من يجد الشيء"]
  ],
  tip: "الأشياء المفقودة في الحافلة أو القطار تذهب غالباً أولاً إلى شركة النقل، ثم إلى مكتب المفقودات في البلدية. صف الشيء بدقة: اللون، المادة، المحتوى.",
  quiz: [
    { q: "Wo hat Frau Nour die Tasche vergessen?", qa: "أين نسيت الحقيبة؟", o: ["Im Zug", "Im Bus", "Im Café"], a: 1, e: "«im Bus»." },
    { q: "Welche Farbe hat die Tasche?", qa: "ما لونها؟", o: ["Schwarz", "Braun", "Rot"], a: 1, e: "«braune Lederhandtasche»." },
    { q: "Wie viel Geld war im Geldbeutel?", qa: "كم المال؟", o: ["10 Euro", "Etwa 30 Euro", "100 Euro"], a: 1, e: "«etwa 30 Euro»." },
    { q: "Wer hat die Tasche abgegeben?", qa: "من سلّمها؟", o: ["Die Polizei", "Ein Fahrgast beim Busfahrer", "Ihr Nachbar"], a: 1, e: "هذا ما قاله الموظف." },
    { q: "Welche Buslinie war es?", qa: "أي خط؟", t: 1, a: ["81", "linie 81"], s: "81", e: "«Die Linie 81»." }
  ]
},
{
  id: "int45", col: "int", level: 2, topic: "fuehrerschein",
  title: "Ein Auto zulassen", title_ar: "تسجيل سيارة",
  setting_ar: "اشترى السيد عادل سيارة مستعملة. يذهب إلى مكتب تسجيل السيارات لتسجيلها باسمه.",
  speakers: { A: { name: "Herr Adel", role: "مالك السيارة", g: "m" }, B: { name: "Frau Hübner", role: "موظفة في Zulassungsstelle", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ich habe ein gebrauchtes Auto gekauft und möchte es auf mich zulassen.", "نهارك سعيد. | اشتريت سيارة مستعملة وأريد أن أسجلها باسمي."],
    ["B", "Gern. | Haben Sie die Zulassungsbescheinigung Teil eins und Teil zwei dabei?", "بكل سرور. | هل معك شهادة التسجيل الجزء الأول والجزء الثاني؟"],
    ["A", "Ja, beide, und den Kaufvertrag.", "نعم، كلاهما، وعقد الشراء."],
    ["B", "Gut. | Ich brauche noch Ihre eVB-Nummer von der Versicherung.", "جيد. | أحتاج أيضاً رقم تأكيد التأمين الإلكتروني (eVB) من شركة التأمين."],
    ["A", "Die habe ich hier auf dem Handy. | Und eine Bescheinigung für das SEPA-Lastschriftmandat für die Kfz-Steuer.", "عندي هنا على الهاتف. | وتفويض الخصم المباشر لضريبة السيارة."],
    ["B", "Prima. | Ist die Hauptuntersuchung noch gültig?", "ممتاز. | هل الفحص الفني الدوري ما زال سارياً؟"],
    ["A", "Ja, der TÜV ist bis nächstes Jahr im Mai.", "نعم، الفحص (TÜV) حتى أيار من السنة القادمة."],
    ["B", "Möchten Sie ein Wunschkennzeichen?", "هل تريد لوحة أرقام مختارة؟"],
    ["A", "Wenn das geht, gern mit meinen Initialen: WES-AA.", "إذا كان ممكناً، فمع الحروف الأولى من اسمي: WES-AA."],
    ["B", "Ich schaue nach, ob es frei ist. | Ja, WES-AA mit der Nummer 2019 ist frei. | Die Schilder lassen Sie bitte nebenan beim Schilderdienst prägen.", "سأتحقق إن كانت متاحة. | نعم، WES-AA مع الرقم 2019 متاحة. | اللوحات اصنعها من فضلك بجانبنا عند خدمة اللوحات."],
    ["A", "Und danach komme ich wieder hierher?", "وبعدها أعود إلى هنا؟"],
    ["B", "Genau, dann bekommen Sie die Plaketten auf die Schilder und Ihre Papiere. | Danach dürfen Sie losfahren.", "بالضبط، عندها تحصل على الملصقات على اللوحات وأوراقك. | بعد ذلك يُسمح لك أن تنطلق."]
  ],
  phrases: [
    ["auf mich zulassen", "تسجيلها باسمي"],
    ["Haben Sie … dabei?", "هل معك …؟"],
    ["Ist … noch gültig?", "هل … ما زال سارياً؟"],
    ["Wenn das geht", "إذا كان ممكناً"],
    ["Ich schaue nach, ob es frei ist", "سأتحقق إن كانت متاحة"],
    ["Danach dürfen Sie losfahren", "بعدها يُسمح لك أن تنطلق"]
  ],
  vocab: [
    ["zulassen", "يسجّل (سيارة)"],
    ["gebraucht", "مستعمل"],
    ["die Zulassungsbescheinigung", "شهادة تسجيل السيارة"],
    ["der Kaufvertrag", "عقد الشراء"],
    ["die eVB-Nummer", "رقم تأكيد التأمين الإلكتروني"],
    ["die Kfz-Steuer", "ضريبة السيارة"],
    ["die Hauptuntersuchung (HU) / der TÜV", "الفحص الفني الدوري"],
    ["das Kennzeichen", "لوحة الأرقام"],
    ["die Plakette, -n", "الملصق (على اللوحة)"]
  ],
  tip: "قبل التسجيل تحتاج: الجزأين من شهادة التسجيل، رقم eVB من التأمين، تفويض الخصم لضريبة السيارة، والهوية. «WES» هي رمز مدينة فيزل على اللوحات.",
  quiz: [
    { q: "Was hat Herr Adel gekauft?", qa: "ماذا اشترى؟", o: ["Ein neues Auto", "Ein gebrauchtes Auto", "Ein Motorrad"], a: 1, e: "«ein gebrauchtes Auto»." },
    { q: "Woher kommt die eVB-Nummer?", qa: "من أين رقم eVB؟", o: ["Vom TÜV", "Von der Versicherung", "Von der Bank"], a: 1, e: "«von der Versicherung»." },
    { q: "Bis wann ist der TÜV gültig?", qa: "حتى متى الفحص؟", o: ["Dieses Jahr", "Nächstes Jahr im Mai", "Gar nicht"], a: 1, e: "هذا ما قاله." },
    { q: "Wo lässt er die Schilder machen?", qa: "أين يصنع اللوحات؟", o: ["In der Werkstatt", "Nebenan beim Schilderdienst", "Zu Hause"], a: 1, e: "«nebenan beim Schilderdienst»." },
    { q: "Welches Wunschkennzeichen bekommt er? (Buchstaben, z. B. WES-…)", qa: "أي لوحة؟", t: 1, a: ["wes-aa", "wes-aa 2019", "wes aa"], s: "WES-AA 2019", e: "الحروف الأولى من اسمه." }
  ]
},
{
  id: "int46", col: "int", level: 3, topic: "fuehrerschein",
  title: "Den ausländischen Führerschein umschreiben", title_ar: "تحويل الرخصة الأجنبية",
  setting_ar: "السيد قصي يقود في ألمانيا برخصته السورية. صديقه قال له إن ذلك قد لا يكون مسموحاً. يسأل في مكتب رخص القيادة.",
  speakers: { A: { name: "Herr Qusai", role: "سائق", g: "m" }, B: { name: "Herr Bauer", role: "موظف في Führerscheinstelle", g: "m" } },
  lines: [
    ["A", "Guten Tag. | Ich habe einen syrischen Führerschein. | Darf ich damit hier noch fahren?", "نهارك سعيد. | عندي رخصة سورية. | هل يُسمح لي أن أقود بها هنا؟"],
    ["B", "Seit wann wohnen Sie in Deutschland?", "منذ متى تسكن في ألمانيا؟"],
    ["A", "Seit acht Monaten.", "منذ ثمانية أشهر."],
    ["B", "Dann leider nicht mehr. | Ein Führerschein aus einem Nicht-EU-Land gilt in der Regel nur sechs Monate nach der Anmeldung des Wohnsitzes.", "إذن للأسف لم يعد مسموحاً. | رخصة من دولة خارج الاتحاد الأوروبي تسري عادة فقط ستة أشهر بعد تسجيل السكن."],
    ["A", "Oh, das wusste ich nicht! | Ich bin also ohne gültige Fahrerlaubnis gefahren?", "أوه، لم أكن أعرف ذلك! | إذن كنت أقود بدون رخصة سارية؟"],
    ["B", "Ja, und das ist eine Straftat. | Bitte fahren Sie ab sofort nicht mehr, bis Sie den deutschen Führerschein haben.", "نعم، وهذه جريمة يعاقب عليها القانون. | من فضلك لا تقد من الآن حتى تحصل على الرخصة الألمانية."],
    ["A", "Verstanden. | Was muss ich tun, um ihn umzuschreiben?", "فهمت. | ماذا يجب أن أفعل لتحويلها؟"],
    ["B", "Sie stellen einen Antrag bei uns mit einer Übersetzung Ihres Führerscheins, einem Sehtest, einem Erste-Hilfe-Kurs und einem biometrischen Foto. | Bei Syrien müssen Sie in der Regel die theoretische und die praktische Prüfung machen.", "تقدم طلباً عندنا مع ترجمة لرخصتك، وفحص نظر، ودورة إسعافات أولية، وصورة بيومترية. | بالنسبة لسوريا يجب عادة أن تقوم بالامتحان النظري والعملي."],
    ["A", "Muss ich wieder alle Fahrstunden machen?", "هل يجب أن آخذ كل دروس القيادة من جديد؟"],
    ["B", "Pflichtstunden wie bei Anfängern gibt es dann normalerweise nicht. | Aber Sie melden sich über eine Fahrschule zur Prüfung an, und ein paar Stunden sind sehr sinnvoll, wegen der deutschen Regeln.", "الحصص الإلزامية مثل المبتدئين لا توجد عادة في هذه الحالة. | لكنك تسجل للامتحان عبر مدرسة قيادة، وبعض الحصص مفيدة جداً بسبب القواعد الألمانية."],
    ["A", "Kann ich die Theorieprüfung auf Arabisch machen?", "هل يمكنني أن أقوم بالامتحان النظري بالعربية؟"],
    ["B", "Die Prüfung wird in mehreren Fremdsprachen angeboten, fragen Sie bei der Fahrschule, welche aktuell möglich sind. | Ihre Regeln gelten für Ihren Fall – die genaue Liste bekommen Sie schriftlich von mir.", "الامتحان يُقدَّم بعدة لغات أجنبية، اسأل مدرسة القيادة أيها متاح حالياً. | القواعد تختلف حسب الحالة — القائمة الدقيقة ستحصل عليها مني كتابياً."]
  ],
  phrases: [
    ["Darf ich damit hier noch fahren?", "هل يُسمح لي أن أقود بها هنا؟"],
    ["Seit wann wohnen Sie in Deutschland?", "منذ متى تسكن في ألمانيا؟"],
    ["Das wusste ich nicht!", "لم أكن أعرف ذلك!"],
    ["ab sofort", "من الآن"],
    ["einen Führerschein umschreiben", "تحويل الرخصة"],
    ["in der Regel", "عادة"],
    ["Ein paar Stunden sind sinnvoll", "بعض الحصص مفيدة"],
    ["Fragen Sie, welche aktuell möglich sind", "اسأل أيها متاح حالياً"]
  ],
  vocab: [
    ["die Führerscheinstelle", "مكتب رخص القيادة"],
    ["die Fahrerlaubnis", "رخصة القيادة (الإذن)"],
    ["gültig", "ساري المفعول"],
    ["die Straftat", "الجريمة / المخالفة الجنائية"],
    ["der Sehtest", "فحص النظر"],
    ["der Erste-Hilfe-Kurs", "دورة الإسعافات الأولية"],
    ["die theoretische Prüfung", "الامتحان النظري"],
    ["die praktische Prüfung", "الامتحان العملي"]
  ],
  tip: "مهم جداً: رخصة من خارج الاتحاد الأوروبي تسري عادة 6 أشهر فقط بعد السكن في ألمانيا. القيادة بعدها بدون رخصة ألمانية جريمة. اسأل مكتب الرخص مبكراً — التفاصيل تختلف حسب البلد.",
  quiz: [
    { q: "Seit wann wohnt Herr Qusai in Deutschland?", qa: "منذ متى يسكن؟", o: ["Drei Monate", "Acht Monate", "Zwei Jahre"], a: 1, e: "«Seit acht Monaten»." },
    { q: "Wie lange gilt ein Nicht-EU-Führerschein in der Regel?", qa: "كم تسري الرخصة؟", o: ["Ein Monat", "Sechs Monate", "Für immer"], a: 1, e: "«nur sechs Monate»." },
    { q: "Welche Prüfungen muss er bei Syrien in der Regel machen?", qa: "أي امتحانات؟", o: ["Keine", "Theorie und Praxis", "Nur Sehtest"], a: 1, e: "هذا ما قاله الموظف." },
    { q: "Was soll er ab sofort tun?", qa: "ماذا يفعل من الآن؟", o: ["Weiter fahren", "Nicht mehr fahren", "Nur nachts fahren"], a: 1, e: "«fahren Sie ab sofort nicht mehr»." },
    { q: "Welchen Kurs braucht er neben dem Sehtest? (Erste-…)", qa: "أي دورة؟", t: 1, a: ["erste-hilfe-kurs", "erste hilfe kurs", "erste-hilfe"], s: "Erste-Hilfe-Kurs", e: "الإسعافات الأولية." }
  ]
},
{
  id: "int47", col: "int", level: 1, topic: "fuehrerschein",
  title: "Anmeldung in der Fahrschule", title_ar: "التسجيل في مدرسة القيادة",
  setting_ar: "السيدة حنين تريد أن تتعلم القيادة. تذهب إلى مدرسة قيادة في فيزل لتسأل عن كل شيء.",
  speakers: { A: { name: "Frau Hanin", role: "متعلمة جديدة", g: "f" }, B: { name: "Herr Kessler", role: "معلم قيادة", g: "m" } },
  lines: [
    ["A", "Hallo! | Ich möchte den Führerschein Klasse B machen. | Wie läuft das ab?", "مرحباً! | أريد أن آخذ رخصة الفئة B. | كيف تسير الأمور؟"],
    ["B", "Herzlich willkommen! | Zuerst melden Sie sich bei uns an und stellen den Antrag beim Straßenverkehrsamt. | Dafür brauchen Sie einen Sehtest, einen Erste-Hilfe-Kurs und ein biometrisches Foto.", "أهلاً وسهلاً! | أولاً تسجلين عندنا وتقدمين الطلب في مكتب المرور. | لذلك تحتاجين فحص نظر، ودورة إسعافات أولية، وصورة بيومترية."],
    ["A", "Wo mache ich den Sehtest?", "أين أقوم بفحص النظر؟"],
    ["B", "Bei einem Optiker, das dauert nur ein paar Minuten.", "عند أخصائي النظارات، وهذا يستغرق بضع دقائق فقط."],
    ["A", "Und wie ist der Unterricht?", "وكيف الدروس؟"],
    ["B", "Es gibt Theorieunterricht hier bei uns, zweimal pro Woche abends. | Dazu lernen Sie mit einer App für die Theorieprüfung.", "يوجد درس نظري هنا عندنا، مرتين في الأسبوع مساءً. | وإلى جانب ذلك تتعلمين بتطبيق للامتحان النظري."],
    ["A", "Wie viele Fahrstunden brauche ich?", "كم حصة قيادة أحتاج؟"],
    ["B", "Es gibt Pflichtstunden, zum Beispiel auf der Autobahn und in der Nacht. | Wie viele normale Übungsstunden Sie dazu brauchen, ist bei jedem verschieden.", "توجد حصص إلزامية، مثلاً على الطريق السريع وفي الليل. | وكم حصة تدريب عادية تحتاجين إضافة لذلك، يختلف من شخص لآخر."],
    ["A", "Was kostet das ungefähr?", "كم يكلف ذلك تقريباً؟"],
    ["B", "Das hängt von den Fahrstunden ab. | Ich gebe Ihnen unsere Preisliste mit. | Viele Fahrschulen bieten auch Ratenzahlung an.", "يتوقف على عدد حصص القيادة. | سأعطيك قائمة أسعارنا. | وكثير من مدارس القيادة تعرض الدفع بالتقسيط."],
    ["A", "Kann ich auch mit Automatik lernen?", "هل يمكنني أن أتعلم على سيارة أوتوماتيك؟"],
    ["B", "Ja. | Bei uns gibt es die Möglichkeit, hauptsächlich mit Automatik zu fahren und trotzdem auch Schaltwagen fahren zu dürfen. | Die Details erkläre ich Ihnen gern beim nächsten Termin.", "نعم. | عندنا إمكانية أن تقودي بشكل أساسي سيارة أوتوماتيك ومع ذلك يُسمح لك بقيادة سيارة يدوية. | سأشرح لك التفاصيل بكل سرور في الموعد القادم."]
  ],
  phrases: [
    ["Wie läuft das ab?", "كيف تسير الأمور؟"],
    ["einen Antrag stellen", "تقديم طلب"],
    ["Das dauert nur ein paar Minuten", "يستغرق بضع دقائق فقط"],
    ["zweimal pro Woche abends", "مرتين في الأسبوع مساءً"],
    ["Das ist bei jedem verschieden", "يختلف من شخص لآخر"],
    ["Was kostet das ungefähr?", "كم يكلف تقريباً؟"],
    ["Das hängt von … ab", "يتوقف على …"],
    ["Ratenzahlung anbieten", "عرض الدفع بالتقسيط"]
  ],
  vocab: [
    ["die Fahrschule", "مدرسة القيادة"],
    ["das Straßenverkehrsamt", "مكتب المرور"],
    ["der Optiker", "أخصائي النظارات"],
    ["der Theorieunterricht", "الدرس النظري"],
    ["die Fahrstunde, -n", "حصة القيادة"],
    ["die Pflichtstunde, -n", "الحصة الإلزامية"],
    ["die Automatik", "ناقل الحركة الأوتوماتيكي"],
    ["der Schaltwagen", "السيارة اليدوية"]
  ],
  tip: "ابدأ مبكراً بفحص النظر ودورة الإسعافات الأولية لأن الطلب يستغرق وقتاً. قارن أسعار عدة مدارس قيادة. انظر أيضاً قائمة «مدرسة القيادة» في التطبيق لكل ما يقوله المعلم.",
  quiz: [
    { q: "Welche Klasse möchte Frau Hanin machen?", qa: "أي فئة؟", o: ["A", "B", "C"], a: 1, e: "«Klasse B»." },
    { q: "Wo macht man den Sehtest?", qa: "أين فحص النظر؟", o: ["Beim Hausarzt", "Beim Optiker", "In der Fahrschule"], a: 1, e: "«Bei einem Optiker»." },
    { q: "Wie oft ist Theorieunterricht?", qa: "كم مرة الدرس النظري؟", o: ["Jeden Tag", "Zweimal pro Woche", "Einmal im Monat"], a: 1, e: "«zweimal pro Woche»." },
    { q: "Wovon hängen die Kosten ab?", qa: "على ماذا تتوقف التكاليف؟", o: ["Vom Wetter", "Von den Fahrstunden", "Vom Alter"], a: 1, e: "«von den Fahrstunden»." },
    { q: "Wie heißt ein Auto mit Kupplung und Gangschaltung? (der …)", qa: "ما اسم السيارة اليدوية؟", t: 1, a: ["schaltwagen", "der schaltwagen"], s: "Der Schaltwagen.", e: "السيارة اليدوية." }
  ]
},
{
  id: "int48", col: "int", level: 1, topic: "amt",
  title: "Anmeldung zum Einbürgerungstest", title_ar: "التسجيل لامتحان التجنّس",
  setting_ar: "السيد طلال يريد التسجيل في امتحان التجنس «Leben in Deutschland». يذهب إلى مدرسة تعليم الكبار (VHS).",
  speakers: { A: { name: "Herr Talal", role: "مُراجع", g: "m" }, B: { name: "Frau Schäfer", role: "موظفة في VHS", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ich möchte mich zum Einbürgerungstest anmelden.", "نهارك سعيد. | أريد أن أسجل في امتحان التجنس."],
    ["B", "Gern. | Haben Sie schon den Test „Leben in Deutschland“ im Integrationskurs gemacht?", "بكل سرور. | هل قمت بامتحان «الحياة في ألمانيا» في دورة الاندماج؟"],
    ["A", "Ja, aber ich weiß nicht, ob das reicht.", "نعم، لكنني لا أعرف إن كان ذلك يكفي."],
    ["B", "Wenn Sie den Test „Leben in Deutschland“ bestanden haben, wird er in der Regel als Nachweis anerkannt. | Haben Sie das Zertifikat?", "إذا نجحت في امتحان «الحياة في ألمانيا»، فإنه يُعترف به عادة كإثبات. | هل عندك الشهادة؟"],
    ["A", "Hmm, ich habe nur die Teilnahmebestätigung vom Kurs.", "همم، عندي فقط تأكيد المشاركة في الدورة."],
    ["B", "Dann machen Sie am besten den Einbürgerungstest. | Er hat 33 Fragen, und Sie brauchen mindestens 17 richtige Antworten.", "إذن الأفضل أن تقوم بامتحان التجنس. | فيه 33 سؤالاً، وتحتاج على الأقل 17 إجابة صحيحة."],
    ["A", "Wie kann ich mich vorbereiten?", "كيف أستعد؟"],
    ["B", "Alle möglichen Fragen sind online beim BAMF veröffentlicht. | Es gibt auch Apps zum Üben.", "كل الأسئلة الممكنة منشورة على الإنترنت عند المكتب الاتحادي للهجرة واللاجئين. | وتوجد أيضاً تطبيقات للتدريب."],
    ["A", "Was kostet der Test?", "كم يكلف الامتحان؟"],
    ["B", "Die aktuelle Gebühr steht auf unserem Anmeldeformular. | Sie bezahlen sie bei der Anmeldung.", "الرسوم الحالية مكتوبة على استمارة التسجيل. | تدفعها عند التسجيل."],
    ["A", "Und der nächste Termin?", "والموعد القادم؟"],
    ["B", "Am 14. des nächsten Monats um 10 Uhr. | Bringen Sie bitte Ihren Pass oder Aufenthaltstitel mit.", "في 14 من الشهر القادم الساعة 10. | أحضر من فضلك جوازك أو وثيقة إقامتك."]
  ],
  phrases: [
    ["Ich möchte mich zum … anmelden", "أريد أن أسجل في …"],
    ["Ich weiß nicht, ob das reicht", "لا أعرف إن كان ذلك يكفي"],
    ["als Nachweis anerkannt", "يُعترف به كإثبات"],
    ["mindestens 17 richtige Antworten", "على الأقل 17 إجابة صحيحة"],
    ["Wie kann ich mich vorbereiten?", "كيف أستعد؟"],
    ["online veröffentlicht", "منشور على الإنترنت"],
    ["Sie bezahlen sie bei der Anmeldung", "تدفعها عند التسجيل"]
  ],
  vocab: [
    ["die Einbürgerung", "التجنس"],
    ["der Einbürgerungstest", "امتحان التجنس"],
    ["die VHS (Volkshochschule)", "مدرسة تعليم الكبار"],
    ["das Zertifikat", "الشهادة"],
    ["die Teilnahmebestätigung", "تأكيد المشاركة"],
    ["sich vorbereiten", "يستعد"],
    ["das BAMF", "المكتب الاتحادي للهجرة واللاجئين"],
    ["das Anmeldeformular", "استمارة التسجيل"]
  ],
  tip: "الأسئلة الرسمية لامتحان التجنس منشورة على موقع BAMF — تدرّب عليها كلها. احتفظ بكل الشهادات الأصلية (B1، Leben in Deutschland) في ملف واحد.",
  quiz: [
    { q: "Wo meldet sich Herr Talal an?", qa: "أين يسجل؟", o: ["Beim Jobcenter", "Bei der VHS", "Bei der Polizei"], a: 1, e: "المقدمة: VHS." },
    { q: "Was hat er vom Kurs?", qa: "ماذا عنده من الدورة؟", o: ["Das Zertifikat", "Nur die Teilnahmebestätigung", "Nichts"], a: 1, e: "هذا ما قاله." },
    { q: "Wie viele Fragen hat der Test?", qa: "كم سؤالاً؟", o: ["17", "33", "50"], a: 1, e: "«33 Fragen»." },
    { q: "Wo sind alle Fragen veröffentlicht?", qa: "أين الأسئلة منشورة؟", o: ["In der Zeitung", "Online beim BAMF", "Nirgends"], a: 1, e: "«online beim BAMF»." },
    { q: "Wie viele richtige Antworten braucht man mindestens?", qa: "كم إجابة صحيحة على الأقل؟", t: 1, a: ["17", "siebzehn"], s: "17", e: "«mindestens 17»." }
  ]
},
{
  id: "int49", col: "int", level: 2, topic: "polizei",
  title: "Notruf: Streit im Treppenhaus", title_ar: "اتصال طوارئ: شجار في درج العمارة",
  setting_ar: "يسمع السيد صالح صراخاً قوياً وضرباً في الشقة المجاورة. يخاف أن يكون أحد في خطر. يتصل بالرقم 110.",
  speakers: { A: { name: "Polizeinotruf", role: "الشرطة (110)", g: "f" }, B: { name: "Herr Saleh", role: "جار", g: "m" } },
  lines: [
    ["A", "Polizeinotruf. | Wo genau ist der Notfallort?", "طوارئ الشرطة. | أين مكان الطارئ بالضبط؟"],
    ["B", "In Wesel, Feldstraße 12, zweiter Stock. | Ich bin der Nachbar.", "في فيزل، شارع فيلد 12، الطابق الثاني. | أنا الجار."],
    ["A", "Was ist passiert?", "ماذا حدث؟"],
    ["B", "In der Wohnung neben mir schreit eine Frau um Hilfe. | Ich höre, wie Möbel umfallen, und ein Mann brüllt.", "في الشقة المجاورة لي تصرخ امرأة طالبة النجدة. | أسمع أثاثاً يسقط، ورجلاً يصرخ بشدة."],
    ["A", "Sind Kinder in der Wohnung?", "هل يوجد أطفال في الشقة؟"],
    ["B", "Ich glaube ja, ein kleines Kind weint auch.", "أعتقد ذلك، طفل صغير يبكي أيضاً."],
    ["A", "Ein Streifenwagen ist unterwegs. | Bitte gehen Sie nicht selbst in die Wohnung. | Bleiben Sie in Sicherheit.", "سيارة دورية في الطريق. | من فضلك لا تدخل الشقة بنفسك. | ابقَ في أمان."],
    ["B", "Okay. | Soll ich unten die Haustür öffnen?", "حسناً. | هل أفتح باب العمارة في الأسفل؟"],
    ["A", "Ja, das wäre gut, wenn es für Sie sicher ist. | Wie ist Ihr Name und Ihre Telefonnummer?", "نعم، سيكون ذلك جيداً، إذا كان آمناً لك. | ما اسمك ورقم هاتفك؟"],
    ["B", "Saleh, 0176 23456789.", "صالح، 0176 23456789."],
    ["A", "Danke, Herr Saleh. | Bleiben Sie in der Nähe des Telefons, falls wir Fragen haben. | Sie haben richtig gehandelt.", "شكراً يا سيد صالح. | ابقَ قريباً من الهاتف إذا كانت لدينا أسئلة. | لقد تصرفت بشكل صحيح."]
  ],
  phrases: [
    ["Wo genau ist der Notfallort?", "أين مكان الطارئ بالضبط؟"],
    ["Was ist passiert?", "ماذا حدث؟"],
    ["Eine Frau schreit um Hilfe", "امرأة تصرخ طالبة النجدة"],
    ["Ein Streifenwagen ist unterwegs", "سيارة دورية في الطريق"],
    ["Bleiben Sie in Sicherheit", "ابقَ في أمان"],
    ["wenn es für Sie sicher ist", "إذا كان آمناً لك"],
    ["falls wir Fragen haben", "إذا كانت لدينا أسئلة"],
    ["Sie haben richtig gehandelt", "تصرفت بشكل صحيح"]
  ],
  vocab: [
    ["der Notruf", "اتصال الطوارئ"],
    ["der Notfallort", "مكان الطارئ"],
    ["der Stock / das Stockwerk", "الطابق"],
    ["schreien", "يصرخ"],
    ["brüllen", "يصرخ بشدة / يزمجر"],
    ["der Streifenwagen", "سيارة الدورية"],
    ["das Treppenhaus", "درج العمارة"],
    ["die häusliche Gewalt", "العنف المنزلي"]
  ],
  tip: "عند الاتصال بالطوارئ أجب على «الأسئلة الخمسة»: أين؟ ماذا حدث؟ كم شخصاً؟ من يتصل؟ انتظر الأسئلة. لا تعرّض نفسك للخطر. خط مساعدة العنف ضد المرأة: 116 016 (بعدة لغات).",
  quiz: [
    { q: "Wo ist der Notfallort?", qa: "أين المكان؟", o: ["Bahnhofstraße 5", "Feldstraße 12, zweiter Stock", "Marktplatz"], a: 1, e: "هذا ما قاله صالح." },
    { q: "Wer schreit um Hilfe?", qa: "من تصرخ؟", o: ["Ein Kind", "Eine Frau", "Ein Hund"], a: 1, e: "«schreit eine Frau um Hilfe»." },
    { q: "Was soll Herr Saleh nicht tun?", qa: "ماذا لا يفعل؟", o: ["Anrufen", "Selbst in die Wohnung gehen", "Die Haustür öffnen"], a: 1, e: "«gehen Sie nicht selbst in die Wohnung»." },
    { q: "Was ist ein Streifenwagen?", qa: "ما Streifenwagen؟", o: ["Ein Krankenwagen", "Ein Polizeiauto", "Ein Taxi"], a: 1, e: "سيارة دورية الشرطة." },
    { q: "Welche Nummer ruft man für die Polizei?", qa: "أي رقم للشرطة؟", t: 1, a: ["110"], s: "110", e: "110 = الشرطة، 112 = الإسعاف والإطفاء." }
  ]
},
{
  id: "int50", col: "int", level: 3, topic: "schule",
  title: "Beurlaubung vor den Ferien", title_ar: "إجازة قبل العطلة المدرسية",
  setting_ar: "السيد حسام يريد السفر مع عائلته لحضور عرس في تركيا، وتذاكر الطيران أرخص قبل العطلة بأسبوع. يسأل مديرة المدرسة إن كان يمكن إعطاء ابنه إجازة.",
  speakers: { A: { name: "Herr Hussam", role: "أب", g: "m" }, B: { name: "Frau Dr. Nowak", role: "مديرة المدرسة", g: "f" } },
  lines: [
    ["A", "Frau Dr. Nowak, ich habe eine Bitte. | Wir möchten zu einer Hochzeit in der Türkei fliegen. | Könnte mein Sohn die letzte Woche vor den Sommerferien frei bekommen?", "سيدة نوفاك، عندي طلب. | نريد أن نسافر إلى عرس في تركيا. | هل يمكن أن يحصل ابني على إجازة في الأسبوع الأخير قبل العطلة الصيفية؟"],
    ["B", "Ich verstehe den Wunsch, Herr Hussam. | Aber direkt vor und nach den Ferien darf die Schule in NRW grundsätzlich nicht beurlauben.", "أفهم الرغبة يا سيد حسام. | لكن مباشرة قبل العطلة وبعدها لا يُسمح للمدرسة في NRW من حيث المبدأ بإعطاء إجازة."],
    ["A", "Auch nicht für eine Familienfeier? | Es ist die Hochzeit meines Bruders.", "ولا حتى لاحتفال عائلي؟ | إنه عرس أخي."],
    ["B", "Das ist ein schöner Anlass, aber leider ist das kein Ausnahmegrund vor den Ferien. | Ausnahmen gibt es nur in ganz besonderen Härtefällen, und die müssen nachgewiesen werden.", "هذه مناسبة جميلة، لكن للأسف ليست سبباً استثنائياً قبل العطلة. | الاستثناءات توجد فقط في حالات قاسية خاصة جداً، ويجب إثباتها."],
    ["A", "Und was passiert, wenn wir trotzdem fliegen?", "وماذا يحدث إذا سافرنا مع ذلك؟"],
    ["B", "Dann fehlt Ihr Sohn unentschuldigt. | Die Schule muss das melden, und es kann ein Bußgeld geben. | Ich rate Ihnen wirklich davon ab.", "عندها يكون ابنك غائباً بدون عذر. | يجب على المدرسة أن تبلغ عن ذلك، وقد تكون هناك غرامة. | أنصحك حقاً بعدم فعل ذلك."],
    ["A", "Verstehe. | Gibt es eine andere Lösung?", "فهمت. | هل يوجد حل آخر؟"],
    ["B", "Vielleicht kann Ihr Sohn mit seiner Mutter in den Ferien nachfliegen? | Oder Sie fliegen allein vor und die Familie kommt am ersten Ferientag.", "ربما يمكن لابنك أن يلحق بكم مع أمه في العطلة؟ | أو تسافر أنت وحدك قبلهم وتأتي العائلة في أول يوم من العطلة."],
    ["A", "Die Hochzeit ist leider am Samstag vor den Ferien.", "العرس للأسف يوم السبت قبل العطلة."],
    ["B", "Ein Samstag ist ja schulfrei. | Wenn Sie am Freitagnachmittag nach dem Unterricht fliegen, verpasst er nichts.", "السبت يوم بلا مدرسة. | إذا سافرتم يوم الجمعة بعد الظهر بعد الدروس، فلن يفوته شيء."],
    ["A", "Stimmt, daran habe ich nicht gedacht! | Dann buchen wir einen Flug am Freitagabend.", "صحيح، لم أفكر في ذلك! | إذن نحجز رحلة مساء الجمعة."]
  ],
  phrases: [
    ["Ich habe eine Bitte", "عندي طلب"],
    ["Könnte er frei bekommen?", "هل يمكن أن يحصل على إجازة؟"],
    ["Ich verstehe den Wunsch", "أفهم الرغبة"],
    ["ein schöner Anlass", "مناسبة جميلة"],
    ["kein Ausnahmegrund", "ليس سبباً استثنائياً"],
    ["Ich rate Ihnen davon ab", "أنصحك بعدم فعل ذلك"],
    ["Gibt es eine andere Lösung?", "هل يوجد حل آخر؟"],
    ["Daran habe ich nicht gedacht", "لم أفكر في ذلك"]
  ],
  vocab: [
    ["die Beurlaubung", "الإجازة (من المدرسة)"],
    ["die Sommerferien (Pl.)", "العطلة الصيفية"],
    ["die Familienfeier", "الاحتفال العائلي"],
    ["der Härtefall, -fälle", "الحالة القاسية"],
    ["unentschuldigt", "بدون عذر"],
    ["das Bußgeld", "الغرامة"],
    ["nachfliegen", "يلحق بالطائرة لاحقاً"],
    ["schulfrei", "بلا مدرسة"]
  ],
  tip: "في ألمانيا التعليم إلزامي. السفر قبل العطلة أو بعدها بدون إذن قد يؤدي إلى غرامة. اسأل المدرسة مبكراً وابحث عن حل مع المدرسة، لا ضدها.",
  quiz: [
    { q: "Warum möchte die Familie fliegen?", qa: "لماذا السفر؟", o: ["Urlaub am Meer", "Hochzeit des Bruders", "Arzttermin"], a: 1, e: "«die Hochzeit meines Bruders»." },
    { q: "Darf die Schule direkt vor den Ferien beurlauben?", qa: "هل تعطي المدرسة إجازة قبل العطلة؟", o: ["Ja, immer", "Grundsätzlich nicht", "Nur im Winter"], a: 1, e: "«grundsätzlich nicht»." },
    { q: "Was kann passieren, wenn man trotzdem fliegt?", qa: "ماذا قد يحدث؟", o: ["Nichts", "Ein Bußgeld", "Eine Belohnung"], a: 1, e: "«es kann ein Bußgeld geben»." },
    { q: "Welche Lösung finden sie am Ende?", qa: "ما الحل؟", o: ["Nicht zur Hochzeit fliegen", "Freitagabend nach dem Unterricht fliegen", "Eine Woche früher fliegen"], a: 1, e: "هذا ما قرره الأب." },
    { q: "An welchem Tag ist die Hochzeit?", qa: "في أي يوم العرس؟", t: 1, a: ["samstag", "am samstag"], s: "Am Samstag.", e: "«am Samstag vor den Ferien»." }
  ]
},
{
  id: "int51", col: "int", level: 2, topic: "arbeit",
  title: "Der Lohn ist nicht gekommen", title_ar: "الراتب لم يصل",
  setting_ar: "السيد أحمد يعمل منذ ثلاثة أشهر في شركة تنظيف في فيزل. حسب عقده يجب أن يصل الراتب حتى ثالث يوم عمل من الشهر التالي، لكن اليوم هو العاشر من نوفمبر وراتب أكتوبر لم يصل. يتحدث مع مديره.",
  speakers: { A: { name: "Herr Lorenz", role: "مدير شركة التنظيف", g: "m" }, B: { name: "Herr Ahmad", role: "عامل تنظيف", g: "m" } },
  lines: [
    ["B", "Guten Morgen, Herr Lorenz. | Haben Sie kurz Zeit? | Es geht um meinen Lohn.", "صباح الخير يا سيد لورنتس. | هل عندك وقت قصير؟ | الأمر يتعلّق براتبي."],
    ["A", "Morgen, Herr Ahmad. | Was ist denn damit?", "صباح الخير يا سيد أحمد. | ما به؟"],
    ["B", "Mein Lohn für Oktober ist noch nicht auf meinem Konto. | Laut Arbeitsvertrag hätte er spätestens am dritten Werktag im November kommen müssen. | Heute ist schon der Zehnte.", "راتبي عن شهر أكتوبر لم يصل بعد إلى حسابي. | حسب عقد العمل كان يجب أن يصل على أبعد تقدير في ثالث يوم عمل من نوفمبر. | واليوم هو العاشر."],
    ["A", "Ja, ich weiß. | Wir haben gerade ein kleines Problem, ein großer Kunde hat noch nicht bezahlt. | Das Geld kommt bestimmt nächste Woche.", "نعم، أعرف. | عندنا حالياً مشكلة صغيرة، زبون كبير لم يدفع بعد. | المال سيأتي بالتأكيد الأسبوع القادم."],
    ["B", "Ich verstehe, dass das für die Firma schwierig ist. | Aber ich muss meine Miete zahlen, und mein Vermieter wartet schon.", "أفهم أن هذا صعب على الشركة. | لكن يجب أن أدفع إيجاري، ومؤجّري ينتظر منذ أيام."],
    ["A", "Können Sie nicht noch ein paar Tage warten? | Die anderen beschweren sich auch nicht.", "ألا تستطيع أن تنتظر بضعة أيام أخرى؟ | الآخرون أيضاً لا يشتكون."],
    ["B", "Ich habe meine Arbeit im Oktober vollständig gemacht. | Deshalb habe ich ein Recht auf meinen Lohn, egal ob ein Kunde bezahlt hat oder nicht.", "قمت بعملي في أكتوبر كاملاً. | لذلك لي الحقّ في راتبي، سواء دفع زبون أم لا."],
    ["A", "Na ja, rechtlich haben Sie natürlich recht.", "حسناً، من الناحية القانونية معك حقّ طبعاً."],
    ["B", "Können Sie mir bitte ein festes Datum nennen?", "هل تستطيع من فضلك أن تحدّد لي تاريخاً ثابتاً؟"],
    ["A", "Spätestens am Freitag nächster Woche.", "على أبعد تقدير يوم الجمعة من الأسبوع القادم."],
    ["B", "Gut. | Dann bitte ich Sie, mir das kurz schriftlich zu bestätigen, eine E-Mail reicht. | Und ich brauche noch meine Lohnabrechnung für Oktober.", "جيد. | إذن أرجو أن تؤكّد لي ذلك كتابياً باختصار، رسالة بريد إلكتروني تكفي. | وأحتاج أيضاً إلى كشف راتبي عن أكتوبر."],
    ["A", "Die Abrechnung schicke ich Ihnen heute, die E-Mail auch.", "سأرسل لك الكشف اليوم، والرسالة أيضاً."],
    ["B", "Danke. | Ich möchte ehrlich sein: | Wenn das Geld bis Freitag nicht da ist, lasse ich mich beraten, wie es weitergeht.", "شكراً. | أريد أن أكون صريحاً: | إذا لم يصل المال حتى الجمعة، سأطلب استشارة لأعرف كيف أتابع."],
    ["A", "Das verstehe ich. | Es tut mir leid, dass es so gelaufen ist.", "أفهم ذلك. | يؤسفني أن الأمور جرت هكذا."],
    ["B", "Danke für das Gespräch. | Ich arbeite gern hier und hoffe, dass so etwas nicht wieder passiert.", "شكراً على الحديث. | أحبّ العمل هنا وآمل ألّا يتكرّر مثل هذا الأمر."]
  ],
  phrases: [
    ["Es geht um meinen Lohn", "الأمر يتعلّق براتبي"],
    ["laut Arbeitsvertrag", "حسب عقد العمل"],
    ["Er hätte spätestens … kommen müssen", "كان يجب أن يصل على أبعد تقدير …"],
    ["Ich habe ein Recht auf …", "لي الحقّ في …"],
    ["egal ob … oder nicht", "سواء … أم لا"],
    ["ein festes Datum nennen", "يحدّد تاريخاً ثابتاً"],
    ["schriftlich bestätigen", "يؤكّد كتابياً"],
    ["Ich möchte ehrlich sein", "أريد أن أكون صريحاً"],
    ["Ich lasse mich beraten", "سأطلب استشارة"]
  ],
  vocab: [
    ["der Lohn, -¨e", "الأجر / الراتب"],
    ["das Konto, Konten", "الحساب البنكي"],
    ["der Werktag, -e", "يوم العمل"],
    ["die Lohnabrechnung, -en", "كشف الراتب"],
    ["vollständig", "كاملاً"],
    ["rechtlich", "من الناحية القانونية"],
    ["sich beschweren", "يشتكي"]
  ],
  tip: "الراتب يجب دفعه في الموعد المكتوب في العقد أو في الاتفاقية الجماعية، حتى لو كانت الشركة في ضائقة. من حقّك أيضاً الحصول على كشف راتب مكتوب. انتبه: كثير من العقود فيها «مهلة سقوط» (Ausschlussfrist) — غالباً ثلاثة أشهر — يجب خلالها المطالبة بالمال كتابياً وإلا قد يضيع الحق (لا ينطبق ذلك على الحدّ الأدنى للأجور). الحدّ الأدنى للأجور في 2026: ‏13,90 يورو إجمالاً للساعة، ومن 1/1/2027 ‏14,60 يورو. للمساعدة: النقابة (Gewerkschaft)، مشروع «Faire Integration» للمهاجرين، أو مكتب تسجيل الدعاوى (Rechtsantragstelle) في محكمة العمل — في الدرجة الأولى لا تحتاج إلى محامٍ.",
  quiz: [
    { q: "Für welchen Monat fehlt Ahmads Lohn?", qa: "عن أيّ شهر ينقص راتب أحمد؟", o: ["September", "Oktober", "November"], a: 1, e: "«Mein Lohn für Oktober …»." },
    { q: "Warum hat der Chef nicht gezahlt?", qa: "لماذا لم يدفع المدير؟", o: ["Ahmad war krank", "Ein großer Kunde hat noch nicht bezahlt", "Die Bank hatte einen Fehler"], a: 1, e: "هذا ما قاله المدير." },
    { q: "Was verlangt Ahmad außer dem Datum?", qa: "ماذا يطلب أحمد بالإضافة إلى التاريخ؟", o: ["Eine Gehaltserhöhung", "Eine schriftliche Bestätigung und die Lohnabrechnung", "Einen neuen Vertrag"], a: 1, e: "هذا ما طلبه." },
    { q: "Was macht Ahmad, wenn das Geld bis Freitag nicht da ist?", qa: "ماذا يفعل أحمد إذا لم يصل المال حتى الجمعة؟", o: ["Er kündigt sofort", "Er lässt sich beraten", "Er wartet einfach weiter"], a: 1, e: "«lasse ich mich beraten»." },
    { q: "Ergänzen Sie: „Ich habe ein … auf meinen Lohn.“", qa: "أكمل", t: 1, a: ["recht"], s: "Recht", e: "«ein Recht auf etwas haben» = له الحقّ في شيء." }
  ]
},
{
  id: "int52", col: "int", level: 2, topic: "arbeit",
  title: "Überstunden: Wer bezahlt die Stunden?", title_ar: "الساعات الإضافية: من يدفع ثمنها؟",
  setting_ar: "السيدة لينا تعمل بائعة في متجر أدوية ومستحضرات تجميل في فيزل، بعقد 30 ساعة في الأسبوع. منذ ستة أسابيع تعمل تقريباً 38 ساعة. تتحدث مع مديرة الفرع.",
  speakers: { A: { name: "Frau Becker", role: "مديرة الفرع", g: "f" }, B: { name: "Frau Lina", role: "بائعة", g: "f" } },
  lines: [
    ["B", "Frau Becker, kann ich Sie nach Ladenschluss kurz sprechen?", "سيدة بيكر، هل أستطيع أن أتحدث معكِ قليلاً بعد إغلاق المحل؟"],
    ["A", "Natürlich, worum geht es?", "طبعاً، عن أيّ شيء يدور الأمر؟"],
    ["B", "Um meine Arbeitszeit. | In meinem Vertrag stehen 30 Stunden pro Woche. | Seit sechs Wochen arbeite ich aber fast jede Woche 38 Stunden.", "عن ساعات عملي. | في عقدي مكتوب 30 ساعة في الأسبوع. | لكنني منذ ستة أسابيع أعمل تقريباً كل أسبوع 38 ساعة."],
    ["A", "Ja, weil zwei Kolleginnen krank sind. | Ich bin froh, dass Sie so flexibel sind.", "نعم، لأن زميلتين مريضتان. | أنا سعيدة لأنكِ مرنة إلى هذا الحد."],
    ["B", "Ich helfe gern, wenn es nötig ist. | Aber auf meiner Gehaltsabrechnung sehe ich die Überstunden nicht.", "أساعد بكل سرور عندما يكون ذلك ضرورياً. | لكنني لا أرى الساعات الإضافية في كشف راتبي."],
    ["A", "Hm, ehrlich gesagt dachte ich, das ist mit dem Gehalt abgegolten.", "همم، بصراحة ظننت أن ذلك مشمول بالراتب."],
    ["B", "Ich habe mir jeden Tag aufgeschrieben, wann ich angefangen und aufgehört habe. | Insgesamt sind es 46 Stunden. | Und Sie haben mich ja jedes Mal gebeten, länger zu bleiben.", "كتبت كل يوم متى بدأت ومتى انتهيت. | المجموع 46 ساعة. | وأنتِ طلبتِ منّي في كل مرة أن أبقى أطول."],
    ["A", "Das stimmt, das kann ich nicht bestreiten. | Was schlagen Sie vor?", "هذا صحيح، لا أستطيع إنكار ذلك. | ماذا تقترحين؟"],
    ["B", "Entweder bekomme ich die Stunden bezahlt oder ich bekomme dafür frei. | Am liebsten wäre mir ein Teil Freizeitausgleich in den Herbstferien, wegen meiner Kinder.", "إمّا أن تُدفع لي الساعات أو أحصل مقابلها على أيام راحة. | أكثر ما يناسبني جزء منها كأيام راحة في عطلة الخريف، بسبب أطفالي."],
    ["A", "Das klingt fair. | Ich vergleiche Ihre Liste mit unserer Zeiterfassung und spreche mit der Personalabteilung.", "هذا يبدو عادلاً. | سأقارن قائمتكِ مع سجلّ تسجيل الوقت عندنا وأتحدث مع قسم الموظفين."],
    ["B", "Danke. | Noch etwas: | Letzte Woche hatte ich zweimal Spätschicht bis 21 Uhr und am nächsten Morgen Frühschicht um sieben.", "شكراً. | وشيء آخر: | الأسبوع الماضي كانت عندي مرتين مناوبة مسائية حتى الساعة التاسعة ليلاً، وفي الصباح التالي مناوبة صباحية في السابعة."],
    ["A", "Oh, das sind nur zehn Stunden Pause dazwischen.", "أوه، هذه عشر ساعات راحة فقط بينهما."],
    ["B", "Genau. | Ich habe gelesen, dass man zwischen zwei Arbeitstagen in der Regel elf Stunden Ruhezeit haben muss.", "بالضبط. | قرأت أنه يجب أن تكون بين يومي عمل عادةً إحدى عشرة ساعة راحة."],
    ["A", "Da haben Sie recht, das war mein Fehler bei der Planung. | Das passiert nicht wieder.", "معكِ حقّ، كان هذا خطئي في التخطيط. | لن يتكرّر ذلك."],
    ["B", "Danke, dass Sie so offen sind. | Ich arbeite gern hier, aber ich muss auch auf meine Gesundheit und meine Familie achten.", "شكراً لأنكِ صريحة إلى هذا الحد. | أحبّ العمل هنا، لكن يجب أن أنتبه أيضاً لصحّتي وعائلتي."],
    ["A", "Das verstehe ich gut. | Ich gebe Ihnen bis Ende der Woche Bescheid.", "أفهم ذلك جيداً. | سأخبركِ حتى نهاية الأسبوع."]
  ],
  phrases: [
    ["Kann ich Sie kurz sprechen?", "هل أستطيع أن أتحدث معك قليلاً؟"],
    ["Worum geht es?", "عن أيّ شيء يدور الأمر؟"],
    ["Das ist mit dem Gehalt abgegolten", "هذا مشمول بالراتب"],
    ["Das kann ich nicht bestreiten", "لا أستطيع إنكار ذلك"],
    ["Was schlagen Sie vor?", "ماذا تقترح؟"],
    ["Entweder … oder …", "إمّا … أو …"],
    ["Am liebsten wäre mir …", "أكثر ما يناسبني …"],
    ["Das klingt fair", "هذا يبدو عادلاً"],
    ["Ich gebe Ihnen Bescheid", "سأخبرك"]
  ],
  vocab: [
    ["die Überstunde, -n", "الساعة الإضافية"],
    ["die Arbeitszeit, -en", "ساعات العمل"],
    ["der Freizeitausgleich", "التعويض بأيام / ساعات راحة"],
    ["die Zeiterfassung", "تسجيل وقت العمل"],
    ["die Personalabteilung", "قسم الموظفين"],
    ["die Ruhezeit, -en", "فترة الراحة (بين يومي عمل)"],
    ["der Ladenschluss", "إغلاق المحل"],
    ["flexibel", "مرن"]
  ],
  tip: "حسب قانون ساعات العمل (ArbZG): الحدّ عادةً 8 ساعات يومياً، ويمكن حتى 10 ساعات إذا كان المعدّل 8 ساعات على مدى ستة أشهر. وبين يومي عمل يجب عادةً 11 ساعة راحة متواصلة. الساعات الإضافية تُدفع أو تُعوَّض براحة عندما يطلبها صاحب العمل أو يقبلها. سجّل دائماً بنفسك بداية ونهاية عملك. العبارات العامة في العقد مثل «كل الساعات الإضافية مشمولة بالراتب» تكون غالباً غير صالحة قانونياً — اسأل مجلس العمال أو النقابة.",
  quiz: [
    { q: "Wie viele Stunden steht in Linas Vertrag?", qa: "كم ساعة مكتوبة في عقد لينا؟", o: ["38 Stunden", "30 Stunden", "40 Stunden"], a: 1, e: "«In meinem Vertrag stehen 30 Stunden pro Woche»." },
    { q: "Wie viele Überstunden hat Lina insgesamt?", qa: "كم ساعة إضافية عند لينا بالمجموع؟", o: ["38", "46", "30"], a: 1, e: "«Insgesamt sind es 46 Stunden»." },
    { q: "Was wünscht sich Lina am liebsten?", qa: "ماذا تفضّل لينا؟", o: ["Nur Geld", "Einen Teil Freizeitausgleich in den Herbstferien", "Eine neue Stelle"], a: 1, e: "هذا ما قالته." },
    { q: "Welches Problem gab es letzte Woche?", qa: "ما المشكلة التي حدثت الأسبوع الماضي؟", o: ["Lina war krank", "Zwischen zwei Schichten waren nur zehn Stunden Pause", "Der Laden war zu"], a: 1, e: "الراحة يجب أن تكون عادةً 11 ساعة." },
    { q: "Ergänzen Sie: „Ich gebe Ihnen bis Ende der Woche …“", qa: "أكمل", t: 1, a: ["bescheid"], s: "Bescheid", e: "«Bescheid geben» = يُخبر." }
  ]
},
{
  id: "int53", col: "int", level: 3, topic: "arbeit",
  title: "Mobbing: Gespräch mit dem Betriebsrat", title_ar: "التنمّر في العمل: حديث مع مجلس العمال",
  setting_ar: "السيد كريم يعمل على آلة في مصنع في فيزل. منذ ثلاثة أشهر يسخر منه رئيس الوردية ويعطيه دائماً أسوأ المهام ولا يدعوه إلى اجتماعات الفريق. كريم يذهب إلى عضوة في مجلس العمال (Betriebsrat).",
  speakers: { A: { name: "Frau Neumann", role: "عضوة في مجلس العمال", g: "f" }, B: { name: "Herr Karim", role: "عامل على آلة", g: "m" } },
  lines: [
    ["A", "Kommen Sie rein, Herr Karim. | Setzen Sie sich. | Alles, was Sie mir erzählen, bleibt vertraulich. | Wir unternehmen nichts ohne Ihr Einverständnis.", "تفضّل يا سيد كريم. | اجلس. | كل ما تحكيه لي يبقى سرّياً. | لن نقوم بأي شيء دون موافقتك."],
    ["B", "Danke, das ist mir wichtig. | Es fällt mir nicht leicht, darüber zu sprechen.", "شكراً، هذا مهمّ بالنسبة لي. | ليس من السهل عليّ أن أتحدث عن ذلك."],
    ["A", "Lassen Sie sich Zeit. | Was ist passiert?", "خذ وقتك. | ماذا حدث؟"],
    ["B", "Seit etwa drei Monaten macht sich mein Schichtleiter vor allen über mich lustig. | Er macht meine Aussprache nach, und die anderen lachen.", "منذ حوالي ثلاثة أشهر يسخر منّي رئيس الوردية أمام الجميع. | يقلّد طريقة نطقي، والآخرون يضحكون."],
    ["A", "Ist das einmal passiert oder regelmäßig?", "هل حدث ذلك مرة واحدة أم بشكل متكرّر؟"],
    ["B", "Fast jeden Tag. | Außerdem gibt er mir immer die schmutzigsten Arbeiten. | Und zur Teambesprechung am Montag lädt er mich nicht mehr ein. | Ich erfahre wichtige Informationen erst danach.", "تقريباً كل يوم. | بالإضافة إلى ذلك يعطيني دائماً أوسخ الأعمال. | ولم يعد يدعوني إلى اجتماع الفريق يوم الإثنين. | أعرف المعلومات المهمة بعده فقط."],
    ["A", "Das klingt sehr belastend. | Wie geht es Ihnen damit?", "هذا يبدو مرهقاً جداً. | كيف حالك مع هذا الوضع؟"],
    ["B", "Ehrlich gesagt nicht gut. | Ich schlafe schlecht und habe Bauchschmerzen, wenn ich zur Arbeit fahre.", "بصراحة لست بخير. | أنام بشكل سيّئ وتؤلمني بطني عندما أذهب إلى العمل."],
    ["A", "Das sollten Sie bitte auch Ihrem Hausarzt sagen. | Ihre Gesundheit geht vor. | Haben Sie aufgeschrieben, was passiert ist?", "يجب أن تقول ذلك أيضاً لطبيب العائلة من فضلك. | صحّتك تأتي أولاً. | هل كتبت ما حدث؟"],
    ["B", "Nur ein paar Sachen im Handy.", "فقط بعض الأشياء في الهاتف."],
    ["A", "Ich empfehle Ihnen ein Mobbing-Tagebuch. | Schreiben Sie jeden Vorfall auf: Datum, Uhrzeit, was genau gesagt oder gemacht wurde und wer dabei war. | Das ist später sehr wichtig als Beweis.", "أنصحك بدفتر يوميات للتنمّر. | اكتب كل حادثة: التاريخ، الوقت، ماذا قيل أو فُعل بالضبط، ومن كان حاضراً. | هذا مهمّ جداً لاحقاً كدليل."],
    ["B", "Gibt es Kollegen, die das bestätigen könnten? | Ich glaube, Herr Petrović hat einiges gesehen.", "هل يوجد زملاء يستطيعون تأكيد ذلك؟ | أعتقد أن السيد بتروفيتش رأى أشياء كثيرة."],
    ["A", "Gut, das notieren wir. | Sie haben das Recht, sich offiziell zu beschweren, beim Arbeitgeber oder bei uns, dem Betriebsrat. | Der Arbeitgeber muss Sie vor solchem Verhalten schützen.", "جيد، سنسجّل ذلك. | لديك الحقّ في تقديم شكوى رسمية، لدى صاحب العمل أو لدينا، أي مجلس العمال. | صاحب العمل ملزَم بحمايتك من مثل هذا السلوك."],
    ["B", "Ich habe Angst, dass es dann noch schlimmer wird.", "أخاف أن يصبح الوضع أسوأ بعد ذلك."],
    ["A", "Das verstehe ich. | Wegen einer berechtigten Beschwerde dürfen Ihnen keine Nachteile entstehen. | Wenn Sie möchten, begleite ich Sie zu einem Gespräch mit der Personalleitung.", "أفهم ذلك. | لا يجوز أن تتضرّر بسبب شكوى مشروعة. | إذا أردت، أرافقك إلى حديث مع إدارة الموظفين."],
    ["B", "Ja, das wäre mir lieber, als allein hinzugehen.", "نعم، هذا أفضل لي من الذهاب وحدي."],
    ["A", "Dann machen wir es so: | Sie führen zwei Wochen das Tagebuch, und dann treffen wir uns wieder und bereiten das Gespräch vor.", "إذن نفعل هكذا: | تكتب اليوميات لمدّة أسبوعين، ثم نلتقي مرة أخرى ونحضّر للحديث."],
    ["B", "Vielen Dank, Frau Neumann. | Es tut gut, dass mir jemand zuhört.", "شكراً جزيلاً يا سيدة نويمان. | من المريح أن يستمع إليّ أحد."]
  ],
  phrases: [
    ["Alles bleibt vertraulich", "كل شيء يبقى سرّياً"],
    ["ohne Ihr Einverständnis", "دون موافقتك"],
    ["Es fällt mir nicht leicht, …", "ليس من السهل عليّ أن …"],
    ["Lassen Sie sich Zeit", "خذ وقتك"],
    ["sich über jemanden lustig machen", "يسخر من شخص"],
    ["Das klingt sehr belastend", "هذا يبدو مرهقاً جداً"],
    ["Ihre Gesundheit geht vor", "صحّتك تأتي أولاً"],
    ["sich offiziell beschweren", "يقدّم شكوى رسمية"],
    ["Es dürfen Ihnen keine Nachteile entstehen", "لا يجوز أن تتضرّر"],
    ["Es tut gut, dass mir jemand zuhört", "من المريح أن يستمع إليّ أحد"]
  ],
  vocab: [
    ["das Mobbing", "التنمّر / المضايقة الممنهجة"],
    ["der Betriebsrat, -¨e", "مجلس العمال (ممثّلو الموظفين)"],
    ["der Schichtleiter, -", "رئيس الوردية"],
    ["die Aussprache", "طريقة النطق"],
    ["vertraulich", "سرّي"],
    ["belastend", "مرهِق نفسياً"],
    ["das Tagebuch, -¨er", "دفتر اليوميات"],
    ["der Beweis, -e", "الدليل"],
    ["der Nachteil, -e", "الضرر / العيب"],
    ["die Personalleitung", "إدارة الموظفين"]
  ],
  tip: "مجلس العمال (Betriebsrat) يمثّل الموظفين ويمكن أن يُنتخب في الشركات التي فيها خمسة موظفين دائمين على الأقل. كل موظف يحقّ له تقديم شكوى لدى صاحب العمل أو لدى مجلس العمال، ولا يجوز معاقبته بسبب ذلك. صاحب العمل ملزَم بحماية موظّفيه. أهم أداة: دفتر يوميات التنمّر بالتواريخ والشهود. إذا كانت المضايقة بسبب الأصل أو الدين، يحميك أيضاً قانون المساواة (AGG). وإذا تأثّرت صحّتك، اذهب إلى طبيب العائلة.",
  quiz: [
    { q: "Was macht der Schichtleiter?", qa: "ماذا يفعل رئيس الوردية؟", o: ["Er lobt Karim", "Er macht Karims Aussprache nach", "Er gibt ihm mehr Lohn"], a: 1, e: "«Er macht meine Aussprache nach»." },
    { q: "Welche Gesundheitsprobleme hat Karim?", qa: "ما المشاكل الصحية التي عند كريم؟", o: ["Kopfschmerzen und Fieber", "Schlafprobleme und Bauchschmerzen", "Rückenschmerzen"], a: 1, e: "هذا ما قاله." },
    { q: "Was soll Karim in ein Mobbing-Tagebuch schreiben?", qa: "ماذا يكتب كريم في يوميات التنمّر؟", o: ["Nur seine Gefühle", "Datum, Uhrzeit, was passiert ist und wer dabei war", "Seine Arbeitszeiten"], a: 1, e: "هذا ما نصحت به." },
    { q: "Was bietet Frau Neumann an?", qa: "ماذا تعرض السيدة نويمان؟", o: ["Den Schichtleiter zu kündigen", "Ihn zum Gespräch mit der Personalleitung zu begleiten", "Ihm eine neue Stelle zu suchen"], a: 1, e: "«begleite ich Sie zu einem Gespräch»." },
    { q: "Ergänzen Sie: „Alles, was Sie mir erzählen, bleibt …“", qa: "أكمل", t: 1, a: ["vertraulich"], s: "vertraulich", e: "«vertraulich» = سرّي." }
  ]
},
{
  id: "int54", col: "int", level: 3, topic: "arbeit",
  title: "Die Kündigung ist da: Was jetzt?", title_ar: "وصل إشعار الفصل: ماذا الآن؟",
  setting_ar: "السيد فادي يعمل منذ ثلاث سنوات في المستودع لدى شركة شحن فيها 80 موظفاً. يوم 20 نوفمبر وصلته رسالة فصل موقّعة. هو عضو في نقابة، فيذهب بعد يومين إلى مستشارة قانونية في النقابة.",
  speakers: { A: { name: "Frau Yılmaz", role: "مستشارة قانونية في النقابة", g: "f" }, B: { name: "Herr Fadi", role: "عامل مستودع", g: "m" } },
  lines: [
    ["A", "Guten Tag, Herr Fadi. | Sie haben am Telefon gesagt, dass Sie eine Kündigung bekommen haben. | Haben Sie den Brief dabei?", "نهارك سعيد يا سيد فادي. | قلت على الهاتف إنك تلقّيت إشعار فصل. | هل الرسالة معك؟"],
    ["B", "Ja, hier. | Er kam am 20. November mit der Post.", "نعم، تفضّلي. | وصلت يوم 20 نوفمبر بالبريد."],
    ["A", "Danke. | Gut, die Kündigung ist schriftlich und vom Geschäftsführer unterschrieben, das ist Pflicht. | Als Grund steht hier: betriebsbedingt, wegen weniger Aufträge.", "شكراً. | جيد، الإشعار مكتوب وموقّع من المدير العام، وهذا إلزامي. | السبب المكتوب هنا: لأسباب تشغيلية، بسبب قلّة الطلبيات."],
    ["B", "Aber mein Kollege ist erst seit einem Jahr da, ist ledig und darf bleiben. | Ich bin verheiratet und habe zwei Kinder.", "لكن زميلي موجود منذ سنة فقط، وهو أعزب ويُسمح له بالبقاء. | أنا متزوّج وعندي طفلان."],
    ["A", "Das ist ein wichtiger Punkt. | In Ihrer Firma gilt das Kündigungsschutzgesetz, weil Sie länger als sechs Monate dort arbeiten und es mehr als zehn Mitarbeiter gibt. | Bei einer betriebsbedingten Kündigung muss der Arbeitgeber eine Sozialauswahl machen. | Dabei zählen zum Beispiel Betriebszugehörigkeit, Alter und Unterhaltspflichten.", "هذه نقطة مهمّة. | في شركتك ينطبق قانون الحماية من الفصل، لأنك تعمل هناك منذ أكثر من ستة أشهر ويوجد أكثر من عشرة موظفين. | في الفصل لأسباب تشغيلية يجب على صاحب العمل أن يقوم باختيار اجتماعي. | ويُؤخذ في الاعتبار مثلاً مدّة العمل في الشركة والعمر والالتزام بالنفقة."],
    ["B", "Das heißt, die Kündigung ist vielleicht nicht wirksam?", "هذا يعني أن الفصل ربما غير صالح قانونياً؟"],
    ["A", "Möglicherweise. | Aber Achtung, das Wichtigste ist die Frist: | Wenn Sie sich wehren wollen, müssen Sie innerhalb von drei Wochen nach Erhalt Klage beim Arbeitsgericht erheben. | Für Sie heißt das: bis spätestens 11. Dezember.", "ربما. | لكن انتبه، الأهمّ هو المهلة: | إذا أردت أن تدافع عن نفسك، يجب أن ترفع دعوى أمام محكمة العمل خلال ثلاثة أسابيع من الاستلام. | وهذا يعني بالنسبة لك: حتى 11 ديسمبر على أبعد تقدير."],
    ["B", "Und wenn ich die Frist verpasse?", "وإذا فاتتني المهلة؟"],
    ["A", "Dann gilt die Kündigung als wirksam, auch wenn sie eigentlich falsch war. | Deshalb übernehmen wir das für Sie. | Als Mitglied haben Sie Rechtsschutz, die Klage kostet Sie nichts.", "عندها يُعتبر الفصل صالحاً، حتى لو كان في الأصل خاطئاً. | لذلك سنتولّى نحن الأمر عنك. | بصفتك عضواً لديك حماية قانونية، والدعوى لن تكلّفك شيئاً."],
    ["B", "Wann ist mein letzter Arbeitstag?", "متى آخر يوم عمل لي؟"],
    ["A", "Bei drei Jahren im Betrieb beträgt die gesetzliche Kündigungsfrist einen Monat zum Monatsende. | Also endet Ihr Arbeitsverhältnis am 31. Dezember, wenn die Kündigung wirksam ist. | Gibt es bei Ihnen einen Betriebsrat?", "عند ثلاث سنوات في الشركة تكون مهلة الفصل القانونية شهراً واحداً حتى نهاية الشهر. | إذن تنتهي علاقة العمل في 31 ديسمبر، إذا كان الفصل صالحاً. | هل يوجد عندكم مجلس عمال؟"],
    ["B", "Ja.", "نعم."],
    ["A", "Dann prüfen wir, ob der Betriebsrat vor der Kündigung richtig angehört wurde. | Ohne Anhörung ist eine Kündigung unwirksam.", "إذن سنتحقّق إن كان مجلس العمال قد استُشير بشكل صحيح قبل الفصل. | الفصل دون استشارته غير صالح."],
    ["B", "Muss ich sonst noch etwas tun?", "هل يجب أن أفعل شيئاً آخر؟"],
    ["A", "Ja, und zwar sofort: | Melden Sie sich innerhalb von drei Tagen bei der Agentur für Arbeit arbeitsuchend, das geht auch online. | Sonst kann es eine Sperrzeit beim Arbeitslosengeld geben.", "نعم، وفوراً: | سجّل نفسك كباحث عن عمل لدى وكالة العمل خلال ثلاثة أيام، وهذا ممكن أيضاً عبر الإنترنت. | وإلا فقد تُفرض فترة حرمان مؤقّت من إعانة البطالة."],
    ["B", "Bekomme ich eigentlich eine Abfindung?", "وهل أحصل في الحقيقة على تعويض نهاية الخدمة؟"],
    ["A", "Einen automatischen Anspruch gibt es in der Regel nicht. | Aber oft einigt man sich vor dem Arbeitsgericht auf eine Abfindung. | Und vergessen Sie nicht: Sie haben Anspruch auf Ihren Resturlaub und ein Arbeitszeugnis.", "لا يوجد عادةً حقّ تلقائي. | لكن غالباً يتّفق الطرفان أمام محكمة العمل على تعويض. | ولا تنسَ: لك الحقّ في بقية إجازتك وفي شهادة عمل."],
    ["B", "Vielen Dank. | Ich gehe heute noch zur Agentur für Arbeit.", "شكراً جزيلاً. | سأذهب اليوم إلى وكالة العمل."]
  ],
  phrases: [
    ["Die Kündigung ist schriftlich", "الفصل مكتوب"],
    ["betriebsbedingt kündigen", "يفصل لأسباب تشغيلية"],
    ["Das ist ein wichtiger Punkt", "هذه نقطة مهمّة"],
    ["Die Kündigung ist nicht wirksam", "الفصل غير صالح قانونياً"],
    ["Klage beim Arbeitsgericht erheben", "يرفع دعوى أمام محكمة العمل"],
    ["innerhalb von drei Wochen nach Erhalt", "خلال ثلاثة أسابيع من الاستلام"],
    ["einen Monat zum Monatsende", "شهر واحد حتى نهاية الشهر"],
    ["sich arbeitsuchend melden", "يسجّل نفسه كباحث عن عمل"],
    ["sich auf eine Abfindung einigen", "يتّفقان على تعويض"]
  ],
  vocab: [
    ["die Kündigung, -en", "الفصل / إنهاء العقد"],
    ["das Kündigungsschutzgesetz", "قانون الحماية من الفصل"],
    ["die Sozialauswahl", "الاختيار الاجتماعي (من يُفصل أولاً)"],
    ["die Betriebszugehörigkeit", "مدّة العمل في الشركة"],
    ["die Unterhaltspflicht, -en", "الالتزام بالنفقة"],
    ["die Klage, -n", "الدعوى"],
    ["der Rechtsschutz", "الحماية القانونية (تغطية تكاليف القضية)"],
    ["die Sperrzeit, -en", "فترة الحرمان المؤقّت من الإعانة"],
    ["die Abfindung, -en", "تعويض نهاية الخدمة"],
    ["das Arbeitszeugnis, -se", "شهادة العمل"]
  ],
  tip: "أهم القواعد بعد الفصل: 1) الفصل يجب أن يكون ورقياً بتوقيع أصلي — رسالة واتساب أو بريد إلكتروني غير صالحة. 2) دعوى الحماية من الفصل خلال ثلاثة أسابيع من استلام الرسالة، وإلا يصبح الفصل نافذاً. 3) سجّل كباحث عن عمل لدى وكالة العمل خلال ثلاثة أيام من علمك بالفصل (أو قبل ثلاثة أشهر من النهاية إذا كانت المهلة أطول). في محكمة العمل يدفع كل طرف في الدرجة الأولى تكاليف محاميه بنفسه، لذلك تفيد عضوية النقابة أو تأمين الحماية القانونية. هذا الحوار للتدرّب على اللغة وليس استشارة قانونية.",
  quiz: [
    { q: "Wann hat Fadi die Kündigung bekommen?", qa: "متى تلقّى فادي إشعار الفصل؟", o: ["Am 11. Dezember", "Am 20. November", "Am 31. Dezember"], a: 1, e: "«Er kam am 20. November mit der Post»." },
    { q: "Bis wann muss die Klage beim Arbeitsgericht sein?", qa: "حتى متى يجب رفع الدعوى؟", o: ["Bis Ende Januar", "Bis spätestens 11. Dezember", "Es gibt keine Frist"], a: 1, e: "ثلاثة أسابيع من الاستلام." },
    { q: "Was muss Fadi innerhalb von drei Tagen machen?", qa: "ماذا يجب على فادي خلال ثلاثة أيام؟", o: ["Einen Anwalt bezahlen", "Sich bei der Agentur für Arbeit arbeitsuchend melden", "Mit dem Chef sprechen"], a: 1, e: "وإلا قد تُفرض فترة حرمان." },
    { q: "Hat Fadi automatisch Anspruch auf eine Abfindung?", qa: "هل لفادي حقّ تلقائي في تعويض؟", o: ["Ja, immer", "Nein, in der Regel nicht", "Nur bei Krankheit"], a: 1, e: "«Einen automatischen Anspruch gibt es in der Regel nicht»." },
    { q: "Wie viele Wochen hat man Zeit für die Kündigungsschutzklage?", qa: "كم أسبوعاً للمهلة؟", t: 1, a: ["drei", "3", "drei wochen"], s: "drei Wochen", e: "«innerhalb von drei Wochen nach Erhalt»." }
  ]
},
{
  id: "int55", col: "int", level: 3, topic: "arbeit",
  title: "Ein Aufhebungsvertrag? Erst einmal nicht unterschreiben", title_ar: "عقد إنهاء بالتراضي؟ لا توقّعي فوراً",
  setting_ar: "السيدة نادية تعمل منذ خمس سنوات موظفة مكتب في شركة في مورس. فجأة يستدعيها رئيس قسم الموظفين ويضع أمامها «عقد إنهاء بالتراضي» ويريد توقيعها اليوم.",
  speakers: { A: { name: "Herr Vogel", role: "رئيس قسم الموظفين", g: "m" }, B: { name: "Frau Nadia", role: "موظفة مكتب", g: "f" } },
  lines: [
    ["A", "Frau Nadia, danke, dass Sie gekommen sind. | Ich komme gleich zur Sache: | Wir müssen in der Verwaltung leider Stellen abbauen.", "سيدة نادية، شكراً لأنكِ جئتِ. | سأدخل في الموضوع مباشرة: | للأسف يجب أن نقلّص الوظائف في الإدارة."],
    ["B", "Das überrascht mich. | Was bedeutet das für mich?", "هذا يفاجئني. | ماذا يعني ذلك بالنسبة لي؟"],
    ["A", "Wir möchten uns im Guten von Ihnen trennen. | Hier ist ein Aufhebungsvertrag. | Ihr Arbeitsverhältnis endet in vier Wochen, und Sie bekommen eine Abfindung von zwei Monatsgehältern.", "نريد أن ننفصل عنكِ بشكل ودّي. | هذا عقد إنهاء بالتراضي. | تنتهي علاقة العمل بعد أربعة أسابيع، وتحصلين على تعويض قدره راتب شهرين."],
    ["B", "Darf ich den Vertrag in Ruhe lesen? | Ich möchte ihn mitnehmen und prüfen lassen.", "هل أستطيع أن أقرأ العقد بهدوء؟ | أريد أن آخذه معي وأجعل أحداً يراجعه."],
    ["A", "Ehrlich gesagt gilt das Angebot nur heute. | Wenn Sie heute unterschreiben, ist es für alle am einfachsten.", "بصراحة العرض صالح اليوم فقط. | إذا وقّعتِ اليوم، فهذا أسهل للجميع."],
    ["B", "Das verstehe ich, aber ich unterschreibe nichts unter Zeitdruck. | Nach fünf Jahren in der Firma brauche ich ein paar Tage, um das zu überlegen.", "أفهم ذلك، لكنني لا أوقّع على شيء تحت ضغط الوقت. | بعد خمس سنوات في الشركة أحتاج إلى بضعة أيام للتفكير في ذلك."],
    ["A", "Was gibt es da zu überlegen? | Zwei Monatsgehälter sind ein gutes Angebot.", "وما الذي يحتاج إلى تفكير؟ | راتب شهرين عرض جيد."],
    ["B", "Vielleicht. | Aber meine normale Kündigungsfrist wäre länger als vier Wochen. | Außerdem habe ich gehört, dass man nach einem Aufhebungsvertrag eine Sperrzeit beim Arbeitslosengeld bekommen kann.", "ربما. | لكن مهلة الفصل العادية عندي أطول من أربعة أسابيع. | بالإضافة إلى ذلك سمعت أن المرء قد يُحرم مؤقّتاً من إعانة البطالة بعد عقد إنهاء بالتراضي."],
    ["A", "Das kann sein, das müssen Sie selbst klären.", "قد يكون ذلك، وعليكِ أن توضّحي ذلك بنفسكِ."],
    ["B", "Genau deshalb möchte ich mich beraten lassen. | Und noch eine Frage: | Warum betrifft es gerade mich?", "ولهذا السبب بالضبط أريد أن أطلب استشارة. | وسؤال آخر: | لماذا يخصّني أنا بالذات؟"],
    ["A", "Es ist keine persönliche Entscheidung. | Ihre Abteilung wird mit einer anderen zusammengelegt.", "ليس قراراً شخصياً. | قسمكِ سيُدمج مع قسم آخر."],
    ["B", "Gut. | Dann hätte ich gern eine Kopie des Vertrags. | Ich gebe Ihnen bis Montag eine Antwort.", "حسناً. | إذن أريد نسخة من العقد. | سأعطيك جواباً حتى يوم الإثنين."],
    ["A", "Hm, na gut, Montag 12 Uhr. | Aber länger kann ich das Angebot nicht halten.", "همم، حسناً، الإثنين الساعة الثانية عشرة ظهراً. | لكنني لا أستطيع إبقاء العرض أطول من ذلك."],
    ["B", "Das ist in Ordnung. | Ich möchte außerdem ein gutes Arbeitszeugnis, falls ich gehe. | Könnte das in den Vertrag mit aufgenommen werden?", "هذا مقبول. | وأريد أيضاً شهادة عمل جيدة، إذا غادرت. | هل يمكن إضافة ذلك إلى العقد؟"],
    ["A", "Darüber können wir sprechen.", "يمكننا أن نتحدث عن ذلك."],
    ["B", "Danke. | Dann melde ich mich spätestens am Montag.", "شكراً. | إذن سأتواصل معك يوم الإثنين على أبعد تقدير."]
  ],
  phrases: [
    ["Ich komme gleich zur Sache", "سأدخل في الموضوع مباشرة"],
    ["sich im Guten trennen", "ينفصلان بشكل ودّي"],
    ["in Ruhe lesen", "يقرأ بهدوء"],
    ["prüfen lassen", "يجعل أحداً يراجعه"],
    ["Ich unterschreibe nichts unter Zeitdruck", "لا أوقّع شيئاً تحت ضغط الوقت"],
    ["Warum betrifft es gerade mich?", "لماذا يخصّني أنا بالذات؟"],
    ["Ich hätte gern eine Kopie", "أريد نسخة"],
    ["in den Vertrag aufnehmen", "يضيف إلى العقد"],
    ["Darüber können wir sprechen", "يمكننا أن نتحدث عن ذلك"]
  ],
  vocab: [
    ["der Aufhebungsvertrag, -¨e", "عقد إنهاء علاقة العمل بالتراضي"],
    ["Stellen abbauen", "يقلّص الوظائف"],
    ["das Arbeitsverhältnis, -se", "علاقة العمل"],
    ["das Monatsgehalt, -¨er", "الراتب الشهري"],
    ["der Zeitdruck", "ضغط الوقت"],
    ["die Kündigungsfrist, -en", "مهلة الفصل / الإشعار"],
    ["das Arbeitslosengeld", "إعانة البطالة"],
    ["zusammenlegen", "يدمج"]
  ],
  tip: "لا توقّع عقد إنهاء بالتراضي (Aufhebungsvertrag) في نفس الجلسة. بعد التوقيع لا يوجد عادةً حقّ تراجع. وقد تفرض وكالة العمل فترة حرمان من إعانة البطالة تصل إلى 12 أسبوعاً، لأنك وافقت بنفسك على إنهاء العمل. خذ نسخة، واطلب مهلة، واستشر النقابة أو محامياً مختصاً بقانون العمل أو اسأل وكالة العمل قبل التوقيع. تحقّق من: تاريخ الانتهاء مقارنةً بمهلة الفصل العادية، والتعويض، وشهادة العمل، وبقية الإجازة.",
  quiz: [
    { q: "Was bietet Herr Vogel an?", qa: "ماذا يعرض السيد فوغل؟", o: ["Eine Beförderung", "Einen Aufhebungsvertrag mit Abfindung", "Mehr Urlaub"], a: 1, e: "هذا ما قدّمه." },
    { q: "Wie hoch ist die Abfindung?", qa: "كم التعويض؟", o: ["Ein Monatsgehalt", "Zwei Monatsgehälter", "Fünf Monatsgehälter"], a: 1, e: "«zwei Monatsgehältern»." },
    { q: "Warum unterschreibt Nadia nicht sofort?", qa: "لماذا لا توقّع نادية فوراً؟", o: ["Sie hat keinen Stift", "Sie will den Vertrag prüfen lassen und nicht unter Zeitdruck entscheiden", "Sie will mehr Geld"], a: 1, e: "هذا ما قالته." },
    { q: "Was kann nach einem Aufhebungsvertrag beim Arbeitslosengeld passieren?", qa: "ماذا قد يحدث لإعانة البطالة بعد هذا العقد؟", o: ["Es gibt doppelt so viel", "Es kann eine Sperrzeit geben", "Nichts"], a: 1, e: "«eine Sperrzeit beim Arbeitslosengeld»." },
    { q: "Ergänzen Sie: „Ich unterschreibe nichts unter …“", qa: "أكمل", t: 1, a: ["zeitdruck"], s: "Zeitdruck", e: "«unter Zeitdruck» = تحت ضغط الوقت." }
  ]
},
{
  id: "int56", col: "int", level: 2, topic: "fuehrerschein",
  title: "Rempler auf dem Parkplatz", title_ar: "اصطدام خفيف في موقف السيارات",
  setting_ar: "في موقف سوبرماركت في فيزل يخرج السيد سامي بسيارته إلى الخلف، وفي نفس اللحظة يخرج رجل آخر من الجهة المقابلة. تصطدم السيارتان بخفّة. لا أحد مصاب.",
  speakers: { A: { name: "Herr Krause", role: "السائق الآخر", g: "m" }, B: { name: "Herr Sami", role: "سائق", g: "m" } },
  lines: [
    ["A", "Mensch, haben Sie nicht geguckt? | Jetzt ist meine Stoßstange kaputt!", "يا رجل، ألم تنظر؟ | الآن صدّامي تالف!"],
    ["B", "Ganz ruhig, bitte. | Wir sind beide gleichzeitig rückwärts gefahren. | Ist bei Ihnen alles in Ordnung, sind Sie verletzt?", "اهدأ من فضلك. | كلانا رجعنا إلى الخلف في نفس الوقت. | هل كل شيء على ما يرام عندك، هل أنت مصاب؟"],
    ["A", "Nein, verletzt bin ich nicht.", "لا، لست مصاباً."],
    ["B", "Gut, ich auch nicht. | Ich schalte die Warnblinkanlage ein und mache Fotos von beiden Autos, bevor wir sie wegfahren.", "جيد، وأنا أيضاً لا. | سأشغّل أضواء التحذير وألتقط صوراً للسيارتين قبل أن نحرّكهما."],
    ["A", "Hören Sie, wir brauchen doch keine Versicherung. | Geben Sie mir zweihundert Euro bar, dann ist die Sache erledigt.", "اسمع، لا نحتاج إلى التأمين. | أعطني مئتي يورو نقداً، وتنتهي القصة."],
    ["B", "Nein, das möchte ich nicht. | Wir wissen noch gar nicht, wie hoch der Schaden ist. | Lassen Sie uns das über die Versicherungen regeln.", "لا، لا أريد ذلك. | لا نعرف بعد كم حجم الضرر. | دعنا نسوّي الأمر عن طريق شركات التأمين."],
    ["A", "Na gut. | Und jetzt?", "حسناً. | والآن؟"],
    ["B", "Ich habe einen Europäischen Unfallbericht im Handschuhfach. | Den füllen wir zusammen aus: Datum, Ort, unsere Namen, Adressen, Kennzeichen und Versicherungen.", "عندي تقرير الحادث الأوروبي في صندوق القفازات. | نملؤه معاً: التاريخ، المكان، أسماؤنا، عناويننا، أرقام اللوحات، وشركات التأمين."],
    ["A", "Aber ich unterschreibe nicht, dass ich schuld bin!", "لكنني لن أوقّع أنني المذنب!"],
    ["B", "Das müssen Sie auch nicht. | Wir schreiben nur auf, was passiert ist. | Wer schuld ist, klären die Versicherungen.", "ولا يجب عليك ذلك. | نكتب فقط ما حدث. | من المذنب، تحدّده شركات التأمين."],
    ["A", "In Ordnung. | Hier ist meine Versicherungskarte.", "حسناً. | هذه بطاقة تأميني."],
    ["B", "Danke. | Darf ich bitte auch Ihren Führerschein oder Ausweis sehen, damit der Name stimmt?", "شكراً. | هل أستطيع من فضلك أن أرى رخصة قيادتك أو بطاقة هويتك، لكي يكون الاسم صحيحاً؟"],
    ["A", "Muss das sein?", "هل هذا ضروري؟"],
    ["B", "Ja, sonst müssen wir die Polizei rufen. | Das dauert dann aber länger.", "نعم، وإلا يجب أن نتصل بالشرطة. | لكن ذلك سيستغرق وقتاً أطول عندها."],
    ["A", "Schon gut, hier ist mein Führerschein.", "حسناً، هذه رخصة قيادتي."],
    ["B", "Danke. | Da drüben hat eine Frau alles gesehen. | Ich frage sie, ob sie uns ihre Telefonnummer als Zeugin gibt.", "شكراً. | هناك امرأة رأت كل شيء. | سأسألها إن كانت تعطينا رقم هاتفها كشاهدة."],
    ["A", "Meinetwegen. | Dann unterschreiben wir jetzt beide den Bericht.", "لا مانع عندي. | إذن نوقّع الآن كلانا التقرير."],
    ["B", "Genau, und jeder bekommt eine Kopie. | Ich melde den Unfall heute noch bei meiner Versicherung.", "بالضبط، وكل واحد يأخذ نسخة. | سأبلغ عن الحادث اليوم لشركة تأميني."]
  ],
  phrases: [
    ["Ganz ruhig, bitte", "اهدأ من فضلك"],
    ["Sind Sie verletzt?", "هل أنت مصاب؟"],
    ["Die Sache ist erledigt", "انتهت القصة"],
    ["Wie hoch ist der Schaden?", "كم حجم الضرر؟"],
    ["über die Versicherungen regeln", "يسوّي الأمر عن طريق شركات التأمين"],
    ["Wer schuld ist, klären die Versicherungen", "من المذنب، تحدّده شركات التأمين"],
    ["Muss das sein?", "هل هذا ضروري؟"],
    ["Meinetwegen", "لا مانع عندي"]
  ],
  vocab: [
    ["der Rempler, -", "الاصطدام الخفيف"],
    ["die Stoßstange, -n", "الصدّام"],
    ["rückwärts fahren", "يرجع بالسيارة إلى الخلف"],
    ["die Warnblinkanlage", "أضواء التحذير (الفلاشر)"],
    ["der Europäische Unfallbericht", "تقرير الحادث الأوروبي"],
    ["das Handschuhfach, -¨er", "صندوق القفازات (التابلوه)"],
    ["das Kennzeichen, -", "رقم اللوحة"],
    ["schuld sein", "يكون مذنباً"]
  ],
  tip: "بعد حادث بسيط دون مصابين: شغّل أضواء التحذير، وارتدِ السترة العاكسة، وضع مثلث التحذير إذا لزم الأمر، وصوّر السيارات قبل تحريكها. تبادلوا البيانات واملؤوا «تقرير الحادث الأوروبي». لا تكتب ولا تقل «أنا المذنب» — اكتب الوقائع فقط. لا تدفع نقداً في المكان. وإذا رفض الطرف الآخر إعطاء بياناته أو كان هناك خلاف أو مصاب، اتصل بالشرطة على 110.",
  quiz: [
    { q: "Ist jemand verletzt?", qa: "هل أحد مصاب؟", o: ["Ja, Herr Krause", "Nein, niemand", "Ja, Herr Sami"], a: 1, e: "«Nein, verletzt bin ich nicht» — «ich auch nicht»." },
    { q: "Was will Herr Krause zuerst?", qa: "ماذا يريد كراوزه أولاً؟", o: ["Die Polizei rufen", "Zweihundert Euro bar", "Einen Gutachter"], a: 1, e: "«Geben Sie mir zweihundert Euro bar»." },
    { q: "Was füllen die beiden zusammen aus?", qa: "ماذا يملأ الاثنان معاً؟", o: ["Einen Kaufvertrag", "Einen Europäischen Unfallbericht", "Eine Anzeige"], a: 1, e: "هذا ما اقترحه سامي." },
    { q: "Warum zeigt Herr Krause am Ende seinen Führerschein?", qa: "لماذا يُظهر كراوزه رخصته في النهاية؟", o: ["Weil er Sami mag", "Weil Sami sonst die Polizei rufen würde", "Weil er ihn verkaufen will"], a: 1, e: "«sonst müssen wir die Polizei rufen»." },
    { q: "Ergänzen Sie: „Wer … ist, klären die Versicherungen.“", qa: "أكمل", t: 1, a: ["schuld"], s: "schuld", e: "«schuld sein» = يكون مذنباً." }
  ]
},
{
  id: "int57", col: "int", level: 3, topic: "fuehrerschein",
  title: "Auffahrunfall: Die Polizei nimmt den Unfall auf", title_ar: "اصطدام من الخلف: الشرطة تسجّل الحادث",
  setting_ar: "السيدة رشا كانت واقفة عند إشارة حمراء في فيزل، فاصطدمت بها سيارة من الخلف. رقبتها تؤلمها قليلاً. الشرطة وصلت إلى مكان الحادث.",
  speakers: { A: { name: "Polizeikommissarin Jansen", role: "شرطية", g: "f" }, B: { name: "Frau Rasha", role: "سائقة متضرّرة", g: "f" }, C: { name: "Herr Peters", role: "السائق المتسبّب", g: "m" } },
  lines: [
    ["A", "Guten Tag, Polizei Wesel. | Ist jemand verletzt?", "نهاركم سعيد، شرطة فيزل. | هل أحد مصاب؟"],
    ["B", "Mein Nacken tut ein bisschen weh. | Sonst geht es mir gut.", "رقبتي تؤلمني قليلاً. | ما عدا ذلك أنا بخير."],
    ["A", "Sollen wir einen Rettungswagen rufen?", "هل نطلب سيارة إسعاف؟"],
    ["B", "Nein, danke, das ist nicht nötig. | Aber ich gehe heute noch zum Arzt.", "لا، شكراً، ليس ضرورياً. | لكنني سأذهب اليوم إلى الطبيب."],
    ["A", "Das ist sehr vernünftig. | Solche Beschwerden kommen manchmal erst später. | Erzählen Sie mir bitte, was passiert ist.", "هذا تصرّف حكيم جداً. | مثل هذه الآلام تظهر أحياناً لاحقاً. | احكي لي من فضلك ماذا حدث."],
    ["B", "Die Ampel war rot, und ich habe gewartet. | Plötzlich hat es hinten geknallt. | Der Herr ist mir hinten draufgefahren.", "الإشارة كانت حمراء، وكنت أنتظر. | فجأة سُمع صوت ارتطام من الخلف. | السيد اصطدم بسيارتي من الخلف."],
    ["A", "Herr Peters, stimmt das so?", "سيد بيترس، هل هذا صحيح؟"],
    ["C", "Ja, leider. | Ich war einen Moment abgelenkt und habe zu spät gebremst.", "نعم، للأسف. | كنت مشتّت الانتباه للحظة وفرملت متأخّراً."],
    ["A", "Waren Sie am Handy?", "هل كنت تستعمل الهاتف؟"],
    ["C", "Ich habe nur kurz auf das Navi geschaut.", "نظرت فقط لحظة إلى جهاز الملاحة."],
    ["A", "Ich brauche jetzt von Ihnen beiden Führerschein, Fahrzeugschein und Personalausweis.", "أحتاج الآن منكما رخصة القيادة، ووثيقة تسجيل السيارة، وبطاقة الهوية."],
    ["B", "Hier, bitte. | Mein Fahrzeugschein ist im Handschuhfach, ich hole ihn.", "تفضّلي. | وثيقة التسجيل في صندوق القفازات، سأحضرها."],
    ["A", "Danke. | Gibt es Zeugen?", "شكراً. | هل يوجد شهود؟"],
    ["B", "Ja, der Fahrer vom Lieferwagen neben mir hat alles gesehen. | Er wartet dort drüben.", "نعم، سائق شاحنة التوصيل بجانبي رأى كل شيء. | إنه ينتظر هناك."],
    ["A", "Sehr gut, mit ihm spreche ich gleich. | Herr Peters, gegen Sie wird ein Verfahren wegen einer Ordnungswidrigkeit eingeleitet. | Sie bekommen Post von der Bußgeldstelle.", "ممتاز، سأتحدث معه بعد قليل. | سيد بيترس، ستُفتح ضدّك إجراءات بسبب مخالفة. | ستصلك رسالة من مكتب الغرامات."],
    ["C", "Verstehe. | Frau Rasha, es tut mir wirklich leid.", "فهمت. | سيدة رشا، أنا آسف حقاً."],
    ["B", "Danke. | Die Hauptsache ist, dass niemand schwer verletzt ist. | Frau Kommissarin, was muss ich jetzt noch machen?", "شكراً. | الأهمّ أن لا أحد مصاب بشكل خطير. | حضرة الضابطة، ماذا يجب أن أفعل الآن؟"],
    ["A", "Hier ist meine Karte mit der Vorgangsnummer. | Melden Sie den Schaden bei der Versicherung von Herrn Peters, er gibt Ihnen gleich die Daten. | Seine Kfz-Haftpflicht muss Ihren Schaden bezahlen.", "هذه بطاقتي مع رقم المعاملة. | أبلغي عن الضرر لدى شركة تأمين السيد بيترس، سيعطيكِ البيانات حالاً. | تأمين المسؤولية لسيارته ملزَم بدفع تعويض ضرركِ."],
    ["B", "Kann ich selbst einen Gutachter beauftragen?", "هل أستطيع أن أكلّف خبيراً بنفسي؟"],
    ["A", "Wenn Sie nicht schuld sind und der Schaden nicht ganz klein ist, ja. | Viele lassen sich dabei auch von einem Anwalt für Verkehrsrecht helfen. | Und bewahren Sie den Arztbericht gut auf.", "إذا لم تكوني المذنبة ولم يكن الضرر صغيراً جداً، نعم. | كثيرون يستعينون أيضاً بمحامٍ مختصّ بقانون السير. | واحتفظي جيداً بتقرير الطبيب."],
    ["B", "Vielen Dank für Ihre Hilfe.", "شكراً جزيلاً على مساعدتكِ."]
  ],
  phrases: [
    ["Ist jemand verletzt?", "هل أحد مصاب؟"],
    ["Das ist sehr vernünftig", "هذا تصرّف حكيم جداً"],
    ["Er ist mir hinten draufgefahren", "اصطدم بسيارتي من الخلف"],
    ["Ich war abgelenkt", "كنت مشتّت الانتباه"],
    ["zu spät bremsen", "يفرمل متأخّراً"],
    ["ein Verfahren einleiten", "يفتح إجراءات"],
    ["Die Hauptsache ist, dass …", "الأهمّ أن …"],
    ["den Schaden bei der Versicherung melden", "يبلغ عن الضرر لشركة التأمين"],
    ["einen Gutachter beauftragen", "يكلّف خبيراً"]
  ],
  vocab: [
    ["der Auffahrunfall, -¨e", "الاصطدام من الخلف"],
    ["der Nacken", "الرقبة (من الخلف)"],
    ["der Rettungswagen, -", "سيارة الإسعاف"],
    ["die Beschwerden (Pl.)", "الآلام / الأعراض"],
    ["abgelenkt", "مشتّت الانتباه"],
    ["der Fahrzeugschein", "وثيقة تسجيل السيارة (الجزء الأول)"],
    ["die Ordnungswidrigkeit, -en", "المخالفة"],
    ["die Bußgeldstelle", "مكتب الغرامات"],
    ["die Vorgangsnummer, -n", "رقم المعاملة"],
    ["der Gutachter, -", "الخبير المقيِّم"]
  ],
  tip: "بعد اصطدام من الخلف، اذهب إلى الطبيب في نفس اليوم حتى لو كان الألم خفيفاً — إصابات الرقبة تظهر أحياناً لاحقاً، والتقرير الطبي مهمّ للتأمين. إذا لم تكن مذنباً، فتأمين المسؤولية للطرف الآخر يدفع تعويض الضرر، وعادةً أيضاً تكاليف الخبير (إذا لم يكن الضرر بسيطاً جداً) والمحامي. ومركز «Zentralruf der Autoversicherer» يساعدك في معرفة شركة تأمين الطرف الآخر عن طريق رقم اللوحة.",
  quiz: [
    { q: "Was tut Frau Rasha weh?", qa: "ماذا يؤلم رشا؟", o: ["Der Kopf", "Der Nacken", "Das Knie"], a: 1, e: "«Mein Nacken tut ein bisschen weh»." },
    { q: "Warum ist Herr Peters aufgefahren?", qa: "لماذا اصطدم بيترس؟", o: ["Die Ampel war kaputt", "Er war abgelenkt und hat zu spät gebremst", "Es war glatt"], a: 1, e: "هذا ما اعترف به." },
    { q: "Wer bezahlt Frau Rashas Schaden?", qa: "من يدفع ضرر رشا؟", o: ["Ihre eigene Versicherung", "Die Kfz-Haftpflicht von Herrn Peters", "Die Polizei"], a: 1, e: "«Seine Kfz-Haftpflicht muss Ihren Schaden bezahlen»." },
    { q: "Was soll Frau Rasha gut aufbewahren?", qa: "ماذا يجب أن تحتفظ به رشا جيداً؟", o: ["Die Fotos vom Navi", "Den Arztbericht", "Den Führerschein von Herrn Peters"], a: 1, e: "«bewahren Sie den Arztbericht gut auf»." },
    { q: "Ergänzen Sie: „Ich war einen Moment … und habe zu spät gebremst.“", qa: "أكمل", t: 1, a: ["abgelenkt"], s: "abgelenkt", e: "«abgelenkt» = مشتّت الانتباه." }
  ]
},
{
  id: "int58", col: "int", level: 2, topic: "fuehrerschein",
  title: "Den Unfall der eigenen Versicherung melden", title_ar: "الإبلاغ عن الحادث لشركة التأمين الخاصّة بك",
  setting_ar: "أثناء الركن في وسط فيزل خدش السيد محمود سيارة واقفة. انتظر نصف ساعة، ولم يأتِ صاحبها، فاتصل بالشرطة التي سجّلت الحادث. في اليوم التالي يتصل بشركة تأمين سيارته.",
  speakers: { A: { name: "Herr Busch", role: "موظف في خط الأضرار لتأمين السيارات", g: "m" }, B: { name: "Herr Mahmoud", role: "مؤمَّن عليه", g: "m" } },
  lines: [
    ["A", "Kfz-Schadenservice, Busch, guten Tag. | Wie kann ich Ihnen helfen?", "خدمة أضرار السيارات، بوش، نهارك سعيد. | كيف أستطيع مساعدتك؟"],
    ["B", "Guten Tag, Mahmoud Saleh. | Ich hatte gestern einen kleinen Unfall und möchte ihn melden. | Meine Versicherungsnummer ist KF-2093-771.", "نهارك سعيد، محمود صالح. | تعرّضت أمس لحادث صغير وأريد الإبلاغ عنه. | رقم تأميني KF-2093-771."],
    ["A", "Danke. | Was ist passiert?", "شكراً. | ماذا حدث؟"],
    ["B", "Beim Einparken habe ich ein parkendes Auto an der Tür gestreift. | Das war allein mein Fehler.", "أثناء الركن احتككت بباب سيارة واقفة. | كان ذلك خطئي وحدي."],
    ["A", "Haben Sie den Halter des anderen Autos erreicht?", "هل وصلت إلى صاحب السيارة الأخرى؟"],
    ["B", "Nein. | Ich habe eine halbe Stunde gewartet, und dann habe ich die Polizei gerufen. | Die Polizei hat alles aufgenommen.", "لا. | انتظرت نصف ساعة، ثم اتصلت بالشرطة. | الشرطة سجّلت كل شيء."],
    ["A", "Das haben Sie genau richtig gemacht. | Nur einen Zettel hinter die Scheibe zu klemmen, reicht nämlich nicht. | Haben Sie das Aktenzeichen der Polizei?", "تصرّفت تماماً بشكل صحيح. | فوضع ورقة على الزجاج فقط لا يكفي. | هل عندك رقم ملف الشرطة؟"],
    ["B", "Ja, hier: 2026-0412-WES. | Und ich habe Fotos von beiden Autos.", "نعم، تفضّل: 2026-0412-WES. | وعندي صور للسيارتين."],
    ["A", "Sehr gut. | Den Schaden am anderen Auto bezahlt Ihre Kfz-Haftpflicht. | Die Polizei hat ja das Kennzeichen, der Halter wird sich bei uns melden.", "ممتاز. | الضرر في السيارة الأخرى يدفعه تأمين المسؤولية لسيارتك. | فالشرطة عندها رقم اللوحة، وصاحب السيارة سيتواصل معنا."],
    ["B", "Und mein eigenes Auto? | Meine Stoßstange hat auch einen Kratzer.", "وسيارتي أنا؟ | صدّامي فيه أيضاً خدش."],
    ["A", "Sie haben bei uns Haftpflicht und Teilkasko. | Den eigenen Schaden bei einem selbst verursachten Unfall würde nur die Vollkasko zahlen. | Den Kratzer müssen Sie also selbst bezahlen.", "عندك لدينا تأمين المسؤولية والكاسكو الجزئي. | الضرر في سيارتك عند حادث تسبّبت به أنت لا يدفعه إلا الكاسكو الكامل. | إذن عليك أن تدفع ثمن الخدش بنفسك."],
    ["B", "Schade, aber verständlich. | Wird meine Versicherung jetzt teurer?", "للأسف، لكن هذا مفهوم. | هل سيصبح تأميني الآن أغلى؟"],
    ["A", "Ja, Ihre Schadenfreiheitsklasse wird im nächsten Jahr zurückgestuft. | Wenn der Schaden klein ist, können Sie ihn uns aber später selbst erstatten. | Dann bleibt Ihre Klasse gleich.", "نعم، ستنخفض درجة خلوّك من الحوادث في السنة القادمة. | لكن إذا كان الضرر صغيراً، تستطيع لاحقاً أن تعيد لنا المبلغ بنفسك. | عندها تبقى درجتك كما هي."],
    ["B", "Das ist eine gute Möglichkeit. | Woher weiß ich, ob sich das lohnt?", "هذا خيار جيد. | كيف أعرف إن كان ذلك مجدياً؟"],
    ["A", "Wenn der Schaden bezahlt ist, schicken wir Ihnen einen Brief mit dem Betrag. | Dann können Sie in Ruhe rechnen und entscheiden.", "عندما يُدفع الضرر، نرسل لك رسالة بالمبلغ. | عندها تستطيع أن تحسب وتقرّر بهدوء."],
    ["B", "Prima. | Muss ich noch ein Formular ausfüllen?", "ممتاز. | هل يجب أن أملأ نموذجاً بعد؟"],
    ["A", "Ja, ich schicke Ihnen die Schadenmeldung per E-Mail. | Bitte senden Sie sie innerhalb einer Woche mit den Fotos zurück. | Ihre Schadennummer ist KS-558120.", "نعم، سأرسل لك نموذج الإبلاغ عن الضرر بالبريد الإلكتروني. | أرسله من فضلك خلال أسبوع مع الصور. | رقم ملفّ الضرر KS-558120."],
    ["B", "Danke, Herr Busch, das mache ich heute Abend.", "شكراً يا سيد بوش، سأفعل ذلك هذا المساء."]
  ],
  phrases: [
    ["Ich möchte einen Unfall melden", "أريد الإبلاغ عن حادث"],
    ["Das war allein mein Fehler", "كان ذلك خطئي وحدي"],
    ["Das haben Sie genau richtig gemacht", "تصرّفت تماماً بشكل صحيح"],
    ["Ein Zettel hinter der Scheibe reicht nicht", "ورقة على الزجاج لا تكفي"],
    ["Schade, aber verständlich", "للأسف، لكن هذا مفهوم"],
    ["Die Klasse wird zurückgestuft", "تنخفض الدرجة"],
    ["den Schaden selbst erstatten", "يعيد مبلغ الضرر بنفسه"],
    ["in Ruhe rechnen und entscheiden", "يحسب ويقرّر بهدوء"]
  ],
  vocab: [
    ["einparken", "يركن السيارة"],
    ["streifen", "يحتكّ بـ / يخدش أثناء المرور"],
    ["der Halter, -", "صاحب السيارة (المسجّلة باسمه)"],
    ["das Aktenzeichen, -", "رقم الملف"],
    ["der Zettel, -", "الورقة الصغيرة"],
    ["die Scheibe, -n", "الزجاج (النافذة)"],
    ["zurückstufen", "يخفّض الدرجة"],
    ["erstatten", "يعيد المبلغ / يسدّد"],
    ["die Schadenmeldung, -en", "الإبلاغ عن الضرر"]
  ],
  tip: "إذا خدشت سيارة واقفة: انتظر مدّة معقولة، وإذا لم يأتِ صاحبها اتصل بالشرطة. الرحيل مع ترك ورقة فقط قد يُعتبر «هروباً من مكان الحادث» وهي جريمة. أبلغ شركة تأمينك بسرعة — عادةً خلال أسبوع. تأمين المسؤولية يدفع ضرر الآخرين، أمّا ضرر سيارتك عندما تكون أنت المتسبّب فلا يدفعه إلا الكاسكو الكامل. في الأضرار الصغيرة قد يكون من الأوفر أن تعيد المبلغ للتأمين بنفسك حتى لا تنخفض درجة SF.",
  quiz: [
    { q: "Was hat Herr Mahmoud beschädigt?", qa: "ماذا أتلف محمود؟", o: ["Einen Laternenmast", "Die Tür eines parkenden Autos", "Ein Fahrrad"], a: 1, e: "«ein parkendes Auto an der Tür gestreift»." },
    { q: "Was hat er gemacht, als der Halter nicht kam?", qa: "ماذا فعل عندما لم يأتِ صاحب السيارة؟", o: ["Einen Zettel hinterlassen", "Die Polizei gerufen", "Ist weggefahren"], a: 1, e: "«dann habe ich die Polizei gerufen»." },
    { q: "Wer bezahlt den Kratzer an seiner eigenen Stoßstange?", qa: "من يدفع خدش صدّامه؟", o: ["Die Teilkasko", "Er selbst", "Der andere Halter"], a: 1, e: "لأن عنده كاسكو جزئي فقط." },
    { q: "Bis wann soll er die Schadenmeldung zurückschicken?", qa: "حتى متى يجب أن يعيد النموذج؟", o: ["Innerhalb eines Monats", "Innerhalb einer Woche", "Heute bis 12 Uhr"], a: 1, e: "«innerhalb einer Woche»." },
    { q: "Ergänzen Sie: „Das war allein mein …“", qa: "أكمل", t: 1, a: ["fehler"], s: "Fehler", e: "«Das war allein mein Fehler» = كان ذلك خطئي وحدي." }
  ]
},
{
  id: "int59", col: "int", level: 2, topic: "fuehrerschein",
  title: "Gebrauchtwagen von privat: Besichtigung und Probefahrt", title_ar: "سيارة مستعملة من شخص: المعاينة وتجربة القيادة",
  setting_ar: "السيد نزار وجد على الإنترنت إعلان سيارة تويوتا كورولا مستعملة بسعر 6.500 يورو من بائع خاص في هامينكلن. يذهب لمعاينتها.",
  speakers: { A: { name: "Herr Scholz", role: "بائع خاص", g: "m" }, B: { name: "Herr Nizar", role: "مشترٍ مهتمّ", g: "m" } },
  lines: [
    ["A", "Hallo, Sie sind Herr Nizar? | Das ist der Corolla aus der Anzeige.", "مرحباً، أنت السيد نزار؟ | هذه الكورولا من الإعلان."],
    ["B", "Ja, guten Tag. | Er sieht gepflegt aus. | Wie viele Kilometer hat er gelaufen?", "نعم، نهارك سعيد. | تبدو بحالة جيدة. | كم كيلومتراً قطعت؟"],
    ["A", "128.000 Kilometer. | Ich bin der zweite Besitzer.", "128.000 كيلومتر. | أنا المالك الثاني."],
    ["B", "Gibt es ein Scheckheft? | Wurden alle Inspektionen in der Werkstatt gemacht?", "هل يوجد دفتر الصيانة؟ | هل أُجريت كل الصيانات الدورية في الورشة؟"],
    ["A", "Ja, hier ist das Scheckheft, alles mit Stempel. | Den letzten Ölwechsel habe ich vor zwei Monaten gemacht.", "نعم، هذا دفتر الصيانة، وكل شيء مختوم. | آخر تغيير للزيت أجريته قبل شهرين."],
    ["B", "Hatte das Auto schon einmal einen Unfall?", "هل تعرّضت السيارة لحادث من قبل؟"],
    ["A", "Nein, es ist unfallfrei, soweit ich weiß. | Nur hinten links ist ein kleiner Kratzer vom Parken.", "لا، هي خالية من الحوادث، حسب علمي. | فقط في الخلف يسار يوجد خدش صغير من الركن."],
    ["B", "Und bis wann ist der TÜV?", "وحتى متى الفحص الفني (TÜV)؟"],
    ["A", "Die nächste Hauptuntersuchung ist erst in anderthalb Jahren fällig.", "الفحص الفني القادم لا يحين إلا بعد سنة ونصف."],
    ["B", "Darf ich eine Probefahrt machen? | Hier ist mein Führerschein.", "هل أستطيع أن أقوم بتجربة قيادة؟ | هذه رخصة قيادتي."],
    ["A", "Natürlich, ich fahre mit.", "طبعاً، سأركب معك."],
    ["B", "Die Kupplung ist gut, und die Bremsen auch. | Aber hören Sie das Geräusch beim Bremsen?", "القابض جيد، والفرامل أيضاً. | لكن هل تسمع هذا الصوت عند الفرملة؟"],
    ["A", "Ja, die Bremsbeläge vorne müssten bald gewechselt werden.", "نعم، تيل الفرامل الأمامي يجب أن يُغيَّر قريباً."],
    ["B", "Das kostet ja auch Geld. | Wären Sie mit 6.000 Euro einverstanden?", "وهذا يكلّف مالاً أيضاً. | هل توافق على 6.000 يورو؟"],
    ["A", "Hm, sagen wir 6.200, und ich gebe Ihnen die Winterreifen dazu.", "همم، لنقل 6.200، وأعطيك الإطارات الشتوية معها."],
    ["B", "Einverstanden. | Wir machen aber einen schriftlichen Kaufvertrag, zum Beispiel den vom ADAC. | Und bitte schreiben Sie hinein, dass das Auto unfallfrei ist.", "موافق. | لكن نعمل عقد بيع مكتوباً، مثلاً نموذج نادي السيارات ADAC. | ومن فضلك اكتب فيه أن السيارة خالية من الحوادث."],
    ["A", "Das ist kein Problem. | Ich verkaufe als Privatperson unter Ausschluss der Gewährleistung, das steht auch im Vertrag.", "لا مشكلة. | أبيع كشخص عادي مع استثناء الضمان، وهذا مكتوب أيضاً في العقد."],
    ["B", "Das ist in Ordnung. | Bekomme ich beide Zulassungsbescheinigungen und beide Schlüssel?", "هذا مقبول. | هل أحصل على وثيقتي التسجيل كلتيهما والمفتاحين كليهما؟"],
    ["A", "Ja, Teil I und Teil II, zwei Schlüssel und das Scheckheft. | Wie möchten Sie bezahlen?", "نعم، الجزء الأول والجزء الثاني، ومفتاحان، ودفتر الصيانة. | كيف تريد أن تدفع؟"],
    ["B", "Ich überweise Ihnen das Geld heute, und morgen hole ich das Auto mit allen Papieren ab.", "سأحوّل لك المال اليوم، وغداً آخذ السيارة مع كل الأوراق."],
    ["A", "Abgemacht. | Ich melde den Verkauf dann auch meiner Versicherung.", "اتفقنا. | وسأبلغ شركة تأميني أيضاً بالبيع."]
  ],
  phrases: [
    ["Er sieht gepflegt aus", "تبدو بحالة جيدة"],
    ["Wie viele Kilometer hat er gelaufen?", "كم كيلومتراً قطعت؟"],
    ["soweit ich weiß", "حسب علمي"],
    ["Die Hauptuntersuchung ist fällig", "الفحص الفني يحين موعده"],
    ["Darf ich eine Probefahrt machen?", "هل أستطيع أن أقوم بتجربة قيادة؟"],
    ["Wären Sie mit … einverstanden?", "هل توافق على …؟"],
    ["Sagen wir …", "لنقل …"],
    ["unter Ausschluss der Gewährleistung", "مع استثناء الضمان"],
    ["Abgemacht!", "اتفقنا!"]
  ],
  vocab: [
    ["der Gebrauchtwagen, -", "السيارة المستعملة"],
    ["der Besitzer, -", "المالك"],
    ["das Scheckheft, -e", "دفتر الصيانة"],
    ["die Inspektion, -en", "الصيانة الدورية"],
    ["unfallfrei", "خالية من الحوادث"],
    ["die Probefahrt, -en", "تجربة القيادة"],
    ["die Kupplung", "القابض (الدبرياج)"],
    ["die Bremsbeläge (Pl.)", "تيل / فحمات الفرامل"],
    ["die Gewährleistung", "الضمان القانوني للعيوب"],
    ["die Zulassungsbescheinigung Teil I / Teil II", "وثيقة التسجيل الجزء الأول / الجزء الثاني"]
  ],
  tip: "عند شراء سيارة من شخص عادي يجوز له أن يستثني الضمان («gekauft wie gesehen»)، لذلك افحص جيداً أو اطلب فحصاً من ورشة أو من ADAC/TÜV. ما يُكتب في العقد (مثل «unfallfrei») يكون ملزِماً، والعيوب المخفيّة عمداً لا يحميها استثناء الضمان. لا تشترِ دون وثيقة التسجيل الجزء الثاني (Teil II) — هي دليل الملكية. بعد الشراء يجب عليك تسجيل السيارة باسمك، وتحتاج لذلك إلى رقم eVB من شركة التأمين.",
  quiz: [
    { q: "Wie viele Kilometer hat das Auto?", qa: "كم كيلومتراً قطعت السيارة؟", o: ["82.000", "128.000", "218.000"], a: 1, e: "«128.000 Kilometer»." },
    { q: "Was muss bald gewechselt werden?", qa: "ما الذي يجب تغييره قريباً؟", o: ["Die Reifen", "Die Bremsbeläge vorne", "Das Öl"], a: 1, e: "«die Bremsbeläge vorne»." },
    { q: "Wie viel kostet das Auto am Ende?", qa: "كم ثمن السيارة في النهاية؟", o: ["6.000 Euro", "6.200 Euro mit Winterreifen", "6.500 Euro"], a: 1, e: "«sagen wir 6.200 … die Winterreifen dazu» — «Einverstanden»." },
    { q: "Was soll im Kaufvertrag stehen?", qa: "ماذا يجب أن يُكتب في عقد البيع؟", o: ["Dass das Auto neu ist", "Dass das Auto unfallfrei ist", "Dass es zwei Jahre Garantie gibt"], a: 1, e: "هذا ما طلبه نزار." },
    { q: "Ergänzen Sie: „Darf ich eine … machen?“", qa: "أكمل", t: 1, a: ["probefahrt"], s: "Probefahrt", e: "«eine Probefahrt machen» = يقوم بتجربة قيادة." }
  ]
},
{
  id: "int60", col: "int", level: 2, topic: "fuehrerschein",
  title: "Bei der Hauptuntersuchung (TÜV)", title_ar: "في الفحص الفني الدوري (TÜV)",
  setting_ar: "السيد جمال أحضر سيارته إلى محطة الفحص الفني في فيزل للفحص الدوري (Hauptuntersuchung). بعد نصف ساعة يتحدث معه مهندس الفحص عن النتيجة.",
  speakers: { A: { name: "Herr Klein", role: "مهندس الفحص", g: "m" }, B: { name: "Herr Jamal", role: "صاحب السيارة", g: "m" } },
  lines: [
    ["A", "Herr Jamal? | Ich bin fertig mit Ihrem Auto. | Kommen Sie bitte kurz mit in die Halle.", "السيد جمال؟ | انتهيت من سيارتك. | تعال معي من فضلك قليلاً إلى الصالة."],
    ["B", "Ja, natürlich. | Ist alles in Ordnung?", "نعم، طبعاً. | هل كل شيء على ما يرام؟"],
    ["A", "Leider nicht ganz. | Die Abgasuntersuchung ist in Ordnung, das Licht und die Lenkung auch. | Aber hier hinten links ist die Bremsscheibe stark verschlissen.", "للأسف ليس تماماً. | فحص العادم سليم، والأضواء والمقود أيضاً. | لكن هنا في الخلف يسار قرص الفرامل متآكل بشدّة."],
    ["B", "Oh. | Ist das schlimm?", "أوه. | هل هذا خطير؟"],
    ["A", "Das ist ein erheblicher Mangel. | Deshalb kann ich Ihnen heute leider keine neue Plakette geben.", "هذا عيب جسيم. | لذلك لا أستطيع للأسف أن أعطيك اليوم ملصقاً جديداً."],
    ["B", "Darf ich denn überhaupt noch mit dem Auto fahren?", "وهل يُسمح لي أصلاً أن أقود السيارة بعد؟"],
    ["A", "Sie dürfen damit zur Werkstatt fahren, aber bitte vorsichtig. | Die Reparatur sollte so schnell wie möglich gemacht werden.", "تستطيع أن تقود بها إلى الورشة، لكن بحذر من فضلك. | يجب أن يُجرى الإصلاح بأسرع ما يمكن."],
    ["B", "Und dann? | Muss ich die ganze Prüfung noch einmal machen?", "وبعد ذلك؟ | هل يجب أن أعيد الفحص كله مرة أخرى؟"],
    ["A", "Nein, nur eine Nachprüfung. | Die müssen Sie innerhalb eines Monats machen lassen. | Dann prüfen wir nur die Bremsen, und das kostet weniger.", "لا، فقط فحص متابعة. | يجب أن تقوم به خلال شهر. | عندها نفحص الفرامل فقط، وهذا يكلّف أقلّ."],
    ["B", "Und wenn ich es nicht in einem Monat schaffe?", "وإذا لم أتمكّن من ذلك خلال شهر؟"],
    ["A", "Dann müssen Sie die komplette Hauptuntersuchung wiederholen.", "عندها يجب أن تعيد الفحص الدوري الكامل."],
    ["B", "Verstehe. | Gab es sonst noch etwas?", "فهمت. | هل كان هناك شيء آخر؟"],
    ["A", "Ja, zwei geringe Mängel: | Die Scheibenwischer sind abgenutzt, und das Kennzeichenlicht ist kaputt. | Das sollten Sie gleich mitreparieren lassen.", "نعم، عيبان بسيطان: | مسّاحات الزجاج متآكلة، وضوء لوحة الأرقام معطّل. | يجب أن تُصلحهما في نفس الوقت."],
    ["B", "Mache ich. | Hier gegenüber ist eine Werkstatt, vielleicht haben sie heute noch Zeit.", "سأفعل. | مقابل هنا توجد ورشة، ربما عندهم وقت اليوم."],
    ["A", "Gute Idee. | Hier ist Ihr Prüfbericht. | Bringen Sie ihn zur Nachprüfung bitte wieder mit.", "فكرة جيدة. | هذا تقرير الفحص. | أحضره معك من فضلك إلى فحص المتابعة."],
    ["B", "Danke. | Wie lange gilt die neue Plakette dann?", "شكراً. | وكم يسري الملصق الجديد بعد ذلك؟"],
    ["A", "Zwei Jahre. | Die Zahl oben auf der Plakette zeigt den Monat, die Farbe und die Zahl in der Mitte zeigen das Jahr.", "سنتين. | الرقم في الأعلى على الملصق يُظهر الشهر، واللون والرقم في الوسط يُظهران السنة."],
    ["B", "Vielen Dank für die Erklärung. | Dann bis bald zur Nachprüfung!", "شكراً جزيلاً على الشرح. | إذن إلى اللقاء قريباً في فحص المتابعة!"]
  ],
  phrases: [
    ["Ist alles in Ordnung?", "هل كل شيء على ما يرام؟"],
    ["Leider nicht ganz", "للأسف ليس تماماً"],
    ["Das ist ein erheblicher Mangel", "هذا عيب جسيم"],
    ["keine neue Plakette geben", "لا يعطي ملصقاً جديداً"],
    ["so schnell wie möglich", "بأسرع ما يمكن"],
    ["eine Nachprüfung machen lassen", "يقوم بفحص متابعة"],
    ["Gab es sonst noch etwas?", "هل كان هناك شيء آخر؟"],
    ["gleich mitreparieren lassen", "يُصلحه في نفس الوقت"]
  ],
  vocab: [
    ["die Hauptuntersuchung (HU)", "الفحص الفني الدوري"],
    ["die Abgasuntersuchung (AU)", "فحص العادم"],
    ["die Lenkung", "المقود / نظام التوجيه"],
    ["die Bremsscheibe, -n", "قرص الفرامل"],
    ["verschlissen", "متآكل"],
    ["der Mangel, -¨", "العيب"],
    ["die Plakette, -n", "الملصق (على لوحة السيارة)"],
    ["die Nachprüfung, -en", "فحص المتابعة"],
    ["der Scheibenwischer, -", "مسّاحة الزجاج"],
    ["der Prüfbericht, -e", "تقرير الفحص"]
  ],
  tip: "الفحص الفني الدوري (HU، ويسمّيه الناس «TÜV») يجب كل سنتين للسيارات الخاصة، وللسيارة الجديدة أول مرة بعد ثلاث سنوات. عند العيوب البسيطة تحصل على الملصق ويجب أن تُصلحها. عند العيب الجسيم لا تحصل على ملصق، ويجب أن تُصلحه وتعود لفحص المتابعة خلال شهر. إذا تجاوزت موعد الفحص بأكثر من شهرين قد تدفع غرامة. ويقوم بالفحص TÜV أو DEKRA أو GTÜ أو KÜS — كلها رسمية.",
  quiz: [
    { q: "Was ist das Problem an Jamals Auto?", qa: "ما مشكلة سيارة جمال؟", o: ["Der Motor", "Eine Bremsscheibe ist stark verschlissen", "Die Reifen sind falsch"], a: 1, e: "«die Bremsscheibe stark verschlissen»." },
    { q: "Bekommt Jamal heute eine neue Plakette?", qa: "هل يحصل جمال اليوم على ملصق جديد؟", o: ["Ja", "Nein, wegen eines erheblichen Mangels", "Ja, aber nur für ein Jahr"], a: 1, e: "«keine neue Plakette»." },
    { q: "Bis wann muss die Nachprüfung sein?", qa: "حتى متى يجب أن يكون فحص المتابعة؟", o: ["Innerhalb einer Woche", "Innerhalb eines Monats", "Innerhalb eines Jahres"], a: 1, e: "«innerhalb eines Monats»." },
    { q: "Welche geringen Mängel gibt es?", qa: "ما العيوب البسيطة؟", o: ["Licht und Lenkung", "Scheibenwischer und Kennzeichenlicht", "Abgase"], a: 1, e: "هذا ما قاله المهندس." },
    { q: "Ergänzen Sie: „Das ist ein erheblicher …“", qa: "أكمل", t: 1, a: ["mangel"], s: "Mangel", e: "«ein erheblicher Mangel» = عيب جسيم." }
  ]
},
{
  id: "int61", col: "int", level: 1, topic: "pruefung",
  title: "telc B1, Teil 1: Einander kennenlernen", title_ar: "امتحان telc B1، الجزء 1: التعارف",
  setting_ar: "امتحان المحادثة في telc Deutsch B1 يجري عادةً لشخصين أمام فاحصَين ويستمرّ حوالي 15 دقيقة. الجزء 1 (حوالي 3 دقائق): يتعرّف المشاركان على بعضهما بمساعدة نقاط على ورقة المهمة: الاسم، البلد، السكن، العائلة، العمل، اللغات، الهوايات.",
  speakers: { A: { name: "Frau Dr. Wendt", role: "فاحصة", g: "f" }, B: { name: "Herr Basel", role: "مشارك في الامتحان", g: "m" }, C: { name: "Frau Elif", role: "مشاركة في الامتحان", g: "f" } },
  lines: [
    ["A", "Guten Tag und herzlich willkommen zur mündlichen Prüfung. | Wir beginnen mit Teil 1. | Bitte unterhalten Sie sich und lernen Sie sich ein bisschen kennen.", "نهاركما سعيد وأهلاً وسهلاً بكما في امتحان المحادثة. | نبدأ بالجزء 1. | تحدّثا من فضلكما وتعرّفا على بعضكما قليلاً."],
    ["B", "Hallo, ich heiße Basel. | Darf ich fragen, wie Sie heißen?", "مرحباً، اسمي باسل. | هل أستطيع أن أسأل ما اسمكِ؟"],
    ["C", "Ich heiße Elif. | Sollen wir uns duzen?", "اسمي إليف. | هل نتخاطب بـ«du»؟"],
    ["B", "Gern. | Woher kommst du, Elif?", "بكل سرور. | من أين أنتِ يا إليف؟"],
    ["C", "Ich komme aus der Türkei, aus Izmir. | Ich wohne seit drei Jahren in Dinslaken. | Und du?", "أنا من تركيا، من إزمير. | أسكن منذ ثلاث سنوات في دينسلاكن. | وأنت؟"],
    ["B", "Ich komme aus Syrien, aus Damaskus. | Seit fünf Jahren lebe ich mit meiner Familie in Wesel.", "أنا من سوريا، من دمشق. | منذ خمس سنوات أعيش مع عائلتي في فيزل."],
    ["C", "Ah, Wesel kenne ich, da ist es schön am Rhein. | Hast du Kinder?", "آه، أعرف فيزل، الجوّ جميل هناك على نهر الراين. | هل عندك أطفال؟"],
    ["B", "Ja, zwei Töchter, sie sind sechs und neun Jahre alt. | Was machst du beruflich?", "نعم، ابنتان، عمرهما ستّ وتسع سنوات. | ماذا تعملين؟"],
    ["C", "In der Türkei war ich Erzieherin. | Hier arbeite ich im Moment als Helferin in einer Kita, und ich möchte meinen Abschluss anerkennen lassen. | Und du?", "في تركيا كنت مربّية أطفال. | هنا أعمل حالياً مساعدة في روضة، وأريد معادلة شهادتي. | وأنت؟"],
    ["B", "Ich bin Elektriker. | Ich arbeite bei einer Firma für Solaranlagen. | Für meine Arbeit brauche ich das B1-Zertifikat.", "أنا كهربائي. | أعمل في شركة لأنظمة الطاقة الشمسية. | لعملي أحتاج إلى شهادة B1."],
    ["C", "Welche Sprachen sprichst du?", "ما اللغات التي تتكلّمها؟"],
    ["B", "Arabisch ist meine Muttersprache, und ich spreche ein bisschen Englisch. | Deutsch lerne ich seit vier Jahren.", "العربية لغتي الأم، وأتكلّم قليلاً من الإنجليزية. | وأتعلّم الألمانية منذ أربع سنوات."],
    ["C", "Ich spreche Türkisch, Deutsch und auch etwas Englisch. | Was machst du gern in deiner Freizeit?", "أتكلّم التركية والألمانية وأيضاً قليلاً من الإنجليزية. | ماذا تحبّ أن تفعل في وقت فراغك؟"],
    ["B", "Ich fahre gern Fahrrad am Rhein, und am Wochenende grillen wir oft mit Freunden. | Und was sind deine Hobbys?", "أحبّ ركوب الدراجة على ضفاف الراين، وفي نهاية الأسبوع نشوي غالباً مع الأصدقاء. | وما هواياتكِ؟"],
    ["C", "Ich lese gern und ich gehe zweimal pro Woche schwimmen.", "أحبّ القراءة وأذهب للسباحة مرتين في الأسبوع."],
    ["A", "Danke. | Herr Basel, eine Frage noch an Sie: | Was möchten Sie in fünf Jahren beruflich machen?", "شكراً. | سيد باسل، سؤال آخر لك: | ماذا تريد أن تعمل مهنياً بعد خمس سنوات؟"],
    ["B", "Ich möchte gern die Meisterprüfung machen. | Vielleicht habe ich dann eine eigene kleine Firma.", "أودّ أن أجتاز امتحان المعلّم الحِرَفي (Meister). | ربما تكون عندي عندها شركة صغيرة خاصّة بي."],
    ["A", "Vielen Dank. | Das war Teil 1.", "شكراً جزيلاً. | كان هذا الجزء 1."]
  ],
  phrases: [
    ["Darf ich fragen, wie Sie heißen?", "هل أستطيع أن أسأل ما اسمك؟"],
    ["Sollen wir uns duzen?", "هل نتخاطب بـ«du»؟"],
    ["Ich wohne seit … in …", "أسكن منذ … في …"],
    ["Was machst du beruflich?", "ماذا تعمل؟"],
    ["meinen Abschluss anerkennen lassen", "معادلة شهادتي"],
    ["… ist meine Muttersprache", "… لغتي الأم"],
    ["Was machst du gern in deiner Freizeit?", "ماذا تحبّ أن تفعل في وقت فراغك؟"],
    ["Und du?", "وأنت؟"]
  ],
  vocab: [
    ["die mündliche Prüfung", "امتحان المحادثة"],
    ["die Erzieherin, -nen", "المربّية"],
    ["die Kita, -s", "الروضة"],
    ["anerkennen", "يعادل / يعترف بـ"],
    ["der Elektriker, -", "الكهربائي"],
    ["die Solaranlage, -n", "نظام الطاقة الشمسية"],
    ["die Muttersprache, -n", "اللغة الأم"],
    ["die Meisterprüfung", "امتحان المعلّم الحِرَفي (Meister)"]
  ],
  tip: "في الجزء 1 لا تتكلّم وحدك فقط: أجب، ثم اسأل شريكك («Und du?»). استعمل نقاط الورقة كدليل، لكن تكلّم بحرّية. يجوز أن تسأل شريكك إن كنتما تتخاطبان بـ«du». الفاحص قد يطرح سؤالاً إضافياً — مثلاً عن خططك المستقبلية — فحضّر جواباً قصيراً. مدّة هذا الجزء حوالي 3 دقائق.",
  quiz: [
    { q: "Woher kommt Elif?", qa: "من أين إليف؟", o: ["Aus Syrien", "Aus der Türkei", "Aus dem Irak"], a: 1, e: "«aus der Türkei, aus Izmir»." },
    { q: "Wie viele Kinder hat Basel?", qa: "كم طفلاً عند باسل؟", o: ["Einen Sohn", "Zwei Töchter", "Drei Kinder"], a: 1, e: "«zwei Töchter»." },
    { q: "Was möchte Elif anerkennen lassen?", qa: "ماذا تريد إليف أن تعادل؟", o: ["Ihren Führerschein", "Ihren Abschluss als Erzieherin", "Ihr Abitur"], a: 1, e: "«meinen Abschluss anerkennen lassen»." },
    { q: "Was möchte Basel in fünf Jahren machen?", qa: "ماذا يريد باسل بعد خمس سنوات؟", o: ["In Rente gehen", "Die Meisterprüfung machen", "Nach Syrien zurückgehen"], a: 1, e: "هذا ما قاله للفاحصة." },
    { q: "Ergänzen Sie: „Arabisch ist meine …“", qa: "أكمل", t: 1, a: ["muttersprache"], s: "Muttersprache", e: "«die Muttersprache» = اللغة الأم." }
  ]
},
{
  id: "int62", col: "int", level: 3, topic: "pruefung",
  title: "telc B1, Teil 2: Ein Smartphone für Grundschulkinder?", title_ar: "الجزء 2: هاتف ذكي لأطفال المرحلة الابتدائية؟",
  setting_ar: "الجزء 2 (حوالي 6 دقائق): كل مشارك قرأ في وقت التحضير نصاً قصيراً مختلفاً فيه رأي شخص حول نفس الموضوع. أولاً يعرض كل واحد رأي نصّه، ثم يتناقشان ويتحدثان عن تجاربهما وآرائهما.",
  speakers: { A: { name: "Frau Dr. Wendt", role: "فاحصة", g: "f" }, B: { name: "Herr Basel", role: "مشارك في الامتحان", g: "m" }, C: { name: "Frau Elif", role: "مشاركة في الامتحان", g: "f" } },
  lines: [
    ["A", "Wir kommen zu Teil 2. | Sie haben beide einen Text zum Thema „Brauchen Grundschulkinder ein Smartphone?“ gelesen. | Bitte informieren Sie sich zuerst gegenseitig und sprechen Sie dann über Ihre Meinung.", "ننتقل إلى الجزء 2. | قرأ كلٌّ منكما نصاً عن موضوع «هل يحتاج أطفال المرحلة الابتدائية إلى هاتف ذكي؟». | أعلِما بعضكما أولاً من فضلكما، ثم تحدّثا عن رأيكما."],
    ["B", "In meinem Text geht es um einen Vater, Herrn Wagner. | Er findet, dass Kinder schon ab acht Jahren ein Smartphone haben sollten. | Er sagt, so kann er seinen Sohn immer erreichen, zum Beispiel wenn der Bus ausfällt. | Außerdem meint er, dass Kinder früh lernen müssen, mit Technik umzugehen.", "في نصّي يدور الحديث عن أب، السيد فاغنر. | هو يرى أن الأطفال يجب أن يكون لديهم هاتف ذكي ابتداءً من ثماني سنوات. | يقول إنه بذلك يستطيع الوصول إلى ابنه دائماً، مثلاً عندما تُلغى رحلة الحافلة. | بالإضافة إلى ذلك يرى أن الأطفال يجب أن يتعلّموا مبكّراً التعامل مع التكنولوجيا."],
    ["C", "In meinem Text ist die Meinung ganz anders. | Frau Möller ist Lehrerin an einer Grundschule. | Sie ist der Meinung, dass Kinder erst mit zwölf Jahren ein eigenes Smartphone bekommen sollten. | Sie erlebt, dass Kinder sich schlechter konzentrieren und dass es in Klassenchats manchmal Mobbing gibt.", "في نصّي الرأي مختلف تماماً. | السيدة مولر معلّمة في مدرسة ابتدائية. | هي ترى أن الأطفال يجب ألّا يحصلوا على هاتف ذكي خاصّ بهم إلا في سنّ الثانية عشرة. | تلاحظ أن الأطفال يركّزون بشكل أسوأ، وأنه يحدث أحياناً تنمّر في مجموعات محادثة الصف."],
    ["B", "Das ist ein wichtiger Punkt. | Ich habe selbst eine Tochter, sie ist neun. | Sie möchte unbedingt ein Smartphone, weil viele in ihrer Klasse eins haben.", "هذه نقطة مهمّة. | عندي أنا ابنة عمرها تسع سنوات. | تريد بشدّة هاتفاً ذكياً، لأن كثيرين في صفّها عندهم واحد."],
    ["C", "Und, hat sie schon eins?", "وهل عندها واحد؟"],
    ["B", "Nein, noch nicht. | Wir haben ihr ein einfaches Handy gegeben, nur zum Telefonieren und für SMS. | So kann sie uns anrufen, aber sie ist nicht die ganze Zeit im Internet.", "لا، ليس بعد. | أعطيناها هاتفاً بسيطاً، فقط للاتصال والرسائل القصيرة. | هكذا تستطيع أن تتصل بنا، لكنها لا تكون على الإنترنت طوال الوقت."],
    ["C", "Das finde ich eine gute Lösung. | Mein Neffe ist zehn und hat ein Smartphone. | Er spielt jeden Abend stundenlang, und seine Noten sind schlechter geworden.", "أرى أن هذا حلّ جيد. | ابن أختي عمره عشر سنوات وعنده هاتف ذكي. | يلعب كل مساء ساعات طويلة، وصارت علاماته أسوأ."],
    ["B", "Da gebe ich Frau Möller recht. | Aber ich verstehe auch Herrn Wagner. | Für die Sicherheit ist es gut, wenn man das Kind erreichen kann.", "هنا أوافق السيدة مولر. | لكنني أفهم أيضاً السيد فاغنر. | من أجل الأمان من الجيد أن يستطيع المرء الوصول إلى طفله."],
    ["C", "Das stimmt, aber dafür braucht man kein Smartphone. | Ich denke, wichtiger sind klare Regeln, zum Beispiel kein Handy beim Essen und nicht im Schlafzimmer.", "هذا صحيح، لكن لذلك لا يحتاج المرء إلى هاتف ذكي. | أعتقد أن الأهمّ هو قواعد واضحة، مثلاً لا هاتف أثناء الأكل ولا في غرفة النوم."],
    ["B", "Da bin ich ganz deiner Meinung. | Und die Eltern müssen auch ein Vorbild sein. | Ich selbst schaue leider auch zu oft aufs Handy.", "أنا متّفق معكِ تماماً. | والأهل يجب أن يكونوا أيضاً قدوة. | أنا نفسي للأسف أنظر إلى الهاتف كثيراً أيضاً."],
    ["C", "Ich auch! | Wie ist das eigentlich in Syrien? | Haben Kinder dort auch so früh ein Handy?", "وأنا أيضاً! | كيف هو الأمر في سوريا في الحقيقة؟ | هل يكون للأطفال هناك أيضاً هاتف بهذا الوقت المبكّر؟"],
    ["B", "In den Städten bekommen viele Kinder heute auch früh ein Handy. | Aber die Kinder spielen dort mehr draußen auf der Straße mit den Nachbarkindern.", "في المدن يحصل كثير من الأطفال اليوم أيضاً على هاتف مبكّراً. | لكن الأطفال هناك يلعبون أكثر في الخارج في الشارع مع أطفال الجيران."],
    ["A", "Danke. | Frau Elif, was würden Sie Eltern raten?", "شكراً. | سيدة إليف، بماذا تنصحين الأهل؟"],
    ["C", "Ich würde sagen: erst ein einfaches Handy und später ein Smartphone mit Kinderschutz und festen Zeiten. | Und vor allem viel mit dem Kind sprechen.", "أقول: أولاً هاتف بسيط، ولاحقاً هاتف ذكي مع حماية للأطفال وأوقات محدّدة. | وقبل كل شيء التحدّث كثيراً مع الطفل."],
    ["A", "Vielen Dank, das war Teil 2.", "شكراً جزيلاً، كان هذا الجزء 2."]
  ],
  phrases: [
    ["In meinem Text geht es um …", "في نصّي يدور الحديث عن …"],
    ["Er findet, dass …", "هو يرى أن …"],
    ["Sie ist der Meinung, dass …", "هي ترى أن …"],
    ["Die Meinung ist ganz anders", "الرأي مختلف تماماً"],
    ["Das ist ein wichtiger Punkt", "هذه نقطة مهمّة"],
    ["Da gebe ich … recht", "هنا أوافق …"],
    ["Das stimmt, aber …", "هذا صحيح، لكن …"],
    ["Da bin ich ganz deiner Meinung", "أنا متّفق معك تماماً"],
    ["Wie ist das eigentlich in …?", "كيف هو الأمر في …؟"],
    ["Ich würde sagen: …", "أقول: …"]
  ],
  vocab: [
    ["das Smartphone, -s", "الهاتف الذكي"],
    ["die Grundschule, -n", "المدرسة الابتدائية"],
    ["erreichen", "يصل إلى (شخص بالهاتف)"],
    ["mit Technik umgehen", "يتعامل مع التكنولوجيا"],
    ["sich konzentrieren", "يركّز"],
    ["der Klassenchat, -s", "مجموعة محادثة الصف"],
    ["der Neffe, -n", "ابن الأخ / ابن الأخت"],
    ["die Note, -n", "العلامة (الدرجة)"],
    ["das Vorbild, -er", "القدوة"],
    ["der Kinderschutz", "حماية الأطفال (إعدادات)"]
  ],
  tip: "بنية الجزء 2: 1) لخّص رأي نصّك بجُمل قصيرة («In meinem Text geht es um … Er/Sie meint, dass …») دون قراءة الملاحظات حرفياً. 2) استمع لتلخيص شريكك وتفاعل معه. 3) احكِ عن تجربة شخصية (طفلك، أقاربك، بلدك). 4) عبّر عن رأيك ووافق أو اعترض بأدب. اطرح أيضاً أسئلة على شريكك، فالحوار يُقيَّم وليس الخطاب الفردي. المدّة حوالي 6 دقائق.",
  quiz: [
    { q: "Was meint Herr Wagner?", qa: "ماذا يرى السيد فاغنر؟", o: ["Kinder brauchen kein Handy", "Kinder sollten ab acht ein Smartphone haben", "Nur Lehrer brauchen Smartphones"], a: 1, e: "هذا ما في نصّ باسل." },
    { q: "Warum ist Frau Möller dagegen?", qa: "لماذا السيدة مولر ضدّ ذلك؟", o: ["Smartphones sind zu teuer", "Kinder konzentrieren sich schlechter und es gibt Mobbing in Chats", "Die Schule verbietet es"], a: 1, e: "هذا ما في نصّ إليف." },
    { q: "Was hat Basels Tochter?", qa: "ماذا عند ابنة باسل؟", o: ["Ein Smartphone", "Ein einfaches Handy zum Telefonieren", "Ein Tablet"], a: 1, e: "«ein einfaches Handy … nur zum Telefonieren und für SMS»." },
    { q: "Was ist laut Elif wichtiger als das Gerät?", qa: "ما الأهمّ من الجهاز حسب إليف؟", o: ["Ein teurer Vertrag", "Klare Regeln", "Viele Spiele"], a: 1, e: "«wichtiger sind klare Regeln»." },
    { q: "Ergänzen Sie: „In meinem Text geht es … einen Vater.“", qa: "أكمل", t: 1, a: ["um"], s: "um", e: "«es geht um …» = يدور الحديث عن …" }
  ]
},
{
  id: "int63", col: "int", level: 3, topic: "pruefung",
  title: "telc B1, Teil 2: Lieber auf dem Land oder in der Stadt?", title_ar: "الجزء 2: الريف أفضل أم المدينة؟",
  setting_ar: "الجزء 2 من امتحان telc B1 بموضوع آخر. المشاركان طارق (من العراق) وأولغا (من أوكرانيا) قرأ كلٌّ منهما رأياً مختلفاً حول السؤال: هل العيش في الريف أفضل أم في المدينة الكبيرة؟",
  speakers: { A: { name: "Herr Lindner", role: "فاحص", g: "m" }, B: { name: "Herr Tarek", role: "مشارك في الامتحان", g: "m" }, C: { name: "Frau Olga", role: "مشاركة في الامتحان", g: "f" } },
  lines: [
    ["A", "Kommen wir zu Teil 2. | Ihr Thema ist: „Wo lebt man besser – auf dem Land oder in der Stadt?“ | Frau Olga, möchten Sie anfangen?", "ننتقل إلى الجزء 2. | موضوعكما هو: «أين يعيش المرء بشكل أفضل — في الريف أم في المدينة؟» | سيدة أولغا، هل تريدين أن تبدئي؟"],
    ["C", "Gern. | Mein Text ist von Herrn Brinkmann. | Er ist mit seiner Familie von Düsseldorf in ein Dorf am Niederrhein gezogen. | Er sagt, auf dem Land ist es ruhiger, die Mieten sind günstiger und die Kinder können im Garten spielen. | Ein Nachteil ist aber, dass man ohne Auto kaum etwas machen kann.", "بكل سرور. | نصّي للسيد برينكمان. | انتقل مع عائلته من دوسلدورف إلى قرية في منطقة نيدرراين. | يقول إن الريف أهدأ، والإيجارات أرخص، والأطفال يستطيعون اللعب في الحديقة. | لكن العيب أن المرء لا يستطيع فعل شيء تقريباً دون سيارة."],
    ["B", "Danke. | In meinem Text spricht Frau Çelik, sie wohnt in Köln. | Sie möchte nie auf dem Land wohnen. | Für sie ist wichtig, dass alles in der Nähe ist: Arbeit, Ärzte, Geschäfte und Kultur. | Sie gibt aber zu, dass die Stadt laut und teuer ist.", "شكراً. | في نصّي تتحدث السيدة تشيليك، وهي تسكن في كولونيا. | لا تريد أبداً أن تسكن في الريف. | المهمّ بالنسبة لها أن يكون كل شيء قريباً: العمل، والأطباء، والمحلات، والثقافة. | لكنها تعترف بأن المدينة صاخبة وغالية."],
    ["C", "Und was denkst du? | Wo möchtest du lieber leben?", "وما رأيك؟ | أين تفضّل أن تعيش؟"],
    ["B", "Ich komme aus Bagdad, also aus einer sehr großen Stadt. | Am Anfang war Wesel für mich fast zu klein und zu ruhig. | Aber heute gefällt es mir, weil es nicht so stressig ist.", "أنا من بغداد، أي من مدينة كبيرة جداً. | في البداية كانت فيزل بالنسبة لي صغيرة وهادئة أكثر من اللازم تقريباً. | لكنها اليوم تعجبني، لأنها ليست مرهقة إلى هذا الحد."],
    ["C", "Bei mir ist es umgekehrt. | Ich komme aus einem kleinen Dorf in der Ukraine. | Hier wohne ich in Duisburg, und ich finde die vielen Möglichkeiten toll.", "عندي الأمر بالعكس. | أنا من قرية صغيرة في أوكرانيا. | هنا أسكن في دويسبورغ، وأجد الإمكانيات الكثيرة رائعة."],
    ["B", "Welche Möglichkeiten meinst du genau?", "أيّ إمكانيات تقصدين بالضبط؟"],
    ["C", "Zum Beispiel gibt es viele Sprachkurse, und ich finde leichter Arbeit. | Und mit Bus und Bahn komme ich überall hin, ich brauche kein Auto.", "مثلاً توجد دورات لغة كثيرة، وأجد عملاً بسهولة أكبر. | وبالحافلة والقطار أصل إلى كل مكان، ولا أحتاج إلى سيارة."],
    ["B", "Das ist ein großer Vorteil, da hast du recht. | Auf dem Land fährt der Bus manchmal nur einmal pro Stunde. | Aber für Familien finde ich das Land besser, weil die Kinder mehr Natur haben.", "هذه ميزة كبيرة، معكِ حقّ. | في الريف تمرّ الحافلة أحياناً مرة واحدة فقط في الساعة. | لكن للعائلات أرى أن الريف أفضل، لأن الأطفال يحظون بطبيعة أكثر."],
    ["C", "Das kann ich verstehen. | Aber in der Stadt gibt es auch Parks und Spielplätze. | Ich glaube, es kommt auf die Lebensphase an.", "أستطيع أن أفهم ذلك. | لكن في المدينة توجد أيضاً حدائق وساحات لعب. | أعتقد أن الأمر يعتمد على مرحلة الحياة."],
    ["B", "Wie meinst du das?", "ماذا تقصدين بذلك؟"],
    ["C", "Wenn man jung ist und Arbeit sucht, ist die Stadt praktischer. | Mit kleinen Kindern oder im Alter ist vielleicht das Land schöner.", "عندما يكون المرء شاباً ويبحث عن عمل، تكون المدينة أكثر عملية. | ومع أطفال صغار أو في الشيخوخة ربما يكون الريف أجمل."],
    ["B", "Das ist ein guter Kompromiss. | Eine mittlere Stadt wie Wesel ist dann vielleicht die beste Lösung für alle!", "هذا حلّ وسط جيد. | مدينة متوسطة مثل فيزل ربما تكون عندها أفضل حلّ للجميع!"],
    ["A", "Herr Tarek, wie ist das Leben in der Stadt in Ihrem Heimatland im Vergleich zu Deutschland?", "سيد طارق، كيف هي الحياة في المدينة في بلدك مقارنةً بألمانيا؟"],
    ["B", "In Bagdad ist das Leben viel lauter und der Verkehr ist sehr chaotisch. | Dafür sind die Geschäfte bis spät in die Nacht offen, auch am Sonntag. | Das vermisse ich hier manchmal.", "في بغداد الحياة أكثر صخباً بكثير، والمرور فوضوي جداً. | في المقابل تكون المحلات مفتوحة حتى وقت متأخّر من الليل، حتى يوم الأحد. | وهذا ما أفتقده هنا أحياناً."],
    ["A", "Vielen Dank, das war Teil 2.", "شكراً جزيلاً، كان هذا الجزء 2."]
  ],
  phrases: [
    ["Mein Text ist von …", "نصّي لـ…"],
    ["Ein Nachteil ist aber, dass …", "لكن العيب أن …"],
    ["Sie gibt aber zu, dass …", "لكنها تعترف بأن …"],
    ["Bei mir ist es umgekehrt", "عندي الأمر بالعكس"],
    ["Welche … meinst du genau?", "أيّ … تقصد بالضبط؟"],
    ["Das ist ein großer Vorteil", "هذه ميزة كبيرة"],
    ["Das kann ich verstehen, aber …", "أستطيع أن أفهم ذلك، لكن …"],
    ["Es kommt auf … an", "الأمر يعتمد على …"],
    ["Das ist ein guter Kompromiss", "هذا حلّ وسط جيد"],
    ["Das vermisse ich", "أفتقد ذلك"]
  ],
  vocab: [
    ["das Dorf, -¨er", "القرية"],
    ["auf dem Land", "في الريف"],
    ["die Miete, -n", "الإيجار"],
    ["der Nachteil, -e / der Vorteil, -e", "العيب / الميزة"],
    ["stressig", "مرهق / مُجهِد"],
    ["umgekehrt", "بالعكس"],
    ["die Möglichkeit, -en", "الإمكانية / الفرصة"],
    ["die Lebensphase, -n", "مرحلة الحياة"],
    ["der Kompromiss, -e", "الحلّ الوسط"],
    ["chaotisch", "فوضوي"]
  ],
  tip: "في الجزء 2 استعمل عبارات المقارنة: «Ein Vorteil ist …, ein Nachteil ist …»، «Bei mir ist es umgekehrt»، «Es kommt darauf an …». اسأل شريكك عن التفاصيل («Wie meinst du das?»)، فهذا يُظهر أنك تستمع وتتفاعل. والفاحص يسأل أحياناً في النهاية عن بلدك — حضّر جملتين أو ثلاثاً للمقارنة بين بلدك وألمانيا.",
  quiz: [
    { q: "Wohin ist Herr Brinkmann gezogen?", qa: "إلى أين انتقل السيد برينكمان؟", o: ["Nach Köln", "In ein Dorf am Niederrhein", "Nach Düsseldorf"], a: 1, e: "هذا ما في نصّ أولغا." },
    { q: "Was ist für Frau Çelik wichtig?", qa: "ما المهمّ بالنسبة للسيدة تشيليك؟", o: ["Ein großer Garten", "Dass alles in der Nähe ist", "Ruhe"], a: 1, e: "«dass alles in der Nähe ist»." },
    { q: "Woher kommt Olga?", qa: "من أين أولغا؟", o: ["Aus einer Großstadt", "Aus einem kleinen Dorf in der Ukraine", "Aus Bagdad"], a: 1, e: "«aus einem kleinen Dorf in der Ukraine»." },
    { q: "Was vermisst Tarek manchmal?", qa: "ماذا يفتقد طارق أحياناً؟", o: ["Den Verkehr", "Dass die Geschäfte bis spät und am Sonntag offen sind", "Den Regen"], a: 1, e: "هذا ما قاله." },
    { q: "Ergänzen Sie: „Ich glaube, es kommt auf die Lebensphase …“", qa: "أكمل", t: 1, a: ["an"], s: "an", e: "«es kommt auf etwas an» = يعتمد على شيء." }
  ]
},
{
  id: "int64", col: "int", level: 2, topic: "pruefung",
  title: "telc B1, Teil 3: Ein Abschiedsfest für die Kursleiterin planen", title_ar: "الجزء 3: التخطيط لحفلة وداع لمعلّمة الدورة",
  setting_ar: "الجزء 3 (حوالي 6 دقائق): المشاركان يخطّطان معاً لشيء ما بمساعدة نقاط على ورقة المهمة. المهمة هنا: دورة الألمانية تنتهي، والمعلّمة السيدة كوخ ستنتقل إلى مدينة أخرى. يريدان تنظيم حفلة وداع لها: متى؟ أين؟ الطعام والشراب؟ هدية؟ من يفعل ماذا؟",
  speakers: { A: { name: "Frau Dr. Wendt", role: "فاحصة", g: "f" }, B: { name: "Herr Basel", role: "مشارك في الامتحان", g: "m" }, C: { name: "Frau Elif", role: "مشاركة في الامتحان", g: "f" } },
  lines: [
    ["A", "Wir kommen jetzt zu Teil 3. | Ihr Deutschkurs ist bald zu Ende, und Ihre Kursleiterin Frau Koch zieht in eine andere Stadt. | Sie möchten zusammen ein Abschiedsfest für sie organisieren. | Bitte beginnen Sie.", "ننتقل الآن إلى الجزء 3. | دورة الألمانية ستنتهي قريباً، ومعلّمتكما السيدة كوخ ستنتقل إلى مدينة أخرى. | تريدان أن تنظّما معاً حفلة وداع لها. | تفضّلا وابدآ."],
    ["C", "Basel, was meinst du, wann sollen wir das Fest machen?", "باسل، ما رأيك، متى نقيم الحفلة؟"],
    ["B", "Ich schlage vor, am letzten Kurstag, das ist der Freitag nach der Prüfung. | Dann sind alle noch da.", "أقترح في آخر يوم من الدورة، وهو يوم الجمعة بعد الامتحان. | عندها يكون الجميع ما زالوا موجودين."],
    ["C", "Gute Idee. | Aber nicht während des Unterrichts, sondern danach, so um 12 Uhr?", "فكرة جيدة. | لكن ليس أثناء الدرس، بل بعده، حوالي الساعة الثانية عشرة؟"],
    ["B", "Einverstanden. | Und wo? | Wir könnten in ein Restaurant gehen.", "موافق. | وأين؟ | يمكننا أن نذهب إلى مطعم."],
    ["C", "Hm, ein Restaurant ist für viele zu teuer. | Wie wäre es, wenn wir im Kursraum feiern? | Wir fragen die Sprachschule, ob das erlaubt ist.", "همم، المطعم غالٍ على كثيرين. | ما رأيك أن نحتفل في قاعة الدورة؟ | نسأل مدرسة اللغة إن كان ذلك مسموحاً."],
    ["B", "Das ist besser, da hast du recht. | Wenn das Wetter schön ist, können wir auch in den Park gegenüber gehen.", "هذا أفضل، معكِ حقّ. | وإذا كان الطقس جميلاً، نستطيع أيضاً أن نذهب إلى الحديقة المقابلة."],
    ["C", "Super. | Und was ist mit dem Essen?", "رائع. | وماذا عن الطعام؟"],
    ["B", "Jeder bringt etwas aus seinem Heimatland mit. | Ich bringe zum Beispiel Hummus und Fladenbrot mit.", "كل واحد يُحضر شيئاً من بلده. | أنا مثلاً أُحضر حمّصاً وخبزاً عربياً."],
    ["C", "Das gefällt mir, dann haben wir ein internationales Buffet! | Ich mache Börek. | Wir sollten aber eine Liste machen, damit nicht alle Kuchen mitbringen. | Und wir schreiben dazu, ob etwas vegetarisch ist oder Schweinefleisch enthält.", "هذا يعجبني، فيكون عندنا بوفيه دولي! | أنا سأصنع بورك. | لكن يجب أن نعمل قائمة، حتى لا يُحضر الجميع كعكاً. | ونكتب بجانبه إن كان الطبق نباتياً أو فيه لحم خنزير."],
    ["B", "Sehr gut, daran habe ich nicht gedacht. | Getränke kaufe ich, Wasser, Saft und Tee. | Was schenken wir Frau Koch?", "ممتاز، لم أفكّر في ذلك. | المشروبات أشتريها أنا: ماء، وعصير، وشاي. | ماذا نهدي السيدة كوخ؟"],
    ["C", "Vielleicht sammeln wir Geld, jeder fünf Euro. | Davon kaufen wir einen Blumenstrauß und einen Gutschein für eine Buchhandlung, sie liest doch so gern.", "ربما نجمع مالاً، خمسة يورو من كل واحد. | ونشتري بها باقة ورد وقسيمة لمكتبة لبيع الكتب، فهي تحبّ القراءة كثيراً."],
    ["B", "Und dazu eine große Karte, auf die alle etwas auf Deutsch schreiben!", "وبطاقة كبيرة معها، يكتب فيها الجميع شيئاً بالألمانية!"],
    ["C", "Das ist eine schöne Idee, darüber freut sie sich bestimmt. | Wer sammelt das Geld?", "هذه فكرة جميلة، ستفرح بها بالتأكيد. | من يجمع المال؟"],
    ["B", "Das kann ich machen. | Ich bin ja auch Kurssprecher. | Kannst du die Blumen und den Gutschein kaufen?", "أستطيع أن أفعل ذلك. | فأنا أيضاً ممثّل الدورة. | هل تستطيعين شراء الورد والقسيمة؟"],
    ["C", "Ja, klar. | Und ich frage morgen die Schulleitung wegen des Raums. | Dann schreibe ich in unsere WhatsApp-Gruppe, aber heimlich, ohne Frau Koch!", "نعم، طبعاً. | وأنا أسأل غداً إدارة المدرسة بخصوص القاعة. | ثم أكتب في مجموعة الواتساب لدينا، لكن سرّاً، دون السيدة كوخ!"],
    ["B", "Perfekt. | Also: Freitag um 12 Uhr im Kursraum, internationales Buffet, ich sammle das Geld und kaufe die Getränke, du kümmerst dich um das Geschenk und den Raum.", "ممتاز. | إذن: يوم الجمعة الساعة الثانية عشرة في قاعة الدورة، بوفيه دولي، أنا أجمع المال وأشتري المشروبات، وأنتِ تتولّين الهدية والقاعة."],
    ["A", "Vielen Dank. | Das war Teil 3, und damit ist die Prüfung zu Ende.", "شكراً جزيلاً. | كان هذا الجزء 3، وبذلك انتهى الامتحان."]
  ],
  phrases: [
    ["Was meinst du, wann …?", "ما رأيك، متى …؟"],
    ["Ich schlage vor, …", "أقترح …"],
    ["Wir könnten …", "يمكننا أن …"],
    ["Wie wäre es, wenn wir …?", "ما رأيك أن …؟"],
    ["Das ist besser, da hast du recht", "هذا أفضل، معك حقّ"],
    ["Daran habe ich nicht gedacht", "لم أفكّر في ذلك"],
    ["Das kann ich machen", "أستطيع أن أفعل ذلك"],
    ["Kannst du … übernehmen / kaufen?", "هل تستطيع أن تتولّى / تشتري …؟"],
    ["Du kümmerst dich um …", "أنت تتولّى أمر …"],
    ["Also: …", "إذن (للتلخيص): …"]
  ],
  vocab: [
    ["das Abschiedsfest, -e", "حفلة الوداع"],
    ["die Kursleiterin, -nen", "معلّمة الدورة"],
    ["der Kursraum, -¨e", "قاعة الدورة"],
    ["das Buffet, -s", "البوفيه"],
    ["vegetarisch", "نباتي"],
    ["der Blumenstrauß, -¨e", "باقة الورد"],
    ["der Gutschein, -e", "القسيمة / بطاقة الهدية"],
    ["die Buchhandlung, -en", "مكتبة لبيع الكتب"],
    ["der Kurssprecher, -", "ممثّل الدورة"],
    ["heimlich", "سرّاً"]
  ],
  tip: "في الجزء 3 يُقيَّم التعاون: اقترح («Ich schlage vor …»، «Wie wäre es, wenn …?»)، وتفاعل مع اقتراحات شريكك بالموافقة أو بالرفض المهذّب مع بديل («Hm, das ist zu teuer. Wie wäre es …?»). وزّعا المهام («Wer macht was?»)، وفي النهاية لخّص الخطة بجملة «Also: …». لا يجب أن يكون الحلّ مثالياً، المهمّ أن تتحدّثا معاً بشكل طبيعي.",
  quiz: [
    { q: "Wann soll das Fest sein?", qa: "متى ستكون الحفلة؟", o: ["Am Montag", "Am letzten Kurstag um 12 Uhr", "Am Abend vor der Prüfung"], a: 1, e: "هذا ما اتفقا عليه." },
    { q: "Warum feiern sie nicht im Restaurant?", qa: "لماذا لا يحتفلان في مطعم؟", o: ["Es ist zu weit", "Es ist für viele zu teuer", "Frau Koch mag keine Restaurants"], a: 1, e: "«ein Restaurant ist für viele zu teuer»." },
    { q: "Was schenken sie Frau Koch?", qa: "ماذا يهديان السيدة كوخ؟", o: ["Ein Buch über Syrien", "Blumen, einen Gutschein für eine Buchhandlung und eine Karte", "Nur Geld"], a: 1, e: "هذا ما اقترحاه." },
    { q: "Was macht Basel?", qa: "ماذا يفعل باسل؟", o: ["Er kauft die Blumen", "Er sammelt das Geld und kauft die Getränke", "Er fragt die Schulleitung"], a: 1, e: "هذا ما لخّصه." },
    { q: "Ergänzen Sie: „Ich … vor, am letzten Kurstag zu feiern.“", qa: "أكمل", t: 1, a: ["schlage"], s: "schlage", e: "«Ich schlage vor …» = أقترح …" }
  ]
},
{
  id: "int65", col: "int", level: 2, topic: "pruefung",
  title: "telc B1, Teil 3: Einer Freundin beim Umzug helfen", title_ar: "الجزء 3: مساعدة صديقة في الانتقال",
  setting_ar: "الجزء 3 من امتحان telc B1 بمهمّة أخرى: صديقتكما ناديا تنتقل بعد ثلاثة أسابيع إلى شقة جديدة، وليس عندها مال لشركة نقل. تريدان مساعدتها: متى؟ السيارة؟ الكراتين؟ الطعام؟ الأطفال؟ من يفعل ماذا؟",
  speakers: { A: { name: "Herr Lindner", role: "فاحص", g: "m" }, B: { name: "Herr Tarek", role: "مشارك في الامتحان", g: "m" }, C: { name: "Frau Olga", role: "مشاركة في الامتحان", g: "f" } },
  lines: [
    ["A", "Kommen wir zu Teil 3. | Ihre Freundin Nadia zieht in drei Wochen um und hat kein Geld für eine Umzugsfirma. | Planen Sie zusammen, wie Sie ihr helfen können.", "ننتقل إلى الجزء 3. | صديقتكما ناديا ستنتقل بعد ثلاثة أسابيع وليس عندها مال لشركة نقل. | خطّطا معاً كيف تستطيعان مساعدتها."],
    ["B", "Olga, wollen wir zuerst über den Termin sprechen? | Ich finde, ein Samstag ist am besten, da haben die meisten frei.", "أولغا، هل نتحدث أولاً عن الموعد؟ | أرى أن يوم السبت هو الأفضل، ففيه يكون معظم الناس في إجازة."],
    ["C", "Ja, Samstag passt mir gut. | Wir sollten aber früh anfangen, vielleicht um acht Uhr, dann sind wir am Nachmittag fertig.", "نعم، السبت يناسبني جيداً. | لكن يجب أن نبدأ مبكّراً، ربما الساعة الثامنة، فننتهي بعد الظهر."],
    ["B", "Um acht ist ein bisschen früh, aber okay. | Wie transportieren wir die Möbel? | Nadia hat ja kein Auto.", "الثامنة مبكّرة قليلاً، لكن لا بأس. | كيف ننقل الأثاث؟ | ناديا ليس عندها سيارة."],
    ["C", "Wir könnten einen Transporter mieten. | Ich habe aber nur einen Führerschein für das Auto. | Darf man mit dem normalen Führerschein einen Transporter fahren?", "يمكننا أن نستأجر شاحنة صغيرة. | لكن عندي رخصة للسيارة فقط. | هل يُسمح بقيادة شاحنة صغيرة برخصة القيادة العادية؟"],
    ["B", "Ja, bis 3,5 Tonnen geht das mit Klasse B. | Ich kann den Transporter fahren, ich habe das schon oft gemacht. | Ich reserviere ihn auch.", "نعم، حتى 3,5 طن ممكن برخصة الفئة B. | أستطيع أنا أن أقود الشاحنة، فعلت ذلك كثيراً. | وسأحجزها أيضاً."],
    ["C", "Super, das ist sehr wichtig. | Und Nadia braucht Umzugskartons. | Im Supermarkt bekommt man manchmal kostenlos Kartons.", "رائع، هذا مهمّ جداً. | وناديا تحتاج إلى كراتين للنقل. | في السوبرماركت يحصل المرء أحياناً على كراتين مجاناً."],
    ["B", "Gute Idee. | Kannst du dich darum kümmern und ihr beim Einpacken helfen?", "فكرة جيدة. | هل تستطيعين أن تتولّي ذلك وتساعديها في التغليف؟"],
    ["C", "Ja, das mache ich in der Woche vorher. | Wie viele Leute brauchen wir zum Tragen? | Nadia wohnt im dritten Stock ohne Aufzug.", "نعم، سأفعل ذلك في الأسبوع الذي يسبقه. | كم شخصاً نحتاج للحمل؟ | ناديا تسكن في الطابق الثالث دون مصعد."],
    ["B", "Oh, das ist anstrengend. | Ich denke, wir brauchen mindestens sechs Personen. | Ich frage zwei Kollegen und meinen Bruder.", "أوه، هذا متعب. | أعتقد أننا نحتاج إلى ستة أشخاص على الأقل. | سأسأل زميلين وأخي."],
    ["C", "Und ich frage die Leute aus unserem Deutschkurs. | Was ist mit Nadias Kindern? | Beim Umzug ist es für kleine Kinder zu gefährlich.", "وأنا أسأل الناس من دورة الألمانية. | وماذا عن أطفال ناديا؟ | أثناء النقل الوضع خطير جداً على الأطفال الصغار."],
    ["B", "Vielleicht können sie den Tag bei ihrer Oma oder bei einer Nachbarin verbringen. | Das soll Nadia selbst organisieren.", "ربما يستطيعون قضاء اليوم عند جدّتهم أو عند جارة. | ناديا نفسها تنظّم ذلك."],
    ["C", "Einverstanden. | Und wer hilft, braucht Essen und Getränke. | Ich koche am Freitag eine große Suppe, und wir bestellen mittags Pizza.", "موافقة. | ومن يساعد يحتاج إلى طعام ومشروبات. | أنا أطبخ يوم الجمعة شوربة كبيرة، وفي الظهر نطلب بيتزا."],
    ["B", "Lecker! | Ich bringe Wasser und Werkzeug mit, für die Schränke und die Lampen. | Wir müssen die Möbel ja auch wieder aufbauen.", "لذيذ! | أنا أُحضر الماء والأدوات، للخزائن والمصابيح. | فيجب أن نركّب الأثاث مرة أخرى أيضاً."],
    ["C", "Stimmt. | Also, fassen wir zusammen: Samstag um acht, du fährst den Transporter und bringst Werkzeug mit, ich besorge die Kartons und das Essen, und wir beide suchen Helfer.", "صحيح. | إذن، لنلخّص: السبت الساعة الثامنة، أنت تقود الشاحنة وتُحضر الأدوات، وأنا أؤمّن الكراتين والطعام، وكلانا نبحث عن مساعدين."],
    ["B", "Genau. | Ich rufe Nadia heute Abend an und erzähle ihr alles.", "بالضبط. | سأتصل بناديا هذا المساء وأحكي لها كل شيء."],
    ["A", "Vielen Dank, das war Teil 3.", "شكراً جزيلاً، كان هذا الجزء 3."]
  ],
  phrases: [
    ["Wollen wir zuerst über … sprechen?", "هل نتحدث أولاً عن …؟"],
    ["Samstag passt mir gut", "السبت يناسبني جيداً"],
    ["Wir sollten früh anfangen", "يجب أن نبدأ مبكّراً"],
    ["Wir könnten … mieten", "يمكننا أن نستأجر …"],
    ["Kannst du dich darum kümmern?", "هل تستطيع أن تتولّى ذلك؟"],
    ["Das mache ich", "سأفعل ذلك"],
    ["Ich denke, wir brauchen mindestens …", "أعتقد أننا نحتاج على الأقل …"],
    ["Das soll … selbst organisieren", "… نفسه ينظّم ذلك"],
    ["Fassen wir zusammen: …", "لنلخّص: …"]
  ],
  vocab: [
    ["der Umzug, -¨e", "الانتقال (من سكن إلى آخر)"],
    ["die Umzugsfirma, -firmen", "شركة النقل"],
    ["der Transporter, -", "الشاحنة الصغيرة (فان)"],
    ["der Umzugskarton, -s", "كرتونة النقل"],
    ["einpacken", "يغلّف / يحزم"],
    ["der Aufzug, -¨e", "المصعد"],
    ["tragen", "يحمل"],
    ["das Werkzeug, -e", "الأداة / العُدّة"],
    ["aufbauen", "يركّب"],
    ["besorgen", "يؤمّن / يحضر"]
  ],
  tip: "في الجزء 3 ابدأ بنقطة من الورقة («Wollen wir zuerst über den Termin sprechen?») وانتقل من نقطة إلى أخرى. أضف أفكاراً من عندك (مثل الأطفال أو الأدوات)، فهذا يرفع العلامة. ولا تنسَ التلخيص في النهاية: «Fassen wir zusammen: …». معلومة مفيدة: برخصة القيادة من الفئة B يُسمح بقيادة مركبات حتى 3,5 طن.",
  quiz: [
    { q: "An welchem Tag ist der Umzug?", qa: "في أيّ يوم الانتقال؟", o: ["Am Freitag", "Am Samstag", "Am Sonntag"], a: 1, e: "«ein Samstag ist am besten»." },
    { q: "Wer fährt den Transporter?", qa: "من يقود الشاحنة؟", o: ["Olga", "Tarek", "Nadia"], a: 1, e: "«Ich kann den Transporter fahren»." },
    { q: "Warum braucht man viele Helfer?", qa: "لماذا يحتاجون إلى مساعدين كثيرين؟", o: ["Nadia hat viele Möbel aus Glas", "Nadia wohnt im dritten Stock ohne Aufzug", "Der Transporter ist sehr klein"], a: 1, e: "«im dritten Stock ohne Aufzug»." },
    { q: "Was macht Olga?", qa: "ماذا تفعل أولغا؟", o: ["Sie fährt den Transporter", "Sie besorgt die Kartons und das Essen", "Sie passt auf die Kinder auf"], a: 1, e: "هذا ما لخّصته." },
    { q: "Ergänzen Sie: „Kannst du dich … kümmern?“", qa: "أكمل", t: 1, a: ["darum"], s: "darum", e: "«sich um etwas kümmern» = يتولّى أمر شيء." }
  ]
},
{
  id: "int66", col: "int", level: 2, topic: "ausbildung",
  title: "In der Berufsschule: Das erste Gespräch mit der Klassenlehrerin", title_ar: "في المدرسة المهنية: أول حديث مع معلّمة الصف",
  setting_ar: "الشاب يوسف بدأ تدريبه المهني (Ausbildung) كفني ميكاترونيك، ويتحدث بعد الحصة الأولى مع معلّمة الصف في المدرسة المهنية (Berufsschule) عن الدروس والدعم اللغوي.",
  speakers: { A: { name: "Frau Lorenz", role: "معلّمة الصف في المدرسة المهنية", g: "f" }, B: { name: "Youssef", role: "متدرّب (Azubi)", g: "m" } },
  lines: [
    ["B", "Guten Tag, Frau Lorenz! | Haben Sie kurz Zeit? | Ich bin Youssef und neu in der Klasse.", "نهاركِ سعيد يا سيدة لورينتس! | هل لديكِ وقت قصير؟ | أنا يوسف وجديد في الصف."],
    ["A", "Hallo, Youssef! | Klar, komm gern kurz mit. | Wie war dein erster Tag in der Berufsschule?", "مرحباً يا يوسف! | طبعاً، تعال معي للحظة بكل سرور. | كيف كان يومك الأول في المدرسة المهنية؟"],
    ["B", "Sehr interessant, aber die Fachsprache im Fach Technik war ziemlich schnell für mich.", "شيّق جداً، لكن اللغة التخصصية في مادة التقنية كانت سريعة نوعاً ما بالنسبة لي."],
    ["A", "Das ist am Anfang völlig normal — selbst für Muttersprachler sind viele Fachbegriffe neu. | Du kannst im Unterricht jederzeit nachfragen.", "هذا طبيعي تماماً في البداية — حتى بالنسبة للناطقين الأصليين كثير من المصطلحات جديدة. | يمكنك أن تسأل في الدرس في أي وقت."],
    ["B", "Gibt es an der Schule vielleicht eine kostenlose Nachhilfe oder Sprachförderung?", "هل يوجد في المدرسة ربما دروس تقوية مجانية أو دعم لغوي؟"],
    ["A", "Ja! | Außerdem kannst du über die Agentur für Arbeit die Assistierte Ausbildung beantragen. | Da bekommst du jede Woche kostenlos Unterstützung beim Lernen.", "نعم! | وإضافة إلى ذلك يمكنك طلب «التدريب المهني المدعوم» (Assistierte Ausbildung) عبر وكالة العمل. | هناك تحصل كل أسبوع على دعم مجاني في الدراسة."],
    ["B", "Das klingt super! | Wie funktioniert das mit dem Berichtsheft? | Muss ich das jede Woche ausfüllen?", "هذا يبدو رائعاً! | كيف يعمل موضوع دفتر التقارير (Berichtsheft)؟ | هل يجب أن أملأه كل أسبوع؟"],
    ["A", "Ja, schreib kurz auf, was du im Betrieb und in der Schule gelernt hast, und lass es regelmäßig vom Ausbilder unterschreiben. | Es ist Pflicht für die Abschlussprüfung.", "نعم، اكتب باختصار ما تعلّمتَه في الشركة وفي المدرسة، ودع المدرّب يوقّع عليه بانتظام. | وهو إلزامي من أجل الامتحان النهائي."],
    ["B", "Und wenn ich einmal krank bin — muss ich mich in der Schule und im Betrieb krankmelden?", "وإذا مرضتُ يوماً — هل يجب أن أبلغ عن المرض في المدرسة وفي الشركة معاً؟"],
    ["A", "Genau, immer bei beiden rechtzeitig Bescheid geben! | Du schaffst das, Youssef.", "بالضبط، أبلغ دائماً كليهما في الوقت المناسب! | ستنجح في ذلك يا يوسف."]
  ],
  phrases: [
    ["die Fachsprache war ziemlich schnell", "اللغة التخصصية كانت سريعة نوعاً ما"],
    ["jederzeit nachfragen", "يسأل في أي وقت"],
    ["Assistierte Ausbildung (AsA)", "التدريب المهني المدعوم (تقوية مجانية عبر وكالة العمل)"],
    ["das Berichtsheft ausfüllen", "يملأ دفتر تقارير التدريب"],
    ["vom Ausbilder unterschreiben lassen", "يدع المدرّب يوقّع عليه"],
    ["bei beiden rechtzeitig Bescheid geben", "يبلغ كليهما في الوقت المناسب"]
  ],
  vocab: [
    ["die Berufsschule, -n", "المدرسة المهنية (ضمن نظام Ausbildung)"],
    ["der Muttersprachler, -", "الناطق الأصلي باللغة"],
    ["die Nachhilfe", "دروس التقوية"],
    ["das Berichtsheft, -e", "دفتر التقارير الأسبوعية للمتدرّب"],
    ["der Ausbilder, -", "المدرّب المسؤول في الشركة"],
    ["die Abschlussprüfung, -en", "الامتحان النهائي"]
  ],
  tip: "في نظام «Ausbildung» في ألمانيا، هناك دعم مجاني ممتاز يُسمّى «AsA flex» (Assistierte Ausbildung) عبر وكالة العمل لمساعدة المتدرّبين في المواد الدراسية واللغة الألمانية. ولا تؤجّل كتابة «Berichtsheft» لأنها شرط لدخول الامتحان النهائي.",
  quiz: [
    { q: "Was war am ersten Tag schwer für Youssef?", qa: "ما الذي كان صعباً على يوسف في اليوم الأول؟", o: ["Der Weg zur Schule", "Die schnelle Fachsprache im Fach Technik", "Die Pause"], a: 1, e: "اللغة التخصصية السريعة." },
    { q: "Wofür ist das Berichtsheft Pflicht?", qa: "لماذا دفتر التقارير إلزامي؟", o: ["Für die Ferien", "Für die Abschlussprüfung", "Für die Fahrkarte"], a: 1, e: "شرط أساسي للامتحان النهائي." },
    { q: "Wo muss sich ein Azubi krankmelden?", qa: "أين يجب على المتدرّب الإبلاغ عند المرض؟", o: ["Nur bei Freunden", "Sowohl in der Berufsschule als auch im Betrieb", "Nur am Wochenende"], a: 1, e: "في المدرسة المهنية والشركة معاً." },
    { q: "Ergänzen Sie: „Das … ist Pflicht für die Abschlussprüfung.“", qa: "أكمل", t: 1, a: ["berichtsheft"], s: "Berichtsheft", e: "«Berichtsheft» = دفتر التقارير." }
  ]
},
{
  id: "int67", col: "int", level: 2, topic: "ausbildung",
  title: "Praktikum im Betrieb: Aufgaben und Fragen", title_ar: "تدريب عملي (Praktikum) في شركة: المهام والأسئلة",
  setting_ar: "الشابة ريم تبدأ تدريباً عملياً لمدة أسبوعين في مكتب شركة لوجستية لتتعرّف على المهنة قبل التقديم للتدريب المهني.",
  speakers: { A: { name: "Herr Becker", role: "المشرف في الشركة", g: "m" }, B: { name: "Reem", role: "متدرّبة (Praktikantin)", g: "f" } },
  lines: [
    ["A", "Herzlich willkommen, Reem! | Schön, dass du dein Praktikum bei uns machst. | Ich zeige dir zuerst dein Büro und das Team.", "أهلاً وسهلاً بكِ يا ريم! | جميل أنكِ تقومين بتدريبكِ العملي عندنا. | سأريكِ أولاً مكتبكِ والفريق."],
    ["B", "Guten Morgen, Herr Becker! | Vielen Dank, ich freue mich sehr darauf, den Beruf kennenzulernen.", "صباح الخير يا سيد بيكر! | شكراً جزيلاً، أنا متحمّسة جداً للتعرّف على المهنة."],
    ["A", "In der ersten Woche schaust du vor allem einer Kollegin über die Schulter. | Wenn etwas unklar ist, frag bitte sofort.", "في الأسبوع الأول تراقبين بالدرجة الأولى عمل زميلة وتتعلمين منها. | وإذا كان هناك شيء غير واضح، اسألي فوراً من فضلكِ."],
    ["B", "Gern! | Darf ich mir Notizen machen, damit ich die Abläufe besser behalte?", "بكل سرور! | هل يُسمح لي أن أدوّن ملاحظات حتى أحفظ خطوات العمل بشكل أفضل؟"],
    ["A", "Ja, absolut — das zeigt großes Interesse. | Bitte achte nur darauf, keine vertraulichen Kundendaten mit nach Hause zu nehmen.", "نعم، بالتأكيد — هذا يُظهر اهتماماً كبيراً. | انتبهي فقط ألا تأخذي أيّ بيانات عملاء سرية معكِ إلى البيت."],
    ["B", "Selbstverständlich, das beachte ich genau. | Wann sind hier die Arbeitszeiten und die Mittagspause?", "بالطبع، سأنتبه لذلك بدقة. | متى أوقات العمل واستراحة الغداء هنا؟"],
    ["A", "Wir fangen um acht Uhr an, um zwölf Uhr ist eine Stunde Pause, und um sechzehn Uhr ist Feierabend.", "نبدأ الساعة الثامنة، والساعة الثانية عشرة هناك استراحة لمدة ساعة، والساعة الرابعة عصراً نهاية الدوام."],
    ["B", "Wenn ich am Ende des Praktikums Fragen zur Ausbildung hier habe, an wen kann ich mich wenden?", "إذا كانت عندي في نهاية التدريب العملي أسئلة حول التدريب المهني (Ausbildung) هنا، إلى من أستطيع أن أتوجه؟"],
    ["A", "Direkt an mich! | Am letzten Tag führen wir ein kurzes Feedback-Gespräch, und du bekommst eine Praktikumsbescheinigung.", "إليّ مباشرة! | في اليوم الأخير نجري حديث تقييم قصير، وتحصلين على شهادة تدريب عملي."],
    ["B", "Vielen Dank, Herr Becker! | Ich bin bereit anzufangen.", "شكراً جزيلاً يا سيد بيكر! | أنا مستعدة للبدء."]
  ],
  phrases: [
    ["jemandem über die Schulter schauen", "يراقب عمل شخص ليتعلّم منه"],
    ["sich Notizen machen", "يدوّن ملاحظات"],
    ["großes Interesse zeigen", "يُظهر اهتماماً كبيراً"],
    ["vertrauliche Kundendaten", "بيانات عملاء سرية"],
    ["Feierabend haben", "ينتهي دوام العمل"],
    ["ein Feedback-Gespräch führen", "يجري حديث تقييم وملاحظات"]
  ],
  vocab: [
    ["das Praktikum, Praktika", "التدريب العملي القصير"],
    ["der Ablauf, -¨e", "سير العمل / الخطوات"],
    ["die Notiz, -en", "الملاحظة"],
    ["der Feierabend", "نهاية الدوام اليومي"],
    ["die Praktikumsbescheinigung, -en", "شهادة التدريب العملي"],
    ["sich wenden an", "يتوجه إلى (شخص/جهة)"]
  ],
  tip: "التدريب العملي القصير (Praktikum) في ألمانيا هو أفضل بوابة للحصول على مقعد «Ausbildung». تدوين الملاحظات، الالتزام بالمواعيد، وطرح أسئلة مهتمة، ثم طلب «Praktikumsbescheinigung» في النهاية تترك انطباعاً ممتازاً جداً.",
  quiz: [
    { q: "Was macht Reem in der ersten Woche vor allem?", qa: "ماذا تفعل ريم في الأسبوع الأول بالدرجة الأولى؟", o: ["Sie leitet die Firma", "Sie schaut einer Kollegin über die Schulter", "Sie bleibt zu Hause"], a: 1, e: "تراقب عمل الزميلة وتتعلم منها." },
    { q: "Worauf muss Reem bei ihren Notizen achten?", qa: "على ماذا يجب أن تنتبه ريم عند تدوين الملاحظات؟", o: ["Nur mit rotem Stift schreiben", "Keine vertraulichen Kundendaten mit nach Hause nehmen", "Keine Fragen stellen"], a: 1, e: "حماية بيانات العملاء السرية." },
    { q: "Was bekommt sie am letzten Tag?", qa: "ماذا تحصل في اليوم الأخير؟", o: ["Ein Auto", "Ein Feedback-Gespräch und eine Praktikumsbescheinigung", "Einen Schlüssel"], a: 1, e: "تقييم وشهادة تدريب عملي." },
    { q: "Ergänzen Sie: „Darf ich mir … machen?“", qa: "أكمل", t: 1, a: ["notizen"], s: "Notizen", e: "«Notizen machen» = يدوّن ملاحظات." }
  ]
},
{
  id: "int68", col: "int", level: 3, topic: "ausbildung",
  title: "Ausbildungsvertrag und Probezeit besprechen", title_ar: "مناقشة عقد التدريب المهني وفترة التجربة",
  setting_ar: "الشاب طارق حصل على قبول لتدريب مهني (Ausbildung) في مجال الإلكترونيات، ويجلس مع مسؤولة الموارد البشرية لمناقشة بنود العقد قبل التوقيع.",
  speakers: { A: { name: "Frau Sommer", role: "مسؤولة شؤون الموظفين", g: "f" }, B: { name: "Tariq", role: "متدرّب جديد", g: "m" } },
  lines: [
    ["A", "Herzlichen Glückwunsch, Tariq! | Wir möchten dich gern als Auszubildenden einstellen. | Hier ist der Entwurf deines Ausbildungsvertrags.", "مبروك يا طارق! | نرغب بكل سرور في تعيينك كمتدرّب لدينا. | هذه هي مسوّدة عقد التدريب المهني الخاص بك."],
    ["B", "Vielen Dank, ich freue mich riesig! | Darf ich den Vertrag in Ruhe durchlesen und ein paar Fragen stellen?", "شكراً جزيلاً، أنا سعيد جداً! | هل يُسمح لي بقراءة العقد بهدوء وطرح بضعة أسئلة؟"],
    ["A", "Natürlich, nimm dir gern Zeit. | Was möchtest du genau wissen?", "بالطبع، خذ وقتك بكل سرور. | ماذا تريد أن تعرف بالتحديد؟"],
    ["B", "Wie lange dauert die Ausbildung insgesamt, und wie lang ist die Probezeit?", "كم تستغرق مدة التدريب المهني إجمالاً، وكم مدة فترة التجربة؟"],
    ["A", "Die Ausbildung dauert drei Jahre. | Die Probezeit beträgt vier Monate — in dieser Zeit können beide Seiten prüfen, ob alles gut passt.", "يستغرق التدريب المهني ثلاث سنوات. | وتبلغ فترة التجربة أربعة أشهر — في هذه الفترة يستطيع الطرفان التأكد من أن كل شيء مناسب."],
    ["B", "Wie hoch ist die Ausbildungsvergütung im ersten Jahr, und steigt sie jedes Jahr?", "كم يبلغ راتب التدريب المهني في السنة الأولى، وهل يرتفع كل سنة؟"],
    ["A", "Ja, die Vergütung steigt mit jedem Ausbildungsjahr. | Alle genauen Beträge stehen hier unter Punkt vier.", "نعم، يرتفع الراتب مع كل سنة تدريب. | كل المبالغ الدقيقة مكتوبة هنا تحت البند الرابع."],
    ["B", "Und wie ist die Berufsschule organisiert — an bestimmten Tagen pro Woche oder im Blockunterricht?", "وكيف تُنظَّم المدرسة المهنية — في أيام محددة أسبوعياً أم بنظام الأسابيع المتصلة (Blockunterricht)؟"],
    ["A", "Bei uns hast du zweimal pro Woche Berufsschule und an den anderen drei Tagen arbeitest du im Betrieb.", "عندنا لديك يومان في الأسبوع مدرسة مهنية، وفي الأيام الثلاثة الأخرى تعمل في الشركة."],
    ["B", "Muss ich Arbeitskleidung oder Werkzeug selbst kaufen?", "هل يجب أن أشتري ملابس العمل أو الأدوات بنفسي؟"],
    ["A", "Nein, Schutzschuhe, Arbeitskleidung und Werkzeug stellen wir dir kostenlos zur Verfügung. | Nimm den Vertrag ruhig bis übermorgen mit nach Hause.", "لا، أحذية السلامة وملابس العمل والأدوات نوفّرها لك مجاناً. | خذ العقد معك إلى البيت حتى بعد غد بهدوء."],
    ["B", "Vielen Dank, Frau Sommer! | Ich bringe ihn übermorgen unterschrieben zurück.", "شكراً جزيلاً يا سيدة زومر! | سأعيده بعد غد موقّعاً."]
  ],
  phrases: [
    ["sich riesig freuen", "يفرح فرحاً كبيراً"],
    ["den Vertrag in Ruhe durchlesen", "يقرأ العقد بهدوء"],
    ["die Ausbildungsvergütung", "راتب المتدرّب في الـAusbildung"],
    ["im Blockunterricht", "بنظام الأسابيع المتصلة في المدرسة المهنية"],
    ["kostenlos zur Verfügung stellen", "يوفّره مجاناً"],
    ["unterschrieben zurückbringen", "يعيده موقّعاً"]
  ],
  vocab: [
    ["der Ausbildungsvertrag, -¨e", "عقد التدريب المهني"],
    ["der Auszubildende, -n", "المتدرّب المهني (Azubi)"],
    ["der Entwurf, -¨e", "المسوّدة"],
    ["die Probezeit, -en", "فترة التجربة"],
    ["die Vergütung, -en", "الراتب / المكافأة"],
    ["die Arbeitskleidung", "ملابس العمل"]
  ],
  tip: "في ألمانيا يحق لك دائماً أخذ مسوّدة العقد (عقد عمل أو عقد تدريب) إلى البيت لقراءتها بهدوء قبل التوقيع. وتأكّد من وجود اسم المهنة، مدة التدريب، الراتب السنوي، عدد أيام الإجازة، وفترة التجربة.",
  quiz: [
    { q: "Wie lange dauert die Ausbildung insgesamt?", qa: "كم تستغرق مدة التدريب المهني إجمالاً؟", o: ["Ein Jahr", "Drei Jahre", "Fünf Jahre"], a: 1, e: "«Die Ausbildung dauert drei Jahre»." },
    { q: "Wie ist die Berufsschule organisiert?", qa: "كيف تُنظَّم المدرسة المهنية في هذه الشركة؟", o: ["Nur samstags", "Zweimal pro Woche Berufsschule und drei Tage im Betrieb", "Nur online"], a: 1, e: "يومان في المدرسة وثلاثة أيام في الشركة." },
    { q: "Wer bezahlt Arbeitskleidung und Werkzeug?", qa: "من يدفع ثمن ملابس العمل والأدوات؟", o: ["Tariq selbst", "Der Betrieb stellt sie kostenlos zur Verfügung", "Das Jobcenter"], a: 1, e: "الشركة توفّرها مجاناً." },
    { q: "Ergänzen Sie: „Hier ist der Entwurf deines … .“", qa: "أكمل", t: 1, a: ["ausbildungsvertrags"], s: "Ausbildungsvertrags", e: "«Ausbildungsvertrag» = عقد التدريب المهني." }
  ]
},
{
  id: "int69", col: "int", level: 3, topic: "ausbildung",
  title: "Studienberatung: Bewerbung mit ausländischem Abitur", title_ar: "الاستشارة الجامعية: التقديم بشهادة ثانوية أجنبية",
  setting_ar: "الشابة سلمى أنهت الثانوية العامة في بلدها وتدرس الألمانية في ألمانيا، فتزور مكتب الاستشارة الجامعية لمعرفة شروط القبول في الجامعة.",
  speakers: { A: { name: "Studienberater", role: "مستشار جامعي", g: "m" }, B: { name: "Salma", role: "طالبة راغبة بالدراسة", g: "f" } },
  lines: [
    ["B", "Guten Tag! | Ich habe mein Abitur im Ausland gemacht und möchte hier Informatik studieren. | Was brauche ich für die Bewerbung?", "نهارك سعيد! | أنهيتُ الثانوية في الخارج وأريد دراسة المعلوماتية هنا. | ماذا أحتاج من أجل التقديم؟"],
    ["A", "Guten Tag, Salma! | Zuerst prüfen wir, ob dein Schulabschluss direkt zum Studium in Deutschland berechtigt oder ob du ein Studienkolleg besuchen musst.", "نهاركِ سعيد يا سلمى! | أولاً نفحص ما إذا كانت شهادتكِ المدرسية تؤهّلكِ مباشرة للدراسة في ألمانيا أم أن عليكِ حضور السنة التحضيرية (Studienkolleg)."],
    ["B", "Wo kann ich das genau nachschauen?", "أين أستطيع التحقّق من ذلك بدقة؟"],
    ["A", "In der Datenbank „anabin“ oder über das Portal „uni-assist“. | Über uni-assist laufen bei vielen Hochschulen die Bewerbungen mit ausländischen Zeugnissen.", "في قاعدة بيانات «anabin» أو عبر بوابة «uni-assist». | وعبر uni-assist تمرّ في كثير من الجامعات طلبات التقديم بالشهادات الأجنبية."],
    ["B", "Und welches Deutsch-Niveau brauche ich für ein deutschsprachiges Studium?", "وما مستوى اللغة الألمانية الذي أحتاجه لدراسة باللغة الألمانية؟"],
    ["A", "In der Regel das Niveau C1 — zum Beispiel mit TestDaF, DSH oder telc C1 Hochschule.", "في العادة مستوى C1 — مثلاً بشهادة TestDaF أو DSH أو telc C1 Hochschule."],
    ["B", "Ich habe gerade B1 abgeschlossen. | Kann ich mich schon für einen vorbereitenden Sprachkurs an der Uni anmelden?", "لقد أنهيتُ للتوّ B1. | هل أستطيع التسجيل بالفعل في دورة لغة تحضيرية في الجامعة؟"],
    ["A", "Ja, viele Universitäten bieten studienvorbereitende Kurse ab B1 oder B2 an. | Achte dabei unbedingt auf die Bewerbungsfristen für das Winter- und Sommersemester!", "نعم، كثير من الجامعات تقدّم دورات تحضيرية للدراسة ابتداءً من B1 أو B2. | وانتبهي جداً في ذلك إلى مواعيد انتهاء التقديم للفصل الشتوي والصيفي!"],
    ["B", "Gibt es auch eine Beratung für Stipendien oder Studienfinanzierung?", "هل توجد أيضاً استشارة للمنح الدراسية أو تمويل الدراسة؟"],
    ["A", "Ja, beim Studierendenwerk und beim International Office direkt hier auf dem Campus. | Ich schreibe dir die Adressen gleich auf.", "نعم، لدى مكتب شؤون الطلاب (Studierendenwerk) والمكتب الدولي هنا مباشرة في الحرم الجامعي. | سأكتب لكِ العناوين حالاً."],
    ["B", "Vielen Dank! | Jetzt habe ich einen klaren Plan.", "شكراً جزيلاً! | الآن لديّ خطة واضحة."]
  ],
  phrases: [
    ["zum Studium berechtigen", "يؤهّل للدراسة الجامعية"],
    ["ein Studienkolleg besuchen", "يحضر السنة التحضيرية للجامعة"],
    ["auf die Bewerbungsfristen achten", "ينتبه لمواعيد انتهاء التقديم"],
    ["das Winter- und Sommersemester", "الفصل الشتوي والصيفي"],
    ["einen klaren Plan haben", "لديه خطة واضحة"],
    ["studienvorbereitende Kurse", "دورات تحضيرية للدراسة"]
  ],
  vocab: [
    ["die Studienberatung", "الاستشارة الجامعية"],
    ["das Studienkolleg, -s", "السنة التحضيرية للجامعة في ألمانيا"],
    ["die Hochschule, -n", "الجامعة / المعهد العالي"],
    ["die Bewerbungsfrist, -en", "آخر موعد للتقديم"],
    ["das Semester, -", "الفصل الدراسي الجامعي"],
    ["das Stipendium, Stipendien", "المنحة الدراسية"]
  ],
  tip: "بوابة «anabin» وخدمة «uni-assist» هما المرجعان الأساسيان لفحص قبول الشهادة الثانوية الأجنبية في الجامعات الألمانية. ابدأ التحضير مبكراً لأن مواعيد التقديم (Bewerbungsfristen) صارمة.",
  quiz: [
    { q: "Was möchte Salma studieren?", qa: "ماذا تريد سلمى أن تدرس؟", o: ["Medizin", "Informatik", "Jura"], a: 1, e: "تريد دراسة المعلوماتية." },
    { q: "Welches Deutsch-Niveau ist in der Regel für ein deutschsprachiges Studium nötig?", qa: "ما مستوى الألمانية المطلوب عادةً للدراسة بالألمانية؟", o: ["A2", "C1", "B1"], a: 1, e: "مستوى C1 مثل TestDaF أو DSH أو telc C1 Hochschule." },
    { q: "Worauf soll Salma unbedingt achten?", qa: "على ماذا يجب أن تنتبه سلمى جداً؟", o: ["Nur auf das Wetter", "Auf die Bewerbungsfristen für Winter- und Sommersemester", "Auf den Stundenplan"], a: 1, e: "مواعيد التقديم للفصول الدراسية." },
    { q: "Ergänzen Sie: „Viele Bewerbungen laufen über das Portal … .“", qa: "أكمل", t: 1, a: ["uni-assist"], s: "uni-assist", e: "«uni-assist» = بوابة التقديم للشهادات الأجنبية." }
  ]
},
{
  id: "int70", col: "int", level: 3, topic: "ausbildung",
  title: "BAföG-Beratung im Studierendenwerk", title_ar: "استشارة دعم الطلاب (BAföG) في مكتب شؤون الطلاب",
  setting_ar: "الطالب عمر قُبل في الجامعة ويزور مكتب شؤون الطلاب (Studierendenwerk) ليستفسر عن كيفية التقديم لدعم الطلاب المالي (BAföG).",
  speakers: { A: { name: "Beraterin", role: "مستشارة BAföG", g: "f" }, B: { name: "Omar", role: "طالب جامعي", g: "m" } },
  lines: [
    ["B", "Guten Tag! | Ich fange im Oktober mein Studium an und möchte BAföG beantragen. | Wie funktioniert das genau?", "نهاركِ سعيد! | سأبدأ دراستي في أكتوبر وأريد التقديم على دعم الطلاب (BAföG). | كيف يعمل ذلك بالضبط؟"],
    ["A", "Guten Tag, Omar! | BAföG ist eine staatliche Studienfinanzierung. | Die Höhe hängt vom Einkommen deiner Eltern, deinem eigenen Vermögen und davon ab, ob du noch bei den Eltern wohnst.", "نهارك سعيد يا عمر! | الـBAföG هو تمويل حكومي للدراسة. | ويعتمد مقداره على دخل والديك، وممتلكاتك الخاصة، وما إذا كنت ما زلت تسكن عند والديك أم لا."],
    ["B", "Muss man das ganze Geld nach dem Studium zurückzahlen?", "هل يجب إعادة كل المبلغ بعد التخرج؟"],
    ["A", "Nein! | Im Studium besteht BAföG zur Hälfte aus einem Zuschuss, den du nicht zurückzahlen musst, und zur Hälfte aus einem zinslosen Darlehen.", "لا! | في الدراسة الجامعية يتكوّن BAföG في نصفه من منحة لا تعيدها، وفي نصفه الآخر من قرض بدون فوائد."],
    ["B", "Oh, ohne Zinsen — das ist sehr wichtig für mich!", "أوه، بدون فوائد — هذا مهم جداً بالنسبة لي!"],
    ["A", "Ja, genau. | Und die Rückzahlung beginnt erst einige Jahre nach dem Ende der Förderung, und es gibt eine gesetzliche Obergrenze.", "نعم، بالضبط. | ويبدأ السداد فقط بعد عدة سنوات من انتهاء الدعم، كما يوجد حدّ أقصى قانوني للمبلغ المُعاد."],
    ["B", "Wann sollte ich den Antrag am besten stellen?", "متى ينبغي أن أقدّم الطلب من الأفضل؟"],
    ["A", "So früh wie möglich — am besten schon vor Semesterbeginn, auch wenn noch einzelne Unterlagen fehlen. | Denn BAföG wird erst ab dem Monat der Antragstellung gezahlt.", "بأسرع وقت ممكن — والأفضل قبل بداية الفصل الدراسي، حتى لو كانت بعض الأوراق لا تزال ناقصة. | لأن BAföG يُصرف فقط ابتداءً من شهر تقديم الطلب."],
    ["B", "Kann ich den Antrag online ausfüllen?", "هل أستطيع ملء الطلب عبر الإنترنت؟"],
    ["A", "Ja, über „BAföG Digital“. | Wenn du Fragen zu den Formularen hast, komm einfach wieder in unsere offene Sprechstunde.", "نعم، عبر «BAföG Digital». | وإذا كانت عندك أسئلة حول الاستمارات، تعال ببساطة مرة أخرى في ساعات الاستشارة المفتوحة."],
    ["B", "Vielen Dank! | Das war super hilfreich.", "شكراً جزيلاً! | كان ذلك مفيداً للغاية."]
  ],
  phrases: [
    ["BAföG beantragen", "يقدّم طلب دعم الطلاب (BAföG)"],
    ["zur Hälfte aus einem Zuschuss bestehen", "يتكوّن نصفه من منحة لا تُردّ"],
    ["ein zinsloses Darlehen", "قرض بدون فوائد"],
    ["so früh wie möglich", "بأسرع وقت ممكن"],
    ["ab dem Monat der Antragstellung", "ابتداءً من شهر تقديم الطلب"],
    ["die offene Sprechstunde", "ساعات الاستشارة المفتوحة (دون موعد)"]
  ],
  vocab: [
    ["die Studienfinanzierung", "تمويل الدراسة الجامعية"],
    ["das Vermögen", "الممتلكات / الثروة"],
    ["das Darlehen, -", "القرض"],
    ["zinslos", "بدون فوائد (ربوية)"],
    ["die Rückzahlung, -en", "السداد / إعادة المبلغ"],
    ["die Obergrenze, -n", "الحدّ الأقصى"]
  ],
  tip: "قرض «BAföG» للطلاب في ألمانيا بدون فوائد (zinslos) ونصفه منحة لا تُردّ. قدّم الطلب عبر «BAföG Digital» مبكراً (ولو كان ناقصاً لبعض الأوراق) لحفظ حقك من أول شهر دراسة.",
  quiz: [
    { q: "Woraus besteht BAföG im Studium?", qa: "ممّا يتكوّن دعم BAföG في الدراسة الجامعية؟", o: ["Nur aus einem Kredit mit hohen Zinsen", "Zur Hälfte aus einem Zuschuss und zur Hälfte aus einem zinslosen Darlehen", "Nur aus Büchern"], a: 1, e: "نصفه منحة ونصفه قرض بلا فوائد." },
    { q: "Warum sollte man den Antrag so früh wie möglich stellen?", qa: "لماذا ينبغي تقديم الطلب بأسرع وقت ممكن؟", o: ["Weil das Büro schließt", "Weil BAföG erst ab dem Monat der Antragstellung gezahlt wird", "Weil es sonst teurer wird"], a: 1, e: "لأنه يُصرف ابتداءً من شهر تقديم الطلب فقط." },
    { q: "Wo kann Omar den Antrag online ausfüllen?", qa: "أين يستطيع عمر ملء الطلب عبر الإنترنت؟", o: ["Über die Bank", "Über BAföG Digital", "Über das Bürgerbüro"], a: 1, e: "عبر بوابة «BAföG Digital»." },
    { q: "Ergänzen Sie: „Zur Hälfte besteht BAföG aus einem zinslosen … .“", qa: "أكمل", t: 1, a: ["darlehen"], s: "Darlehen", e: "«Darlehen» = قرض." }
  ]
},
{
  id: "int71", col: "int", level: 2, topic: "ausbildung",
  title: "Werkstudentenjob neben dem Studium", title_ar: "عمل طالب (Werkstudent) إلى جانب الدراسة",
  setting_ar: "الطالب بلال يدرس الهندسة ويتحدث في مقابلة قصيرة مع مديرة قسم حول وظيفة طالب (Werkstudent) بجانب الدراسة.",
  speakers: { A: { name: "Frau Brandt", role: "مديرة القسم", g: "f" }, B: { name: "Bilal", role: "طالب جامعي", g: "m" } },
  lines: [
    ["A", "Hallo, Bilal! | Schön, dass es mit dem Gespräch geklappt hat. | Du studierst im dritten Semester Maschinenbau, richtig?", "مرحباً يا بلال! | جميل أن المقابلة تيسّرت. | أنت تدرس الهندسة الميكانيكية في الفصل الثالث، أليس كذلك؟"],
    ["B", "Hallo, Frau Brandt! | Ja, genau. | Ich suche eine Werkstudentenstelle, bei der ich praktische Erfahrung sammeln kann.", "مرحباً يا سيدة براندت! | نعم، بالضبط. | أبحث عن وظيفة طالب (Werkstudent) أستطيع فيها اكتساب خبرة عملية."],
    ["A", "Wie viele Stunden pro Woche kannst du während der Vorlesungszeit arbeiten?", "كم ساعة في الأسبوع تستطيع العمل أثناء فترة المحاضرات؟"],
    ["B", "Maximal zwanzig Stunden pro Woche, damit ich meinen Studierendenstatus behalte und genug Zeit für die Prüfungen habe.", "بحدّ أقصى عشرين ساعة في الأسبوع، حتى أحافظ على وضعي كطالب ويبقى عندي وقت كافٍ للامتحانات."],
    ["A", "Das passt perfekt zu uns! | Wir suchen jemanden für sechzehn Stunden pro Woche, mit flexiblen Tagen rund um deinen Stundenplan.", "هذا يناسبنا تماماً! | نحن نبحث عن شخص لستّ عشرة ساعة في الأسبوع، بأيام مرنة تتوافق مع جدول محاضراتك."],
    ["B", "Kann ich in den Semesterferien auch mehr Stunden arbeiten?", "هل أستطيع العمل ساعات أكثر في العطلة بين الفصول الدراسية؟"],
    ["A", "Ja, in der vorlesungsfreien Zeit ist das nach Absprache möglich. | Ist auch Homeoffice an einem Tag pro Woche für dich interessant?", "نعم، في فترة العطلة بين الفصول ذلك ممكن بالتنسيق. | وهل يهمّك أيضاً العمل من المنزل يوماً واحداً في الأسبوع؟"],
    ["B", "Sehr gern, das spart mir viel Fahrtzeit zur Uni. | Welche Aufgaben übernehme ich am Anfang?", "بكل سرور، فهذا يوفّر عليّ كثيراً من وقت المواصلات للجامعة. | ما المهام التي سأتولاها في البداية؟"],
    ["A", "Du unterstützt unser Team bei technischen Zeichnungen, Dokumentationen und kleinen Tests. | Eine erfahrene Kollegin arbeitet dich gründlich ein.", "تدعم فريقنا في الرسومات التقنية والتوثيق وبعض الاختبارات الصغيرة. | وستدرّبك زميلة ذات خبرة بشكل متقن."],
    ["B", "Das klingt wirklich toll! | Ab wann könnte ich anfangen?", "هذا يبدو رائعاً حقاً! | ابتداءً من متى يمكنني البدء؟"],
    ["A", "Wenn für dich alles passt, gern schon zum Ersten des nächsten Monats.", "إذا كان كل شيء مناسباً لك، فبكل سرور ابتداءً من الأول من الشهر القادم."]
  ],
  phrases: [
    ["praktische Erfahrung sammeln", "يكتسب خبرة عملية"],
    ["während der Vorlesungszeit", "أثناء فترة المحاضرات"],
    ["mit flexiblen Tagen", "بأيام مرنة"],
    ["nach Absprache", "بالتنسيق / بالاتفاق"],
    ["viel Fahrtzeit sparen", "يوفّر كثيراً من وقت المواصلات"],
    ["jemanden gründlich einarbeiten", "يدرّب شخصاً على العمل بإتقان"]
  ],
  vocab: [
    ["der Werkstudent, -en", "الطالب العامل في مجال دراسته"],
    ["die Vorlesungszeit", "فترة المحاضرات الدراسية"],
    ["die Semesterferien (Pl.)", "العطلة بين الفصول الدراسية"],
    ["der Stundenplan, -¨e", "جدول المحاضرات / الحصص"],
    ["die Fahrtzeit, -en", "وقت المواصلات / التنقّل"],
    ["einarbeiten", "يدرّب الموظف الجديد على مهام العمل"]
  ],
  tip: "وظيفة «Werkstudent» من أفضل طرق كسب المال وبناء الخبرة المهنية أثناء الدراسة في ألمانيا. الحدّ المعتاد أثناء فترة المحاضرات هو 20 ساعة أسبوعياً للحفاظ على امتياز الطالب في التأمين الاجتماعي.",
  quiz: [
    { q: "Wie viele Stunden sucht die Firma pro Woche?", qa: "كم ساعة في الأسبوع تبحث عنها الشركة؟", o: ["Vierzig Stunden", "Sechzehn Stunden", "Fünf Stunden"], a: 1, e: "«sechzehn Stunden pro Woche»." },
    { q: "Warum arbeitet Bilal während der Vorlesungszeit maximal zwanzig Stunden?", qa: "لماذا يعمل بلال بحدّ أقصى 20 ساعة أثناء المحاضرات؟", o: ["Weil er kein Auto hat", "Um den Studierendenstatus zu behalten und Zeit für Prüfungen zu haben", "Weil das Büro geschlossen ist"], a: 1, e: "للحفاظ على وضع الطالب والوقت للامتحانات." },
    { q: "Wer arbeitet Bilal am Anfang ein?", qa: "من سيدرّب بلال في البداية؟", o: ["Niemand", "Eine erfahrene Kollegin", "Ein Kunde"], a: 1, e: "زميلة ذات خبرة." },
    { q: "Ergänzen Sie: „Eine erfahrene Kollegin … dich gründlich ein.“", qa: "أكمل", t: 1, a: ["arbeitet"], s: "arbeitet", e: "«einarbeiten» = يدرّب على العمل." }
  ]
},
{
  id: "int72", col: "int", level: 2, topic: "schule",
  title: "Elternabend in der Grundschule", title_ar: "اجتماع الأهل المسائي في المدرسة الابتدائية",
  setting_ar: "السيد مازن يحضر اجتماع الأهل المسائي (Elternabend) في الصف الثاني الابتدائي لابنته، ويتبادل الحديث مع المعلمة حول الواجبات والرحلة واختيار ممثّل الأهل.",
  speakers: { A: { name: "Frau Krüger", role: "معلّمة الصف", g: "f" }, B: { name: "Mazen", role: "وليّ أمر", g: "m" } },
  lines: [
    ["A", "Schönen guten Abend, liebe Eltern! | Danke, dass Sie so zahlreich zum Elternabend gekommen sind.", "مساء الخير أيها الأهل الأعزاء! | شكراً لحضوركم بهذا العدد الكبير إلى اجتماع الأهل."],
    ["A", "Zuerst geht es um die Hausaufgaben: Die Kinder sollen täglich höchstens dreißig Minuten arbeiten. | Wenn Ihr Kind länger braucht, schreiben Sie mir bitte eine kurze Notiz ins Hausaufgabenheft.", "أولاً حول الواجبات المنزلية: ينبغي أن يعمل الأطفال يومياً ثلاثين دقيقة كحدّ أقصى. | وإذا احتاج طفلكم وقتاً أطول، فاكتبوا لي من فضلك ملاحظة قصيرة في دفتر الواجبات."],
    ["B", "Entschuldigung, Frau Krüger — darf ich kurz etwas fragen? | Soll ich meiner Tochter helfen, wenn sie einen Fehler macht, oder sollen Sie den Fehler sehen?", "عفواً يا سيدة كروغر — هل أستطيع أن أسأل شيئاً سريعاً؟ | هل أساعد ابنتي عندما تخطئ، أم ينبغي أن ترَي أنتِ الخطأ؟"],
    ["A", "Eine sehr wichtige Frage! | Bitte korrigieren Sie nicht alles perfekt, sonst merke ich im Unterricht nicht, wo das Kind noch Übung braucht.", "سؤال مهم جداً! | من فضلكم لا تصحّحوا كل شيء بشكل مثالي، وإلا فلن ألاحظ في الصف أين لا يزال الطفل يحتاج إلى تدريب."],
    ["B", "Verstanden, das ist gut zu wissen. | Und wie läuft die Kommunikation bei wichtigen Terminen?", "مفهوم، جيد أن أعرف ذلك. | وكيف يجري التواصل عند المواعيد المهمة؟"],
    ["A", "Alles Wichtige kommt über die Schul-App und zusätzlich als Elternbrief in der Postmappe. | Bitte schauen Sie jeden Tag kurz in die Mappe.", "كل شيء مهم يصل عبر تطبيق المدرسة، وإضافةً إلى ذلك كرسالة للأهل في ملف البريد المدرسي. | من فضلكم تفقدوا الملف يومياً باختصار."],
    ["B", "Wird heute auch die Elternvertretung gewählt?", "هل سيتم اليوم أيضاً انتخاب ممثّلي الأهل؟"],
    ["A", "Ja, genau! | Die Elternvertreter sind die Brücke zwischen Eltern und Schule und helfen zum Beispiel bei Schulfesten. | Möchte jemand kandidieren?", "نعم، بالضبط! | ممثّلو الأهل هم الجسر بين الأهل والمدرسة ويساعدون مثلاً في الحفلات المدرسية. | هل يرغب أحد في الترشّح؟"],
    ["B", "Ich helfe gern bei der Organisation von Ausflügen und Festen mit!", "أساعد بكل سرور في تنظيم الرحلات والحفلات!"],
    ["A", "Wunderbar, vielen Dank für Ihr Engagement!", "رائع، شكراً جزيلاً على مشاركتك الفاعلة!"]
  ],
  phrases: [
    ["zahlreich kommen", "يحضر بعدد كبير"],
    ["eine kurze Notiz schreiben", "يكتب ملاحظة قصيرة"],
    ["in die Postmappe schauen", "يتفقّد ملف الرسائل المدرسية"],
    ["die Brücke zwischen Eltern und Schule", "الجسر بين الأهل والمدرسة"],
    ["bei der Organisation mithelfen", "يشارك في التنظيم"],
    ["vielen Dank für Ihr Engagement", "شكراً على مشاركتك الفاعلة"]
  ],
  vocab: [
    ["der Elternabend, -e", "اجتماع الأهل المسائي في المدرسة"],
    ["das Hausaufgabenheft, -e", "دفتر الواجبات المدرسية"],
    ["der Elternbrief, -e", "رسالة المدرسة للأهل"],
    ["die Postmappe, -n", "ملف البريد المدرسي (في حقيبة الطفل)"],
    ["die Elternvertretung", "ممثّلية الأهل في الصف"],
    ["kandidieren", "يترشّح (لانتخاب)"]
  ],
  tip: "حضور «Elternabend» مهم جداً في ألمانيا للتعرّف على المعلمة وباقي الأهل ومتابعة وضع طفلك. وتفقُّد «Postmappe» كل يوم يمنع فوات أيّ رحلة أو موعد أو استمارة توقيع.",
  quiz: [
    { q: "Wie lange sollen die Kinder höchstens an den Hausaufgaben sitzen?", qa: "ما الحدّ الأقصى اليومي للواجبات المنزلية؟", o: ["Zwei Stunden", "Höchstens dreißig Minuten", "Fünf Minuten"], a: 1, e: "ثلاثون دقيقة كحدّ أقصى." },
    { q: "Warum sollen die Eltern nicht alle Fehler perfekt korrigieren?", qa: "لماذا لا ينبغي للأهل تصحيح كل الأخطاء بشكل كامل؟", o: ["Weil es verboten ist", "Damit die Lehrerin sieht, wo das Kind noch Übung braucht", "Weil es keine Hausaufgaben gibt"], a: 1, e: "لتعرف المعلمة أين يحتاج الطفل لتدريب إضافي." },
    { q: "Wo finden die Eltern wichtige Mitteilungen?", qa: "أين يجد الأهل الإشعارات المهمة؟", o: ["Nur in der Zeitung", "In der Schul-App und als Elternbrief in der Postmappe", "Nur am Telefon"], a: 1, e: "عبر تطبيق المدرسة وملف الرسائل." },
    { q: "Ergänzen Sie: „Bitte schauen Sie jeden Tag kurz in die … .“", qa: "أكمل", t: 1, a: ["postmappe"], s: "Postmappe", e: "«Postmappe» = ملف الرسائل المدرسية." }
  ]
},
{
  id: "int73", col: "int", level: 2, topic: "schule",
  title: "Kita-Gebühren und Essensgeld klären", title_ar: "الاستفسار عن رسوم الروضة ووجبات الطعام",
  setting_ar: "السيدة هبة تتصل بمكتب رعاية الشباب في البلدية (Jugendamt) لتستفسر عن رسوم الروضة (Kita-Beiträge) وكيفية تخفيضها أو الإعفاء منها حسب الدخل.",
  speakers: { A: { name: "Sachbearbeiterin", role: "موظفة البلدية (مكتب الشباب)", g: "f" }, B: { name: "Hiba", role: "أم", g: "f" } },
  lines: [
    ["A", "Jugendamt, Abteilung Kita-Beiträge, guten Tag!", "مكتب رعاية الشباب، قسم رسوم الروضة، نهاركِ سعيد!"],
    ["B", "Guten Tag! | Mein Sohn hat ab August einen Kita-Platz bekommen, und heute kam der Brief zur Berechnung der Elternbeiträge.", "نهاركِ سعيد! | حصل ابني على مقعد في الروضة ابتداءً من أغسطس، واليوم وصلت رسالة حساب مساهمات الأهل."],
    ["A", "Guten Tag! | Haben Sie eine Frage zum Fragebogen?", "نهاركِ سعيد! | هل لديكِ سؤال حول الاستمارة؟"],
    ["B", "Ja: Unser Einkommen ist dieses Jahr niedriger als letztes Jahr, weil ich in Elternzeit bin. | Welches Jahr zählt denn?", "نعم: دخلنا هذا العام أقل من العام الماضي لأنني في إجازة أمومة (Elternzeit). | فأيّ عام يُحتسب إذن؟"],
    ["A", "Wenn sich Ihr Einkommen deutlich verändert hat, können Sie das aktuelle voraussichtliche Einkommen angeben. | Legen Sie einfach aktuelle Nachweise bei.", "إذا تغيّر دخلكما بشكل واضح، يمكنكِ ذكر الدخل الحالي المتوقّع. | أرفقي فقط الإثباتات الحديثة."],
    ["B", "Und wie ist es mit dem Essensgeld für das Mittagessen in der Kita?", "وماذا عن رسوم وجبة الغداء في الروضة؟"],
    ["A", "Das Essensgeld wird extra an die Kita gezahlt. | Wenn Sie aber Wohngeld, Kinderzuschlag oder Leistungen vom Jobcenter bekommen, können Sie über Bildung und Teilhabe eine Befreiung beantragen.", "رسوم الطعام تُدفع بشكل منفصل للروضة. | لكن إذا كنتما تحصلان على Wohngeld أو Kinderzuschlag أو مساعدات من الجوب سنتر، يمكنكِ طلب إعفاء عبر برنامج «التعليم والمشاركة»."],
    ["B", "Und wenn später unser zweites Kind auch in die Kita geht — zahlen wir dann doppelt?", "وإذا ذهب طفلنا الثاني لاحقاً أيضاً إلى الروضة — هل ندفع الضعف؟"],
    ["A", "In vielen Städten gibt es eine Geschwisterermäßigung oder das zweite Kind ist sogar beitragsfrei. | Das hängt von der Satzung der Stadt ab, ich schaue gern kurz nach.", "في مدن كثيرة يوجد تخفيض للأشقاء أو يكون الطفل الثاني معفىً من الرسوم أصلاً. | هذا يعتمد على لائحة المدينة، سأتحقق لكِ سريعاً بكل سرور."],
    ["B", "Vielen Dank für die freundliche Hilfe!", "شكراً جزيلاً على المساعدة اللطيفة!"]
  ],
  phrases: [
    ["die Berechnung der Elternbeiträge", "حساب مساهمات الأهل (رسوم الروضة)"],
    ["in Elternzeit sein", "في إجازة أمومة/أبوة"],
    ["das voraussichtliche Einkommen angeben", "يذكر الدخل المتوقّع"],
    ["aktuelle Nachweise beilegen", "يرفق إثباتات حديثة"],
    ["eine Befreiung beantragen", "يقدّم طلب إعفاء"],
    ["beitragsfrei sein", "معفى من الرسوم"]
  ],
  vocab: [
    ["der Kita-Beitrag, -¨e", "رسوم الحضانة / الروضة"],
    ["die Elternzeit", "إجازة الأمومة / الأبوة"],
    ["das Essensgeld", "رسوم وجبات الطعام"],
    ["die Geschwisterermäßigung", "تخفيض الأشقاء"],
    ["beitragsfrei", "مجاني / معفى من الرسوم"],
    ["die Satzung, -en", "اللائحة التنظيمية (للبلدية)"]
  ],
  tip: "رسوم الروضة في ألمانيا تختلف من مدينة وولاية لأخرى (في بعض المدن مجانية بالكامل أو في السنوات الأخيرة قبل المدرسة). وإذا انخفض دخلك هذا العام، أبلغ البلدية فوراً بالإثباتات الحديثة ليُعاد حساب الرسوم.",
  quiz: [
    { q: "Warum ist das Einkommen der Familie dieses Jahr niedriger?", qa: "لماذا دخل العائلة أقل هذا العام؟", o: ["Wegen eines Urlaubs", "Weil die Mutter in Elternzeit ist", "Wegen eines Umzugs"], a: 1, e: "لأن الأم في إجازة أمومة." },
    { q: "Wer bezahlt das Essensgeld bei Wohngeld oder Kinderzuschlag oft?", qa: "كيف يمكن الإعفاء من رسوم الطعام عند وجود Wohngeld أو Kinderzuschlag؟", o: ["Niemand", "Man kann eine Befreiung über Bildung und Teilhabe beantragen", "Der Nachbar"], a: 1, e: "عبر برنامج «التعليم والمشاركة»." },
    { q: "Was gibt es in vielen Städten für das zweite Kind in der Kita?", qa: "ماذا يوجد في كثير من المدن للطفل الثاني في الروضة؟", o: ["Doppelte Kosten", "Geschwisterermäßigung oder sogar beitragsfrei", "Kein Essen"], a: 1, e: "تخفيض للأشقاء أو إعفاء من الرسوم." },
    { q: "Ergänzen Sie: „In vielen Städten ist das zweite Kind sogar … .“", qa: "أكمل", t: 1, a: ["beitragsfrei"], s: "beitragsfrei", e: "«beitragsfrei» = معفى من الرسوم." }
  ]
},
{
  id: "int74", col: "int", level: 3, topic: "arbeit",
  title: "Ein Zwischenzeugnis beim Arbeitgeber anfordern", title_ar: "طلب شهادة خبرة مرحلية (Zwischenzeugnis) من صاحب العمل",
  setting_ar: "السيد مروان يعمل في شركة منذ أربع سنوات وسيتغيّر مديره المباشر قريباً، فيطلب شهادة خبرة مرحلية (Zwischenzeugnis).",
  speakers: { A: { name: "Herr Weber", role: "المدير المباشر", g: "m" }, B: { name: "Marwan", role: "موظف", g: "m" } },
  lines: [
    ["B", "Guten Tag, Herr Weber! | Haben Sie zwei Minuten Zeit für ein kurzes Anliegen?", "نهارك سعيد يا سيد فيبر! | هل لديك دقيقتان لطلب قصير؟"],
    ["A", "Klar, Marwan, komm rein! | Worum geht es?", "طبعاً يا مروان، تفضّل بالدخول! | عمَّ يدور الأمر؟"],
    ["B", "Wir haben ja gehört, dass Sie nächsten Monat eine neue Abteilung übernehmen. | Da wir vier Jahre sehr gut zusammengearbeitet haben, möchte ich Sie gern um ein qualifiziertes Zwischenzeugnis bitten.", "سمعنا طبعاً أنك ستتولّى الشهر القادم قسماً جديداً. | وبما أننا عملنا معاً بشكل ممتاز لأربع سنوات، أودّ أن أطلب منك شهادة خبرة مرحلية مفصّلة (qualifiziertes Zwischenzeugnis)."],
    ["A", "Das ist eine absolut sinnvolle Bitte! | Bei einem Vorgesetztenwechsel hat man einen guten Grund für ein Zwischenzeugnis.", "هذا طلب منطقي تماماً! | عند تغيير المدير المباشر يكون لدى الشخص سبب وجيه لشهادة خبرة مرحلية."],
    ["B", "Vielen Dank! | Ist es hilfreich, wenn ich eine kurze Liste meiner wichtigsten Aufgaben und Projekte mitschicke?", "شكراً جزيلاً! | هل يكون مفيداً أن أرسل لك قائمة قصيرة بأهم مهامي ومشاريعي؟"],
    ["A", "Ja, sehr gern! | Dann vergesse ich nichts Wichtiges, besonders die neuen Aufgaben seit letztem Jahr.", "نعم، بكل سرور! | عندها لن أنسى شيئاً مهماً، وخصوصاً المهام الجديدة منذ العام الماضي."],
    ["B", "Wie lange dauert es ungefähr, bis die Personalabteilung das Zeugnis fertig hat?", "كم يستغرق الأمر تقريباً حتى تجهّز إدارة الموارد البشرية الشهادة؟"],
    ["A", "Normalerweise zwei bis drei Wochen. | Ich schreibe den Entwurf nächste Woche und leite ihn an die Personalabteilung weiter.", "عادةً أسبوعين إلى ثلاثة أسابيع. | سأكتب المسوّدة الأسبوع القادم وأحوّلها إلى قسم الموارد البشرية."],
    ["B", "Und falls mir im Text noch etwas fehlt — darf ich das kurz ansprechen?", "وإذا لاحظتُ أن شيئاً ما ينقص في النص — هل يُسمح لي بالإشارة إليه باختصار؟"],
    ["A", "Selbstverständlich, das Zeugnis soll deine Arbeit ja fair und vollständig widerspiegeln.", "بالطبع، فالشهادة ينبغي أن تعكس عملك بإنصاف وكمال."],
    ["B", "Vielen Dank, Herr Weber! | Ich schicke Ihnen die Aufgabenliste heute Nachmittag per E-Mail.", "شكراً جزيلاً يا سيد فيبر! | سأرسل لك قائمة المهام بعد ظهر اليوم عبر البريد الإلكتروني."]
  ],
  phrases: [
    ["ein kurzes Anliegen haben", "لديه طلب/أمر قصير"],
    ["um ein qualifiziertes Zwischenzeugnis bitten", "يطلب شهادة خبرة مرحلية مفصّلة"],
    ["bei einem Vorgesetztenwechsel", "عند تغيير المدير المباشر"],
    ["an die Personalabteilung weiterleiten", "يحوّل إلى قسم الموارد البشرية"],
    ["fair und vollständig widerspiegeln", "يعكس بإنصاف وكمال"],
    ["die Aufgabenliste schicken", "يرسل قائمة المهام"]
  ],
  vocab: [
    ["das Zwischenzeugnis, -se", "شهادة الخبرة المرحلية (أثناء العمل)"],
    ["das Anliegen, -", "الطلب / المسألة"],
    ["der Vorgesetztenwechsel", "تغيير المدير المباشر"],
    ["die Abteilung, -en", "القسم في الشركة"],
    ["die Personalabteilung, -en", "قسم الموارد البشرية (HR)"],
    ["widerspiegeln", "يعكس / يُظهر"]
  ],
  tip: "شهادة الخبرة في ألمانيا (Arbeitszeugnis / Zwischenzeugnis) مهمّة جداً عند التقديم لوظائف جديدة. الفرق: «einfaches Zeugnis» يذكر المدة والمهام فقط، أما «qualifiziertes Zeugnis» فيتضمّن أيضاً تقييم الأداء والسلوك — اطلب دائماً «qualifiziertes».",
  quiz: [
    { q: "Warum bittet Marwan um ein Zwischenzeugnis?", qa: "لماذا يطلب مروان شهادة خبرة مرحلية؟", o: ["Weil er kündigt", "Weil sein Vorgesetzter in eine neue Abteilung wechselt", "Weil er Urlaub möchte"], a: 1, e: "لأن مديره المباشر سينتقل إلى قسم جديد." },
    { q: "Was schickt Marwan seinem Chef als Hilfe?", qa: "ماذا يرسل مروان لمديره كمساعدة؟", o: ["Ein Foto", "Eine kurze Liste seiner wichtigsten Aufgaben und Projekte", "Seinen Mietvertrag"], a: 1, e: "قائمة بأهم مهامه ومشاريعه." },
    { q: "Wie lange dauert es normalerweise bis zum fertigen Zeugnis?", qa: "كم يستغرق الأمر عادةً حتى تجهز الشهادة؟", o: ["Zwei Jahre", "Zwei bis drei Wochen", "Eine Stunde"], a: 1, e: "أسبوعان إلى ثلاثة أسابيع." },
    { q: "Ergänzen Sie: „Ich möchte Sie um ein qualifiziertes … bitten.“", qa: "أكمل", t: 1, a: ["zwischenzeugnis"], s: "Zwischenzeugnis", e: "«Zwischenzeugnis» = شهادة خبرة مرحلية." }
  ]
},
{
  id: "int75", col: "int", level: 2, topic: "pruefung",
  title: "DTZ B1 Sprechen: Gemeinsam einen Ausflug planen", title_ar: "امتحان DTZ B1 الشفهي: التخطيط المشترك لرحلة",
  setting_ar: "في الجزء الثالث من امتحان DTZ B1 الشفهي (Gemeinsam etwas planen)، تتفق المتقدمتان سلمى وداليا على تنظيم رحلة يوم واحد لمجموعة دورة اللغة.",
  speakers: { A: { name: "Salma", role: "متقدّمة للامتحان", g: "f" }, B: { name: "Dalia", role: "شريكة في الامتحان", g: "f" } },
  lines: [
    ["A", "Hallo, Dalia! | Unser Deutschkurs ist bald zu Ende, und wir sollen zusammen einen Tagesausflug für die Gruppe planen. | Hast du schon eine Idee, wohin wir fahren könnten?", "مرحباً يا داليا! | دورتنا للألمانية ستنتهي قريباً، وعلينا أن نخطّط معاً لرحلة يوم واحد للمجموعة. | هل لديكِ فكرة إلى أين يمكن أن نذهب؟"],
    ["B", "Ja, was hältst du von einem Ausflug an den See oder in einen großen Park in der Nähe? | Dort können alle gut spazieren gehen und sich unterhalten.", "نعم، ما رأيكِ برحلة إلى البحيرة أو إلى حديقة كبيرة قريبة؟ | هناك يستطيع الجميع التنزّه جيداً وتبادل الأحاديث."],
    ["A", "Ein Ausflug an den See klingt super! | Wann sollen wir fahren? | Am Samstag oder am Sonntag?", "رحلة إلى البحيرة تبدو رائعة! | متى نذهب؟ | يوم السبت أم يوم الأحد؟"],
    ["B", "Mir passt der Sonntag besser, weil einige Teilnehmer samstags noch arbeiten müssen. | Wie sieht es bei dir aus?", "يوم الأحد يناسبني أكثر، لأن بعض المشاركين ما زالوا يضطرّون للعمل يوم السبت. | وكيف الوضع عندكِ؟"],
    ["A", "Sonntag ist eine sehr gute Idee! | Sollen wir uns um zehn Uhr am Hauptbahnhof treffen und zusammen den Zug nehmen?", "الأحد فكرة ممتازة! | هل نلتقي الساعة العاشرة في المحطة الرئيسية ونأخذ القطار معاً؟"],
    ["B", "Ja, einverstanden. | Mit dem Deutschlandticket oder einem Gruppenticket ist das auch günstig. | Und was machen wir mit dem Essen?", "نعم، موافقة. | ومع تذكرة ألمانيا أو تذكرة جماعية يكون ذلك رخيصاً أيضاً. | وماذا نفعل بالنسبة للطعام؟"],
    ["A", "Ich schlage vor, dass jeder etwas mitbringt, zum Beispiel Salat, Obst oder Gebäck — dann machen wir ein schönes Picknick.", "أقترح أن يحضر كل شخص شيئاً معه، مثلاً سلطة أو فواكه أو معجّنات — عندها نعمل نزهة طعام جميلة."],
    ["B", "Tolle Idee! | Und was machen wir, falls es am Sonntag regnet?", "فكرة رائعة! | وماذا نفعل في حال أمطرت يوم الأحد؟"],
    ["A", "Wenn es regnet, können wir stattdessen gemeinsam ins Museum gehen und danach zusammen Kaffee trinken.", "إذا أمطرت، يمكننا بدلاً من ذلك الذهاب معاً إلى المتحف ثم شرب القهوة معاً."],
    ["B", "Perfekt, dann haben wir auch einen Plan B! | Ich schreibe gleich eine Nachricht in unsere Kursgruppe, damit alle Bescheid wissen.", "ممتاز، إذن لدينا خطة بديلة أيضاً! | سأكتب حالاً رسالة في مجموعة الدورة حتى يعرف الجميع."],
    ["A", "Super, und ich schaue die Zugverbindungen nach. | Dann ist alles geklärt!", "رائع، وأنا أتفقّد مواعيد القطارات. | إذن كل شيء مرتّب!"]
  ],
  phrases: [
    ["Was hältst du von …?", "ما رأيك في …؟"],
    ["Mir passt … besser", "يناسبني … أكثر"],
    ["Ich schlage vor, dass …", "أقترح أن …"],
    ["falls es regnet", "في حال أمطرت"],
    ["stattdessen", "بدلاً من ذلك"],
    ["Dann ist alles geklärt!", "إذن كل شيء مرتّب وواضح!"]
  ],
  vocab: [
    ["der Tagesausflug, -¨e", "رحلة ليوم واحد"],
    ["der Teilnehmer, -", "المشارك (في الدورة)"],
    ["das Gruppenticket, -s", "التذكرة الجماعية"],
    ["das Picknick, -s", "النزهة (مع طعام في الهواء الطلق)"],
    ["die Zugverbindung, -en", "خط وموعد القطار"],
    ["klären", "يوضّح / يرتّب الأمر"]
  ],
  tip: "في الجزء الثالث من امتحان DTZ B1 أو telc B1، لا تتحدّث وحدك طويلاً؛ تبادل الاقتراحات مع شريكك بعبارات مثل «Was hältst du von…?»، «Ich schlage vor…»، «Einverstanden!»، وتأكّد من تغطية كل النقاط: متى، أين، المواصلات، الطعام، ومن يفعل ماذا.",
  quiz: [
    { q: "Warum passt der Sonntag besser als der Samstag?", qa: "لماذا يناسب يوم الأحد أكثر من السبت؟", o: ["Weil es billiger ist", "Weil einige Teilnehmer samstags noch arbeiten müssen", "Weil der See samstags zu ist"], a: 1, e: "لأن بعض المشاركين يعملون يوم السبت." },
    { q: "Was ist ihr Plan B bei Regen?", qa: "ما هي الخطة البديلة عند المطر؟", o: ["Zu Hause bleiben", "Ins Museum gehen und danach Kaffee trinken", "Nach Berlin fliegen"], a: 1, e: "الذهاب إلى المتحف ثم شرب القهوة." },
    { q: "Was übernimmt Salma am Ende?", qa: "ماذا تتولّى سلمى في النهاية؟", o: ["Sie backt zwanzig Kuchen", "Sie schaut die Zugverbindungen nach", "Sie kauft ein Auto"], a: 1, e: "تتفقّد مواعيد القطارات." },
    { q: "Ergänzen Sie: „Ich … vor, dass jeder etwas mitbringt.“", qa: "أكمل", t: 1, a: ["schlage"], s: "schlage", e: "«Ich schlage vor» = أقترح." }
  ]
}
]);
