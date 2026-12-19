/* Liste D – Die gefragtesten Alltagsgespräche
   automatisch erzeugt aus content/top_*.txt mit tools/build_content.py – bitte dort bearbeiten.
   Format: siehe data/README.md */
DA.addDialogues([
{
  id: "top01", col: "top", level: 1, topic: "essen",
  title: "Beim Bäcker", title_ar: "عند الخبّاز",
  setting_ar: "صباح السبت في مخبز صغير في فيزل. السيدة نور تريد شراء خبز وكعك للفطور مع العائلة.",
  speakers: { A: { name: "Frau Brandt", role: "بائعة في المخبز", g: "f" }, B: { name: "Frau Nour", role: "زبونة", g: "f" } },
  lines: [
    ["A", "Guten Morgen! | Was darf es sein?", "صباح الخير! | ماذا تحبين؟"],
    ["B", "Guten Morgen. | Ich hätte gern sechs Brötchen, bitte.", "صباح الخير. | أريد ستة أرغفة صغيرة (بروتشن) من فضلك."],
    ["A", "Normale Brötchen oder Körnerbrötchen?", "بروتشن عادية أم بالحبوب؟"],
    ["B", "Vier normale und zwei Körnerbrötchen, bitte. | Und haben Sie noch Vollkornbrot?", "أربعة عادية واثنتان بالحبوب من فضلك. | وهل بقي عندكم خبز أسمر (كامل الحبة)؟"],
    ["A", "Ja, das Dinkelvollkornbrot ist noch warm. | Soll ich es Ihnen schneiden?", "نعم، خبز الحنطة الكاملة ما زال ساخناً. | هل أقطّعه لك شرائح؟"],
    ["B", "Ja, gern, aber nicht zu dünn. | Was ist das hier mit den Äpfeln?", "نعم بكل سرور، لكن ليس رقيقاً جداً. | ما هذا هنا بالتفاح؟"],
    ["A", "Das ist Apfelkuchen, heute frisch gebacken. | Ein Stück kostet zwei Euro achtzig.", "هذه كعكة التفاح، مخبوزة طازجة اليوم. | القطعة يوروين وثمانين سنتاً."],
    ["B", "Dann nehme ich drei Stück. | Ist da Alkohol oder Gelatine drin?", "إذن آخذ ثلاث قطع. | هل فيها كحول أو جيلاتين؟"],
    ["A", "Nein, im Apfelkuchen ist beides nicht drin. | Sonst noch etwas?", "لا، كعكة التفاح ليس فيها أيّ منهما. | هل تريدين شيئاً آخر؟"],
    ["B", "Nein, danke, das ist alles. | Kann ich mit Karte zahlen?", "لا، شكراً، هذا كل شيء. | هل أستطيع الدفع بالبطاقة؟"],
    ["A", "Ja, ab fünf Euro geht das. | Das macht zusammen vierzehn Euro zwanzig.", "نعم، ابتداءً من خمسة يورو ممكن. | المجموع أربعة عشر يورو وعشرون سنتاً."],
    ["B", "Hier, bitte. | Schönes Wochenende!", "تفضّلي. | عطلة نهاية أسبوع سعيدة!"],
    ["A", "Danke, Ihnen auch!", "شكراً، ولكِ أيضاً!"]
  ],
  phrases: [
    ["Was darf es sein?", "ماذا تحب/تحبين؟ (سؤال البائع)"],
    ["Ich hätte gern …", "أريد … (بأدب)"],
    ["Soll ich es Ihnen schneiden?", "هل أقطّعه لك؟"],
    ["Ist da … drin?", "هل فيه …؟"],
    ["Sonst noch etwas?", "شيء آخر؟"],
    ["Das ist alles", "هذا كل شيء"],
    ["Kann ich mit Karte zahlen?", "هل أستطيع الدفع بالبطاقة؟"],
    ["Das macht zusammen …", "المجموع …"]
  ],
  vocab: [
    ["das Brötchen, -", "الخبز الصغير (الصمّون)"],
    ["das Körnerbrötchen, -", "بروتشن بالحبوب"],
    ["das Vollkornbrot", "الخبز الأسمر الكامل"],
    ["schneiden", "يقطّع"],
    ["frisch gebacken", "مخبوز طازجاً"],
    ["das Stück, -e", "القطعة"],
    ["die Gelatine", "الجيلاتين"]
  ],
  tip: "في المخابز الألمانية تقول عادةً «Ich hätte gern …» أو «Ich nehme …». كثير من المخابز الصغيرة تقبل البطاقة فقط فوق مبلغ معيّن، فاسأل قبل الطلب. إذا كنت لا تأكل الجيلاتين أو الكحول اسأل: «Ist da Gelatine drin?».",
  quiz: [
    { q: "Wie viele Brötchen kauft Frau Nour?", qa: "كم بروتشن تشتري؟", o: ["Vier", "Sechs", "Zwei"], a: 1, e: "أربعة عادية واثنتان بالحبوب = ستة." },
    { q: "Was macht die Verkäuferin mit dem Brot?", qa: "ماذا تفعل البائعة بالخبز؟", o: ["Sie packt es ein", "Sie schneidet es", "Sie wärmt es auf"], a: 1, e: "«Soll ich es Ihnen schneiden?»." },
    { q: "Ab wie viel Euro kann man mit Karte zahlen?", qa: "من أيّ مبلغ يمكن الدفع بالبطاقة؟", o: ["Ab zehn Euro", "Ab fünf Euro", "Immer"], a: 1, e: "«ab fünf Euro geht das»." },
    { q: "Wie viel kostet alles zusammen?", qa: "كم المجموع؟", o: ["12,80 €", "14,20 €", "2,80 €"], a: 1, e: "«vierzehn Euro zwanzig»." },
    { q: "Ergänzen Sie: „Ich hätte … sechs Brötchen.“", qa: "أكمل الجملة", t: 1, a: ["gern", "gerne"], s: "Ich hätte gern sechs Brötchen.", e: "«Ich hätte gern» = أريد (بأدب)." }
  ]
},
{
  id: "top02", col: "top", level: 1, topic: "essen",
  title: "Im Café bestellen", title_ar: "الطلب في المقهى",
  setting_ar: "السيد كريم وصديقته لينا يجلسان في مقهى في وسط المدينة. النادل يأتي إلى الطاولة.",
  speakers: { A: { name: "Herr Jansen", role: "نادل", g: "m" }, B: { name: "Herr Karim", role: "زبون", g: "m" }, C: { name: "Lina", role: "صديقة كريم", g: "f" } },
  lines: [
    ["A", "Hallo, was darf ich Ihnen bringen?", "أهلاً، ماذا أحضر لكم؟"],
    ["B", "Ich hätte gern einen Cappuccino mit Hafermilch.", "أريد كابتشينو بحليب الشوفان."],
    ["A", "Gern. | Und für Sie?", "بكل سرور. | ولكِ؟"],
    ["C", "Für mich einen schwarzen Tee, bitte. | Haben Sie auch etwas Kleines zu essen?", "لي شاي أسود من فضلك. | هل عندكم شيء صغير للأكل؟"],
    ["A", "Wir haben Kuchen, Croissants und belegte Brötchen. | Der Käsekuchen ist sehr beliebt.", "عندنا كعك وكرواسون وسندويشات. | كعكة الجبن مطلوبة كثيراً."],
    ["C", "Dann nehme ich ein Stück Käsekuchen.", "إذن آخذ قطعة كعكة جبن."],
    ["B", "Für mich nichts, danke. | Ach doch, noch ein Glas Leitungswasser, bitte.", "لا شيء لي، شكراً. | آه بلى، كأس ماء من الحنفية من فضلك."],
    ["A", "Kommt sofort.", "حالاً."],
    ["C", "Das ist gemütlich hier. | Kommst du oft hierher?", "المكان مريح هنا. | هل تأتي إلى هنا كثيراً؟"],
    ["B", "Ja, fast jeden Samstag. | Der Kaffee ist gut und nicht so teuer.", "نعم، تقريباً كل سبت. | القهوة جيدة وليست غالية جداً."],
    ["A", "So, einmal Cappuccino mit Hafermilch, einmal Tee und der Käsekuchen. | Guten Appetit!", "تفضلوا، كابتشينو بحليب الشوفان، وشاي، وكعكة الجبن. | بالهناء والشفاء!"],
    ["C", "Danke!", "شكراً!"],
    ["B", "Entschuldigung, wir möchten bitte zahlen.", "عفواً، نريد أن ندفع من فضلك."],
    ["A", "Zusammen oder getrennt?", "معاً أم كلٌّ على حدة؟"],
    ["B", "Zusammen, ich lade dich ein. | Das macht elf vierzig, oder? | Machen Sie zwölf.", "معاً، أنا أعزمك. | المجموع أحد عشر وأربعون، صحيح؟ | اجعلها اثني عشر."],
    ["A", "Vielen Dank, schönen Tag noch!", "شكراً جزيلاً، نهاراً سعيداً!"]
  ],
  phrases: [
    ["Was darf ich Ihnen bringen?", "ماذا أحضر لكم؟"],
    ["Für mich …, bitte", "لي … من فضلك"],
    ["Kommt sofort", "حالاً"],
    ["Guten Appetit!", "بالهناء والشفاء!"],
    ["Wir möchten bitte zahlen", "نريد أن ندفع"],
    ["Zusammen oder getrennt?", "معاً أم كلٌّ وحده؟"],
    ["Ich lade dich ein", "أنا أعزمك (أدفع عنك)"],
    ["Machen Sie …", "اجعلها … (مع البقشيش)"]
  ],
  vocab: [
    ["die Hafermilch", "حليب الشوفان"],
    ["das Leitungswasser", "ماء الحنفية"],
    ["belegte Brötchen", "سندويشات"],
    ["der Käsekuchen, -", "كعكة الجبن"],
    ["gemütlich", "مريح / دافئ الجو"],
    ["beliebt", "محبوب / مطلوب"]
  ],
  tip: "البقشيش (Trinkgeld) في ألمانيا يُقال شفهياً عند الدفع: تذكر المبلغ الذي تريد دفعه، مثلاً «Machen Sie zwölf». عادةً 5 إلى 10 بالمئة. ولا تترك المال على الطاولة إلا إذا كنت تدفع نقداً ولا تحتاج الباقي.",
  quiz: [
    { q: "Was trinkt Herr Karim?", qa: "ماذا يشرب كريم؟", o: ["Schwarzen Tee", "Cappuccino mit Hafermilch", "Orangensaft"], a: 1, e: "هذا ما طلبه." },
    { q: "Was isst Lina?", qa: "ماذا تأكل لينا؟", o: ["Ein Croissant", "Käsekuchen", "Ein belegtes Brötchen"], a: 1, e: "«ein Stück Käsekuchen»." },
    { q: "Wie bezahlen sie?", qa: "كيف يدفعان؟", o: ["Getrennt", "Zusammen", "Gar nicht"], a: 1, e: "«Zusammen, ich lade dich ein»." },
    { q: "Wie viel Trinkgeld gibt Karim ungefähr?", qa: "كم البقشيش تقريباً؟", o: ["Fünf Euro", "Sechzig Cent", "Kein Trinkgeld"], a: 1, e: "من 11,40 إلى 12 = ستون سنتاً." },
    { q: "Wie fragt der Kellner? „Zusammen oder …?“", qa: "أكمل سؤال النادل", t: 1, a: ["getrennt"], s: "getrennt", e: "«Zusammen oder getrennt?»." }
  ]
},
{
  id: "top03", col: "top", level: 1, topic: "essen",
  title: "Im Restaurant: Tisch und Bestellung", title_ar: "في المطعم: الطاولة والطلب",
  setting_ar: "مساء الجمعة. السيد سامر وزوجته ريم يدخلان مطعماً ألمانياً دون حجز.",
  speakers: { A: { name: "Frau Kowalski", role: "نادلة", g: "f" }, B: { name: "Herr Samer", role: "زبون", g: "m" }, C: { name: "Frau Reem", role: "زوجة سامر", g: "f" } },
  lines: [
    ["A", "Guten Abend! | Haben Sie reserviert?", "مساء الخير! | هل حجزتم؟"],
    ["B", "Nein, leider nicht. | Haben Sie noch einen Tisch für zwei Personen frei?", "لا، للأسف. | هل لديكم طاولة شاغرة لشخصين؟"],
    ["A", "Drinnen ist alles voll, aber draußen auf der Terrasse ist noch ein Tisch frei.", "في الداخل كل شيء ممتلئ، لكن في الخارج على الشرفة ما زالت طاولة شاغرة."],
    ["B", "Draußen ist gut. | Bringen Sie uns bitte die Speisekarte?", "الخارج جيد. | هل تحضرين لنا قائمة الطعام من فضلك؟"],
    ["A", "Hier, bitte. | Möchten Sie schon etwas trinken?", "تفضلوا. | هل تريدون أن تشربوا شيئاً الآن؟"],
    ["C", "Eine große Flasche Mineralwasser für uns beide, bitte.", "زجاجة كبيرة من المياه المعدنية لنا الاثنين من فضلك."],
    ["A", "Mit oder ohne Kohlensäure?", "غازية أم غير غازية؟"],
    ["C", "Ohne, bitte. | Was können Sie uns empfehlen?", "غير غازية من فضلك. | بماذا تنصحيننا؟"],
    ["A", "Heute ist das Tagesgericht Hähnchenbrust mit Gemüse und Kartoffeln. | Das ist sehr lecker.", "طبق اليوم صدر دجاج مع خضار وبطاطا. | إنه لذيذ جداً."],
    ["B", "Ist das Fleisch halal, oder ist Schweinefleisch in der Soße?", "هل اللحم حلال، أم يوجد لحم خنزير في الصلصة؟"],
    ["A", "Halal ist es leider nicht. | Aber in der Soße ist kein Schweinefleisch und kein Wein. | Wir haben auch vegetarische Gerichte, zum Beispiel die Gemüselasagne.", "للأسف ليس حلالاً. | لكن لا يوجد في الصلصة لحم خنزير ولا نبيذ. | ولدينا أيضاً أطباق نباتية، مثلاً لازانيا الخضار."],
    ["C", "Dann nehme ich die Gemüselasagne.", "إذن آخذ لازانيا الخضار."],
    ["B", "Und ich nehme den Lachs mit Reis, bitte. | Kann ich statt Reis einen Salat haben?", "وأنا آخذ السلمون مع الأرز من فضلك. | هل يمكن أن آخذ سلطة بدل الأرز؟"],
    ["A", "Natürlich, kein Problem.", "طبعاً، لا مشكلة."]
  ],
  phrases: [
    ["Haben Sie reserviert?", "هل حجزتم؟"],
    ["Haben Sie noch einen Tisch für zwei frei?", "هل لديكم طاولة لشخصين؟"],
    ["Was können Sie empfehlen?", "بماذا تنصح؟"],
    ["Mit oder ohne Kohlensäure?", "غازية أم لا؟"],
    ["Ist Schweinefleisch drin?", "هل فيه لحم خنزير؟"],
    ["statt …", "بدلاً من …"],
    ["Ich nehme …", "آخذ …"]
  ],
  vocab: [
    ["die Speisekarte, -n", "قائمة الطعام"],
    ["das Tagesgericht, -e", "طبق اليوم"],
    ["die Terrasse, -n", "الشرفة / الجلسة الخارجية"],
    ["die Kohlensäure", "الغاز (في الماء)"],
    ["vegetarisch", "نباتي"],
    ["der Lachs", "السلمون"],
    ["die Soße, -n", "الصلصة"]
  ],
  tip: "«Menü» في ألمانيا يعني وجبة كاملة بسعر ثابت، أما قائمة الطعام فهي «die Speisekarte» أو «die Karte». الماء لا يُقدَّم مجاناً عادةً؛ إن أردت ماء الحنفية اسأل بلطف: «Gibt es auch Leitungswasser?».",
  quiz: [
    { q: "Wo sitzen Herr Samer und Frau Reem?", qa: "أين يجلسان؟", o: ["Drinnen am Fenster", "Draußen auf der Terrasse", "An der Bar"], a: 1, e: "الداخل ممتلئ." },
    { q: "Welches Wasser trinken sie?", qa: "أيّ ماء يشربان؟", o: ["Mit Kohlensäure", "Ohne Kohlensäure", "Leitungswasser"], a: 1, e: "«Ohne, bitte»." },
    { q: "Was isst Frau Reem?", qa: "ماذا تأكل ريم؟", o: ["Hähnchenbrust", "Gemüselasagne", "Lachs"], a: 1, e: "طبق نباتي." },
    { q: "Was möchte Herr Samer statt Reis?", qa: "ماذا يريد بدل الأرز؟", o: ["Pommes", "Einen Salat", "Kartoffeln"], a: 1, e: "«statt Reis einen Salat»." },
    { q: "Wie heißt das Gericht des Tages auf Deutsch? (ein Wort)", qa: "ما اسم «طبق اليوم» بالألمانية؟", t: 1, a: ["tagesgericht", "das tagesgericht"], s: "das Tagesgericht", e: "Tag + Gericht." }
  ]
},
{
  id: "top04", col: "top", level: 2, topic: "essen",
  title: "Reklamation im Restaurant", title_ar: "شكوى في المطعم",
  setting_ar: "السيد طارق وزميله في مطعم. الطبق جاء خاطئاً وبارداً. يشتكي بأدب ثم يدفعان كلٌّ حسابه.",
  speakers: { A: { name: "Herr Tarek", role: "زبون", g: "m" }, B: { name: "Herr Neumann", role: "نادل", g: "m" }, C: { name: "Jonas", role: "زميل طارق", g: "m" } },
  lines: [
    ["A", "Entschuldigung, darf ich Sie kurz stören?", "عفواً، هل أستطيع أن أزعجك لحظة؟"],
    ["B", "Ja, natürlich. | Ist alles in Ordnung?", "نعم طبعاً. | هل كل شيء على ما يرام؟"],
    ["A", "Leider nicht ganz. | Ich habe die Gemüsepfanne ohne Käse bestellt, aber hier ist Käse drauf. | Und das Essen ist leider auch nur lauwarm.", "للأسف ليس تماماً. | طلبت مقلاة الخضار بدون جبن، لكن عليها جبن. | والأكل للأسف فاتر فقط."],
    ["B", "Oh, das tut mir leid. | Da ist in der Küche etwas schiefgelaufen. | Ich lasse Ihnen sofort ein neues Gericht machen.", "أوه، آسف. | حدث خطأ ما في المطبخ. | سأطلب لك طبقاً جديداً فوراً."],
    ["A", "Danke, das ist nett. | Wie lange dauert das ungefähr?", "شكراً، هذا لطيف. | كم يستغرق تقريباً؟"],
    ["B", "Etwa zehn Minuten. | Darf ich Ihnen in der Zwischenzeit ein Getränk aufs Haus bringen?", "حوالي عشر دقائق. | هل أحضر لك في هذه الأثناء مشروباً على حساب المطعم؟"],
    ["A", "Eine Apfelschorle wäre schön, danke.", "عصير تفاح بالصودا سيكون جميلاً، شكراً."],
    ["C", "Siehst du, wenn man freundlich fragt, klappt das.", "أرأيت، عندما يسأل المرء بلطف تنجح الأمور."],
    ["A", "Ja, ich hatte zuerst Angst, unhöflich zu wirken.", "نعم، خفت في البداية أن أبدو قليل الأدب."],
    ["B", "So, die Gemüsepfanne, diesmal ohne Käse und schön heiß. | Nochmals Entschuldigung.", "تفضل، مقلاة الخضار، هذه المرة بدون جبن وساخنة. | أعتذر مرة أخرى."],
    ["A", "Kein Problem, jetzt passt alles.", "لا مشكلة، الآن كل شيء مناسب."],
    ["C", "Wir möchten bitte zahlen, getrennt.", "نريد أن ندفع من فضلك، كلٌّ وحده."],
    ["B", "Gern. | Was hatten Sie?", "بكل سرور. | ماذا كان طلبك؟"],
    ["C", "Das Schnitzel und eine Cola.", "الشنيتزل وكولا."],
    ["B", "Das macht siebzehn Euro neunzig.", "المجموع سبعة عشر يورو وتسعون سنتاً."],
    ["C", "Neunzehn, bitte.", "تسعة عشر من فضلك."],
    ["B", "Danke. | Und bei Ihnen die Gemüsepfanne, vierzehn fünfzig. | Die Schorle geht natürlich aufs Haus.", "شكراً. | وعندك مقلاة الخضار، أربعة عشر وخمسون. | والعصير طبعاً على حساب المطعم."],
    ["A", "Sechzehn, stimmt so.", "ستة عشر، احتفظ بالباقي."]
  ],
  phrases: [
    ["Darf ich Sie kurz stören?", "هل أستطيع أن أزعجك لحظة؟"],
    ["Leider nicht ganz", "للأسف ليس تماماً"],
    ["Ich habe … ohne … bestellt", "طلبت … بدون …"],
    ["Da ist etwas schiefgelaufen", "حدث خطأ ما"],
    ["aufs Haus", "على حساب المحل"],
    ["in der Zwischenzeit", "في هذه الأثناء"],
    ["Stimmt so", "احتفظ بالباقي"],
    ["jetzt passt alles", "الآن كل شيء مناسب"]
  ],
  vocab: [
    ["die Reklamation, -en", "الشكوى / الاعتراض على منتج"],
    ["lauwarm", "فاتر"],
    ["die Apfelschorle", "عصير تفاح ممزوج بماء غازي"],
    ["unhöflich", "غير مؤدب"],
    ["wirken", "يبدو / يعطي انطباعاً"],
    ["das Schnitzel, -", "الشنيتزل (شريحة لحم مقلية)"]
  ],
  tip: "الشكوى في ألمانيا مقبولة تماماً إذا كانت هادئة وواضحة: قل ما طلبت وما جاء. لا داعي للاعتذار كثيراً. «Stimmt so» تعني أن الباقي بقشيش للنادل.",
  quiz: [
    { q: "Was war falsch am Essen?", qa: "ما الخطأ في الطعام؟", o: ["Es war zu scharf", "Es hatte Käse und war lauwarm", "Es war zu klein"], a: 1, e: "هذا ما قاله طارق." },
    { q: "Was bekommt Tarek aufs Haus?", qa: "ماذا يحصل مجاناً؟", o: ["Einen Nachtisch", "Eine Apfelschorle", "Einen Kaffee"], a: 1, e: "«Getränk aufs Haus»." },
    { q: "Wie bezahlen die beiden?", qa: "كيف يدفعان؟", o: ["Zusammen", "Getrennt", "Jonas zahlt alles"], a: 1, e: "«getrennt»." },
    { q: "Was bedeutet „Stimmt so“?", qa: "ماذا تعني «Stimmt so»؟", o: ["Das ist falsch", "Der Rest ist Trinkgeld", "Ich möchte eine Quittung"], a: 1, e: "احتفظ بالباقي." },
    { q: "Ergänzen Sie: „Das Getränk geht aufs …“", qa: "أكمل", t: 1, a: ["haus"], s: "Haus", e: "«aufs Haus» = مجاناً على حساب المحل." }
  ]
},
{
  id: "top05", col: "top", level: 1, topic: "essen",
  title: "Am Imbiss: Döner zum Mitnehmen", title_ar: "عند المطعم السريع: دونر سفري",
  setting_ar: "استراحة الغداء. السيد علي يقف في طابور عند كشك دونر قرب محطة القطار.",
  speakers: { A: { name: "Mehmet", role: "بائع في كشك الدونر", g: "m" }, B: { name: "Herr Ali", role: "زبون", g: "m" } },
  lines: [
    ["A", "Der Nächste, bitte! | Was bekommst du?", "التالي من فضلك! | ماذا تريد؟"],
    ["B", "Einen Döner, bitte.", "دونر واحد من فضلك."],
    ["A", "Hähnchen oder Kalb?", "دجاج أم عجل؟"],
    ["B", "Hähnchen. | Ist das Fleisch halal?", "دجاج. | هل اللحم حلال؟"],
    ["A", "Ja, alles bei uns ist halal. | Mit allem?", "نعم، كل شيء عندنا حلال. | مع كل شيء؟"],
    ["B", "Ohne Zwiebeln, bitte, aber mit viel Salat.", "بدون بصل من فضلك، لكن مع سلطة كثيرة."],
    ["A", "Welche Soße? | Knoblauch, Kräuter oder scharf?", "أيّ صلصة؟ | ثوم، أعشاب أم حارة؟"],
    ["B", "Knoblauch und ein bisschen scharf.", "ثوم وقليل من الحار."],
    ["A", "Zum Hieressen oder zum Mitnehmen?", "تأكل هنا أم سفري؟"],
    ["B", "Zum Mitnehmen. | Und noch eine Dose Ayran, bitte.", "سفري. | وعلبة عيران أيضاً من فضلك."],
    ["A", "Ayran haben wir nur in der Flasche.", "العيران عندنا في زجاجة فقط."],
    ["B", "Kein Problem, dann die Flasche. | Was macht das?", "لا مشكلة، إذن الزجاجة. | كم الحساب؟"],
    ["A", "Acht fünfzig. | Brauchst du eine Tüte?", "ثمانية وخمسون. | هل تحتاج كيساً؟"],
    ["B", "Nein, danke, geht so. | Tschüss!", "لا شكراً، هكذا يمشي الحال. | مع السلامة!"],
    ["A", "Tschüss, guten Appetit!", "مع السلامة، صحتين!"]
  ],
  phrases: [
    ["Der Nächste, bitte!", "التالي من فضلك!"],
    ["Mit allem?", "مع كل الإضافات؟"],
    ["ohne Zwiebeln", "بدون بصل"],
    ["Zum Hieressen oder zum Mitnehmen?", "هنا أم سفري؟"],
    ["Was macht das?", "كم الحساب؟"],
    ["Brauchst du eine Tüte?", "هل تحتاج كيساً؟"]
  ],
  vocab: [
    ["der Imbiss, -e", "المطعم السريع / الكشك"],
    ["das Kalb", "العجل"],
    ["die Zwiebel, -n", "البصل"],
    ["der Knoblauch", "الثوم"],
    ["scharf", "حار"],
    ["die Dose, -n", "العلبة"],
    ["die Tüte, -n", "الكيس"]
  ],
  tip: "في الأكشاك والمطاعم السريعة يتكلّم الناس غالباً بـ «du»، وهذا طبيعي. «Mit allem?» تعني: مع كل الخضار والصلصات. إذا لم تفهم شيئاً قل ببساطة: «Wie bitte?».",
  quiz: [
    { q: "Welches Fleisch nimmt Herr Ali?", qa: "أيّ لحم يأخذ؟", o: ["Kalb", "Hähnchen", "Lamm"], a: 1, e: "«Hähnchen»." },
    { q: "Was möchte er nicht?", qa: "ماذا لا يريد؟", o: ["Salat", "Zwiebeln", "Soße"], a: 1, e: "«Ohne Zwiebeln»." },
    { q: "Was trinkt er?", qa: "ماذا يشرب؟", o: ["Cola", "Ayran aus der Flasche", "Wasser"], a: 1, e: "العيران في زجاجة فقط." },
    { q: "Isst er am Imbiss?", qa: "هل يأكل في الكشك؟", o: ["Ja", "Nein, er nimmt das Essen mit", "Das sagt er nicht"], a: 1, e: "«Zum Mitnehmen»." },
    { q: "Ergänzen Sie: „Zum Hieressen oder zum …?“", qa: "أكمل", t: 1, a: ["mitnehmen"], s: "Mitnehmen", e: "«zum Mitnehmen» = سفري." }
  ]
},
{
  id: "top06", col: "top", level: 2, topic: "essen",
  title: "Einen Tisch telefonisch reservieren", title_ar: "حجز طاولة بالهاتف",
  setting_ar: "السيدة هبة تريد الاحتفال بعيد ميلاد زوجها مع ستة أشخاص. تتصل بمطعم إيطالي في فيزل.",
  speakers: { A: { name: "Bellini", role: "مطعم – الموظف", g: "m" }, B: { name: "Frau Hiba", role: "زبونة", g: "f" } },
  lines: [
    ["A", "Ristorante Bellini, guten Tag!", "مطعم بيليني، نهارك سعيد!"],
    ["B", "Guten Tag, hier ist Hiba Saleh. | Ich möchte gern einen Tisch reservieren.", "نهارك سعيد، معك هبة صالح. | أريد أن أحجز طاولة."],
    ["A", "Gern. | Für wann und für wie viele Personen?", "بكل سرور. | لأيّ موعد وكم شخصاً؟"],
    ["B", "Für Samstag, den vierzehnten, um neunzehn Uhr. | Wir sind sechs Erwachsene und zwei Kinder.", "ليوم السبت الرابع عشر الساعة السابعة مساءً. | نحن ستة بالغين وطفلان."],
    ["A", "Einen Moment, ich schaue nach. | Um neunzehn Uhr ist leider schon alles voll. | Ginge auch achtzehn Uhr dreißig?", "لحظة، سأتحقق. | للأسف الساعة السابعة كل شيء محجوز. | هل تناسبك السادسة والنصف؟"],
    ["B", "Ja, das geht auch. | Haben Sie Kinderstühle?", "نعم، هذا ممكن أيضاً. | هل لديكم كراسٍ للأطفال؟"],
    ["A", "Ja, ich lege Ihnen einen Kinderstuhl dazu. | Brauchen Sie zwei?", "نعم، سأضع لكم كرسي أطفال. | هل تحتاجين اثنين؟"],
    ["B", "Einer reicht, das andere Kind ist schon sieben. | Es ist ein Geburtstag. | Dürfen wir einen eigenen Kuchen mitbringen?", "واحد يكفي، الطفل الآخر عمره سبع سنوات. | إنها حفلة عيد ميلاد. | هل يُسمح لنا بإحضار كعكتنا؟"],
    ["A", "Das ist möglich, wir berechnen dann aber zwei Euro pro Person für das Gedeck.", "ممكن، لكننا نحسب يوروين للشخص مقابل الأطباق والخدمة."],
    ["B", "Okay, das ist in Ordnung. | Muss ich etwas anzahlen?", "حسناً، لا بأس. | هل يجب أن أدفع عربوناً؟"],
    ["A", "Nein, aber bitte sagen Sie spätestens am Freitag Bescheid, wenn Sie absagen. | Auf welchen Namen darf ich reservieren?", "لا، لكن من فضلك أخبرينا يوم الجمعة على الأكثر إن ألغيتِ. | على أيّ اسم أحجز؟"],
    ["B", "Saleh, S-A-L-E-H. | Meine Handynummer ist null eins fünf zwei, drei vier fünf, sechs sieben acht.", "صالح، S-A-L-E-H. | رقم هاتفي 0152 345 678."],
    ["A", "Ich wiederhole: | Samstag, achtzehn Uhr dreißig, acht Personen mit Kinderstuhl, auf den Namen Saleh.", "أكرّر: | السبت، السادسة والنصف، ثمانية أشخاص مع كرسي أطفال، باسم صالح."],
    ["B", "Genau. | Vielen Dank, bis Samstag!", "تماماً. | شكراً جزيلاً، إلى السبت!"]
  ],
  phrases: [
    ["Ich möchte einen Tisch reservieren", "أريد حجز طاولة"],
    ["Für wann und für wie viele Personen?", "لأي موعد وكم شخصاً؟"],
    ["Ginge auch …?", "هل يناسب أيضاً …؟"],
    ["Einer reicht", "واحد يكفي"],
    ["Bescheid sagen", "يُخبر"],
    ["Auf welchen Namen?", "على أيّ اسم؟"],
    ["Ich wiederhole", "أكرّر"]
  ],
  vocab: [
    ["reservieren", "يحجز"],
    ["der Kinderstuhl, -stühle", "كرسي الأطفال"],
    ["das Gedeck", "الطقم / رسم الخدمة"],
    ["anzahlen", "يدفع عربوناً"],
    ["absagen", "يلغي"],
    ["spätestens", "على الأكثر / في موعد أقصاه"]
  ],
  tip: "على الهاتف تهجّأ اسمك حرفاً حرفاً، وقل الأرقام مجموعات صغيرة. وفي النهاية كرّر الموعد أو اطلب من الطرف الآخر أن يكرّره: «Können Sie das bitte wiederholen?».",
  quiz: [
    { q: "Wann reserviert Frau Hiba am Ende?", qa: "متى حجزت في النهاية؟", o: ["Um 19 Uhr", "Um 18:30 Uhr", "Um 20 Uhr"], a: 1, e: "السابعة محجوزة." },
    { q: "Wie viele Kinderstühle braucht sie?", qa: "كم كرسي أطفال تحتاج؟", o: ["Zwei", "Einen", "Keinen"], a: 1, e: "«Einer reicht»." },
    { q: "Was kostet es, wenn sie einen Kuchen mitbringen?", qa: "كم يكلّف إحضار الكعكة؟", o: ["Nichts", "Zwei Euro pro Person", "Zehn Euro"], a: 1, e: "«zwei Euro pro Person»." },
    { q: "Bis wann muss sie absagen?", qa: "حتى متى يجب أن تلغي؟", o: ["Bis Samstag", "Spätestens am Freitag", "Gar nicht"], a: 1, e: "هذا ما قاله الموظف." },
    { q: "Ergänzen Sie: „Auf welchen … darf ich reservieren?“", qa: "أكمل", t: 1, a: ["namen"], s: "Namen", e: "«Auf welchen Namen?» = على أيّ اسم؟" }
  ]
},
{
  id: "top07", col: "top", level: 1, topic: "einkaufen",
  title: "Im Supermarkt: Wo finde ich …?", title_ar: "في السوبرماركت: أين أجد …؟",
  setting_ar: "السيد يوسف في سوبرماركت كبير لأول مرة. يبحث عن بعض الأغراض ويسأل موظفاً يرتّب الرفوف.",
  speakers: { A: { name: "Herr Yousef", role: "زبون", g: "m" }, B: { name: "Herr Becker", role: "موظف في السوبرماركت", g: "m" } },
  lines: [
    ["A", "Entschuldigung, können Sie mir helfen? | Wo finde ich Reis?", "عفواً، هل تستطيع مساعدتي؟ | أين أجد الأرز؟"],
    ["B", "Reis ist in Gang fünf, bei den Nudeln. | Ganz unten im Regal.", "الأرز في الممر الخامس، عند المعكرونة. | في أسفل الرف."],
    ["A", "Danke. | Und haben Sie auch Bulgur?", "شكراً. | وهل عندكم برغل أيضاً؟"],
    ["B", "Ja, Bulgur steht auch dort, oder im Regal mit den internationalen Produkten. | Das ist ganz hinten links.", "نعم، البرغل هناك أيضاً، أو في رف المنتجات العالمية. | وهو في آخر المحل على اليسار."],
    ["A", "Und wo ist die Milch?", "وأين الحليب؟"],
    ["B", "Milch und Joghurt finden Sie im Kühlregal an der Wand. | Neben dem Käse.", "الحليب واللبن تجدهما في الثلاجة عند الحائط. | بجانب الجبن."],
    ["A", "Ich suche noch frische Petersilie. | Ich sehe keine.", "أبحث أيضاً عن بقدونس طازج. | لا أرى أيّ بقدونس."],
    ["B", "Die ist leider heute ausverkauft. | Morgen früh kommt neue Ware. | Wir haben aber getrocknete Petersilie bei den Gewürzen.", "للأسف نفد اليوم. | صباح الغد تصل بضاعة جديدة. | لكن لدينا بقدونس مجفف عند البهارات."],
    ["A", "Nein, danke, ich brauche frische für Tabbouleh. | Ist das Olivenöl hier im Angebot?", "لا شكراً، أحتاج طازجاً للتبولة. | هل زيت الزيتون هذا عليه عرض؟"],
    ["B", "Ja, diese Woche ist es zwanzig Prozent billiger. | Der Preis steht auf dem gelben Schild.", "نعم، هذا الأسبوع أرخص بعشرين بالمئة. | السعر مكتوب على اللافتة الصفراء."],
    ["A", "Super. | Letzte Frage: Wo sind die Einkaufstaschen?", "ممتاز. | سؤال أخير: أين أكياس التسوّق؟"],
    ["B", "Die gibt es direkt an der Kasse.", "تجدها مباشرة عند الصندوق."],
    ["A", "Vielen Dank für Ihre Hilfe!", "شكراً جزيلاً على مساعدتك!"]
  ],
  phrases: [
    ["Können Sie mir helfen?", "هل تستطيع مساعدتي؟"],
    ["Wo finde ich …?", "أين أجد …؟"],
    ["ganz unten / ganz hinten", "في الأسفل تماماً / في الخلف تماماً"],
    ["Das ist ausverkauft", "نفد"],
    ["im Angebot", "عليه عرض / تخفيض"],
    ["… Prozent billiger", "أرخص بـ … بالمئة"],
    ["Letzte Frage", "سؤال أخير"]
  ],
  vocab: [
    ["der Gang, Gänge", "الممر"],
    ["das Regal, -e", "الرف"],
    ["das Kühlregal", "رف التبريد (الثلاجة)"],
    ["die Petersilie", "البقدونس"],
    ["die Ware", "البضاعة"],
    ["das Gewürz, -e", "البهار"],
    ["die Einkaufstasche, -n", "كيس التسوّق"]
  ],
  tip: "في كثير من السوبرماركت الألمانية رف خاص بالمنتجات العالمية (international / orientalisch). وفي النشرات الأسبوعية (Prospekt) أو تطبيق المحل تجد العروض. الأكياس ليست مجانية عادةً، فخذ كيسك معك.",
  quiz: [
    { q: "Wo ist der Reis?", qa: "أين الأرز؟", o: ["Bei den Gewürzen", "In Gang fünf bei den Nudeln", "An der Kasse"], a: 1, e: "هذا ما قاله الموظف." },
    { q: "Wo steht die Milch?", qa: "أين الحليب؟", o: ["Neben dem Brot", "Im Kühlregal neben dem Käse", "In Gang fünf"], a: 1, e: "«im Kühlregal»." },
    { q: "Warum kauft Herr Yousef keine Petersilie?", qa: "لماذا لا يشتري البقدونس؟", o: ["Sie ist zu teuer", "Frische ist ausverkauft", "Er mag sie nicht"], a: 1, e: "نفد الطازج." },
    { q: "Was ist im Angebot?", qa: "ما الذي عليه عرض؟", o: ["Reis", "Olivenöl", "Milch"], a: 1, e: "«zwanzig Prozent billiger»." },
    { q: "Wie fragt man nach einem Produkt? „Wo … ich Reis?“", qa: "أكمل السؤال", t: 1, a: ["finde"], s: "Wo finde ich Reis?", e: "«Wo finde ich …?»." }
  ]
},
{
  id: "top08", col: "top", level: 1, topic: "einkaufen",
  title: "An der Kasse und am Pfandautomaten", title_ar: "عند الصندوق وآلة استرجاع العبوات",
  setting_ar: "السيدة رنا تعيد زجاجات فارغة إلى آلة الاسترجاع ثم تدفع عند الصندوق. شاب يساعدها لأن الآلة لا تقبل زجاجة.",
  speakers: { A: { name: "Frau Rana", role: "زبونة", g: "f" }, B: { name: "Tim", role: "زبون شاب", g: "m" }, C: { name: "Frau Hoffmann", role: "كاشيرة", g: "f" } },
  lines: [
    ["A", "Entschuldigung, der Automat nimmt diese Flasche nicht. | Was mache ich falsch?", "عفواً، الآلة لا تأخذ هذه الزجاجة. | ما الخطأ الذي أفعله؟"],
    ["B", "Zeig mal. | Ah, die hat kein Pfandzeichen. | Die musst du in den Glascontainer werfen.", "أريني. | آه، ليس عليها علامة الكفالة (البفاند). | يجب أن ترميها في حاوية الزجاج."],
    ["A", "Und diese Plastikflasche?", "وهذه الزجاجة البلاستيكية؟"],
    ["B", "Die geht. | Du musst sie nur mit dem Etikett nach vorne reinlegen. | Nicht zerdrücken, sonst erkennt der Automat sie nicht.", "هذه تمشي. | فقط ضعيها والملصق إلى الأمام. | لا تعصريها، وإلا لن تتعرف عليها الآلة."],
    ["A", "Ah, jetzt hat es geklappt! | Und wo bekomme ich das Geld?", "آه، الآن نجح الأمر! | وأين أحصل على المال؟"],
    ["B", "Drück auf den grünen Knopf, dann kommt ein Bon. | Den gibst du an der Kasse ab.", "اضغطي الزر الأخضر فتخرج ورقة (بون). | تسلّمينها عند الصندوق."],
    ["A", "Danke, das wusste ich nicht!", "شكراً، لم أكن أعرف ذلك!"],
    ["C", "Hallo! | Sammeln Sie Punkte?", "أهلاً! | هل تجمعين نقاطاً؟"],
    ["A", "Nein, ich habe keine Kundenkarte. | Hier ist mein Pfandbon.", "لا، ليس عندي بطاقة زبون. | هذا إيصال البفاند."],
    ["C", "Danke, das ziehe ich ab. | Das macht dann dreiundzwanzig Euro fünfzehn.", "شكراً، سأخصمه. | فيصبح المجموع ثلاثة وعشرين يورو وخمسة عشر سنتاً."],
    ["A", "Mit Karte, bitte. | Kontaktlos geht?", "بالبطاقة من فضلك. | هل يمكن بدون تلامس؟"],
    ["C", "Ja, einfach hier ranhalten. | Brauchen Sie den Kassenbon?", "نعم، فقط قرّبيها هنا. | هل تحتاجين الإيصال؟"],
    ["A", "Ja, bitte. | Schönen Tag noch!", "نعم من فضلك. | نهاراً سعيداً!"],
    ["C", "Danke, gleichfalls!", "شكراً، وأنتِ كذلك!"]
  ],
  phrases: [
    ["Der Automat nimmt die Flasche nicht", "الآلة لا تأخذ الزجاجة"],
    ["Was mache ich falsch?", "ما الخطأ الذي أفعله؟"],
    ["Jetzt hat es geklappt", "الآن نجح"],
    ["Sammeln Sie Punkte?", "هل تجمع نقاطاً؟"],
    ["Das ziehe ich ab", "سأخصمه"],
    ["Kontaktlos geht?", "هل يمكن الدفع بلا تلامس؟"],
    ["Danke, gleichfalls!", "شكراً، ولك كذلك!"]
  ],
  vocab: [
    ["das Pfand", "الكفالة على العبوات"],
    ["der Pfandautomat", "آلة استرجاع العبوات"],
    ["der Bon / der Kassenbon", "الإيصال"],
    ["das Etikett, -en", "الملصق"],
    ["zerdrücken", "يعصر / يسحق"],
    ["der Glascontainer", "حاوية الزجاج"],
    ["die Kundenkarte", "بطاقة الزبون"]
  ],
  tip: "على كثير من الزجاجات والعلب في ألمانيا «Pfand» (كفالة). تدفعها عند الشراء وتسترجعها في آلة الاسترجاع. الزجاجات بدون علامة البفاند تُرمى في حاوية الزجاج حسب اللون.",
  quiz: [
    { q: "Warum nimmt der Automat die erste Flasche nicht?", qa: "لماذا لا تأخذ الآلة الزجاجة الأولى؟", o: ["Sie ist kaputt", "Sie hat kein Pfandzeichen", "Sie ist zu groß"], a: 1, e: "لا علامة بفاند." },
    { q: "Was soll man mit Plastikflaschen nicht machen?", qa: "ماذا يجب ألّا تفعل بالزجاجات البلاستيكية؟", o: ["Sie waschen", "Sie zerdrücken", "Sie mitbringen"], a: 1, e: "وإلا لا تتعرف عليها الآلة." },
    { q: "Was macht Frau Rana mit dem Pfandbon?", qa: "ماذا تفعل بإيصال البفاند؟", o: ["Sie wirft ihn weg", "Sie gibt ihn an der Kasse ab", "Sie behält ihn"], a: 1, e: "تسلّمه عند الصندوق." },
    { q: "Wie bezahlt sie?", qa: "كيف تدفع؟", o: ["Bar", "Kontaktlos mit Karte", "Mit dem Handy"], a: 1, e: "«Mit Karte … kontaktlos»." },
    { q: "Wie antwortet man auf „Schönen Tag noch!“? „Danke, …!“", qa: "ماذا تردّ؟", t: 1, a: ["gleichfalls"], s: "Danke, gleichfalls!", e: "«gleichfalls» = ولك كذلك." }
  ]
},
{
  id: "top09", col: "top", level: 1, topic: "einkaufen",
  title: "Auf dem Wochenmarkt", title_ar: "في السوق الأسبوعي",
  setting_ar: "صباح الأربعاء في السوق الأسبوعي في ساحة المدينة. السيدة سميرة تشتري خضاراً وفواكه من بائع.",
  speakers: { A: { name: "Herr Kamps", role: "بائع خضار", g: "m" }, B: { name: "Frau Samira", role: "زبونة", g: "f" } },
  lines: [
    ["A", "Guten Morgen! | Frische Erdbeeren aus der Region, ganz süß!", "صباح الخير! | فراولة طازجة من المنطقة، حلوة جداً!"],
    ["B", "Guten Morgen. | Was kostet ein Kilo Tomaten?", "صباح الخير. | كم سعر كيلو البندورة؟"],
    ["A", "Die roten kosten drei Euro das Kilo, die kleinen Kirschtomaten vier fünfzig.", "الحمراء بثلاثة يورو للكيلو، وبندورة الكرز الصغيرة بأربعة وخمسين."],
    ["B", "Dann ein Kilo von den roten, bitte. | Und zwei Gurken.", "إذن كيلو من الحمراء من فضلك. | وخيارتان."],
    ["A", "Gern. | Darf es sonst noch etwas sein?", "بكل سرور. | هل تريدين شيئاً آخر؟"],
    ["B", "Ja, ich brauche Kräuter. | Haben Sie frische Minze?", "نعم، أحتاج أعشاباً. | هل عندك نعناع طازج؟"],
    ["A", "Minze habe ich heute nicht, aber nächste Woche wieder. | Petersilie und Dill sind da.", "النعناع ليس عندي اليوم، لكن الأسبوع القادم مجدداً. | البقدونس والشبت موجودان."],
    ["B", "Dann drei Bund Petersilie, bitte. | Kann ich die Erdbeeren probieren?", "إذن ثلاث ربطات بقدونس من فضلك. | هل أستطيع تذوّق الفراولة؟"],
    ["A", "Natürlich, hier, nehmen Sie eine.", "طبعاً، تفضلي، خذي واحدة."],
    ["B", "Mmh, die sind wirklich lecker! | Wie viel kostet die Schale?", "ممم، لذيذة فعلاً! | كم سعر العلبة؟"],
    ["A", "Eine Schale vier Euro, zwei Schalen sieben.", "العلبة بأربعة يورو، والعلبتان بسبعة."],
    ["B", "Dann nehme ich zwei. | Was macht das alles zusammen?", "إذن آخذ اثنتين. | كم المجموع كله؟"],
    ["A", "Tomaten drei, Gurken eins sechzig, Petersilie drei, Erdbeeren sieben. | Vierzehn sechzig.", "البندورة ثلاثة، الخيار واحد وستون، البقدونس ثلاثة، الفراولة سبعة. | أربعة عشر وستون."],
    ["B", "Ich habe leider nur einen Fünfzigeuroschein.", "للأسف معي فقط ورقة خمسين يورو."],
    ["A", "Kein Problem, ich kann wechseln. | Fünfunddreißig vierzig zurück. | Bis nächste Woche!", "لا مشكلة، أستطيع الصرف. | خمسة وثلاثون وأربعون سنتاً الباقي. | إلى الأسبوع القادم!"]
  ],
  phrases: [
    ["Was kostet ein Kilo …?", "كم سعر كيلو …؟"],
    ["Darf es sonst noch etwas sein?", "هل تريد شيئاً آخر؟"],
    ["Kann ich … probieren?", "هل أستطيع تذوّق …؟"],
    ["Was macht das alles zusammen?", "كم المجموع كله؟"],
    ["Ich kann wechseln", "أستطيع أن أصرف"],
    ["… zurück", "الباقي …"]
  ],
  vocab: [
    ["der Wochenmarkt", "السوق الأسبوعي"],
    ["die Erdbeere, -n", "الفراولة"],
    ["die Gurke, -n", "الخيارة"],
    ["die Minze", "النعناع"],
    ["der Bund", "الربطة / الحزمة"],
    ["die Schale, -n", "العلبة / الصحن"],
    ["der Schein, -e", "الورقة النقدية"]
  ],
  tip: "في السوق الأسبوعي يدفع الناس غالباً نقداً، فخذ معك أوراقاً صغيرة وقطعاً نقدية. تستطيع أن تطلب كمية صغيرة: «ein halbes Kilo» أو «drei Stück».",
  quiz: [
    { q: "Was kostet ein Kilo rote Tomaten?", qa: "كم كيلو البندورة الحمراء؟", o: ["4,50 €", "3 €", "1,60 €"], a: 1, e: "«drei Euro das Kilo»." },
    { q: "Warum kauft Frau Samira keine Minze?", qa: "لماذا لا تشتري النعناع؟", o: ["Zu teuer", "Es gibt heute keine", "Sie mag keine"], a: 1, e: "«Minze habe ich heute nicht»." },
    { q: "Wie viele Schalen Erdbeeren nimmt sie?", qa: "كم علبة فراولة؟", o: ["Eine", "Zwei", "Drei"], a: 1, e: "«Dann nehme ich zwei»." },
    { q: "Wie viel Geld bekommt sie zurück?", qa: "كم الباقي؟", o: ["14,60 €", "35,40 €", "50 €"], a: 1, e: "50 − 14,60." },
    { q: "Ergänzen Sie: „Kann ich die Erdbeeren …?“", qa: "أكمل", t: 1, a: ["probieren"], s: "Kann ich die Erdbeeren probieren?", e: "«probieren» = يتذوّق / يجرّب." }
  ]
},
{
  id: "top10", col: "top", level: 1, topic: "einkaufen",
  title: "Kleidung anprobieren", title_ar: "تجربة الملابس",
  setting_ar: "السيد بلال يبحث عن قميص وسروال لمقابلة عمل في محل ملابس.",
  speakers: { A: { name: "Frau Lehmann", role: "بائعة", g: "f" }, B: { name: "Herr Bilal", role: "زبون", g: "m" } },
  lines: [
    ["A", "Hallo! | Kann ich Ihnen helfen?", "أهلاً! | هل أستطيع مساعدتك؟"],
    ["B", "Ja, gern. | Ich suche ein Hemd und eine Hose für ein Vorstellungsgespräch.", "نعم بكل سرور. | أبحث عن قميص وسروال لمقابلة عمل."],
    ["A", "Welche Größe haben Sie?", "ما مقاسك؟"],
    ["B", "Beim Hemd M, glaube ich. | Bei Hosen weiß ich die deutsche Größe nicht genau.", "في القميص M على ما أظن. | في السراويل لا أعرف المقاس الألماني بالضبط."],
    ["A", "Kein Problem, wir messen kurz. | Probieren Sie diese Hose in Größe 32/32 an. | Die Umkleidekabinen sind dort hinten.", "لا مشكلة، نقيس بسرعة. | جرّب هذا السروال بمقاس 32/32. | غرف القياس هناك في الخلف."],
    ["B", "Danke.", "شكراً."],
    ["A", "Und? | Passt alles?", "وكيف؟ | هل كل شيء مناسب؟"],
    ["B", "Das Hemd passt gut. | Aber die Hose ist ein bisschen zu lang und an der Taille zu weit.", "القميص مناسب. | لكن السروال طويل قليلاً وواسع عند الخصر."],
    ["A", "Dann nehmen Sie eine Nummer kleiner. | Ich bringe Ihnen 31/30.", "إذن خذ مقاساً أصغر. | سأحضر لك 31/30."],
    ["B", "Haben Sie das Hemd auch in Hellblau?", "هل عندكم القميص بالأزرق الفاتح أيضاً؟"],
    ["A", "In M leider nur noch in Weiß. | Ich kann es aber für Sie bestellen, das dauert zwei bis drei Tage.", "بمقاس M للأسف فقط بالأبيض. | لكن أستطيع أن أطلبه لك، يستغرق يومين إلى ثلاثة."],
    ["B", "Nein, Weiß ist auch gut für ein Vorstellungsgespräch. | Die kleinere Hose passt perfekt. | Was kostet beides zusammen?", "لا، الأبيض جيد أيضاً للمقابلة. | السروال الأصغر مناسب تماماً. | كم سعر الاثنين معاً؟"],
    ["A", "Das Hemd kostet neunundzwanzig neunundneunzig, die Hose neunundvierzig neunundneunzig. | Heute haben wir aber zehn Prozent auf alles.", "القميص بتسعة وعشرين وتسعة وتسعين، والسروال بتسعة وأربعين وتسعة وتسعين. | لكن اليوم عندنا خصم عشرة بالمئة على كل شيء."],
    ["B", "Prima! | Kann ich die Sachen umtauschen, wenn etwas nicht passt?", "ممتاز! | هل أستطيع استبدال الأغراض إن لم يناسبني شيء؟"],
    ["A", "Ja, innerhalb von dreißig Tagen mit Kassenbon. | Viel Erfolg beim Vorstellungsgespräch!", "نعم، خلال ثلاثين يوماً مع الإيصال. | بالتوفيق في المقابلة!"]
  ],
  phrases: [
    ["Kann ich Ihnen helfen?", "هل أستطيع مساعدتك؟"],
    ["Welche Größe haben Sie?", "ما مقاسك؟"],
    ["Passt alles?", "هل كل شيء مناسب؟"],
    ["zu lang / zu weit / zu eng", "طويل جداً / واسع جداً / ضيّق جداً"],
    ["eine Nummer kleiner / größer", "مقاس أصغر / أكبر"],
    ["Haben Sie das auch in …?", "هل عندكم هذا بلون/مقاس …؟"],
    ["Kann ich das umtauschen?", "هل أستطيع استبداله؟"]
  ],
  vocab: [
    ["anprobieren", "يجرّب (لبساً)"],
    ["die Größe, -n", "المقاس"],
    ["die Umkleidekabine, -n", "غرفة القياس"],
    ["die Taille", "الخصر"],
    ["weit / eng", "واسع / ضيّق"],
    ["hellblau", "أزرق فاتح"],
    ["das Hemd, -en", "القميص"]
  ],
  tip: "مقاسات السراويل تُكتب أحياناً بالإنش: العرض/الطول (32/32). إذا لم تعرف مقاسك قل: «Können Sie mich kurz messen?». الاستبدال ليس حقاً قانونياً في المحلات، بل خدمة من المحل، فاسأل دائماً واحتفظ بالإيصال.",
  quiz: [
    { q: "Wofür braucht Herr Bilal neue Kleidung?", qa: "لماذا يحتاج ملابس جديدة؟", o: ["Für eine Hochzeit", "Für ein Vorstellungsgespräch", "Für den Urlaub"], a: 1, e: "هذا ما قاله." },
    { q: "Was ist das Problem mit der ersten Hose?", qa: "ما مشكلة السروال الأول؟", o: ["Zu kurz und zu eng", "Zu lang und zu weit", "Falsche Farbe"], a: 1, e: "هذا ما قاله." },
    { q: "Welche Farbe hat das Hemd am Ende?", qa: "ما لون القميص في النهاية؟", o: ["Hellblau", "Weiß", "Schwarz"], a: 1, e: "في M فقط أبيض." },
    { q: "Bis wann kann er umtauschen?", qa: "حتى متى يستطيع الاستبدال؟", o: ["14 Tage", "30 Tage mit Kassenbon", "Gar nicht"], a: 1, e: "هذا ما قالته البائعة." },
    { q: "Ergänzen Sie: „Die Hose ist zu weit. Ich brauche eine Nummer …“", qa: "أكمل", t: 1, a: ["kleiner"], s: "eine Nummer kleiner", e: "أصغر." }
  ]
},
{
  id: "top11", col: "top", level: 2, topic: "einkaufen",
  title: "Schuhe zurückgeben – ohne Kassenbon?", title_ar: "إرجاع حذاء – بدون إيصال؟",
  setting_ar: "السيدة دعاء اشترت حذاءً رياضياً قبل أسبوع، لكنه يؤلمها. أضاعت الإيصال وتعود إلى المحل.",
  speakers: { A: { name: "Frau Doaa", role: "زبونة", g: "f" }, B: { name: "Herr Wagner", role: "بائع", g: "m" } },
  lines: [
    ["A", "Guten Tag. | Ich habe diese Schuhe letzte Woche hier gekauft. | Ich möchte sie gern zurückgeben.", "نهارك سعيد. | اشتريت هذا الحذاء هنا الأسبوع الماضي. | أريد أن أرجعه."],
    ["B", "Was ist denn das Problem?", "ما المشكلة؟"],
    ["A", "Sie drücken vorne an den Zehen. | Ich habe sie nur zweimal in der Wohnung getragen.", "يضغط من الأمام على أصابع القدم. | لبسته مرتين فقط في البيت."],
    ["B", "Haben Sie den Kassenbon dabei?", "هل معك الإيصال؟"],
    ["A", "Leider habe ich ihn verloren. | Aber ich habe mit EC-Karte bezahlt. | Hier ist der Kontoauszug mit dem Betrag.", "للأسف أضعته. | لكنني دفعت بالبطاقة البنكية. | هذا كشف الحساب مع المبلغ."],
    ["B", "Ohne Bon können wir das Geld leider nicht zurückzahlen. | Ich kann Ihnen aber einen Gutschein geben.", "بدون إيصال لا نستطيع للأسف إرجاع المال. | لكن أستطيع أن أعطيك قسيمة شراء."],
    ["A", "Hm. | Kann ich die Schuhe auch gegen eine größere Größe umtauschen?", "هممم. | هل أستطيع أيضاً استبدال الحذاء بمقاس أكبر؟"],
    ["B", "Ja, das geht. | Welche Größe hatten Sie?", "نعم، هذا ممكن. | أيّ مقاس كان عندك؟"],
    ["A", "Achtunddreißig.", "ثمانية وثلاثون."],
    ["B", "Probieren Sie mal neununddreißig. | Ich hole sie aus dem Lager.", "جرّبي تسعة وثلاثين. | سأحضره من المخزن."],
    ["A", "Die sind viel bequemer, die passen gut.", "هذا أريح بكثير، مناسب جداً."],
    ["B", "Schön. | Dann tauschen wir einfach um, das kostet nichts extra. | Und diesmal bitte gut auf den Bon aufpassen!", "جميل. | إذن نستبدله ببساطة، بلا تكلفة إضافية. | وهذه المرة انتبهي جيداً على الإيصال!"],
    ["A", "Ja, versprochen. | Ich mache gleich ein Foto davon.", "نعم، أعدك. | سأصوّره فوراً."]
  ],
  phrases: [
    ["Ich möchte … zurückgeben", "أريد أن أرجع …"],
    ["Was ist denn das Problem?", "ما المشكلة؟"],
    ["Haben Sie den Kassenbon dabei?", "هل معك الإيصال؟"],
    ["gegen … umtauschen", "يستبدل بـ …"],
    ["Das kostet nichts extra", "بلا تكلفة إضافية"],
    ["Versprochen", "أعدك"]
  ],
  vocab: [
    ["zurückgeben", "يرجع"],
    ["drücken", "يضغط"],
    ["die Zehe, -n", "إصبع القدم"],
    ["der Kontoauszug", "كشف الحساب"],
    ["der Gutschein, -e", "قسيمة الشراء"],
    ["das Lager", "المخزن"],
    ["bequem", "مريح"]
  ],
  tip: "في المحل لا يحق لك قانونياً إرجاع منتج سليم لمجرد أنه لم يعجبك؛ كثير من المحلات تقبل ذلك طوعاً مع الإيصال. أما المنتج المعيب فلك حق الضمان (Gewährleistung). صوّر الإيصالات بهاتفك فوراً.",
  quiz: [
    { q: "Warum möchte Frau Doaa die Schuhe zurückgeben?", qa: "لماذا تريد إرجاع الحذاء؟", o: ["Falsche Farbe", "Sie drücken an den Zehen", "Sie sind kaputt"], a: 1, e: "هذا ما قالته." },
    { q: "Was fehlt ihr?", qa: "ماذا ينقصها؟", o: ["Die Schuhe", "Der Kassenbon", "Die Karte"], a: 1, e: "أضاعت الإيصال." },
    { q: "Was bietet der Verkäufer zuerst an?", qa: "ماذا يعرض البائع أولاً؟", o: ["Geld zurück", "Einen Gutschein", "Nichts"], a: 1, e: "بدون إيصال لا مال." },
    { q: "Was macht sie am Ende?", qa: "ماذا تفعل في النهاية؟", o: ["Sie nimmt den Gutschein", "Sie tauscht gegen Größe 39 um", "Sie geht ohne Schuhe"], a: 1, e: "الاستبدال بمقاس 39." },
    { q: "Wie heißt das Papier, das man an der Kasse bekommt? (Kassen…)", qa: "ما اسم الورقة من الصندوق؟", t: 1, a: ["kassenbon", "der kassenbon", "bon"], s: "der Kassenbon", e: "الإيصال." }
  ]
},
{
  id: "top12", col: "top", level: 2, topic: "einkaufen",
  title: "Online bestellt – Ware kaputt", title_ar: "طلبية أونلاين وصلت مكسورة",
  setting_ar: "السيد ماهر طلب غلاية ماء من متجر أونلاين، فوصلت مكسورة. يتصل بخدمة العملاء.",
  speakers: { A: { name: "Kundenservice", role: "موظفة خدمة العملاء – السيدة Roth", g: "f" }, B: { name: "Herr Maher", role: "زبون", g: "m" } },
  lines: [
    ["A", "Kundenservice, mein Name ist Roth. | Was kann ich für Sie tun?", "خدمة العملاء، اسمي روت. | ماذا أستطيع أن أفعل لك؟"],
    ["B", "Guten Tag, Maher Haddad hier. | Ich habe einen Wasserkocher bestellt, und er ist kaputt angekommen.", "نهارك سعيد، معك ماهر حداد. | طلبت غلاية ماء ووصلت مكسورة."],
    ["A", "Oh, das tut mir leid. | Können Sie mir bitte Ihre Bestellnummer nennen?", "أوه، آسفة لذلك. | هل تعطيني رقم الطلبية من فضلك؟"],
    ["B", "Ja, die Nummer ist vier sieben eins, zwei null acht, drei drei.", "نعم، الرقم 471 208 33."],
    ["A", "Danke. | Was genau ist kaputt?", "شكراً. | ما المكسور بالضبط؟"],
    ["B", "Der Deckel ist gebrochen, und der Karton war schon beim Auspacken eingedrückt.", "الغطاء مكسور، والكرتونة كانت منبعجة عند فتحها."],
    ["A", "Haben Sie Fotos gemacht?", "هل التقطت صوراً؟"],
    ["B", "Ja, vom Karton und vom Gerät.", "نعم، للكرتونة وللجهاز."],
    ["A", "Sehr gut. | Ich schicke Ihnen jetzt eine E-Mail mit einem kostenlosen Rücksendeetikett. | Möchten Sie einen neuen Wasserkocher oder lieber das Geld zurück?", "جيد جداً. | سأرسل لك الآن بريداً إلكترونياً مع ملصق إرجاع مجاني. | هل تريد غلاية جديدة أم تفضّل استرجاع المال؟"],
    ["B", "Lieber einen neuen. | Muss ich zuerst den alten zurückschicken?", "أفضّل غلاية جديدة. | هل يجب أن أعيد القديمة أولاً؟"],
    ["A", "Nein, der neue geht schon morgen raus. | Bitte schicken Sie den alten innerhalb von vierzehn Tagen zurück.", "لا، الجديدة تُرسل غداً. | من فضلك أعد القديمة خلال أربعة عشر يوماً."],
    ["B", "Wo kann ich das Paket abgeben?", "أين أسلّم الطرد؟"],
    ["A", "In jeder Postfiliale oder an einer Packstation. | Sie brauchen das Etikett nur auszudrucken oder den QR-Code zu zeigen.", "في أيّ فرع بريد أو في محطة طرود. | تحتاج فقط أن تطبع الملصق أو تُظهر رمز QR."],
    ["B", "Gut, dann ist alles klar. | Vielen Dank für die schnelle Hilfe.", "حسناً، إذن كل شيء واضح. | شكراً جزيلاً على المساعدة السريعة."]
  ],
  phrases: [
    ["Was kann ich für Sie tun?", "ماذا أستطيع أن أفعل لك؟"],
    ["Er ist kaputt angekommen", "وصل مكسوراً"],
    ["Können Sie mir … nennen?", "هل تعطيني …؟"],
    ["Haben Sie Fotos gemacht?", "هل التقطت صوراً؟"],
    ["lieber das Geld zurück", "أفضّل استرجاع المال"],
    ["Der neue geht morgen raus", "الجديد يُرسل غداً"]
  ],
  vocab: [
    ["der Kundenservice", "خدمة العملاء"],
    ["der Wasserkocher, -", "غلاية الماء"],
    ["die Bestellnummer", "رقم الطلبية"],
    ["der Deckel, -", "الغطاء"],
    ["eingedrückt", "منبعج"],
    ["das Rücksendeetikett", "ملصق الإرجاع"],
    ["die Packstation, -en", "محطة استلام الطرود الآلية"]
  ],
  tip: "عند الشراء أونلاين لديك عادةً حق التراجع (Widerrufsrecht) لمدة 14 يوماً. إذا وصل الشيء معيباً صوّره فوراً، واطلب: «Ersatz» (بديل) أو «Geld zurück» (استرجاع المال).",
  quiz: [
    { q: "Was hat Herr Maher bestellt?", qa: "ماذا طلب؟", o: ["Einen Toaster", "Einen Wasserkocher", "Eine Kaffeemaschine"], a: 1, e: "هذا ما قاله." },
    { q: "Was ist kaputt?", qa: "ما المكسور؟", o: ["Das Kabel", "Der Deckel", "Der Schalter"], a: 1, e: "«Der Deckel ist gebrochen»." },
    { q: "Was möchte er?", qa: "ماذا يريد؟", o: ["Das Geld zurück", "Einen neuen Wasserkocher", "Einen Gutschein"], a: 1, e: "«Lieber einen neuen»." },
    { q: "Wo kann er das Paket abgeben?", qa: "أين يسلّم الطرد؟", o: ["Nur im Laden", "In der Postfiliale oder an der Packstation", "Beim Nachbarn"], a: 1, e: "هذا ما قالته." },
    { q: "Wie heißt die Nummer Ihrer Bestellung auf Deutsch? (ein Wort)", qa: "ما اسم رقم الطلبية؟", t: 1, a: ["bestellnummer", "die bestellnummer"], s: "die Bestellnummer", e: "Bestellung + Nummer." }
  ]
},
{
  id: "top13", col: "top", level: 2, topic: "einkaufen",
  title: "Im Handyladen: Ein neuer Tarif", title_ar: "في محل الهواتف: عقد جديد",
  setting_ar: "السيد أنس يريد خطاً جديداً لهاتفه، لكنه لا يريد عقداً طويلاً. موظف في محل الهواتف يشرح الخيارات.",
  speakers: { A: { name: "Herr Krüger", role: "موظف في محل الهواتف", g: "m" }, B: { name: "Herr Anas", role: "زبون", g: "m" } },
  lines: [
    ["A", "Hallo, wie kann ich helfen?", "أهلاً، كيف أساعدك؟"],
    ["B", "Ich brauche eine neue SIM-Karte mit Internet. | Was haben Sie für Tarife?", "أحتاج شريحة جديدة مع إنترنت. | ما العروض (التعرفات) عندكم؟"],
    ["A", "Wie viel Datenvolumen brauchen Sie ungefähr im Monat?", "كم من بيانات الإنترنت تحتاج تقريباً في الشهر؟"],
    ["B", "Ich schaue viele Videos und telefoniere oft mit meiner Familie über WhatsApp. | Vielleicht zwanzig Gigabyte.", "أشاهد فيديوهات كثيرة وأتصل كثيراً بعائلتي عبر واتساب. | ربما عشرين غيغابايت."],
    ["A", "Dann empfehle ich diesen Tarif: | Fünfundzwanzig Gigabyte, Allnet-Flat, fünfzehn Euro im Monat.", "إذن أنصحك بهذا العرض: | خمسة وعشرون غيغابايت، مكالمات مفتوحة، بخمسة عشر يورو شهرياً."],
    ["B", "Wie lange läuft der Vertrag?", "كم مدة العقد؟"],
    ["A", "Vierundzwanzig Monate. | Es gibt ihn aber auch monatlich kündbar, dann kostet er zwei Euro mehr.", "أربعة وعشرون شهراً. | لكن يوجد أيضاً بإمكانية الإلغاء شهرياً، وعندها يكلّف يوروين أكثر."],
    ["B", "Ich nehme lieber den monatlich kündbaren. | Gibt es eine Anschlussgebühr?", "أفضّل الذي يُلغى شهرياً. | هل توجد رسوم تفعيل؟"],
    ["A", "Ja, einmalig zehn Euro. | Haben Sie Ihren Ausweis dabei? | Wir müssen Ihre Identität prüfen.", "نعم، عشرة يورو مرة واحدة. | هل معك بطاقة الهوية؟ | يجب أن نتحقق من هويتك."],
    ["B", "Ich habe meinen Aufenthaltstitel und meinen Reisepass.", "معي بطاقة الإقامة وجواز السفر."],
    ["A", "Der Reisepass reicht. | Möchten Sie Ihre alte Nummer behalten?", "جواز السفر يكفي. | هل تريد الاحتفاظ برقمك القديم؟"],
    ["B", "Ja, wenn das möglich ist. | Meine alte Nummer ist eine Prepaid-Nummer.", "نعم، إن كان ذلك ممكناً. | رقمي القديم رقم مسبق الدفع."],
    ["A", "Kein Problem, das nennt man Rufnummernmitnahme. | Das dauert ein paar Tage. | Bis dahin funktioniert Ihre alte Karte weiter.", "لا مشكلة، هذا اسمه نقل الرقم. | يستغرق بضعة أيام. | وحتى ذلك الحين تبقى شريحتك القديمة تعمل."],
    ["B", "Und kann ich den Vertrag auch online kündigen?", "وهل أستطيع أيضاً إلغاء العقد أونلاين؟"],
    ["A", "Ja, über den Kündigungsbutton auf der Website.", "نعم، عبر زر الإلغاء على الموقع."]
  ],
  phrases: [
    ["Was haben Sie für Tarife?", "ما العروض عندكم؟"],
    ["Wie lange läuft der Vertrag?", "كم مدة العقد؟"],
    ["monatlich kündbar", "قابل للإلغاء شهرياً"],
    ["Gibt es eine Anschlussgebühr?", "هل هناك رسوم تفعيل؟"],
    ["Möchten Sie Ihre Nummer behalten?", "هل تريد الاحتفاظ برقمك؟"],
    ["bis dahin", "حتى ذلك الحين"]
  ],
  vocab: [
    ["der Tarif, -e", "العرض / التعرفة"],
    ["das Datenvolumen", "حجم بيانات الإنترنت"],
    ["die Allnet-Flat", "مكالمات مفتوحة لكل الشبكات"],
    ["der Vertrag, Verträge", "العقد"],
    ["einmalig", "مرة واحدة"],
    ["die Rufnummernmitnahme", "نقل الرقم"],
    ["kündigen", "يلغي (عقداً)"]
  ],
  tip: "العقود الطويلة (24 شهراً) قد تكون أرخص شهرياً لكنها تربطك. اقرأ دائماً: مدة العقد، رسوم التفعيل، والسعر بعد أول سنة. منذ 2022 يجب أن يكون على مواقع الشركات زر للإلغاء (Kündigungsbutton).",
  quiz: [
    { q: "Wie viel Datenvolumen braucht Herr Anas ungefähr?", qa: "كم من البيانات يحتاج؟", o: ["5 GB", "20 GB", "100 GB"], a: 1, e: "«Vielleicht zwanzig Gigabyte»." },
    { q: "Welchen Vertrag nimmt er?", qa: "أيّ عقد يأخذ؟", o: ["24 Monate", "Monatlich kündbar", "Prepaid"], a: 1, e: "هذا ما قاله." },
    { q: "Welches Dokument reicht für die Prüfung?", qa: "أيّ وثيقة تكفي؟", o: ["Der Aufenthaltstitel", "Der Reisepass", "Der Führerschein"], a: 1, e: "«Der Reisepass reicht»." },
    { q: "Was passiert mit seiner alten Nummer?", qa: "ماذا يحدث برقمه القديم؟", o: ["Sie geht verloren", "Er nimmt sie mit", "Er bekommt zwei Nummern"], a: 1, e: "نقل الرقم." },
    { q: "Ergänzen Sie: „Wie lange … der Vertrag?“", qa: "أكمل", t: 1, a: ["läuft", "laeuft"], s: "Wie lange läuft der Vertrag?", e: "«laufen» للعقد = يسري." }
  ]
},
{
  id: "top14", col: "top", level: 1, topic: "einkaufen",
  title: "Im Baumarkt beraten lassen", title_ar: "الاستشارة في محل أدوات البناء",
  setting_ar: "السيد فادي انتقل إلى شقة جديدة ويريد تعليق رف على الحائط. يسأل موظفاً في محل أدوات البناء (Baumarkt).",
  speakers: { A: { name: "Herr Fadi", role: "زبون", g: "m" }, B: { name: "Frau Schröder", role: "موظفة في محل البناء", g: "f" } },
  lines: [
    ["A", "Entschuldigung, ich möchte ein Regal an die Wand hängen. | Was brauche ich dafür?", "عفواً، أريد أن أعلّق رفاً على الحائط. | ماذا أحتاج لذلك؟"],
    ["B", "Aus welchem Material ist die Wand? | Beton, Ziegel oder Rigips?", "من أيّ مادة الحائط؟ | خرسانة، طوب أم جبس؟"],
    ["A", "Ich weiß es nicht genau. | Wenn ich klopfe, klingt es hohl.", "لا أعرف بالضبط. | عندما أطرق عليه يبدو صوته فارغاً."],
    ["B", "Dann ist es wahrscheinlich Rigips. | Dafür brauchen Sie spezielle Hohlraumdübel. | Normale Dübel halten da nicht.", "إذن على الأغلب جبس. | لذلك تحتاج براغي تثبيت خاصة للجدران المجوّفة. | البراغي العادية لا تثبت هناك."],
    ["A", "Wie schwer darf das Regal sein?", "كم يجب أن يكون وزن الرف على الأكثر؟"],
    ["B", "Mit diesen Dübeln ungefähr fünfzehn Kilo pro Dübel. | Für Bücher reicht das.", "بهذه البراغي حوالي خمسة عشر كيلو لكل واحد. | هذا يكفي للكتب."],
    ["A", "Ich habe leider keine Bohrmaschine. | Kann ich hier eine leihen?", "للأسف ليس عندي مثقاب. | هل أستطيع استعارة واحد هنا؟"],
    ["B", "Ja, wir haben einen Mietservice. | Eine Bohrmaschine kostet acht Euro am Tag plus fünfzig Euro Kaution.", "نعم، عندنا خدمة تأجير. | المثقاب بثمانية يورو لليوم زائد خمسين يورو تأميناً."],
    ["A", "Die Kaution bekomme ich zurück, oder?", "التأمين أسترجعه، صحيح؟"],
    ["B", "Ja, wenn Sie die Maschine sauber und pünktlich zurückbringen. | Und fragen Sie vorher Ihren Vermieter, ob Sie bohren dürfen.", "نعم، إذا أعدت الآلة نظيفة وفي الموعد. | واسأل مالك الشقة قبل ذلك إن كان يُسمح لك بالثقب."],
    ["A", "Gute Idee. | Wo finde ich die Dübel?", "فكرة جيدة. | أين أجد البراغي؟"],
    ["B", "Gang zwölf, bei den Schrauben. | Die Wasserwaage liegt gleich daneben.", "الممر الثاني عشر عند البراغي. | وميزان الماء بجانبها مباشرة."],
    ["A", "Danke, Sie haben mir sehr geholfen!", "شكراً، ساعدتني كثيراً!"]
  ],
  phrases: [
    ["Was brauche ich dafür?", "ماذا أحتاج لذلك؟"],
    ["Aus welchem Material ist …?", "من أيّ مادة …؟"],
    ["Es klingt hohl", "صوته فارغ"],
    ["Das hält nicht", "لا يثبت"],
    ["Kann ich hier … leihen?", "هل أستطيع استعارة … هنا؟"],
    ["Sie haben mir sehr geholfen", "ساعدتني كثيراً"]
  ],
  vocab: [
    ["der Baumarkt", "محل أدوات البناء"],
    ["der Dübel, -", "وتد التثبيت (الفيشر)"],
    ["die Bohrmaschine", "المثقاب"],
    ["der Rigips", "ألواح الجبس"],
    ["die Kaution", "التأمين / العربون"],
    ["bohren", "يثقب"],
    ["die Wasserwaage", "ميزان الماء"]
  ],
  tip: "الموظفون في الـ Baumarkt يعطون نصائح جيدة؛ صف المشكلة ببساطة وبيّن ما تريد فعله. قبل الثقب في شقة مستأجرة اسأل المالك، وعند الخروج من الشقة قد تضطر إلى سدّ الثقوب.",
  quiz: [
    { q: "Was möchte Herr Fadi machen?", qa: "ماذا يريد أن يفعل؟", o: ["Eine Lampe kaufen", "Ein Regal an die Wand hängen", "Die Wand streichen"], a: 1, e: "هذا ما قاله." },
    { q: "Woraus ist seine Wand wahrscheinlich?", qa: "من أيّ مادة حائطه على الأغلب؟", o: ["Beton", "Rigips", "Holz"], a: 1, e: "صوته فارغ." },
    { q: "Was kostet die Bohrmaschine pro Tag?", qa: "كم سعر المثقاب لليوم؟", o: ["50 €", "8 €", "15 €"], a: 1, e: "«acht Euro am Tag»." },
    { q: "Wen soll er vorher fragen?", qa: "من يجب أن يسأل قبل ذلك؟", o: ["Den Nachbarn", "Den Vermieter", "Die Polizei"], a: 1, e: "هذا ما نصحت به." },
    { q: "Ergänzen Sie: „Kann ich hier eine Bohrmaschine …?“", qa: "أكمل", t: 1, a: ["leihen"], s: "Kann ich hier eine Bohrmaschine leihen?", e: "«leihen» = يستعير." }
  ]
},
{
  id: "top15", col: "top", level: 2, topic: "einkaufen",
  title: "Auf dem Flohmarkt handeln", title_ar: "المساومة في سوق المستعمل",
  setting_ar: "يوم الأحد في سوق المستعمل (Flohmarkt). السيدة ليلى تريد شراء دراجة أطفال مستعملة لابنها.",
  speakers: { A: { name: "Frau Laila", role: "مشترية", g: "f" }, B: { name: "Herr Schmitz", role: "بائع خاص", g: "m" } },
  lines: [
    ["A", "Hallo! | Ist das Kinderfahrrad noch zu haben?", "أهلاً! | هل دراجة الأطفال ما زالت للبيع؟"],
    ["B", "Ja, klar. | Das ist für Kinder von etwa fünf bis sieben Jahren.", "نعم طبعاً. | هي لأطفال من خمس إلى سبع سنوات تقريباً."],
    ["A", "Mein Sohn ist sechs, das passt. | Was soll es kosten?", "ابني عمره ست سنوات، هذا مناسب. | كم تريد ثمنها؟"],
    ["B", "Sechzig Euro. | Es ist fast wie neu, mein Sohn ist nur einen Sommer damit gefahren.", "ستون يورو. | إنها تقريباً جديدة، ابني ركبها صيفاً واحداً فقط."],
    ["A", "Darf ich sie mir genauer ansehen?", "هل أستطيع أن أفحصها عن قرب؟"],
    ["B", "Natürlich.", "طبعاً."],
    ["A", "Die Bremsen funktionieren gut. | Aber das Licht geht nicht, und der Sattel hat einen Riss.", "المكابح تعمل جيداً. | لكن الضوء لا يعمل، والمقعد فيه شقّ."],
    ["B", "Stimmt, das Licht braucht nur neue Batterien.", "صحيح، الضوء يحتاج فقط بطاريات جديدة."],
    ["A", "Trotzdem ist mir sechzig zu viel. | Ich würde Ihnen vierzig geben.", "مع ذلك ستون كثير بالنسبة لي. | أعطيك أربعين."],
    ["B", "Vierzig ist zu wenig. | Sagen wir fünfzig?", "أربعون قليل. | لنقل خمسين؟"],
    ["A", "Fünfundvierzig, und Sie geben mir die Klingel dazu?", "خمسة وأربعون، وتعطيني الجرس معها؟"],
    ["B", "Na gut, abgemacht! | Die Klingel ist sowieso abgeschraubt, hier ist sie.", "حسناً، اتفقنا! | الجرس مفكوك على أي حال، ها هو."],
    ["A", "Super. | Hier sind fünfundvierzig Euro. | Haben Sie vielleicht eine Quittung?", "ممتاز. | هذه خمسة وأربعون يورو. | هل عندك ربما وصل؟"],
    ["B", "Auf dem Flohmarkt eigentlich nicht, aber ich schreibe Ihnen schnell einen Zettel.", "في سوق المستعمل عادةً لا، لكن سأكتب لك ورقة بسرعة."],
    ["A", "Danke, schönen Sonntag noch!", "شكراً، أحداً سعيداً!"]
  ],
  phrases: [
    ["Ist das noch zu haben?", "هل ما زال للبيع؟"],
    ["Was soll es kosten?", "كم ثمنه؟"],
    ["Darf ich es mir genauer ansehen?", "هل أفحصه عن قرب؟"],
    ["Das ist mir zu viel", "هذا كثير بالنسبة لي"],
    ["Ich würde Ihnen … geben", "أعطيك …"],
    ["Sagen wir …?", "لنقل …؟"],
    ["Abgemacht!", "اتفقنا!"]
  ],
  vocab: [
    ["der Flohmarkt", "سوق المستعمل"],
    ["handeln", "يساوم"],
    ["die Bremse, -n", "المكبح (الفرامل)"],
    ["der Sattel", "مقعد الدراجة"],
    ["der Riss, -e", "الشقّ"],
    ["die Klingel", "الجرس"],
    ["die Quittung, -en", "الوصل"]
  ],
  tip: "في سوق المستعمل وعلى مواقع مثل Kleinanzeigen المساومة طبيعية، لكن بأدب: ابدأ بسعر أقل قليلاً واذكر سبباً (عيب صغير). أما في المحلات العادية فلا يُساوَم عادةً.",
  quiz: [
    { q: "Wie alt ist der Sohn von Frau Laila?", qa: "كم عمر ابنها؟", o: ["Fünf", "Sechs", "Sieben"], a: 1, e: "«Mein Sohn ist sechs»." },
    { q: "Was ist kaputt?", qa: "ما المعطّل؟", o: ["Die Bremsen", "Das Licht und der Sattel", "Die Klingel"], a: 1, e: "هذا ما قالته." },
    { q: "Für wie viel Euro kauft sie das Fahrrad?", qa: "بكم تشتري الدراجة؟", o: ["40 €", "45 €", "50 €"], a: 1, e: "«Fünfundvierzig … abgemacht»." },
    { q: "Was bekommt sie dazu?", qa: "ماذا تأخذ معها؟", o: ["Einen Helm", "Die Klingel", "Neue Batterien"], a: 1, e: "«die Klingel dazu»." },
    { q: "Was sagt man, wenn man sich einig ist? (ein Wort)", qa: "ماذا تقول عند الاتفاق؟", t: 1, a: ["abgemacht"], s: "Abgemacht!", e: "= اتفقنا!" }
  ]
},
{
  id: "top16", col: "top", level: 1, topic: "verkehr",
  title: "Nach dem Weg fragen", title_ar: "السؤال عن الطريق",
  setting_ar: "السيد حسن في مدينة دويسبورغ لأول مرة. يبحث عن مكتب الاستشارات في شارع Königstraße ويسأل امرأة في الشارع.",
  speakers: { A: { name: "Herr Hassan", role: "زائر", g: "m" }, B: { name: "Frau Meier", role: "مارّة", g: "f" } },
  lines: [
    ["A", "Entschuldigung, können Sie mir helfen? | Ich suche die Königstraße.", "عفواً، هل تستطيعين مساعدتي؟ | أبحث عن شارع كونيغ."],
    ["B", "Ja, gern. | Zu Fuß oder mit dem Bus?", "نعم بكل سرور. | مشياً أم بالباص؟"],
    ["A", "Zu Fuß, wenn es nicht zu weit ist.", "مشياً إن لم يكن بعيداً جداً."],
    ["B", "Das sind ungefähr zehn Minuten. | Gehen Sie hier geradeaus bis zur Ampel.", "حوالي عشر دقائق. | امشِ من هنا إلى الأمام حتى الإشارة الضوئية."],
    ["A", "Bis zur Ampel, okay.", "حتى الإشارة، حسناً."],
    ["B", "An der Ampel gehen Sie nach links. | Dann kommen Sie an einer Kirche vorbei. | Nach der Kirche ist die zweite Straße rechts die Königstraße.", "عند الإشارة اتجه يساراً. | ثم تمرّ بجانب كنيسة. | بعد الكنيسة الشارع الثاني على اليمين هو شارع كونيغ."],
    ["A", "Moment, ich wiederhole: | Geradeaus bis zur Ampel, dann links, an der Kirche vorbei und die zweite rechts?", "لحظة، أكرّر: | إلى الأمام حتى الإشارة، ثم يساراً، بجانب الكنيسة، ثم الثاني يميناً؟"],
    ["B", "Genau. | Welche Hausnummer suchen Sie denn?", "تماماً. | ما رقم البيت الذي تبحث عنه؟"],
    ["A", "Nummer achtzehn.", "رقم ثمانية عشر."],
    ["B", "Das ist ziemlich am Anfang, gegenüber von einer Apotheke.", "هذا تقريباً في بداية الشارع، مقابل صيدلية."],
    ["A", "Vielen Dank! | Gibt es dort in der Nähe auch eine Bushaltestelle für den Rückweg?", "شكراً جزيلاً! | هل يوجد هناك قرب موقف باص لطريق العودة؟"],
    ["B", "Ja, direkt an der Ecke, die Linie 923 fährt zum Hauptbahnhof.", "نعم، مباشرة عند الزاوية، الخط 923 يذهب إلى المحطة الرئيسية."],
    ["A", "Perfekt. | Danke für Ihre Geduld!", "ممتاز. | شكراً على صبرك!"],
    ["B", "Gern geschehen. | Und wenn Sie sich verlaufen, fragen Sie einfach noch mal!", "عفواً. | وإذا ضعت، فقط اسأل مرة أخرى!"]
  ],
  phrases: [
    ["Ich suche …", "أبحث عن …"],
    ["Zu Fuß oder mit dem Bus?", "مشياً أم بالباص؟"],
    ["Gehen Sie geradeaus bis zur Ampel", "امشِ إلى الأمام حتى الإشارة"],
    ["nach links / nach rechts", "إلى اليسار / إلى اليمين"],
    ["an … vorbei", "بجانب … (مروراً)"],
    ["die zweite Straße rechts", "الشارع الثاني يميناً"],
    ["Gern geschehen", "عفواً / لا شكر على واجب"],
    ["sich verlaufen", "يضيع (مشياً)"]
  ],
  vocab: [
    ["die Ampel, -n", "الإشارة الضوئية"],
    ["geradeaus", "إلى الأمام مباشرة"],
    ["die Kirche, -n", "الكنيسة"],
    ["gegenüber von", "مقابل"],
    ["die Ecke, -n", "الزاوية"],
    ["der Rückweg", "طريق العودة"],
    ["die Geduld", "الصبر"]
  ],
  tip: "كرّر التعليمات بصوت عالٍ، فهذا يساعدك على التذكّر ويُظهر للشخص ما فهمت. وإذا تكلّم بسرعة قل: «Langsamer, bitte». على الهاتف تستطيع أيضاً أن تسأل: «Können Sie mir das auf der Karte zeigen?».",
  quiz: [
    { q: "Wie lange geht Herr Hassan zu Fuß?", qa: "كم يمشي؟", o: ["Fünf Minuten", "Ungefähr zehn Minuten", "Eine halbe Stunde"], a: 1, e: "«ungefähr zehn Minuten»." },
    { q: "Wohin geht er an der Ampel?", qa: "أين يذهب عند الإشارة؟", o: ["Nach rechts", "Nach links", "Geradeaus"], a: 1, e: "«nach links»." },
    { q: "Was ist gegenüber von Nummer 18?", qa: "ماذا يقع مقابل رقم 18؟", o: ["Eine Kirche", "Eine Apotheke", "Eine Bushaltestelle"], a: 1, e: "هذا ما قالته." },
    { q: "Wohin fährt die Linie 923?", qa: "إلى أين يذهب الخط 923؟", o: ["Zur Kirche", "Zum Hauptbahnhof", "Zum Krankenhaus"], a: 1, e: "هذا ما قالته." },
    { q: "Ergänzen Sie: „Gehen Sie hier … bis zur Ampel.“", qa: "أكمل", t: 1, a: ["geradeaus"], s: "geradeaus", e: "= إلى الأمام مباشرة." }
  ]
},
{
  id: "top17", col: "top", level: 1, topic: "verkehr",
  title: "Am Fahrkartenschalter", title_ar: "عند شباك التذاكر",
  setting_ar: "السيدة منى تريد السفر من فيزل إلى كولونيا لزيارة أختها. تسأل في مركز السفر في المحطة.",
  speakers: { A: { name: "Herr Vogel", role: "موظف في مركز السفر", g: "m" }, B: { name: "Frau Mona", role: "مسافرة", g: "f" } },
  lines: [
    ["A", "Guten Tag, wohin möchten Sie fahren?", "نهارك سعيد، إلى أين تريدين السفر؟"],
    ["B", "Nach Köln, am Samstag. | Ich habe kein Deutschlandticket. | Was ist am günstigsten?", "إلى كولونيا يوم السبت. | ليس عندي تذكرة ألمانيا. | ما الأرخص؟"],
    ["A", "Möchten Sie hin und zurück?", "ذهاباً وإياباً؟"],
    ["B", "Ja, zurück am Sonntagabend.", "نعم، العودة مساء الأحد."],
    ["A", "Mit dem Regionalexpress brauchen Sie etwa eine Stunde und vierzig Minuten. | Mit dem ICE geht es schneller, aber dann müssen Sie in Duisburg umsteigen, und es ist teurer.", "بالقطار الإقليمي السريع تحتاجين ساعة وأربعين دقيقة تقريباً. | بالقطار السريع ICE أسرع، لكن يجب أن تبدّلي في دويسبورغ، وهو أغلى."],
    ["B", "Dann lieber der Regionalexpress. | Muss ich umsteigen?", "إذن أفضّل القطار الإقليمي. | هل يجب أن أبدّل القطار؟"],
    ["A", "Nein, der RE fährt direkt bis Köln Hauptbahnhof. | Abfahrt ist um neun Uhr zwölf auf Gleis zwei.", "لا، القطار الإقليمي يذهب مباشرة حتى محطة كولونيا الرئيسية. | المغادرة الساعة التاسعة واثنتي عشرة دقيقة على الرصيف اثنين."],
    ["B", "Gibt es eine Ermäßigung? | Ich nehme meinen Sohn mit, er ist fünf.", "هل يوجد تخفيض؟ | سآخذ ابني معي، عمره خمس سنوات."],
    ["A", "Kinder unter sechs Jahren fahren kostenlos. | Für Sie gibt es das Schöner-Tag-Ticket oder einfach eine Hin- und Rückfahrkarte.", "الأطفال دون السادسة يسافرون مجاناً. | لكِ توجد تذكرة اليوم أو ببساطة تذكرة ذهاب وإياب."],
    ["B", "Ich komme erst am Sonntag zurück. | Dann ist die Hin- und Rückfahrkarte besser, oder?", "أعود يوم الأحد فقط. | إذن تذكرة الذهاب والإياب أفضل، صحيح؟"],
    ["A", "Genau, die Tagestickets gelten nur an einem Tag. | Möchten Sie die Fahrkarte ausgedruckt oder in der App?", "تماماً، تذاكر اليوم صالحة ليوم واحد فقط. | هل تريدين التذكرة مطبوعة أم في التطبيق؟"],
    ["B", "Bitte ausgedruckt. | Muss ich die Fahrkarte noch irgendwo stempeln?", "مطبوعة من فضلك. | هل يجب أن أختم التذكرة في مكان ما؟"],
    ["A", "Nein, sie ist schon für Samstag und Sonntag gültig. | Bitte nehmen Sie auch Ihren Ausweis mit.", "لا، هي صالحة مسبقاً للسبت والأحد. | خذي معك بطاقتك الشخصية أيضاً من فضلك."],
    ["B", "Alles klar, vielen Dank!", "تمام، شكراً جزيلاً!"]
  ],
  phrases: [
    ["Wohin möchten Sie fahren?", "إلى أين تريد السفر؟"],
    ["hin und zurück", "ذهاباً وإياباً"],
    ["Was ist am günstigsten?", "ما الأرخص؟"],
    ["Muss ich umsteigen?", "هل يجب أن أبدّل؟"],
    ["Gibt es eine Ermäßigung?", "هل يوجد تخفيض؟"],
    ["Die Fahrkarte gilt …", "التذكرة صالحة …"]
  ],
  vocab: [
    ["der Fahrkartenschalter / das Reisezentrum", "شباك التذاكر / مركز السفر"],
    ["die Fahrkarte, -n", "التذكرة"],
    ["umsteigen", "يبدّل (القطار)"],
    ["das Gleis, -e", "الرصيف (السكة)"],
    ["die Abfahrt", "المغادرة"],
    ["die Ermäßigung, -en", "التخفيض"],
    ["gültig", "صالح"]
  ],
  tip: "الأسعار والعروض تتغيّر كثيراً؛ اسأل دائماً «Was ist am günstigsten?». الأطفال دون ست سنوات يسافرون مجاناً مع البالغين في القطارات الألمانية. اشترِ التذكرة قبل الصعود، فالتذكرة داخل القطار الإقليمي غير ممكنة غالباً.",
  quiz: [
    { q: "Wohin fährt Frau Mona?", qa: "إلى أين تسافر؟", o: ["Nach Düsseldorf", "Nach Köln", "Nach Duisburg"], a: 1, e: "«Nach Köln»." },
    { q: "Mit welchem Zug fährt sie?", qa: "بأيّ قطار؟", o: ["Mit dem ICE", "Mit dem Regionalexpress", "Mit dem Bus"], a: 1, e: "أرخص ومباشر." },
    { q: "Von welchem Gleis fährt der Zug ab?", qa: "من أيّ رصيف؟", o: ["Gleis 12", "Gleis 2", "Gleis 9"], a: 1, e: "«auf Gleis zwei»." },
    { q: "Was zahlt ihr Sohn?", qa: "كم يدفع ابنها؟", o: ["Die Hälfte", "Nichts", "Den vollen Preis"], a: 1, e: "دون السادسة مجاناً." },
    { q: "Ergänzen Sie: „Ich möchte eine Fahrkarte hin und …“", qa: "أكمل", t: 1, a: ["zurück"], s: "hin und zurück", e: "ذهاباً وإياباً." }
  ]
},
{
  id: "top18", col: "top", level: 1, topic: "verkehr",
  title: "Im Bus: Fragen an den Busfahrer", title_ar: "في الباص: أسئلة للسائق",
  setting_ar: "السيد عمر يصعد في باص في فيزل. لا يعرف أيّ تذكرة يحتاج ولا أين ينزل.",
  speakers: { A: { name: "Herr Omar", role: "راكب", g: "m" }, B: { name: "Herr Lange", role: "سائق باص", g: "m" }, C: { name: "Frau Peters", role: "راكبة كبيرة في السن", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Fährt dieser Bus zum Krankenhaus?", "نهارك سعيد. | هل هذا الباص يذهب إلى المستشفى؟"],
    ["B", "Ja, das ist die Endhaltestelle. | Haben Sie schon ein Ticket?", "نعم، هي المحطة الأخيرة. | هل معك تذكرة؟"],
    ["A", "Nein. | Kann ich bei Ihnen eins kaufen?", "لا. | هل أستطيع شراء واحدة منك؟"],
    ["B", "Ja, aber nur mit Karte, kein Bargeld. | Ein Einzelticket Preisstufe A kostet drei Euro zwanzig. | Mit der App ist es billiger.", "نعم، لكن بالبطاقة فقط، بلا نقد. | التذكرة المفردة في الفئة A بثلاثة يورو وعشرين. | بالتطبيق أرخص."],
    ["A", "Okay, dann heute mit Karte und nächstes Mal mit der App. | Wie viele Haltestellen sind es bis zum Krankenhaus?", "حسناً، اليوم بالبطاقة والمرة القادمة بالتطبيق. | كم محطة حتى المستشفى؟"],
    ["B", "Ungefähr zwölf, das dauert eine Viertelstunde. | Sie sehen es auch auf dem Bildschirm.", "حوالي اثنتي عشرة، تستغرق ربع ساعة. | تراها أيضاً على الشاشة."],
    ["A", "Danke.", "شكراً."],
    ["C", "Junger Mann, würden Sie mich bitte durchlassen? | Ich muss hier aussteigen.", "يا شاب، هل تسمح لي بالمرور من فضلك؟ | يجب أن أنزل هنا."],
    ["A", "Natürlich, Entschuldigung. | Soll ich Ihnen mit der Tasche helfen?", "طبعاً، عذراً. | هل أساعدك بالحقيبة؟"],
    ["C", "Das ist sehr nett, danke. | Drücken Sie bitte noch den Halteknopf?", "هذا لطيف جداً، شكراً. | هل تضغط زر التوقف من فضلك؟"],
    ["A", "Schon gemacht. | Kommen Sie gut nach Hause!", "تمّ. | وصلتِ البيت بالسلامة!"],
    ["C", "Danke, Ihnen auch alles Gute!", "شكراً، ولك كل الخير!"],
    ["B", "Nächste Haltestelle: Krankenhaus, Endhaltestelle. | Bitte alle aussteigen.", "المحطة القادمة: المستشفى، المحطة الأخيرة. | الرجاء من الجميع النزول."]
  ],
  phrases: [
    ["Fährt dieser Bus zum …?", "هل هذا الباص يذهب إلى …؟"],
    ["Kann ich bei Ihnen ein Ticket kaufen?", "هل أشتري تذكرة منك؟"],
    ["Wie viele Haltestellen sind es bis …?", "كم محطة حتى …؟"],
    ["Würden Sie mich bitte durchlassen?", "هل تسمح لي بالمرور؟"],
    ["Soll ich Ihnen helfen?", "هل أساعدك؟"],
    ["Kommen Sie gut nach Hause!", "وصلت البيت بالسلامة!"]
  ],
  vocab: [
    ["die Haltestelle, -n", "موقف/محطة الباص"],
    ["die Endhaltestelle", "المحطة الأخيرة"],
    ["das Einzelticket", "التذكرة المفردة"],
    ["das Bargeld", "النقد"],
    ["aussteigen", "ينزل"],
    ["der Halteknopf", "زر طلب التوقف"],
    ["die Viertelstunde", "ربع ساعة"]
  ],
  tip: "في كثير من مدن NRW لا يقبل سائق الباص النقد بعد الآن. التذكرة عبر التطبيق أرخص غالباً. وإذا أردت النزول اضغط زر «Stop» قبل المحطة.",
  quiz: [
    { q: "Wohin möchte Herr Omar?", qa: "إلى أين يريد عمر؟", o: ["Zum Bahnhof", "Zum Krankenhaus", "Zum Rathaus"], a: 1, e: "هذا ما سأله." },
    { q: "Wie kann er im Bus bezahlen?", qa: "كيف يدفع في الباص؟", o: ["Nur bar", "Nur mit Karte", "Gar nicht"], a: 1, e: "«nur mit Karte, kein Bargeld»." },
    { q: "Wie lange dauert die Fahrt?", qa: "كم تستغرق الرحلة؟", o: ["Fünf Minuten", "Eine Viertelstunde", "Eine Stunde"], a: 1, e: "«eine Viertelstunde»." },
    { q: "Was macht Herr Omar für die Frau?", qa: "ماذا يفعل للمرأة؟", o: ["Er kauft ihr ein Ticket", "Er hilft mit der Tasche und drückt den Knopf", "Er ruft ein Taxi"], a: 1, e: "هذا ما حدث." },
    { q: "Ergänzen Sie: „Ich muss hier …“ (= den Bus verlassen)", qa: "أكمل", t: 1, a: ["aussteigen"], s: "Ich muss hier aussteigen.", e: "= ينزل." }
  ]
},
{
  id: "top19", col: "top", level: 2, topic: "verkehr",
  title: "Fahrkartenkontrolle im Zug", title_ar: "التفتيش على التذاكر في القطار",
  setting_ar: "السيد زياد في القطار الإقليمي. تذكرته في التطبيق، لكن بطارية الهاتف تكاد تنفد، والمفتشة تقترب.",
  speakers: { A: { name: "Frau Klein", role: "مفتشة تذاكر", g: "f" }, B: { name: "Herr Ziad", role: "راكب", g: "m" } },
  lines: [
    ["A", "Guten Tag, die Fahrkarten bitte!", "نهارك سعيد، التذاكر من فضلكم!"],
    ["B", "Guten Tag. | Mein Ticket ist in der App, aber mein Akku ist fast leer. | Einen Moment bitte.", "نهارك سعيد. | تذكرتي في التطبيق، لكن البطارية تكاد تفرغ. | لحظة من فضلك."],
    ["A", "Kein Stress.", "لا توتر."],
    ["B", "So, hier ist es: | Das Deutschlandticket.", "تفضلي: | تذكرة ألمانيا."],
    ["A", "Danke. | Haben Sie auch einen Lichtbildausweis dabei?", "شكراً. | هل معك أيضاً هوية عليها صورة؟"],
    ["B", "Ja, meinen Aufenthaltstitel.", "نعم، بطاقة إقامتي."],
    ["A", "Passt, danke schön. | Gute Fahrt!", "تمام، شكراً جزيلاً. | رحلة سعيدة!"],
    ["B", "Entschuldigung, noch eine Frage: | Der Zug hat zwanzig Minuten Verspätung. | Schaffe ich in Oberhausen noch meinen Anschluss nach Essen?", "عفواً، سؤال آخر: | القطار متأخر عشرين دقيقة. | هل ألحق في أوبرهاوزن قطاري التالي إلى إيسن؟"],
    ["A", "Der Anschlusszug ist leider schon weg. | Aber zehn Minuten später fährt eine S-Bahn nach Essen, auf Gleis vier.", "القطار التالي للأسف غادر. | لكن بعد عشر دقائق ينطلق قطار S-Bahn إلى إيسن من الرصيف أربعة."],
    ["B", "Gilt mein Deutschlandticket auch in der S-Bahn?", "هل تذكرة ألمانيا صالحة أيضاً في الـ S-Bahn؟"],
    ["A", "Ja, in allen Nahverkehrszügen, Bussen und Straßenbahnen. | Nur nicht im ICE oder IC.", "نعم، في كل القطارات المحلية والباصات والترامات. | فقط ليس في ICE أو IC."],
    ["B", "Und wenn ich wegen der Verspätung zu spät zur Arbeit komme?", "وإذا تأخرت عن العمل بسبب التأخير؟"],
    ["A", "Sie können in der App eine Bestätigung über die Verspätung herunterladen. | Die können Sie Ihrem Arbeitgeber zeigen.", "تستطيع أن تنزّل من التطبيق تأكيداً على التأخير. | وتستطيع أن تريه لصاحب العمل."],
    ["B", "Ah, das wusste ich nicht. | Vielen Dank!", "آه، لم أكن أعرف ذلك. | شكراً جزيلاً!"]
  ],
  phrases: [
    ["Die Fahrkarten bitte!", "التذاكر من فضلكم!"],
    ["Mein Akku ist fast leer", "البطارية تكاد تفرغ"],
    ["Kein Stress", "لا توتر"],
    ["Schaffe ich meinen Anschluss?", "هل ألحق قطاري التالي؟"],
    ["Gilt mein Ticket auch …?", "هل تذكرتي صالحة أيضاً …؟"],
    ["Gute Fahrt!", "رحلة سعيدة!"]
  ],
  vocab: [
    ["die Kontrolle, -n", "التفتيش"],
    ["der Akku", "البطارية"],
    ["der Lichtbildausweis", "هوية عليها صورة"],
    ["die Verspätung, -en", "التأخير"],
    ["der Anschluss", "القطار التالي (الوصلة)"],
    ["der Nahverkehr", "النقل المحلي"],
    ["die Bestätigung", "التأكيد"]
  ],
  tip: "تذكرة ألمانيا شخصية، فقد يطلب المفتش هوية بصورة. اشحن هاتفك أو خذ لقطة شاشة احتياطية إن سمح التطبيق. بدون تذكرة صالحة تدفع غرامة (erhöhtes Beförderungsentgelt).",
  quiz: [
    { q: "Wo ist das Ticket von Herrn Ziad?", qa: "أين تذكرته؟", o: ["Auf Papier", "In der App", "Er hat keins"], a: 1, e: "«in der App»." },
    { q: "Was möchte die Kontrolleurin noch sehen?", qa: "ماذا تريد المفتشة أيضاً؟", o: ["Den Führerschein", "Einen Lichtbildausweis", "Den Arbeitsvertrag"], a: 1, e: "هوية بصورة." },
    { q: "Wie viel Verspätung hat der Zug?", qa: "كم التأخير؟", o: ["10 Minuten", "20 Minuten", "1 Stunde"], a: 1, e: "«zwanzig Minuten Verspätung»." },
    { q: "Wo gilt das Deutschlandticket nicht?", qa: "أين لا تصلح تذكرة ألمانيا؟", o: ["In der S-Bahn", "Im ICE und IC", "Im Bus"], a: 1, e: "هذا ما قالته." },
    { q: "Ergänzen Sie: „Der Zug hat zwanzig Minuten …“", qa: "أكمل", t: 1, a: ["verspätung"], s: "Verspätung", e: "= تأخير." }
  ]
},
{
  id: "top20", col: "top", level: 1, topic: "verkehr",
  title: "Mit dem Taxi zum Flughafen", title_ar: "بالتاكسي إلى المطار",
  setting_ar: "الساعة الرابعة صباحاً. السيدة سلوى تأخذ تاكسي إلى مطار دوسلدورف مع حقيبتين.",
  speakers: { A: { name: "Herr Yilmaz", role: "سائق تاكسي", g: "m" }, B: { name: "Frau Salwa", role: "راكبة", g: "f" } },
  lines: [
    ["A", "Guten Morgen! | Wohin soll es gehen?", "صباح الخير! | إلى أين؟"],
    ["B", "Guten Morgen. | Zum Flughafen Düsseldorf, Terminal B, bitte.", "صباح الخير. | إلى مطار دوسلدورف، الصالة B من فضلك."],
    ["A", "Gern. | Ich lege die Koffer in den Kofferraum.", "بكل سرور. | سأضع الحقائب في صندوق السيارة."],
    ["B", "Danke. | Wie lange brauchen wir ungefähr?", "شكراً. | كم نحتاج من الوقت تقريباً؟"],
    ["A", "Um diese Zeit ist wenig Verkehr. | Ich denke, vierzig Minuten.", "في هذا الوقت حركة السير قليلة. | أظن أربعين دقيقة."],
    ["B", "Und was kostet die Fahrt ungefähr?", "وكم تكلّف الرحلة تقريباً؟"],
    ["A", "Etwa fünfundachtzig Euro, je nach Strecke. | Der Preis steht auf dem Taxameter.", "حوالي خمسة وثمانين يورو، حسب الطريق. | السعر يظهر على العدّاد."],
    ["B", "Kann ich mit Karte bezahlen?", "هل أستطيع الدفع بالبطاقة؟"],
    ["A", "Ja, mit Karte oder bar, wie Sie möchten.", "نعم، بالبطاقة أو نقداً، كما تحبين."],
    ["B", "Könnten Sie die Heizung etwas wärmer machen? | Mir ist ein bisschen kalt.", "هل يمكنك أن ترفع التدفئة قليلاً؟ | أشعر ببعض البرد."],
    ["A", "Natürlich. | Fliegen Sie in den Urlaub?", "طبعاً. | هل تسافرين في عطلة؟"],
    ["B", "Nein, ich besuche meine Eltern in Amman. | Ich habe sie drei Jahre nicht gesehen.", "لا، أزور أهلي في عمّان. | لم أرهم منذ ثلاث سنوات."],
    ["A", "Oh, dann freuen sie sich bestimmt sehr.", "أوه، إذن سيفرحون كثيراً بالتأكيد."],
    ["B", "Ja, und ich freue mich auch sehr. | Meine Mutter kocht schon seit Tagen.", "نعم، وأنا أيضاً فرحانة جداً. | أمي تطبخ منذ أيام."],
    ["A", "So, wir sind da, Terminal B. | Das macht zweiundachtzig Euro sechzig.", "ها قد وصلنا، الصالة B. | المجموع اثنان وثمانون يورو وستون."],
    ["B", "Hier ist meine Karte. | Machen Sie bitte neunzig, und ich brauche eine Quittung.", "هذه بطاقتي. | اجعلها تسعين من فضلك، وأحتاج وصلاً."],
    ["A", "Vielen Dank! | Hier ist Ihre Quittung. | Guten Flug und schöne Zeit mit Ihrer Familie!", "شكراً جزيلاً! | هذا وصلك. | رحلة موفقة ووقتاً جميلاً مع عائلتك!"]
  ],
  phrases: [
    ["Wohin soll es gehen?", "إلى أين؟"],
    ["Wie lange brauchen wir?", "كم نحتاج من الوقت؟"],
    ["je nach Strecke", "حسب الطريق"],
    ["Mir ist kalt", "أشعر بالبرد"],
    ["Wir sind da", "وصلنا"],
    ["Ich brauche eine Quittung", "أحتاج وصلاً"],
    ["Guten Flug!", "رحلة موفقة!"]
  ],
  vocab: [
    ["der Flughafen", "المطار"],
    ["der Kofferraum", "صندوق السيارة"],
    ["der Verkehr", "حركة السير"],
    ["das Taxameter", "عدّاد التاكسي"],
    ["die Heizung", "التدفئة"],
    ["der Koffer, -", "الحقيبة"]
  ],
  tip: "سعر التاكسي في ألمانيا محدد بتعرفة رسمية ويظهر على العدّاد. يمكنك أن تطلب تقديراً قبل الرحلة. البقشيش يُقال شفهياً كما في المطعم: «Machen Sie neunzig».",
  quiz: [
    { q: "Wohin fährt Frau Salwa?", qa: "إلى أين تذهب؟", o: ["Zum Hauptbahnhof", "Zum Flughafen, Terminal B", "Zum Hotel"], a: 1, e: "هذا ما قالته." },
    { q: "Wie lange dauert die Fahrt ungefähr?", qa: "كم تستغرق الرحلة؟", o: ["20 Minuten", "40 Minuten", "1 Stunde"], a: 1, e: "«vierzig Minuten»." },
    { q: "Wen besucht sie?", qa: "من تزور؟", o: ["Ihre Schwester", "Ihre Eltern", "Ihre Freundin"], a: 1, e: "في عمّان." },
    { q: "Wie viel bezahlt sie insgesamt?", qa: "كم تدفع في المجموع؟", o: ["82,60 €", "90 €", "85 €"], a: 1, e: "«Machen Sie bitte neunzig»." },
    { q: "Ergänzen Sie: „Wohin soll es …?“", qa: "أكمل سؤال السائق", t: 1, a: ["gehen"], s: "Wohin soll es gehen?", e: "= إلى أين؟" }
  ]
},
{
  id: "top21", col: "top", level: 1, topic: "reise",
  title: "Im Hotel einchecken", title_ar: "تسجيل الدخول في الفندق",
  setting_ar: "السيد وائل وزوجته يصلان مساءً إلى فندق في هامبورغ لعطلة نهاية أسبوع قصيرة.",
  speakers: { A: { name: "Frau Berger", role: "موظفة الاستقبال", g: "f" }, B: { name: "Herr Wael", role: "ضيف", g: "m" } },
  lines: [
    ["A", "Guten Abend und herzlich willkommen! | Wie kann ich Ihnen helfen?", "مساء الخير وأهلاً وسهلاً! | كيف أساعدك؟"],
    ["B", "Guten Abend. | Wir haben ein Doppelzimmer für zwei Nächte reserviert, auf den Namen Wael Nasser.", "مساء الخير. | حجزنا غرفة مزدوجة لليلتين باسم وائل ناصر."],
    ["A", "Einen Moment bitte. | Ja, hier habe ich Ihre Reservierung. | Darf ich bitte Ihren Ausweis sehen?", "لحظة من فضلك. | نعم، هذا حجزك. | هل أستطيع رؤية بطاقتك الشخصية من فضلك؟"],
    ["B", "Hier, bitte. | Ist das Frühstück inklusive?", "تفضلي. | هل الفطور مشمول؟"],
    ["A", "Ja, das Frühstück ist im Preis enthalten. | Es gibt Frühstück von halb sieben bis zehn Uhr im Erdgeschoss.", "نعم، الفطور مشمول في السعر. | الفطور من السادسة والنصف حتى العاشرة في الطابق الأرضي."],
    ["B", "Gibt es WLAN im Zimmer?", "هل يوجد واي فاي في الغرفة؟"],
    ["A", "Ja, das Passwort steht auf Ihrer Schlüsselkarte. | Sie haben Zimmer 312 im dritten Stock. | Der Aufzug ist gleich links.", "نعم، كلمة السر مكتوبة على بطاقة المفتاح. | غرفتكم 312 في الطابق الثالث. | المصعد على اليسار مباشرة."],
    ["B", "Danke. | Bis wann müssen wir am Sonntag auschecken?", "شكراً. | حتى متى يجب أن نغادر يوم الأحد؟"],
    ["A", "Bis elf Uhr. | Wenn Sie möchten, können Sie Ihr Gepäck danach noch hier lassen.", "حتى الحادية عشرة. | إن أردتم تستطيعون ترك أمتعتكم هنا بعد ذلك."],
    ["B", "Sehr gut, unser Zug fährt erst am Nachmittag. | Können Sie uns ein Restaurant in der Nähe empfehlen?", "ممتاز، قطارنا يغادر بعد الظهر. | هل تنصحيننا بمطعم قريب؟"],
    ["A", "Gern. | Zwei Straßen weiter gibt es ein gutes libanesisches Restaurant, und am Hafen gibt es frischen Fisch.", "بكل سرور. | بعد شارعين يوجد مطعم لبناني جيد، وعند الميناء يوجد سمك طازج."],
    ["B", "Libanesisch klingt gut! | Vielen Dank.", "اللبناني يبدو جيداً! | شكراً جزيلاً."],
    ["A", "Gern geschehen. | Einen schönen Aufenthalt in Hamburg!", "عفواً. | إقامة سعيدة في هامبورغ!"]
  ],
  phrases: [
    ["Wir haben … reserviert", "حجزنا …"],
    ["auf den Namen …", "باسم …"],
    ["Ist das Frühstück inklusive?", "هل الفطور مشمول؟"],
    ["im Preis enthalten", "مشمول في السعر"],
    ["Bis wann müssen wir auschecken?", "حتى متى يجب أن نغادر؟"],
    ["Können Sie … empfehlen?", "هل تنصح بـ …؟"],
    ["Einen schönen Aufenthalt!", "إقامة سعيدة!"]
  ],
  vocab: [
    ["das Doppelzimmer", "الغرفة المزدوجة"],
    ["die Reservierung", "الحجز"],
    ["das Erdgeschoss", "الطابق الأرضي"],
    ["die Schlüsselkarte", "بطاقة المفتاح"],
    ["der Stock", "الطابق"],
    ["der Aufzug", "المصعد"],
    ["das Gepäck", "الأمتعة"]
  ],
  tip: "في الفنادق الألمانية يُطلب عادةً إظهار الهوية عند الوصول. اسأل عن وقت الفطور ووقت المغادرة (Check-out) وكلمة سر الواي فاي. معظم الفنادق تحفظ أمتعتك مجاناً بعد المغادرة.",
  quiz: [
    { q: "Wie viele Nächte bleibt Herr Wael?", qa: "كم ليلة يبقى؟", o: ["Eine", "Zwei", "Drei"], a: 1, e: "«für zwei Nächte»." },
    { q: "Wo steht das WLAN-Passwort?", qa: "أين كلمة سر الواي فاي؟", o: ["An der Tür", "Auf der Schlüsselkarte", "Im Frühstücksraum"], a: 1, e: "هذا ما قالته." },
    { q: "Bis wann muss er auschecken?", qa: "حتى متى يجب أن يغادر؟", o: ["10 Uhr", "11 Uhr", "12 Uhr"], a: 1, e: "«Bis elf Uhr»." },
    { q: "Welches Restaurant gefällt ihm?", qa: "أيّ مطعم أعجبه؟", o: ["Das Fischrestaurant", "Das libanesische Restaurant", "Das Hotelrestaurant"], a: 1, e: "«Libanesisch klingt gut»." },
    { q: "Ergänzen Sie: „Ist das Frühstück …?“ (= im Preis)", qa: "أكمل", t: 1, a: ["inklusive", "inbegriffen"], s: "Ist das Frühstück inklusive?", e: "= مشمول." }
  ]
},
{
  id: "top22", col: "top", level: 2, topic: "reise",
  title: "Problem im Hotelzimmer", title_ar: "مشكلة في غرفة الفندق",
  setting_ar: "بعد ساعة من الوصول تتصل السيدة أمل بالاستقبال: الغرفة باردة والدش لا يعطي ماءً ساخناً، والغرفة تطل على شارع صاخب.",
  speakers: { A: { name: "Frau Amal", role: "ضيفة", g: "f" }, B: { name: "Herr Seidel", role: "موظف الاستقبال", g: "m" } },
  lines: [
    ["A", "Hallo, hier ist Amal Khoury aus Zimmer 214. | Leider gibt es ein paar Probleme mit dem Zimmer.", "ألو، معك أمل خوري من الغرفة 214. | للأسف هناك بعض المشاكل في الغرفة."],
    ["B", "Oh, das tut mir leid. | Was ist denn passiert?", "أوه، آسف لذلك. | ماذا حدث؟"],
    ["A", "Die Heizung funktioniert nicht, es ist ziemlich kalt. | Und aus der Dusche kommt nur kaltes Wasser.", "التدفئة لا تعمل، والجو بارد نوعاً ما. | ومن الدش يخرج ماء بارد فقط."],
    ["B", "Haben Sie das Ventil an der Heizung schon auf fünf gedreht?", "هل أدرتِ صمام التدفئة إلى خمسة؟"],
    ["A", "Ja, aber sie bleibt trotzdem kalt. | Außerdem ist das Zimmer zur Straße, und es ist sehr laut.", "نعم، لكنها تبقى باردة مع ذلك. | بالإضافة إلى ذلك الغرفة على الشارع وهي صاخبة جداً."],
    ["B", "Ich schicke sofort unseren Haustechniker. | Oder möchten Sie lieber ein anderes Zimmer?", "سأرسل فوراً فنيّ الفندق. | أم تفضّلين غرفة أخرى؟"],
    ["A", "Lieber ein anderes Zimmer, wenn möglich zum Hof. | Ich muss morgen früh aufstehen und brauche Ruhe.", "أفضّل غرفة أخرى، إن أمكن على الفناء. | يجب أن أستيقظ باكراً غداً وأحتاج الهدوء."],
    ["B", "Ich schaue nach. | Ja, Zimmer 305 ist frei, es liegt ruhig zum Innenhof. | Als Entschuldigung bekommen Sie morgen das Frühstück kostenlos.", "سأتحقق. | نعم، الغرفة 305 شاغرة، وهي هادئة على الفناء الداخلي. | واعتذاراً تحصلين غداً على الفطور مجاناً."],
    ["A", "Das ist sehr freundlich, danke. | Soll ich die Schlüsselkarte an der Rezeption tauschen?", "هذا لطيف جداً، شكراً. | هل أبدّل بطاقة المفتاح عند الاستقبال؟"],
    ["B", "Ja, bitte kommen Sie mit Ihrem Gepäck nach unten. | Oder soll ich jemanden schicken, der Ihnen tragen hilft?", "نعم، انزلي من فضلك مع أمتعتك. | أم أرسل أحداً يساعدك في الحمل؟"],
    ["A", "Nicht nötig, ich habe nur einen kleinen Koffer. | Ich komme in fünf Minuten.", "لا حاجة، معي حقيبة صغيرة فقط. | سآتي بعد خمس دقائق."],
    ["B", "Prima, bis gleich. | Und noch einmal Entschuldigung für die Unannehmlichkeiten.", "ممتاز، إلى اللقاء بعد قليل. | وأعتذر مرة أخرى عن الإزعاج."]
  ],
  phrases: [
    ["Leider gibt es ein Problem mit …", "للأسف هناك مشكلة في …"],
    ["Was ist denn passiert?", "ماذا حدث؟"],
    ["… funktioniert nicht", "… لا يعمل"],
    ["Ich brauche Ruhe", "أحتاج الهدوء"],
    ["wenn möglich", "إن أمكن"],
    ["Nicht nötig", "لا حاجة"],
    ["Entschuldigung für die Unannehmlichkeiten", "آسف على الإزعاج"]
  ],
  vocab: [
    ["die Dusche", "الدش"],
    ["das Ventil", "الصمام"],
    ["der Haustechniker", "فنّي المبنى"],
    ["der Innenhof / der Hof", "الفناء الداخلي"],
    ["die Rezeption", "الاستقبال"],
    ["laut / ruhig", "صاخب / هادئ"],
    ["die Unannehmlichkeit, -en", "الإزعاج"]
  ],
  tip: "اشتكِ فوراً عند الاستقبال وليس عند المغادرة، فهكذا يستطيع الفندق إصلاح المشكلة أو تغيير الغرفة. اشرح المشكلة بجملتين وقل ما تريد: «Ich möchte lieber ein anderes Zimmer».",
  quiz: [
    { q: "Was funktioniert nicht?", qa: "ماذا لا يعمل؟", o: ["Der Fernseher", "Die Heizung und das warme Wasser", "Das WLAN"], a: 1, e: "هذا ما قالته." },
    { q: "Warum ist das Zimmer laut?", qa: "لماذا الغرفة صاخبة؟", o: ["Wegen einer Party", "Es liegt zur Straße", "Wegen Bauarbeiten"], a: 1, e: "«zur Straße»." },
    { q: "Welches Zimmer bekommt sie?", qa: "أيّ غرفة تأخذ؟", o: ["214", "305", "312"], a: 1, e: "«Zimmer 305 ist frei»." },
    { q: "Was bekommt sie als Entschuldigung?", qa: "ماذا تأخذ اعتذاراً؟", o: ["Eine Nacht gratis", "Das Frühstück kostenlos", "Einen Gutschein"], a: 1, e: "هذا ما قاله." },
    { q: "Ergänzen Sie: „Die Heizung … nicht.“", qa: "أكمل", t: 1, a: ["funktioniert", "geht"], s: "Die Heizung funktioniert nicht.", e: "= لا تعمل." }
  ]
},
{
  id: "top23", col: "top", level: 2, topic: "reise",
  title: "Am Flughafen: Check-in und Gepäck", title_ar: "في المطار: تسجيل الوصول والأمتعة",
  setting_ar: "السيد معاذ في مطار دوسلدورف عند مكتب تسليم الحقائب. حقيبته أثقل من المسموح.",
  speakers: { A: { name: "Frau Wolff", role: "موظفة شركة الطيران", g: "f" }, B: { name: "Herr Muath", role: "مسافر", g: "m" } },
  lines: [
    ["A", "Guten Morgen. | Ihren Reisepass und Ihre Bordkarte, bitte.", "صباح الخير. | جواز سفرك وبطاقة الصعود من فضلك."],
    ["B", "Guten Morgen, hier bitte. | Ich habe schon online eingecheckt.", "صباح الخير، تفضلي. | سجّلت الوصول أونلاين مسبقاً."],
    ["A", "Sehr gut. | Möchten Sie einen Koffer aufgeben?", "جيد جداً. | هل تريد تسليم حقيبة؟"],
    ["B", "Ja, diesen hier.", "نعم، هذه."],
    ["A", "Bitte stellen Sie ihn auf das Band. | Oh, der Koffer wiegt sechsundzwanzig Kilo. | Erlaubt sind dreiundzwanzig.", "ضعها على الحزام من فضلك. | أوه، الحقيبة تزن ستة وعشرين كيلو. | المسموح ثلاثة وعشرون."],
    ["B", "Was kostet das Übergepäck?", "كم تكلفة الوزن الزائد؟"],
    ["A", "Das wären fünfzig Euro. | Sie können aber auch etwas in Ihr Handgepäck umpacken.", "ستكون خمسين يورو. | لكنك تستطيع أيضاً نقل بعض الأغراض إلى حقيبة اليد."],
    ["B", "Dann packe ich lieber um. | Wie schwer darf das Handgepäck sein?", "إذن أفضّل أن أعيد الترتيب. | كم يجب أن يكون وزن حقيبة اليد على الأكثر؟"],
    ["A", "Acht Kilo. | Aber bitte keine Flüssigkeiten über hundert Milliliter ins Handgepäck.", "ثمانية كيلو. | لكن من فضلك لا سوائل أكثر من مئة مليلتر في حقيبة اليد."],
    ["B", "Verstanden, ich nehme nur Bücher und Schuhe raus.", "فهمت، سأُخرج الكتب والأحذية فقط."],
    ["A", "So, jetzt sind es zweiundzwanzig Kilo, perfekt. | Hier ist Ihr Gepäckschein.", "تفضل، الآن اثنان وعشرون كيلو، ممتاز. | هذا إيصال الأمتعة."],
    ["B", "Danke. | Von welchem Gate fliegt mein Flugzeug ab?", "شكراً. | من أيّ بوابة تقلع طائرتي؟"],
    ["A", "Von Gate B12. | Boarding ist um neun Uhr fünfzehn. | Bitte gehen Sie rechtzeitig durch die Sicherheitskontrolle.", "من البوابة B12. | الصعود الساعة التاسعة والربع. | من فضلك مرّ في الوقت المناسب من التفتيش الأمني."],
    ["B", "Mache ich. | Vielen Dank für Ihre Hilfe!", "سأفعل. | شكراً جزيلاً على مساعدتك!"]
  ],
  phrases: [
    ["Möchten Sie einen Koffer aufgeben?", "هل تريد تسليم حقيبة؟"],
    ["Erlaubt sind …", "المسموح …"],
    ["Was kostet das Übergepäck?", "كم تكلفة الوزن الزائد؟"],
    ["Ich packe lieber um", "أفضّل أن أعيد الترتيب"],
    ["Von welchem Gate …?", "من أيّ بوابة …؟"],
    ["rechtzeitig", "في الوقت المناسب"]
  ],
  vocab: [
    ["die Bordkarte", "بطاقة الصعود"],
    ["aufgeben", "يسلّم (حقيبة)"],
    ["das Band", "الحزام الناقل"],
    ["das Übergepäck", "الوزن الزائد"],
    ["das Handgepäck", "حقيبة اليد"],
    ["die Flüssigkeit, -en", "السائل"],
    ["die Sicherheitskontrolle", "التفتيش الأمني"]
  ],
  tip: "الوزن المسموح يختلف حسب شركة الطيران والتذكرة؛ تأكّد قبل السفر. وزن حقيبتك في البيت. السوائل في حقيبة اليد حتى 100 مل في كيس شفاف (القواعد قد تتغيّر حسب المطار).",
  quiz: [
    { q: "Wie schwer ist der Koffer zuerst?", qa: "كم وزن الحقيبة في البداية؟", o: ["23 kg", "26 kg", "22 kg"], a: 1, e: "«sechsundzwanzig Kilo»." },
    { q: "Was macht Herr Muath?", qa: "ماذا يفعل معاذ؟", o: ["Er zahlt 50 €", "Er packt um", "Er lässt den Koffer da"], a: 1, e: "«Dann packe ich lieber um»." },
    { q: "Was darf nicht ins Handgepäck?", qa: "ماذا لا يُسمح في حقيبة اليد؟", o: ["Bücher", "Flüssigkeiten über 100 ml", "Schuhe"], a: 1, e: "هذا ما قالته." },
    { q: "Wann ist Boarding?", qa: "متى الصعود؟", o: ["9:00", "9:15", "9:50"], a: 1, e: "«neun Uhr fünfzehn»." },
    { q: "Wie heißt das Gepäck, das man mit ins Flugzeug nimmt? (ein Wort)", qa: "ما اسم حقيبة اليد؟", t: 1, a: ["handgepäck", "das handgepäck", "handgepaeck"], s: "das Handgepäck", e: "Hand + Gepäck." }
  ]
},
{
  id: "top24", col: "top", level: 2, topic: "reise",
  title: "Urlaub planen im Reisebüro", title_ar: "التخطيط لعطلة في مكتب السفر",
  setting_ar: "عائلة السيد خالد تريد قضاء عطلة صيفية بميزانية محدودة. يذهب إلى مكتب سفر ليستشير.",
  speakers: { A: { name: "Frau Engel", role: "موظفة مكتب السفر", g: "f" }, B: { name: "Herr Khaled", role: "أب لعائلة", g: "m" } },
  lines: [
    ["A", "Guten Tag, nehmen Sie doch Platz. | Wohin soll die Reise gehen?", "نهارك سعيد، تفضل اجلس. | إلى أين تريد السفر؟"],
    ["B", "Danke. | Wir möchten im Sommer eine Woche Urlaub am Meer machen. | Wir sind zwei Erwachsene und drei Kinder.", "شكراً. | نريد قضاء أسبوع عطلة على البحر في الصيف. | نحن شخصان بالغان وثلاثة أطفال."],
    ["A", "Schön! | Wie viel möchten Sie ungefähr ausgeben?", "جميل! | كم تريد أن تصرف تقريباً؟"],
    ["B", "Höchstens zweitausend Euro für alles. | Fliegen ist für uns zu teuer.", "ألفي يورو على الأكثر لكل شيء. | الطيران غالٍ جداً بالنسبة لنا."],
    ["A", "Dann wäre die Nordsee oder die Ostsee eine gute Idee. | Mit dem Auto oder dem Zug ist man in ein paar Stunden da.", "إذن بحر الشمال أو بحر البلطيق فكرة جيدة. | بالسيارة أو القطار تصل خلال بضع ساعات."],
    ["B", "Ist es dort im Sommer warm genug zum Baden?", "هل الجو هناك دافئ بما يكفي للسباحة في الصيف؟"],
    ["A", "Meistens schon, aber das Wetter kann wechseln. | Nehmen Sie auf jeden Fall auch Regenjacken mit.", "غالباً نعم، لكن الطقس قد يتغيّر. | خذوا بالتأكيد سترات مطر أيضاً."],
    ["B", "Was empfehlen Sie: Hotel oder Ferienwohnung?", "بماذا تنصحين: فندق أم شقة عطلة؟"],
    ["A", "Mit drei Kindern ist eine Ferienwohnung meistens günstiger. | Dann können Sie auch selbst kochen. | Hier habe ich eine Wohnung auf der Insel Norderney, fünf Minuten zum Strand.", "مع ثلاثة أطفال شقة العطلة أرخص غالباً. | وتستطيعون أيضاً الطبخ بأنفسكم. | عندي هنا شقة على جزيرة نوردرناي، خمس دقائق من الشاطئ."],
    ["B", "Was kostet sie für eine Woche?", "كم سعرها للأسبوع؟"],
    ["A", "Neunhundertachtzig Euro, plus Endreinigung und Kurtaxe. | Dazu kommen die Fähre und die Anreise.", "تسعمئة وثمانون يورو، زائد التنظيف النهائي وضريبة المنتجع. | ويضاف إليها العبّارة والسفر إليها."],
    ["B", "Das passt in unser Budget. | Kann man kostenlos stornieren?", "هذا يناسب ميزانيتنا. | هل يمكن الإلغاء مجاناً؟"],
    ["A", "Bis vier Wochen vor der Anreise ja. | Danach kostet es fünfzig Prozent. | Ich empfehle Ihnen eine Reiserücktrittsversicherung.", "حتى أربعة أسابيع قبل الوصول نعم. | بعد ذلك يكلّف خمسين بالمئة. | أنصحك بتأمين إلغاء السفر."],
    ["B", "Ich bespreche das heute Abend mit meiner Frau und rufe Sie morgen an.", "سأناقش ذلك الليلة مع زوجتي وأتصل بك غداً."],
    ["A", "Sehr gern, ich reserviere die Wohnung bis morgen Mittag für Sie.", "بكل سرور، سأحجز لك الشقة مبدئياً حتى ظهر الغد."]
  ],
  phrases: [
    ["Wohin soll die Reise gehen?", "إلى أين تريد السفر؟"],
    ["Wie viel möchten Sie ausgeben?", "كم تريد أن تصرف؟"],
    ["höchstens", "على الأكثر"],
    ["auf jeden Fall", "بالتأكيد"],
    ["Das passt in unser Budget", "هذا يناسب ميزانيتنا"],
    ["Kann man kostenlos stornieren?", "هل يمكن الإلغاء مجاناً؟"],
    ["Ich bespreche das mit …", "سأناقش ذلك مع …"]
  ],
  vocab: [
    ["das Reisebüro", "مكتب السفر"],
    ["das Meer", "البحر"],
    ["die Ferienwohnung", "شقة العطلة"],
    ["der Strand", "الشاطئ"],
    ["die Endreinigung", "التنظيف النهائي"],
    ["die Kurtaxe", "ضريبة المنتجع"],
    ["die Fähre", "العبّارة"],
    ["stornieren", "يلغي (حجزاً)"]
  ],
  tip: "في شقق العطلة اقرأ «Nebenkosten»: التنظيف النهائي، ضريبة المنتجع، أغطية الأسرّة. وانتبه لشروط الإلغاء. إذا كنت تتلقى مساعدات من الجوب سنتر، أبلغ عن غيابك قبل السفر.",
  quiz: [
    { q: "Wie viele Personen fahren in den Urlaub?", qa: "كم شخصاً يسافر؟", o: ["Vier", "Fünf", "Drei"], a: 1, e: "شخصان بالغان وثلاثة أطفال." },
    { q: "Was ist das Budget?", qa: "ما الميزانية؟", o: ["980 €", "Höchstens 2000 €", "5000 €"], a: 1, e: "هذا ما قاله." },
    { q: "Was empfiehlt die Frau für Familien?", qa: "ماذا تنصح للعائلات؟", o: ["Ein Hotel", "Eine Ferienwohnung", "Einen Campingplatz"], a: 1, e: "أرخص مع الأطفال." },
    { q: "Bis wann kann man kostenlos stornieren?", qa: "حتى متى الإلغاء مجاني؟", o: ["Bis einen Tag vorher", "Bis vier Wochen vor der Anreise", "Gar nicht"], a: 1, e: "هذا ما قالته." },
    { q: "Ergänzen Sie: „Kann man kostenlos …?“ (= die Buchung absagen)", qa: "أكمل", t: 1, a: ["stornieren"], s: "Kann man kostenlos stornieren?", e: "= يلغي حجزاً." }
  ]
},
{
  id: "top25", col: "top", level: 2, topic: "verkehr",
  title: "In der Autowerkstatt", title_ar: "في ورشة السيارات",
  setting_ar: "السيد إبراهيم يسمع صوتاً غريباً عند الفرملة. يأخذ سيارته إلى ورشة في فيزل.",
  speakers: { A: { name: "Herr Brinkmann", role: "ميكانيكي", g: "m" }, B: { name: "Herr Ibrahim", role: "صاحب السيارة", g: "m" } },
  lines: [
    ["A", "Moin! | Was kann ich für Sie tun?", "أهلاً! | ماذا أستطيع أن أفعل لك؟"],
    ["B", "Guten Tag. | Wenn ich bremse, quietscht es vorne rechts ganz laut.", "نهارك سعيد. | عندما أفرمل يصدر صوت صرير عالٍ من الأمام على اليمين."],
    ["A", "Seit wann haben Sie das?", "منذ متى لديك ذلك؟"],
    ["B", "Seit ungefähr einer Woche. | Und das Lenkrad zittert ein bisschen beim Bremsen.", "منذ أسبوع تقريباً. | والمقود يرتجف قليلاً عند الفرملة."],
    ["A", "Das klingt nach Bremsbelägen und vielleicht nach den Bremsscheiben. | Damit sollten Sie nicht mehr lange fahren.", "يبدو أنها فحمات الفرامل وربما أقراص الفرامل. | لا يجب أن تقود بها طويلاً."],
    ["B", "Können Sie heute noch nachschauen?", "هل تستطيع أن تفحصها اليوم؟"],
    ["A", "Heute ist es voll, aber morgen früh um acht geht es. | Können Sie das Auto da lassen?", "اليوم مزدحم، لكن غداً الساعة الثامنة صباحاً ممكن. | هل تستطيع ترك السيارة هنا؟"],
    ["B", "Ja, ich fahre mit dem Bus zur Arbeit. | Was kostet die Reparatur ungefähr?", "نعم، سأذهب إلى العمل بالباص. | كم تكلّف التصليح تقريباً؟"],
    ["A", "Nur Beläge vorne etwa hundertfünfzig Euro. | Mit Scheiben ungefähr dreihundertfünfzig, inklusive Arbeit. | Ich rufe Sie vorher an, bevor wir etwas machen.", "الفحمات الأمامية فقط حوالي مئة وخمسين يورو. | مع الأقراص حوالي ثلاثمئة وخمسين، شاملة العمل. | سأتصل بك قبل أن نفعل أي شيء."],
    ["B", "Danke, das ist mir wichtig. | Ich möchte keine Überraschungen auf der Rechnung.", "شكراً، هذا مهم لي. | لا أريد مفاجآت في الفاتورة."],
    ["A", "Verstehe ich. | Wann ist eigentlich die nächste Hauptuntersuchung fällig?", "أفهم ذلك. | بالمناسبة متى موعد الفحص الدوري القادم؟"],
    ["B", "Im März, glaube ich.", "في آذار على ما أظن."],
    ["A", "Dann können wir das zusammen machen, wenn Sie möchten. | Schreiben Sie mir bitte Ihre Handynummer auf.", "إذن نستطيع فعل ذلك معاً إن أردت. | اكتب لي رقم هاتفك من فضلك."],
    ["B", "Hier. | Und der Schlüssel. | Bis morgen!", "تفضل. | وهذا المفتاح. | إلى الغد!"]
  ],
  phrases: [
    ["Wenn ich bremse, …", "عندما أفرمل …"],
    ["Seit wann haben Sie das?", "منذ متى لديك ذلك؟"],
    ["Das klingt nach …", "يبدو أنه …"],
    ["Können Sie heute noch nachschauen?", "هل تستطيع الفحص اليوم؟"],
    ["Ich rufe Sie vorher an", "سأتصل بك قبلها"],
    ["keine Überraschungen auf der Rechnung", "لا مفاجآت في الفاتورة"]
  ],
  vocab: [
    ["die Werkstatt", "الورشة"],
    ["bremsen", "يفرمل"],
    ["quietschen", "يصرّ (صوت)"],
    ["das Lenkrad", "المقود"],
    ["der Bremsbelag, -beläge", "فحمة الفرامل"],
    ["die Bremsscheibe, -n", "قرص الفرامل"],
    ["die Hauptuntersuchung (HU)", "الفحص الدوري للسيارة (TÜV)"]
  ],
  tip: "اطلب دائماً تقدير السعر (Kostenvoranschlag) قبل التصليح، وقل: «Bitte rufen Sie mich an, bevor Sie etwas reparieren». في شمال ألمانيا «Moin» تحية شائعة في كل وقت.",
  quiz: [
    { q: "Was hört Herr Ibrahim beim Bremsen?", qa: "ماذا يسمع عند الفرملة؟", o: ["Ein Klopfen hinten", "Ein Quietschen vorne rechts", "Nichts"], a: 1, e: "هذا ما قاله." },
    { q: "Wann kann der Mechaniker das Auto ansehen?", qa: "متى يفحص الميكانيكي السيارة؟", o: ["Heute", "Morgen um acht", "Nächste Woche"], a: 1, e: "اليوم مزدحم." },
    { q: "Wie kommt Herr Ibrahim zur Arbeit?", qa: "كيف يذهب إلى العمل؟", o: ["Mit dem Fahrrad", "Mit dem Bus", "Mit einem Leihwagen"], a: 1, e: "هذا ما قاله." },
    { q: "Was ist ihm wichtig?", qa: "ما المهم بالنسبة له؟", o: ["Schnelle Reparatur", "Keine Überraschungen auf der Rechnung", "Ein neues Auto"], a: 1, e: "هذا ما قاله." },
    { q: "Ergänzen Sie: „… wann haben Sie das?“", qa: "أكمل", t: 1, a: ["seit"], s: "Seit wann haben Sie das?", e: "= منذ متى." }
  ]
},
{
  id: "top26", col: "top", level: 1, topic: "service",
  title: "Bei der Post: Ein Paket verschicken", title_ar: "في البريد: إرسال طرد",
  setting_ar: "السيدة رهف تريد إرسال طرد صغير إلى أختها في هولندا، ورسالة مسجّلة إلى مكتب.",
  speakers: { A: { name: "Herr Schulte", role: "موظف في فرع البريد", g: "m" }, B: { name: "Frau Rahaf", role: "زبونة", g: "f" } },
  lines: [
    ["A", "Der Nächste, bitte. | Guten Tag!", "التالي من فضلك. | نهارك سعيد!"],
    ["B", "Guten Tag. | Ich möchte dieses Paket in die Niederlande schicken.", "نهارك سعيد. | أريد إرسال هذا الطرد إلى هولندا."],
    ["A", "Stellen Sie es bitte auf die Waage. | Zwei Komma vier Kilo. | Das kostet als Paket ins Ausland siebzehn Euro neunundneunzig.", "ضعيه على الميزان من فضلك. | اثنان فاصلة أربعة كيلو. | كطرد إلى الخارج يكلّف سبعة عشر يورو وتسعة وتسعين."],
    ["B", "Gibt es auch etwas Günstigeres?", "هل يوجد شيء أرخص؟"],
    ["A", "Ein Päckchen wäre billiger, aber das geht nur bis zwei Kilo und ist nicht versichert.", "الطرد الصغير أرخص، لكنه حتى كيلوين فقط وليس مؤمّناً."],
    ["B", "Dann nehme ich das Paket. | Ist da eine Sendungsnummer dabei?", "إذن آخذ الطرد العادي. | هل معه رقم تتبّع؟"],
    ["A", "Ja, Sie bekommen die Sendungsverfolgung auf dem Beleg. | Haben Sie das Formular für den Zoll ausgefüllt?", "نعم، تحصلين على رقم التتبّع في الإيصال. | هل ملأتِ استمارة الجمارك؟"],
    ["B", "Brauche ich das für die Niederlande?", "هل أحتاجها لهولندا؟"],
    ["A", "Nein, innerhalb der EU nicht. | Nur für Länder außerhalb der EU.", "لا، داخل الاتحاد الأوروبي لا. | فقط للدول خارج الاتحاد."],
    ["B", "Gut. | Dann habe ich noch diesen Brief. | Ich möchte ihn als Einschreiben schicken.", "جيد. | ثم عندي هذه الرسالة أيضاً. | أريد إرسالها بالبريد المسجّل."],
    ["A", "Mit Rückschein oder ohne?", "مع إشعار استلام أم بدون؟"],
    ["B", "Was ist ein Rückschein?", "ما هو إشعار الاستلام؟"],
    ["A", "Dann bekommen Sie eine Karte mit der Unterschrift des Empfängers zurück. | So können Sie beweisen, dass der Brief angekommen ist.", "عندها تحصلين على بطاقة عليها توقيع المستلم. | وهكذا تستطيعين إثبات أن الرسالة وصلت."],
    ["B", "Das ist wichtig, der Brief geht an meinen Vermieter. | Also bitte mit Rückschein.", "هذا مهم، الرسالة لمالك الشقة. | إذن مع إشعار الاستلام من فضلك."],
    ["A", "Zusammen macht das sechsundzwanzig Euro neunundachtzig. | Hier sind Ihre Belege, bitte gut aufheben.", "المجموع ستة وعشرون يورو وتسعة وثمانون. | هذه إيصالاتك، احتفظي بها جيداً من فضلك."]
  ],
  phrases: [
    ["Ich möchte … schicken", "أريد إرسال …"],
    ["Gibt es etwas Günstigeres?", "هل يوجد شيء أرخص؟"],
    ["ins Ausland", "إلى الخارج"],
    ["innerhalb / außerhalb der EU", "داخل / خارج الاتحاد الأوروبي"],
    ["als Einschreiben", "بالبريد المسجّل"],
    ["Bitte gut aufheben", "احتفظ به جيداً"]
  ],
  vocab: [
    ["das Paket, -e", "الطرد"],
    ["das Päckchen", "الطرد الصغير"],
    ["die Waage", "الميزان"],
    ["die Sendungsnummer / Sendungsverfolgung", "رقم التتبع / التتبع"],
    ["der Zoll", "الجمارك"],
    ["das Einschreiben", "البريد المسجّل"],
    ["der Rückschein", "إشعار الاستلام"],
    ["der Empfänger", "المستلم"]
  ],
  tip: "للرسائل المهمة (إلغاء عقد، اعتراض، رسالة للمالك) استعمل «Einschreiben mit Rückschein» واحتفظ بالإيصال ونسخة من الرسالة. الأسعار تتغيّر؛ تحقّق منها على موقع البريد.",
  quiz: [
    { q: "Wohin schickt Frau Rahaf das Paket?", qa: "إلى أين ترسل الطرد؟", o: ["Nach Belgien", "In die Niederlande", "Nach Syrien"], a: 1, e: "«in die Niederlande»." },
    { q: "Warum nimmt sie kein Päckchen?", qa: "لماذا لا تأخذ الطرد الصغير؟", o: ["Es ist zu teuer", "Das Paket ist zu schwer und nicht versichert", "Es gibt keins"], a: 1, e: "حتى كيلوين فقط." },
    { q: "Braucht sie ein Zollformular?", qa: "هل تحتاج استمارة جمارك؟", o: ["Ja", "Nein, innerhalb der EU nicht", "Nur für Briefe"], a: 1, e: "هذا ما قاله." },
    { q: "Warum möchte sie einen Rückschein?", qa: "لماذا تريد إشعار الاستلام؟", o: ["Es ist billiger", "Sie will beweisen, dass der Brief angekommen ist", "Der Vermieter will das"], a: 1, e: "الرسالة مهمة." },
    { q: "Wie heißt ein Brief mit Nachweis? (ein Wort)", qa: "ما اسم الرسالة المسجّلة؟", t: 1, a: ["einschreiben", "das einschreiben"], s: "das Einschreiben", e: "= بريد مسجّل." }
  ]
},
{
  id: "top27", col: "top", level: 1, topic: "service",
  title: "Das Paket ist nicht angekommen", title_ar: "الطرد لم يصل",
  setting_ar: "السيد نزار كان ينتظر طرداً، فوجد في صندوق البريد ورقة إشعار. يذهب إلى فرع البريد ليستلمه.",
  speakers: { A: { name: "Herr Nizar", role: "زبون", g: "m" }, B: { name: "Frau Yildiz", role: "موظفة في فرع البريد", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ich war gestern den ganzen Tag zu Hause, aber mein Paket ist nicht gekommen. | Heute war diese Benachrichtigungskarte im Briefkasten.", "نهارك سعيد. | كنت أمس طوال اليوم في البيت، لكن طردي لم يصل. | اليوم وجدت ورقة الإشعار هذه في صندوق البريد."],
    ["B", "Zeigen Sie mal. | Das Paket liegt hier bei uns in der Filiale. | Haben Sie einen Ausweis dabei?", "أرني. | الطرد عندنا هنا في الفرع. | هل معك بطاقة هوية؟"],
    ["A", "Ja, hier. | Aber warum hat der Bote nicht geklingelt?", "نعم، تفضلي. | لكن لماذا لم يرنّ الساعي الجرس؟"],
    ["B", "Das kann ich leider nicht sagen. | Vielleicht hat die Klingel nicht funktioniert, oder Ihr Name steht nicht richtig an der Klingel.", "لا أستطيع أن أقول للأسف. | ربما لم يعمل الجرس، أو اسمك ليس مكتوباً بشكل صحيح على الجرس."],
    ["A", "Hm, auf der Klingel steht noch der Name vom Vormieter. | Das muss ich ändern.", "هممم، على الجرس ما زال اسم المستأجر السابق. | يجب أن أغيّره."],
    ["B", "Ja, das hilft bestimmt. | Hier ist Ihr Paket. | Bitte unterschreiben Sie hier.", "نعم، هذا سيساعد بالتأكيد. | هذا طردك. | وقّع هنا من فضلك."],
    ["A", "Gern. | Kann man auch sagen, dass das Paket immer zu einem Nachbarn oder an einen Ablageort geht?", "بكل سرور. | هل يمكن أيضاً أن أطلب أن يذهب الطرد دائماً إلى جار أو إلى مكان إيداع؟"],
    ["B", "Ja, das können Sie in der App einstellen. | Sie können zum Beispiel „vor der Wohnungstür“ oder „in der Garage“ wählen. | Oder Sie lassen Pakete an eine Packstation schicken.", "نعم، تستطيع ضبط ذلك في التطبيق. | تستطيع مثلاً أن تختار «أمام باب الشقة» أو «في المرآب». | أو أن ترسل الطرود إلى محطة طرود."],
    ["A", "Was ist besser?", "ما الأفضل؟"],
    ["B", "Die Packstation ist sicher und vierundzwanzig Stunden offen. | Sie bekommen einen Code aufs Handy.", "محطة الطرود آمنة ومفتوحة أربعاً وعشرين ساعة. | تحصل على رمز على هاتفك."],
    ["A", "Das klingt praktisch. | Danke für den Tipp!", "هذا يبدو عملياً. | شكراً على النصيحة!"]
  ],
  phrases: [
    ["Mein Paket ist nicht gekommen", "طردي لم يصل"],
    ["Zeigen Sie mal", "أرني"],
    ["Warum hat der Bote nicht geklingelt?", "لماذا لم يرن الساعي؟"],
    ["Bitte unterschreiben Sie hier", "وقّع هنا من فضلك"],
    ["Das können Sie in der App einstellen", "تستطيع ضبطه في التطبيق"],
    ["Das klingt praktisch", "يبدو عملياً"]
  ],
  vocab: [
    ["die Benachrichtigungskarte", "ورقة الإشعار"],
    ["der Briefkasten", "صندوق البريد"],
    ["die Filiale, -n", "الفرع"],
    ["der Bote", "الساعي"],
    ["der Vormieter", "المستأجر السابق"],
    ["der Ablageort", "مكان الإيداع"],
    ["unterschreiben", "يوقّع"]
  ],
  tip: "اكتب اسمك بوضوح على الجرس وصندوق البريد، وإلا قد لا تصلك الرسائل والطرود، حتى الرسائل الرسمية. خذ بطاقة الإشعار وهويتك عند الاستلام، وإذا استلم شخص آخر عنك يحتاج توكيلاً.",
  quiz: [
    { q: "Wo war Herr Nizar gestern?", qa: "أين كان أمس؟", o: ["Bei der Arbeit", "Den ganzen Tag zu Hause", "Im Urlaub"], a: 1, e: "هذا ما قاله." },
    { q: "Was steht auf seiner Klingel?", qa: "ماذا مكتوب على جرسه؟", o: ["Sein Name", "Der Name vom Vormieter", "Nichts"], a: 1, e: "المستأجر السابق." },
    { q: "Was braucht er in der Filiale?", qa: "ماذا يحتاج في الفرع؟", o: ["Geld", "Einen Ausweis", "Einen Termin"], a: 1, e: "«Haben Sie einen Ausweis dabei?»." },
    { q: "Was ist der Vorteil der Packstation?", qa: "ما ميزة محطة الطرود؟", o: ["Sie ist billig", "Sie ist sicher und immer offen", "Sie bringt das Paket nach Hause"], a: 1, e: "«sicher und vierundzwanzig Stunden offen»." },
    { q: "Ergänzen Sie: „Bitte … Sie hier.“ (= Namen schreiben)", qa: "أكمل", t: 1, a: ["unterschreiben"], s: "Bitte unterschreiben Sie hier.", e: "= وقّع." }
  ]
},
{
  id: "top28", col: "top", level: 2, topic: "service",
  title: "Bei der Bank: Die Karte ist weg", title_ar: "في البنك: البطاقة ضاعت",
  setting_ar: "السيدة جميلة لا تجد بطاقتها البنكية منذ الصباح. بعد أن أوقفتها عبر الرقم الطارئ تذهب إلى البنك.",
  speakers: { A: { name: "Frau Jamila", role: "زبونة", g: "f" }, B: { name: "Herr Hartmann", role: "موظف بنك", g: "m" } },
  lines: [
    ["A", "Guten Tag. | Ich habe meine Girocard verloren. | Ich habe sie heute Morgen schon über die Sperr-Hotline sperren lassen.", "نهارك سعيد. | أضعت بطاقتي البنكية. | أوقفتها صباح اليوم عبر الخط الساخن للإيقاف."],
    ["B", "Das haben Sie genau richtig gemacht. | Wann haben Sie die Karte zuletzt benutzt?", "فعلتِ الصواب تماماً. | متى استعملتِ البطاقة آخر مرة؟"],
    ["A", "Gestern Abend im Supermarkt.", "مساء أمس في السوبرماركت."],
    ["B", "Ich schaue mal auf Ihr Konto. | Nach dem Einkauf im Supermarkt gibt es keine weiteren Zahlungen. | Ihr Geld ist also sicher.", "سأنظر في حسابك. | بعد الشراء في السوبرماركت لا توجد مدفوعات أخرى. | إذن مالك آمن."],
    ["A", "Gott sei Dank! | Ich hatte solche Angst.", "الحمد لله! | كنت خائفة جداً."],
    ["B", "Verstehe ich. | Möchten Sie eine neue Karte bestellen?", "أفهم ذلك. | هل تريدين طلب بطاقة جديدة؟"],
    ["A", "Ja, bitte. | Wie lange dauert das?", "نعم من فضلك. | كم يستغرق ذلك؟"],
    ["B", "Etwa eine Woche. | Die Karte und die neue PIN kommen in zwei getrennten Briefen.", "حوالي أسبوع. | البطاقة والرقم السري الجديد يصلان في رسالتين منفصلتين."],
    ["A", "Und wie bekomme ich bis dahin Bargeld?", "وكيف أحصل على نقود حتى ذلك الحين؟"],
    ["B", "Sie können hier am Schalter mit Ihrem Ausweis Geld abheben. | Oder Sie bezahlen mit dem Handy, wenn Sie die Banking-App haben.", "تستطيعين سحب المال هنا عند الشباك بهويتك. | أو الدفع بالهاتف إن كان عندك تطبيق البنك."],
    ["A", "Dann hebe ich jetzt zweihundert Euro ab. | Muss ich für die neue Karte etwas bezahlen?", "إذن أسحب الآن مئتي يورو. | هل يجب أن أدفع شيئاً للبطاقة الجديدة؟"],
    ["B", "Bei Verlust kostet die Ersatzkarte bei uns fünfzehn Euro. | Das steht im Preis- und Leistungsverzeichnis.", "عند الضياع تكلّف البطاقة البديلة عندنا خمسة عشر يورو. | هذا مكتوب في قائمة الأسعار والخدمات."],
    ["A", "Okay. | Und wenn ich die alte Karte doch noch finde?", "حسناً. | وإن وجدت البطاقة القديمة بعد ذلك؟"],
    ["B", "Bitte nicht mehr benutzen, sie bleibt gesperrt. | Schneiden Sie sie einfach durch.", "من فضلك لا تستعمليها بعد الآن، ستبقى موقوفة. | قصّيها ببساطة."]
  ],
  phrases: [
    ["Ich habe meine Karte verloren", "أضعت بطاقتي"],
    ["Ich habe sie sperren lassen", "أوقفتها"],
    ["Das haben Sie richtig gemacht", "فعلت الصواب"],
    ["Gott sei Dank!", "الحمد لله!"],
    ["Wie lange dauert das?", "كم يستغرق؟"],
    ["Geld abheben", "يسحب مالاً"],
    ["bei Verlust", "عند الضياع"]
  ],
  vocab: [
    ["die Girocard", "البطاقة البنكية (EC)"],
    ["sperren", "يوقف / يحظر"],
    ["das Konto, Konten", "الحساب"],
    ["die Zahlung, -en", "الدفعة"],
    ["die PIN", "الرقم السري"],
    ["der Schalter", "الشباك"],
    ["die Ersatzkarte", "البطاقة البديلة"]
  ],
  tip: "عند ضياع البطاقة اتصل فوراً بالرقم الموحّد للإيقاف 116 116 (مجاني داخل ألمانيا) أو برقم بنكك. لا تكتب الرقم السري أبداً على البطاقة. إذا سُرقت البطاقة قدّم أيضاً بلاغاً للشرطة.",
  quiz: [
    { q: "Was hat Frau Jamila schon gemacht?", qa: "ماذا فعلت مسبقاً؟", o: ["Eine neue Karte bestellt", "Die Karte sperren lassen", "Die Polizei angerufen"], a: 1, e: "عبر الخط الساخن." },
    { q: "Wann hat sie die Karte zuletzt benutzt?", qa: "متى استعملتها آخر مرة؟", o: ["Heute Morgen", "Gestern Abend im Supermarkt", "Letzte Woche"], a: 1, e: "هذا ما قالته." },
    { q: "Wie lange dauert die neue Karte?", qa: "كم تستغرق البطاقة الجديدة؟", o: ["Einen Tag", "Etwa eine Woche", "Einen Monat"], a: 1, e: "«Etwa eine Woche»." },
    { q: "Was soll sie mit der alten Karte machen, wenn sie sie findet?", qa: "ماذا تفعل بالقديمة إن وجدتها؟", o: ["Wieder benutzen", "Durchschneiden", "Zur Bank bringen"], a: 1, e: "تبقى موقوفة." },
    { q: "Ergänzen Sie: „Ich möchte zweihundert Euro …“ (= vom Konto nehmen)", qa: "أكمل", t: 1, a: ["abheben"], s: "Ich möchte zweihundert Euro abheben.", e: "= يسحب." }
  ]
},
{
  id: "top29", col: "top", level: 2, topic: "service",
  title: "Bei der Bank: Überweisung und Dauerauftrag", title_ar: "في البنك: تحويل وأمر دفع دائم",
  setting_ar: "السيد سعيد يريد دفع الإيجار كل شهر تلقائياً، وعنده سؤال عن تحويل إلى الخارج. يجلس مع موظفة في البنك.",
  speakers: { A: { name: "Frau Kaiser", role: "موظفة بنك", g: "f" }, B: { name: "Herr Said", role: "زبون", g: "m" } },
  lines: [
    ["A", "Herr Said, was kann ich heute für Sie tun?", "سيد سعيد، ماذا أستطيع أن أفعل لك اليوم؟"],
    ["B", "Ich möchte meine Miete jeden Monat automatisch bezahlen. | Ich vergesse es sonst manchmal.", "أريد دفع إيجاري كل شهر تلقائياً. | وإلا أنساه أحياناً."],
    ["A", "Dafür richten wir einen Dauerauftrag ein. | Haben Sie die IBAN von Ihrem Vermieter?", "لهذا ننشئ أمر دفع دائماً. | هل معك رقم IBAN لمالك الشقة؟"],
    ["B", "Ja, sie steht hier im Mietvertrag.", "نعم، مكتوب هنا في عقد الإيجار."],
    ["A", "Gut. | Wie hoch ist die Miete, und wann muss sie bezahlt werden?", "جيد. | كم الإيجار، ومتى يجب دفعه؟"],
    ["B", "Sechshundertfünfzig Euro warm, immer bis zum dritten Werktag des Monats.", "ستمئة وخمسون يورو مع التدفئة، دائماً حتى ثالث يوم عمل في الشهر."],
    ["A", "Dann stellen wir den Dauerauftrag auf den Ersten jedes Monats. | Was schreiben wir als Verwendungszweck?", "إذن نضبط أمر الدفع على أول كل شهر. | ماذا نكتب في غرض الدفع؟"],
    ["B", "„Miete“, meinen Namen und die Wohnungsnummer. | Muss ich zum Ändern immer zur Bank kommen?", "«إيجار»، واسمي ورقم الشقة. | هل يجب أن آتي إلى البنك دائماً لأغيّره؟"],
    ["A", "Nein, das können Sie auch im Online-Banking machen. | Noch eine Frage?", "لا، تستطيع فعل ذلك أيضاً في البنك الإلكتروني. | سؤال آخر؟"],
    ["B", "Ja. | Ich möchte meiner Mutter in Jordanien Geld schicken. | Wie geht das am günstigsten?", "نعم. | أريد إرسال مال لأمي في الأردن. | ما أرخص طريقة لذلك؟"],
    ["A", "Eine Auslandsüberweisung außerhalb Europas ist bei uns leider nicht billig. | Es gibt Gebühren und einen Wechselkurs. | Vergleichen Sie am besten vorher mehrere Anbieter.", "التحويل إلى خارج أوروبا عندنا للأسف ليس رخيصاً. | هناك رسوم وسعر صرف. | الأفضل أن تقارن عدة مزوّدين قبل ذلك."],
    ["B", "Und worauf muss ich achten?", "وإلى ماذا يجب أن أنتبه؟"],
    ["A", "Auf die Gesamtkosten: Gebühr plus Wechselkurs. | Und nutzen Sie nur seriöse, zugelassene Anbieter, nie Bargeld über Unbekannte.", "على التكلفة الإجمالية: الرسوم زائد سعر الصرف. | واستعمل فقط مزوّدين موثوقين ومرخّصين، ولا ترسل نقداً عبر أشخاص مجهولين أبداً."],
    ["B", "Danke für die ehrliche Beratung!", "شكراً على الاستشارة الصادقة!"]
  ],
  phrases: [
    ["Ich möchte … automatisch bezahlen", "أريد دفع … تلقائياً"],
    ["einen Dauerauftrag einrichten", "ينشئ أمر دفع دائماً"],
    ["Wie hoch ist …?", "كم يبلغ …؟"],
    ["Was schreiben wir als Verwendungszweck?", "ماذا نكتب في غرض الدفع؟"],
    ["Wie geht das am günstigsten?", "ما أرخص طريقة؟"],
    ["Worauf muss ich achten?", "إلى ماذا يجب أن أنتبه؟"]
  ],
  vocab: [
    ["die Überweisung, -en", "التحويل"],
    ["der Dauerauftrag", "أمر الدفع الدائم"],
    ["die IBAN", "رقم الحساب الدولي"],
    ["der Verwendungszweck", "غرض الدفع"],
    ["der Werktag", "يوم العمل"],
    ["die Gebühr, -en", "الرسم"],
    ["der Wechselkurs", "سعر الصرف"],
    ["der Anbieter, -", "المزوّد"]
  ],
  tip: "أمر الدفع الدائم (Dauerauftrag) مثالي للإيجار. اكتب في «Verwendungszweck» دائماً معلومات واضحة كي يعرف المستلم لماذا تدفع. عند التحويل للخارج قارن الرسوم وسعر الصرف معاً، واستعمل مزوّدين مرخّصين فقط.",
  quiz: [
    { q: "Was möchte Herr Said automatisch bezahlen?", qa: "ماذا يريد أن يدفع تلقائياً؟", o: ["Den Strom", "Die Miete", "Das Handy"], a: 1, e: "هذا ما قاله." },
    { q: "Wo findet er die IBAN des Vermieters?", qa: "أين يجد رقم الحساب؟", o: ["Im Internet", "Im Mietvertrag", "Auf der Karte"], a: 1, e: "هذا ما قاله." },
    { q: "An welchem Tag läuft der Dauerauftrag?", qa: "في أيّ يوم يُنفّذ الأمر؟", o: ["Am Dritten", "Am Ersten jedes Monats", "Am Fünfzehnten"], a: 1, e: "هذا ما قالته." },
    { q: "Was soll er bei der Auslandsüberweisung vergleichen?", qa: "ماذا يقارن في التحويل للخارج؟", o: ["Nur die Gebühr", "Gebühr plus Wechselkurs", "Die Öffnungszeiten"], a: 1, e: "التكلفة الإجمالية." },
    { q: "Wie heißt eine regelmäßige automatische Überweisung? (ein Wort)", qa: "ما اسم التحويل التلقائي الدوري؟", t: 1, a: ["dauerauftrag", "der dauerauftrag"], s: "der Dauerauftrag", e: "= أمر دفع دائم." }
  ]
},
{
  id: "top30", col: "top", level: 1, topic: "service",
  title: "Beim Friseur", title_ar: "عند الحلاق",
  setting_ar: "السيد مصطفى عند حلاق في المدينة. يريد قصّة قصيرة ولكن ليس قصيرة جداً، وتهذيب اللحية.",
  speakers: { A: { name: "Herr Karaca", role: "حلاق", g: "m" }, B: { name: "Herr Mustafa", role: "زبون", g: "m" } },
  lines: [
    ["A", "Hallo! | Hast du einen Termin?", "أهلاً! | هل عندك موعد؟"],
    ["B", "Nein, geht es auch ohne Termin?", "لا، هل يمكن بدون موعد؟"],
    ["A", "Ja, in etwa zehn Minuten bin ich frei. | Setz dich so lange.", "نعم، بعد عشر دقائق تقريباً أكون متفرغاً. | اجلس ريثما."],
    ["B", "Okay, ich warte gern.", "حسناً، أنتظر بكل سرور."],
    ["A", "So, bitte hier Platz nehmen. | Wie möchtest du die Haare?", "تفضل اجلس هنا. | كيف تريد شعرك؟"],
    ["B", "An den Seiten kurz, aber oben nicht zu kurz. | Vielleicht drei Zentimeter abschneiden.", "على الجانبين قصير، لكن من الأعلى ليس قصيراً جداً. | ربما قصّ ثلاثة سنتيمترات."],
    ["A", "Mit der Maschine an den Seiten? | Welche Stufe, drei Millimeter?", "بالماكينة على الجانبين؟ | أيّ درجة، ثلاثة مليمترات؟"],
    ["B", "Lieber sechs Millimeter, und dann einen Übergang nach oben.", "أفضّل ستة مليمترات، ثم تدرّج نحو الأعلى."],
    ["A", "Alles klar. | Und den Bart?", "تمام. | واللحية؟"],
    ["B", "Nur ein bisschen kürzen und die Konturen sauber machen. | Bitte nicht zu viel.", "فقط تقصير قليل وتنظيف الحواف. | من فضلك ليس كثيراً."],
    ["A", "Kein Problem. | Möchtest du auch die Haare waschen?", "لا مشكلة. | هل تريد غسل الشعر أيضاً؟"],
    ["B", "Nein, danke, nicht nötig. | Was kostet das zusammen?", "لا شكراً، لا حاجة. | كم يكلّف المجموع؟"],
    ["A", "Haare und Bart zusammen achtundzwanzig Euro. | Schau mal in den Spiegel. | Ist es so gut?", "الشعر واللحية معاً ثمانية وعشرون يورو. | انظر في المرآة. | هل هكذا جيد؟"],
    ["B", "Oben vielleicht noch ein kleines bisschen kürzer.", "من الأعلى ربما أقصر قليلاً بعد."],
    ["A", "So?", "هكذا؟"],
    ["B", "Perfekt, genau so! | Hier sind dreißig, stimmt so.", "ممتاز، هكذا تماماً! | هذه ثلاثون، احتفظ بالباقي."]
  ],
  phrases: [
    ["Geht es auch ohne Termin?", "هل يمكن بدون موعد؟"],
    ["Wie möchtest du die Haare?", "كيف تريد شعرك؟"],
    ["an den Seiten kurz", "قصير على الجانبين"],
    ["oben nicht zu kurz", "من الأعلى ليس قصيراً جداً"],
    ["ein bisschen kürzen", "يقصّر قليلاً"],
    ["Ist es so gut?", "هل هكذا جيد؟"],
    ["genau so", "هكذا تماماً"]
  ],
  vocab: [
    ["der Friseur", "الحلاق / مصفف الشعر"],
    ["abschneiden", "يقصّ"],
    ["die Maschine", "الماكينة"],
    ["die Stufe", "الدرجة"],
    ["der Übergang", "التدرّج"],
    ["der Bart", "اللحية"],
    ["die Kontur, -en", "الحافة / الخط"],
    ["der Spiegel", "المرآة"]
  ],
  tip: "عند الحلاق قل الطول بالسنتيمتر أو بدرجة الماكينة بالمليمتر، أو أظهر صورة على هاتفك. في كثير من صالونات الحلاقة يتكلم الناس بـ «du»، وفي الصالونات الكبيرة غالباً بـ «Sie».",
  quiz: [
    { q: "Hat Herr Mustafa einen Termin?", qa: "هل عنده موعد؟", o: ["Ja", "Nein", "Morgen"], a: 1, e: "«Nein, geht es auch ohne Termin?»." },
    { q: "Welche Stufe möchte er an den Seiten?", qa: "أيّ درجة على الجانبين؟", o: ["3 mm", "6 mm", "9 mm"], a: 1, e: "«Lieber sechs Millimeter»." },
    { q: "Was kostet Haare und Bart?", qa: "كم الشعر واللحية؟", o: ["30 €", "28 €", "20 €"], a: 1, e: "«achtundzwanzig Euro»." },
    { q: "Was ändert der Friseur am Ende noch?", qa: "ماذا يغيّر الحلاق في النهاية؟", o: ["Den Bart", "Oben etwas kürzer", "Die Seiten länger"], a: 1, e: "هذا ما طلبه." },
    { q: "Ergänzen Sie: „Geht es auch ohne …?“", qa: "أكمل", t: 1, a: ["termin"], s: "Geht es auch ohne Termin?", e: "= موعد." }
  ]
},
{
  id: "top31", col: "top", level: 2, topic: "freizeit",
  title: "Im Fitnessstudio: Probetraining und Vertrag", title_ar: "في النادي الرياضي: تدريب تجريبي وعقد",
  setting_ar: "السيد يزن يريد الاشتراك في نادٍ رياضي. يسأل عن الأسعار والعقد قبل أن يوقّع.",
  speakers: { A: { name: "Frau Hahn", role: "موظفة في النادي الرياضي", g: "f" }, B: { name: "Herr Yazan", role: "مهتم بالاشتراك", g: "m" } },
  lines: [
    ["A", "Hi, willkommen! | Interessierst du dich für eine Mitgliedschaft?", "أهلاً، مرحباً بك! | هل أنت مهتم بالاشتراك؟"],
    ["B", "Ja, aber ich möchte zuerst wissen, wie das funktioniert. | Kann ich erst einmal ein Probetraining machen?", "نعم، لكن أريد أن أعرف أولاً كيف يجري الأمر. | هل أستطيع أولاً أن أقوم بتدريب تجريبي؟"],
    ["A", "Klar, das Probetraining ist kostenlos. | Ein Trainer zeigt dir die Geräte und macht einen kleinen Plan mit dir.", "طبعاً، التدريب التجريبي مجاني. | مدرّب يريك الأجهزة ويعدّ معك خطة صغيرة."],
    ["B", "Super. | Was kostet die Mitgliedschaft im Monat?", "ممتاز. | كم يكلّف الاشتراك شهرياً؟"],
    ["A", "Mit zwölf Monaten Laufzeit neunundzwanzig Euro. | Monatlich kündbar kostet es neununddreißig Euro. | Dazu kommt einmalig eine Startgebühr von zwanzig Euro.", "بمدة اثني عشر شهراً تسعة وعشرون يورو. | بالإلغاء الشهري تسعة وثلاثون يورو. | ويضاف مرة واحدة رسم بداية بعشرين يورو."],
    ["B", "Wie lange ist die Kündigungsfrist bei dem Zwölfmonatsvertrag?", "كم مهلة الإلغاء في عقد الاثني عشر شهراً؟"],
    ["A", "Einen Monat vor Ende der Laufzeit. | Wenn du nicht kündigst, läuft er danach monatlich weiter.", "شهر قبل نهاية المدة. | إن لم تلغِ يستمر بعد ذلك شهرياً."],
    ["B", "Und wenn ich krank werde oder umziehe?", "وإن مرضت أو انتقلت؟"],
    ["A", "Bei längerer Krankheit kannst du den Vertrag mit Attest pausieren. | Bei einem Umzug in eine andere Stadt gibt es ein Sonderkündigungsrecht, wenn wir dort kein Studio haben.", "في حالة مرض طويل تستطيع إيقاف العقد مؤقتاً بشهادة طبية. | وعند الانتقال إلى مدينة أخرى يوجد حق إلغاء استثنائي إن لم يكن لدينا فرع هناك."],
    ["B", "Gibt es auch Kurse? | Ich würde gern Rückentraining machen.", "هل توجد دورات أيضاً؟ | أودّ أن أتدرّب على عضلات الظهر."],
    ["A", "Ja, Rückenfit ist dienstags und donnerstags um achtzehn Uhr, das ist im Preis inklusive.", "نعم، «لياقة الظهر» يوم الثلاثاء والخميس الساعة السادسة، وهو مشمول في السعر."],
    ["B", "Klingt gut. | Ich mache am Samstag das Probetraining und entscheide dann. | Kann ich den Vertrag mit nach Hause nehmen und in Ruhe lesen?", "يبدو جيداً. | سأقوم بالتدريب التجريبي يوم السبت ثم أقرّر. | هل أستطيع أخذ العقد إلى البيت وقراءته بهدوء؟"],
    ["A", "Natürlich, hier ist eine Kopie. | Bis Samstag!", "طبعاً، هذه نسخة. | إلى السبت!"]
  ],
  phrases: [
    ["Interessierst du dich für …?", "هل أنت مهتم بـ …؟"],
    ["Kann ich erst einmal …?", "هل أستطيع أولاً …؟"],
    ["Was kostet … im Monat?", "كم يكلف … شهرياً؟"],
    ["Wie lange ist die Kündigungsfrist?", "كم مهلة الإلغاء؟"],
    ["Der Vertrag läuft weiter", "العقد يستمر"],
    ["in Ruhe lesen", "يقرأ بهدوء"]
  ],
  vocab: [
    ["die Mitgliedschaft", "العضوية / الاشتراك"],
    ["das Probetraining", "التدريب التجريبي"],
    ["das Gerät, -e", "الجهاز"],
    ["die Laufzeit", "مدة العقد"],
    ["die Startgebühr", "رسم البداية"],
    ["die Kündigungsfrist", "مهلة الإلغاء"],
    ["das Attest", "الشهادة الطبية"],
    ["das Sonderkündigungsrecht", "حق الإلغاء الاستثنائي"]
  ],
  tip: "لا توقّع عقداً في النادي فوراً. خذ نسخة واقرأ: المدة، مهلة الإلغاء، رسوم البداية، وما يحدث عند المرض أو الانتقال. ألغِ دائماً كتابياً واحتفظ بإثبات.",
  quiz: [
    { q: "Was kostet das Probetraining?", qa: "كم يكلّف التدريب التجريبي؟", o: ["20 €", "Nichts", "29 €"], a: 1, e: "«kostenlos»." },
    { q: "Wie viel kostet der monatlich kündbare Vertrag?", qa: "كم العقد الشهري؟", o: ["29 €", "39 €", "20 €"], a: 1, e: "«neununddreißig Euro»." },
    { q: "Was braucht man, um den Vertrag bei Krankheit zu pausieren?", qa: "ماذا تحتاج لإيقاف العقد عند المرض؟", o: ["Nichts", "Ein Attest", "Eine Gebühr"], a: 1, e: "«mit Attest»." },
    { q: "Was macht Herr Yazan am Samstag?", qa: "ماذا يفعل يوم السبت؟", o: ["Er unterschreibt", "Er macht das Probetraining", "Er kündigt"], a: 1, e: "هذا ما قاله." },
    { q: "Ergänzen Sie: „Wie lange ist die …frist?“", qa: "أكمل", t: 1, a: ["kündigungsfrist", "kündigung", "kuendigungsfrist"], s: "Kündigungsfrist", e: "= مهلة الإلغاء." }
  ]
},
{
  id: "top32", col: "top", level: 1, topic: "freizeit",
  title: "In der Stadtbibliothek", title_ar: "في مكتبة المدينة",
  setting_ar: "السيدة سارة تذهب مع ابنتها إلى مكتبة المدينة لأول مرة. تريد بطاقة مكتبة وكتباً لتعلّم الألمانية.",
  speakers: { A: { name: "Frau Fischer", role: "موظفة في المكتبة", g: "f" }, B: { name: "Frau Sara", role: "زائرة", g: "f" } },
  lines: [
    ["A", "Hallo, kann ich Ihnen helfen?", "أهلاً، هل أستطيع مساعدتك؟"],
    ["B", "Ja, ich möchte gern einen Bibliotheksausweis für mich und meine Tochter.", "نعم، أريد بطاقة مكتبة لي ولابنتي."],
    ["A", "Gern. | Ich brauche Ihren Ausweis und eine Meldebescheinigung, wenn die Adresse nicht im Ausweis steht. | Wie alt ist Ihre Tochter?", "بكل سرور. | أحتاج هويتك وشهادة السكن إن لم يكن العنوان في الهوية. | كم عمر ابنتك؟"],
    ["B", "Sie ist acht.", "عمرها ثماني سنوات."],
    ["A", "Für Kinder ist der Ausweis kostenlos. | Für Erwachsene kostet er zwölf Euro im Jahr. | Mit einem Sozialpass ist er ermäßigt.", "للأطفال البطاقة مجانية. | للبالغين تكلّف اثني عشر يورو في السنة. | ومع بطاقة التخفيض الاجتماعية (Sozialpass) تكون أرخص."],
    ["B", "Den habe ich, hier. | Haben Sie Bücher zum Deutschlernen?", "عندي واحدة، تفضلي. | هل عندكم كتب لتعلّم الألمانية؟"],
    ["A", "Ja, im ersten Stock gibt es eine Ecke „Deutsch als Fremdsprache“. | Da finden Sie Lehrbücher, leichte Romane und Prüfungstraining für B1.", "نعم، في الطابق الأول ركن «الألمانية كلغة أجنبية». | هناك تجدين كتباً تعليمية وروايات سهلة وتدريبات لامتحان B1."],
    ["B", "Wunderbar! | Wie lange darf ich die Bücher behalten?", "رائع! | كم يحق لي الاحتفاظ بالكتب؟"],
    ["A", "Vier Wochen. | Sie können online verlängern, wenn niemand das Buch vorbestellt hat.", "أربعة أسابيع. | تستطيعين التمديد أونلاين إن لم يحجز أحد الكتاب مسبقاً."],
    ["B", "Und wenn ich zu spät zurückgebe?", "وإن أرجعتها متأخرة؟"],
    ["A", "Dann gibt es eine kleine Gebühr pro Tag. | Wir haben übrigens auch E-Books und eine App mit Zeitungen.", "عندها توجد رسوم صغيرة عن كل يوم. | وبالمناسبة لدينا أيضاً كتب إلكترونية وتطبيق فيه صحف."],
    ["B", "Gibt es auch Angebote für Kinder?", "هل توجد أنشطة للأطفال؟"],
    ["A", "Ja, jeden Mittwoch um sechzehn Uhr ist Vorlesestunde. | Ihre Tochter kann einfach kommen.", "نعم، كل أربعاء الساعة الرابعة ساعة قراءة قصص. | ابنتك تستطيع الحضور ببساطة."],
    ["B", "Das freut sie bestimmt. | Vielen Dank!", "هذا سيفرحها بالتأكيد. | شكراً جزيلاً!"]
  ],
  phrases: [
    ["Ich möchte einen … für mich und …", "أريد … لي ولـ …"],
    ["Wie lange darf ich … behalten?", "كم يحق لي الاحتفاظ بـ …؟"],
    ["online verlängern", "يمدّد أونلاين"],
    ["Und wenn ich zu spät …?", "وإن … متأخراً؟"],
    ["Gibt es auch Angebote für Kinder?", "هل توجد أنشطة للأطفال؟"]
  ],
  vocab: [
    ["die Stadtbibliothek", "مكتبة المدينة"],
    ["der Bibliotheksausweis", "بطاقة المكتبة"],
    ["ermäßigt", "مخفّض"],
    ["das Lehrbuch, -bücher", "الكتاب التعليمي"],
    ["der Roman, -e", "الرواية"],
    ["vorbestellen", "يحجز مسبقاً"],
    ["die Vorlesestunde", "ساعة قراءة القصص"]
  ],
  tip: "المكتبات العامة في ألمانيا مكان ممتاز لتعلّم اللغة: كتب تعليمية، أفلام، كتب صوتية، ومقاهٍ للغة أحياناً. كثير من المدن تعطي تخفيضاً لأصحاب الدخل المنخفض؛ اسأل عن ذلك.",
  quiz: [
    { q: "Was kostet der Ausweis für die Tochter?", qa: "كم بطاقة الابنة؟", o: ["12 €", "Nichts", "6 €"], a: 1, e: "«Für Kinder ist der Ausweis kostenlos»." },
    { q: "Wo sind die Bücher zum Deutschlernen?", qa: "أين كتب تعلّم الألمانية؟", o: ["Im Erdgeschoss", "Im ersten Stock", "Im Keller"], a: 1, e: "هذا ما قالته." },
    { q: "Wie lange darf man Bücher behalten?", qa: "كم مدة الاستعارة؟", o: ["Zwei Wochen", "Vier Wochen", "Drei Monate"], a: 1, e: "«Vier Wochen»." },
    { q: "Wann ist die Vorlesestunde?", qa: "متى ساعة القراءة؟", o: ["Montags", "Mittwochs um 16 Uhr", "Samstags"], a: 1, e: "هذا ما قالته." },
    { q: "Ergänzen Sie: „Kann ich die Bücher online …?“ (= länger behalten)", qa: "أكمل", t: 1, a: ["verlängern"], s: "verlängern", e: "= يمدّد." }
  ]
},
{
  id: "top33", col: "top", level: 2, topic: "telefon",
  title: "Die Heizung ist kaputt: Anruf bei der Hausverwaltung", title_ar: "التدفئة معطّلة: اتصال بإدارة العقار",
  setting_ar: "يناير، والتدفئة في شقة السيدة رولا لا تعمل منذ يومين. تتصل بإدارة العقار. الموظف يجيب باسم عائلته فقط.",
  speakers: { A: { name: "Herr Brandt", role: "موظف في إدارة العقار", g: "m" }, B: { name: "Frau Rola", role: "مستأجرة", g: "f" } },
  lines: [
    ["A", "Brandt?", "براندت؟"],
    ["B", "Guten Tag, hier ist Rola Haddad. | Ist das die Hausverwaltung Niederrhein?", "نهارك سعيد، معك رولا حداد. | هل هذه إدارة عقارات نيدرراين؟"],
    ["A", "Ja, richtig. | Worum geht es?", "نعم، صحيح. | بخصوص ماذا؟"],
    ["B", "Ich wohne in der Goethestraße zwölf, zweiter Stock links. | Die Heizung funktioniert seit vorgestern nicht mehr.", "أسكن في شارع غوته 12، الطابق الثاني يسار. | التدفئة لا تعمل منذ أول أمس."],
    ["A", "In der ganzen Wohnung oder nur in einem Zimmer?", "في الشقة كلها أم في غرفة واحدة فقط؟"],
    ["B", "In der ganzen Wohnung. | Die Heizkörper bleiben kalt, aber warmes Wasser haben wir. | Es sind nur noch sechzehn Grad, und ich habe ein Baby.", "في الشقة كلها. | المشعّات تبقى باردة، لكن الماء الساخن موجود. | الحرارة ستة عشر درجة فقط، وعندي رضيع."],
    ["A", "Das ist dringend, verstehe. | Haben die Nachbarn auch keine Heizung?", "هذا مستعجل، أفهم. | هل الجيران أيضاً بلا تدفئة؟"],
    ["B", "Ich glaube schon, die Nachbarin hat sich auch beschwert.", "أظن نعم، الجارة اشتكت أيضاً."],
    ["A", "Dann ist es wahrscheinlich die Heizungsanlage im Keller. | Ich schicke heute noch einen Techniker. | Sind Sie ab vierzehn Uhr zu Hause?", "إذن على الأغلب نظام التدفئة في القبو. | سأرسل فنياً اليوم. | هل أنتِ في البيت ابتداءً من الثانية؟"],
    ["B", "Ja, ich bin den ganzen Nachmittag da. | Entschuldigung, können Sie bitte etwas langsamer sprechen? | Was war die Uhrzeit?", "نعم، أنا موجودة طوال بعد الظهر. | عفواً، هل تستطيع التكلّم أبطأ قليلاً؟ | ما كانت الساعة؟"],
    ["A", "Natürlich. | Ab vierzehn Uhr. | Der Techniker heißt Herr Kurt, er ruft vorher an.", "طبعاً. | من الساعة الثانية. | الفني اسمه السيد كورت، وسيتصل قبل أن يأتي."],
    ["B", "Danke. | Und wenn es heute nicht repariert werden kann?", "شكراً. | وإن لم يكن ممكناً إصلاحها اليوم؟"],
    ["A", "Dann bringt er Ihnen einen elektrischen Heizlüfter. | Bitte schicken Sie mir die Meldung trotzdem noch kurz per E-Mail.", "عندها سيحضر لك مدفأة كهربائية. | ومع ذلك أرسلي لي البلاغ باختصار بالبريد الإلكتروني من فضلك."],
    ["B", "Mache ich. | Ich wiederhole: Heute ab vierzehn Uhr kommt Herr Kurt und ruft vorher an.", "سأفعل. | أكرّر: اليوم من الثانية يأتي السيد كورت ويتصل قبل ذلك."],
    ["A", "Genau so. | Auf Wiederhören!", "هكذا تماماً. | إلى اللقاء (على الهاتف)!"]
  ],
  phrases: [
    ["Worum geht es?", "بخصوص ماذا؟"],
    ["… funktioniert seit … nicht mehr", "… لا يعمل منذ …"],
    ["Das ist dringend", "هذا مستعجل"],
    ["Können Sie bitte langsamer sprechen?", "هل تتكلم أبطأ؟"],
    ["Er ruft vorher an", "سيتصل قبل ذلك"],
    ["Ich wiederhole", "أكرّر"],
    ["Auf Wiederhören!", "إلى اللقاء (هاتفياً)"]
  ],
  vocab: [
    ["die Hausverwaltung", "إدارة العقار"],
    ["der Heizkörper, -", "المشعّ (الشوفاج)"],
    ["vorgestern", "أول أمس"],
    ["die Heizungsanlage", "نظام التدفئة"],
    ["der Keller", "القبو"],
    ["der Heizlüfter", "المدفأة الكهربائية"],
    ["die Meldung", "البلاغ"]
  ],
  tip: "على الهاتف كثير من الألمان يجيبون بالاسم العائلي فقط: «Brandt?». ابدأ أنت باسمك وعنوانك ثم المشكلة في جملة واحدة. بعد المكالمة أرسل البلاغ كتابياً أيضاً، فهذا مهم كإثبات. وفي نهاية المكالمة الهاتفية يقال «Auf Wiederhören» بدل «Auf Wiedersehen».",
  quiz: [
    { q: "Seit wann funktioniert die Heizung nicht?", qa: "منذ متى لا تعمل التدفئة؟", o: ["Seit gestern", "Seit vorgestern", "Seit einer Woche"], a: 1, e: "«seit vorgestern»." },
    { q: "Was funktioniert noch?", qa: "ما الذي ما زال يعمل؟", o: ["Nichts", "Das warme Wasser", "Die Heizung im Bad"], a: 1, e: "«warmes Wasser haben wir»." },
    { q: "Wann kommt der Techniker?", qa: "متى يأتي الفني؟", o: ["Morgen früh", "Heute ab 14 Uhr", "Nächste Woche"], a: 1, e: "هذا ما قاله." },
    { q: "Was soll Frau Rola noch machen?", qa: "ماذا يجب أن تفعل أيضاً؟", o: ["Den Techniker bezahlen", "Die Meldung per E-Mail schicken", "Die Polizei rufen"], a: 1, e: "هذا ما طلبه." },
    { q: "Was sagt man am Ende eines Telefonats? „Auf …!“", qa: "ماذا تقول في نهاية المكالمة؟", t: 1, a: ["wiederhören"], s: "Auf Wiederhören!", e: "هاتفياً." }
  ]
},
{
  id: "top34", col: "top", level: 2, topic: "telefon",
  title: "Der Handwerker kommt: Termin vereinbaren", title_ar: "موعد مع الفني (الحِرَفي)",
  setting_ar: "صنبور المطبخ عند السيد حمزة يقطر، والمالك قال إنه سيدفع. يتصل بشركة سباكة لتحديد موعد.",
  speakers: { A: { name: "Frau Lorenz", role: "موظفة في شركة سباكة", g: "f" }, B: { name: "Herr Hamza", role: "مستأجر", g: "m" } },
  lines: [
    ["A", "Sanitär Lorenz, guten Tag!", "شركة لورنتس للتمديدات الصحية، نهارك سعيد!"],
    ["B", "Guten Tag, Hamza Ali hier. | Mein Vermieter hat gesagt, ich soll Sie anrufen. | Der Wasserhahn in der Küche tropft.", "نهارك سعيد، معك حمزة علي. | المالك قال إن عليّ الاتصال بكم. | صنبور المطبخ يقطر."],
    ["A", "Tropft er nur ein bisschen oder läuft Wasser auf den Boden?", "هل يقطر قليلاً فقط أم يسيل الماء على الأرض؟"],
    ["B", "Nur ein bisschen, aber die ganze Zeit. | Unter der Spüle ist der Schrank auch feucht.", "قليلاً فقط، لكن طوال الوقت. | والخزانة تحت المجلى رطبة أيضاً."],
    ["A", "Dann sollten wir uns das bald ansehen. | Drehen Sie bis dahin bitte das Eckventil unter der Spüle zu.", "إذن يجب أن نلقي نظرة قريباً. | حتى ذلك الحين أغلق من فضلك الصمام تحت المجلى."],
    ["B", "Das Eck…? | Entschuldigung, was ist das?", "الإيك…؟ | عفواً، ما هذا؟"],
    ["A", "Das ist der kleine Hahn an der Wasserleitung unter dem Becken. | Einfach im Uhrzeigersinn zudrehen.", "هو الصنبور الصغير على أنبوب الماء تحت الحوض. | فقط أغلقه باتجاه عقارب الساعة."],
    ["B", "Ah, verstehe. | Wann kann jemand kommen?", "آه، فهمت. | متى يستطيع أحد أن يأتي؟"],
    ["A", "Donnerstag zwischen acht und zwölf Uhr.", "الخميس بين الثامنة والثانية عشرة."],
    ["B", "Vormittags arbeite ich leider. | Geht es auch am Nachmittag oder am Freitag?", "للأسف أعمل في الصباح. | هل يمكن بعد الظهر أو يوم الجمعة؟"],
    ["A", "Freitag ab fünfzehn Uhr hätte ich noch einen Termin.", "يوم الجمعة من الثالثة عندي موعد شاغر."],
    ["B", "Das passt. | Wer bezahlt die Rechnung, ich oder der Vermieter?", "هذا مناسب. | من يدفع الفاتورة، أنا أم المالك؟"],
    ["A", "Wir schicken die Rechnung an Ihren Vermieter, das ist so abgesprochen. | Bitte schreiben Sie Ihren Namen gut lesbar an die Klingel.", "نرسل الفاتورة لمالكك، هذا متفق عليه. | من فضلك اكتب اسمك بشكل مقروء على الجرس."],
    ["B", "Steht schon dran. | Also Freitag ab fünfzehn Uhr. | Können Sie mir den Termin per SMS bestätigen?", "مكتوب سابقاً. | إذن الجمعة من الثالثة. | هل تؤكدين لي الموعد برسالة نصية؟"],
    ["A", "Ja, Sie bekommen gleich eine SMS. | Bis Freitag!", "نعم، ستصلك رسالة حالاً. | إلى الجمعة!"]
  ],
  phrases: [
    ["… hat gesagt, ich soll Sie anrufen", "… قال إن عليّ الاتصال بكم"],
    ["Der Wasserhahn tropft", "الصنبور يقطر"],
    ["Wann kann jemand kommen?", "متى يستطيع أحد أن يأتي؟"],
    ["Geht es auch am …?", "هل يمكن يوم …؟"],
    ["Das passt", "هذا مناسب"],
    ["Wer bezahlt die Rechnung?", "من يدفع الفاتورة؟"],
    ["Können Sie den Termin bestätigen?", "هل تؤكد الموعد؟"]
  ],
  vocab: [
    ["der Handwerker, -", "الحِرَفي / الفني"],
    ["der Wasserhahn", "صنبور الماء"],
    ["tropfen", "يقطر"],
    ["die Spüle", "المجلى"],
    ["feucht", "رطب"],
    ["das Eckventil", "صمام الزاوية (تحت الحوض)"],
    ["im Uhrzeigersinn", "باتجاه عقارب الساعة"],
    ["zudrehen", "يغلق (بالتدوير)"]
  ],
  tip: "قبل أن تطلب فنياً بنفسك اسأل المالك أو إدارة العقار: من يطلب ومن يدفع؟ اطلب تأكيد الموعد كتابياً، وإن لم تفهم كلمة اسأل مباشرة: «Was ist das?». الخطأ ليس مشكلة، لكن سوء الفهم قد يكلّفك.",
  quiz: [
    { q: "Was ist kaputt?", qa: "ما المعطّل؟", o: ["Die Toilette", "Der Wasserhahn in der Küche", "Die Dusche"], a: 1, e: "«Der Wasserhahn in der Küche tropft»." },
    { q: "Was soll Herr Hamza bis zum Termin machen?", qa: "ماذا يفعل حتى الموعد؟", o: ["Nichts", "Das Eckventil zudrehen", "Den Schrank ausräumen"], a: 1, e: "هذا ما قالته." },
    { q: "Wann kommt der Handwerker?", qa: "متى يأتي الفني؟", o: ["Donnerstag 8–12 Uhr", "Freitag ab 15 Uhr", "Montag"], a: 1, e: "الصباح لا يناسبه." },
    { q: "Wer bezahlt die Rechnung?", qa: "من يدفع الفاتورة؟", o: ["Herr Hamza", "Der Vermieter", "Die Firma"], a: 1, e: "«an Ihren Vermieter»." },
    { q: "Ergänzen Sie: „Der Wasserhahn …“ (= Wasser kommt in Tropfen)", qa: "أكمل", t: 1, a: ["tropft"], s: "Der Wasserhahn tropft.", e: "= يقطر." }
  ]
},
{
  id: "top35", col: "top", level: 2, topic: "telefon",
  title: "Internet-Störung: Anruf bei der Hotline", title_ar: "عطل الإنترنت: اتصال بالخط الساخن",
  setting_ar: "الإنترنت عند السيدة ديما مقطوع منذ يوم، وأطفالها يحتاجونه للمدرسة. تتصل بالخط الساخن للشركة.",
  speakers: { A: { name: "Herr Busch", role: "موظف في الخط الساخن", g: "m" }, B: { name: "Frau Dima", role: "زبونة", g: "f" } },
  lines: [
    ["A", "Herzlich willkommen beim Kundenservice, Sie sprechen mit Herrn Busch. | Wie kann ich Ihnen helfen?", "أهلاً بك في خدمة العملاء، معك السيد بوش. | كيف أساعدك؟"],
    ["B", "Guten Tag, mein Name ist Dima Saleh. | Seit gestern Abend habe ich kein Internet.", "نهارك سعيد، اسمي ديما صالح. | منذ مساء أمس ليس عندي إنترنت."],
    ["A", "Das tut mir leid. | Nennen Sie mir bitte Ihre Kundennummer oder Ihr Geburtsdatum und Ihre Adresse.", "آسف لذلك. | أعطيني من فضلك رقم الزبون أو تاريخ ميلادك وعنوانك."],
    ["B", "Die Kundennummer ist K, acht, acht, zwei, null, sieben, eins.", "رقم الزبون K 882071."],
    ["A", "Danke, Frau Saleh. | Welche Lampen leuchten am Router?", "شكراً سيدة صالح. | أيّ أضواء تضيء على الراوتر؟"],
    ["B", "Die Power-Lampe ist grün, aber die Lampe „Internet“ blinkt rot.", "ضوء التشغيل أخضر، لكن ضوء «الإنترنت» يومض بالأحمر."],
    ["A", "Haben Sie den Router schon neu gestartet? | Also Stecker raus, dreißig Sekunden warten, Stecker wieder rein?", "هل أعدتِ تشغيل الراوتر؟ | يعني أخرجي القابس، انتظري ثلاثين ثانية، ثم أدخليه من جديد؟"],
    ["B", "Ja, schon zweimal. | Es hat nichts geändert.", "نعم، مرتين. | لم يتغيّر شيء."],
    ["A", "Einen Moment, ich prüfe die Leitung. | Ah, ich sehe es: | In Ihrer Straße gibt es eine Störung, die Techniker arbeiten schon daran.", "لحظة، سأفحص الخط. | آه، أرى ذلك: | في شارعك يوجد عطل، والفنيون يعملون عليه."],
    ["B", "Wie lange dauert das noch? | Meine Kinder brauchen das Internet für die Hausaufgaben.", "كم سيستغرق بعد؟ | أطفالي يحتاجون الإنترنت للواجبات."],
    ["A", "Voraussichtlich bis morgen Mittag. | Ich kann Ihnen kostenlos zusätzliches Datenvolumen für Ihr Handy freischalten, damit Sie einen Hotspot machen können.", "على الأرجح حتى ظهر الغد. | أستطيع أن أفعّل لك مجاناً بيانات إضافية لهاتفك كي تستعملي نقطة اتصال."],
    ["B", "Das wäre sehr hilfreich. | Bekomme ich für die Zeit ohne Internet etwas Geld zurück?", "هذا سيكون مفيداً جداً. | هل أسترجع بعض المال عن الوقت بدون إنترنت؟"],
    ["A", "Ab dem dritten Tag gibt es eine Entschädigung pro Tag. | Wenn es länger dauert, melden Sie sich bitte wieder bei uns.", "ابتداءً من اليوم الثالث يوجد تعويض عن كل يوم. | إن طالت المدة تواصلي معنا مجدداً من فضلك."],
    ["B", "In Ordnung. | Können Sie mir eine Ticketnummer geben?", "حسناً. | هل تعطيني رقم البلاغ؟"],
    ["A", "Natürlich: Ihre Ticketnummer ist vier fünf sechs sieben acht.", "طبعاً: رقم بلاغك 45678."],
    ["B", "Danke, ich habe es notiert.", "شكراً، سجّلته."]
  ],
  phrases: [
    ["Seit … habe ich kein Internet", "منذ … ليس عندي إنترنت"],
    ["Nennen Sie mir bitte …", "أعطني من فضلك …"],
    ["Haben Sie … neu gestartet?", "هل أعدت تشغيل …؟"],
    ["Es hat nichts geändert", "لم يتغيّر شيء"],
    ["Wie lange dauert das noch?", "كم سيستغرق بعد؟"],
    ["voraussichtlich", "على الأرجح / من المتوقع"],
    ["Können Sie mir eine Ticketnummer geben?", "هل تعطيني رقم البلاغ؟"]
  ],
  vocab: [
    ["die Störung, -en", "العطل"],
    ["die Kundennummer", "رقم الزبون"],
    ["der Router", "الراوتر"],
    ["blinken", "يومض"],
    ["der Stecker", "القابس"],
    ["die Leitung", "الخط"],
    ["freischalten", "يفعّل"],
    ["die Entschädigung", "التعويض"]
  ],
  tip: "قبل الاتصال اكتب رقم الزبون وجهّز الراوتر. اسأل دائماً عن رقم البلاغ (Ticketnummer) واكتب التاريخ والوقت. في ألمانيا يحق لك تعويض إذا استمر انقطاع الإنترنت أكثر من يومين بعد البلاغ.",
  quiz: [
    { q: "Seit wann hat Frau Dima kein Internet?", qa: "منذ متى بلا إنترنت؟", o: ["Seit einer Woche", "Seit gestern Abend", "Seit heute Morgen"], a: 1, e: "هذا ما قالته." },
    { q: "Welche Lampe blinkt rot?", qa: "أيّ ضوء يومض بالأحمر؟", o: ["Power", "Internet", "WLAN"], a: 1, e: "هذا ما قالته." },
    { q: "Was ist das Problem?", qa: "ما المشكلة؟", o: ["Der Router ist kaputt", "Eine Störung in der Straße", "Sie hat nicht bezahlt"], a: 1, e: "هذا ما رآه الموظف." },
    { q: "Was bekommt sie sofort?", qa: "ماذا تحصل فوراً؟", o: ["Einen neuen Router", "Zusätzliches Datenvolumen fürs Handy", "Geld zurück"], a: 1, e: "هذا ما عرضه." },
    { q: "Ergänzen Sie: „Ich habe den Router neu …“", qa: "أكمل", t: 1, a: ["gestartet", "neugestartet"], s: "neu gestartet", e: "= أعاد التشغيل." }
  ]
},
{
  id: "top36", col: "top", level: 1, topic: "telefon",
  title: "Am Telefon: Rückruf und Nachricht", title_ar: "على الهاتف: معاودة الاتصال وترك رسالة",
  setting_ar: "السيد جاد يتصل بمدرسة تعليم السياقة ليسأل عن دورة، لكن المسؤول غير موجود. الموظفة تأخذ رسالة.",
  speakers: { A: { name: "Frau Weber", role: "موظفة في المكتب", g: "f" }, B: { name: "Herr Jad", role: "متصل", g: "m" } },
  lines: [
    ["A", "Fahrschule Weber, Weber am Apparat.", "مدرسة فيبر لتعليم السياقة، معك فيبر."],
    ["B", "Guten Tag, mein Name ist Jad Mansour. | Könnte ich bitte mit Herrn Roth sprechen?", "نهارك سعيد، اسمي جاد منصور. | هل أستطيع التحدث مع السيد روت من فضلك؟"],
    ["A", "Herr Roth ist gerade in einer Fahrstunde. | Kann ich ihm etwas ausrichten?", "السيد روت الآن في درس قيادة. | هل أوصل له رسالة؟"],
    ["B", "Ja, bitte. | Ich habe eine Frage zum Theoriekurs. | Kann er mich zurückrufen?", "نعم من فضلك. | عندي سؤال عن دورة النظري. | هل يستطيع أن يعاود الاتصال بي؟"],
    ["A", "Gern. | Wie war Ihr Name noch mal? | Könnten Sie ihn bitte buchstabieren?", "بكل سرور. | ما كان اسمك مرة أخرى؟ | هل تتهجّاه من فضلك؟"],
    ["B", "Mansour: M wie Martha, A wie Anton, N wie Nordpol, S wie Samuel, O wie Otto, U wie Ulrich, R wie Richard.", "منصور: M مثل مارتا، A مثل أنتون، N مثل نوردبول، S مثل صموئيل، O مثل أوتو، U مثل أولريش، R مثل ريتشارد."],
    ["A", "Danke. | Und unter welcher Nummer erreicht er Sie?", "شكراً. | وعلى أيّ رقم يصل إليك؟"],
    ["B", "Null eins sieben sechs, zwei drei, vier fünf, sechs sieben.", "0176 23 45 67."],
    ["A", "Ich wiederhole: null eins sieben sechs, zwei drei, vier fünf, sechs sieben.", "أكرّر: 0176 23 45 67."],
    ["B", "Richtig. | Am besten nach sechzehn Uhr, vorher bin ich im Deutschkurs.", "صحيح. | الأفضل بعد الرابعة، قبل ذلك أكون في دورة الألمانية."],
    ["A", "Gut, ich lege ihm einen Zettel hin. | Er ruft Sie heute oder morgen nach sechzehn Uhr zurück.", "جيد، سأترك له ورقة. | سيعاود الاتصال بك اليوم أو غداً بعد الرابعة."],
    ["B", "Und wenn ich nicht rangehe?", "وإن لم أردّ؟"],
    ["A", "Dann spricht er Ihnen auf die Mailbox.", "عندها يترك لك رسالة صوتية."],
    ["B", "Perfekt. | Vielen Dank, auf Wiederhören!", "ممتاز. | شكراً جزيلاً، إلى اللقاء!"],
    ["A", "Auf Wiederhören, Herr Mansour!", "إلى اللقاء يا سيد منصور!"]
  ],
  phrases: [
    ["… am Apparat", "معك … (على الهاتف)"],
    ["Könnte ich bitte mit … sprechen?", "هل أستطيع التحدث مع …؟"],
    ["Kann ich etwas ausrichten?", "هل أوصل رسالة؟"],
    ["Kann er mich zurückrufen?", "هل يعاود الاتصال بي؟"],
    ["Könnten Sie das buchstabieren?", "هل تتهجّاه؟"],
    ["Unter welcher Nummer erreicht man Sie?", "على أيّ رقم يصل إليك؟"],
    ["Ich wiederhole", "أكرّر"]
  ],
  vocab: [
    ["zurückrufen", "يعاود الاتصال"],
    ["ausrichten", "يوصل (رسالة)"],
    ["buchstabieren", "يتهجّى"],
    ["erreichen", "يصل إلى (هاتفياً)"],
    ["rangehen", "يردّ على الهاتف"],
    ["die Mailbox", "البريد الصوتي"],
    ["der Zettel", "الورقة الصغيرة"]
  ],
  tip: "تعلّم التهجئة بأسماء ألمانية (أبجدية الهاتف: A wie Anton…)، فهي تساعد كثيراً مع الأسماء العربية. قل رقم هاتفك في مجموعات صغيرة، واطلب أن يُكرّر. اذكر أفضل وقت لمعاودة الاتصال.",
  quiz: [
    { q: "Warum kann Herr Roth nicht sprechen?", qa: "لماذا لا يستطيع السيد روت الكلام؟", o: ["Er ist krank", "Er ist in einer Fahrstunde", "Er ist im Urlaub"], a: 1, e: "هذا ما قالته." },
    { q: "Was möchte Herr Jad?", qa: "ماذا يريد جاد؟", o: ["Einen Termin absagen", "Einen Rückruf", "Eine Rechnung"], a: 1, e: "«Kann er mich zurückrufen?»." },
    { q: "Wann ist er am besten erreichbar?", qa: "متى يمكن الوصول إليه؟", o: ["Vormittags", "Nach 16 Uhr", "Am Wochenende"], a: 1, e: "في الدورة قبل ذلك." },
    { q: "Was passiert, wenn er nicht rangeht?", qa: "ماذا يحدث إن لم يردّ؟", o: ["Nichts", "Herr Roth spricht auf die Mailbox", "Er schreibt einen Brief"], a: 1, e: "هذا ما قالته." },
    { q: "Ergänzen Sie: „Kann ich ihm etwas …?“ (= eine Nachricht weitergeben)", qa: "أكمل", t: 1, a: ["ausrichten"], s: "Kann ich ihm etwas ausrichten?", e: "= أوصل رسالة." }
  ]
},
{
  id: "top37", col: "top", level: 2, topic: "wohnung",
  title: "Wohnungsbesichtigung", title_ar: "معاينة شقة",
  setting_ar: "السيد معتز وزوجته يعاينان شقة من ثلاث غرف في فيزل. المالكة تريهما الشقة ويطرحان أسئلة.",
  speakers: { A: { name: "Frau Köhler", role: "مالكة الشقة", g: "f" }, B: { name: "Herr Moataz", role: "مهتم بالشقة", g: "m" } },
  lines: [
    ["A", "Guten Tag, kommen Sie herein. | Hier ist der Flur, links das Badezimmer, geradeaus das Wohnzimmer.", "نهارك سعيد، تفضلوا ادخلوا. | هذا الممر، على اليسار الحمام، وإلى الأمام غرفة المعيشة."],
    ["B", "Guten Tag. | Die Wohnung ist schön hell. | Wie groß ist sie genau?", "نهارك سعيد. | الشقة مضيئة وجميلة. | كم مساحتها بالضبط؟"],
    ["A", "Fünfundsiebzig Quadratmeter, drei Zimmer, Küche, Bad und ein Balkon.", "خمسة وسبعون متراً مربعاً، ثلاث غرف، مطبخ، حمام وشرفة."],
    ["B", "Wie hoch ist die Kaltmiete, und wie hoch sind die Nebenkosten?", "كم الإيجار الأساسي، وكم التكاليف الإضافية؟"],
    ["A", "Die Kaltmiete ist sechshundertzwanzig Euro. | Dazu kommen etwa zweihundertzehn Euro Nebenkosten mit Heizung.", "الإيجار الأساسي ستمئة وعشرون يورو. | ويضاف حوالي مئتين وعشرة يورو تكاليف إضافية مع التدفئة."],
    ["B", "Ist die Küche dabei?", "هل المطبخ موجود (مع الشقة)؟"],
    ["A", "Ja, die Einbauküche bleibt in der Wohnung. | Nur eine Waschmaschine müssen Sie selbst mitbringen. | Der Anschluss ist im Bad.", "نعم، المطبخ المركّب يبقى في الشقة. | فقط الغسالة عليكم إحضارها بأنفسكم. | الوصلة في الحمام."],
    ["B", "Wie wird geheizt?", "كيف تتم التدفئة؟"],
    ["A", "Mit Gas-Zentralheizung. | Der Energieausweis liegt hier, Klasse C.", "بالتدفئة المركزية على الغاز. | شهادة الطاقة هنا، الفئة C."],
    ["B", "Wie hoch ist die Kaution?", "كم التأمين؟"],
    ["A", "Drei Kaltmieten. | Die können Sie auch in drei Raten zahlen.", "ثلاثة إيجارات أساسية. | تستطيعون دفعه أيضاً على ثلاث دفعات."],
    ["B", "Wir haben zwei Kinder. | Gibt es Spielplätze und eine Schule in der Nähe?", "عندنا طفلان. | هل توجد ملاعب ومدرسة قريبة؟"],
    ["A", "Ja, die Grundschule ist zehn Minuten zu Fuß, und hinter dem Haus ist ein Spielplatz. | Welche Unterlagen bringen Sie mir, wenn Sie Interesse haben?", "نعم، المدرسة الابتدائية على بعد عشر دقائق مشياً، وخلف البيت ملعب. | ما الوثائق التي ستحضرونها إن كنتم مهتمين؟"],
    ["B", "Wir haben eine Mieterselbstauskunft, Gehaltsnachweise und eine Mietschuldenfreiheitsbescheinigung vom alten Vermieter.", "عندنا استمارة المعلومات الذاتية للمستأجر، وإثباتات الراتب، وشهادة خلوّ من ديون الإيجار من المالك السابق."],
    ["A", "Sehr gut vorbereitet! | Schicken Sie mir die Unterlagen bis Freitag per E-Mail. | Ich entscheide nächste Woche.", "تحضير ممتاز! | أرسلوا لي الوثائق حتى الجمعة بالبريد الإلكتروني. | سأقرر الأسبوع القادم."],
    ["B", "Machen wir. | Vielen Dank für die Besichtigung!", "سنفعل. | شكراً جزيلاً على المعاينة!"]
  ],
  phrases: [
    ["Kommen Sie herein", "تفضلوا ادخلوا"],
    ["Wie groß ist sie genau?", "كم مساحتها بالضبط؟"],
    ["Wie hoch ist …?", "كم يبلغ …؟"],
    ["Ist die Küche dabei?", "هل المطبخ مع الشقة؟"],
    ["Wie wird geheizt?", "كيف تتم التدفئة؟"],
    ["in Raten zahlen", "يدفع على أقساط"],
    ["sehr gut vorbereitet", "تحضير ممتاز"]
  ],
  vocab: [
    ["die Besichtigung", "المعاينة"],
    ["der Quadratmeter", "المتر المربع"],
    ["die Kaltmiete", "الإيجار الأساسي (بدون تكاليف)"],
    ["die Nebenkosten", "التكاليف الإضافية"],
    ["die Einbauküche", "المطبخ المركّب"],
    ["der Energieausweis", "شهادة الطاقة"],
    ["die Kaution", "التأمين"],
    ["die Mieterselbstauskunft", "استمارة معلومات المستأجر"]
  ],
  tip: "خذ معك ملفاً جاهزاً إلى المعاينة: نسخة الهوية، إثبات الدخل أو قرار الجوب سنتر، شهادة خلوّ من ديون الإيجار، واستمارة المعلومات الذاتية. يحق لك دفع التأمين على ثلاث دفعات شهرية. إن كنت تتلقى مساعدات اسأل الجوب سنتر قبل التوقيع.",
  quiz: [
    { q: "Wie groß ist die Wohnung?", qa: "كم مساحة الشقة؟", o: ["57 m²", "75 m²", "85 m²"], a: 1, e: "«Fünfundsiebzig Quadratmeter»." },
    { q: "Wie hoch ist die Kaltmiete?", qa: "كم الإيجار الأساسي؟", o: ["210 €", "620 €", "830 €"], a: 1, e: "«sechshundertzwanzig Euro»." },
    { q: "Was müssen sie selbst mitbringen?", qa: "ماذا يجب أن يحضروا بأنفسهم؟", o: ["Eine Küche", "Eine Waschmaschine", "Eine Heizung"], a: 1, e: "المطبخ موجود." },
    { q: "Bis wann sollen sie die Unterlagen schicken?", qa: "حتى متى يرسلون الوثائق؟", o: ["Bis Montag", "Bis Freitag", "Nächste Woche"], a: 1, e: "هذا ما قالته." },
    { q: "Wie heißt die Miete ohne Nebenkosten? (ein Wort)", qa: "ما اسم الإيجار بدون تكاليف؟", t: 1, a: ["kaltmiete", "die kaltmiete"], s: "die Kaltmiete", e: "= الإيجار الأساسي." }
  ]
},
{
  id: "top38", col: "top", level: 2, topic: "wohnung",
  title: "WG-Casting: Ein Zimmer in der WG", title_ar: "مقابلة سكن مشترك: غرفة في شقة مشتركة",
  setting_ar: "الطالب عمرو يبحث عن غرفة في سكن مشترك (WG) في دويسبورغ. شريكان في السكن يطرحان عليه أسئلة.",
  speakers: { A: { name: "Lisa", role: "ساكنة في الـ WG", g: "f" }, B: { name: "Amr", role: "باحث عن غرفة", g: "m" }, C: { name: "Paul", role: "ساكن في الـ WG", g: "m" } },
  lines: [
    ["A", "Hi Amr, komm rein! | Ich bin Lisa, das ist Paul. | Möchtest du einen Tee?", "أهلاً عمرو، تفضل! | أنا ليزا، وهذا باول. | هل تريد شاياً؟"],
    ["B", "Hallo, gern, danke! | Schön, dass ich vorbeikommen darf.", "أهلاً، بكل سرور، شكراً! | جميل أنكم سمحتم لي بالمجيء."],
    ["C", "Erzähl mal ein bisschen von dir. | Was machst du so?", "احكِ لنا قليلاً عن نفسك. | ماذا تفعل عادةً؟"],
    ["B", "Ich mache eine Ausbildung als Elektroniker und arbeite in Schichten. | In meiner Freizeit spiele ich Fußball und koche gern.", "أتدرّب مهنياً لأصبح فنّي إلكترونيات وأعمل بنظام المناوبات. | في وقت فراغي ألعب كرة القدم وأحب الطبخ."],
    ["A", "Kochen klingt super! | Wir kochen manchmal am Sonntag zusammen. | Hättest du da auch Lust drauf?", "الطبخ يبدو رائعاً! | نطبخ أحياناً معاً يوم الأحد. | هل تحب ذلك أيضاً؟"],
    ["B", "Ja, sehr gern. | Ich esse kein Schweinefleisch, ist das ein Problem?", "نعم، كثيراً. | لا آكل لحم الخنزير، هل هذه مشكلة؟"],
    ["C", "Nein, gar nicht. | Lisa ist sowieso Vegetarierin. | Wie ist es mit Ordnung und Putzen?", "لا، أبداً. | ليزا نباتية على أي حال. | ماذا عن الترتيب والتنظيف؟"],
    ["B", "Ich bin ziemlich ordentlich. | Habt ihr einen Putzplan?", "أنا مرتّب نوعاً ما. | هل عندكم جدول تنظيف؟"],
    ["A", "Ja, jede Woche ist jemand anders für Bad, Küche und Flur zuständig. | Und den Müll bringt jeder raus, wenn er voll ist.", "نعم، كل أسبوع شخص مختلف مسؤول عن الحمام والمطبخ والممر. | والقمامة يخرجها كل واحد عندما تمتلئ."],
    ["B", "Das finde ich fair. | Was kostet das Zimmer warm?", "أجد هذا عادلاً. | كم إيجار الغرفة مع التكاليف؟"],
    ["C", "Vierhundertzwanzig Euro warm, mit Internet. | Strom teilen wir durch drei.", "أربعمئة وعشرون يورو مع التكاليف والإنترنت. | والكهرباء نقسمها على ثلاثة."],
    ["B", "Und darf man Besuch haben?", "وهل يُسمح بالزوار؟"],
    ["A", "Klar, nur bitte vorher kurz Bescheid sagen, wenn jemand übernachtet. | Hast du noch Fragen?", "طبعاً، فقط أخبرنا قبل ذلك إن كان أحد سيبيت. | هل لديك أسئلة أخرى؟"],
    ["B", "Nein, ich glaube, das ist alles. | Wann entscheidet ihr euch?", "لا، أظن هذا كل شيء. | متى ستقرّرون؟"],
    ["C", "Wir haben noch zwei Termine heute. | Wir melden uns bis Sonntag per WhatsApp.", "عندنا موعدان آخران اليوم. | سنتواصل معك حتى الأحد عبر واتساب."],
    ["B", "Super, danke für den Tee und bis bald!", "ممتاز، شكراً على الشاي وإلى اللقاء قريباً!"]
  ],
  phrases: [
    ["Komm rein!", "تفضل ادخل!"],
    ["Erzähl mal ein bisschen von dir", "احكِ قليلاً عن نفسك"],
    ["Hättest du Lust drauf?", "هل تحب ذلك؟"],
    ["Ist das ein Problem?", "هل هذه مشكلة؟"],
    ["Das finde ich fair", "أجده عادلاً"],
    ["Bescheid sagen", "يُخبر"],
    ["Wir melden uns", "سنتواصل"]
  ],
  vocab: [
    ["die WG (Wohngemeinschaft)", "السكن المشترك"],
    ["die Schicht, -en", "المناوبة"],
    ["ordentlich", "مرتّب"],
    ["der Putzplan", "جدول التنظيف"],
    ["zuständig", "مسؤول"],
    ["warm (Miete)", "مع التدفئة والتكاليف"],
    ["übernachten", "يبيت"]
  ],
  tip: "في «WG-Casting» يتكلّم الجميع بـ «du». يريد الساكنون معرفة إن كنت تتأقلم معهم: احكِ عن هواياتك وعاداتك واسأل عن جدول التنظيف والقواعد. في دويسبورغ وغيرها، الغرفة في WG غالباً أرخص من شقة صغيرة.",
  quiz: [
    { q: "Was macht Amr beruflich?", qa: "ماذا يعمل عمرو؟", o: ["Er studiert Medizin", "Eine Ausbildung als Elektroniker", "Er ist Koch"], a: 1, e: "هذا ما قاله." },
    { q: "Wer ist Vegetarierin?", qa: "من النباتية؟", o: ["Amr", "Lisa", "Paul"], a: 1, e: "«Lisa ist sowieso Vegetarierin»." },
    { q: "Was kostet das Zimmer?", qa: "كم الغرفة؟", o: ["320 €", "420 € warm", "500 €"], a: 1, e: "«Vierhundertzwanzig Euro warm»." },
    { q: "Wie melden sich Lisa und Paul?", qa: "كيف يتواصلان؟", o: ["Per E-Mail", "Per WhatsApp bis Sonntag", "Per Brief"], a: 1, e: "هذا ما قاله باول." },
    { q: "Wie heißt der Plan für die Hausarbeit in der WG? (ein Wort)", qa: "ما اسم جدول التنظيف؟", t: 1, a: ["putzplan", "der putzplan"], s: "der Putzplan", e: "= جدول التنظيف." }
  ]
},
{
  id: "top39", col: "top", level: 1, topic: "wohnung",
  title: "Mülltrennung: Der Hausmeister erklärt", title_ar: "فرز القمامة: البوّاب يشرح",
  setting_ar: "السيدة وداد انتقلت حديثاً. وضعت كرتونة في حاوية خاطئة، والبوّاب يشرح لها بلطف نظام الفرز.",
  speakers: { A: { name: "Herr Janssen", role: "بوّاب العمارة", g: "m" }, B: { name: "Frau Widad", role: "ساكنة جديدة", g: "f" } },
  lines: [
    ["A", "Guten Morgen! | Sie sind neu hier, oder?", "صباح الخير! | أنتِ جديدة هنا، صحيح؟"],
    ["B", "Ja, ich wohne seit zwei Wochen im dritten Stock.", "نعم، أسكن منذ أسبوعين في الطابق الثالث."],
    ["A", "Herzlich willkommen! | Darf ich Ihnen kurz die Mülltonnen erklären? | Viele Leute machen das am Anfang falsch.", "أهلاً وسهلاً! | هل أشرح لكِ الحاويات باختصار؟ | كثير من الناس يخطئون في البداية."],
    ["B", "Ja, bitte, ich bin nicht sicher.", "نعم من فضلك، لست متأكدة."],
    ["A", "In die blaue Tonne kommen Papier und Kartons. | Bitte die Kartons klein machen, sonst ist die Tonne sofort voll.", "في الحاوية الزرقاء يوضع الورق والكرتون. | من فضلك اطوي الكراتين، وإلا تمتلئ الحاوية فوراً."],
    ["B", "Oh, ich habe gestern einen großen Karton in die schwarze Tonne geworfen. | Entschuldigung!", "أوه، رميت أمس كرتونة كبيرة في الحاوية السوداء. | آسفة!"],
    ["A", "Kein Problem, das kann passieren. | Die gelbe Tonne ist für Verpackungen aus Plastik und Metall, zum Beispiel Joghurtbecher und Dosen.", "لا مشكلة، يحدث ذلك. | الحاوية الصفراء للتغليف البلاستيكي والمعدني، مثلاً علب اللبن والعلب المعدنية."],
    ["B", "Und die braune Tonne?", "والحاوية البنية؟"],
    ["A", "Die ist für Bioabfall: | Obst- und Gemüsereste, Kaffeesatz, Teebeutel. | Aber bitte keine Plastiktüten hinein.", "هي للنفايات العضوية: | بقايا الفواكه والخضار، تفل القهوة، أكياس الشاي. | لكن من فضلك لا أكياس بلاستيكية فيها."],
    ["B", "Und alles andere in die schwarze Tonne?", "وكل شيء آخر في الحاوية السوداء؟"],
    ["A", "Genau, das ist der Restmüll. | Glas bringen Sie zum Glascontainer an der Ecke, nach Farben getrennt.", "تماماً، هذه للنفايات المتبقية. | الزجاج تأخذينه إلى حاوية الزجاج عند الزاوية، مفصولاً حسب اللون."],
    ["B", "Und alte Batterien?", "والبطاريات القديمة؟"],
    ["A", "Die können Sie im Supermarkt in eine Box an der Kasse werfen. | Hier, ich gebe Ihnen den Abfallkalender von der Stadt. | Da stehen alle Abholtermine drin.", "تستطيعين رميها في صندوق عند صندوق الدفع في السوبرماركت. | تفضلي، أعطيك تقويم القمامة من البلدية. | فيه كل مواعيد الجمع."],
    ["B", "Vielen Dank, Sie sind sehr nett!", "شكراً جزيلاً، أنت لطيف جداً!"]
  ],
  phrases: [
    ["Sie sind neu hier, oder?", "أنت جديد هنا، صحيح؟"],
    ["Darf ich Ihnen … erklären?", "هل أشرح لك …؟"],
    ["Das kann passieren", "يحدث ذلك"],
    ["Bitte klein machen", "اطوِه / صغّره"],
    ["nach Farben getrennt", "مفصولاً حسب اللون"],
    ["Da stehen alle Termine drin", "فيه كل المواعيد"]
  ],
  vocab: [
    ["die Mülltrennung", "فرز القمامة"],
    ["die Mülltonne / Tonne, -n", "حاوية القمامة"],
    ["der Hausmeister", "البوّاب / مسؤول المبنى"],
    ["die Verpackung, -en", "التغليف"],
    ["der Bioabfall", "النفايات العضوية"],
    ["der Restmüll", "النفايات المتبقية"],
    ["der Kaffeesatz", "تفل القهوة"],
    ["der Abfallkalender", "تقويم جمع القمامة"]
  ],
  tip: "الفرز يختلف قليلاً من مدينة لأخرى؛ اقرأ تقويم القمامة (Abfallkalender) أو تطبيق البلدية. القاعدة العامة: أزرق = ورق، أصفر = تغليف، بنّي = عضوي، أسود = الباقي، والزجاج في حاويات خاصة.",
  quiz: [
    { q: "Was kommt in die blaue Tonne?", qa: "ماذا يوضع في الزرقاء؟", o: ["Plastik", "Papier und Kartons", "Glas"], a: 1, e: "هذا ما شرحه." },
    { q: "Was hat Frau Widad falsch gemacht?", qa: "ماذا أخطأت وداد؟", o: ["Glas in die gelbe Tonne", "Einen Karton in die schwarze Tonne", "Nichts"], a: 1, e: "هذا ما قالته." },
    { q: "Wohin kommen Teebeutel?", qa: "أين توضع أكياس الشاي؟", o: ["Gelbe Tonne", "Braune Tonne", "Blaue Tonne"], a: 1, e: "نفايات عضوية." },
    { q: "Wo kann man Batterien abgeben?", qa: "أين تسلّم البطاريات؟", o: ["In der schwarzen Tonne", "Im Supermarkt an der Kasse", "Beim Hausmeister"], a: 1, e: "هذا ما قاله." },
    { q: "Wie heißt der Müll für die schwarze Tonne? (ein Wort)", qa: "ما اسم نفايات الحاوية السوداء؟", t: 1, a: ["restmüll", "der restmüll", "restmuell"], s: "der Restmüll", e: "= النفايات المتبقية." }
  ]
},
{
  id: "top40", col: "top", level: 1, topic: "wohnung",
  title: "Ein Paket für den Nachbarn", title_ar: "طرد للجار",
  setting_ar: "الجار السيد فيشر يقرع باب السيد أيمن ليسأل عن طرد، ثم يتحدّثان قليلاً عند الباب.",
  speakers: { A: { name: "Herr Fischer", role: "جار", g: "m" }, B: { name: "Herr Ayman", role: "ساكن", g: "m" } },
  lines: [
    ["A", "Hallo, entschuldigen Sie die Störung. | Ich habe einen Zettel im Briefkasten: | Mein Paket ist bei Ihnen abgegeben worden.", "أهلاً، عذراً على الإزعاج. | وجدت ورقة في صندوق البريد: | طردي سُلّم عندك."],
    ["B", "Ah ja, Herr Fischer, richtig! | Der Paketbote war heute Mittag hier. | Einen Moment, ich hole es.", "آه نعم، سيد فيشر، صحيح! | ساعي الطرود كان هنا ظهراً. | لحظة، سأحضره."],
    ["A", "Vielen Dank, dass Sie es angenommen haben.", "شكراً جزيلاً لأنك استلمته."],
    ["B", "Kein Problem, gern geschehen. | Hier ist es. | Es ist ziemlich schwer!", "لا مشكلة، بكل سرور. | ها هو. | إنه ثقيل نوعاً ما!"],
    ["A", "Ja, das sind Blumenerde und Töpfe für meinen Balkon.", "نعم، هذه تربة زراعية وأصص لشرفتي."],
    ["B", "Ach, Sie haben so schöne Blumen auf dem Balkon. | Die sehe ich jeden Morgen.", "آه، عندك أزهار جميلة جداً على الشرفة. | أراها كل صباح."],
    ["A", "Danke! | Gärtnern ist mein Hobby. | Im Sommer habe ich sogar Tomaten und Kräuter.", "شكراً! | البستنة هوايتي. | في الصيف عندي حتى بندورة وأعشاب."],
    ["B", "Das kenne ich von meiner Mutter. | Sie hatte in Syrien einen großen Garten mit Feigen und Minze.", "أعرف ذلك من أمي. | كانت عندها في سوريا حديقة كبيرة فيها تين ونعناع."],
    ["A", "Minze! | Die wächst bei mir wie verrückt. | Wenn Sie möchten, gebe ich Ihnen gern welche für Tee.", "النعناع! | ينمو عندي بجنون. | إن أردت أعطيك منه بكل سرور للشاي."],
    ["B", "Sehr gern! | Und wenn Sie mal wieder nicht da sind, nehme ich Ihre Pakete gern an.", "بكل سرور! | وإن لم تكن موجوداً مرة أخرى أستلم طرودك بكل سرور."],
    ["A", "Das ist nett. | Ich mache das umgekehrt natürlich auch. | Ich bin meistens nachmittags zu Hause.", "هذا لطيف. | وأنا أفعل ذلك بالمقابل طبعاً. | أنا غالباً في البيت بعد الظهر."],
    ["B", "Prima, gute Nachbarschaft ist wichtig. | Schönen Abend noch!", "ممتاز، الجيرة الطيبة مهمة. | مساءً سعيداً!"],
    ["A", "Ihnen auch, und bis bald mit der Minze!", "ولك أيضاً، وإلى اللقاء قريباً مع النعناع!"]
  ],
  phrases: [
    ["Entschuldigen Sie die Störung", "عذراً على الإزعاج"],
    ["Einen Moment, ich hole es", "لحظة، سأحضره"],
    ["Danke, dass Sie …", "شكراً لأنك …"],
    ["Das kenne ich von …", "أعرف ذلك من …"],
    ["wie verrückt", "بجنون (كثيراً جداً)"],
    ["umgekehrt", "بالمقابل / العكس"],
    ["Gute Nachbarschaft ist wichtig", "الجيرة الطيبة مهمة"]
  ],
  vocab: [
    ["annehmen (ein Paket)", "يستلم (طرداً)"],
    ["der Paketbote", "ساعي الطرود"],
    ["die Blumenerde", "التربة الزراعية"],
    ["der Topf, Töpfe", "الأصيص / القدر"],
    ["gärtnern", "يعمل في البستنة"],
    ["die Feige, -n", "التين"],
    ["die Nachbarschaft", "الجيرة"]
  ],
  tip: "استلام الطرود للجيران عادة منتشرة في ألمانيا، وهي فرصة جيدة لبدء حديث صغير. لا يجب عليك أن تستلم، لكنها لفتة لطيفة. وإن استلمت فأعطِ الطرد فقط لصاحبه.",
  quiz: [
    { q: "Warum klingelt Herr Fischer?", qa: "لماذا يرنّ فيشر الجرس؟", o: ["Er braucht Zucker", "Er holt sein Paket ab", "Er beschwert sich"], a: 1, e: "هذا ما قاله." },
    { q: "Was ist im Paket?", qa: "ماذا في الطرد؟", o: ["Bücher", "Blumenerde und Töpfe", "Kleidung"], a: 1, e: "هذا ما قاله." },
    { q: "Was wächst bei Herrn Fischer wie verrückt?", qa: "ماذا ينمو عنده بجنون؟", o: ["Tomaten", "Minze", "Feigen"], a: 1, e: "«Minze!»." },
    { q: "Was versprechen sich die beiden?", qa: "بماذا يتواعدان؟", o: ["Zusammen kochen", "Pakete füreinander annehmen", "Zusammen gärtnern"], a: 1, e: "هذا ما قالاه." },
    { q: "Ergänzen Sie: „Entschuldigen Sie die …“", qa: "أكمل", t: 1, a: ["störung", "stoerung"], s: "Entschuldigen Sie die Störung.", e: "= عذراً على الإزعاج." }
  ]
},
{
  id: "top41", col: "top", level: 1, topic: "freizeit",
  title: "Eine Einladung annehmen oder absagen", title_ar: "قبول دعوة أو الاعتذار عنها",
  setting_ar: "الزميلة كاترين تدعو السيدة هالة إلى حفلة شواء في حديقتها. هالة تريد القبول، لكن عندها موعد آخر يوم السبت.",
  speakers: { A: { name: "Katrin", role: "زميلة عمل", g: "f" }, B: { name: "Frau Hala", role: "زميلة", g: "f" } },
  lines: [
    ["A", "Hala, hast du am Samstag schon was vor? | Wir grillen bei uns im Garten, und ich würde dich gern einladen.", "هالة، هل عندك خطط يوم السبت؟ | سنقوم بالشواء في حديقتنا، وأودّ أن أدعوك."],
    ["B", "Oh, wie nett, danke für die Einladung! | Am Samstag passt es leider nicht so gut. | Mein Sohn hat ein Fußballturnier bis zum Nachmittag.", "أوه، كم هذا لطيف، شكراً على الدعوة! | يوم السبت للأسف ليس مناسباً كثيراً. | ابني عنده بطولة كرة قدم حتى بعد الظهر."],
    ["A", "Wir fangen erst um achtzehn Uhr an. | Schaffst du das danach vielleicht?", "نبدأ الساعة السادسة فقط. | هل تستطيعين المجيء بعدها ربما؟"],
    ["B", "Ach so, dann geht es vielleicht doch! | Darf ich meinen Mann und die Kinder mitbringen?", "آه هكذا، إذن ربما يمكن! | هل أستطيع إحضار زوجي والأطفال؟"],
    ["A", "Na klar, je mehr, desto lustiger! | Unsere Kinder freuen sich bestimmt.", "طبعاً، كلما زاد العدد زاد المرح! | أطفالنا سيفرحون بالتأكيد."],
    ["B", "Super. | Wir essen kein Schweinefleisch. | Ist das in Ordnung?", "ممتاز. | نحن لا نأكل لحم الخنزير. | هل هذا مقبول؟"],
    ["A", "Kein Problem. | Ich kaufe Hähnchen und Halloumi und lege sie auf einen extra Grill.", "لا مشكلة. | سأشتري دجاجاً وحلوم وأضعها على شوّاية منفصلة."],
    ["B", "Das ist sehr aufmerksam von dir! | Was soll ich mitbringen?", "هذا لطف كبير منك! | ماذا أحضر معي؟"],
    ["A", "Wenn du magst, einen Salat. | Getränke haben wir genug.", "إن أحببت، سلطة. | المشروبات عندنا ما يكفي."],
    ["B", "Dann mache ich Tabbouleh und vielleicht ein paar Falafel.", "إذن أعمل تبولة وربما بعض الفلافل."],
    ["A", "Oh, lecker! | Schick mir einfach kurz eine Nachricht, wenn ihr sicher kommt.", "ممم، لذيذ! | فقط أرسلي لي رسالة قصيرة عندما تتأكدين من مجيئكم."],
    ["B", "Mache ich, spätestens am Freitag. | Und falls es mit dem Turnier zu spät wird, sage ich rechtzeitig ab.", "سأفعل، يوم الجمعة على الأكثر. | وإذا تأخرت البطولة كثيراً سأعتذر في الوقت المناسب."],
    ["A", "Alles klar, ich hoffe, es klappt!", "تمام، أتمنى أن ينجح الأمر!"]
  ],
  phrases: [
    ["Hast du am Samstag schon was vor?", "هل عندك خطط يوم السبت؟"],
    ["Ich würde dich gern einladen", "أودّ أن أدعوك"],
    ["Danke für die Einladung!", "شكراً على الدعوة!"],
    ["Das passt leider nicht so gut", "للأسف ليس مناسباً كثيراً"],
    ["Je mehr, desto lustiger", "كلما زاد العدد زاد المرح"],
    ["Was soll ich mitbringen?", "ماذا أحضر معي؟"],
    ["rechtzeitig absagen", "يعتذر في الوقت المناسب"]
  ],
  vocab: [
    ["die Einladung, -en", "الدعوة"],
    ["grillen", "يشوي"],
    ["das Turnier", "البطولة"],
    ["aufmerksam", "لطيف / منتبه لغيره"],
    ["spätestens", "على الأكثر"],
    ["absagen", "يعتذر / يلغي"]
  ],
  tip: "في ألمانيا من اللطيف أن تؤكد أو تعتذر بوضوح وفي الوقت المناسب. عندما تُدعى إلى حفلة شواء من الطبيعي أن تسأل: «Was soll ich mitbringen?». وإن كانت عندك قيود في الطعام قلها مبكراً وبلطف.",
  quiz: [
    { q: "Was macht Katrin am Samstag?", qa: "ماذا تفعل كاترين السبت؟", o: ["Sie geht ins Kino", "Sie grillt im Garten", "Sie arbeitet"], a: 1, e: "هذا ما قالته." },
    { q: "Warum ist Hala zuerst unsicher?", qa: "لماذا هالة مترددة في البداية؟", o: ["Sie ist krank", "Ihr Sohn hat ein Fußballturnier", "Sie mag kein Grillen"], a: 1, e: "هذا ما قالته." },
    { q: "Wann beginnt das Grillen?", qa: "متى يبدأ الشواء؟", o: ["Um 15 Uhr", "Um 18 Uhr", "Um 20 Uhr"], a: 1, e: "«um achtzehn Uhr»." },
    { q: "Was bringt Hala mit?", qa: "ماذا تحضر هالة؟", o: ["Getränke", "Tabbouleh und Falafel", "Kuchen"], a: 1, e: "هذا ما قالته." },
    { q: "Ergänzen Sie: „Danke für die …!“", qa: "أكمل", t: 1, a: ["einladung"], s: "Danke für die Einladung!", e: "= الدعوة." }
  ]
},
{
  id: "top42", col: "top", level: 1, topic: "freizeit",
  title: "Zu Besuch bei Kollegen", title_ar: "في زيارة عند زملاء",
  setting_ar: "السيد ماجد وزوجته يزوران زميله توماس في بيته لأول مرة لتناول العشاء.",
  speakers: { A: { name: "Thomas", role: "زميل ماجد", g: "m" }, B: { name: "Herr Majed", role: "ضيف", g: "m" }, C: { name: "Sabine", role: "زوجة توماس", g: "f" } },
  lines: [
    ["A", "Hallo Majed, schön, dass ihr da seid! | Kommt rein!", "أهلاً ماجد، جميل أنكم هنا! | تفضلوا!"],
    ["B", "Hallo Thomas, danke für die Einladung! | Wir haben euch eine Kleinigkeit mitgebracht: | Baklava aus der Bäckerei meines Cousins.", "أهلاً توماس، شكراً على الدعوة! | أحضرنا لكم شيئاً بسيطاً: | بقلاوة من مخبز ابن عمي."],
    ["C", "Oh, wie lieb! | Das hättet ihr doch nicht machen müssen. | Ich bin Sabine, freut mich!", "أوه، ما ألطفكم! | ما كان عليكم أن تتكلفوا. | أنا زابينه، تشرفت!"],
    ["B", "Freut mich auch. | Sollen wir die Schuhe ausziehen?", "تشرفت أيضاً. | هل نخلع الأحذية؟"],
    ["C", "Wie ihr möchtet. | Hier sind Hausschuhe, falls euch kalt wird.", "كما تحبون. | هذه شباشب للبيت إن شعرتم بالبرد."],
    ["A", "Setzt euch doch. | Was möchtet ihr trinken? | Wir haben Saft, Wasser, Tee…", "اجلسوا. | ماذا تحبون أن تشربوا؟ | عندنا عصير، ماء، شاي…"],
    ["B", "Ein Wasser, bitte.", "ماء من فضلك."],
    ["C", "Das Essen ist gleich fertig. | Es gibt Gemüseauflauf und Reis, ganz ohne Fleisch.", "الطعام جاهز بعد قليل. | يوجد غراتان خضار وأرز، بدون لحم أبداً."],
    ["B", "Das riecht schon super!", "رائحته رائعة!"],
    ["A", "Eure Wohnung ist wirklich gemütlich.", "شقتكم مريحة جداً."],
    ["C", "Danke! | Wir wohnen hier seit zehn Jahren. | Wie lange seid ihr schon in Wesel?", "شكراً! | نسكن هنا منذ عشر سنوات. | منذ متى أنتم في فيزل؟"],
    ["B", "Seit vier Jahren. | Am Anfang war alles neu, aber jetzt fühlen wir uns hier zu Hause.", "منذ أربع سنوات. | في البداية كان كل شيء جديداً، لكن الآن نشعر أننا في بيتنا."],
    ["C", "Das freut mich zu hören. | So, guten Appetit zusammen!", "يسعدني سماع ذلك. | تفضلوا، بالهناء والشفاء جميعاً!"],
    ["B", "Danke, gleichfalls! | Sabine, das schmeckt wirklich sehr lecker. | Kannst du mir das Rezept geben?", "شكراً، ولكم كذلك! | زابينه، هذا لذيذ جداً فعلاً. | هل تعطينني الوصفة؟"],
    ["C", "Klar, und du mir dafür das Rezept für Baklava!", "طبعاً، وأنت تعطيني بالمقابل وصفة البقلاوة!"]
  ],
  phrases: [
    ["Schön, dass ihr da seid!", "جميل أنكم هنا!"],
    ["Wir haben euch eine Kleinigkeit mitgebracht", "أحضرنا لكم شيئاً بسيطاً"],
    ["Das hättet ihr nicht machen müssen", "ما كان عليكم أن تتكلفوا"],
    ["Sollen wir die Schuhe ausziehen?", "هل نخلع الأحذية؟"],
    ["Wie ihr möchtet", "كما تحبون"],
    ["Das riecht super", "رائحته رائعة"],
    ["Kannst du mir das Rezept geben?", "هل تعطيني الوصفة؟"]
  ],
  vocab: [
    ["die Kleinigkeit", "الشيء البسيط"],
    ["die Hausschuhe", "شباشب البيت"],
    ["der Auflauf", "الغراتان (طبق بالفرن)"],
    ["riechen", "يشمّ / رائحته"],
    ["gemütlich", "مريح"],
    ["das Rezept, -e", "الوصفة"]
  ],
  tip: "عند الزيارة الأولى من الطبيعي أن تحضر هدية بسيطة: أزهار، حلويات، أو شيئاً من مطبخك. تعال في الموعد أو بعده بخمس دقائق كحد أقصى. «Das hättet ihr nicht machen müssen» عبارة مجاملة وليست رفضاً.",
  quiz: [
    { q: "Was bringen Majed und seine Frau mit?", qa: "ماذا أحضرا؟", o: ["Blumen", "Baklava", "Wein"], a: 1, e: "من مخبز ابن عمه." },
    { q: "Was gibt es zu essen?", qa: "ماذا يوجد للأكل؟", o: ["Hähnchen", "Gemüseauflauf und Reis", "Pizza"], a: 1, e: "«ganz ohne Fleisch»." },
    { q: "Seit wann wohnt Majed in Wesel?", qa: "منذ متى في فيزل؟", o: ["Seit zehn Jahren", "Seit vier Jahren", "Seit einem Jahr"], a: 1, e: "هذا ما قاله." },
    { q: "Was möchte Sabine haben?", qa: "ماذا تريد زابينه؟", o: ["Geld", "Das Baklava-Rezept", "Hausschuhe"], a: 1, e: "بالمقابل." },
    { q: "Ergänzen Sie: „Schön, dass ihr … seid!“", qa: "أكمل", t: 1, a: ["da"], s: "Schön, dass ihr da seid!", e: "= هنا." }
  ]
},
{
  id: "top43", col: "top", level: 2, topic: "freizeit",
  title: "Eine Geburtstagsfeier planen", title_ar: "التخطيط لحفلة عيد ميلاد",
  setting_ar: "في دورة الاندماج: نادية وأحمد يخططان معاً لحفلة مفاجئة لمعلمتهم في آخر يوم من الدورة (مثل الجزء الثالث من امتحان DTZ).",
  speakers: { A: { name: "Nadia", role: "مشاركة في الدورة", g: "f" }, B: { name: "Ahmad", role: "مشارك في الدورة", g: "m" } },
  lines: [
    ["A", "Ahmad, unsere Lehrerin hat nächsten Freitag Geburtstag, und es ist auch der letzte Kurstag. | Sollen wir eine kleine Feier organisieren?", "أحمد، معلمتنا عيد ميلادها الجمعة القادمة، وهو أيضاً آخر يوم في الدورة. | هل ننظّم حفلة صغيرة؟"],
    ["B", "Gute Idee! | Wo sollen wir feiern, im Kursraum oder in einem Café?", "فكرة جيدة! | أين نحتفل، في قاعة الدورة أم في مقهى؟"],
    ["A", "Ich finde, im Kursraum ist es besser. | Das ist kostenlos, und alle sind sowieso da.", "أرى أن قاعة الدورة أفضل. | إنها مجانية والكل موجود على أي حال."],
    ["B", "Stimmt. | Aber wir müssen vorher die Schulleitung fragen. | Das kann ich übernehmen.", "صحيح. | لكن يجب أن نسأل إدارة المدرسة قبل ذلك. | أستطيع أن أتولّى ذلك."],
    ["A", "Super. | Was machen wir mit dem Essen?", "ممتاز. | ماذا نفعل بالطعام؟"],
    ["B", "Jeder bringt etwas aus seinem Land mit. | So gibt es ein internationales Buffet.", "كل واحد يحضر شيئاً من بلده. | وهكذا يكون عندنا بوفيه عالمي."],
    ["A", "Das gefällt mir! | Ich mache eine Liste, damit nicht alle Kuchen mitbringen.", "هذا يعجبني! | سأعمل قائمة كي لا يحضر الجميع كعكاً."],
    ["B", "Und ein Geschenk? | Was meinst du?", "وهدية؟ | ما رأيك؟"],
    ["A", "Vielleicht einen Gutschein für eine Buchhandlung. | Sie liest doch so gern.", "ربما قسيمة لمكتبة بيع الكتب. | إنها تحب القراءة كثيراً."],
    ["B", "Gute Idee. | Wenn jeder drei Euro gibt, haben wir etwa fünfundvierzig Euro. | Wer sammelt das Geld?", "فكرة جيدة. | إن دفع كل واحد ثلاثة يورو يصبح عندنا حوالي خمسة وأربعين يورو. | من يجمع المال؟"],
    ["A", "Das mache ich, und ich kaufe den Gutschein am Mittwoch. | Kannst du eine Karte besorgen, auf der alle unterschreiben?", "أنا أفعل ذلك، وأشتري القسيمة يوم الأربعاء. | هل تستطيع إحضار بطاقة يوقّع عليها الجميع؟"],
    ["B", "Ja, klar. | Wann fangen wir an?", "نعم طبعاً. | متى نبدأ؟"],
    ["A", "Nach der Pause, um elf Uhr. | Dann haben wir eine Stunde bis Kursende.", "بعد الاستراحة، الساعة الحادية عشرة. | فيكون لدينا ساعة حتى نهاية الدورة."],
    ["B", "Und wer bleibt danach und räumt auf?", "ومن يبقى بعد ذلك ويرتّب؟"],
    ["A", "Wir beide und alle, die Zeit haben. | Also, fassen wir zusammen: | Ich mache die Essensliste und kaufe den Gutschein, du fragst die Schulleitung und besorgst die Karte.", "نحن الاثنان وكل من عنده وقت. | إذن لنلخّص: | أنا أعمل قائمة الطعام وأشتري القسيمة، وأنت تسأل الإدارة وتحضر البطاقة."],
    ["B", "Perfekt, so machen wir es!", "ممتاز، هكذا نفعل!"]
  ],
  phrases: [
    ["Sollen wir … organisieren?", "هل ننظّم …؟"],
    ["Ich finde, … ist besser", "أرى أن … أفضل"],
    ["Das kann ich übernehmen", "أستطيع أن أتولى ذلك"],
    ["Das gefällt mir", "هذا يعجبني"],
    ["Was meinst du?", "ما رأيك؟"],
    ["Wer sammelt das Geld?", "من يجمع المال؟"],
    ["Fassen wir zusammen", "لنلخّص"],
    ["So machen wir es!", "هكذا نفعل!"]
  ],
  vocab: [
    ["die Feier, -n", "الحفلة"],
    ["der Kursraum", "قاعة الدورة"],
    ["die Schulleitung", "إدارة المدرسة"],
    ["das Buffet", "البوفيه"],
    ["die Buchhandlung", "مكتبة بيع الكتب"],
    ["besorgen", "يحضر / يؤمّن"],
    ["aufräumen", "يرتّب"]
  ],
  tip: "في امتحان DTZ (الجزء الثالث) وفي Goethe B1 تخطّطان شيئاً معاً: اقترح، وردّ على الاقتراح، ووزّعا المهام، ولخّصا في النهاية. عبارات مفيدة: «Ich schlage vor …»، «Gute Idee, aber …»، «Wer macht was?».",
  quiz: [
    { q: "Warum feiern sie?", qa: "لماذا يحتفلان؟", o: ["Ahmad hat Geburtstag", "Die Lehrerin hat Geburtstag und es ist der letzte Kurstag", "Prüfung bestanden"], a: 1, e: "هذا ما قالته نادية." },
    { q: "Wo feiern sie?", qa: "أين يحتفلان؟", o: ["Im Café", "Im Kursraum", "Bei Nadia"], a: 1, e: "مجاني والكل موجود." },
    { q: "Was schenken sie?", qa: "ماذا يهديان؟", o: ["Blumen", "Einen Gutschein für eine Buchhandlung", "Einen Kuchen"], a: 1, e: "تحب القراءة." },
    { q: "Was macht Ahmad?", qa: "ماذا يفعل أحمد؟", o: ["Er kauft den Gutschein", "Er fragt die Schulleitung und besorgt die Karte", "Er sammelt das Geld"], a: 1, e: "حسب التلخيص." },
    { q: "Ergänzen Sie: „Das kann ich …“ (= diese Aufgabe nehme ich)", qa: "أكمل", t: 1, a: ["übernehmen", "uebernehmen"], s: "Das kann ich übernehmen.", e: "= أتولّى ذلك." }
  ]
},
{
  id: "top44", col: "top", level: 1, topic: "freizeit",
  title: "Über Hobbys sprechen: Im Sportverein", title_ar: "الحديث عن الهوايات: في النادي الرياضي",
  setting_ar: "السيد كنان يريد الانضمام إلى نادي كرة الطاولة في حيّه. مدرّب النادي يسأله عن هواياته ويشرح كيف يجري التدريب.",
  speakers: { A: { name: "Herr Möller", role: "مدرّب في النادي", g: "m" }, B: { name: "Herr Kenan", role: "مهتم", g: "m" } },
  lines: [
    ["A", "Hallo, du bist Kenan, oder? | Wir hatten telefoniert.", "أهلاً، أنت كنان، صحيح؟ | تحدثنا على الهاتف."],
    ["B", "Ja, genau. | Schön, dich kennenzulernen!", "نعم، تماماً. | سعيد بالتعرف عليك!"],
    ["A", "Spielst du schon lange Tischtennis?", "هل تلعب كرة الطاولة منذ زمن؟"],
    ["B", "In Syrien habe ich als Jugendlicher viel gespielt, aber jetzt seit Jahren nicht mehr. | Ich will wieder anfangen, weil ich mehr Sport machen möchte.", "في سوريا لعبت كثيراً في شبابي، لكن الآن لم ألعب منذ سنوات. | أريد أن أعود لأنني أريد أن أمارس رياضة أكثر."],
    ["A", "Super. | Was machst du sonst noch gern in deiner Freizeit?", "ممتاز. | ماذا تحب أن تفعل أيضاً في وقت فراغك؟"],
    ["B", "Ich fotografiere gern, vor allem die Natur am Rhein. | Und ich lese viel, im Moment Krimis auf Deutsch, das ist gut für die Sprache.", "أحب التصوير، خاصة الطبيعة عند نهر الراين. | وأقرأ كثيراً، حالياً روايات بوليسية بالألمانية، فهذا جيد للغة."],
    ["A", "Respekt! | Bei uns ist das Training dienstags und freitags von neunzehn bis einundzwanzig Uhr. | Du kannst dreimal kostenlos mitmachen.", "أحسنت! | عندنا التدريب يومي الثلاثاء والجمعة من السابعة حتى التاسعة مساءً. | تستطيع المشاركة ثلاث مرات مجاناً."],
    ["B", "Was kostet die Mitgliedschaft danach?", "كم يكلّف الاشتراك بعد ذلك؟"],
    ["A", "Hundertzwanzig Euro im Jahr für Erwachsene. | Wenn du Grundsicherung bekommst oder wenig Einkommen hast, gibt es einen ermäßigten Beitrag.", "مئة وعشرون يورو في السنة للبالغين. | إن كنت تتلقى مساعدات أو دخلك قليل يوجد اشتراك مخفّض."],
    ["B", "Gut zu wissen. | Brauche ich einen eigenen Schläger?", "جيد أن أعرف. | هل أحتاج مضرباً خاصاً بي؟"],
    ["A", "Am Anfang nicht, wir haben Schläger im Verein. | Bring einfach Sportschuhe mit heller Sohle mit, damit der Boden sauber bleibt.", "في البداية لا، عندنا مضارب في النادي. | فقط أحضر حذاء رياضياً بنعل فاتح كي تبقى الأرضية نظيفة."],
    ["B", "Mache ich. | Und gibt es auch Turniere?", "سأفعل. | وهل توجد بطولات أيضاً؟"],
    ["A", "Ja, und im Sommer machen wir ein Vereinsfest. | Da lernst du alle kennen.", "نعم، وفي الصيف نقيم حفلة للنادي. | هناك تتعرف على الجميع."],
    ["B", "Das klingt toll. | Dann bis Dienstag!", "هذا رائع. | إذن إلى الثلاثاء!"]
  ],
  phrases: [
    ["Schön, dich kennenzulernen!", "سعيد بالتعرف عليك!"],
    ["Spielst du schon lange …?", "هل تلعب … منذ زمن؟"],
    ["Was machst du gern in deiner Freizeit?", "ماذا تحب أن تفعل في وقت فراغك؟"],
    ["vor allem", "خاصةً"],
    ["Gut zu wissen", "جيد أن أعرف"],
    ["mitmachen", "يشارك"]
  ],
  vocab: [
    ["der Sportverein", "النادي الرياضي"],
    ["das Tischtennis", "كرة الطاولة"],
    ["fotografieren", "يصوّر"],
    ["der Krimi, -s", "الرواية البوليسية"],
    ["der Beitrag", "الاشتراك (الرسوم)"],
    ["der Schläger", "المضرب"],
    ["die Sohle", "نعل الحذاء"],
    ["das Vereinsfest", "حفلة النادي"]
  ],
  tip: "النوادي (Vereine) أفضل طريقة لتكوين صداقات مع ألمان. كثير منها يسمح بتجربة مجانية، وتوجد اشتراكات مخفضة. للأطفال يمكن أحياناً دفع الاشتراك عن طريق «Bildung und Teilhabe».",
  quiz: [
    { q: "Welchen Sport möchte Kenan machen?", qa: "أيّ رياضة؟", o: ["Fußball", "Tischtennis", "Schwimmen"], a: 1, e: "هذا موضوع الحوار." },
    { q: "Was fotografiert er gern?", qa: "ماذا يحب أن يصوّر؟", o: ["Menschen", "Die Natur am Rhein", "Autos"], a: 1, e: "«vor allem die Natur am Rhein»." },
    { q: "Wann ist das Training?", qa: "متى التدريب؟", o: ["Montags und mittwochs", "Dienstags und freitags 19–21 Uhr", "Am Wochenende"], a: 1, e: "هذا ما قاله المدرّب." },
    { q: "Was muss er mitbringen?", qa: "ماذا يحضر؟", o: ["Einen Schläger", "Sportschuhe mit heller Sohle", "Ein Attest"], a: 1, e: "المضارب موجودة." },
    { q: "Ergänzen Sie: „Was machst du gern in deiner …?“", qa: "أكمل", t: 1, a: ["freizeit"], s: "Freizeit", e: "= وقت الفراغ." }
  ]
},
{
  id: "top45", col: "top", level: 1, topic: "smalltalk",
  title: "Montagmorgen: Wie war dein Wochenende?", title_ar: "صباح الإثنين: كيف كانت عطلتك؟",
  setting_ar: "صباح الإثنين في المطبخ الصغير في العمل. الزميلة يوليا والسيد رامي يتحدثان عن عطلة نهاية الأسبوع والطقس.",
  speakers: { A: { name: "Julia", role: "زميلة", g: "f" }, B: { name: "Rami", role: "زميل", g: "m" } },
  lines: [
    ["A", "Morgen, Rami! | Na, wie war dein Wochenende?", "صباح الخير يا رامي! | إذن، كيف كانت عطلتك؟"],
    ["B", "Morgen! | Ganz schön, danke. | Am Samstag waren wir mit den Kindern im Zoo in Duisburg.", "صباح الخير! | جميلة جداً، شكراً. | يوم السبت ذهبنا مع الأطفال إلى حديقة الحيوان في دويسبورغ."],
    ["A", "Oh, wie schön! | Bei dem Wetter? | Es hat doch den ganzen Samstag geregnet.", "أوه، جميل! | في هذا الطقس؟ | لقد أمطرت طوال السبت."],
    ["B", "Ja, leider. | Aber die Kinder fanden es trotzdem toll, besonders die Delfine. | Und du?", "نعم، للأسف. | لكن الأطفال استمتعوا مع ذلك، خاصة بالدلافين. | وأنتِ؟"],
    ["A", "Ich war ganz faul. | Am Samstag habe ich nur auf dem Sofa gelegen und eine Serie geschaut. | Am Sonntag bin ich mit Freunden Fahrrad gefahren, da war es ja endlich sonnig.", "كنت كسولة تماماً. | يوم السبت استلقيت على الكنبة فقط وشاهدت مسلسلاً. | يوم الأحد ركبت الدراجة مع أصدقاء، فقد كان الجو مشمساً أخيراً."],
    ["B", "Wo seid ihr gefahren?", "أين ركبتم الدراجة؟"],
    ["A", "Am Rhein entlang bis nach Xanten. | Ungefähr vierzig Kilometer.", "على طول نهر الراين حتى كسانتن. | حوالي أربعين كيلومتراً."],
    ["B", "Respekt, das ist weit! | Ich war am Sonntag nur im Garten. | Ich habe endlich die Hecke geschnitten.", "أحسنتِ، هذا بعيد! | أنا كنت يوم الأحد في الحديقة فقط. | قصصت السياج أخيراً."],
    ["A", "Auch nicht schlecht. | Weißt du, wie das Wetter diese Woche wird?", "هذا ليس سيئاً أيضاً. | هل تعرف كيف سيكون الطقس هذا الأسبوع؟"],
    ["B", "Ich habe gehört, es wird kälter. | Ab Mittwoch soll es nachts sogar Frost geben.", "سمعت أنه سيبرد. | ومن الأربعاء يُقال إنه سيكون هناك صقيع في الليل."],
    ["A", "Oh nein, schon? | Dann muss ich die Winterjacke rausholen.", "أوه لا، منذ الآن؟ | إذن يجب أن أُخرج سترة الشتاء."],
    ["B", "Und ich muss morgens das Auto freikratzen. | So, ich muss los, um neun habe ich eine Besprechung.", "وأنا يجب أن أكشط الجليد عن السيارة صباحاً. | حسناً، يجب أن أذهب، عندي اجتماع الساعة التاسعة."],
    ["A", "Viel Erfolg! | Bis später in der Mittagspause!", "بالتوفيق! | إلى اللقاء لاحقاً في استراحة الغداء!"]
  ],
  phrases: [
    ["Na, wie war dein Wochenende?", "إذن، كيف كانت عطلتك؟"],
    ["Ganz schön, danke", "جميلة جداً، شكراً"],
    ["bei dem Wetter", "في هذا الطقس"],
    ["Ich war ganz faul", "كنت كسولاً تماماً"],
    ["am Rhein entlang", "على طول الراين"],
    ["Es soll … geben", "يُقال إنه سيكون …"],
    ["Ich muss los", "يجب أن أذهب"],
    ["Bis später!", "إلى اللقاء لاحقاً!"]
  ],
  vocab: [
    ["das Wochenende", "عطلة نهاية الأسبوع"],
    ["regnen", "تمطر"],
    ["sonnig", "مشمس"],
    ["die Serie, -n", "المسلسل"],
    ["die Hecke", "السياج النباتي"],
    ["der Frost", "الصقيع"],
    ["freikratzen", "يكشط الجليد"],
    ["die Besprechung", "الاجتماع"]
  ],
  tip: "«Wie war dein Wochenende?» سؤال شائع جداً صباح الإثنين في العمل. لا يحتاج جواباً طويلاً: جملتان عما فعلته ثم سؤال «Und du?». الطقس موضوع آمن ومحبّب للحديث القصير.",
  quiz: [
    { q: "Wo war Rami am Samstag?", qa: "أين كان رامي السبت؟", o: ["Im Kino", "Im Zoo in Duisburg", "Am Rhein"], a: 1, e: "مع الأطفال." },
    { q: "Wie war das Wetter am Samstag?", qa: "كيف كان الطقس السبت؟", o: ["Sonnig", "Es hat geregnet", "Es hat geschneit"], a: 1, e: "«den ganzen Samstag geregnet»." },
    { q: "Wie weit ist Julia Fahrrad gefahren?", qa: "كم كيلومتراً ركبت؟", o: ["14 km", "Ungefähr 40 km", "100 km"], a: 1, e: "«Ungefähr vierzig Kilometer»." },
    { q: "Was soll ab Mittwoch kommen?", qa: "ماذا سيأتي من الأربعاء؟", o: ["Hitze", "Frost in der Nacht", "Sturm"], a: 1, e: "هذا ما سمعه." },
    { q: "Ergänzen Sie: „Na, wie war dein …?“", qa: "أكمل", t: 1, a: ["wochenende"], s: "Wochenende", e: "= عطلة نهاية الأسبوع." }
  ]
},
{
  id: "top46", col: "top", level: 1, topic: "arbeit",
  title: "In der Kantine: Die neue Kollegin", title_ar: "في مطعم العمل: الزميلة الجديدة",
  setting_ar: "السيدة سلمى بدأت هذا الأسبوع العمل في مستودع. في استراحة الغداء يجلس بجانبها زميل ويتعرف عليها.",
  speakers: { A: { name: "Markus", role: "زميل", g: "m" }, B: { name: "Frau Salma", role: "زميلة جديدة", g: "f" } },
  lines: [
    ["A", "Hallo, ist hier noch frei?", "أهلاً، هل هذا المكان شاغر؟"],
    ["B", "Ja, klar, setz dich.", "نعم طبعاً، اجلس."],
    ["A", "Du bist neu hier, oder? | Ich bin Markus, ich arbeite im Wareneingang.", "أنتِ جديدة هنا، صحيح؟ | أنا ماركوس، أعمل في استلام البضائع."],
    ["B", "Ja, ich habe am Montag angefangen. | Ich heiße Salma und bin in der Kommissionierung.", "نعم، بدأت يوم الإثنين. | اسمي سلمى وأعمل في تجهيز الطلبيات."],
    ["A", "Und, wie gefällt es dir bis jetzt?", "وكيف يعجبك العمل حتى الآن؟"],
    ["B", "Gut, die Kollegen sind nett. | Nur der Scanner ist noch ein bisschen kompliziert für mich.", "جيد، الزملاء لطفاء. | فقط جهاز المسح ما زال معقداً قليلاً بالنسبة لي."],
    ["A", "Das geht allen am Anfang so. | Nach einer Woche machst du das im Schlaf. | Wenn du Fragen hast, frag ruhig.", "هكذا الجميع في البداية. | بعد أسبوع ستفعلينه وأنتِ نائمة. | إن كان عندك أسئلة اسألي بلا تردد."],
    ["B", "Danke, das ist nett. | Wie lange arbeitest du schon hier?", "شكراً، هذا لطيف. | منذ متى تعمل هنا؟"],
    ["A", "Seit sechs Jahren. | Vorher war ich Busfahrer, aber die Schichten waren zu anstrengend.", "منذ ست سنوات. | قبل ذلك كنت سائق باص، لكن المناوبات كانت متعبة جداً."],
    ["B", "Ich verstehe. | Das Essen hier ist übrigens gar nicht schlecht.", "أفهم. | بالمناسبة الأكل هنا ليس سيئاً أبداً."],
    ["A", "Ja, mittwochs gibt es immer Currywurst, das ist der Lieblingstag von allen. | Aber es gibt auch jeden Tag ein vegetarisches Gericht.", "نعم، كل أربعاء يوجد كاري فورست، وهو اليوم المفضّل للجميع. | لكن يوجد أيضاً كل يوم طبق نباتي."],
    ["B", "Gut zu wissen. | Wie bezahlt man hier eigentlich?", "جيد أن أعرف. | بالمناسبة كيف يدفع المرء هنا؟"],
    ["A", "Mit dem Mitarbeiterausweis. | Den lädst du am Automaten neben der Tür mit Geld auf.", "ببطاقة الموظف. | تشحنينها بالمال في الآلة بجانب الباب."],
    ["B", "Ah, deshalb hat die Kassiererin vorhin so komisch geguckt!", "آه، لهذا نظرت إليّ الكاشيرة بغرابة قبل قليل!"],
    ["A", "Ha, keine Sorge, das passiert jedem Neuen. | Komm, ich zeige dir nach dem Essen den Automaten.", "ها، لا تقلقي، يحدث هذا لكل شخص جديد. | تعالي، سأريك الآلة بعد الأكل."]
  ],
  phrases: [
    ["Ist hier noch frei?", "هل المكان شاغر؟"],
    ["Wie gefällt es dir bis jetzt?", "كيف يعجبك حتى الآن؟"],
    ["Das geht allen am Anfang so", "هكذا الجميع في البداية"],
    ["im Schlaf", "وأنت نائم (بسهولة جداً)"],
    ["Frag ruhig", "اسأل بلا تردد"],
    ["Gut zu wissen", "جيد أن أعرف"],
    ["Keine Sorge", "لا تقلق"]
  ],
  vocab: [
    ["die Kantine", "مطعم العمل"],
    ["der Wareneingang", "قسم استلام البضائع"],
    ["die Kommissionierung", "تجهيز الطلبيات"],
    ["der Scanner", "جهاز المسح"],
    ["anstrengend", "متعب"],
    ["der Mitarbeiterausweis", "بطاقة الموظف"],
    ["aufladen", "يشحن (رصيداً)"]
  ],
  tip: "استراحة الغداء فرصة ذهبية للحديث القصير مع الزملاء. في كثير من أماكن العمل يتكلم الزملاء بـ «du». إن لم تكن متأكداً ابدأ بـ «Sie» أو اسأل: «Sagt man hier du?».",
  quiz: [
    { q: "Wo arbeitet Markus?", qa: "أين يعمل ماركوس؟", o: ["In der Kommissionierung", "Im Wareneingang", "In der Kantine"], a: 1, e: "هذا ما قاله." },
    { q: "Was ist für Salma noch kompliziert?", qa: "ما المعقد بالنسبة لسلمى؟", o: ["Die Kollegen", "Der Scanner", "Die Kantine"], a: 1, e: "هذا ما قالته." },
    { q: "Was war Markus früher?", qa: "ماذا كان ماركوس سابقاً؟", o: ["Koch", "Busfahrer", "Lehrer"], a: 1, e: "هذا ما قاله." },
    { q: "Wie bezahlt man in der Kantine?", qa: "كيف يدفع المرء في المطعم؟", o: ["Bar", "Mit dem Mitarbeiterausweis", "Mit dem Handy"], a: 1, e: "هذا ما قاله." },
    { q: "Ergänzen Sie: „Ist hier noch …?“", qa: "أكمل", t: 1, a: ["frei"], s: "Ist hier noch frei?", e: "= شاغر." }
  ]
},
{
  id: "top47", col: "top", level: 2, topic: "arbeit",
  title: "Schicht tauschen und Urlaub beantragen", title_ar: "تبديل المناوبة وطلب الإجازة",
  setting_ar: "السيد يحيى يعمل في دار رعاية. يريد إجازة في عيد الفطر، ويحتاج أن يبدّل مناوبة مع زميلة، ثم يتكلّم مع مديرة القسم.",
  speakers: { A: { name: "Herr Yahya", role: "مساعد تمريض", g: "m" }, B: { name: "Anna", role: "زميلة", g: "f" }, C: { name: "Frau Krämer", role: "مديرة القسم", g: "f" } },
  lines: [
    ["A", "Anna, hast du kurz Zeit? | Ich habe eine Bitte.", "آنا، هل عندك وقت قصير؟ | عندي طلب."],
    ["B", "Klar, was gibt's?", "طبعاً، ماذا هناك؟"],
    ["A", "Nächsten Monat ist das Zuckerfest, und ich habe am Montag Frühdienst. | Könntest du mit mir tauschen? | Ich übernehme dafür deinen Spätdienst am Freitag.", "الشهر القادم عيد الفطر، وعندي يوم الإثنين مناوبة صباحية. | هل تبدّلين معي؟ | وبالمقابل آخذ مناوبتك المسائية يوم الجمعة."],
    ["B", "Freitagabend? | Das wäre perfekt, da hat meine Tochter einen Auftritt in der Schule. | Abgemacht!", "مساء الجمعة؟ | هذا مثالي، ابنتي عندها عرض في المدرسة. | اتفقنا!"],
    ["A", "Super, danke! | Ich sage Frau Krämer Bescheid.", "ممتاز، شكراً! | سأخبر السيدة كريمر."],
    ["A", "Frau Krämer, haben Sie einen Moment?", "سيدة كريمر، هل عندك لحظة؟"],
    ["C", "Ja, kommen Sie rein, Herr Yahya.", "نعم، تفضل يا سيد يحيى."],
    ["A", "Anna und ich möchten zwei Schichten tauschen: | Ich arbeite ihren Spätdienst am Freitag, sie meinen Frühdienst am Montag. | Ist das in Ordnung?", "أنا وآنا نريد تبديل مناوبتين: | أنا أعمل مناوبتها المسائية يوم الجمعة، وهي مناوبتي الصباحية يوم الإثنين. | هل هذا مقبول؟"],
    ["C", "Wenn Sie beide einverstanden sind, ja. | Tragen Sie es bitte selbst in den Dienstplan ein.", "إن كنتما موافقين، نعم. | سجّلا ذلك بنفسيكما في جدول المناوبات."],
    ["A", "Mache ich. | Und ich möchte noch Urlaub beantragen, und zwar für die zwei Wochen im August.", "سأفعل. | وأريد أيضاً طلب إجازة، وتحديداً لأسبوعين في آب."],
    ["C", "August ist schwierig, da sind schon drei Kollegen im Urlaub. | Geht auch September?", "آب صعب، ثلاثة زملاء في إجازة حينها. | هل أيلول ممكن؟"],
    ["A", "Hm, ich wollte mit meiner Familie die Großeltern besuchen, wenn die Kinder Ferien haben. | Wäre wenigstens eine Woche im August möglich?", "هممم، أردت أن أزور الجدّين مع عائلتي عندما يكون الأطفال في عطلة. | هل أسبوع واحد على الأقل في آب ممكن؟"],
    ["C", "Die letzte Augustwoche könnte gehen. | Dann noch eine Woche Anfang September, da sind in NRW noch Ferien.", "الأسبوع الأخير من آب قد يمشي. | ثم أسبوع في بداية أيلول، فالعطلة في NRW ما زالت مستمرة حينها."],
    ["A", "Das ist ein guter Kompromiss. | Ich stelle den Antrag heute noch im System.", "هذا حل وسط جيد. | سأقدّم الطلب اليوم في النظام."],
    ["C", "Gut, ich genehmige ihn dann bis Ende der Woche.", "جيد، سأوافق عليه حتى نهاية الأسبوع."]
  ],
  phrases: [
    ["Hast du kurz Zeit?", "هل عندك وقت قصير؟"],
    ["Ich habe eine Bitte", "عندي طلب"],
    ["Könntest du mit mir tauschen?", "هل تبدّل معي؟"],
    ["Ich übernehme dafür …", "بالمقابل آخذ …"],
    ["Wenn Sie beide einverstanden sind", "إن كنتما موافقين"],
    ["Urlaub beantragen", "يطلب إجازة"],
    ["Das ist ein guter Kompromiss", "هذا حل وسط جيد"]
  ],
  vocab: [
    ["die Schicht / der Dienst", "المناوبة"],
    ["der Frühdienst / Spätdienst", "المناوبة الصباحية / المسائية"],
    ["das Zuckerfest", "عيد الفطر"],
    ["der Dienstplan", "جدول المناوبات"],
    ["der Auftritt", "العرض (على المسرح)"],
    ["genehmigen", "يوافق"],
    ["der Antrag", "الطلب"]
  ],
  tip: "اطلب الإجازة مبكراً، خصوصاً في عطلة المدارس والأعياد. إن احتجت يوماً حراً في عيد يمكنك اقتراح تبديل المناوبة مع زميل أولاً، ثم إخبار المسؤول. كن مرناً واقترح حلولاً.",
  quiz: [
    { q: "Warum möchte Yahya am Montag frei haben?", qa: "لماذا يريد يحيى الإثنين؟", o: ["Arzttermin", "Zuckerfest", "Umzug"], a: 1, e: "عيد الفطر." },
    { q: "Warum ist Anna mit dem Tausch zufrieden?", qa: "لماذا آنا راضية؟", o: ["Sie arbeitet gern früh", "Ihre Tochter hat am Freitag einen Auftritt", "Sie braucht Geld"], a: 1, e: "هذا ما قالته." },
    { q: "Warum ist der August schwierig?", qa: "لماذا آب صعب؟", o: ["Viel Arbeit", "Drei Kollegen sind schon im Urlaub", "Die Chefin ist weg"], a: 1, e: "هذا ما قالته." },
    { q: "Welchen Urlaub bekommt Yahya?", qa: "أيّ إجازة يحصل عليها؟", o: ["Zwei Wochen im August", "Letzte Augustwoche und eine Woche Anfang September", "Nur September"], a: 1, e: "الحل الوسط." },
    { q: "Ergänzen Sie: „Ich möchte Urlaub …“", qa: "أكمل", t: 1, a: ["beantragen"], s: "Ich möchte Urlaub beantragen.", e: "= يطلب." }
  ]
},
{
  id: "top48", col: "top", level: 3, topic: "arbeit",
  title: "Einen Fehler zugeben", title_ar: "الاعتراف بخطأ",
  setting_ar: "السيد هادي يعمل في مكتب شركة نقل. أرسل بالخطأ طلبية إلى العنوان الخطأ. يذهب إلى مديره بنفسه قبل أن يشتكي الزبون.",
  speakers: { A: { name: "Herr Hadi", role: "موظف مكتب", g: "m" }, B: { name: "Herr Schäfer", role: "مدير الفريق", g: "m" } },
  lines: [
    ["A", "Herr Schäfer, haben Sie zwei Minuten? | Ich muss Ihnen leider etwas sagen.", "سيد شيفر، هل عندك دقيقتان؟ | للأسف يجب أن أخبرك بشيء."],
    ["B", "Ja, natürlich. | Was ist los?", "نعم طبعاً. | ماذا هناك؟"],
    ["A", "Ich habe gestern bei der Lieferung für die Firma Becker die falsche Adresse eingegeben. | Die Ware ist jetzt in Dinslaken statt in Wesel.", "أدخلت أمس العنوان الخطأ في توصيلة شركة بيكر. | البضاعة الآن في دينسلاكن بدل فيزل."],
    ["B", "Oh. | Weiß der Kunde das schon?", "أوه. | هل يعرف الزبون ذلك؟"],
    ["A", "Noch nicht. | Ich wollte zuerst mit Ihnen sprechen. | Aber ich habe schon eine Lösung vorbereitet.", "ليس بعد. | أردت أن أكلّمك أولاً. | لكنني حضّرت حلاً."],
    ["B", "Ich höre.", "أسمعك."],
    ["A", "Unser Fahrer Herr Krause ist heute Nachmittag sowieso in Dinslaken. | Er kann die Ware abholen und um sechzehn Uhr nach Wesel bringen. | Ich habe ihn schon gefragt, er macht das.", "سائقنا السيد كراوزه في دينسلاكن بعد الظهر على أي حال. | يستطيع أخذ البضاعة وإيصالها إلى فيزل الساعة الرابعة. | سألته مسبقاً، وهو موافق."],
    ["B", "Gut mitgedacht. | Und wie ist das passiert?", "تفكير جيد. | وكيف حدث ذلك؟"],
    ["A", "Im System waren zwei Adressen für den Kunden gespeichert, und ich habe die alte genommen. | Ich hätte das besser kontrollieren müssen, das tut mir leid.", "كان في النظام عنوانان محفوظان للزبون، وأخذت القديم. | كان عليّ أن أتحقق بشكل أفضل، أنا آسف."],
    ["B", "Fehler passieren. | Wichtig ist, dass Sie es sofort gesagt haben. | Rufen Sie bitte jetzt den Kunden an und erklären Sie es ihm ehrlich.", "الأخطاء تحدث. | المهم أنك قلت ذلك فوراً. | من فضلك اتصل الآن بالزبون واشرح له بصدق."],
    ["A", "Mache ich. | Und ich lösche die alte Adresse im System, damit das nicht noch einmal passiert.", "سأفعل. | وسأحذف العنوان القديم من النظام كي لا يتكرّر ذلك."],
    ["B", "Sehr gut. | Schreiben Sie das bitte auch kurz in unseren Team-Chat, vielleicht haben andere Kunden das gleiche Problem.", "جيد جداً. | اكتب ذلك أيضاً باختصار في دردشة الفريق، ربما لدى زبائن آخرين المشكلة نفسها."],
    ["A", "Gute Idee. | Danke, dass Sie so ruhig reagieren.", "فكرة جيدة. | شكراً لأنك تتصرف بهدوء."],
    ["B", "Ehrlichkeit ist mir lieber als Ausreden. | Gute Arbeit bei der Lösung!", "الصدق أحب إليّ من الأعذار. | عمل جيد في إيجاد الحل!"]
  ],
  phrases: [
    ["Haben Sie zwei Minuten?", "هل عندك دقيقتان؟"],
    ["Ich muss Ihnen leider etwas sagen", "للأسف يجب أن أخبرك بشيء"],
    ["Ich habe schon eine Lösung vorbereitet", "حضّرت حلاً"],
    ["Ich hätte das besser kontrollieren müssen", "كان عليّ أن أتحقق بشكل أفضل"],
    ["Fehler passieren", "الأخطاء تحدث"],
    ["damit das nicht noch einmal passiert", "كي لا يتكرّر"],
    ["Gut mitgedacht!", "تفكير جيد!"]
  ],
  vocab: [
    ["zugeben", "يعترف"],
    ["die Lieferung, -en", "التوصيلة"],
    ["eingeben", "يُدخل (بيانات)"],
    ["speichern", "يحفظ"],
    ["löschen", "يحذف"],
    ["die Ehrlichkeit", "الصدق"],
    ["die Ausrede, -n", "العذر"]
  ],
  tip: "في ألمانيا يُقدَّر كثيراً من يعترف بخطئه بسرعة. البنية الجيدة: ماذا حدث (باختصار) ← ما الحل ← كيف تمنع تكراره. لا تقدّم أعذاراً طويلة.",
  quiz: [
    { q: "Was war der Fehler?", qa: "ما الخطأ؟", o: ["Falsche Ware", "Falsche Adresse", "Zu spät geliefert"], a: 1, e: "هذا ما قاله." },
    { q: "Wo ist die Ware jetzt?", qa: "أين البضاعة الآن؟", o: ["In Wesel", "In Dinslaken", "Beim Kunden"], a: 1, e: "«in Dinslaken statt in Wesel»." },
    { q: "Wer bringt die Ware nach Wesel?", qa: "من يوصلها إلى فيزل؟", o: ["Herr Hadi", "Der Fahrer Herr Krause", "Der Kunde"], a: 1, e: "هذا ما رتّبه." },
    { q: "Was ist dem Chef wichtig?", qa: "ما المهم للمدير؟", o: ["Dass niemand es weiß", "Dass Hadi es sofort gesagt hat", "Dass Hadi bezahlt"], a: 1, e: "هذا ما قاله." },
    { q: "Ergänzen Sie: „… passieren.“ (= Niemand ist perfekt)", qa: "أكمل", t: 1, a: ["fehler"], s: "Fehler passieren.", e: "= الأخطاء تحدث." }
  ]
},
{
  id: "top49", col: "top", level: 2, topic: "arbeit",
  title: "Eine Frage zur Gehaltsabrechnung", title_ar: "سؤال عن كشف الراتب",
  setting_ar: "السيدة رزان تعمل في مطبخ فندق. في كشف راتبها ساعات أقل مما عملت. تسأل في قسم الموظفين.",
  speakers: { A: { name: "Frau Razan", role: "موظفة مطبخ", g: "f" }, B: { name: "Herr Otto", role: "موظف في قسم الموظفين", g: "m" } },
  lines: [
    ["A", "Guten Tag, Herr Otto. | Ich habe eine Frage zu meiner Gehaltsabrechnung für Oktober.", "نهارك سعيد، سيد أوتو. | عندي سؤال عن كشف راتبي لشهر تشرين الأول."],
    ["B", "Gern, worum geht es?", "بكل سرور، بخصوص ماذا؟"],
    ["A", "Hier stehen hundertvierzig Stunden. | Aber ich habe laut meinem Stundenzettel hundertachtundfünfzig Stunden gearbeitet.", "هنا مكتوب مئة وأربعون ساعة. | لكنني حسب ورقة ساعاتي عملت مئة وثمانياً وخمسين ساعة."],
    ["B", "Haben Sie den Stundenzettel dabei?", "هل معك ورقة الساعات؟"],
    ["A", "Ja, hier, mit Unterschrift von meiner Chefin. | Die Überstunden waren beim Hochzeitsfest am Wochenende.", "نعم، تفضل، مع توقيع مديرتي. | الساعات الإضافية كانت في حفلة الزفاف في عطلة نهاية الأسبوع."],
    ["B", "Einen Moment, ich schaue im System nach. | Ah, ich sehe: Die Stunden vom letzten Wochenende sind noch nicht eingetragen worden. | Das war unser Fehler.", "لحظة، سأنظر في النظام. | آه، أرى: ساعات عطلة نهاية الأسبوع الأخيرة لم تُسجّل بعد. | كان هذا خطأنا."],
    ["A", "Bekomme ich das Geld noch?", "هل سأحصل على المال؟"],
    ["B", "Ja, natürlich. | Die achtzehn Stunden werden mit der November-Abrechnung nachgezahlt, mit Sonntagszuschlag.", "نعم طبعاً. | الثماني عشرة ساعة ستُدفع مع كشف تشرين الثاني، مع علاوة يوم الأحد."],
    ["A", "Gut, danke. | Darf ich noch etwas fragen? | Ich verstehe nicht alles auf der Abrechnung. | Was ist der Unterschied zwischen Brutto und Netto?", "جيد، شكراً. | هل أستطيع أن أسأل شيئاً آخر؟ | لا أفهم كل شيء في الكشف. | ما الفرق بين الإجمالي والصافي؟"],
    ["B", "Brutto ist Ihr Lohn vor den Abzügen. | Davon gehen Lohnsteuer und Sozialversicherung ab: | Rente, Krankenkasse, Pflegeversicherung und Arbeitslosenversicherung. | Was übrig bleibt, ist Netto, das kommt auf Ihr Konto.", "الإجمالي هو أجرك قبل الاقتطاعات. | منه تُقتطع ضريبة الأجر والتأمينات الاجتماعية: | التقاعد، التأمين الصحي، تأمين الرعاية، وتأمين البطالة. | وما يبقى هو الصافي، وهو ما يصل إلى حسابك."],
    ["A", "Und was bedeutet „Steuerklasse eins“?", "وماذا تعني «الفئة الضريبية الأولى»؟"],
    ["B", "Das ist die Steuerklasse für Ledige ohne Kinder. | Wenn sich bei Ihnen etwas ändert, zum Beispiel Heirat, sagen Sie es dem Finanzamt.", "هي الفئة الضريبية للعزّاب بدون أطفال. | إن تغيّر شيء عندك، مثلاً الزواج، أخبري مكتب الضرائب."],
    ["A", "Verstanden. | Vielen Dank für die Erklärung!", "فهمت. | شكراً جزيلاً على الشرح!"],
    ["B", "Gern. | Und heben Sie Ihre Abrechnungen gut auf, die brauchen Sie später, zum Beispiel für die Rente.", "عفواً. | واحتفظي بكشوفك جيداً، ستحتاجينها لاحقاً، مثلاً للتقاعد."]
  ],
  phrases: [
    ["Ich habe eine Frage zu …", "عندي سؤال عن …"],
    ["laut meinem Stundenzettel", "حسب ورقة ساعاتي"],
    ["Das war unser Fehler", "كان هذا خطأنا"],
    ["wird nachgezahlt", "سيُدفع لاحقاً"],
    ["Darf ich noch etwas fragen?", "هل أسأل شيئاً آخر؟"],
    ["Was ist der Unterschied zwischen … und …?", "ما الفرق بين … و…؟"]
  ],
  vocab: [
    ["die Gehaltsabrechnung / Lohnabrechnung", "كشف الراتب"],
    ["der Stundenzettel", "ورقة الساعات"],
    ["die Überstunde, -n", "الساعة الإضافية"],
    ["der Zuschlag", "العلاوة"],
    ["brutto / netto", "إجمالي / صافي"],
    ["der Abzug, Abzüge", "الاقتطاع"],
    ["die Steuerklasse", "الفئة الضريبية"],
    ["ledig", "أعزب"]
  ],
  tip: "افحص كشف راتبك كل شهر: الساعات، العلاوات، الفئة الضريبية. سجّل ساعاتك بنفسك أيضاً. إن وجدت خطأ اسأل بهدوء ومعك الإثبات. احتفظ بكشوف الراتب لسنوات.",
  quiz: [
    { q: "Wie viele Stunden stehen auf der Abrechnung?", qa: "كم ساعة في الكشف؟", o: ["158", "140", "18"], a: 1, e: "«hundertvierzig Stunden»." },
    { q: "Wann hat Razan die Überstunden gemacht?", qa: "متى عملت الساعات الإضافية؟", o: ["Unter der Woche", "Bei einem Hochzeitsfest am Wochenende", "In der Nacht"], a: 1, e: "هذا ما قالته." },
    { q: "Wann bekommt sie das Geld?", qa: "متى تحصل على المال؟", o: ["Sofort", "Mit der November-Abrechnung", "Gar nicht"], a: 1, e: "هذا ما قاله." },
    { q: "Was ist „netto“?", qa: "ما هو «الصافي»؟", o: ["Der Lohn vor den Abzügen", "Was nach den Abzügen übrig bleibt", "Die Steuer"], a: 1, e: "هذا ما شرحه." },
    { q: "Wie heißen Stunden, die man mehr arbeitet? (ein Wort, Plural)", qa: "ما اسم الساعات الإضافية؟", t: 1, a: ["überstunden", "die überstunden", "ueberstunden"], s: "die Überstunden", e: "= الساعات الإضافية." }
  ]
},
{
  id: "top50", col: "top", level: 3, topic: "arbeit",
  title: "In der Teambesprechung: Meinung sagen", title_ar: "في اجتماع الفريق: إبداء الرأي",
  setting_ar: "اجتماع الفريق في روضة أطفال. المديرة تقترح تغيير وقت الاجتماع الأسبوعي. السيدة لبنى، مربّية، تعبّر عن رأيها بأدب.",
  speakers: { A: { name: "Frau Jung", role: "مديرة الروضة", g: "f" }, B: { name: "Frau Lubna", role: "مربّية", g: "f" }, C: { name: "Herr Weiß", role: "مربٍّ", g: "m" } },
  lines: [
    ["A", "Als nächsten Punkt möchte ich über unsere Teamsitzung sprechen. | Ich schlage vor, dass wir sie auf siebzehn Uhr verschieben, nach dem Abholen.", "كبند تالٍ أريد أن أتكلّم عن اجتماع الفريق. | أقترح أن ننقله إلى الساعة الخامسة، بعد استلام الأطفال."],
    ["C", "Für mich ist das in Ordnung. | Dann sind wir nicht mehr gestört.", "بالنسبة لي هذا مقبول. | عندها لن نُقاطَع بعد الآن."],
    ["B", "Darf ich dazu etwas sagen?", "هل أستطيع أن أقول شيئاً في ذلك؟"],
    ["A", "Natürlich, Frau Lubna.", "طبعاً سيدة لبنى."],
    ["B", "Ich verstehe den Vorschlag, die Ruhe nach dem Abholen ist ein Vorteil. | Aber für mich ist siebzehn Uhr schwierig. | Meine eigenen Kinder sind bis siebzehn Uhr in der Kita, und ich muss sie abholen.", "أفهم الاقتراح، فالهدوء بعد استلام الأطفال ميزة. | لكن الساعة الخامسة صعبة بالنسبة لي. | أطفالي أنا في الحضانة حتى الخامسة ويجب أن أستلمهم."],
    ["C", "Das Problem hat Kollegin Meyer sicher auch.", "الزميلة ماير عندها المشكلة نفسها بالتأكيد."],
    ["A", "Das ist ein wichtiger Punkt. | Haben Sie einen anderen Vorschlag?", "هذه نقطة مهمة. | هل لديك اقتراح آخر؟"],
    ["B", "Wie wäre es mit der Mittagsruhe, von dreizehn bis vierzehn Uhr? | Dann schlafen die Kleinen, und zwei Kolleginnen könnten die Aufsicht übernehmen. | Wir könnten die Kolleginnen jede Woche wechseln.", "ما رأيكم بوقت القيلولة، من الواحدة حتى الثانية؟ | عندها ينام الصغار، وزميلتان تستطيعان تولّي المراقبة. | ونستطيع تبديل الزميلتين كل أسبوع."],
    ["C", "Hm, dann fehlen aber immer zwei Leute in der Sitzung.", "هممم، لكن عندها يغيب دائماً شخصان عن الاجتماع."],
    ["B", "Das stimmt. | Wir könnten das Protokoll an alle schicken, dann sind trotzdem alle informiert.", "هذا صحيح. | نستطيع إرسال المحضر للجميع، فيبقى الجميع على علم."],
    ["A", "Ich finde beide Ideen gut. | Lassen Sie uns die Mittagsruhe für zwei Monate ausprobieren und dann noch einmal sprechen. | Sind alle einverstanden?", "أجد الفكرتين جيدتين. | لنجرّب وقت القيلولة لمدة شهرين ثم نتكلّم مرة أخرى. | هل الجميع موافقون؟"],
    ["C", "Einverstanden.", "موافق."],
    ["B", "Ja, danke, dass Sie das berücksichtigen. | Ich schreibe gern das erste Protokoll.", "نعم، شكراً لأنك أخذت ذلك بعين الاعتبار. | سأكتب المحضر الأول بكل سرور."]
  ],
  phrases: [
    ["Ich schlage vor, dass …", "أقترح أن …"],
    ["Darf ich dazu etwas sagen?", "هل أقول شيئاً في ذلك؟"],
    ["Ich verstehe den Vorschlag, aber …", "أفهم الاقتراح، لكن …"],
    ["Das ist ein wichtiger Punkt", "هذه نقطة مهمة"],
    ["Wie wäre es mit …?", "ما رأيكم بـ …؟"],
    ["Lassen Sie uns … ausprobieren", "لنجرّب …"],
    ["Danke, dass Sie das berücksichtigen", "شكراً لأخذ ذلك بعين الاعتبار"]
  ],
  vocab: [
    ["die Teamsitzung / Besprechung", "اجتماع الفريق"],
    ["verschieben", "ينقل (موعداً)"],
    ["der Vorschlag, Vorschläge", "الاقتراح"],
    ["der Vorteil, -e", "الميزة"],
    ["die Mittagsruhe", "وقت القيلولة"],
    ["die Aufsicht", "المراقبة"],
    ["das Protokoll", "المحضر"],
    ["einverstanden", "موافق"]
  ],
  tip: "لإبداء رأي مخالف بأدب: أظهر أولاً أنك فهمت الاقتراح («Ich verstehe …»)، ثم اذكر مشكلتك («aber …»)، ثم قدّم بديلاً («Wie wäre es mit …?»). هكذا تبدو متعاوناً لا معارضاً.",
  quiz: [
    { q: "Was schlägt Frau Jung vor?", qa: "ماذا تقترح المديرة؟", o: ["Keine Sitzungen mehr", "Die Sitzung auf 17 Uhr verschieben", "Online-Sitzungen"], a: 1, e: "هذا ما قالته." },
    { q: "Warum ist 17 Uhr für Frau Lubna schwierig?", qa: "لماذا الخامسة صعبة؟", o: ["Sie hat einen zweiten Job", "Sie muss ihre Kinder aus der Kita abholen", "Sie wohnt weit weg"], a: 1, e: "هذا ما قالته." },
    { q: "Was ist Lubnas Vorschlag?", qa: "ما اقتراح لبنى؟", o: ["Am Morgen", "In der Mittagsruhe von 13 bis 14 Uhr", "Am Samstag"], a: 1, e: "هذا ما اقترحته." },
    { q: "Was entscheidet die Leiterin?", qa: "ماذا تقرّر المديرة؟", o: ["17 Uhr", "Die Mittagsruhe zwei Monate ausprobieren", "Nichts"], a: 1, e: "هذا ما قالته." },
    { q: "Ergänzen Sie: „Wie … es mit der Mittagsruhe?“", qa: "أكمل", t: 1, a: ["wäre", "waere"], s: "Wie wäre es mit der Mittagsruhe?", e: "= ما رأيكم بـ." }
  ]
},
{
  id: "top51", col: "top", level: 1, topic: "kennenlernen",
  title: "Auf dem Spielplatz", title_ar: "في ساحة اللعب",
  setting_ar: "بعد الظهر في ساحة لعب في فيزل. السيدة رنا تجلس على مقعد وابنتها ليا تلعب في الرمل. أمّ أخرى تجلس بجانبها وتبدأ الحديث.",
  speakers: { A: { name: "Julia", role: "أمّ في ساحة اللعب", g: "f" }, B: { name: "Rana", role: "أمّ", g: "f" } },
  lines: [
    ["A", "Hallo! | Ist das deine Tochter da im Sandkasten?", "مرحباً! | هل هذه ابنتكِ هناك في صندوق الرمل؟"],
    ["B", "Ja, das ist Lea. | Sie ist drei Jahre alt.", "نعم، هذه ليا. | عمرها ثلاث سنوات."],
    ["A", "Und das ist mein Sohn Ben, er ist auch drei. | Die beiden spielen ja schon zusammen!", "وهذا ابني بن، عمره أيضاً ثلاث سنوات. | الاثنان يلعبان معاً منذ الآن!"],
    ["B", "Stimmt, das ist schön. | Ich bin übrigens Rana.", "صحيح، هذا جميل. | بالمناسبة، أنا رنا."],
    ["A", "Freut mich, ich bin Julia. | Seid ihr oft hier?", "تشرّفت، أنا يوليا. | هل تأتون إلى هنا كثيراً؟"],
    ["B", "Fast jeden Nachmittag, wenn das Wetter gut ist. | Wir wohnen gleich da drüben in der Schillerstraße.", "تقريباً كل يوم بعد الظهر عندما يكون الطقس جيداً. | نسكن قريباً جداً هناك في شارع شيلر."],
    ["A", "Ach, wirklich? | Wir wohnen nur zwei Straßen weiter. | Geht Lea schon in die Kita?", "حقاً؟ | نحن نسكن على بُعد شارعين فقط. | هل تذهب ليا إلى الروضة؟"],
    ["B", "Ja, seit dem Sommer. | Am Anfang hat sie viel geweint, aber jetzt geht sie gern hin.", "نعم، منذ الصيف. | في البداية بكت كثيراً، لكنها الآن تذهب بكل سرور."],
    ["A", "Das kenne ich! | Ben war auch zwei Wochen lang nur traurig. | Woher kommt ihr eigentlich, wenn ich fragen darf?", "أعرف ذلك! | بن أيضاً كان حزيناً طوال أسبوعين. | من أين أنتم في الأصل، إذا سمحتِ لي بالسؤال؟"],
    ["B", "Aus Syrien. | Wir sind seit vier Jahren in Deutschland.", "من سوريا. | نحن في ألمانيا منذ أربع سنوات."],
    ["A", "Dein Deutsch ist echt gut!", "ألمانيتكِ جيدة حقاً!"],
    ["B", "Danke, ich gebe mir Mühe. | Mit Kindern lernt man auch viele neue Wörter.", "شكراً، أبذل جهدي. | مع الأطفال يتعلّم المرء أيضاً كلمات جديدة كثيرة."],
    ["A", "Das glaube ich! | Sollen wir uns mal hier verabreden, damit die Kinder zusammen spielen können?", "أصدّق ذلك! | هل نتّفق على موعد هنا مرةً، حتى يلعب الطفلان معاً؟"],
    ["B", "Sehr gern! | Gib mir doch deine Nummer, dann schreibe ich dir.", "بكل سرور! | أعطيني رقمكِ إذن، وسأكتب لكِ."],
    ["A", "Klar, ich schreibe sie dir auf. | Bis bald, Rana!", "طبعاً، سأكتبه لكِ. | إلى اللقاء قريباً يا رنا!"],
    ["B", "Tschüss, Julia! | Lea, sag Tschüss zu Ben!", "مع السلامة يا يوليا! | ليا، قولي مع السلامة لِبن!"]
  ],
  phrases: [
    ["Ist das deine Tochter?", "هل هذه ابنتك؟"],
    ["Ich bin übrigens …", "بالمناسبة، أنا …"],
    ["Seid ihr oft hier?", "هل تأتون إلى هنا كثيراً؟"],
    ["nur zwei Straßen weiter", "على بُعد شارعين فقط"],
    ["wenn ich fragen darf", "إذا سمحت لي بالسؤال"],
    ["Ich gebe mir Mühe", "أبذل جهدي"],
    ["Sollen wir uns mal verabreden?", "هل نتّفق على موعد مرةً؟"],
    ["Gib mir doch deine Nummer", "أعطني رقمك إذن"]
  ],
  vocab: [
    ["der Spielplatz, -¨e", "ساحة اللعب"],
    ["der Sandkasten, -¨", "صندوق الرمل"],
    ["die Kita, -s", "الروضة / الحضانة"],
    ["weinen", "يبكي"],
    ["traurig", "حزين"],
    ["sich verabreden", "يتّفق على موعد (لقاء)"],
    ["da drüben", "هناك (في الجهة المقابلة)"]
  ],
  tip: "في ساحات اللعب يتخاطب الأهل الشباب غالباً بـ«du» منذ البداية، وهذا طبيعي وودّي. الحديث عن الأطفال (العمر، الروضة، النوم) أسهل طريقة لبدء التعارف. إذا سُئلت «Woher kommt ihr?» فهذا غالباً فضول ودّي، ويكفي جواب قصير.",
  quiz: [
    { q: "Wie alt ist Lea?", qa: "كم عمر ليا؟", o: ["Zwei Jahre", "Drei Jahre", "Vier Jahre"], a: 1, e: "«Sie ist drei Jahre alt»." },
    { q: "Seit wann geht Lea in die Kita?", qa: "منذ متى تذهب ليا إلى الروضة؟", o: ["Seit dem Winter", "Seit dem Sommer", "Seit einer Woche"], a: 1, e: "«seit dem Sommer»." },
    { q: "Wie weit wohnt Julia von Rana entfernt?", qa: "كم تبعد يوليا في السكن عن رنا؟", o: ["Im selben Haus", "Zwei Straßen weiter", "In einer anderen Stadt"], a: 1, e: "«nur zwei Straßen weiter»." },
    { q: "Was schlägt Julia vor?", qa: "ماذا تقترح يوليا؟", o: ["Zusammen einkaufen", "Sich zum Spielen verabreden", "Die Kita wechseln"], a: 1, e: "«Sollen wir uns mal hier verabreden …?»" },
    { q: "Ergänzen Sie: „Danke, ich gebe mir …“", qa: "أكمل", t: 1, a: ["mühe"], s: "Mühe", e: "«Ich gebe mir Mühe» = أبذل جهدي." }
  ]
},
{
  id: "top52", col: "top", level: 1, topic: "smalltalk",
  title: "Beim Straßenfest", title_ar: "في حفلة الشارع",
  setting_ar: "في يوم سبت صيفي يقيم سكان أحد الشوارع في فيزل حفلة للجيران. السيد خالد أحضر صينية فلافل، ويتعرّف على جار مسنّ لم يتحدث معه من قبل.",
  speakers: { A: { name: "Herr Schulte", role: "جار مسنّ", g: "m" }, B: { name: "Herr Khaled", role: "جار جديد نسبياً", g: "m" } },
  lines: [
    ["A", "Guten Tag! | Sie wohnen doch in der Nummer zwölf, oder?", "نهارك سعيد! | أنت تسكن في الرقم اثني عشر، أليس كذلك؟"],
    ["B", "Ja, genau, seit letztem Herbst. | Khaled Haddad, freut mich.", "نعم بالضبط، منذ الخريف الماضي. | خالد حدّاد، تشرّفت."],
    ["A", "Schulte, Werner Schulte. | Ich wohne schon seit vierzig Jahren hier in der Straße.", "شولته، فيرنر شولته. | أسكن في هذا الشارع منذ أربعين عاماً."],
    ["B", "Vierzig Jahre! | Dann kennen Sie hier ja jeden.", "أربعون عاماً! | إذن أنت تعرف كل الناس هنا."],
    ["A", "Fast jeden, ja. | Was haben Sie denn da Leckeres mitgebracht?", "تقريباً كل واحد، نعم. | ما هذا الشيء اللذيذ الذي أحضرته؟"],
    ["B", "Das sind Falafel, aus Kichererbsen, mit Petersilie und Gewürzen. | Meine Frau hat sie heute Morgen gemacht. | Möchten Sie probieren?", "هذه أقراص فلافل، من الحمّص مع البقدونس والبهارات. | زوجتي صنعتها صباح اليوم. | هل تحب أن تتذوّق؟"],
    ["A", "Gern! | Mmh, die sind ja noch warm. | Sehr lecker!", "بكل سرور! | ممم، ما زالت دافئة. | لذيذة جداً!"],
    ["B", "Danke, das freut mich. | Das sage ich meiner Frau.", "شكراً، هذا يسعدني. | سأقول ذلك لزوجتي."],
    ["A", "Gibt es so ein Straßenfest bei Ihnen in der Heimat auch?", "هل توجد في بلدك أيضاً حفلة شارع كهذه؟"],
    ["B", "Nicht genau so. | Aber bei uns sitzen die Nachbarn abends oft zusammen vor dem Haus und trinken Tee.", "ليس بهذا الشكل تماماً. | لكن عندنا يجلس الجيران مساءً غالباً معاً أمام البيت ويشربون الشاي."],
    ["A", "Das klingt gemütlich. | Früher war das hier auch so.", "هذا يبدو لطيفاً ومريحاً. | في الماضي كان الأمر هنا هكذا أيضاً."],
    ["B", "Und das Wetter ist heute zum Glück perfekt.", "والطقس اليوم لحسن الحظ ممتاز."],
    ["A", "Ja, endlich mal kein Regen! | Kommen Sie, ich stelle Ihnen Frau Becker vor. | Sie organisiert das Fest jedes Jahr.", "نعم، أخيراً لا مطر! | تعال، سأعرّفك على السيدة بيكر. | هي تنظّم الحفلة كل سنة."],
    ["B", "Gern. | Vielleicht kann ich nächstes Jahr beim Organisieren helfen.", "بكل سرور. | ربما أستطيع في السنة القادمة المساعدة في التنظيم."],
    ["A", "Das hört sie bestimmt gern!", "هذا ستسمعه بالتأكيد بسرور!"]
  ],
  phrases: [
    ["Sie wohnen doch in …, oder?", "أنت تسكن في …، أليس كذلك؟"],
    ["Dann kennen Sie hier ja jeden", "إذن أنت تعرف كل الناس هنا"],
    ["Was haben Sie da Leckeres mitgebracht?", "ما هذا الشيء اللذيذ الذي أحضرته؟"],
    ["Möchten Sie probieren?", "هل تحب أن تتذوّق؟"],
    ["Das klingt gemütlich", "هذا يبدو لطيفاً ومريحاً"],
    ["endlich mal kein Regen", "أخيراً لا مطر"],
    ["Ich stelle Ihnen … vor", "سأعرّفك على …"],
    ["beim Organisieren helfen", "المساعدة في التنظيم"]
  ],
  vocab: [
    ["das Straßenfest, -e", "حفلة الشارع / حفلة الحيّ"],
    ["die Kichererbse, -n", "الحمّص (الحبّ)"],
    ["die Petersilie", "البقدونس"],
    ["das Gewürz, -e", "البهار / التوابل"],
    ["probieren", "يتذوّق / يجرّب"],
    ["gemütlich", "مريح ودافئ (جوّ لطيف)"],
    ["organisieren", "ينظّم"]
  ],
  tip: "حفلات الشارع (Straßenfest) والجيران (Nachbarschaftsfest) فرصة ممتازة للتعارف. إحضار طبق من مطبخك يفتح الحديث فوراً. والطقس موضوع الحديث الودّي رقم واحد في ألمانيا، فجملة مثل «Endlich mal kein Regen!» تنجح دائماً.",
  quiz: [
    { q: "Seit wann wohnt Herr Schulte in der Straße?", qa: "منذ متى يسكن السيد شولته في الشارع؟", o: ["Seit vier Jahren", "Seit vierzig Jahren", "Seit letztem Herbst"], a: 1, e: "«seit vierzig Jahren»." },
    { q: "Woraus ist Falafel?", qa: "مِمّ يُصنع الفلافل؟", o: ["Aus Linsen", "Aus Kichererbsen", "Aus Kartoffeln"], a: 1, e: "«aus Kichererbsen»." },
    { q: "Was machen die Nachbarn in Khaleds Heimat abends?", qa: "ماذا يفعل الجيران في بلد خالد مساءً؟", o: ["Sie grillen", "Sie sitzen vor dem Haus und trinken Tee", "Sie spielen Fußball"], a: 1, e: "هذا ما قاله." },
    { q: "Wer ist Frau Becker?", qa: "من السيدة بيكر؟", o: ["Die Vermieterin", "Die Organisatorin des Festes", "Herr Schultes Tochter"], a: 1, e: "«Sie organisiert das Fest jedes Jahr»." },
    { q: "Ergänzen Sie: „Kommen Sie, ich stelle Ihnen Frau Becker …“", qa: "أكمل", t: 1, a: ["vor"], s: "vor", e: "«jemandem jemanden vorstellen» = يعرّف شخصاً على شخص." }
  ]
},
{
  id: "top53", col: "top", level: 2, topic: "smalltalk",
  title: "Der Kollege bietet das Du an", title_ar: "الزميل يعرض التخاطب بـ«du»",
  setting_ar: "نهاية الدوام في مستودع شركة لوجستية في هامينكلن. السيد عمر صالح يعمل هنا منذ شهرين. زميله الأكبر سنّاً توماس يعرض عليه أن يتخاطبا بـ«du».",
  speakers: { A: { name: "Thomas Krüger", role: "زميل أكبر سنّاً", g: "m" }, B: { name: "Omar", role: "موظف جديد منذ شهرين", g: "m" } },
  lines: [
    ["A", "Na, Herr Saleh, endlich Feierabend?", "ها يا سيد صالح، أخيراً انتهى الدوام؟"],
    ["B", "Ja, zum Glück. | Heute war viel los im Lager.", "نعم، لحسن الحظ. | اليوم كان هناك ضغط كبير في المستودع."],
    ["A", "Das stimmt. | Aber Sie haben das heute super gemacht mit der großen Lieferung.", "هذا صحيح. | لكنك قمت بعمل رائع اليوم مع الشحنة الكبيرة."],
    ["B", "Danke, Herr Krüger. | Ohne Ihre Hilfe hätte ich das nicht so schnell geschafft.", "شكراً يا سيد كروغر. | لولا مساعدتك لما أنجزت ذلك بهذه السرعة."],
    ["A", "Sagen Sie mal, wir arbeiten jetzt schon zwei Monate zusammen. | Wollen wir nicht Du sagen? | Ich bin Thomas.", "قل لي، نحن نعمل معاً منذ شهرين. | ألا نتخاطب بـ«du»؟ | أنا توماس."],
    ["B", "Sehr gern! | Ich bin Omar. | Ich war mir nicht sicher, ob man sich hier im Team duzt.", "بكل سرور! | أنا عمر. | لم أكن متأكداً إن كان الزملاء هنا في الفريق يتخاطبون بـ«du»."],
    ["A", "Unter Kollegen im Lager duzen sich fast alle. | Nur den Chef siezen wir, außer er bietet das Du selbst an.", "بين الزملاء في المستودع يتخاطب الجميع تقريباً بـ«du». | فقط المدير نخاطبه بـ«Sie»، إلا إذا عرض هو بنفسه «du»."],
    ["B", "Gut zu wissen. | In meiner Heimat ist das ein bisschen anders. | Da sagt man zu Älteren oft „Onkel“ oder „Tante“, als Zeichen von Respekt.", "من الجيد معرفة ذلك. | في بلدي الأمر مختلف قليلاً. | هناك يقول المرء للأكبر سنّاً غالباً «عمّي» أو «خالتي» علامةً على الاحترام."],
    ["A", "Ach, wie nett! | Aber „Onkel Thomas“ musst du mich nicht nennen.", "آه، كم هذا لطيف! | لكن لا داعي أن تناديني «عمّو توماس»."],
    ["B", "Keine Sorge, Thomas! | Was machst du am Wochenende?", "لا تقلق يا توماس! | ماذا ستفعل في نهاية الأسبوع؟"],
    ["A", "Am Samstag gehe ich mit meinem Enkel ins Stadion, Schalke spielt. | Interessierst du dich für Fußball?", "يوم السبت أذهب مع حفيدي إلى الملعب، شالكه يلعب. | هل تهتم بكرة القدم؟"],
    ["B", "Und wie! | Aber ich bin eher für Borussia Dortmund. | Hoffentlich ist das kein Problem.", "وكيف لا! | لكنني أشجّع بوروسيا دورتموند أكثر. | أرجو ألّا تكون هذه مشكلة."],
    ["A", "Oh je, ein BVB-Fan! | Na gut, das verzeihe ich dir, weil du so fleißig bist.", "يا إلهي، مشجّع لدورتموند! | حسناً، سأسامحك على ذلك لأنك مجتهد جداً."],
    ["B", "Danke! | Dann viel Spaß im Stadion und bis Montag!", "شكراً! | إذن استمتع في الملعب، وإلى اللقاء يوم الإثنين!"],
    ["A", "Danke, dir auch ein schönes Wochenende, Omar!", "شكراً، ولك أيضاً عطلة نهاية أسبوع جميلة يا عمر!"]
  ],
  phrases: [
    ["Endlich Feierabend?", "أخيراً انتهى الدوام؟"],
    ["Heute war viel los", "اليوم كان هناك ضغط / حركة كبيرة"],
    ["Ohne Ihre Hilfe hätte ich das nicht geschafft", "لولا مساعدتك لما أنجزت ذلك"],
    ["Wollen wir nicht Du sagen?", "ألا نتخاطب بـ«du»؟"],
    ["Ich war mir nicht sicher, ob …", "لم أكن متأكداً إن كان …"],
    ["das Du anbieten", "يعرض التخاطب بـ«du»"],
    ["Gut zu wissen", "من الجيد معرفة ذلك"],
    ["Interessierst du dich für …?", "هل تهتم بـ…؟"],
    ["Ich bin eher für …", "أنا أشجّع / أميل إلى … أكثر"]
  ],
  vocab: [
    ["der Feierabend", "نهاية الدوام / وقت الراحة بعد العمل"],
    ["das Lager, -", "المستودع"],
    ["die Lieferung, -en", "الشحنة / التوريد"],
    ["duzen / siezen", "يخاطب بـ«du» / يخاطب بـ«Sie»"],
    ["der Respekt", "الاحترام"],
    ["der Enkel, -", "الحفيد"],
    ["verzeihen", "يسامح"],
    ["fleißig", "مجتهد"]
  ],
  tip: "القاعدة: الأكبر سنّاً أو الأعلى منصباً هو من يعرض «du» عادةً، وليس العكس. لا تعرض «du» على مديرك بنفسك. إذا عُرض عليك قل ببساطة: «Sehr gern, ich bin …». وفي منطقة الرور يكون الحديث عن كرة القدم (شالكه ودورتموند) مدخلاً ممتازاً للحديث الودّي — والمنافسة بين الناديين مزاح لطيف.",
  quiz: [
    { q: "Wie lange arbeitet Omar schon in der Firma?", qa: "منذ متى يعمل عمر في الشركة؟", o: ["Zwei Wochen", "Zwei Monate", "Zwei Jahre"], a: 1, e: "«schon zwei Monate»." },
    { q: "Wer bietet das Du an?", qa: "من يعرض «du»؟", o: ["Omar", "Thomas", "Der Chef"], a: 1, e: "Thomas هو الأكبر سنّاً، فهو يعرض «du»." },
    { q: "Wen siezen die Kollegen im Lager?", qa: "من يخاطب الزملاء بـ«Sie»؟", o: ["Alle Kollegen", "Den Chef", "Die neuen Kollegen"], a: 1, e: "«Nur den Chef siezen wir»." },
    { q: "Für welchen Verein ist Omar?", qa: "أيّ نادٍ يشجّع عمر؟", o: ["Schalke", "Borussia Dortmund", "Bayern München"], a: 1, e: "«Ich bin eher für Borussia Dortmund»." },
    { q: "Ergänzen Sie: „Wollen wir nicht … sagen?“", qa: "أكمل", t: 1, a: ["du"], s: "Du", e: "«Wollen wir nicht Du sagen?» = ألا نتخاطب بـ«du»؟" }
  ]
},
{
  id: "top54", col: "top", level: 2, topic: "kennenlernen",
  title: "Auf der Einweihungsparty: Neue Leute kennenlernen", title_ar: "في حفلة افتتاح البيت: التعرّف على أشخاص جدد",
  setting_ar: "زميل يوسف في العمل انتقل إلى شقة جديدة في فيزل ودعا أصدقاءه إلى حفلة افتتاح البيت. يوسف لا يعرف أحداً تقريباً، فيبدأ الحديث مع ضيفة في المطبخ.",
  speakers: { A: { name: "Lena", role: "ضيفة في الحفلة", g: "f" }, B: { name: "Yousef", role: "ضيف، زميل صاحب البيت", g: "m" } },
  lines: [
    ["B", "Hallo! | Ist hier noch Platz?", "مرحباً! | هل يوجد هنا مكان بعد؟"],
    ["A", "Klar, komm rein! | In der Küche ist es immer am gemütlichsten. | Ich bin Lena.", "طبعاً، تفضّل! | المطبخ دائماً أكثر مكان مريح. | أنا لينا."],
    ["B", "Ich bin Yousef. | Woher kennst du Markus?", "أنا يوسف. | من أين تعرفين ماركوس؟"],
    ["A", "Wir haben zusammen studiert, in Duisburg. | Und du?", "درسنا معاً في دويسبورغ. | وأنت؟"],
    ["B", "Wir arbeiten zusammen im Krankenhaus. | Ich mache dort eine Ausbildung zum Pflegefachmann, im zweiten Jahr.", "نعمل معاً في المستشفى. | أقوم هناك بتدريب مهني كممرّض، في السنة الثانية."],
    ["A", "Respekt, das ist bestimmt anstrengend! | Ich könnte das nicht, ich arbeite lieber am Computer.", "احترامي، هذا بالتأكيد متعب! | أنا لا أستطيع ذلك، أفضّل العمل على الكمبيوتر."],
    ["B", "Ja, die Schichten sind manchmal hart. | Aber die Arbeit mit Menschen macht mir Spaß. | Was machst du genau?", "نعم، المناوبات صعبة أحياناً. | لكن العمل مع الناس يمتعني. | ماذا تعملين بالضبط؟"],
    ["A", "Ich bin Grafikdesignerin. | Möchtest du übrigens was trinken? | Es gibt Bier, Wein und Sekt.", "أنا مصمّمة غرافيك. | بالمناسبة، هل تريد أن تشرب شيئاً؟ | يوجد بيرة ونبيذ ونبيذ فوّار."],
    ["B", "Danke, ich trinke keinen Alkohol. | Aber eine Apfelschorle nehme ich gern.", "شكراً، أنا لا أشرب الكحول. | لكن عصير تفاح مع ماء غازي آخذه بكل سرور."],
    ["A", "Kein Problem, hier, bitte. | Und was machst du so in deiner Freizeit?", "لا مشكلة، تفضّل. | وماذا تفعل عادةً في وقت فراغك؟"],
    ["B", "Ich spiele Fußball in einem Verein in Wesel und ich koche gern. | Und du?", "ألعب كرة القدم في نادٍ في فيزل وأحبّ الطبخ. | وأنتِ؟"],
    ["A", "Ich gehe klettern, in der Kletterhalle in Duisburg. | Hast du das schon mal ausprobiert?", "أمارس التسلّق في صالة التسلّق في دويسبورغ. | هل جرّبت ذلك من قبل؟"],
    ["B", "Nein, noch nie. | Aber das wollte ich schon immer mal machen!", "لا، أبداً. | لكنني أردت دائماً أن أجرّب ذلك!"],
    ["A", "Dann komm doch mal mit! | Wir gehen immer mittwochs als Gruppe, Anfänger sind willkommen.", "إذن تعال معنا مرةً! | نذهب دائماً أيام الأربعاء كمجموعة، والمبتدئون مرحَّب بهم."],
    ["B", "Gern, wenn ich keine Spätschicht habe. | Wie kann ich dich erreichen?", "بكل سرور، إذا لم تكن عندي مناوبة مسائية. | كيف أستطيع التواصل معك؟"],
    ["A", "Ich schicke dir unseren Gruppenchat, Markus hat ja deine Nummer.", "سأرسل لك رابط مجموعة المحادثة، فماركوس عنده رقمك."],
    ["B", "Super! | Ich hole mir jetzt mal was zu essen. | War schön, dich kennenzulernen, Lena!", "رائع! | سأحضر لنفسي الآن شيئاً لآكله. | سعدت بالتعرّف عليكِ يا لينا!"],
    ["A", "Fand ich auch. | Bis später!", "وأنا أيضاً. | إلى اللقاء لاحقاً!"]
  ],
  phrases: [
    ["Ist hier noch Platz?", "هل يوجد هنا مكان بعد؟"],
    ["Woher kennst du …?", "من أين تعرف …؟"],
    ["Ich mache eine Ausbildung zum/zur …", "أقوم بتدريب مهني كـ…"],
    ["Respekt!", "احترامي! (تقدير وإعجاب)"],
    ["Danke, ich trinke keinen Alkohol", "شكراً، أنا لا أشرب الكحول"],
    ["Was machst du so in deiner Freizeit?", "ماذا تفعل عادةً في وقت فراغك؟"],
    ["Das wollte ich schon immer mal machen", "أردت دائماً أن أجرّب ذلك"],
    ["Komm doch mal mit!", "تعال معنا مرةً!"],
    ["Ich hole mir mal was zu essen", "سأحضر لنفسي شيئاً لآكله"],
    ["War schön, dich kennenzulernen", "سعدت بالتعرّف عليك"]
  ],
  vocab: [
    ["die Einweihungsparty, -s", "حفلة افتتاح البيت الجديد"],
    ["der Pflegefachmann / die Pflegefachfrau", "الممرّض / الممرّضة"],
    ["die Schicht, -en / die Spätschicht", "المناوبة / المناوبة المسائية"],
    ["anstrengend", "متعب / مُرهِق"],
    ["die Apfelschorle", "عصير تفاح ممزوج بماء غازي"],
    ["klettern / die Kletterhalle", "يتسلّق / صالة التسلّق"],
    ["der Anfänger, -", "المبتدئ"],
    ["der Gruppenchat, -s", "مجموعة المحادثة"]
  ],
  tip: "في الحفلات الألمانية يتعرّف الضيوف بأنفسهم على بعض دون انتظار من يعرّفهم. أسهل بداية: «Woher kennst du …?» (صاحب البيت). إذا لم تكن تشرب الكحول قل ببساطة ودون شرح طويل: «Danke, ich trinke keinen Alkohol» — هذا مقبول تماماً. ولإنهاء الحديث بلطف: «Ich hole mir mal was zu essen. War schön, dich kennenzulernen!».",
  quiz: [
    { q: "Woher kennt Lena Markus?", qa: "من أين تعرف لينا ماركوس؟", o: ["Von der Arbeit", "Vom Studium", "Aus dem Sportverein"], a: 1, e: "«Wir haben zusammen studiert»." },
    { q: "Was macht Yousef beruflich?", qa: "ماذا يعمل يوسف؟", o: ["Er ist Grafikdesigner", "Er macht eine Ausbildung zum Pflegefachmann", "Er ist Koch"], a: 1, e: "هذا ما قاله." },
    { q: "Was trinkt Yousef?", qa: "ماذا يشرب يوسف؟", o: ["Bier", "Apfelschorle", "Sekt"], a: 1, e: "«eine Apfelschorle nehme ich gern»." },
    { q: "Wann geht Lenas Gruppe klettern?", qa: "متى تذهب مجموعة لينا للتسلّق؟", o: ["Montags", "Mittwochs", "Am Wochenende"], a: 1, e: "«immer mittwochs»." },
    { q: "Ergänzen Sie: „War schön, dich …“", qa: "أكمل", t: 1, a: ["kennenzulernen"], s: "kennenzulernen", e: "«War schön, dich kennenzulernen» = سعدت بالتعرّف عليك." }
  ]
},
{
  id: "top55", col: "top", level: 2, topic: "kennenlernen",
  title: "Aus Bekannten werden Freunde", title_ar: "من معارف إلى أصدقاء",
  setting_ar: "مريم وأنكه تلتقيان كل أسبوع في دورة خياطة في مركز العائلة في فيزل. مريم تريد أن تتعرّف على أنكه أكثر، فتدعوها إلى القهوة في بيتها.",
  speakers: { A: { name: "Maryam", role: "مشاركة في دورة الخياطة", g: "f" }, B: { name: "Anke", role: "مشاركة في دورة الخياطة", g: "f" } },
  lines: [
    ["A", "Anke, hast du kurz Zeit? | Ich wollte dich etwas fragen.", "أنكه، هل عندكِ وقت قصير؟ | أردت أن أسألكِ شيئاً."],
    ["B", "Klar, was gibt's?", "طبعاً، ما الأمر؟"],
    ["A", "Wir sehen uns jetzt schon seit Monaten jeden Dienstag hier. | Hättest du Lust, mal bei mir zu Hause einen Kaffee zu trinken?", "نحن نلتقي هنا كل ثلاثاء منذ أشهر. | هل تحبّين أن تشربي القهوة عندي في البيت مرةً؟"],
    ["B", "Oh, das ist aber lieb von dir! | Sehr gern. | Wann passt es dir denn?", "أوه، هذا لطيف منكِ! | بكل سرور. | متى يناسبكِ إذن؟"],
    ["A", "Bei mir passt es eigentlich immer. | Komm doch einfach morgen vorbei!", "عندي يناسب في الحقيقة دائماً. | تعالي ببساطة غداً!"],
    ["B", "Morgen schaffe ich leider nicht, da habe ich schon was vor. | Wie wäre es mit Samstag in zwei Wochen, so um drei?", "غداً لا أستطيع للأسف، عندي موعد مسبق. | ما رأيك بيوم السبت بعد أسبوعين، حوالي الساعة الثالثة؟"],
    ["A", "In zwei Wochen? | Bei uns in Syrien besucht man sich oft ganz spontan.", "بعد أسبوعين؟ | عندنا في سوريا يزور الناس بعضهم غالباً بشكل عفوي تماماً."],
    ["B", "Ja, ich weiß, wir Deutschen planen sehr viel. | Mein Kalender ist leider immer voll. | Aber wenn ich einen Termin habe, dann komme ich auch sicher.", "نعم، أعرف، نحن الألمان نخطّط كثيراً. | تقويمي للأسف ممتلئ دائماً. | لكن إذا كان عندي موعد، فإنني آتي بالتأكيد."],
    ["A", "Das ist auch gut. | Dann also Samstag in zwei Wochen um drei. | Ich schreibe es mir gleich auf.", "هذا جيد أيضاً. | إذن السبت بعد أسبوعين الساعة الثالثة. | سأسجّله فوراً."],
    ["B", "Soll ich etwas mitbringen? | Vielleicht einen Kuchen?", "هل أُحضر شيئاً معي؟ | ربما كعكة؟"],
    ["A", "Nein, nein, du bist mein Gast! | Ich mache Ma'amoul, das sind Kekse mit Datteln.", "لا، لا، أنتِ ضيفتي! | سأصنع معمولاً، وهو كعك بالتمر."],
    ["B", "Da bin ich gespannt! | Darf ich meine Tochter mitbringen? | Sie ist sieben.", "أنا متشوّقة لذلك! | هل أستطيع أن أُحضر ابنتي معي؟ | عمرها سبع سنوات."],
    ["A", "Natürlich! | Meine Kinder freuen sich bestimmt.", "طبعاً! | أطفالي سيفرحون بالتأكيد."],
    ["B", "Weißt du, Maryam, ich bin am Anfang oft etwas zurückhaltend. | Aber ich freue mich wirklich, dass du mich eingeladen hast.", "تعرفين يا مريم، أنا في البداية غالباً متحفّظة قليلاً. | لكنني سعيدة حقاً أنكِ دعوتني."],
    ["A", "Ich mich auch. | Man sagt ja, Freundschaften in Deutschland dauern länger, aber sie halten dann auch lange.", "وأنا أيضاً. | يقولون إن الصداقات في ألمانيا تحتاج وقتاً أطول، لكنها تدوم طويلاً بعد ذلك."],
    ["B", "Da ist was dran! | Schickst du mir noch deine Adresse?", "في هذا شيء من الصحة! | هل ترسلين لي عنوانكِ؟"],
    ["A", "Mache ich, heute Abend per WhatsApp.", "سأفعل، هذا المساء عبر واتساب."]
  ],
  phrases: [
    ["Hast du kurz Zeit?", "هل عندك وقت قصير؟"],
    ["Hättest du Lust, …?", "هل تحبّ أن …؟"],
    ["Das ist aber lieb von dir!", "هذا لطيف منك!"],
    ["Wann passt es dir?", "متى يناسبك؟"],
    ["Da habe ich schon was vor", "عندي موعد / مشغول في ذلك الوقت"],
    ["Wie wäre es mit …?", "ما رأيك بـ…؟"],
    ["Soll ich etwas mitbringen?", "هل أُحضر شيئاً معي؟"],
    ["Da bin ich gespannt!", "أنا متشوّق لذلك!"],
    ["Da ist was dran", "في هذا شيء من الصحة"]
  ],
  vocab: [
    ["der/die Bekannte, -n", "أحد المعارف"],
    ["die Freundschaft, -en", "الصداقة"],
    ["spontan", "عفوي / دون تخطيط مسبق"],
    ["der Kalender, -", "التقويم / المفكّرة"],
    ["der Gast, -¨e", "الضيف"],
    ["die Dattel, -n", "التمرة"],
    ["zurückhaltend", "متحفّظ"],
    ["vorbeikommen", "يمرّ / يزور زيارة قصيرة"]
  ],
  tip: "كثير من الألمان يحدّدون المواعيد حتى مع الأصدقاء قبل أيام أو أسابيع، وهذا ليس برودة بل تنظيم. الزيارة المفاجئة دون اتصال غير معتادة. عندما يقول الضيف «Soll ich etwas mitbringen?» يمكنك أن تقبل أو ترفض بلطف. والصداقة مع الألمان تبدأ ببطء غالباً، لكنها تكون وفيّة ودائمة.",
  quiz: [
    { q: "Wo sehen sich Maryam und Anke jede Woche?", qa: "أين تلتقيان كل أسبوع؟", o: ["Im Deutschkurs", "Im Nähkurs im Familienzentrum", "Auf dem Spielplatz"], a: 1, e: "الدورة في مركز العائلة." },
    { q: "Wann kommt Anke zu Besuch?", qa: "متى تأتي أنكه للزيارة؟", o: ["Morgen", "Samstag in zwei Wochen um drei", "Nächsten Dienstag"], a: 1, e: "هذا ما اتفقتا عليه." },
    { q: "Was macht Maryam für den Besuch?", qa: "ماذا تحضّر مريم للزيارة؟", o: ["Einen Kuchen", "Ma'amoul mit Datteln", "Falafel"], a: 1, e: "«Ich mache Ma'amoul»." },
    { q: "Wie ist Anke am Anfang oft?", qa: "كيف تكون أنكه في البداية غالباً؟", o: ["Sehr laut", "Etwas zurückhaltend", "Unfreundlich"], a: 1, e: "«etwas zurückhaltend»." },
    { q: "Ergänzen Sie: „Wie wäre es mit Samstag in zwei …?“", qa: "أكمل", t: 1, a: ["wochen"], s: "Wochen", e: "«in zwei Wochen» = بعد أسبوعين." }
  ]
},
{
  id: "top56", col: "top", level: 2, topic: "rassismus",
  title: "„Für eine Ausländerin sprechen Sie gut Deutsch“", title_ar: "«بالنسبة لأجنبية تتكلّمين الألمانية جيداً»",
  setting_ar: "اجتماع أولياء الأمور في مدرسة ابتدائية في فيزل. أثناء الاستراحة تتحدث أمّ أخرى مع السيدة رنا، وتقول جُملاً جارحة دون أن تنتبه. رنا تردّ بهدوء ووضوح.", warning: true,
  speakers: { A: { name: "Frau Lange", role: "أمّ في اجتماع الأهل", g: "f" }, B: { name: "Frau Rana", role: "أمّ", g: "f" } },
  lines: [
    ["A", "Sie sind die Mutter von Adam, oder? | Für eine Ausländerin sprechen Sie aber wirklich gut Deutsch!", "أنتِ والدة آدم، أليس كذلك؟ | بالنسبة لأجنبية تتكلّمين الألمانية جيداً حقاً!"],
    ["B", "Danke. | Ich lebe seit acht Jahren hier und habe viel gelernt. | Aber das „für eine Ausländerin“ brauchen Sie nicht zu sagen.", "شكراً. | أعيش هنا منذ ثماني سنوات وتعلّمت كثيراً. | لكن لا داعي لقول «بالنسبة لأجنبية»."],
    ["A", "Oh, so habe ich das nicht gemeint. | Ich wollte Ihnen ein Kompliment machen.", "أوه، لم أقصد ذلك. | أردت أن أمدحكِ."],
    ["B", "Das glaube ich Ihnen. | Ein einfaches „Sie sprechen gut Deutsch“ ist ein schönes Kompliment.", "أصدّقكِ. | جملة بسيطة مثل «تتكلّمين الألمانية جيداً» مديح جميل."],
    ["A", "Verstehe. | Und, dürfen Sie eigentlich alleine zum Elternabend kommen?", "فهمت. | وهل يُسمح لكِ في الحقيقة أن تأتي وحدكِ إلى اجتماع الأهل؟"],
    ["B", "Wie meinen Sie das?", "ماذا تقصدين بذلك؟"],
    ["A", "Na ja, bei Ihnen in der Kultur bestimmen doch die Männer, was die Frauen machen.", "حسناً، عندكم في ثقافتكم الرجال هم من يقرّرون ما تفعله النساء.", { off: true }],
    ["B", "Das ist ein Vorurteil, und es stimmt nicht. | Ich bin hier, weil ich mich für die Schule meines Sohnes interessiere. | Mein Mann ist heute bei der Arbeit.", "هذا حكم مسبق، وهو غير صحيح. | أنا هنا لأنني أهتمّ بمدرسة ابني. | زوجي اليوم في العمل."],
    ["A", "Entschuldigung, das war vielleicht ungeschickt von mir. | Man hört ja so viel.", "عذراً، ربما كان هذا تصرّفاً غير لبق منّي. | يسمع المرء أشياء كثيرة."],
    ["B", "Schon gut. | Wenn Sie etwas wissen möchten, fragen Sie mich lieber direkt. | Das ist besser, als etwas über „alle“ zu glauben.", "لا بأس. | إذا أردتِ أن تعرفي شيئاً، فاسأليني مباشرة. | هذا أفضل من تصديق شيء عن «الجميع»."],
    ["A", "Da haben Sie recht. | Was arbeiten Sie denn, wenn ich fragen darf?", "معكِ حق. | ماذا تعملين إذن، إذا سمحتِ لي بالسؤال؟"],
    ["B", "Ich bin Zahnmedizinische Fachangestellte in einer Praxis hier in Wesel.", "أنا مساعدة طبيب أسنان في عيادة هنا في فيزل."],
    ["A", "Ach, interessant! | Unser Sohn hat bald einen Termin beim Zahnarzt und hat große Angst.", "آه، مثير للاهتمام! | ابننا عنده قريباً موعد عند طبيب الأسنان وهو خائف جداً."],
    ["B", "Das ist ganz normal. | Wenn Sie möchten, gebe ich Ihnen nachher ein paar Tipps für Kinder.", "هذا طبيعي تماماً. | إذا أردتِ، أعطيكِ بعد قليل بعض النصائح للأطفال."],
    ["A", "Das wäre sehr nett. | Und danke, dass Sie so ruhig geblieben sind.", "سيكون هذا لطيفاً جداً. | وشكراً لأنكِ بقيتِ هادئة إلى هذا الحد."]
  ],
  phrases: [
    ["So habe ich das nicht gemeint", "لم أقصد ذلك"],
    ["Das brauchen Sie nicht zu sagen", "لا داعي لقول ذلك"],
    ["Wie meinen Sie das?", "ماذا تقصد بذلك؟"],
    ["Das ist ein Vorurteil", "هذا حكم مسبق"],
    ["Das stimmt nicht", "هذا غير صحيح"],
    ["Das war ungeschickt von mir", "كان هذا تصرّفاً غير لبق منّي"],
    ["Fragen Sie mich lieber direkt", "اسألني مباشرة أفضل"],
    ["Danke, dass Sie so ruhig geblieben sind", "شكراً لأنك بقيت هادئاً"]
  ],
  vocab: [
    ["der Elternabend, -e", "اجتماع أولياء الأمور"],
    ["das Kompliment, -e", "المديح / المجاملة"],
    ["das Vorurteil, -e", "الحكم المسبق"],
    ["bestimmen", "يقرّر / يحدّد"],
    ["ungeschickt", "غير لبق / أخرق"],
    ["die Kultur, -en", "الثقافة"],
    ["die Zahnmedizinische Fachangestellte", "مساعدة طبيب الأسنان"]
  ],
  tip: "بعض الجمل «المجاملة» تحمل حكماً مسبقاً دون قصد. يمكنك أن تشكر وتصحّح في نفس الوقت: «Danke. Aber das „für eine Ausländerin“ brauchen Sie nicht zu sagen.» أمام الأحكام العامة استعمل ثلاث خطوات: اسأل «Wie meinen Sie das?»، ثم قل بوضوح «Das ist ein Vorurteil»، ثم أعطِ مثالاً من حياتك. الهدوء يجعل الطرف الآخر يفكّر.",
  quiz: [
    { q: "Was sagt Frau Lange am Anfang?", qa: "ماذا تقول السيدة لانغه في البداية؟", o: ["Sie sprechen schlecht Deutsch", "Für eine Ausländerin sprechen Sie gut Deutsch", "Sie sind neu hier"], a: 1, e: "هذه جملتها الأولى." },
    { q: "Wie reagiert Rana auf die Frage zum Elternabend?", qa: "كيف تردّ رنا على السؤال عن اجتماع الأهل؟", o: ["Sie geht weg", "Sie sagt ruhig, dass es ein Vorurteil ist", "Sie lacht nur"], a: 1, e: "«Das ist ein Vorurteil, und es stimmt nicht»." },
    { q: "Wo ist Ranas Mann heute?", qa: "أين زوج رنا اليوم؟", o: ["Zu Hause", "Bei der Arbeit", "Im Urlaub"], a: 1, e: "«Mein Mann ist heute bei der Arbeit»." },
    { q: "Was rät Rana Frau Lange?", qa: "ماذا تنصح رنا السيدة لانغه؟", o: ["Nichts mehr zu fragen", "Lieber direkt zu fragen", "Im Internet zu lesen"], a: 1, e: "«fragen Sie mich lieber direkt»." },
    { q: "Ergänzen Sie: „Oh, so habe ich das nicht …“", qa: "أكمل", t: 1, a: ["gemeint"], s: "gemeint", e: "«So habe ich das nicht gemeint» = لم أقصد ذلك." }
  ]
},
{
  id: "top57", col: "top", level: 3, topic: "rassismus",
  title: "Taschenkontrolle im Supermarkt – nur bei mir?", title_ar: "تفتيش الحقيبة في السوبرماركت — لي وحدي؟",
  setting_ar: "السيد خالد يتسوّق في سوبرماركت في فيزل. عند المخرج يوقفه موظف الأمن ويريد تفتيش حقيبة ظهره، مع أنه لا يوقف أحداً غيره. خالد يبقى هادئاً، وتتدخّل زبونة شاهدت الموقف.", warning: true,
  speakers: { A: { name: "Herr Mertens", role: "موظف أمن في السوبرماركت", g: "m" }, B: { name: "Herr Khaled", role: "زبون", g: "m" }, C: { name: "Frau Wagner", role: "زبونة وشاهدة", g: "f" } },
  lines: [
    ["A", "Moment mal, bleiben Sie bitte stehen! | Ich möchte in Ihren Rucksack schauen.", "لحظة، توقّف من فضلك! | أريد أن أنظر في حقيبة ظهرك."],
    ["B", "Warum denn? | Ich habe alles an der Kasse bezahlt, hier ist der Kassenbon.", "لماذا؟ | دفعت كل شيء عند الصندوق، هذا هو الإيصال."],
    ["A", "Das ist eine normale Kontrolle. | Zeigen Sie mir bitte den Rucksack.", "هذا تفتيش عادي. | أرني حقيبة الظهر من فضلك."],
    ["B", "Ich habe gesehen, dass Sie vor mir niemanden kontrolliert haben. | Gibt es einen konkreten Verdacht gegen mich?", "رأيت أنك لم تفتّش أحداً قبلي. | هل يوجد شكّ محدّد ضدّي؟"],
    ["A", "Leute wie Sie stehlen hier öfter, das weiß doch jeder.", "أشخاص مثلك يسرقون هنا كثيراً، الجميع يعرف ذلك.", { off: true }],
    ["B", "„Leute wie ich“? | Das ist eine Unterstellung, und das ist diskriminierend. | Freiwillig zeige ich Ihnen den Rucksack nicht, aber ich habe nichts zu verbergen. | Rufen Sie gern den Marktleiter oder die Polizei.", "«أشخاص مثلي»؟ | هذا اتّهام بلا دليل، وهذا تمييز. | لن أريك الحقيبة طوعاً، لكن ليس عندي ما أخفيه. | تفضّل واتصل بمدير السوق أو بالشرطة."],
    ["C", "Entschuldigung, ich habe alles gesehen. | Der Herr hat ganz normal bezahlt. | Sie haben nur ihn angehalten, sonst niemanden.", "عذراً، رأيت كل شيء. | السيد دفع بشكل عادي تماماً. | أوقفته هو فقط، ولم توقف أحداً غيره."],
    ["A", "Das geht Sie nichts an.", "هذا لا يعنيكِ."],
    ["C", "Doch, das geht mich etwas an. | Ich bin Zeugin, wenn er das braucht.", "بل يعنيني. | أنا شاهدة إذا احتاج إلى ذلك."],
    ["B", "Vielen Dank, das ist sehr nett von Ihnen. | Darf ich Ihren Namen und Ihre Telefonnummer aufschreiben?", "شكراً جزيلاً، هذا لطيف جداً منكِ. | هل أستطيع أن أكتب اسمكِ ورقم هاتفكِ؟"],
    ["C", "Natürlich, ich bin Petra Wagner. | Ich schreibe Ihnen meine Nummer auf.", "طبعاً، أنا بيترا فاغنر. | سأكتب لك رقمي."],
    ["A", "Na gut, gehen Sie weiter.", "حسناً، تابع طريقك."],
    ["B", "Nein, ich möchte jetzt bitte mit dem Marktleiter sprechen. | Und sagen Sie mir bitte Ihren Namen. | Ich möchte mich über diesen Vorfall beschweren.", "لا، أريد الآن من فضلك أن أتحدث مع مدير السوق. | وقل لي اسمك من فضلك. | أريد أن أقدّم شكوى على هذه الحادثة."],
    ["A", "Mertens. | Der Marktleiter kommt gleich.", "ميرتنس. | مدير السوق سيأتي حالاً."],
    ["B", "Danke. | Frau Wagner, ich schreibe heute noch ein Gedächtnisprotokoll mit Uhrzeit und allen Details. | Darf ich Sie anrufen, falls ich eine Beratungsstelle einschalte?", "شكراً. | سيدة فاغنر، سأكتب اليوم محضراً من الذاكرة بالوقت وكل التفاصيل. | هل أستطيع الاتصال بكِ إذا لجأت إلى جهة استشارية؟"],
    ["C", "Jederzeit. | So etwas darf man nicht einfach hinnehmen.", "في أي وقت. | مثل هذا الأمر لا يجوز السكوت عنه ببساطة."]
  ],
  phrases: [
    ["Gibt es einen konkreten Verdacht gegen mich?", "هل يوجد شكّ محدّد ضدّي؟"],
    ["Das ist eine Unterstellung", "هذا اتّهام بلا دليل"],
    ["Das ist diskriminierend", "هذا تمييز"],
    ["Ich habe nichts zu verbergen", "ليس عندي ما أخفيه"],
    ["Rufen Sie gern die Polizei", "تفضّل واتصل بالشرطة"],
    ["Ich bin Zeugin / Zeuge", "أنا شاهدة / شاهد"],
    ["Ich möchte mich über diesen Vorfall beschweren", "أريد تقديم شكوى على هذه الحادثة"],
    ["Sagen Sie mir bitte Ihren Namen", "قل لي اسمك من فضلك"],
    ["So etwas darf man nicht hinnehmen", "مثل هذا لا يجوز السكوت عنه"]
  ],
  vocab: [
    ["der Rucksack, -¨e", "حقيبة الظهر"],
    ["der Kassenbon, -s", "إيصال الصندوق"],
    ["der Verdacht", "الشكّ / الاشتباه"],
    ["die Unterstellung, -en", "الاتّهام بلا دليل"],
    ["der Marktleiter, -", "مدير السوبرماركت"],
    ["der Zeuge, -n / die Zeugin, -nen", "الشاهد / الشاهدة"],
    ["der Vorfall, -¨e", "الحادثة"],
    ["das Gedächtnisprotokoll, -e", "محضر مكتوب من الذاكرة"],
    ["einschalten", "يُشرك / يلجأ إلى (جهة)"]
  ],
  tip: "موظف الأمن الخاص ليس شرطياً: لا يحقّ له عادةً تفتيش حقيبتك بالقوّة دون شكّ ملموس، لكن إذا رآك تسرق فعلاً يجوز له أن يوقفك حتى تصل الشرطة. التفتيش بسبب المظهر أو الأصل فقط يمكن أن يكون تمييزاً ممنوعاً حسب قانون المساواة (AGG). ابقَ هادئاً، واطلب اسم الموظف ومدير السوق، وخذ بيانات الشهود، واكتب محضراً من الذاكرة في نفس اليوم. الاستشارة المجانية: Antidiskriminierungsstelle des Bundes على الرقم 0800 546 546 5. الحقوق حسب AGG يجب المطالبة بها بسرعة — حالياً خلال شهرين.",
  quiz: [
    { q: "Warum will Herr Mertens den Rucksack sehen?", qa: "لماذا يريد السيد ميرتنس رؤية الحقيبة؟", o: ["Der Alarm hat gepiept", "Er hat ein Vorurteil, es gibt keinen konkreten Verdacht", "Khaled hat nicht bezahlt"], a: 1, e: "«Leute wie Sie stehlen hier öfter …» — حكم مسبق، لا دليل." },
    { q: "Was macht Frau Wagner?", qa: "ماذا تفعل السيدة فاغنر؟", o: ["Sie geht schnell weg", "Sie bietet sich als Zeugin an", "Sie ruft die Polizei"], a: 1, e: "«Ich bin Zeugin, wenn er das braucht»." },
    { q: "Was verlangt Khaled am Ende?", qa: "ماذا يطلب خالد في النهاية؟", o: ["Einen Gutschein", "Den Marktleiter und den Namen des Mitarbeiters", "Sein Geld zurück"], a: 1, e: "هذا ما طلبه." },
    { q: "Was will Khaled noch am selben Tag schreiben?", qa: "ماذا يريد خالد أن يكتب في نفس اليوم؟", o: ["Eine Bewertung im Internet", "Ein Gedächtnisprotokoll", "Einen Brief an die Zeitung"], a: 1, e: "«ein Gedächtnisprotokoll mit Uhrzeit und allen Details»." },
    { q: "Ergänzen Sie: „Ich habe nichts zu …“", qa: "أكمل", t: 1, a: ["verbergen"], s: "verbergen", e: "«Ich habe nichts zu verbergen» = ليس عندي ما أخفيه." }
  ]
},
{
  id: "top58", col: "top", level: 3, topic: "rassismus",
  title: "Anzeige wegen Beleidigung bei der Polizei", title_ar: "بلاغ بسبب الإهانة لدى الشرطة",
  setting_ar: "أمس شتم رجلٌ السيدةَ هبة في موقف الحافلات بسبب حجابها وصرخ عليها أمام الناس. اليوم تذهب إلى مركز الشرطة في فيزل لتقديم بلاغ.",
  speakers: { A: { name: "Polizeioberkommissar Brandt", role: "شرطي في مركز الشرطة", g: "m" }, B: { name: "Frau Hiba", role: "مُراجِعة", g: "f" } },
  lines: [
    ["A", "Guten Tag, was kann ich für Sie tun?", "نهارك سعيد، ماذا أستطيع أن أفعل لكِ؟"],
    ["B", "Guten Tag. | Ich möchte eine Anzeige erstatten. | Ich wurde gestern an der Bushaltestelle beleidigt.", "نهارك سعيد. | أريد تقديم بلاغ. | تعرّضت أمس للإهانة في موقف الحافلات."],
    ["A", "Das tut mir leid. | Erzählen Sie bitte genau, was passiert ist. | Wann und wo war das?", "يؤسفني ذلك. | احكي لي من فضلك بالضبط ماذا حدث. | متى وأين كان ذلك؟"],
    ["B", "Gestern gegen 17:30 Uhr, an der Haltestelle am Bahnhof. | Ein Mann hat mich wegen meines Kopftuchs beschimpft. | Er hat laut gerufen, ich soll zurück in mein Land gehen. | Und er hat noch schlimmere Wörter benutzt.", "أمس حوالي الساعة الخامسة والنصف مساءً، في الموقف عند محطة القطار. | رجل شتمني بسبب حجابي. | صرخ بصوت عالٍ أنه يجب أن أعود إلى بلدي. | واستعمل كلمات أسوأ أيضاً."],
    ["A", "Können Sie sich an die Wörter erinnern? | Für die Anzeige ist es wichtig, sie möglichst genau aufzuschreiben, auch wenn es unangenehm ist.", "هل تتذكّرين الكلمات؟ | للبلاغ من المهم أن تُكتب بأكبر دقة ممكنة، حتى لو كان ذلك مزعجاً."],
    ["B", "Ja, ich habe sie mir gestern Abend sofort aufgeschrieben. | Hier ist der Zettel.", "نعم، كتبتها مساء أمس فوراً. | هذه هي الورقة."],
    ["A", "Sehr gut, das hilft uns sehr. | Hat er Sie auch angefasst oder bedroht?", "ممتاز، هذا يساعدنا كثيراً. | هل لمسكِ أيضاً أو هدّدكِ؟"],
    ["B", "Nein, aber er ist ganz nah an mich herangekommen. | Ich hatte große Angst.", "لا، لكنه اقترب منّي جداً. | كنت خائفة جداً."],
    ["A", "Das verstehe ich gut. | Können Sie den Mann beschreiben?", "أفهم ذلك جيداً. | هل تستطيعين وصف الرجل؟"],
    ["B", "Etwa fünfzig Jahre alt, groß, kurze graue Haare, eine schwarze Jacke. | Er ist danach in den Bus Richtung Hamminkeln gestiegen.", "حوالي خمسين سنة، طويل، شعر رمادي قصير، جاكيت سوداء. | ركب بعدها الحافلة باتجاه هامينكلن."],
    ["A", "Gab es Zeugen?", "هل كان هناك شهود؟"],
    ["B", "Ja, eine junge Frau hat alles gesehen. | Sie hat mir ihre Telefonnummer gegeben.", "نعم، امرأة شابة رأت كل شيء. | أعطتني رقم هاتفها."],
    ["A", "Prima. | Beleidigung ist eine Straftat. | Damit wir ermitteln können, brauchen wir Ihren Strafantrag mit Ihrer Unterschrift. | Dafür haben Sie drei Monate Zeit, aber wir machen das am besten gleich heute.", "ممتاز. | الإهانة جريمة يعاقب عليها القانون. | لكي نستطيع التحقيق، نحتاج إلى طلب ملاحقة جنائية بتوقيعكِ. | لديكِ لذلك ثلاثة أشهر، لكن الأفضل أن نفعل ذلك اليوم فوراً."],
    ["B", "Ja, bitte. | Was passiert dann weiter?", "نعم، من فضلك. | وماذا يحدث بعد ذلك؟"],
    ["A", "Wir prüfen zum Beispiel die Videoaufnahmen aus dem Bus und befragen die Zeugin. | Dann geht die Akte an die Staatsanwaltschaft. | Sie bekommen von uns eine Vorgangsnummer.", "نفحص مثلاً تسجيلات الفيديو من الحافلة ونسأل الشاهدة. | ثم يذهب الملفّ إلى النيابة العامة. | ستحصلين منّا على رقم المعاملة."],
    ["B", "Danke. | Gibt es auch Hilfe für mich? | Ich schlafe seit gestern schlecht.", "شكراً. | هل توجد مساعدة لي أيضاً؟ | أنام بشكل سيّئ منذ أمس."],
    ["A", "Ja. | Es gibt Opferberatungsstellen, zum Beispiel den Weißen Ring. | Ich gebe Ihnen gleich einen Flyer mit. | Und, Frau Hiba: Es war richtig, dass Sie gekommen sind.", "نعم. | توجد مراكز لاستشارة الضحايا، مثلاً «Weißer Ring». | سأعطيكِ الآن منشوراً. | وسيدة هبة: كان من الصواب أنكِ جئتِ."]
  ],
  phrases: [
    ["Ich möchte eine Anzeige erstatten", "أريد تقديم بلاغ"],
    ["Ich wurde beleidigt", "تعرّضت للإهانة"],
    ["Er hat mich beschimpft", "شتمني"],
    ["Können Sie den Mann beschreiben?", "هل تستطيع وصف الرجل؟"],
    ["Gab es Zeugen?", "هل كان هناك شهود؟"],
    ["Beleidigung ist eine Straftat", "الإهانة جريمة يعاقب عليها القانون"],
    ["einen Strafantrag stellen", "يقدّم طلب ملاحقة جنائية"],
    ["Was passiert dann weiter?", "وماذا يحدث بعد ذلك؟"],
    ["Es war richtig, dass Sie gekommen sind", "كان من الصواب أنك جئت"]
  ],
  vocab: [
    ["die Anzeige, -n", "البلاغ"],
    ["die Beleidigung, -en", "الإهانة / الشتيمة"],
    ["beschimpfen", "يشتم"],
    ["bedrohen", "يهدّد"],
    ["die Straftat, -en", "الجريمة / الجنحة"],
    ["der Strafantrag, -¨e", "طلب الملاحقة الجنائية"],
    ["ermitteln", "يحقّق"],
    ["die Staatsanwaltschaft", "النيابة العامة"],
    ["die Vorgangsnummer, -n", "رقم المعاملة / رقم القضية"],
    ["die Opferberatung", "استشارة الضحايا"]
  ],
  tip: "الإهانة (Beleidigung) جريمة حسب القانون الجنائي الألماني. تُلاحق عادةً فقط إذا قدّمت الضحية طلب ملاحقة (Strafantrag) خلال ثلاثة أشهر من معرفة الفاعل والواقعة — لذلك لا تتأخّر. اكتب الكلمات والوقت والمكان ووصف الشخص فوراً، وخذ أرقام الشهود. يمكنك تقديم البلاغ في أي مركز شرطة، وفي NRW أيضاً عبر الإنترنت (Internetwache). وفي حالة الخطر الفوري اتصل بـ110. لمساعدة نفسية وقانونية للضحايا: Weißer Ring (رقم مجاني 116 006) ومراكز استشارة ضحايا العنف العنصري.",
  quiz: [
    { q: "Wo wurde Frau Hiba beleidigt?", qa: "أين تعرّضت هبة للإهانة؟", o: ["Im Supermarkt", "An der Bushaltestelle am Bahnhof", "Bei der Arbeit"], a: 1, e: "«an der Haltestelle am Bahnhof»." },
    { q: "Warum hat der Mann sie beschimpft?", qa: "لماذا شتمها الرجل؟", o: ["Wegen ihres Autos", "Wegen ihres Kopftuchs", "Wegen eines Streits um einen Sitzplatz"], a: 1, e: "«wegen meines Kopftuchs»." },
    { q: "Wie lange hat man Zeit für einen Strafantrag wegen Beleidigung?", qa: "كم من الوقت لتقديم طلب الملاحقة بسبب الإهانة؟", o: ["Zwei Wochen", "Drei Monate", "Ein Jahr"], a: 1, e: "«Dafür haben Sie drei Monate Zeit»." },
    { q: "Was bekommt Frau Hiba von der Polizei?", qa: "ماذا تحصل هبة عليه من الشرطة؟", o: ["Geld", "Eine Vorgangsnummer und einen Flyer", "Einen Anwalt"], a: 1, e: "هذا ما قاله الشرطي." },
    { q: "Ergänzen Sie: „Ich möchte eine Anzeige …“", qa: "أكمل", t: 1, a: ["erstatten"], s: "erstatten", e: "«eine Anzeige erstatten» = يقدّم بلاغاً." }
  ]
},
{
  id: "top59", col: "top", level: 3, topic: "rassismus",
  title: "Absage wegen des Kopftuchs? Anruf bei der Antidiskriminierungsstelle", title_ar: "رفض بسبب الحجاب؟ اتصال بمكتب مكافحة التمييز",
  setting_ar: "السيدة مريم تقدّمت لوظيفة مساعدة طبيب أسنان. في المقابلة قال لها الطبيب: «الحجاب لا يناسب عندنا مع المرضى»، ثم وصلها رفض بالبريد الإلكتروني. تتصل بخط الاستشارة لدى Antidiskriminierungsstelle des Bundes.",
  speakers: { A: { name: "Frau Dr. Engel", role: "مستشارة قانونية في مكتب مكافحة التمييز", g: "f" }, B: { name: "Frau Maryam", role: "متقدّمة لوظيفة", g: "f" } },
  lines: [
    ["A", "Antidiskriminierungsstelle des Bundes, Beratung, mein Name ist Engel. | Wie kann ich Ihnen helfen?", "مكتب مكافحة التمييز الاتحادي، قسم الاستشارة، اسمي إنغل. | كيف أستطيع مساعدتكِ؟"],
    ["B", "Guten Tag, mein Name ist Maryam Al-Ali. | Ich glaube, ich habe eine Stelle wegen meines Kopftuchs nicht bekommen.", "نهارك سعيد، اسمي مريم العلي. | أعتقد أنني لم أحصل على وظيفة بسبب حجابي."],
    ["A", "Das tut mir leid. | Erzählen Sie mir bitte, was genau passiert ist.", "يؤسفني ذلك. | احكي لي من فضلك ماذا حدث بالضبط."],
    ["B", "Ich hatte am 2. Oktober ein Vorstellungsgespräch in einer Zahnarztpraxis. | Der Zahnarzt hat gesagt, meine Zeugnisse sind sehr gut. | Aber dann meinte er: „Mit Kopftuch geht das bei uns im Patientenkontakt leider nicht.“", "كانت عندي مقابلة عمل في عيادة أسنان يوم 2 أكتوبر. | قال طبيب الأسنان إن شهاداتي جيدة جداً. | لكنه قال بعد ذلك: «مع الحجاب لا يمكن ذلك عندنا للأسف في التعامل مع المرضى»."],
    ["A", "Hat das jemand außer Ihnen gehört?", "هل سمع ذلك أحد غيركِ؟"],
    ["B", "Ja, eine Mitarbeiterin von ihm war dabei. | Und drei Tage später kam die Absage per E-Mail, ohne Begründung.", "نعم، كانت موظّفة عنده حاضرة. | وبعد ثلاثة أيام وصل الرفض بالبريد الإلكتروني، دون سبب."],
    ["A", "Ich gebe Ihnen eine erste rechtliche Einschätzung. | Das Allgemeine Gleichbehandlungsgesetz, kurz AGG, schützt im Arbeitsleben auch vor Benachteiligung wegen der Religion. | Ein Kopftuchverbot ist bei privaten Arbeitgebern nur in engen Ausnahmen erlaubt. | Nach Ihrer Schilderung spricht einiges für eine Benachteiligung.", "سأعطيكِ تقييماً قانونياً أولياً. | قانون المساواة العام، واختصاره AGG، يحمي في الحياة المهنية أيضاً من التمييز بسبب الدين. | منع الحجاب لدى أصحاب العمل الخاصّين مسموح فقط في استثناءات ضيّقة. | حسب روايتكِ هناك ما يدلّ على تمييز."],
    ["B", "Was kann ich denn jetzt tun?", "فماذا أستطيع أن أفعل الآن؟"],
    ["A", "Sie können eine Entschädigung verlangen. | Ganz wichtig ist die Frist: | Sie müssen Ihren Anspruch innerhalb von zwei Monaten nach der Absage schriftlich beim Arbeitgeber geltend machen.", "تستطيعين المطالبة بتعويض. | المهلة مهمّة جداً: | يجب أن تطالبي بحقّكِ كتابياً لدى صاحب العمل خلال شهرين من الرفض."],
    ["B", "Zwei Monate? | Die Absage kam am 5. Oktober, dann habe ich ja nicht mehr viel Zeit!", "شهران؟ | الرفض وصل يوم 5 أكتوبر، إذن لم يبقَ لي وقت كثير!"],
    ["A", "Genau, deshalb sollten Sie schnell handeln. | Wenn der Arbeitgeber nicht zahlt, gibt es danach noch eine Frist von drei Monaten für eine Klage beim Arbeitsgericht.", "بالضبط، لذلك يجب أن تتصرّفي بسرعة. | إذا لم يدفع صاحب العمل، توجد بعد ذلك مهلة أخرى مدّتها ثلاثة أشهر لرفع دعوى أمام محكمة العمل."],
    ["B", "Muss ich das alles alleine machen? | Ich kenne mich mit Gesetzen nicht aus.", "هل يجب أن أفعل كل ذلك وحدي؟ | لا أفهم في القوانين."],
    ["A", "Nein. | Wir können Ihnen eine Beratungsstelle in Ihrer Nähe vermitteln, die Sie begleitet. | Für das Schreiben an den Arbeitgeber empfehle ich Ihnen außerdem eine Anwältin für Arbeitsrecht.", "لا. | نستطيع أن نوصلكِ بمركز استشارة قريب منكِ يرافقكِ. | ولكتابة الرسالة لصاحب العمل أنصحكِ أيضاً بمحامية مختصّة بقانون العمل."],
    ["B", "Und was soll ich jetzt schon vorbereiten?", "وماذا يجب أن أحضّر من الآن؟"],
    ["A", "Schreiben Sie ein Gedächtnisprotokoll vom Gespräch: Datum, Uhrzeit, wer dabei war und die genauen Sätze. | Heben Sie die Stellenanzeige und die Absage-E-Mail auf. | Und wenn Sie einverstanden sind, können wir die Praxis auch um eine Stellungnahme bitten.", "اكتبي محضراً من الذاكرة عن المقابلة: التاريخ، الوقت، من كان حاضراً، والجُمل بالضبط. | احتفظي بإعلان الوظيفة ورسالة الرفض. | وإذا وافقتِ، نستطيع أيضاً أن نطلب من العيادة إبداء رأيها."],
    ["B", "Muss die Praxis darauf antworten?", "هل يجب على العيادة أن تجيب على ذلك؟"],
    ["A", "Nein, verpflichtet ist sie nicht. | Aber oft hilft so ein Schreiben, eine gütliche Lösung zu finden.", "لا، ليست ملزمة. | لكن مثل هذه الرسالة تساعد غالباً في إيجاد حلّ وديّ."],
    ["B", "Vielen Dank, das hilft mir sehr. | Ich schreibe das Protokoll noch heute.", "شكراً جزيلاً، هذا يساعدني كثيراً. | سأكتب المحضر اليوم."]
  ],
  phrases: [
    ["eine erste rechtliche Einschätzung", "تقييم قانوني أولي"],
    ["Benachteiligung wegen der Religion", "التمييز بسبب الدين"],
    ["Es spricht einiges für …", "هناك ما يدلّ على …"],
    ["eine Entschädigung verlangen", "المطالبة بتعويض"],
    ["einen Anspruch schriftlich geltend machen", "المطالبة بحقّ كتابياً"],
    ["Sie sollten schnell handeln", "يجب أن تتصرّف بسرعة"],
    ["Ich kenne mich mit … nicht aus", "لا أفهم في …"],
    ["eine Beratungsstelle vermitteln", "يوصل بمركز استشارة"],
    ["um eine Stellungnahme bitten", "يطلب إبداء الرأي"],
    ["eine gütliche Lösung", "حلّ وديّ"]
  ],
  vocab: [
    ["die Antidiskriminierungsstelle", "مكتب مكافحة التمييز"],
    ["das Allgemeine Gleichbehandlungsgesetz (AGG)", "قانون المساواة العام"],
    ["die Benachteiligung, -en", "التمييز / الإجحاف"],
    ["die Absage, -n", "الرفض"],
    ["die Entschädigung, -en", "التعويض"],
    ["die Frist, -en", "المهلة"],
    ["das Arbeitsgericht, -e", "محكمة العمل"],
    ["das Gedächtnisprotokoll, -e", "محضر مكتوب من الذاكرة"],
    ["die Stellungnahme, -n", "إبداء الرأي / الردّ الرسمي"],
    ["verpflichtet", "ملزَم"]
  ],
  tip: "الاستشارة القانونية لدى Antidiskriminierungsstelle des Bundes مجانية: الهاتف 0800 546 546 5 (أيام العمل، صباحاً وبعد الظهر) أو عبر نموذج الاتصال في موقعها. الجهة لا ترفع دعوى نيابةً عنك، لكنها تقيّم حالتك وتوصلك بمراكز استشارة محلية. أهم شيء هو المهلة: حالياً يجب المطالبة بالحقوق حسب AGG كتابياً خلال شهرين، ثم رفع الدعوى خلال ثلاثة أشهر. (يوجد مشروع قانون لتمديد المهلة إلى أربعة أشهر، لكنه لم يصبح نافذاً بعد — تحقّق من الوضع الحالي). هذا الحوار للتدرّب على اللغة وليس استشارة قانونية.",
  quiz: [
    { q: "Was hat der Zahnarzt im Gespräch gesagt?", qa: "ماذا قال طبيب الأسنان في المقابلة؟", o: ["Ihre Zeugnisse sind schlecht", "Mit Kopftuch geht das im Patientenkontakt nicht", "Die Stelle ist schon weg"], a: 1, e: "هذه جملته." },
    { q: "Welches Gesetz schützt vor Benachteiligung wegen der Religion im Arbeitsleben?", qa: "أيّ قانون يحمي من التمييز بسبب الدين في العمل؟", o: ["Das Mietrecht", "Das AGG", "Die Straßenverkehrsordnung"], a: 1, e: "«Das Allgemeine Gleichbehandlungsgesetz, kurz AGG»." },
    { q: "Wie lange hat Maryam Zeit, ihren Anspruch schriftlich geltend zu machen?", qa: "كم من الوقت لدى مريم للمطالبة بحقّها كتابياً؟", o: ["Zwei Wochen", "Zwei Monate", "Ein Jahr"], a: 1, e: "«innerhalb von zwei Monaten nach der Absage»." },
    { q: "Muss die Praxis auf die Bitte um Stellungnahme antworten?", qa: "هل يجب على العيادة الردّ على طلب إبداء الرأي؟", o: ["Ja, sofort", "Nein, sie ist nicht verpflichtet", "Nur vor Gericht"], a: 1, e: "«verpflichtet ist sie nicht»." },
    { q: "Ergänzen Sie: „Sie können eine … verlangen.“", qa: "أكمل", t: 1, a: ["entschädigung"], s: "Entschädigung", e: "«eine Entschädigung verlangen» = المطالبة بتعويض." }
  ]
},
{
  id: "top60", col: "top", level: 2, topic: "rassismus",
  title: "Mein Sohn wird in der Schule beleidigt", title_ar: "ابني يتعرّض للإهانة في المدرسة",
  setting_ar: "آدم، ابن السيد سمير، عمره تسع سنوات. منذ أسابيع يناديه بعض زملائه في الصف بأسماء مهينة بسبب أصله. سمير يطلب موعداً مع المعلّمة المسؤولة عن الصف.",
  speakers: { A: { name: "Frau Hartmann", role: "معلّمة الصف", g: "f" }, B: { name: "Herr Samir", role: "والد آدم", g: "m" } },
  lines: [
    ["A", "Guten Tag, Herr Samir, schön, dass Sie da sind. | Bitte setzen Sie sich.", "نهارك سعيد يا سيد سمير، جميل أنك جئت. | تفضّل اجلس."],
    ["B", "Danke, dass Sie so schnell Zeit hatten. | Es geht um Adam. | Er will seit zwei Wochen morgens nicht mehr in die Schule.", "شكراً لأنك وجدتِ وقتاً بهذه السرعة. | الأمر يتعلّق بآدم. | منذ أسبوعين لا يريد في الصباح أن يذهب إلى المدرسة."],
    ["A", "Oh, das wusste ich nicht. | Hat er Ihnen gesagt, warum?", "أوه، لم أكن أعرف ذلك. | هل قال لك لماذا؟"],
    ["B", "Ja, zwei Jungen aus der Klasse beschimpfen ihn in der Pause. | Sie sagen, er soll „zurück in die Wüste“ gehen, und lachen über sein Pausenbrot.", "نعم، ولدان من الصف يشتمانه في الاستراحة. | يقولان إنه يجب أن يعود «إلى الصحراء»، ويضحكان على سندويشته."],
    ["A", "Das ist nicht in Ordnung, und das nehme ich sehr ernst. | Danke, dass Sie mir das sagen.", "هذا غير مقبول، وأنا آخذه بجدّية كبيرة. | شكراً لأنك أخبرتني بذلك."],
    ["B", "Adam hat mir die Namen gesagt. | Ich habe auch aufgeschrieben, wann es passiert ist.", "آدم قال لي الأسماء. | وكتبت أيضاً متى حدث ذلك."],
    ["A", "Das hilft mir sehr. | Ich werde zuerst mit den beiden Jungen einzeln sprechen. | Danach informiere ich auch ihre Eltern.", "هذا يساعدني كثيراً. | سأتحدث أولاً مع الولدين كلٍّ على حدة. | بعد ذلك سأبلغ أهلهما أيضاً."],
    ["B", "Und was passiert, wenn es nicht aufhört?", "وماذا يحدث إذا لم يتوقّف ذلك؟"],
    ["A", "Dann gibt es Konsequenzen nach den Regeln der Schule. | Ich beziehe dann auch die Schulleitung ein. | Außerdem möchte ich in der Klasse ein Projekt zum Thema Respekt und Vielfalt machen.", "عندها ستكون هناك عواقب حسب قواعد المدرسة. | وسأُشرك إدارة المدرسة أيضاً. | بالإضافة إلى ذلك أريد أن أقوم في الصف بمشروع عن الاحترام والتنوّع."],
    ["B", "Das finde ich gut. | Aber bitte so, dass Adam nicht noch mehr im Mittelpunkt steht. | Er schämt sich schon jetzt.", "هذا يعجبني. | لكن من فضلكِ بطريقة لا تجعل آدم محطّ الأنظار أكثر. | هو يشعر بالخجل منذ الآن."],
    ["A", "Natürlich, ich mache das allgemein, ohne seinen Namen zu nennen. | Möchte Adam vielleicht auch mit unserer Schulsozialarbeiterin sprechen?", "طبعاً، سأفعل ذلك بشكل عام، دون ذكر اسمه. | هل يريد آدم ربما أن يتحدث أيضاً مع الأخصائية الاجتماعية في مدرستنا؟"],
    ["B", "Ich frage ihn. | Ich glaube, das würde ihm helfen.", "سأسأله. | أعتقد أن ذلك سيساعده."],
    ["A", "Und bitte sagen Sie Adam: Er hat nichts falsch gemacht. | Es war mutig von ihm, Ihnen das zu erzählen.", "ومن فضلك قل لآدم: هو لم يرتكب أي خطأ. | كان شجاعاً منه أن يحكي لك ذلك."],
    ["B", "Das sage ich ihm. | Können wir in zwei Wochen noch einmal sprechen, wie es dann aussieht?", "سأقول له ذلك. | هل نستطيع أن نتحدث مرة أخرى بعد أسبوعين عن الوضع حينها؟"],
    ["A", "Sehr gern. | Ich schlage Dienstag in zwei Wochen um 14 Uhr vor. | Und wenn vorher etwas passiert, schreiben Sie mir sofort.", "بكل سرور. | أقترح يوم الثلاثاء بعد أسبوعين الساعة الثانية بعد الظهر. | وإذا حدث شيء قبل ذلك، اكتب لي فوراً."],
    ["B", "Vielen Dank, Frau Hartmann.", "شكراً جزيلاً يا سيدة هارتمان."]
  ],
  phrases: [
    ["Es geht um …", "الأمر يتعلّق بـ…"],
    ["Das ist nicht in Ordnung", "هذا غير مقبول"],
    ["Das nehme ich sehr ernst", "آخذ ذلك بجدّية كبيرة"],
    ["Was passiert, wenn es nicht aufhört?", "ماذا يحدث إذا لم يتوقّف ذلك؟"],
    ["die Schulleitung einbeziehen", "إشراك إدارة المدرسة"],
    ["im Mittelpunkt stehen", "يكون محطّ الأنظار"],
    ["Er hat nichts falsch gemacht", "لم يرتكب أي خطأ"],
    ["Es war mutig von ihm", "كان شجاعاً منه"],
    ["Wie sieht es dann aus?", "كيف سيكون الوضع حينها؟"]
  ],
  vocab: [
    ["die Klassenlehrerin, -nen", "معلّمة الصف المسؤولة"],
    ["beschimpfen", "يشتم"],
    ["das Pausenbrot, -e", "سندويشة الاستراحة"],
    ["die Konsequenz, -en", "العاقبة / النتيجة"],
    ["die Schulleitung", "إدارة المدرسة"],
    ["die Vielfalt", "التنوّع"],
    ["sich schämen", "يخجل"],
    ["die Schulsozialarbeiterin, -nen", "الأخصائية الاجتماعية في المدرسة"],
    ["mutig", "شجاع"]
  ],
  tip: "إذا تعرّض طفلك للإهانة العنصرية في المدرسة: صدّقه وامدحه لأنه تكلّم، واكتب ما حدث (التاريخ، الكلمات، الأسماء)، ثم اطلب موعداً مع معلّم الصف. إذا لم يتحسّن الوضع، توجّه إلى إدارة المدرسة ثم إلى الجهة المشرفة على المدارس (Schulaufsicht/Schulamt). اتفق دائماً على موعد متابعة — هذا يُظهر أنك تتابع الأمر بجدّية دون عدوانية.",
  quiz: [
    { q: "Seit wann will Adam nicht mehr in die Schule?", qa: "منذ متى لا يريد آدم الذهاب إلى المدرسة؟", o: ["Seit zwei Tagen", "Seit zwei Wochen", "Seit den Ferien"], a: 1, e: "«seit zwei Wochen»." },
    { q: "Was macht die Lehrerin zuerst?", qa: "ماذا تفعل المعلّمة أولاً؟", o: ["Sie ruft die Polizei", "Sie spricht mit den beiden Jungen einzeln", "Sie wechselt Adams Klasse"], a: 1, e: "«zuerst mit den beiden Jungen einzeln sprechen»." },
    { q: "Was wünscht sich Herr Samir für das Projekt?", qa: "ماذا يتمنّى سمير بخصوص المشروع؟", o: ["Dass Adam es leitet", "Dass Adam nicht im Mittelpunkt steht", "Dass es ausfällt"], a: 1, e: "«… dass Adam nicht noch mehr im Mittelpunkt steht»." },
    { q: "Wann treffen sie sich wieder?", qa: "متى يلتقيان مرة أخرى؟", o: ["Morgen", "Dienstag in zwei Wochen um 14 Uhr", "Nächsten Monat"], a: 1, e: "هذا ما اقترحته المعلّمة." },
    { q: "Ergänzen Sie: „Das ist nicht in …“", qa: "أكمل", t: 1, a: ["ordnung"], s: "Ordnung", e: "«Das ist nicht in Ordnung» = هذا غير مقبول." }
  ]
},
{
  id: "top61", col: "top", level: 2, topic: "wohnung",
  title: "Fragen zum Mietvertrag vor der Unterschrift", title_ar: "أسئلة عن عقد الإيجار قبل التوقيع",
  setting_ar: "السيد نبيل وجد شقة من ثلاث غرف في فيزل. قبل التوقيع يجلس مع المؤجّرة ويسأل عن كل البنود التي لا يفهمها في العقد.",
  speakers: { A: { name: "Frau Hoffmann", role: "المؤجّرة", g: "f" }, B: { name: "Herr Nabil", role: "مستأجر جديد", g: "m" } },
  lines: [
    ["A", "So, Herr Nabil, hier ist der Mietvertrag. | Lesen Sie ihn in Ruhe durch, und fragen Sie mich, wenn etwas unklar ist.", "إذن يا سيد نبيل، هذا هو عقد الإيجار. | اقرأه بهدوء، واسألني إذا كان شيء غير واضح."],
    ["B", "Danke. | Hier steht: Kaltmiete 540 Euro und 190 Euro Vorauszahlung für Betriebskosten. | Ist die Heizung da schon dabei?", "شكراً. | مكتوب هنا: الإيجار الأساسي 540 يورو و190 يورو دفعة مسبقة للتكاليف الجارية. | هل التدفئة مشمولة فيها؟"],
    ["A", "Ja, Heizung und Warmwasser sind in den 190 Euro enthalten. | Strom zahlen Sie aber selbst direkt an Ihren Stromanbieter.", "نعم، التدفئة والماء الساخن مشمولان في الـ190 يورو. | لكن الكهرباء تدفعها بنفسك مباشرة لشركة الكهرباء."],
    ["B", "Und wenn ich mehr verbrauche als gedacht?", "وإذا استهلكت أكثر من المتوقّع؟"],
    ["A", "Einmal im Jahr bekommen Sie eine Betriebskostenabrechnung. | Dann zahlen Sie entweder etwas nach, oder Sie bekommen Geld zurück.", "مرة في السنة تحصل على كشف حساب التكاليف الجارية. | عندها إمّا أن تدفع مبلغاً إضافياً، أو تسترجع مالاً."],
    ["B", "Verstehe. | Die Kaution ist 1.620 Euro, also drei Kaltmieten. | Muss ich das alles auf einmal bezahlen?", "فهمت. | التأمين 1.620 يورو، أي ثلاثة إيجارات أساسية. | هل يجب أن أدفع كل ذلك دفعة واحدة؟"],
    ["A", "Nein, Sie dürfen die Kaution in drei Monatsraten zahlen. | Die erste Rate ist zum Mietbeginn fällig.", "لا، يحقّ لك أن تدفع التأمين على ثلاثة أقساط شهرية. | القسط الأول مستحقّ عند بداية الإيجار."],
    ["B", "Das hilft mir sehr. | Ist der Vertrag befristet?", "هذا يساعدني كثيراً. | هل العقد محدّد المدّة؟"],
    ["A", "Nein, unbefristet. | Wenn Sie ausziehen möchten, haben Sie eine Kündigungsfrist von drei Monaten.", "لا، غير محدّد المدّة. | إذا أردت أن تخرج من الشقة، فمهلة الإشعار ثلاثة أشهر."],
    ["B", "Gut. | Und hier steht etwas über Schönheitsreparaturen. | Muss ich beim Auszug alles streichen?", "جيد. | وهنا مكتوب شيء عن إصلاحات التجديد. | هل يجب أن أطلي كل شيء عند الخروج؟"],
    ["A", "Die Wohnung ist frisch renoviert. | Wenn Sie die Wände in kräftigen Farben streichen, müssen sie beim Auszug wieder hell und neutral sein.", "الشقة مجدّدة حديثاً. | إذا طليت الجدران بألوان قويّة، يجب أن تعود فاتحة ومحايدة عند الخروج."],
    ["B", "Das ist fair. | Dürfen wir eine Katze halten? | Meine Kinder wünschen sich so sehr eine.", "هذا عادل. | هل يُسمح لنا بتربية قطة؟ | أطفالي يتمنّون واحدة كثيراً."],
    ["A", "Eine Katze ist nach Absprache in Ordnung. | Sagen Sie mir einfach vorher Bescheid.", "قطة مقبولة بعد الاتفاق. | أخبرني فقط مسبقاً."],
    ["B", "Mache ich. | Und brauche ich noch etwas von Ihnen für die Anmeldung im Bürgerbüro?", "سأفعل. | وهل أحتاج منكِ إلى شيء آخر للتسجيل في مكتب المواطنين؟"],
    ["A", "Ja, die Wohnungsgeberbestätigung. | Die bekommen Sie bei der Schlüsselübergabe. | Sie müssen sich innerhalb von zwei Wochen nach dem Einzug anmelden.", "نعم، تأكيد مالك السكن. | ستحصل عليه عند تسليم المفاتيح. | يجب أن تسجّل نفسك خلال أسبوعين من الانتقال."],
    ["B", "Und wie ist es mit der Hausordnung?", "وماذا عن نظام البيت؟"],
    ["A", "Die Ruhezeit ist von 22 bis 6 Uhr. | Und das Treppenhaus putzen die Mieter abwechselnd, der Plan hängt unten im Flur.", "وقت الهدوء من العاشرة ليلاً حتى السادسة صباحاً. | ودرج العمارة ينظّفه المستأجرون بالتناوب، والجدول معلّق في الأسفل في الممرّ."],
    ["B", "Alles klar. | Bei der Schlüsselübergabe machen wir dann zusammen ein Übergabeprotokoll, oder?", "كل شيء واضح. | عند تسليم المفاتيح نعمل معاً محضر تسليم، أليس كذلك؟"],
    ["A", "Genau, mit allen Zählerständen und eventuellen Schäden. | Dann gibt es später keinen Streit.", "بالضبط، مع كل قراءات العدّادات والأضرار المحتملة إن وُجدت. | هكذا لا يحدث خلاف لاحقاً."],
    ["B", "Prima. | Dann unterschreibe ich jetzt.", "ممتاز. | إذن سأوقّع الآن."]
  ],
  phrases: [
    ["Lesen Sie ihn in Ruhe durch", "اقرأه بهدوء"],
    ["Ist die Heizung schon dabei?", "هل التدفئة مشمولة؟"],
    ["Muss ich das alles auf einmal bezahlen?", "هل يجب أن أدفع كل ذلك دفعة واحدة؟"],
    ["in drei Monatsraten zahlen", "يدفع على ثلاثة أقساط شهرية"],
    ["Ist der Vertrag befristet?", "هل العقد محدّد المدّة؟"],
    ["nach Absprache", "بعد الاتفاق"],
    ["Sagen Sie mir vorher Bescheid", "أخبرني مسبقاً"],
    ["Dann gibt es später keinen Streit", "هكذا لا يحدث خلاف لاحقاً"]
  ],
  vocab: [
    ["der Mietvertrag, -¨e", "عقد الإيجار"],
    ["die Kaltmiete", "الإيجار الأساسي (دون التكاليف الجارية)"],
    ["die Betriebskosten (Pl.)", "التكاليف الجارية للسكن"],
    ["die Vorauszahlung, -en", "الدفعة المسبقة"],
    ["die Kaution, -en", "التأمين / الضمان المالي"],
    ["befristet / unbefristet", "محدّد المدّة / غير محدّد المدّة"],
    ["die Schönheitsreparaturen (Pl.)", "إصلاحات التجديد (طلاء وغيره)"],
    ["die Wohnungsgeberbestätigung", "تأكيد مالك السكن (للتسجيل)"],
    ["das Übergabeprotokoll, -e", "محضر التسليم"],
    ["der Zählerstand, -¨e", "قراءة العدّاد"]
  ],
  tip: "التأمين (Kaution) لا يجوز أن يتجاوز ثلاثة إيجارات أساسية، ويحقّ لك دفعه على ثلاثة أقساط شهرية. بعد الانتقال يجب التسجيل في مكتب المواطنين خلال أسبوعين، وتحتاج لذلك «Wohnungsgeberbestätigung» من المؤجّر. اطلب دائماً محضر تسليم مع صور عند استلام المفاتيح. وكثير من بنود «Schönheitsreparaturen» في العقود غير صالحة قانونياً — إذا كنت غير متأكد، اسأل جمعية المستأجرين (Mieterverein).",
  quiz: [
    { q: "Wie hoch ist die Kaltmiete?", qa: "كم الإيجار الأساسي؟", o: ["190 Euro", "540 Euro", "730 Euro"], a: 1, e: "«Kaltmiete 540 Euro»." },
    { q: "Wie darf Herr Nabil die Kaution zahlen?", qa: "كيف يحقّ لنبيل دفع التأمين؟", o: ["Nur bar", "In drei Monatsraten", "In zwölf Raten"], a: 1, e: "«in drei Monatsraten»." },
    { q: "Was ist in den 190 Euro nicht enthalten?", qa: "ما الذي ليس مشمولاً في الـ190 يورو؟", o: ["Die Heizung", "Der Strom", "Das Warmwasser"], a: 1, e: "«Strom zahlen Sie aber selbst»." },
    { q: "Bis wann muss er sich im Bürgerbüro anmelden?", qa: "حتى متى يجب أن يسجّل في مكتب المواطنين؟", o: ["Innerhalb von drei Monaten", "Innerhalb von zwei Wochen", "Sofort am ersten Tag"], a: 1, e: "«innerhalb von zwei Wochen nach dem Einzug»." },
    { q: "Ergänzen Sie: „Eine Katze ist nach … in Ordnung.“", qa: "أكمل", t: 1, a: ["absprache"], s: "Absprache", e: "«nach Absprache» = بعد الاتفاق." }
  ]
},
{
  id: "top62", col: "top", level: 2, topic: "wohnung",
  title: "Schimmel im Schlafzimmer melden", title_ar: "الإبلاغ عن العفن في غرفة النوم",
  setting_ar: "السيد طارق اكتشف بقعاً سوداء من العفن خلف الخزانة في غرفة النوم وفي زاوية النافذة. يتصل بإدارة العقار ليبلغ عن العيب.",
  speakers: { A: { name: "Frau Krämer", role: "موظفة في إدارة العقار", g: "f" }, B: { name: "Herr Tarek", role: "مستأجر", g: "m" } },
  lines: [
    ["A", "Hausverwaltung Rheinblick, Krämer, guten Tag.", "إدارة عقارات راينبليك، كريمر، نهارك سعيد."],
    ["B", "Guten Tag, hier spricht Tarek Mansour aus der Bahnhofstraße 8, zweiter Stock links. | Ich möchte einen Mangel melden. | In unserem Schlafzimmer ist Schimmel.", "نهارك سعيد، معكِ طارق منصور من شارع بانهوف رقم 8، الطابق الثاني يسار. | أريد أن أبلغ عن عيب. | في غرفة نومنا يوجد عفن."],
    ["A", "Oh, das ist unangenehm. | Wo genau ist der Schimmel, und wie groß ist die Fläche?", "أوه، هذا مزعج. | أين بالضبط يوجد العفن، وما حجم المساحة؟"],
    ["B", "An der Außenwand hinter dem Kleiderschrank, ungefähr einen halben Quadratmeter. | Und in der Ecke am Fenster gibt es auch schwarze Flecken.", "على الجدار الخارجي خلف خزانة الملابس، حوالي نصف متر مربع. | وفي الزاوية عند النافذة توجد أيضاً بقع سوداء."],
    ["A", "Darf ich fragen, wie Sie lüften und heizen?", "هل أستطيع أن أسأل كيف تهوّي وتدفّئ؟"],
    ["B", "Wir lüften drei- bis viermal am Tag, immer fünf bis zehn Minuten mit weit geöffnetem Fenster. | Das Schlafzimmer heizen wir auf etwa achtzehn Grad. | Wir haben sogar ein Hygrometer gekauft, es zeigt meistens um die fünfzig Prozent Luftfeuchtigkeit.", "نهوّي ثلاث إلى أربع مرات في اليوم، دائماً من خمس إلى عشر دقائق مع نافذة مفتوحة بالكامل. | ندفّئ غرفة النوم على حوالي ثماني عشرة درجة. | بل اشترينا جهاز قياس الرطوبة، وهو يُظهر غالباً حوالي خمسين بالمئة رطوبة."],
    ["A", "Das klingt richtig. | Steht der Schrank direkt an der Wand?", "هذا يبدو صحيحاً. | هل الخزانة ملاصقة للجدار مباشرة؟"],
    ["B", "Nein, wir haben schon zehn Zentimeter Abstand gelassen. | Ich glaube, die Außenwand ist einfach sehr kalt, vielleicht ist die Dämmung kaputt.", "لا، تركنا مسافة عشرة سنتيمترات. | أعتقد أن الجدار الخارجي بارد جداً ببساطة، ربما العزل تالف."],
    ["A", "Das muss sich ein Fachmann ansehen. | Können Sie mir Fotos per E-Mail schicken?", "يجب أن يفحص ذلك مختصّ. | هل تستطيع أن ترسل لي صوراً بالبريد الإلكتروني؟"],
    ["B", "Ja, heute noch. | Ich schicke Ihnen außerdem eine schriftliche Mängelanzeige mit den Fotos. | Ich bitte Sie, den Mangel innerhalb von zwei Wochen zu prüfen.", "نعم، اليوم. | سأرسل لكِ أيضاً إشعاراً كتابياً بالعيب مع الصور. | أرجو أن تفحصوا العيب خلال أسبوعين."],
    ["A", "Das ist in Ordnung. | Ich schicke einen Gutachter. | Wann sind Sie zu Hause?", "هذا مقبول. | سأرسل خبيراً. | متى تكونون في البيت؟"],
    ["B", "Vormittags ist meine Frau immer da. | Wir haben ein Baby, deshalb machen wir uns Sorgen um die Gesundheit. | Soll ich den Schimmel schon wegmachen?", "في الصباح زوجتي موجودة دائماً. | عندنا طفل رضيع، لذلك نقلق على الصحة. | هل يجب أن أزيل العفن منذ الآن؟"],
    ["A", "Bitte nicht einfach überstreichen, sonst sieht der Gutachter nichts. | Lassen Sie das Baby bis dahin am besten nicht in dem Zimmer schlafen.", "من فضلك لا تطلِه ببساطة، وإلا لن يرى الخبير شيئاً. | الأفضل ألّا تدعوا الطفل ينام في تلك الغرفة حتى ذلك الحين."],
    ["B", "Machen wir. | Noch eine Frage: | Können wir die Miete mindern, solange der Schimmel da ist?", "سنفعل. | سؤال آخر: | هل نستطيع تخفيض الإيجار طالما العفن موجود؟"],
    ["A", "Darüber sprechen wir, wenn die Ursache klar ist. | Erst einmal muss der Gutachter kommen.", "سنتحدث عن ذلك عندما يتّضح السبب. | أولاً يجب أن يأتي الخبير."],
    ["B", "Gut. | Dann warte ich auf Ihren Anruf für den Termin. | Vielen Dank, Frau Krämer.", "جيد. | إذن سأنتظر اتصالكِ لتحديد الموعد. | شكراً جزيلاً يا سيدة كريمر."]
  ],
  phrases: [
    ["Ich möchte einen Mangel melden", "أريد أن أبلغ عن عيب"],
    ["Wie groß ist die Fläche?", "ما حجم المساحة؟"],
    ["mit weit geöffnetem Fenster lüften", "يهوّي مع نافذة مفتوحة بالكامل"],
    ["Das muss sich ein Fachmann ansehen", "يجب أن يفحص ذلك مختصّ"],
    ["eine schriftliche Mängelanzeige schicken", "يرسل إشعاراً كتابياً بالعيب"],
    ["innerhalb von zwei Wochen prüfen", "يفحص خلال أسبوعين"],
    ["Wir machen uns Sorgen um …", "نقلق على …"],
    ["Bitte nicht einfach überstreichen", "من فضلك لا تطلِه ببساطة"],
    ["die Miete mindern", "يخفّض الإيجار"]
  ],
  vocab: [
    ["der Schimmel", "العفن"],
    ["der Mangel, -¨", "العيب / الخلل"],
    ["die Mängelanzeige, -n", "إشعار العيب"],
    ["die Außenwand, -¨e", "الجدار الخارجي"],
    ["lüften", "يهوّي"],
    ["die Luftfeuchtigkeit", "رطوبة الهواء"],
    ["das Hygrometer, -", "جهاز قياس الرطوبة"],
    ["die Dämmung", "العزل الحراري"],
    ["der Gutachter, -", "الخبير المقيِّم"],
    ["die Mietminderung", "تخفيض الإيجار"]
  ],
  tip: "المستأجر ملزَم بإبلاغ المؤجّر بأي عيب فوراً، والأفضل كتابياً مع صور وتاريخ ومهلة. التهوية الصحيحة: «Stoßlüften» أي فتح النافذة بالكامل لبضع دقائق عدة مرات يومياً، ورطوبة بين 40 و60 بالمئة تقريباً. تخفيض الإيجار (Mietminderung) ممكن قانونياً عند العيوب، لكن لا تخفّضه وحدك دون استشارة جمعية المستأجرين، لأن الخطأ قد يكون مكلفاً.",
  quiz: [
    { q: "Wo ist der Schimmel?", qa: "أين العفن؟", o: ["Im Bad", "Hinter dem Kleiderschrank und am Fenster", "In der Küche"], a: 1, e: "هذا ما قاله طارق." },
    { q: "Wie oft lüftet Familie Mansour?", qa: "كم مرة تهوّي العائلة؟", o: ["Einmal pro Woche", "Drei- bis viermal am Tag", "Nie"], a: 1, e: "هذا ما قاله." },
    { q: "Warum soll Tarek den Schimmel nicht überstreichen?", qa: "لماذا لا يطلي طارق العفن؟", o: ["Weil die Farbe teuer ist", "Weil der Gutachter sonst nichts sieht", "Weil das verboten ist"], a: 1, e: "«sonst sieht der Gutachter nichts»." },
    { q: "Was schickt Tarek der Hausverwaltung?", qa: "ماذا يرسل طارق لإدارة العقار؟", o: ["Nur eine SMS", "Fotos und eine schriftliche Mängelanzeige", "Die Miete"], a: 1, e: "هذا ما وعد به." },
    { q: "Ergänzen Sie: „Ich möchte einen … melden.“", qa: "أكمل", t: 1, a: ["mangel"], s: "Mangel", e: "«einen Mangel melden» = يبلغ عن عيب." }
  ]
},
{
  id: "top63", col: "top", level: 3, topic: "wohnung",
  title: "Mieterhöhung: Beratung beim Mieterverein", title_ar: "زيادة الإيجار: استشارة في جمعية المستأجرين",
  setting_ar: "السيدة سميرة تسكن منذ أربع سنوات في شقتها في فيزل ولم يُرفع الإيجار من قبل. يوم 15 أكتوبر وصلتها رسالة: الإيجار الأساسي يرتفع من 480 إلى 560 يورو. تذهب إلى جمعية المستأجرين التي هي عضوة فيها.",
  speakers: { A: { name: "Herr Kaiser", role: "مستشار في جمعية المستأجرين", g: "m" }, B: { name: "Frau Samira", role: "مستأجرة", g: "f" } },
  lines: [
    ["A", "Frau Samira, ich habe mir das Schreiben Ihres Vermieters angesehen. | Er möchte Ihre Zustimmung zu einer Mieterhöhung auf die ortsübliche Vergleichsmiete.", "سيدة سميرة، اطّلعت على رسالة مؤجّركِ. | هو يطلب موافقتكِ على رفع الإيجار إلى مستوى الإيجار المعتاد في المنطقة."],
    ["B", "Darf er die Miete einfach so um 80 Euro erhöhen? | Das ist sehr viel für uns.", "هل يحقّ له أن يرفع الإيجار هكذا ببساطة بمقدار 80 يورو؟ | هذا كثير جداً علينا."],
    ["A", "Wir prüfen das Schritt für Schritt. | Erstens: Die Miete darf frühestens fünfzehn Monate nach dem Einzug oder der letzten Erhöhung steigen. | Das ist bei Ihnen erfüllt.", "سنفحص ذلك خطوة بخطوة. | أولاً: لا يجوز أن يرتفع الإيجار إلا بعد خمسة عشر شهراً على الأقل من الانتقال أو من آخر زيادة. | وهذا الشرط متحقّق عندكِ."],
    ["B", "Und zweitens?", "وثانياً؟"],
    ["A", "Zweitens gibt es die Kappungsgrenze. | In Wesel darf die Miete innerhalb von drei Jahren um höchstens zwanzig Prozent steigen. | Bei 480 Euro wären das maximal 576 Euro. | 560 Euro liegen also noch unter dieser Grenze.", "ثانياً يوجد الحدّ الأقصى للزيادة. | في فيزل لا يجوز أن يرتفع الإيجار خلال ثلاث سنوات بأكثر من عشرين بالمئة. | عند 480 يورو يكون الحدّ الأقصى 576 يورو. | إذن 560 يورو ما زالت تحت هذا الحدّ."],
    ["B", "Oh. | Dann muss ich also zustimmen?", "أوه. | إذن يجب أن أوافق؟"],
    ["A", "Nicht unbedingt. | Drittens muss die neue Miete wirklich ortsüblich sein. | Ihr Vermieter nennt als Begründung drei Vergleichswohnungen. | Aber schauen Sie: Zwei davon sind deutlich neuer und haben einen Balkon.", "ليس بالضرورة. | ثالثاً يجب أن يكون الإيجار الجديد فعلاً معتاداً في المنطقة. | مؤجّركِ يذكر كتبرير ثلاث شقق للمقارنة. | لكن انظري: اثنتان منها أحدث بكثير وفيهما شرفة."],
    ["B", "Unsere Wohnung hat keinen Balkon, und die Fenster sind alt.", "شقتنا ليس فيها شرفة، والنوافذ قديمة."],
    ["A", "Genau. | Dann sind diese Wohnungen nicht wirklich vergleichbar. | Ich würde vorschlagen, dass wir nur einer kleineren Erhöhung zustimmen, zum Beispiel auf 515 Euro.", "بالضبط. | إذن هذه الشقق ليست قابلة للمقارنة فعلاً. | أقترح أن نوافق فقط على زيادة أصغر، مثلاً إلى 515 يورو."],
    ["B", "Geht das, nur einen Teil zuzustimmen?", "هل هذا ممكن، أن أوافق على جزء فقط؟"],
    ["A", "Ja, eine Teilzustimmung ist möglich. | Ich schreibe das für Sie an den Vermieter. | Sie haben dafür Zeit bis zum Ende des zweiten Monats nach Erhalt des Schreibens, also bis zum 31. Dezember.", "نعم، الموافقة الجزئية ممكنة. | سأكتب ذلك للمؤجّر نيابةً عنكِ. | لديكِ لذلك وقت حتى نهاية الشهر الثاني بعد استلام الرسالة، أي حتى 31 ديسمبر."],
    ["B", "Und ab wann müsste ich die neue Miete zahlen?", "ومن متى يجب أن أدفع الإيجار الجديد؟"],
    ["A", "Erst ab dem dritten Monat, also ab dem 1. Januar. | Ganz wichtig: Zahlen Sie bis dahin nicht einfach die höhere Miete. | Das könnte sonst als Zustimmung gelten.", "ابتداءً من الشهر الثالث فقط، أي من 1 يناير. | مهمّ جداً: لا تدفعي حتى ذلك الحين الإيجار الأعلى ببساطة. | وإلا قد يُعتبر ذلك موافقة."],
    ["B", "Was passiert, wenn der Vermieter mit 515 Euro nicht einverstanden ist?", "ماذا يحدث إذا لم يوافق المؤجّر على 515 يورو؟"],
    ["A", "Dann kann er Sie innerhalb von drei Monaten auf Zustimmung verklagen. | Dann entscheidet das Gericht. | Aber oft einigt man sich vorher.", "عندها يستطيع أن يرفع عليكِ دعوى للموافقة خلال ثلاثة أشهر. | وعندها تقرّر المحكمة. | لكن غالباً يتّفق الطرفان قبل ذلك."],
    ["B", "Gut, dass ich Mitglied im Mieterverein bin. | Und falls die Miete trotzdem steigt, kann ich dann mehr Wohngeld bekommen?", "جيد أنني عضوة في جمعية المستأجرين. | وإذا ارتفع الإيجار رغم ذلك، هل أستطيع عندها الحصول على دعم سكن أكبر؟"],
    ["A", "Das ist möglich. | Stellen Sie dann beim Wohngeldamt einen neuen Antrag, das kann sich lohnen.", "هذا ممكن. | قدّمي عندها طلباً جديداً لدى مكتب دعم السكن، فقد يكون ذلك مفيداً."],
    ["B", "Vielen Dank, Herr Kaiser, jetzt verstehe ich viel mehr.", "شكراً جزيلاً يا سيد كايزر، الآن أفهم أكثر بكثير."]
  ],
  phrases: [
    ["Schritt für Schritt", "خطوة بخطوة"],
    ["Das ist bei Ihnen erfüllt", "هذا الشرط متحقّق عندك"],
    ["Dann muss ich also zustimmen?", "إذن يجب أن أوافق؟"],
    ["Nicht unbedingt", "ليس بالضرورة"],
    ["Die Wohnungen sind nicht vergleichbar", "الشقق ليست قابلة للمقارنة"],
    ["einer kleineren Erhöhung zustimmen", "يوافق على زيادة أصغر"],
    ["Das könnte als Zustimmung gelten", "قد يُعتبر ذلك موافقة"],
    ["auf Zustimmung verklagen", "يرفع دعوى للموافقة"],
    ["Das kann sich lohnen", "قد يكون ذلك مفيداً"]
  ],
  vocab: [
    ["die Mieterhöhung, -en", "زيادة الإيجار"],
    ["der Mieterverein, -e", "جمعية المستأجرين"],
    ["die Zustimmung", "الموافقة"],
    ["die ortsübliche Vergleichsmiete", "الإيجار المعتاد في المنطقة"],
    ["die Kappungsgrenze", "الحدّ الأقصى للزيادة"],
    ["die Vergleichswohnung, -en", "شقة للمقارنة"],
    ["die Teilzustimmung", "الموافقة الجزئية"],
    ["der Mietspiegel, -", "جدول الإيجارات المحلي"],
    ["das Wohngeld", "دعم السكن (بدل الإيجار)"]
  ],
  tip: "قواعد رفع الإيجار إلى المستوى المعتاد: لا تُطلب الزيادة إلا بعد سنة من آخر زيادة، ولا تسري إلا بعد 15 شهراً. الحدّ الأقصى 20% خلال ثلاث سنوات (في بعض مدن NRW مثل كولونيا ودوسلدورف 15%، أمّا في فيزل فـ20% حسب وضع 2026). لديك مهلة للتفكير حتى نهاية الشهر الثاني بعد استلام الرسالة، والإيجار الجديد يسري من بداية الشهر الثالث. لا تدفع المبلغ الأعلى قبل أن تقرّر. جمعيات المستأجرين تقدّم استشارة لأعضائها مقابل اشتراك. هذا الحوار للتدرّب على اللغة وليس استشارة قانونية.",
  quiz: [
    { q: "Um wie viel Euro soll die Miete steigen?", qa: "بكم يورو يجب أن يرتفع الإيجار؟", o: ["Um 40 Euro", "Um 80 Euro", "Um 96 Euro"], a: 1, e: "من 480 إلى 560 = 80 يورو." },
    { q: "Wie hoch ist die Kappungsgrenze in Wesel?", qa: "كم الحدّ الأقصى للزيادة في فيزل؟", o: ["10 Prozent", "15 Prozent", "20 Prozent in drei Jahren"], a: 2, e: "«um höchstens zwanzig Prozent»." },
    { q: "Warum sind die Vergleichswohnungen nicht vergleichbar?", qa: "لماذا شقق المقارنة غير قابلة للمقارنة؟", o: ["Sie sind in einer anderen Stadt", "Sie sind neuer und haben einen Balkon", "Sie sind kleiner"], a: 1, e: "هذا ما قاله المستشار." },
    { q: "Was soll Frau Samira bis zur Entscheidung nicht tun?", qa: "ماذا يجب ألّا تفعل سميرة حتى القرار؟", o: ["Mit dem Vermieter sprechen", "Einfach die höhere Miete zahlen", "Wohngeld beantragen"], a: 1, e: "«Das könnte sonst als Zustimmung gelten»." },
    { q: "Bis wann muss Frau Samira antworten?", qa: "حتى متى يجب أن تجيب سميرة؟", t: 1, a: ["31. dezember", "einunddreißigsten dezember", "ende dezember", "dezember"], s: "Bis zum 31. Dezember.", e: "نهاية الشهر الثاني بعد استلام الرسالة." }
  ]
},
{
  id: "top64", col: "top", level: 2, topic: "wohnung",
  title: "Die Wohnung kündigen", title_ar: "إنهاء عقد إيجار الشقة",
  setting_ar: "السيد بلال وجد عملاً في دويسبورغ ويريد مع زوجته الانتقال إلى هناك. يتصل بإدارة العقار ليسأل كيف يُنهي عقد الإيجار بشكل صحيح.",
  speakers: { A: { name: "Frau Schmitz", role: "موظفة في إدارة العقار", g: "f" }, B: { name: "Herr Bilal", role: "مستأجر", g: "m" } },
  lines: [
    ["A", "Hausverwaltung Niederrhein, Schmitz am Apparat.", "إدارة عقارات نيدرراين، معكِ شميتس."],
    ["B", "Guten Tag, Bilal Khoury aus der Kurfürstenstraße 3. | Ich habe eine neue Stelle in Duisburg und möchte meine Wohnung kündigen. | Wie mache ich das richtig?", "نهارك سعيد، بلال خوري من شارع كورفورستن رقم 3. | عندي وظيفة جديدة في دويسبورغ وأريد إنهاء عقد إيجار شقتي. | كيف أفعل ذلك بشكل صحيح؟"],
    ["A", "Herzlichen Glückwunsch zur neuen Stelle! | Die Kündigung muss schriftlich sein, also ein Brief mit Ihrer Unterschrift. | Eine E-Mail oder WhatsApp reicht leider nicht.", "مبروك الوظيفة الجديدة! | يجب أن يكون الإنهاء مكتوباً، أي رسالة بتوقيعك. | البريد الإلكتروني أو الواتساب لا يكفي للأسف."],
    ["B", "Verstehe. | Meine Frau steht auch im Mietvertrag. | Muss sie auch unterschreiben?", "فهمت. | زوجتي أيضاً مذكورة في عقد الإيجار. | هل يجب أن توقّع هي أيضاً؟"],
    ["A", "Ja, unbedingt. | Alle Mieter, die im Vertrag stehen, müssen unterschreiben. | Sonst ist die Kündigung nicht wirksam.", "نعم، بالتأكيد. | كل المستأجرين المذكورين في العقد يجب أن يوقّعوا. | وإلا لا يكون الإنهاء صالحاً."],
    ["B", "Gut zu wissen. | Wie lange ist die Kündigungsfrist?", "من الجيد معرفة ذلك. | كم مهلة الإشعار؟"],
    ["A", "Drei Monate. | Wichtig ist, wann der Brief bei uns ankommt. | Wenn er bis zum dritten Werktag im März bei uns ist, endet der Mietvertrag am 31. Mai.", "ثلاثة أشهر. | المهمّ متى تصل الرسالة إلينا. | إذا وصلت إلينا حتى ثالث يوم عمل في مارس، ينتهي عقد الإيجار في 31 مايو."],
    ["B", "Und wenn er erst am zehnten März ankommt?", "وإذا وصلت في العاشر من مارس فقط؟"],
    ["A", "Dann endet der Vertrag erst am 30. Juni. | Schicken Sie den Brief am besten per Einwurf-Einschreiben, dann haben Sie einen Nachweis.", "عندها ينتهي العقد في 30 يونيو فقط. | الأفضل أن ترسل الرسالة بالبريد المسجّل مع إثبات الإيداع، فيكون لديك دليل."],
    ["B", "Kann ich früher raus, wenn ich einen Nachmieter finde? | Ein Kollege sucht gerade eine Wohnung.", "هل أستطيع الخروج أبكر إذا وجدت مستأجراً بديلاً؟ | زميل يبحث حالياً عن شقة."],
    ["A", "Wir sind dazu nicht verpflichtet. | Aber schicken Sie uns gern seine Unterlagen, dann prüfen wir das.", "لسنا ملزمين بذلك. | لكن أرسل لنا أوراقه بكل سرور، وسنفحص الأمر."],
    ["B", "Das mache ich. | Muss ich die Wohnung renovieren, bevor ich ausziehe?", "سأفعل ذلك. | هل يجب أن أجدّد الشقة قبل أن أخرج؟"],
    ["A", "Das hängt von Ihrem Vertrag und vom Zustand der Wohnung ab. | Wir machen etwa vier Wochen vorher eine Vorbesichtigung. | Dann sagen wir Ihnen genau, was zu tun ist.", "هذا يعتمد على عقدك وعلى حالة الشقة. | سنقوم بمعاينة مسبقة قبل حوالي أربعة أسابيع. | وعندها نقول لك بالضبط ما يجب فعله."],
    ["B", "Prima. | Und am letzten Tag?", "ممتاز. | وفي اليوم الأخير؟"],
    ["A", "Dann machen wir die Wohnungsübergabe mit Protokoll. | Bringen Sie bitte alle Schlüssel mit, auch für Briefkasten und Keller. | Und notieren Sie für Ihre Stromfirma den Zählerstand.", "عندها نقوم بتسليم الشقة مع محضر. | أحضر من فضلك كل المفاتيح، وأيضاً مفاتيح صندوق البريد والقبو. | وسجّل قراءة العدّاد لشركة الكهرباء."],
    ["B", "Alles klar, vielen Dank für die Infos!", "كل شيء واضح، شكراً جزيلاً على المعلومات!"],
    ["A", "Gern, und viel Erfolg in Duisburg!", "عفواً، وبالتوفيق في دويسبورغ!"]
  ],
  phrases: [
    ["… am Apparat", "معك … (على الهاتف)"],
    ["Ich möchte meine Wohnung kündigen", "أريد إنهاء عقد إيجار شقتي"],
    ["Die Kündigung muss schriftlich sein", "يجب أن يكون الإنهاء مكتوباً"],
    ["Sonst ist die Kündigung nicht wirksam", "وإلا لا يكون الإنهاء صالحاً"],
    ["Wichtig ist, wann der Brief ankommt", "المهمّ متى تصل الرسالة"],
    ["Dann haben Sie einen Nachweis", "عندها يكون لديك دليل"],
    ["Wir sind dazu nicht verpflichtet", "لسنا ملزمين بذلك"],
    ["Das hängt von … ab", "هذا يعتمد على …"],
    ["Viel Erfolg!", "بالتوفيق!"]
  ],
  vocab: [
    ["die Kündigung, -en", "الإنهاء / الإلغاء"],
    ["die Kündigungsfrist, -en", "مهلة الإشعار"],
    ["das Einwurf-Einschreiben", "بريد مسجّل مع إثبات الإيداع في الصندوق"],
    ["der Nachweis, -e", "الدليل / الإثبات"],
    ["der Nachmieter, -", "المستأجر البديل / التالي"],
    ["renovieren", "يجدّد"],
    ["die Vorbesichtigung, -en", "المعاينة المسبقة"],
    ["die Wohnungsübergabe", "تسليم الشقة"],
    ["der Briefkasten, -¨", "صندوق البريد"]
  ],
  tip: "إنهاء عقد الإيجار من طرف المستأجر: مكتوب على ورق وبتوقيع كل المستأجرين المذكورين في العقد. المهلة القانونية ثلاثة أشهر، ويجب أن تصل الرسالة حتى ثالث يوم عمل من الشهر ليُحسب هذا الشهر. أرسلها بالبريد المسجّل أو سلّمها باليد مع شاهد. المؤجّر غير ملزَم عادةً بقبول مستأجر بديل، إلا إذا اتُّفق على ذلك.",
  quiz: [
    { q: "Wie muss die Kündigung sein?", qa: "كيف يجب أن يكون الإنهاء؟", o: ["Per E-Mail", "Schriftlich mit Unterschrift", "Am Telefon"], a: 1, e: "«ein Brief mit Ihrer Unterschrift»." },
    { q: "Wer muss unterschreiben?", qa: "من يجب أن يوقّع؟", o: ["Nur Herr Bilal", "Alle Mieter im Vertrag", "Die Hausverwaltung"], a: 1, e: "«Alle Mieter, die im Vertrag stehen»." },
    { q: "Wann endet der Vertrag, wenn der Brief am zehnten März ankommt?", qa: "متى ينتهي العقد إذا وصلت الرسالة في 10 مارس؟", o: ["Am 31. Mai", "Am 30. Juni", "Am 31. März"], a: 1, e: "لأنها وصلت بعد ثالث يوم عمل." },
    { q: "Muss die Hausverwaltung einen Nachmieter akzeptieren?", qa: "هل يجب على الإدارة قبول مستأجر بديل؟", o: ["Ja, immer", "Nein, sie ist nicht verpflichtet", "Nur im Sommer"], a: 1, e: "«Wir sind dazu nicht verpflichtet»." },
    { q: "Wie lange ist die Kündigungsfrist für Mieter?", qa: "كم مهلة الإشعار للمستأجر؟", t: 1, a: ["drei monate", "3 monate", "drei"], s: "Drei Monate.", e: "المهلة القانونية ثلاثة أشهر." }
  ]
},
{
  id: "top65", col: "top", level: 3, topic: "wohnung",
  title: "Wohnungsübergabe und Kaution", title_ar: "تسليم الشقة واسترداد التأمين",
  setting_ar: "اليوم الأخير في الشقة القديمة. السيدة داليا تسلّم الشقة للمؤجّر السيد براندت. يمرّان معاً على الغرف، ويتحدثان عن الأضرار والمفاتيح والتأمين.",
  speakers: { A: { name: "Herr Brandt", role: "المؤجّر", g: "m" }, B: { name: "Frau Dalia", role: "مستأجرة تغادر الشقة", g: "f" } },
  lines: [
    ["A", "Guten Morgen, Frau Dalia. | Dann gehen wir mal zusammen durch die Wohnung. | Ich schreibe alles ins Übergabeprotokoll.", "صباح الخير يا سيدة داليا. | إذن لنمرّ معاً على الشقة. | سأكتب كل شيء في محضر التسليم."],
    ["B", "Guten Morgen. | Ich habe alles geputzt und die Dübellöcher zugespachtelt.", "صباح الخير. | نظّفت كل شيء وسددت ثقوب البراغي بالمعجون."],
    ["A", "Das sieht gut aus. | Aber hier im Wohnzimmer hat das Parkett einige Kratzer.", "هذا يبدو جيداً. | لكن هنا في غرفة الجلوس فيها خدوش على الباركيه."],
    ["B", "Wir haben hier sechs Jahre gewohnt. | Das sind normale Gebrauchsspuren vom Wohnen, keine Beschädigung.", "سكنّا هنا ستّ سنوات. | هذه آثار استعمال عادية من السكن، وليست ضرراً."],
    ["A", "Hm, da haben Sie wohl recht, das ist normale Abnutzung. | Aber was ist mit dem Fleck im Teppich im Kinderzimmer?", "همم، معكِ حقّ على ما يبدو، هذا اهتراء عادي. | لكن ماذا عن البقعة في السجّادة في غرفة الأطفال؟"],
    ["B", "Der Teppich war beim Einzug schon da. | Schauen Sie, im alten Übergabeprotokoll steht: „Teppich Kinderzimmer, Fleck neben der Tür“. | Ich habe auch ein Foto von damals.", "السجّادة كانت موجودة عند الانتقال. | انظر، في محضر التسليم القديم مكتوب: «سجّادة غرفة الأطفال، بقعة بجانب الباب». | وعندي أيضاً صورة من ذلك الوقت."],
    ["A", "Stimmt, das sehe ich. | Dann ist das kein Problem. | Jetzt die Zählerstände: Strom, Wasser und die Heizungszähler.", "صحيح، أرى ذلك. | إذن ليست مشكلة. | الآن قراءات العدّادات: الكهرباء، والماء، وعدّادات التدفئة."],
    ["B", "Ich habe heute Morgen schon Fotos von allen Zählern gemacht. | Der Stromzähler steht bei 48.215 Kilowattstunden.", "صوّرت صباح اليوم كل العدّادات. | عدّاد الكهرباء يشير إلى 48.215 كيلوواط ساعي."],
    ["A", "Stimmt, ich trage es ein. | Und die Schlüssel?", "صحيح، سأسجّله. | والمفاتيح؟"],
    ["B", "Hier: drei Wohnungsschlüssel, ein Briefkastenschlüssel und ein Kellerschlüssel. | Genau so viele, wie ich bekommen habe.", "تفضّل: ثلاثة مفاتيح للشقة، ومفتاح صندوق البريد، ومفتاح القبو. | العدد نفسه الذي استلمته."],
    ["A", "Sehr gut. | Dann können wir beide das Protokoll unterschreiben. | Sie bekommen eine Kopie.", "ممتاز. | إذن نستطيع كلانا أن نوقّع المحضر. | ستحصلين على نسخة."],
    ["B", "Danke. | Und wann bekomme ich meine Kaution zurück? | Es sind 1.500 Euro plus Zinsen.", "شكراً. | ومتى أسترجع التأمين؟ | المبلغ 1.500 يورو بالإضافة إلى الفوائد."],
    ["A", "Die Nebenkostenabrechnung für dieses Jahr kommt erst im nächsten Sommer. | Deshalb behalte ich 300 Euro, bis die Abrechnung fertig ist. | Den Rest überweise ich Ihnen innerhalb von vier Wochen.", "كشف حساب التكاليف الجارية لهذه السنة يأتي في الصيف القادم فقط. | لذلك سأحتفظ بـ300 يورو حتى ينتهي الكشف. | والباقي سأحوّله لكِ خلال أربعة أسابيع."],
    ["B", "Sind 300 Euro nicht ein bisschen viel? | Die letzten Jahre musste ich nie mehr als 100 Euro nachzahlen.", "أليست 300 يورو كثيرة قليلاً؟ | في السنوات الأخيرة لم أدفع أبداً أكثر من 100 يورو كمبلغ إضافي."],
    ["A", "Na gut, sagen wir 150 Euro.", "حسناً، لنقل 150 يورو."],
    ["B", "Einverstanden. | Können wir das bitte mit ins Protokoll schreiben, mit dem Datum für die Überweisung?", "موافقة. | هل نستطيع من فضلك أن نكتب ذلك في المحضر، مع موعد التحويل؟"],
    ["A", "Natürlich, das schreibe ich dazu. | Ich brauche noch Ihre neue Adresse und Ihre Bankverbindung.", "طبعاً، سأضيف ذلك. | أحتاج أيضاً إلى عنوانكِ الجديد وبياناتكِ البنكية."],
    ["B", "Hier, ich habe Ihnen alles aufgeschrieben. | Vielen Dank für die faire Übergabe.", "تفضّل، كتبت لك كل شيء. | شكراً جزيلاً على التسليم العادل."],
    ["A", "Ich danke Ihnen. | Sie waren immer eine sehr angenehme Mieterin.", "أنا من يشكركِ. | كنتِ دائماً مستأجرة لطيفة جداً."]
  ],
  phrases: [
    ["Dann gehen wir mal zusammen durch die Wohnung", "إذن لنمرّ معاً على الشقة"],
    ["normale Gebrauchsspuren", "آثار استعمال عادية"],
    ["Da haben Sie wohl recht", "معك حقّ على ما يبدو"],
    ["Das war beim Einzug schon da", "كان موجوداً عند الانتقال"],
    ["Ich trage es ein", "سأسجّله"],
    ["Genau so viele, wie ich bekommen habe", "العدد نفسه الذي استلمته"],
    ["Ist das nicht ein bisschen viel?", "أليس هذا كثيراً قليلاً؟"],
    ["Sagen wir …", "لنقل …"],
    ["mit ins Protokoll schreiben", "يكتب في المحضر أيضاً"]
  ],
  vocab: [
    ["die Wohnungsübergabe", "تسليم الشقة"],
    ["das Dübelloch, -¨er", "ثقب البرغي في الجدار"],
    ["zuspachteln", "يسدّ بالمعجون"],
    ["das Parkett", "الباركيه (الأرضية الخشبية)"],
    ["der Kratzer, -", "الخدش"],
    ["die Abnutzung", "الاهتراء / آثار الاستعمال"],
    ["der Fleck, -en", "البقعة"],
    ["die Kaution, -en", "التأمين / الضمان المالي"],
    ["die Zinsen (Pl.)", "الفوائد"],
    ["die Bankverbindung, -en", "البيانات البنكية"]
  ],
  tip: "عند تسليم الشقة: صوّر كل الغرف والعدّادات، وأحضر محضر الاستلام القديم. آثار الاستعمال العادية (خدوش خفيفة، ثقوب براغي بعدد معقول) لا يدفعها المستأجر عادةً. يجوز للمؤجّر أن يحتفظ بجزء مناسب من التأمين حتى كشف التكاليف الجارية، والباقي يُعاد خلال مدّة معقولة (غالباً 3 إلى 6 أشهر). التأمين يجب أن يُودَع في حساب منفصل، والفوائد من حقّ المستأجر. اطلب كتابة كل الاتفاقات في المحضر.",
  quiz: [
    { q: "Warum muss Frau Dalia für die Kratzer im Parkett nicht zahlen?", qa: "لماذا لا تدفع داليا ثمن خدوش الباركيه؟", o: ["Weil sie kein Geld hat", "Weil das normale Abnutzung ist", "Weil der Vermieter sie mag"], a: 1, e: "«das ist normale Abnutzung»." },
    { q: "Wie beweist Dalia, dass der Fleck schon da war?", qa: "كيف تثبت داليا أن البقعة كانت موجودة؟", o: ["Mit einem Zeugen", "Mit dem alten Übergabeprotokoll und einem Foto", "Gar nicht"], a: 1, e: "هذا ما أظهرته." },
    { q: "Wie viel Geld behält der Vermieter am Ende?", qa: "كم يحتفظ المؤجّر في النهاية؟", o: ["300 Euro", "150 Euro", "1.500 Euro"], a: 1, e: "«sagen wir 150 Euro» — «Einverstanden»." },
    { q: "Warum behält er einen Teil der Kaution?", qa: "لماذا يحتفظ بجزء من التأمين؟", o: ["Für eine Renovierung", "Bis die Nebenkostenabrechnung fertig ist", "Für die Schlüssel"], a: 1, e: "هذا ما قاله." },
    { q: "Ergänzen Sie: „Das sind normale … vom Wohnen.“", qa: "أكمل", t: 1, a: ["gebrauchsspuren"], s: "Gebrauchsspuren", e: "«Gebrauchsspuren» = آثار الاستعمال." }
  ]
},
{
  id: "top66", col: "top", level: 1, topic: "vertraege",
  title: "Strom anmelden nach dem Umzug", title_ar: "تسجيل الكهرباء بعد الانتقال",
  setting_ar: "السيدة أمل انتقلت مع عائلتها إلى شقة جديدة في فيزل في 1 مارس. تتصل بخدمة العملاء في شركة المرافق البلدية (Stadtwerke) لتسجيل الكهرباء باسمها.",
  speakers: { A: { name: "Herr Wolff", role: "موظف خدمة العملاء في Stadtwerke", g: "m" }, B: { name: "Frau Amal", role: "زبونة جديدة", g: "f" } },
  lines: [
    ["A", "Stadtwerke, Kundenservice, Wolff. | Was kann ich für Sie tun?", "شركة المرافق البلدية، خدمة العملاء، فولف. | ماذا أستطيع أن أفعل لكِ؟"],
    ["B", "Guten Tag, mein Name ist Amal Darwish. | Wir sind umgezogen und ich möchte den Strom für die neue Wohnung anmelden.", "نهارك سعيد، اسمي أمل درويش. | انتقلنا وأريد تسجيل الكهرباء للشقة الجديدة."],
    ["A", "Gern. | Wie ist die neue Adresse?", "بكل سرور. | ما العنوان الجديد؟"],
    ["B", "Goethestraße 15 in Wesel, erster Stock rechts.", "شارع غوته رقم 15 في فيزل، الطابق الأول يمين."],
    ["A", "Und seit wann wohnen Sie dort?", "ومنذ متى تسكنين هناك؟"],
    ["B", "Seit dem 1. März.", "منذ 1 مارس."],
    ["A", "Haben Sie die Zählernummer? | Sie steht vorne auf dem Stromzähler.", "هل عندكِ رقم العدّاد؟ | إنه مكتوب في الأمام على عدّاد الكهرباء."],
    ["B", "Ja, Moment, ich sehe sie. | Ich lese sie Ihnen vor.", "نعم، لحظة، أراه. | سأقرؤه لك."],
    ["A", "Danke. | Und den Zählerstand vom Einzugstag?", "شكراً. | وقراءة العدّاد من يوم الانتقال؟"],
    ["B", "Ich habe am 1. März ein Foto gemacht. | Der Zähler stand bei 23.518 Kilowattstunden.", "صوّرته يوم 1 مارس. | العدّاد كان يشير إلى 23.518 كيلوواط ساعي."],
    ["A", "Sehr gut, das ist wichtig. | Wie viele Personen wohnen im Haushalt?", "ممتاز، هذا مهمّ. | كم شخصاً يعيش في البيت؟"],
    ["B", "Vier, mein Mann, ich und zwei Kinder.", "أربعة، زوجي وأنا وطفلان."],
    ["A", "Dann schlage ich einen monatlichen Abschlag von 95 Euro vor. | Nach einem Jahr bekommen Sie eine Abrechnung.", "إذن أقترح دفعة شهرية قدرها 95 يورو. | بعد سنة تحصلين على كشف حساب."],
    ["B", "Gibt es auch einen günstigeren Tarif?", "هل يوجد أيضاً تعرفة أرخص؟"],
    ["A", "Ja, unseren Online-Tarif mit zwölf Monaten Laufzeit. | Dann kostet die Kilowattstunde etwas weniger.", "نعم، تعرفتنا عبر الإنترنت بمدّة اثني عشر شهراً. | عندها يكلّف الكيلوواط ساعي أقلّ قليلاً."],
    ["B", "Den nehme ich. | Kann das Geld automatisch von meinem Konto abgebucht werden?", "سآخذها. | هل يمكن أن يُسحب المال تلقائياً من حسابي؟"],
    ["A", "Ja, per Lastschrift. | Nennen Sie mir bitte Ihre IBAN.", "نعم، بالخصم المباشر. | أعطيني من فضلك رقم IBAN الخاص بكِ."],
    ["B", "Moment, ich lese sie Ihnen vor. | Bekomme ich danach eine Bestätigung?", "لحظة، سأقرؤه لك. | هل أحصل بعد ذلك على تأكيد؟"],
    ["A", "Ja, in den nächsten Tagen per Post und per E-Mail. | Dort steht auch Ihre Kundennummer.", "نعم، في الأيام القادمة بالبريد وبالبريد الإلكتروني. | وفيه أيضاً رقم الزبون الخاص بكِ."],
    ["B", "Super, vielen Dank für Ihre Hilfe!", "رائع، شكراً جزيلاً على مساعدتك!"]
  ],
  phrases: [
    ["Ich möchte den Strom anmelden", "أريد تسجيل الكهرباء"],
    ["Seit wann wohnen Sie dort?", "منذ متى تسكن هناك؟"],
    ["Der Zähler stand bei …", "العدّاد كان يشير إلى …"],
    ["Ich schlage einen Abschlag von … vor", "أقترح دفعة شهرية قدرها …"],
    ["Gibt es einen günstigeren Tarif?", "هل توجد تعرفة أرخص؟"],
    ["Den nehme ich", "سآخذه"],
    ["vom Konto abbuchen", "يسحب من الحساب"],
    ["Bekomme ich eine Bestätigung?", "هل أحصل على تأكيد؟"]
  ],
  vocab: [
    ["die Stadtwerke (Pl.)", "شركة المرافق البلدية (كهرباء، غاز، ماء)"],
    ["der Stromzähler, -", "عدّاد الكهرباء"],
    ["die Zählernummer, -n", "رقم العدّاد"],
    ["der Zählerstand, -¨e", "قراءة العدّاد"],
    ["die Kilowattstunde, -n", "الكيلوواط ساعي"],
    ["der Abschlag, -¨e", "الدفعة الشهرية المسبقة"],
    ["der Tarif, -e", "التعرفة"],
    ["die Laufzeit, -en", "مدّة العقد"],
    ["die Lastschrift, -en", "الخصم المباشر"]
  ],
  tip: "صوّر عدّاد الكهرباء والغاز والماء يوم الانتقال — هذه الصورة تحميك من دفع استهلاك الساكن السابق. إذا لم تختر شركة، تحصل تلقائياً على الكهرباء من المزوّد الأساسي في منطقتك (Grundversorgung)، لكنها غالباً أغلى. قارن الأسعار، وانتبه لمدّة العقد. الدفعة الشهرية (Abschlag) تقدير فقط، والحساب النهائي يأتي مرة في السنة.",
  quiz: [
    { q: "Seit wann wohnt Familie Darwish in der neuen Wohnung?", qa: "منذ متى تسكن العائلة في الشقة الجديدة؟", o: ["Seit dem 1. Januar", "Seit dem 1. März", "Seit gestern"], a: 1, e: "«Seit dem 1. März»." },
    { q: "Wo steht die Zählernummer?", qa: "أين يوجد رقم العدّاد؟", o: ["Im Mietvertrag", "Vorne auf dem Stromzähler", "Auf der Rechnung des Vormieters"], a: 1, e: "هذا ما قاله الموظف." },
    { q: "Wie hoch ist der monatliche Abschlag?", qa: "كم الدفعة الشهرية؟", o: ["65 Euro", "95 Euro", "120 Euro"], a: 1, e: "«einen monatlichen Abschlag von 95 Euro»." },
    { q: "Wie bezahlt Frau Amal?", qa: "كيف تدفع أمل؟", o: ["Bar", "Per Lastschrift", "Mit Kreditkarte"], a: 1, e: "«Ja, per Lastschrift»." },
    { q: "Ergänzen Sie: „Gibt es auch einen günstigeren …?“", qa: "أكمل", t: 1, a: ["tarif"], s: "Tarif", e: "«der Tarif» = التعرفة." }
  ]
},
{
  id: "top67", col: "top", level: 2, topic: "vertraege",
  title: "Ein Schaden für die Haftpflichtversicherung", title_ar: "ضرر لتأمين المسؤولية الشخصية",
  setting_ar: "أثناء زيارة عند صديقه ماركو، أوقع السيد يوسف دون قصد حاسوب صديقه المحمول عن الطاولة، فانكسرت الشاشة. يوسف عنده تأمين مسؤولية شخصية، فيتصل بشركة التأمين.",
  speakers: { A: { name: "Frau Roth", role: "موظفة في قسم الأضرار في شركة التأمين", g: "f" }, B: { name: "Herr Yousef", role: "مؤمَّن عليه", g: "m" } },
  lines: [
    ["A", "Schadenservice, Roth, guten Tag.", "خدمة الأضرار، روت، نهارك سعيد."],
    ["B", "Guten Tag. | Ich möchte einen Schaden für meine Privathaftpflicht melden. | Meine Versicherungsnummer ist 4471-0932.", "نهارك سعيد. | أريد أن أبلغ عن ضرر لتأمين المسؤولية الشخصية. | رقم تأميني هو 4471-0932."],
    ["A", "Danke, Herr Yousef, ich habe Ihren Vertrag gefunden. | Was ist passiert?", "شكراً يا سيد يوسف، وجدت عقدك. | ماذا حدث؟"],
    ["B", "Ich war am Samstagabend bei einem Freund zu Besuch. | Beim Aufstehen bin ich am Kabel hängen geblieben, und sein Laptop ist vom Tisch gefallen. | Jetzt ist der Bildschirm kaputt.", "كنت مساء السبت في زيارة عند صديق. | عند وقوفي علقت قدمي بالسلك، فوقع حاسوبه المحمول عن الطاولة. | والآن الشاشة مكسورة."],
    ["A", "Das ist ärgerlich. | Hatten Sie den Laptop ausgeliehen, oder haben Sie ihn nur aus Versehen heruntergerissen?", "هذا مزعج. | هل كنت قد استعرت الحاسوب، أم أوقعته فقط دون قصد؟"],
    ["B", "Nein, ausgeliehen hatte ich ihn nicht. | Er stand auf dem Tisch, und mein Freund hat damit gearbeitet.", "لا، لم أكن قد استعرته. | كان على الطاولة، وصديقي كان يعمل عليه."],
    ["A", "Gut, das ist wichtig für uns. | Wie alt ist der Laptop, und was hat er gekostet?", "جيد، هذا مهمّ بالنسبة لنا. | كم عمر الحاسوب، وكم كان ثمنه؟"],
    ["B", "Er ist drei Jahre alt und hat damals 900 Euro gekostet. | Mein Freund hat noch die Rechnung.", "عمره ثلاث سنوات وكان ثمنه آنذاك 900 يورو. | صديقي ما زال يحتفظ بالفاتورة."],
    ["A", "Bitte beachten Sie: | Die Haftpflicht zahlt nicht den Neupreis, sondern den Zeitwert, also was der Laptop heute noch wert ist. | Oder die Reparatur, wenn sie günstiger ist.", "انتبه من فضلك: | تأمين المسؤولية لا يدفع سعر الجهاز الجديد، بل قيمته الحالية، أي ما يساوي الحاسوب اليوم. | أو تكلفة الإصلاح، إذا كانت أرخص."],
    ["B", "Verstehe. | Was brauchen Sie von mir?", "فهمت. | ماذا تحتاجين منّي؟"],
    ["A", "Füllen Sie bitte die Schadenmeldung online aus. | Schicken Sie uns Fotos vom Schaden, die Rechnung und einen Kostenvoranschlag für die Reparatur. | Ihr Freund kann den Kostenvoranschlag in einem Computergeschäft machen lassen.", "املأ من فضلك نموذج الإبلاغ عن الضرر عبر الإنترنت. | أرسل لنا صور الضرر، والفاتورة، وتقديراً لتكلفة الإصلاح. | صديقك يستطيع أن يطلب تقدير التكلفة من محل كمبيوتر."],
    ["B", "Das mache ich. | Soll ich meinem Freund schon Geld geben?", "سأفعل ذلك. | هل أعطي صديقي مالاً منذ الآن؟"],
    ["A", "Bitte versprechen Sie ihm noch keine bestimmte Summe. | Wir prüfen den Fall und zahlen dann direkt an ihn.", "من فضلك لا تعده بعد بمبلغ محدّد. | سنفحص الحالة ثم ندفع له مباشرة."],
    ["B", "Und muss ich eine Selbstbeteiligung zahlen?", "وهل يجب أن أدفع مساهمة ذاتية؟"],
    ["A", "In Ihrem Tarif gibt es keine Selbstbeteiligung. | Ich gebe Ihnen noch die Schadennummer: 2026-HV-58813.", "في تعرفتك لا توجد مساهمة ذاتية. | سأعطيك أيضاً رقم الضرر: 2026-HV-58813."],
    ["B", "Danke, ich habe sie notiert. | Wie lange dauert die Bearbeitung ungefähr?", "شكراً، سجّلته. | كم تستغرق المعالجة تقريباً؟"],
    ["A", "Wenn alle Unterlagen da sind, meistens zwei bis drei Wochen.", "عندما تصل كل الأوراق، غالباً من أسبوعين إلى ثلاثة."],
    ["B", "Prima. | Vielen Dank, Frau Roth.", "ممتاز. | شكراً جزيلاً يا سيدة روت."]
  ],
  phrases: [
    ["einen Schaden melden", "يبلغ عن ضرر"],
    ["am Kabel hängen bleiben", "تعلق قدمه بالسلك"],
    ["aus Versehen", "دون قصد"],
    ["Das ist wichtig für uns", "هذا مهمّ بالنسبة لنا"],
    ["Bitte beachten Sie", "انتبه من فضلك"],
    ["nicht den Neupreis, sondern den Zeitwert", "ليس سعر الجديد، بل القيمة الحالية"],
    ["einen Kostenvoranschlag machen lassen", "يطلب تقديراً للتكلفة"],
    ["Bitte versprechen Sie noch keine Summe", "من فضلك لا تعد بعد بمبلغ"],
    ["Wie lange dauert die Bearbeitung?", "كم تستغرق المعالجة؟"]
  ],
  vocab: [
    ["die Privathaftpflichtversicherung", "تأمين المسؤولية الشخصية"],
    ["der Schaden, -¨", "الضرر"],
    ["die Versicherungsnummer, -n", "رقم التأمين"],
    ["ausleihen", "يستعير"],
    ["der Zeitwert", "القيمة الحالية (بعد الاستهلاك)"],
    ["der Neupreis", "سعر الشراء جديداً"],
    ["die Schadenmeldung, -en", "الإبلاغ عن الضرر"],
    ["der Kostenvoranschlag, -¨e", "تقدير التكلفة"],
    ["die Selbstbeteiligung", "المساهمة الذاتية (جزء تدفعه بنفسك)"],
    ["die Schadennummer, -n", "رقم ملف الضرر"]
  ],
  tip: "تأمين المسؤولية الشخصية (Privathaftpflicht) من أهمّ التأمينات في ألمانيا وسعره غالباً منخفض. يدفع عندما تُلحق ضرراً بالآخرين دون قصد، لكنه يدفع عادةً القيمة الحالية لا سعر الجديد. انتبه: أضرار الأشياء المستعارة أو المستأجرة مستثناة في بعض العقود، والأضرار بين أفراد العائلة الذين يسكنون معك غير مشمولة. أبلغ عن الضرر بسرعة، واحتفظ بالصور والفواتير.",
  quiz: [
    { q: "Was ist kaputtgegangen?", qa: "ما الذي انكسر؟", o: ["Ein Handy", "Der Bildschirm eines Laptops", "Ein Fernseher"], a: 1, e: "«Jetzt ist der Bildschirm kaputt»." },
    { q: "Was zahlt die Haftpflichtversicherung?", qa: "ماذا يدفع تأمين المسؤولية؟", o: ["Immer den Neupreis", "Den Zeitwert oder die günstigere Reparatur", "Gar nichts"], a: 1, e: "هذا ما شرحته الموظفة." },
    { q: "Welche Unterlagen soll Yousef schicken?", qa: "ما الأوراق التي يجب أن يرسلها يوسف؟", o: ["Seinen Pass", "Fotos, Rechnung und Kostenvoranschlag", "Seinen Mietvertrag"], a: 1, e: "هذا ما طلبته." },
    { q: "Muss Yousef eine Selbstbeteiligung zahlen?", qa: "هل يجب أن يدفع يوسف مساهمة ذاتية؟", o: ["Ja, 150 Euro", "Nein", "Ja, die Hälfte"], a: 1, e: "«In Ihrem Tarif gibt es keine Selbstbeteiligung»." },
    { q: "Ergänzen Sie: „Ich möchte einen … für meine Privathaftpflicht melden.“", qa: "أكمل", t: 1, a: ["schaden"], s: "Schaden", e: "«einen Schaden melden» = يبلغ عن ضرر." }
  ]
},
{
  id: "top68", col: "top", level: 2, topic: "vertraege",
  title: "Kfz-Versicherung für das erste Auto", title_ar: "تأمين السيارة لأول سيارة",
  setting_ar: "السيد عمر اشترى أول سيارة له: فولكسفاغن غولف مستعملة عمرها اثنا عشر عاماً. قبل تسجيلها يذهب إلى وكيل تأمين في فيزل.",
  speakers: { A: { name: "Herr Schäfer", role: "وكيل تأمين", g: "m" }, B: { name: "Herr Omar", role: "مشترٍ لأول سيارة", g: "m" } },
  lines: [
    ["A", "Guten Tag, Herr Omar. | Sie brauchen eine Kfz-Versicherung, richtig?", "نهارك سعيد يا سيد عمر. | تحتاج إلى تأمين سيارة، صحيح؟"],
    ["B", "Ja, für meinen ersten eigenen Wagen, einen Golf, Baujahr 2014. | Ich verstehe aber den Unterschied zwischen den Versicherungen nicht.", "نعم، لأول سيارة خاصّة بي، غولف موديل 2014. | لكنني لا أفهم الفرق بين التأمينات."],
    ["A", "Ich erkläre es Ihnen. | Die Kfz-Haftpflicht ist Pflicht. | Sie zahlt, wenn Sie mit Ihrem Auto anderen Menschen oder fremden Sachen einen Schaden machen.", "سأشرح لك. | تأمين المسؤولية للسيارة إلزامي. | يدفع عندما تُلحق بسيارتك ضرراً بأشخاص آخرين أو بممتلكات الغير."],
    ["B", "Und mein eigenes Auto?", "وسيارتي أنا؟"],
    ["A", "Dafür gibt es die Kasko. | Die Teilkasko zahlt zum Beispiel bei Diebstahl, Glasbruch, Sturm, Hagel oder einem Unfall mit einem Reh. | Die Vollkasko zahlt zusätzlich, wenn Sie selbst einen Unfall verursachen oder jemand Ihr Auto mutwillig beschädigt.", "لذلك يوجد تأمين «كاسكو». | الكاسكو الجزئي يدفع مثلاً عند السرقة، أو كسر الزجاج، أو العاصفة، أو البَرَد، أو حادث مع غزال. | والكاسكو الكامل يدفع بالإضافة إلى ذلك عندما تتسبّب أنت بحادث، أو عندما يُتلف أحدٌ سيارتك عمداً."],
    ["B", "Was empfehlen Sie mir?", "بماذا تنصحني؟"],
    ["A", "Bei einem zwölf Jahre alten Auto lohnt sich die Vollkasko meistens nicht mehr. | Haftpflicht und Teilkasko sind da eine gute Lösung.", "لسيارة عمرها اثنا عشر عاماً لا يكون الكاسكو الكامل مجدياً غالباً. | المسؤولية والكاسكو الجزئي حلّ جيد في هذه الحالة."],
    ["B", "Wie viel kostet das ungefähr?", "كم يكلّف ذلك تقريباً؟"],
    ["A", "Das hängt von Ihrer Schadenfreiheitsklasse ab. | Seit wann haben Sie den Führerschein?", "هذا يعتمد على درجة خلوّك من الحوادث. | منذ متى عندك رخصة القيادة؟"],
    ["B", "Seit vier Jahren, aber ich hatte noch nie ein Auto auf meinen Namen.", "منذ أربع سنوات، لكن لم تكن عندي أبداً سيارة باسمي."],
    ["A", "Dann beginnen Sie als Fahranfänger mit einer niedrigen Klasse. | Jedes Jahr ohne Unfall wird die Versicherung dann günstiger. | Fahren außer Ihnen noch andere Personen das Auto?", "إذن تبدأ كسائق مبتدئ بدرجة منخفضة. | وكل سنة دون حادث يصبح التأمين أرخص. | هل يقود السيارة أشخاص آخرون غيرك؟"],
    ["B", "Nur meine Frau, sie ist 30.", "فقط زوجتي، عمرها 30 سنة."],
    ["A", "Gut. | Und wie viele Kilometer fahren Sie im Jahr?", "جيد. | وكم كيلومتراً تقود في السنة؟"],
    ["B", "Ungefähr 12.000. | Ich fahre jeden Tag zur Arbeit nach Dinslaken.", "حوالي 12.000. | أذهب كل يوم إلى العمل في دينسلاكن."],
    ["A", "Dann komme ich mit 150 Euro Selbstbeteiligung bei der Teilkasko auf etwa 52 Euro im Monat. | Wenn Sie jährlich zahlen, wird es etwas günstiger.", "إذن مع مساهمة ذاتية قدرها 150 يورو في الكاسكو الجزئي أصل إلى حوالي 52 يورو شهرياً. | إذا دفعت سنوياً، يصبح أرخص قليلاً."],
    ["B", "Das ist in Ordnung. | Was brauche ich für die Zulassungsstelle?", "هذا مقبول. | ماذا أحتاج لمكتب تسجيل السيارات؟"],
    ["A", "Ich gebe Ihnen jetzt Ihre eVB-Nummer, die elektronische Versicherungsbestätigung. | Ohne diese Nummer können Sie das Auto nicht zulassen.", "سأعطيك الآن رقم eVB، أي تأكيد التأمين الإلكتروني. | دون هذا الرقم لا تستطيع تسجيل السيارة."],
    ["B", "Und wenn ich später die Versicherung wechseln möchte?", "وإذا أردت لاحقاً تغيير شركة التأمين؟"],
    ["A", "Die meisten Verträge laufen bis zum 31. Dezember. | Dann müssen Sie bis spätestens 30. November kündigen. | Nach einem Schaden oder einer Beitragserhöhung gibt es außerdem ein Sonderkündigungsrecht.", "معظم العقود تسري حتى 31 ديسمبر. | لذلك يجب أن تُلغي حتى 30 نوفمبر على أبعد تقدير. | وبعد حادث أو رفع للقسط يوجد أيضاً حقّ إلغاء استثنائي."],
    ["B", "Danke, das war sehr verständlich erklärt.", "شكراً، كان الشرح مفهوماً جداً."]
  ],
  phrases: [
    ["Die Kfz-Haftpflicht ist Pflicht", "تأمين المسؤولية للسيارة إلزامي"],
    ["einen Schaden machen / verursachen", "يُلحق ضرراً / يتسبّب بضرر"],
    ["Was empfehlen Sie mir?", "بماذا تنصحني؟"],
    ["Das lohnt sich nicht mehr", "لم يعد ذلك مجدياً"],
    ["Das hängt von … ab", "هذا يعتمد على …"],
    ["jedes Jahr ohne Unfall", "كل سنة دون حادث"],
    ["Ich komme auf etwa …", "أصل إلى حوالي …"],
    ["ein Auto zulassen", "يسجّل سيارة"],
    ["das war sehr verständlich erklärt", "كان الشرح مفهوماً جداً"]
  ],
  vocab: [
    ["die Kfz-Versicherung, -en", "تأمين السيارة"],
    ["die Teilkasko / die Vollkasko", "الكاسكو الجزئي / الكاسكو الكامل"],
    ["der Diebstahl, -¨e", "السرقة"],
    ["der Glasbruch", "كسر الزجاج"],
    ["der Hagel", "البَرَد"],
    ["die Schadenfreiheitsklasse (SF-Klasse)", "درجة الخلوّ من الحوادث"],
    ["der Fahranfänger, -", "السائق المبتدئ"],
    ["die eVB-Nummer", "رقم تأكيد التأمين الإلكتروني"],
    ["die Zulassungsstelle, -n", "مكتب تسجيل السيارات"],
    ["das Sonderkündigungsrecht", "حقّ الإلغاء الاستثنائي"]
  ],
  tip: "كل سيارة مسجّلة في ألمانيا يجب أن يكون لها تأمين مسؤولية. الكاسكو اختياري: الجزئي يغطّي السرقة والزجاج والطقس والحوادث مع الحيوانات البرّية، والكامل يغطّي أيضاً أضرار سيارتك عندما تكون أنت المتسبّب. السعر يعتمد على درجة الخلوّ من الحوادث (SF-Klasse)، والعمر، ومن يقود، والكيلومترات. أحياناً يمكن نقل درجة SF من أحد الوالدين أو الزوج — اسأل عن ذلك. موعد تغيير التأمين المعتاد: الإلغاء حتى 30 نوفمبر.",
  quiz: [
    { q: "Welche Versicherung ist Pflicht?", qa: "أيّ تأمين إلزامي؟", o: ["Die Vollkasko", "Die Kfz-Haftpflicht", "Die Teilkasko"], a: 1, e: "«Die Kfz-Haftpflicht ist Pflicht»." },
    { q: "Wann zahlt die Teilkasko?", qa: "متى يدفع الكاسكو الجزئي؟", o: ["Wenn Omar einen Unfall verursacht", "Bei Diebstahl, Glasbruch oder Sturm", "Bei einem Strafzettel"], a: 1, e: "هذا ما شرحه الوكيل." },
    { q: "Warum empfiehlt Herr Schäfer keine Vollkasko?", qa: "لماذا لا ينصح بالكاسكو الكامل؟", o: ["Weil Omar keinen Führerschein hat", "Weil das Auto schon zwölf Jahre alt ist", "Weil sie verboten ist"], a: 1, e: "«lohnt sich die Vollkasko meistens nicht mehr»." },
    { q: "Was braucht Omar für die Zulassungsstelle?", qa: "ماذا يحتاج عمر لمكتب التسجيل؟", o: ["Die Rechnung vom Händler", "Die eVB-Nummer", "Ein Foto vom Auto"], a: 1, e: "«Ohne diese Nummer können Sie das Auto nicht zulassen»." },
    { q: "Bis wann muss man meistens kündigen, um die Versicherung zu wechseln?", qa: "حتى متى يجب الإلغاء غالباً لتغيير التأمين؟", t: 1, a: ["30. november", "dreißigsten november", "november"], s: "Bis zum 30. November.", e: "«bis spätestens 30. November»." }
  ]
},
{
  id: "top69", col: "top", level: 2, topic: "vertraege",
  title: "Den Stromvertrag kündigen: Anruf bei der Hotline", title_ar: "إلغاء عقد الكهرباء: اتصال بالخط الساخن",
  setting_ar: "وصلت السيد خالد رسالة من شركة الكهرباء: السعر سيرتفع بعد ستة أسابيع. وجد عرضاً أرخص ويريد الإلغاء. يتصل بالخط الساخن، وموظف خدمة العملاء يحاول إقناعه بالبقاء.",
  speakers: { A: { name: "Herr Sommer", role: "موظف في الخط الساخن لشركة الكهرباء", g: "m" }, B: { name: "Herr Khaled", role: "زبون", g: "m" } },
  lines: [
    ["A", "Energie Plus, Sommer am Apparat, was kann ich für Sie tun?", "إنرجي بلوس، معك زومر، ماذا أستطيع أن أفعل لك؟"],
    ["B", "Guten Tag. | Ich habe einen Brief bekommen, dass der Strompreis ab dem 1. Februar steigt. | Deshalb möchte ich meinen Vertrag kündigen.", "نهارك سعيد. | وصلتني رسالة أن سعر الكهرباء سيرتفع ابتداءً من 1 فبراير. | لذلك أريد إلغاء عقدي."],
    ["A", "Das tut mir leid. | Darf ich Ihre Kundennummer haben?", "يؤسفني ذلك. | هل أستطيع الحصول على رقم الزبون الخاص بك؟"],
    ["B", "Ja, 300 718 442.", "نعم، 300 718 442."],
    ["A", "Danke, Herr Khaled. | Sie sind schon seit drei Jahren bei uns. | Ich kann Ihnen einen Treuebonus von 50 Euro anbieten, wenn Sie bleiben.", "شكراً يا سيد خالد. | أنت معنا منذ ثلاث سنوات. | أستطيع أن أعرض عليك مكافأة وفاء بقيمة 50 يورو إذا بقيت."],
    ["B", "Danke für das Angebot, aber ich habe es schon verglichen. | Bei einem anderen Anbieter spare ich im Jahr über 200 Euro. | Ich bleibe bei meiner Entscheidung.", "شكراً على العرض، لكنني قارنت مسبقاً. | عند مزوّد آخر أوفّر في السنة أكثر من 200 يورو. | سأبقى على قراري."],
    ["A", "Verstehe. | Wir könnten den Arbeitspreis für Sie auch für ein Jahr festschreiben.", "فهمت. | يمكننا أيضاً أن نثبّت لك سعر الاستهلاك لمدّة سنة."],
    ["B", "Nein, danke. | Ich habe bei einer Preiserhöhung doch ein Sonderkündigungsrecht, oder?", "لا، شكراً. | لديّ عند رفع السعر حقّ إلغاء استثنائي، أليس كذلك؟"],
    ["A", "Ja, das stimmt. | Sie können zu dem Tag kündigen, an dem die Preiserhöhung wirksam wird, also zum 31. Januar.", "نعم، هذا صحيح. | تستطيع إنهاء العقد في اليوم الذي يسري فيه رفع السعر، أي في 31 يناير."],
    ["B", "Gut. | Dann kündige ich hiermit zum 31. Januar.", "جيد. | إذن أُنهي العقد بهذا في 31 يناير."],
    ["A", "Am Telefon kann ich die Kündigung leider nicht annehmen. | Bei Stromverträgen ist die Textform vorgeschrieben. | Das heißt: per E-Mail, per Brief oder über den Kündigungsbutton auf unserer Webseite.", "للأسف لا أستطيع قبول الإلغاء عبر الهاتف. | في عقود الكهرباء الشكل النصّي إلزامي. | يعني: بالبريد الإلكتروني، أو برسالة، أو عبر زرّ الإلغاء في موقعنا."],
    ["B", "In Ordnung. | Was muss in der E-Mail stehen?", "حسناً. | ماذا يجب أن يُكتب في الرسالة الإلكترونية؟"],
    ["A", "Ihr Name, Ihre Adresse, die Kundennummer, die Zählernummer und der Satz, dass Sie zum 31. Januar kündigen.", "اسمك، وعنوانك، ورقم الزبون، ورقم العدّاد، وجملة أنك تُنهي العقد في 31 يناير."],
    ["B", "Und bekomme ich eine Bestätigung?", "وهل أحصل على تأكيد؟"],
    ["A", "Ja, Sie bekommen eine Kündigungsbestätigung per E-Mail. | Am letzten Tag notieren Sie bitte den Zählerstand und schicken ihn uns für die Schlussrechnung.", "نعم، ستحصل على تأكيد الإلغاء بالبريد الإلكتروني. | وفي اليوم الأخير سجّل من فضلك قراءة العدّاد وأرسلها لنا من أجل الفاتورة النهائية."],
    ["B", "Mache ich. | Mein neuer Anbieter kümmert sich übrigens um den Wechsel. | Ich möchte nur sicher sein, dass ich nicht zwei Verträge habe.", "سأفعل. | مزوّدي الجديد بالمناسبة يتولّى أمور الانتقال. | أريد فقط أن أتأكّد أنه لن يكون عندي عقدان."],
    ["A", "Keine Sorge. | Wenn Ihr neuer Anbieter Sie anmeldet, bekommen wir automatisch eine Nachricht.", "لا تقلق. | عندما يسجّلك مزوّدك الجديد، تصلنا رسالة تلقائياً."],
    ["B", "Perfekt. | Dann schicke ich die Kündigung heute noch per E-Mail. | Auf Wiederhören!", "ممتاز. | إذن سأرسل الإلغاء اليوم بالبريد الإلكتروني. | إلى اللقاء (على الهاتف)!"]
  ],
  phrases: [
    ["Ich möchte meinen Vertrag kündigen", "أريد إلغاء عقدي"],
    ["Danke für das Angebot, aber …", "شكراً على العرض، لكن …"],
    ["Ich bleibe bei meiner Entscheidung", "سأبقى على قراري"],
    ["Ich habe ein Sonderkündigungsrecht", "لديّ حقّ إلغاء استثنائي"],
    ["Hiermit kündige ich zum …", "بهذا أُنهي العقد في …"],
    ["Die Textform ist vorgeschrieben", "الشكل النصّي إلزامي"],
    ["Ich möchte sicher sein, dass …", "أريد أن أتأكّد أن …"],
    ["Auf Wiederhören!", "إلى اللقاء (على الهاتف)"]
  ],
  vocab: [
    ["der Strompreis, -e", "سعر الكهرباء"],
    ["die Preiserhöhung, -en", "رفع السعر"],
    ["der Treuebonus", "مكافأة الوفاء"],
    ["der Anbieter, -", "المزوّد / الشركة المقدّمة للخدمة"],
    ["der Arbeitspreis", "سعر الاستهلاك (لكل كيلوواط ساعي)"],
    ["die Textform", "الشكل النصّي (بريد إلكتروني، رسالة…)"],
    ["der Kündigungsbutton", "زرّ الإلغاء على الإنترنت"],
    ["die Kündigungsbestätigung", "تأكيد الإلغاء"],
    ["die Schlussrechnung", "الفاتورة النهائية"]
  ],
  tip: "عند رفع سعر الكهرباء أو الغاز يحقّ لك عادةً الإلغاء دون مهلة اعتباراً من يوم سريان السعر الجديد. إلغاء عقود الطاقة يجب أن يكون بالشكل النصّي (بريد إلكتروني أو رسالة)، والمكالمة الهاتفية وحدها لا تكفي. العقود التي تُبرم عبر الإنترنت يجب أن يكون لها «زرّ إلغاء» على موقع الشركة. اطلب دائماً تأكيداً مكتوباً للإلغاء، ولا تقل «نعم» على الهاتف لعرض جديد قبل أن تقرأه.",
  quiz: [
    { q: "Warum will Herr Khaled kündigen?", qa: "لماذا يريد خالد الإلغاء؟", o: ["Er zieht um", "Der Strompreis steigt", "Der Service ist schlecht"], a: 1, e: "«dass der Strompreis ab dem 1. Februar steigt»." },
    { q: "Was bietet Herr Sommer zuerst an?", qa: "ماذا يعرض زومر أولاً؟", o: ["Einen Rabatt von 10 Prozent", "Einen Treuebonus von 50 Euro", "Ein neues Handy"], a: 1, e: "«einen Treuebonus von 50 Euro»." },
    { q: "Warum kann Herr Sommer die Kündigung am Telefon nicht annehmen?", qa: "لماذا لا يستطيع قبول الإلغاء عبر الهاتف؟", o: ["Er hat keine Zeit", "Bei Stromverträgen ist die Textform vorgeschrieben", "Khaled hat keine Kundennummer"], a: 1, e: "هذا ما قاله." },
    { q: "Wie viel spart Khaled beim neuen Anbieter?", qa: "كم يوفّر خالد عند المزوّد الجديد؟", o: ["50 Euro im Jahr", "Über 200 Euro im Jahr", "Nichts"], a: 1, e: "«spare ich im Jahr über 200 Euro»." },
    { q: "Ergänzen Sie: „Ich bleibe bei meiner …“", qa: "أكمل", t: 1, a: ["entscheidung"], s: "Entscheidung", e: "«Ich bleibe bei meiner Entscheidung» = سأبقى على قراري." }
  ]
},
{
  id: "top70", col: "top", level: 3, topic: "vertraege",
  title: "Welche Versicherungen brauche ich? Bei der Verbraucherzentrale", title_ar: "ما التأمينات التي أحتاجها؟ في مركز حماية المستهلك",
  setting_ar: "السيد ياسين (32 سنة، متزوّج، طفلان، سائق حافلة) وقّع قبل ثلاثة أسابيع في بيته ثلاثة عقود تأمين عند «مستشار مالي» من معارفه. الأوراق وصلته قبل اثني عشر يوماً. الآن يشكّ في الأمر ويذهب إلى مركز حماية المستهلك.",
  speakers: { A: { name: "Frau Lehmann", role: "مستشارة في مركز حماية المستهلك", g: "f" }, B: { name: "Herr Yasin", role: "مُراجِع", g: "m" } },
  lines: [
    ["A", "Herr Yasin, Sie haben mir drei Verträge mitgebracht. | Erzählen Sie mal, wie es dazu kam.", "سيد ياسين، أحضرت لي ثلاثة عقود. | احكِ لي كيف حدث ذلك."],
    ["B", "Ein Bekannter ist Finanzberater. | Er war bei uns zu Hause und hat gesagt, jede Familie braucht diese Versicherungen. | Jetzt zahle ich jeden Monat 175 Euro, und das ist zu viel für uns.", "أحد معارفي مستشار مالي. | كان عندنا في البيت وقال إن كل عائلة تحتاج إلى هذه التأمينات. | الآن أدفع كل شهر 175 يورو، وهذا كثير علينا."],
    ["A", "Schauen wir mal: | eine private Rentenversicherung für 120 Euro, eine Unfallversicherung für 35 Euro und eine Handyversicherung für 20 Euro. | Haben Sie eine Privathaftpflichtversicherung?", "لنرَ: | تأمين تقاعد خاص بـ120 يورو، وتأمين ضد الحوادث بـ35 يورو، وتأمين للهاتف بـ20 يورو. | هل عندك تأمين مسؤولية شخصية؟"],
    ["B", "Nein, darüber hat er nicht gesprochen.", "لا، لم يتحدث عن ذلك."],
    ["A", "Das ist eigentlich die wichtigste Versicherung überhaupt. | Wenn Sie aus Versehen einen großen Schaden verursachen, kann das sonst Ihre Existenz kosten. | Für eine Familie kostet sie oft weniger als 100 Euro im Jahr.", "هذا في الحقيقة أهمّ تأمين على الإطلاق. | إذا تسبّبت دون قصد بضرر كبير، فقد يكلّفك ذلك كل ما تملك. | للعائلة يكلّف غالباً أقلّ من 100 يورو في السنة."],
    ["B", "Und die anderen Versicherungen?", "والتأمينات الأخرى؟"],
    ["A", "Die Handyversicherung ist meistens überflüssig. | Und bei der Rentenversicherung sind in den ersten Jahren oft hohe Kosten enthalten. | Für Sie als Familienvater sind andere Dinge wichtiger.", "تأمين الهاتف غالباً لا داعي له. | وفي تأمين التقاعد تكون في السنوات الأولى غالباً تكاليف مرتفعة. | بالنسبة لك كأب لعائلة هناك أشياء أهمّ."],
    ["B", "Zum Beispiel?", "مثلاً؟"],
    ["A", "Eine Berufsunfähigkeitsversicherung, falls Sie wegen Krankheit nicht mehr als Busfahrer arbeiten können. | Und eine Risikolebensversicherung, damit Ihre Familie abgesichert ist, wenn Ihnen etwas passiert.", "تأمين ضد العجز المهني، في حال لم تعد تستطيع العمل كسائق حافلة بسبب المرض. | وتأمين على الحياة ضد المخاطر، لكي تكون عائلتك مؤمَّنة إذا حدث لك شيء."],
    ["B", "Das klingt sinnvoll. | Aber kann ich die drei Verträge überhaupt noch loswerden? | Ich habe vor drei Wochen unterschrieben.", "هذا يبدو منطقياً. | لكن هل أستطيع أصلاً التخلّص من العقود الثلاثة؟ | وقّعت قبل ثلاثة أسابيع."],
    ["A", "Wann haben Sie die Versicherungsunterlagen mit der Widerrufsbelehrung bekommen?", "متى استلمت أوراق التأمين مع التعليمات الخاصة بحقّ التراجع؟"],
    ["B", "Vor zwölf Tagen kam alles mit der Post.", "قبل اثني عشر يوماً وصل كل شيء بالبريد."],
    ["A", "Dann haben Sie Glück. | Die Widerrufsfrist beginnt erst, wenn Sie alle Unterlagen bekommen haben. | Bei den meisten Versicherungen sind es vierzehn Tage, bei der Rentenversicherung sogar dreißig Tage. | Sie können also alle drei Verträge noch widerrufen.", "إذن أنت محظوظ. | مهلة التراجع لا تبدأ إلا عندما تستلم كل الأوراق. | في معظم التأمينات هي أربعة عشر يوماً، وفي تأمين التقاعد ثلاثون يوماً. | إذن تستطيع أن تتراجع عن العقود الثلاثة كلها."],
    ["B", "Muss ich einen Grund nennen?", "هل يجب أن أذكر سبباً؟"],
    ["A", "Nein, ein Widerruf in Textform ohne Begründung reicht. | Aber bei der Unfall- und der Handyversicherung haben Sie nur noch zwei Tage. | Wir schreiben die Widerrufe am besten jetzt sofort zusammen.", "لا، التراجع بالشكل النصّي دون سبب يكفي. | لكن في تأمين الحوادث وتأمين الهاتف لم يبقَ لك إلا يومان. | الأفضل أن نكتب رسائل التراجع معاً الآن فوراً."],
    ["B", "Ja, bitte! | Und wie schicke ich sie?", "نعم، من فضلك! | وكيف أرسلها؟"],
    ["A", "Per E-Mail und zusätzlich per Einschreiben, dann haben Sie einen Nachweis. | Bereits gezahlte Beiträge bekommen Sie in der Regel zurück.", "بالبريد الإلكتروني وبالإضافة إلى ذلك بالبريد المسجّل، فيكون لديك دليل. | الأقساط التي دفعتها تسترجعها عادةً."],
    ["B", "Vielen Dank. | Und in Zukunft unterschreibe ich nichts mehr sofort, auch nicht bei Bekannten.", "شكراً جزيلاً. | وفي المستقبل لن أوقّع على أي شيء فوراً، ولا حتى عند المعارف."],
    ["A", "Das ist eine gute Regel. | Vergleichen Sie in Ruhe und lassen Sie sich unabhängig beraten.", "هذه قاعدة جيدة. | قارن بهدوء واطلب استشارة مستقلّة."]
  ],
  phrases: [
    ["Wie kam es dazu?", "كيف حدث ذلك؟"],
    ["die wichtigste Versicherung überhaupt", "أهمّ تأمين على الإطلاق"],
    ["Das kann Ihre Existenz kosten", "قد يكلّفك ذلك كل ما تملك"],
    ["Das ist meistens überflüssig", "غالباً لا داعي لذلك"],
    ["damit Ihre Familie abgesichert ist", "لكي تكون عائلتك مؤمَّنة"],
    ["einen Vertrag loswerden", "يتخلّص من عقد"],
    ["Dann haben Sie Glück", "إذن أنت محظوظ"],
    ["einen Vertrag widerrufen", "يتراجع عن عقد"],
    ["ohne Begründung", "دون سبب"],
    ["Lassen Sie sich unabhängig beraten", "اطلب استشارة مستقلّة"]
  ],
  vocab: [
    ["die Verbraucherzentrale", "مركز حماية المستهلك"],
    ["der Finanzberater, -", "المستشار المالي"],
    ["die Rentenversicherung, -en", "تأمين التقاعد"],
    ["die Unfallversicherung, -en", "التأمين ضد الحوادث"],
    ["die Berufsunfähigkeitsversicherung", "التأمين ضد العجز المهني"],
    ["die Risikolebensversicherung", "التأمين على الحياة ضد المخاطر"],
    ["der Widerruf, -e", "التراجع عن العقد"],
    ["die Widerrufsbelehrung", "تعليمات حقّ التراجع"],
    ["die Widerrufsfrist, -en", "مهلة التراجع"],
    ["der Beitrag, -¨e", "القسط / الاشتراك"]
  ],
  tip: "أولويات التأمين للعائلة حسب مراكز حماية المستهلك: أولاً تأمين المسؤولية الشخصية (رخيص ومهمّ جداً)، ثم تأمين العجز المهني، وللعائلة التي يعتمد دخلها على شخص واحد تأمين الحياة ضد المخاطر. تأمين الهاتف والنظارات وما شابه غالباً لا داعي له. يمكنك التراجع عن عقد التأمين عادةً خلال 14 يوماً، وعن تأمين الحياة/التقاعد خلال 30 يوماً — والمهلة تبدأ عند استلام كل الأوراق وتعليمات التراجع. قبل أي عقد مالي: لا توقّع فوراً، وقارن، واطلب استشارة مستقلّة.",
  quiz: [
    { q: "Wie viel zahlt Herr Yasin jeden Monat für die drei Verträge?", qa: "كم يدفع ياسين شهرياً للعقود الثلاثة؟", o: ["120 Euro", "175 Euro", "35 Euro"], a: 1, e: "«jeden Monat 175 Euro»." },
    { q: "Welche wichtige Versicherung fehlt ihm?", qa: "ما التأمين المهمّ الذي ينقصه؟", o: ["Die Handyversicherung", "Die Privathaftpflichtversicherung", "Die Rentenversicherung"], a: 1, e: "«die wichtigste Versicherung überhaupt»." },
    { q: "Wie lange ist die Widerrufsfrist bei der Rentenversicherung?", qa: "كم مهلة التراجع في تأمين التقاعد؟", o: ["14 Tage", "30 Tage", "3 Monate"], a: 1, e: "«bei der Rentenversicherung sogar dreißig Tage»." },
    { q: "Wann beginnt die Widerrufsfrist?", qa: "متى تبدأ مهلة التراجع؟", o: ["Am Tag der Unterschrift", "Wenn man alle Unterlagen bekommen hat", "Nach einem Monat"], a: 1, e: "هذا ما شرحته المستشارة." },
    { q: "Ergänzen Sie: „Sie können alle drei Verträge noch …“", qa: "أكمل", t: 1, a: ["widerrufen"], s: "widerrufen", e: "«einen Vertrag widerrufen» = يتراجع عن عقد." }
  ]
},
{
  id: "top71", col: "top", level: 1, topic: "komplimente",
  title: "Glückwünsche zur Hochzeit", title_ar: "التهاني بالزواج",
  setting_ar: "زميلة السيد عمر في المكتب، يانا، تزوّجت في عطلة نهاية الأسبوع. اليوم أول يوم لها في العمل بعد الزفاف. عمر يهنّئها ويعطيها بطاقة من الفريق.",
  speakers: { A: { name: "Jana", role: "زميلة تزوّجت حديثاً", g: "f" }, B: { name: "Omar", role: "زميل", g: "m" } },
  lines: [
    ["B", "Guten Morgen, Jana! | Herzlichen Glückwunsch zur Hochzeit!", "صباح الخير يا يانا! | مبروك الزواج!"],
    ["A", "Oh, danke schön, Omar! | Das ist lieb von dir.", "أوه، شكراً جزيلاً يا عمر! | هذا لطيف منك."],
    ["B", "Wie war die Feier? | Hattet ihr schönes Wetter?", "كيف كانت الحفلة؟ | هل كان الطقس جميلاً عندكم؟"],
    ["A", "Ja, zum Glück! | Wir haben im Garten von meinen Eltern gefeiert. | Es war wunderschön, aber auch sehr anstrengend.", "نعم، لحسن الحظ! | احتفلنا في حديقة والديّ. | كان الأمر رائعاً جداً، لكنه متعب جداً أيضاً."],
    ["B", "Das glaube ich. | Wie viele Gäste waren da?", "أصدّق ذلك. | كم ضيفاً كان هناك؟"],
    ["A", "Ungefähr sechzig. | Bei euch sind Hochzeiten ja oft viel größer, oder?", "حوالي ستين. | عندكم الأعراس غالباً أكبر بكثير، أليس كذلك؟"],
    ["B", "Ja, bei uns kommen oft dreihundert Gäste oder mehr. | Die ganze Familie, alle Nachbarn und Freunde.", "نعم، عندنا يأتي غالباً ثلاثمئة ضيف أو أكثر. | العائلة كلها، وكل الجيران والأصدقاء."],
    ["A", "Dreihundert! | Das kann ich mir kaum vorstellen.", "ثلاثمئة! | لا أستطيع أن أتخيّل ذلك تقريباً."],
    ["B", "Hier ist übrigens eine Karte vom ganzen Team. | Und eine Kleinigkeit für eure Hochzeitsreise.", "بالمناسبة، هذه بطاقة من الفريق كله. | وشيء بسيط لرحلة شهر العسل."],
    ["A", "Oh, wie schön! | Vielen Dank, da freue ich mich sehr. | Ich lese sie nachher in Ruhe.", "أوه، كم هذا جميل! | شكراً جزيلاً، هذا يسعدني كثيراً. | سأقرؤها لاحقاً بهدوء."],
    ["B", "Habt ihr schon Fotos? | Ich würde gern dein Kleid sehen.", "هل عندكم صور؟ | أودّ أن أرى فستانكِ."],
    ["A", "Klar, hier, schau mal.", "طبعاً، تفضّل، انظر."],
    ["B", "Wow, ihr seht wirklich toll aus! | Das Kleid ist wunderschön.", "واو، تبدوان رائعين حقاً! | الفستان جميل جداً."],
    ["A", "Danke! | Mein Mann und ich fliegen nächsten Monat nach Portugal.", "شكراً! | أنا وزوجي سنسافر الشهر القادم إلى البرتغال."],
    ["B", "Dann wünsche ich euch eine wunderschöne Reise. | Und alles Gute für eure gemeinsame Zukunft!", "إذن أتمنّى لكما رحلة رائعة. | وكل التوفيق لمستقبلكما المشترك!"]
  ],
  phrases: [
    ["Herzlichen Glückwunsch zur Hochzeit!", "مبروك الزواج!"],
    ["Das ist lieb von dir", "هذا لطيف منك"],
    ["Wie war die Feier?", "كيف كانت الحفلة؟"],
    ["Das kann ich mir kaum vorstellen", "لا أستطيع أن أتخيّل ذلك تقريباً"],
    ["eine Kleinigkeit", "شيء بسيط (هدية صغيرة)"],
    ["Da freue ich mich sehr", "هذا يسعدني كثيراً"],
    ["Ihr seht toll aus!", "تبدوان رائعين!"],
    ["Alles Gute für eure gemeinsame Zukunft!", "كل التوفيق لمستقبلكما المشترك!"]
  ],
  vocab: [
    ["die Hochzeit, -en", "الزواج / العرس"],
    ["die Feier, -n", "الحفلة / الاحتفال"],
    ["der Gast, -¨e", "الضيف"],
    ["die Karte, -n", "البطاقة"],
    ["die Hochzeitsreise, -n", "رحلة شهر العسل"],
    ["das Kleid, -er", "الفستان"],
    ["gemeinsam", "مشترك / معاً"]
  ],
  tip: "في العمل يجمع الزملاء غالباً مالاً لهدية مشتركة ويكتبون بطاقة. العبارات الأساسية: «Herzlichen Glückwunsch zur Hochzeit!» و«Alles Gute für eure gemeinsame Zukunft!». الهدية المالية في بطاقة «für die Hochzeitsreise» شائعة ومقبولة. ومدح الصور والفستان مجاملة لطيفة دائماً.",
  quiz: [
    { q: "Wo hat Jana gefeiert?", qa: "أين احتفلت يانا؟", o: ["Im Restaurant", "Im Garten ihrer Eltern", "In der Kirche"], a: 1, e: "«im Garten von meinen Eltern»." },
    { q: "Wie viele Gäste waren auf Janas Hochzeit?", qa: "كم ضيفاً كان في عرس يانا؟", o: ["Dreihundert", "Ungefähr sechzig", "Zwanzig"], a: 1, e: "«Ungefähr sechzig»." },
    { q: "Was bekommt Jana vom Team?", qa: "ماذا تحصل يانا من الفريق؟", o: ["Blumen", "Eine Karte und eine Kleinigkeit für die Hochzeitsreise", "Einen Kuchen"], a: 1, e: "هذا ما أعطاه عمر." },
    { q: "Wohin fliegt Jana?", qa: "إلى أين تسافر يانا؟", o: ["Nach Spanien", "Nach Portugal", "In die Türkei"], a: 1, e: "«nach Portugal»." },
    { q: "Ergänzen Sie: „Herzlichen Glückwunsch zur …!“", qa: "أكمل", t: 1, a: ["hochzeit"], s: "Hochzeit", e: "«Herzlichen Glückwunsch zur Hochzeit!» = مبروك الزواج!" }
  ]
},
{
  id: "top72", col: "top", level: 1, topic: "komplimente",
  title: "Besuch nach der Geburt", title_ar: "زيارة بعد الولادة",
  setting_ar: "جارة السيدة رنا، كاترين، ولدت طفلة قبل عشرة أيام. رنا اتصلت أولاً وسألت إن كانت الزيارة مناسبة، والآن تزورها لوقت قصير مع هدية صغيرة.",
  speakers: { A: { name: "Katrin", role: "جارة أنجبت حديثاً", g: "f" }, B: { name: "Rana", role: "جارة", g: "f" } },
  lines: [
    ["A", "Hallo, Rana, komm rein! | Schön, dass du da bist.", "مرحباً يا رنا، تفضّلي! | جميل أنكِ جئتِ."],
    ["B", "Hallo, Katrin! | Herzlichen Glückwunsch zur Geburt eurer Tochter! | Wie geht es dir?", "مرحباً يا كاترين! | مبروك ولادة ابنتكما! | كيف حالكِ؟"],
    ["A", "Danke! | Ich bin müde, aber sehr glücklich. | Die Nächte sind kurz.", "شكراً! | أنا متعبة، لكنني سعيدة جداً. | الليالي قصيرة."],
    ["B", "Das kenne ich gut, ich habe ja drei Kinder. | Ich bleibe auch nicht lange, du brauchst sicher Ruhe.", "أعرف ذلك جيداً، فعندي ثلاثة أطفال. | ولن أبقى طويلاً، فأنتِ تحتاجين إلى الراحة بالتأكيد."],
    ["A", "Das ist lieb. | Möchtest du die Kleine sehen? | Sie schläft gerade.", "هذا لطيف. | هل تريدين رؤية الصغيرة؟ | إنها نائمة الآن."],
    ["B", "Oh, sehr gern! | Ich wasche mir nur kurz die Hände.", "أوه، بكل سرور! | سأغسل يديّ فقط بسرعة."],
    ["A", "Klar, das Bad ist gleich links. | Komm dann ins Schlafzimmer.", "طبعاً، الحمّام على اليسار مباشرة. | تعالي بعدها إلى غرفة النوم."],
    ["B", "Ach, ist die süß! | Sie hat so schöne dunkle Haare. | Wie heißt sie denn?", "آه، كم هي لطيفة! | شعرها الداكن جميل جداً. | ما اسمها؟"],
    ["A", "Sie heißt Mia. | Sie hat 3.400 Gramm gewogen.", "اسمها ميا. | كان وزنها 3.400 غرام."],
    ["B", "Ein schöner Name! | Hier, ich habe euch eine Kleinigkeit mitgebracht. | Einen Strampler, in Größe 68, dann passt er ihr später auch noch.", "اسم جميل! | تفضّلي، أحضرت لكم شيئاً بسيطاً. | لباس رضيع (سالوبيت) بمقاس 68، فيناسبها لاحقاً أيضاً."],
    ["A", "Oh, wie niedlich! | Vielen Dank, das ist eine tolle Idee.", "أوه، كم هو لطيف! | شكراً جزيلاً، هذه فكرة رائعة."],
    ["B", "Und ich habe eine Suppe für euch gekocht. | Bei uns bringt man der Familie nach einer Geburt oft Essen.", "وطبخت لكم شوربة. | عندنا يحضر الناس للعائلة غالباً طعاماً بعد الولادة."],
    ["A", "Das ist ja eine wunderbare Tradition! | Dann muss mein Mann heute nicht kochen.", "هذا تقليد رائع! | إذن لن يضطرّ زوجي للطبخ اليوم."],
    ["B", "Wenn du Hilfe brauchst, sag einfach Bescheid. | Ich kann auch mal einkaufen gehen.", "إذا احتجتِ إلى مساعدة، أخبريني فقط. | أستطيع أيضاً أن أذهب للتسوّق مرةً."],
    ["A", "Danke, Rana, das ist wirklich nett. | Ich komme bestimmt darauf zurück.", "شكراً يا رنا، هذا لطيف حقاً. | سأطلب ذلك منكِ بالتأكيد."],
    ["B", "Gern. | Jetzt lasse ich euch in Ruhe. | Alles Gute für euch drei!", "بكل سرور. | الآن أترككم ترتاحون. | كل الخير لكم أنتم الثلاثة!"]
  ],
  phrases: [
    ["Herzlichen Glückwunsch zur Geburt!", "مبروك الولادة!"],
    ["Ich bleibe nicht lange", "لن أبقى طويلاً"],
    ["Du brauchst sicher Ruhe", "تحتاج إلى الراحة بالتأكيد"],
    ["Ach, ist die süß!", "آه، كم هي لطيفة!"],
    ["Ich habe euch eine Kleinigkeit mitgebracht", "أحضرت لكم شيئاً بسيطاً"],
    ["Sag einfach Bescheid", "أخبرني فقط"],
    ["Ich komme darauf zurück", "سأطلب ذلك منك (لاحقاً)"],
    ["Alles Gute für euch drei!", "كل الخير لكم أنتم الثلاثة!"]
  ],
  vocab: [
    ["die Geburt, -en", "الولادة"],
    ["die Tochter, -¨", "الابنة"],
    ["müde", "متعب"],
    ["wiegen", "يزن"],
    ["der Strampler, -", "لباس الرضيع (سالوبيت)"],
    ["niedlich / süß", "لطيف (للأطفال)"],
    ["die Tradition, -en", "التقليد / العادة"]
  ],
  tip: "في ألمانيا اتصل دائماً قبل زيارة عائلة أنجبت حديثاً، واجعل الزيارة قصيرة (نصف ساعة إلى ساعة). اغسل يديك قبل لمس الطفل، ولا تحمله دون أن تسأل. هدايا مناسبة: ملابس رضيع بمقاس أكبر قليلاً (68 أو 74)، أو طعام مطبوخ. عبارة التهنئة: «Herzlichen Glückwunsch zur Geburt!».",
  quiz: [
    { q: "Wie geht es Katrin?", qa: "كيف حال كاترين؟", o: ["Sie ist krank", "Sie ist müde, aber glücklich", "Sie ist traurig"], a: 1, e: "«Ich bin müde, aber sehr glücklich»." },
    { q: "Wie heißt das Baby?", qa: "ما اسم الطفلة؟", o: ["Lea", "Mia", "Lina"], a: 1, e: "«Sie heißt Mia»." },
    { q: "Was bringt Rana mit?", qa: "ماذا تُحضر رنا معها؟", o: ["Blumen und Schokolade", "Einen Strampler und eine Suppe", "Ein Spielzeug"], a: 1, e: "هذا ما أحضرته." },
    { q: "Was bietet Rana an?", qa: "ماذا تعرض رنا؟", o: ["Auf das Baby aufzupassen", "Einkaufen zu gehen", "Die Wohnung zu putzen"], a: 1, e: "«Ich kann auch mal einkaufen gehen»." },
    { q: "Ergänzen Sie: „Herzlichen Glückwunsch zur … eurer Tochter!“", qa: "أكمل", t: 1, a: ["geburt"], s: "Geburt", e: "«zur Geburt» = بالولادة." }
  ]
},
{
  id: "top73", col: "top", level: 1, topic: "komplimente",
  title: "Glückwunsch zur neuen Stelle", title_ar: "تهنئة بالوظيفة الجديدة",
  setting_ar: "صديق السيد خالد، علي، كان يبحث عن عمل منذ أشهر طويلة. اليوم يتصل بخالد ليخبره بخبر سعيد.",
  speakers: { A: { name: "Ali", role: "صديق", g: "m" }, B: { name: "Khaled", role: "صديق", g: "m" } },
  lines: [
    ["B", "Hallo, Ali! | Wie geht's?", "أهلاً يا علي! | كيف الحال؟"],
    ["A", "Khaled, ich habe super Neuigkeiten! | Ich habe die Stelle bei der Spedition bekommen!", "خالد، عندي أخبار رائعة! | حصلت على الوظيفة في شركة الشحن!"],
    ["B", "Echt jetzt? | Herzlichen Glückwunsch! | Das freut mich riesig für dich!", "حقاً؟ | مبروك! | أنا سعيد جداً من أجلك!"],
    ["A", "Danke! | Ich kann es selbst noch gar nicht glauben. | Nach so vielen Bewerbungen!", "شكراً! | أنا نفسي لا أصدّق ذلك بعد. | بعد كل هذه الطلبات!"],
    ["B", "Du hast so viel dafür getan. | Du hast es dir wirklich verdient.", "عملت كثيراً من أجل ذلك. | أنت تستحقّ ذلك فعلاً."],
    ["A", "Ohne deine Hilfe beim Lebenslauf hätte ich das nicht geschafft.", "لولا مساعدتك في السيرة الذاتية لما نجحت في ذلك."],
    ["B", "Ach was, du hast das Vorstellungsgespräch ganz allein gemacht. | Wann fängst du an?", "لا داعي للشكر، أنت أجريت مقابلة العمل وحدك تماماً. | متى تبدأ؟"],
    ["A", "Am ersten Oktober. | Ich arbeite als Disponent im Büro.", "في الأول من أكتوبر. | سأعمل منسّقاً للنقل في المكتب."],
    ["B", "Das klingt toll! | Bist du schon aufgeregt?", "هذا يبدو رائعاً! | هل أنت متوتّر منذ الآن؟"],
    ["A", "Ein bisschen. | Ich habe Angst, dass ich am Telefon nicht alles verstehe.", "قليلاً. | أخاف ألّا أفهم كل شيء على الهاتف."],
    ["B", "Das schaffst du! | Am Anfang ist alles neu, aber die Kollegen helfen dir bestimmt. | Ich drücke dir die Daumen für den ersten Tag!", "ستنجح في ذلك! | في البداية كل شيء جديد، لكن الزملاء سيساعدونك بالتأكيد. | أتمنّى لك التوفيق في اليوم الأول!"],
    ["A", "Danke, Khaled. | Am Wochenende möchte ich das feiern. | Kommst du mit deiner Familie zum Essen zu uns?", "شكراً يا خالد. | في نهاية الأسبوع أريد أن أحتفل بذلك. | هل تأتي مع عائلتك إلى الأكل عندنا؟"],
    ["B", "Sehr gern! | Was können wir mitbringen?", "بكل سرور! | ماذا نستطيع أن نُحضر معنا؟"],
    ["A", "Nichts, nur gute Laune!", "لا شيء، فقط المزاج الجيد!"],
    ["B", "Dann bringe ich Baklava mit, ohne geht es nicht! | Bis Samstag, und nochmal: Glückwunsch, du hast das super gemacht!", "إذن سأحضر البقلاوة، فلا يمكن دونها! | إلى اللقاء يوم السبت، ومرة أخرى: مبروك، لقد أبدعت!"]
  ],
  phrases: [
    ["Ich habe super Neuigkeiten!", "عندي أخبار رائعة!"],
    ["Echt jetzt?", "حقاً؟"],
    ["Das freut mich riesig für dich!", "أنا سعيد جداً من أجلك!"],
    ["Du hast es dir verdient", "أنت تستحقّ ذلك"],
    ["Ach was!", "لا داعي لذلك! / لا شيء!"],
    ["Das schaffst du!", "ستنجح في ذلك!"],
    ["Ich drücke dir die Daumen", "أتمنّى لك التوفيق (حرفياً: أضغط إبهاميّ لك)"],
    ["Du hast das super gemacht!", "لقد أبدعت!"]
  ],
  vocab: [
    ["die Neuigkeit, -en", "الخبر الجديد"],
    ["die Stelle, -n", "الوظيفة"],
    ["die Spedition, -en", "شركة الشحن"],
    ["die Bewerbung, -en", "طلب التوظيف"],
    ["verdienen", "يستحقّ / يكسب"],
    ["der Disponent, -en", "منسّق النقل / المخطّط"],
    ["aufgeregt", "متوتّر / متحمّس"],
    ["die Laune", "المزاج"]
  ],
  tip: "الألمان يقولون «Ich drücke dir die Daumen» (أضغط إبهاميّ لك) ليتمنّوا لك الحظ قبل امتحان أو يوم مهمّ، وأحياناً «Toi, toi, toi!». وبعد النجاح: «Herzlichen Glückwunsch! Du hast es dir verdient.» — هذه الجملة تمدح جهد الشخص، وهي مجاملة قويّة جداً.",
  quiz: [
    { q: "Wo hat Ali eine Stelle bekommen?", qa: "أين حصل علي على وظيفة؟", o: ["Im Krankenhaus", "Bei einer Spedition", "In einer Bäckerei"], a: 1, e: "«die Stelle bei der Spedition»." },
    { q: "Wann fängt Ali an?", qa: "متى يبدأ علي؟", o: ["Am ersten September", "Am ersten Oktober", "Morgen"], a: 1, e: "«Am ersten Oktober»." },
    { q: "Wovor hat Ali ein bisschen Angst?", qa: "مِمّ يخاف علي قليلاً؟", o: ["Vor dem Chef", "Dass er am Telefon nicht alles versteht", "Vor dem langen Arbeitsweg"], a: 1, e: "هذا ما قاله." },
    { q: "Was bringt Khaled am Samstag mit?", qa: "ماذا يُحضر خالد يوم السبت؟", o: ["Blumen", "Baklava", "Nichts"], a: 1, e: "«Dann bringe ich Baklava mit»." },
    { q: "Ergänzen Sie: „Ich drücke dir die …“", qa: "أكمل", t: 1, a: ["daumen"], s: "Daumen", e: "«Ich drücke dir die Daumen» = أتمنّى لك التوفيق." }
  ]
},
{
  id: "top74", col: "top", level: 2, topic: "komplimente",
  title: "Sich richtig entschuldigen", title_ar: "الاعتذار بالشكل الصحيح",
  setting_ar: "السيدة مريم وعدت صديقتها زارا أن تأتي إلى عيد ميلادها يوم السبت، لكنها نسيت تماماً ولم تتصل. في اليوم التالي تتصل بها لتعتذر.",
  speakers: { A: { name: "Sarah", role: "صديقة", g: "f" }, B: { name: "Maryam", role: "صديقة", g: "f" } },
  lines: [
    ["A", "Hallo.", "مرحباً."],
    ["B", "Hallo, Sarah, hier ist Maryam. | Ich rufe an, weil ich mich bei dir entschuldigen möchte. | Es tut mir wirklich leid, dass ich gestern nicht zu deinem Geburtstag gekommen bin.", "مرحباً يا زارا، معكِ مريم. | أتصل لأنني أريد أن أعتذر منكِ. | أنا آسفة حقاً لأنني لم آتِ أمس إلى عيد ميلادكِ."],
    ["A", "Ja, ich habe auf dich gewartet. | Ich hatte sogar extra Falafel für dich gemacht. | Du hast nicht mal angerufen.", "نعم، انتظرتكِ. | حتى إنني حضّرت فلافل خصيصاً من أجلكِ. | ولم تتصلي حتى."],
    ["B", "Ich weiß, und das war nicht in Ordnung von mir. | Ich habe es ehrlich gesagt einfach vergessen. | Ich will keine Ausrede suchen.", "أعرف، وكان هذا تصرّفاً غير لائق منّي. | بصراحة نسيت ببساطة. | لا أريد أن أبحث عن عذر."],
    ["A", "Vergessen? | Wir haben doch noch am Donnerstag darüber gesprochen.", "نسيتِ؟ | لقد تحدّثنا عن ذلك يوم الخميس فقط."],
    ["B", "Ja, und das macht es noch schlimmer. | Meine Woche war sehr chaotisch, aber das ist keine Entschuldigung. | Ich verstehe, dass du enttäuscht bist.", "نعم، وهذا يجعل الأمر أسوأ. | كان أسبوعي فوضوياً جداً، لكن هذا ليس عذراً. | أفهم أنكِ خائبة الأمل."],
    ["A", "Ich war vor allem traurig. | Ich dachte, du hast keine Lust auf meine Freunde.", "كنت حزينة قبل كل شيء. | ظننت أنه ليس لديكِ رغبة في لقاء أصدقائي."],
    ["B", "Nein, auf keinen Fall! | Ich hatte mich sehr auf deine Feier gefreut. | Darf ich das wiedergutmachen?", "لا، أبداً! | كنت متشوّقة جداً لحفلتكِ. | هل تسمحين لي أن أعوّض ذلك؟"],
    ["A", "Wie denn?", "وكيف؟"],
    ["B", "Ich möchte dich nächste Woche zum Frühstück einladen, in dem Café am Großen Markt, das du so magst. | Nur wir zwei, und ich bezahle.", "أريد أن أدعوكِ الأسبوع القادم إلى الفطور، في المقهى عند الساحة الكبرى الذي تحبّينه كثيراً. | نحن الاثنتين فقط، وأنا أدفع."],
    ["A", "Hm, das klingt gut.", "همم، هذا يبدو جيداً."],
    ["B", "Und dein Geschenk habe ich auch noch. | Das bringe ich dann mit.", "وهديّتكِ ما زالت عندي. | سأحضرها معي عندها."],
    ["A", "Okay, Maryam. | Ich nehme deine Entschuldigung an. | Danke, dass du so ehrlich bist.", "حسناً يا مريم. | أقبل اعتذاركِ. | شكراً لأنكِ صريحة إلى هذا الحد."],
    ["B", "Danke, dass du mir nicht mehr böse bist. | Ab jetzt trage ich wichtige Termine sofort in mein Handy ein, mit Erinnerung!", "شكراً لأنكِ لم تعودي غاضبة منّي. | من الآن سأسجّل المواعيد المهمّة فوراً في هاتفي، مع تذكير!"],
    ["A", "Gute Idee. | Dann bis nächste Woche, und ich freue mich auf das Frühstück.", "فكرة جيدة. | إذن إلى اللقاء الأسبوع القادم، وأنا متشوّقة للفطور."]
  ],
  phrases: [
    ["Ich möchte mich bei dir entschuldigen", "أريد أن أعتذر منك"],
    ["Es tut mir wirklich leid, dass …", "أنا آسف حقاً لأن …"],
    ["Das war nicht in Ordnung von mir", "كان هذا تصرّفاً غير لائق منّي"],
    ["Ich will keine Ausrede suchen", "لا أريد أن أبحث عن عذر"],
    ["Das ist keine Entschuldigung", "هذا ليس عذراً"],
    ["Ich verstehe, dass du enttäuscht bist", "أفهم أنك خائب الأمل"],
    ["Darf ich das wiedergutmachen?", "هل تسمح لي أن أعوّض ذلك؟"],
    ["Ich nehme deine Entschuldigung an", "أقبل اعتذارك"],
    ["Bist du mir noch böse?", "هل ما زلت غاضباً منّي؟"]
  ],
  vocab: [
    ["sich entschuldigen", "يعتذر"],
    ["die Entschuldigung, -en", "الاعتذار / العذر"],
    ["die Ausrede, -n", "الحجّة / العذر (غير الحقيقي)"],
    ["enttäuscht", "خائب الأمل"],
    ["wiedergutmachen", "يعوّض / يصلح الخطأ"],
    ["annehmen", "يقبل"],
    ["böse sein (auf + Akk.)", "يكون غاضباً من"],
    ["die Erinnerung, -en", "التذكير"]
  ],
  tip: "الاعتذار الجيد بالألمانية له أربع خطوات: 1) اعترف بالخطأ بوضوح («Das war nicht in Ordnung von mir»). 2) لا تبحث عن أعذار طويلة. 3) أظهر أنك تفهم مشاعر الآخر («Ich verstehe, dass du enttäuscht bist»). 4) اعرض تعويضاً («Darf ich das wiedergutmachen?»). والألمان يقدّرون الصراحة كثيراً، فجملة «Ich habe es einfach vergessen» أفضل من قصة غير صحيحة.",
  quiz: [
    { q: "Warum ruft Maryam an?", qa: "لماذا تتصل مريم؟", o: ["Sie möchte ein Rezept", "Sie möchte sich entschuldigen", "Sie hat Geburtstag"], a: 1, e: "«weil ich mich bei dir entschuldigen möchte»." },
    { q: "Warum ist Maryam nicht gekommen?", qa: "لماذا لم تأتِ مريم؟", o: ["Sie war krank", "Sie hat es einfach vergessen", "Ihr Auto war kaputt"], a: 1, e: "«Ich habe es ehrlich gesagt einfach vergessen»." },
    { q: "Wie möchte Maryam es wiedergutmachen?", qa: "كيف تريد مريم أن تعوّض؟", o: ["Mit Blumen", "Mit einer Einladung zum Frühstück", "Mit Geld"], a: 1, e: "هذا ما اقترحته." },
    { q: "Was macht Maryam ab jetzt mit wichtigen Terminen?", qa: "ماذا تفعل مريم من الآن بالمواعيد المهمّة؟", o: ["Sie schreibt sie auf Papier", "Sie trägt sie sofort ins Handy ein, mit Erinnerung", "Sie fragt ihren Mann"], a: 1, e: "هذا ما وعدت به." },
    { q: "Ergänzen Sie: „Ich nehme deine Entschuldigung …“", qa: "أكمل", t: 1, a: ["an"], s: "an", e: "«eine Entschuldigung annehmen» = يقبل اعتذاراً." }
  ]
},
{
  id: "top75", col: "top", level: 2, topic: "komplimente",
  title: "Ein Kompliment bei der Arbeit – und wie man es annimmt", title_ar: "مجاملة في العمل — وكيف تتقبّلها",
  setting_ar: "السيدة لينا عرضت في اجتماع الفريق خطّة جديدة لتنظيم المستودع. بعد الاجتماع تمدحها رئيستها، والسيدة لينا تتعلّم كيف تتقبّل المديح على الطريقة الألمانية، وكيف تمدح زميلاً بشكل مناسب.",
  speakers: { A: { name: "Frau Berger", role: "رئيسة الفريق", g: "f" }, B: { name: "Frau Lina", role: "موظفة", g: "f" } },
  lines: [
    ["A", "Frau Lina, haben Sie einen Moment? | Ich wollte Ihnen noch sagen: | Ihre Präsentation heute war wirklich sehr gut.", "سيدة لينا، هل عندكِ لحظة؟ | أردت أن أقول لكِ: | عرضكِ اليوم كان جيداً جداً حقاً."],
    ["B", "Oh, ach, das war doch nichts Besonderes. | Ich habe nur ein paar Ideen gesammelt.", "أوه، لم يكن شيئاً مميّزاً. | جمعت فقط بعض الأفكار."],
    ["A", "Doch, doch! | Ihr Plan für das Lager ist klar und praktisch. | Und Sie haben sehr ruhig und verständlich gesprochen.", "بل كان كذلك! | خطّتكِ للمستودع واضحة وعملية. | وتكلّمتِ بهدوء كبير وبشكل مفهوم."],
    ["B", "Bei uns sagt man aus Bescheidenheit oft, dass es nichts war. | Aber in Deutschland sagt man einfach „Danke“, oder?", "عندنا يقول الناس غالباً من باب التواضع إن الأمر لم يكن شيئاً. | لكن في ألمانيا يقول الناس ببساطة «شكراً»، أليس كذلك؟"],
    ["A", "Genau. | Wenn Sie sagen, dass es nichts war, denkt Ihr Gegenüber vielleicht, dass Sie das Kompliment nicht ernst nehmen.", "بالضبط. | إذا قلتِ إن الأمر لم يكن شيئاً، فقد يظنّ الشخص المقابل أنكِ لا تأخذين المديح بجدّية."],
    ["B", "Dann versuche ich es noch einmal: | Vielen Dank, das freut mich sehr! | Ich habe mir auch viel Mühe gegeben.", "إذن سأحاول مرة أخرى: | شكراً جزيلاً، هذا يسعدني كثيراً! | وقد بذلت فعلاً جهداً كبيراً."],
    ["A", "Perfekt! | So macht man das.", "ممتاز! | هكذا يُفعل ذلك."],
    ["B", "Darf ich Sie auch etwas fragen? | Herr Klein aus dem Einkauf hat mir sehr geholfen. | Wie kann ich ihm ein Kompliment machen, ohne dass es komisch klingt?", "هل أستطيع أن أسألكِ شيئاً أيضاً؟ | السيد كلاين من قسم المشتريات ساعدني كثيراً. | كيف أستطيع أن أمدحه دون أن يبدو الأمر غريباً؟"],
    ["A", "Am besten loben Sie konkret, was er gemacht hat. | Zum Beispiel: „Danke für Ihre Zahlen, die waren eine große Hilfe.“", "الأفضل أن تمدحي بشكل محدّد ما فعله. | مثلاً: «شكراً على أرقامك، كانت مساعدة كبيرة»."],
    ["B", "Und Komplimente über das Aussehen? | Bei uns sagt man auch unter Kollegen: „Du siehst heute schön aus.“", "وماذا عن المجاملات حول المظهر؟ | عندنا يقول الناس بين الزملاء أيضاً: «تبدو جميلاً اليوم»."],
    ["A", "Da wäre ich bei der Arbeit vorsichtig. | Über eine neue Brille oder eine schöne Jacke freuen sich viele. | Aber Kommentare über Körper oder Gewicht sind tabu.", "في العمل كنت سأكون حذرة. | كثيرون يفرحون بمديح نظّارة جديدة أو جاكيت جميلة. | لكن التعليقات على الجسم أو الوزن ممنوعة تماماً."],
    ["B", "Gut zu wissen. | Ich lobe also lieber die Arbeit als das Aussehen.", "من الجيد معرفة ذلك. | إذن الأفضل أن أمدح العمل لا المظهر."],
    ["A", "Genau. | Und bei Ihnen kann ich das ja auch: | Ihre Arbeit im Lager ist ein großer Gewinn für unser Team.", "بالضبط. | وأنا أستطيع ذلك معكِ أيضاً: | عملكِ في المستودع مكسب كبير لفريقنا."],
    ["B", "Vielen Dank, Frau Berger. | Das motiviert mich sehr.", "شكراً جزيلاً يا سيدة برغر. | هذا يحفّزني كثيراً."]
  ],
  phrases: [
    ["Haben Sie einen Moment?", "هل عندك لحظة؟"],
    ["Das war doch nichts Besonderes", "لم يكن شيئاً مميّزاً"],
    ["Doch, doch!", "بل كان كذلك!"],
    ["das Kompliment ernst nehmen", "يأخذ المديح بجدّية"],
    ["Vielen Dank, das freut mich sehr!", "شكراً جزيلاً، هذا يسعدني كثيراً!"],
    ["Ich habe mir viel Mühe gegeben", "بذلت جهداً كبيراً"],
    ["konkret loben", "يمدح بشكل محدّد"],
    ["Da wäre ich vorsichtig", "كنت سأكون حذراً في ذلك"],
    ["Das ist tabu", "هذا ممنوع / من المحرّمات"],
    ["Das motiviert mich sehr", "هذا يحفّزني كثيراً"]
  ],
  vocab: [
    ["die Präsentation, -en", "العرض التقديمي"],
    ["das Kompliment, -e", "المديح / المجاملة"],
    ["die Bescheidenheit", "التواضع"],
    ["das Gegenüber", "الشخص المقابل"],
    ["loben", "يمدح"],
    ["konkret", "محدّد / ملموس"],
    ["das Aussehen", "المظهر"],
    ["das Gewicht", "الوزن"],
    ["tabu", "ممنوع اجتماعياً"],
    ["der Gewinn", "المكسب"]
  ],
  tip: "في ألمانيا يُتقبَّل المديح بشكر بسيط: «Danke, das freut mich!». أمّا رفض المديح من باب التواضع («Das war nichts») فقد يُفهم كأنك لا تأخذ كلام الآخر بجدّية. في العمل امدح العمل والأفكار بشكل محدّد، وكن حذراً مع مديح المظهر، وتجنّب تماماً التعليقات على الجسم أو الوزن.",
  quiz: [
    { q: "Wofür lobt Frau Berger Lina?", qa: "على ماذا تمدح السيدة برغر لينا؟", o: ["Für ihre Kleidung", "Für ihre Präsentation", "Für ihre Pünktlichkeit"], a: 1, e: "«Ihre Präsentation heute war wirklich sehr gut»." },
    { q: "Wie reagiert Lina zuerst?", qa: "كيف تردّ لينا في البداية؟", o: ["Sie sagt einfach Danke", "Sie sagt, es war nichts Besonderes", "Sie lacht nur"], a: 1, e: "«das war doch nichts Besonderes»." },
    { q: "Wie soll Lina Herrn Klein loben?", qa: "كيف تمدح لينا السيد كلاين؟", o: ["Über sein Aussehen", "Konkret für seine Hilfe", "Gar nicht"], a: 1, e: "«loben Sie konkret, was er gemacht hat»." },
    { q: "Was ist bei Komplimenten bei der Arbeit tabu?", qa: "ما الممنوع في المجاملات في العمل؟", o: ["Lob für gute Arbeit", "Kommentare über Körper oder Gewicht", "Danke sagen"], a: 1, e: "هذا ما قالته." },
    { q: "Ergänzen Sie: „Vielen Dank, das … mich sehr!“", qa: "أكمل", t: 1, a: ["freut"], s: "freut", e: "«Das freut mich sehr» = هذا يسعدني كثيراً." }
  ]
},
{
  id: "top76", col: "top", level: 1, topic: "digital",
  title: "Etwas über Kleinanzeigen kaufen und abholen", title_ar: "شراء واستلام غرض عبر إعلانات Kleinanzeigen",
  setting_ar: "السيد رامي وجد كرسي مكتب مستعملاً على موقع Kleinanzeigen، ويصل إلى بيت البائع لمعاينته ودفع ثمنه نقداً.",
  speakers: { A: { name: "Verkäufer", role: "بائع على Kleinanzeigen", g: "m" }, B: { name: "Rami", role: "مشترٍ", g: "m" } },
  lines: [
    ["B", "Guten Tag! | Ich bin Rami — wir haben wegen des Schreibtischstuhls auf Kleinanzeigen geschrieben.", "نهارك سعيد! | أنا رامي — تواصلنا بخصوص كرسي المكتب على موقع Kleinanzeigen."],
    ["A", "Hallo, Rami! | Schön, dass du pünktlich bist. | Komm kurz in den Flur, hier steht der Stuhl schon bereit.", "مرحباً يا رامي! | جميل أنك جئتَ في الموعد. | تفضّل لحظة إلى الممر، ها هو الكرسي جاهز هنا."],
    ["B", "Danke! | Er sieht wirklich noch sehr gepflegt aus. | Darf ich ihn kurz ausprobieren?", "شكراً! | يبدو بالفعل بحالة ممتازة ومعتنى به جداً. | هل يُسمح لي بتجربته سريعاً؟"],
    ["A", "Klar, setz dich ruhig drauf und teste die Höhenverstellung und die Rollen.", "طبعاً، اجلس عليه بهدوء وجرّب تعديل الارتفاع والعجلات."],
    ["B", "Alles funktioniert einwandfrei, nur an der rechten Armlehne ist ein kleiner Kratzer.", "كل شيء يعمل بلا أي مشكلة، فقط على مسند الذراع الأيمن هناك خدش صغير."],
    ["A", "Ja, genau, den hatte ich auch auf dem dritten Foto gezeigt. | Deswegen habe ich ihn für fünfundvierzig Euro VB reingestellt.", "نعم، بالضبط، كنتُ قد أظهرتُه أيضاً في الصورة الثالثة. | ولهذا عرضتُه بخمسة وأربعين يورو قابلاً للتفاوض (VB)."],
    ["B", "Wären vierzig Euro für dich in Ordnung? | Ich habe es genau passend bar dabei.", "هل أربعون يورو مناسبة لك؟ | معي المبلغ نقداً بالضبط."],
    ["A", "Vierzig Euro ist fair, einverstanden!", "أربعون يورو مبلغ عادل، موافق!"],
    ["B", "Super, hier bitte — zweimal zwanzig Euro. | Vielen Dank!", "رائع، تفضّل — ورقتان من فئة عشرين يورو. | شكراً جزيلاً!"],
    ["A", "Danke dir auch! | Passt der Stuhl in dein Auto? | Wenn du willst, helfe ich kurz beim Tragen.", "شكراً لك أيضاً! | هل يتّسع الكرسي في سيارتك؟ | إذا أردت، أساعدك سريعاً في حمله."],
    ["B", "Das ist sehr nett, aber er ist nicht schwer — ich schaffe das allein. | Schönes Wochenende!", "هذا لطيف جداً، لكنه ليس ثقيلاً — أستطيع حمله وحدي. | عطلة نهاية أسبوع سعيدة!"]
  ],
  phrases: [
    ["sehr gepflegt aussehen", "يبدو بحالة ممتازة ومعتنى به"],
    ["einwandfrei funktionieren", "يعمل بلا أيّ عيب"],
    ["VB (Verhandlungsbasis)", "السعر قابل للتفاوض"],
    ["es passend bar dabei haben", "معه المبلغ نقداً بالضبط"],
    ["beim Tragen helfen", "يساعد في الحمل"],
    ["ein kleiner Kratzer", "خدش صغير"]
  ],
  vocab: [
    ["der Schreibtischstuhl, -¨e", "كرسي المكتب"],
    ["gepflegt", "معتنى به / بحالة جيدة"],
    ["die Höhenverstellung", "تعديل الارتفاع"],
    ["der Kratzer, -", "الخدش"],
    ["die Verhandlungsbasis (VB)", "قابل للتفاوض"],
    ["passend", "بالضبط (بدون باقي)"]
  ],
  tip: "في إعلانات «Kleinanzeigen» في ألمانيا: «VB» تعني قابل للتفاوض، و«Festpreis» تعني سعر ثابت، و«Nur Abholung» تعني استلام شخصي فقط. عند الشراء من غرباء، أفضل وأأمن طريقة هي المعاينة الشخصية والدفع نقداً عند الاستلام.",
  quiz: [
    { q: "Was steht in der Anzeige hinter 45 Euro?", qa: "ماذا كان مكتوباً بجانب 45 يورو في الإعلان؟", o: ["Kostenlos", "VB (Verhandlungsbasis)", "Festpreis"], a: 1, e: "يعني أن السعر قابل للتفاوض." },
    { q: "Auf welchen Preis einigen sich beide?", qa: "على أيّ سعر اتفق الاثنان؟", o: ["Fünfzig Euro", "Vierzig Euro", "Zwanzig Euro"], a: 1, e: "أربعون يورو نقداً." },
    { q: "Welchen kleinen Mangel bemerkt Rami?", qa: "ما العيب الصغير الذي يلاحظه رامي؟", o: ["Eine Rolle fehlt", "Ein kleiner Kratzer an der rechten Armlehne", "Der Stuhl ist kaputt"], a: 1, e: "خدش صغير على مسند الذراع الأيمن." },
    { q: "Ergänzen Sie: „Ich habe es genau passend … dabei.“", qa: "أكمل", t: 1, a: ["bar"], s: "bar", e: "«bar» = نقداً." }
  ]
},
{
  id: "top77", col: "top", level: 2, topic: "digital",
  title: "Online-Betrug: Verdächtige SMS von der Bank melden", title_ar: "احتيال إلكتروني: الإبلاغ عن رسالة مشبوهة باسم البنك",
  setting_ar: "السيدة سمر وصلتها رسالة نصية مشبوهة تدّعي أنها من بنكها وتطلب الضغط على رابط لتحديث بياناتها، فتتصل فوراً برقم البنك الرسمي للتحقق.",
  speakers: { A: { name: "Bankmitarbeiterin", role: "موظفة خدمة العملاء في البنك", g: "f" }, B: { name: "Samar", role: "عميلة في البنك", g: "f" } },
  lines: [
    ["A", "Sparkasse Kundenservice, guten Tag! | Wie kann ich Ihnen helfen?", "خدمة عملاء شباركاسه، نهاركِ سعيد! | كيف يمكنني مساعدتكِ؟"],
    ["B", "Guten Tag! | Ich habe gerade eine komische SMS bekommen, angeblich von meiner Bank. | Dort steht, mein Online-Banking wird gesperrt, wenn ich nicht sofort auf einen Link klicke.", "نهاركِ سعيد! | وصلتني للتوّ رسالة SMS غريبة، يُزعَم أنها من بنكي. | مكتوب فيها أن حسابي الإلكتروني سيُغلق إذا لم أضغط فوراً على رابط."],
    ["A", "Gut, dass Sie uns direkt anrufen! | Haben Sie schon auf den Link geklickt oder eine TAN eingegeben?", "جيد أنكِ تتصلين بنا مباشرة! | هل ضغطتِ بالفعل على الرابط أو أدخلتِ رمز تأكيد (TAN)؟"],
    ["B", "Nein, zum Glück nicht! | Die Internetadresse sah irgendwie merkwürdig aus, deshalb war ich misstrauisch.", "لا، لحسن الحظ لم أفعل! | عنوان الموقع بدا غريباً نوعاً ما، ولذلك شككتُ في الأمر."],
    ["A", "Sie haben genau richtig gehandelt! | Das ist ein klassischer Phishing-Versuch. | Wir schicken niemals SMS mit einem Link, über den Sie Passwörter oder TANs eingeben sollen.", "لقد تصرّفتِ بشكل صحيح تماماً! | هذه محاولة تصيّد احتيالي (Phishing) كلاسيكية. | نحن لا نرسل أبداً رسائل SMS فيها رابط لتدخلي عبره كلمات مرور أو رموز TAN."],
    ["B", "Was soll ich jetzt mit der SMS machen?", "ماذا أفعل الآن بالرسالة النصية؟"],
    ["A", "Löschen Sie die Nachricht am besten sofort und blockieren Sie die Absendernummer. | Sie können uns die Nachricht auch an unsere Phishing-Meldeadresse weiterleiten.", "من الأفضل أن تحذفي الرسالة فوراً وتحظري رقم المرسل. | يمكنكِ أيضاً تحويل الرسالة إلى عنوان الإبلاغ عن التصيّد الخاص بنا."],
    ["B", "Und was wäre, wenn jemand aus Versehen doch seine Daten eingegeben hätte?", "وماذا لو أن شخصاً أدخل بياناته بالخطأ فعلاً؟"],
    ["A", "Dann muss man sofort das Online-Banking und die Karte sperren lassen — rund um die Uhr über den Sperr-Notruf 116 116 — und Anzeige bei der Polizei erstatten.", "عندها يجب إيقاف الحساب الإلكتروني والبطاقة فوراً — على مدار الساعة عبر رقم الإيقاف الطارئ 116 116 — وتقديم بلاغ لدى الشرطة."],
    ["B", "Diese Nummer speichere ich mir gleich ab. | Vielen Dank für Ihre schnelle Hilfe!", "سأحفظ هذا الرقم عندي فوراً. | شكراً جزيلاً على مساعدتكِ السريعة!"]
  ],
  phrases: [
    ["auf einen Link klicken", "يضغط على رابط"],
    ["misstrauisch sein", "يشكّ / يكون حذراً"],
    ["ein klassischer Phishing-Versuch", "محاولة تصيّد احتيالي كلاسيكية"],
    ["die Absendernummer blockieren", "يحظر رقم المرسل"],
    ["die Karte sperren lassen", "يوقف (يجمّد) البطاقة"],
    ["rund um die Uhr", "على مدار الساعة (24 ساعة)"]
  ],
  vocab: [
    ["der Betrug", "الاحتيال / النصب"],
    ["verdächtig", "مشبوه"],
    ["misstrauisch", "متشكّك / حذر"],
    ["das Phishing", "التصيّد الإلكتروني (سرقة البيانات)"],
    ["sperren", "يوقف / يحظر / يجمّد"],
    ["der Sperr-Notruf", "رقم الطوارئ لإيقاف البطاقات"]
  ],
  tip: "في ألمانيا تنتشر رسائل SMS وإيميلات مزيفة باسم البنوك وDHL وFinanzamt. القاعدة الذهبية: لا تضغط على أي رابط في رسالة تهددك بإغلاق الحساب، وافتح تطبيق البنك الرسمي بنفسك أو اتصل بالرقم المطبوع خلف بطاقتك. والرقم المجاني لإيقاف البطاقات في ألمانيا هو 116 116.",
  quiz: [
    { q: "Was stand in der verdächtigen SMS?", qa: "ماذا كان مكتوباً في الرسالة المشبوهة؟", o: ["Dass sie Geld gewonnen hat", "Dass ihr Online-Banking gesperrt wird, wenn sie nicht auf einen Link klickt", "Dass die Filiale umzieht"], a: 1, e: "تهديد بإغلاق الحساب الإلكتروني للضغط على رابط." },
    { q: "Hat Frau Samar auf den Link geklickt?", qa: "هل ضغطت السيدة سمر على الرابط؟", o: ["Ja, zweimal", "Nein, zum Glück nicht", "Sie hat ihre PIN geschickt"], a: 1, e: "لم تضغط لأنها شكّت في العنوان." },
    { q: "Welche Nummer hilft rund um die Uhr beim Kartensperren?", qa: "ما الرقم الذي يساعد على مدار الساعة في إيقاف البطاقات؟", o: ["115", "116 116", "11880"], a: 1, e: "رقم الطوارئ لإيقاف البطاقات في ألمانيا." },
    { q: "Ergänzen Sie: „Das ist ein klassischer … .“", qa: "أكمل", t: 1, a: ["phishing-versuch"], s: "Phishing-Versuch", e: "«Phishing-Versuch» = محاولة تصيّد احتيالي." }
  ]
},
{
  id: "top78", col: "top", level: 1, topic: "digital",
  title: "Ein Paket an der Packstation abholen", title_ar: "استلام طرد من خزانة الطرود (Packstation)",
  setting_ar: "السيد عدنان يقف لأول مرة أمام خزانة طرود DHL (Packstation) ويحتاج مساعدة صغيرة من سيدة تقف بجانبه لفتح الخزانة بالتطبيق.",
  speakers: { A: { name: "Passantin", role: "سيدة تستخدم الخزانة", g: "f" }, B: { name: "Adnan", role: "مستلم طرد", g: "m" } },
  lines: [
    ["B", "Entschuldigung, kennen Sie sich mit dieser Packstation aus? | Ich benutze sie heute zum ersten Mal und finde hier gar keinen Bildschirm.", "عفواً، هل تعرفين كيف تعمل خزانة الطرود هذه؟ | أستخدمها اليوم لأول مرة ولا أجد هنا أيّ شاشة أصلاً."],
    ["A", "Hallo! | Ja, kein Problem — das ist eine neuere Packstation, die funktioniert nur über die DHL-App und Bluetooth.", "مرحباً! | نعم، لا مشكلة — هذه خزانة طرود أحدث، وتعمل فقط عبر تطبيق DHL والبلوتوث."],
    ["B", "Ach so! | Die App habe ich schon installiert, und ich habe auch eine Abholbenachrichtigung per E-Mail bekommen.", "آه هكذا! | التطبيق ثبّتُّه بالفعل، ووصلني أيضاً إشعار استلام عبر البريد الإلكتروني."],
    ["A", "Super! | Dann schalten Sie zuerst Bluetooth und den Standort auf Ihrem Handy ein.", "رائع! | إذن شغّل أولاً البلوتوث والموقع (GPS) على هاتفك."],
    ["B", "Beides ist jetzt an. | Und wie geht es weiter?", "كلاهما مشغّل الآن. | وكيف أتابع؟"],
    ["A", "Öffnen Sie in der App Ihre Sendung und tippen Sie auf „Fach öffnen“. | Das Handy verbindet sich dann automatisch mit der Station.", "افتح شحنتك في التطبيق واضغط على «فتح الدرج» (Fach öffnen). | سيتّصل الهاتف عندها تلقائياً بالمحطة."],
    ["B", "Oh, es piept — und da links ist gerade ein Fach aufgesprungen!", "أوه، يصدر صوتاً — وهناك على اليسار انفتح درج للتوّ!"],
    ["A", "Genau das ist Ihres! | Nehmen Sie Ihr Paket heraus und drücken Sie die Tür danach wieder fest zu.", "هذا هو درْجك بالضبط! | أخرج طردك وأغلق الباب بعدها بقوة مرة أخرى."],
    ["B", "Wie viele Tage bleibt ein Paket eigentlich in der Packstation, wenn man mal keine Zeit hat?", "كم يوماً يبقى الطرد عادةً في خزانة الطرود إذا لم يكن لدى الشخص وقت؟"],
    ["A", "Meistens sieben Kalendertage — das genaue Datum steht aber immer direkt in der App.", "غالباً سبعة أيام تقويمية — لكن التاريخ الدقيق مكتوب دائماً مباشرة في التطبيق."],
    ["B", "Super, das war ja total einfach! | Vielen Dank für Ihre freundliche Hilfe!", "رائع، كان ذلك سهلاً للغاية! | شكراً جزيلاً على مساعدتكِ اللطيفة!"]
  ],
  phrases: [
    ["sich mit etwas auskennen", "يعرف كيف يعمل شيء ما"],
    ["zum ersten Mal benutzen", "يستخدمه لأول مرة"],
    ["Bluetooth und Standort einschalten", "يشغّل البلوتوث والموقع"],
    ["auf „Fach öffnen“ tippen", "يضغط على «فتح الدرج»"],
    ["die Tür fest zudrücken", "يغلق الباب بإحكام"],
    ["die Abholbenachrichtigung", "إشعار الاستلام"]
  ],
  vocab: [
    ["die Packstation, -en", "خزانة الطرود الآلية"],
    ["der Bildschirm, -e", "الشاشة"],
    ["der Standort", "الموقع الجغرافي (GPS)"],
    ["die Sendung, -en", "الشحنة / الطرد"],
    ["das Fach, -¨er", "الدرج / الخزانة الصغيرة"],
    ["aufspringen", "ينفتح فجأة (الباب/الدرج)"]
  ],
  tip: "الخزانات الحديثة في ألمانيا (App-gesteuerte Packstation) لا تحتوي على شاشة أو لوحة مفاتيح، وتحتاج فقط إلى تطبيق DHL مع تشغيل البلوتوث والموقع. تذكّر دائماً إغلاق باب الدرج جيداً بعد أخذ الطرد.",
  quiz: [
    { q: "Warum findet Herr Adnan keinen Bildschirm an der Packstation?", qa: "لماذا لا يجد السيد عدنان شاشة على خزانة الطرود؟", o: ["Der Bildschirm ist kaputt", "Diese neuere Packstation funktioniert nur über App und Bluetooth", "Es ist ein Briefkasten"], a: 1, e: "لأنها من النوع الحديث الذي يعمل بالتطبيق والبلوتوث فقط." },
    { q: "Was muss er auf dem Handy einschalten?", qa: "ماذا يجب أن يشغّل على هاتفه؟", o: ["Die Taschenlampe", "Bluetooth und den Standort", "Den Flugmodus"], a: 1, e: "البلوتوث وتحديد الموقع." },
    { q: "Was muss er tun, nachdem er das Paket herausgenommen hat?", qa: "ماذا يجب أن يفعل بعد إخراج الطرد؟", o: ["Die Tür offen lassen", "Die Tür wieder fest zudrücken", "Die Polizei rufen"], a: 1, e: "إغلاق باب الدرج بإحكام." },
    { q: "Ergänzen Sie: „Da links ist gerade ein … aufgesprungen!“", qa: "أكمل", t: 1, a: ["fach"], s: "Fach", e: "«Fach» = الدرج / الخزانة الصغيرة." }
  ]
},
{
  id: "top79", col: "top", level: 2, topic: "digital",
  title: "Internet-Anschluss in der neuen Wohnung einrichten", title_ar: "توصيل الإنترنت المنزلي في الشقة الجديدة",
  setting_ar: "السيد إياد انتقل إلى شقة جديدة ويتصل بشركة الإنترنت ليطلب نقل خط الإنترنت (Umzug) ومعرفة إن كان يحتاج إلى فني.",
  speakers: { A: { name: "Berater", role: "موظف خدمة العملاء بشركة الإنترنت", g: "m" }, B: { name: "Iyad", role: "عميل", g: "m" } },
  lines: [
    ["A", "Kundenservice, mein Name ist Schuster, guten Tag!", "خدمة العملاء، اسمي شوستر، نهارك سعيد!"],
    ["B", "Guten Tag, Herr Schuster! | Ich ziehe nächsten Monat um und möchte meinen Internetvertrag an die neue Adresse mitnehmen.", "نهارك سعيد يا سيد شوستر! | سأنتقل الشهر القادم وأريد نقل عقد الإنترنت الخاص بي إلى العنوان الجديد."],
    ["A", "Gern! | Geben Sie mir bitte die neue Straße, Hausnummer und Postleitzahl, dann prüfe ich sofort die Verfügbarkeit.", "بكل سرور! | أعطني من فضلك اسم الشارع الجديد ورقم المبنى والرمز البريدي، فأفحص التوفّر فوراً."],
    ["B", "Gartenstraße 18 in 46483 Wesel, zweiter Stock links.", "شارع غارتن 18 في 46483 فيزل، الطابق الثاني يسار."],
    ["A", "Moment… ja, dort ist Ihr bisheriger DSL-Tarif mit 100 Mbit verfügbar, und sogar Glasfaser liegt schon im Haus.", "لحظة… نعم، باقتك الحالية DSL بسرعة 100 ميغابت متوفّرة هناك، بل وحتى الألياف الضوئية (Glasfaser) واصلة بالفعل إلى المبنى."],
    ["B", "Super! | Kann ich meinen bisherigen Router weiterverwenden?", "رائع! | هل أستطيع الاستمرار في استخدام جهاز الراوتر الحالي الخاص بي؟"],
    ["A", "Wenn Sie bei Ihrem DSL-Tarif bleiben, ja — einfach in die TAE-Dose stecken. | Brauchen wir einen Technikertermin? | Wissen Sie den Namen des Vormieters?", "إذا بقيتَ على باقة DSL، فنعم — فقط توصلُه في مقبس الهاتف (TAE-Dose). | هل نحتاج إلى موعد فني؟ | هل تعرف اسم المستأجر السابق؟"],
    ["B", "Ja, der Vormieter hieß Herr Brandt. | Warum ist das wichtig?", "نعم، المستأجر السابق كان اسمه السيد براندت. | لماذا هذا مهم؟"],
    ["A", "Mit dem Namen des Vormieters können wir die Leitung oft aus der Ferne umschalten, dann muss gar kein Techniker kommen.", "بمعرفة اسم المستأجر السابق نستطيع غالباً تحويل الخط عن بُعد، فلا يضطرّ أي فني للحضور."],
    ["B", "Das spart viel Warterei! | Und ab welchem Tag habe ich dort Internet?", "هذا يوفّر الكثير من الانتظار! | وابتداءً من أيّ يوم سيكون عندي إنترنت هناك؟"],
    ["A", "Wenn Sie den Umzug heute anmelden, schalten wir den Anschluss pünktlich zum ersten des Monats frei. | Sie bekommen den genauen Termin per E-Mail.", "إذا سجّلتَ الانتقال اليوم، نُفعّل الخط في موعده في الأول من الشهر. | ستتلقّى الموعد الدقيق عبر البريد الإلكتروني."]
  ],
  phrases: [
    ["den Vertrag mitnehmen", "ينقل العقد (معه للعنوان الجديد)"],
    ["die Verfügbarkeit prüfen", "يفحص توفّر الخدمة"],
    ["den Router weiterverwenden", "يستمرّ في استخدام الراوتر نفسه"],
    ["aus der Ferne umschalten", "يحوّل الخط عن بُعد"],
    ["den Anschluss freischalten", "يُفعّل خط الإنترنت"],
    ["das spart viel Warterei", "هذا يوفّر الكثير من الانتظار"]
  ],
  vocab: [
    ["die Verfügbarkeit", "التوفّر / إمكانية التوصيل"],
    ["die Glasfaser", "الألياف الضوئية (إنترنت فائق السرعة)"],
    ["der Router, -", "جهاز الراوتر"],
    ["der Vormieter, -", "المستأجر السابق"],
    ["die Leitung, -en", "خط الاتصال / الكابل"],
    ["freischalten", "يُفعّل (خدمة/خطاً)"]
  ],
  tip: "أبلغ شركة الإنترنت بانتقالك (Umzug melden) قبل الانتقال بـ4 إلى 6 أسابيع حتى لا تبقى بلا إنترنت في الشقة الجديدة. ومعرفة اسم «Vormieter» (المستأجر السابق) تختصر غالباً انتظار حضور الفني!",
  quiz: [
    { q: "Was möchte Herr Iyad tun?", qa: "ماذا يريد السيد إياد أن يفعل؟", o: ["Ein Handy kaufen", "Seinen Internetvertrag an die neue Adresse mitnehmen", "Den Vertrag kündigen"], a: 1, e: "نقل عقد الإنترنت إلى الشقة الجديدة." },
    { q: "Warum fragt der Berater nach dem Namen des Vormieters?", qa: "لماذا يسأل الموظف عن اسم المستأجر السابق؟", o: ["Aus Neugier", "Damit die Leitung oft aus der Ferne umgeschaltet werden kann", "Für die Polizei"], a: 1, e: "لتحويل الخط عن بُعد دون الحاجة لفني." },
    { q: "Wann wird der Anschluss freigeschaltet?", qa: "متى يُفعَّل الخط في الشقة الجديدة؟", o: ["In einem Jahr", "Zum ersten des Monats", "Gar nicht"], a: 1, e: "في الأول من الشهر القادم." },
    { q: "Ergänzen Sie: „Mit dem Namen des … schalten wir die Leitung aus der Ferne um.“", qa: "أكمل", t: 1, a: ["vormieters"], s: "Vormieters", e: "«Vormieter» = المستأجر السابق." }
  ]
},
{
  id: "top80", col: "top", level: 1, topic: "digital",
  title: "Online-Termin beim Bürgeramt buchen und verschieben", title_ar: "حجز وتأجيل موعد إلكتروني في مكتب المواطنين",
  setting_ar: "السيد مازن يشرح لجارته السيدة فاطمة كيف تحجز موعداً إلكترونياً في مكتب المواطنين، وكيف تلغيه أو تغيّره بالرابط في البريد الإلكتروني إذا طرأ ظرف.",
  speakers: { A: { name: "Mazen", role: "جار يساعد", g: "m" }, B: { name: "Fatima", role: "جارة", g: "f" } },
  lines: [
    ["B", "Hallo, Mazen! | Du kennst dich doch gut mit Computern aus. | Ich muss meinen Ausweis verlängern, aber im Bürgerbüro geht niemand ans Telefon.", "مرحباً يا مازن! | أنت تفهم جيداً في الحواسيب. | عليّ أن أجدّد بطاقتي، لكن لا أحد يردّ على الهاتف في مكتب المواطنين."],
    ["A", "Hallo, Fatima! | Ja, heute läuft fast alles über die Online-Terminvergabe auf der Website der Stadt. | Wollen wir das kurz zusammen machen?", "مرحباً يا فاطمة! | نعم، اليوم يسير كل شيء تقريباً عبر حجز المواعيد الإلكتروني على موقع المدينة. | هل نفعله سريعاً معاً؟"],
    ["B", "Oh, das wäre super lieb! | Worauf muss ich zuerst klicken?", "أوه، هذا سيكون لطيفاً جداً! | على ماذا يجب أن أضغط أولاً؟"],
    ["A", "Zuerst wählst du das Anliegen aus — hier steht „Personalausweis beantragen“ — und dann auf „Weiter“.", "أولاً تختارين موضوع المعاملة — هنا مكتوب «طلب بطاقة شخصية» — ثم تضغطين على «التالي»."],
    ["B", "Ah, jetzt sehe ich einen Kalender! | Die grünen Tage sind noch frei, oder?", "آه، الآن أرى تقويماً! | الأيام الخضراء ما زالت متاحة، أليس كذلك؟"],
    ["A", "Genau! | Tippe einfach auf einen grünen Tag und suche dir eine Uhrzeit aus. | Danach trägst du deinen Namen und deine E-Mail-Adresse ein.", "بالضبط! | اضغطي فقط على يوم أخضر واختاري وقتاً. | وبعد ذلك تُدخلين اسمكِ وعنوان بريدكِ الإلكتروني."],
    ["B", "Fertig! | Jetzt steht hier: „Bitte bestätigen Sie den Termin über den Link in Ihrer E-Mail.“", "انتهيتُ! | الآن مكتوب هنا: «يرجى تأكيد الموعد عبر الرابط في بريدكِ الإلكتروني»."],
    ["A", "Ganz wichtig: Klicke sofort auf den Bestätigungslink in der E-Mail, sonst verfällt die Reservierung automatisch!", "مهم جداً: اضغطي فوراً على رابط التأكيد في البريد الإلكتروني، وإلا فسيُلغى الحجز تلقائياً!"],
    ["B", "Danke für die Warnung — ich habe gerade bestätigt, und jetzt habe ich eine Vorgangsnummer. | Was mache ich, wenn ich an dem Tag krank werde?", "شكراً على التنبيه — لقد أكّدتُ للتوّ، والآن عندي رقم معاملة (Vorgangsnummer). | ماذا أفعل إذا مرضتُ في ذلك اليوم؟"],
    ["A", "In derselben E-Mail ist unten ein Link zum Stornieren. | Wenn man einen Termin nicht wahrnehmen kann, sollte man ihn immer rechtzeitig absagen, damit jemand anderes ihn bekommt.", "في نفس البريد الإلكتروني يوجد في الأسفل رابط للإلغاء. | عندما لا يستطيع الشخص حضور موعد، ينبغي إلغاؤه دائماً في الوقت المناسب حتى يستفيد منه شخص آخر."],
    ["B", "Das habe ich jetzt verstanden — beim nächsten Mal schaffe ich es ganz allein!", "فهمتُ ذلك الآن — في المرة القادمة سأفعله بنفسي تماماً!"]
  ],
  phrases: [
    ["über die Online-Terminvergabe", "عبر نظام حجز المواعيد الإلكتروني"],
    ["das Anliegen auswählen", "يختار موضوع المعاملة"],
    ["auf den Bestätigungslink klicken", "يضغط على رابط التأكيد"],
    ["sonst verfällt die Reservierung", "وإلا فسيُلغى الحجز تلقائياً"],
    ["einen Termin wahrnehmen", "يحضر موعداً"],
    ["rechtzeitig stornieren / absagen", "يلغي الموعد في الوقت المناسب"]
  ],
  vocab: [
    ["die Online-Terminvergabe", "حجز المواعيد الإلكتروني"],
    ["der Kalender, -", "التقويم"],
    ["der Bestätigungslink, -s", "رابط التأكيد"],
    ["verfallen", "يسقط / يُلغى تلقائياً"],
    ["die Vorgangsnummer, -n", "رقم المعاملة / الحجز"],
    ["stornieren", "يُلغي (حجزاً/موعداً)"]
  ],
  tip: "في كثير من الدوائر الألمانية (Bürgerbüro, Ausländerbehörde, Kfz-Zulassung) يجب الضغط على رابط التأكيد في الإيميل (غالباً خلال دقائق أو ساعة) وإلا يُحذف الموعد تلقائياً. ولا تنسَ حفظ «Vorgangsnummer» لظهور رقمك على الشاشة عند الحضور!",
  quiz: [
    { q: "Was bedeuten die grünen Tage im Kalender?", qa: "ماذا تعني الأيام الخضراء في التقويم؟", o: ["Das Amt ist geschlossen", "Dort sind noch Termine frei", "Es ist ein Feiertag"], a: 1, e: "الأيام التي ما زالت فيها مواعيد متاحة." },
    { q: "Warum muss Fatima sofort auf den Bestätigungslink klicken?", qa: "لماذا يجب أن تضغط فاطمة فوراً على رابط التأكيد؟", o: ["Sonst kostet es Geld", "Sonst verfällt die Reservierung automatisch", "Sonst löscht sich ihre E-Mail"], a: 1, e: "وإلا فسيُلغى الحجز تلقائياً." },
    { q: "Wie kann man den Termin bei Krankheit wieder absagen?", qa: "كيف يمكن إلغاء الموعد عند المرض؟", o: ["Gar nicht", "Über den Link zum Stornieren in derselben E-Mail", "Per Brief"], a: 1, e: "عبر رابط الإلغاء في نفس رسالة الإيميل." },
    { q: "Ergänzen Sie: „Sonst … die Reservierung automatisch!“", qa: "أكمل", t: 1, a: ["verfällt"], s: "verfällt", e: "«verfallen» = يُلغى تلقائياً." }
  ]
},
{
  id: "top81", col: "top", level: 2, topic: "finanzen",
  title: "Konto überzogen: Gespräch mit dem Bankberater", title_ar: "تجاوز رصيد الحساب: حديث مع مستشار البنك",
  setting_ar: "السيد خالد لاحظ أن حسابه البنكي بالسالب (im Minus) وتُخصَم عليه فوائد مرتفعة، فيتحدث مع مستشار البنك لترتيب الوضع ومنع السحب على المكشوف مستقبلاً.",
  speakers: { A: { name: "Bankberater", role: "مستشار في البنك", g: "m" }, B: { name: "Khalid", role: "عميل في البنك", g: "m" } },
  lines: [
    ["B", "Guten Tag, Herr Peters! | Ich habe gesehen, dass mein Girokonto diesen Monat 250 Euro im Minus ist. | Ich möchte das sofort klären.", "نهارك سعيد يا سيد بيترس! | رأيتُ أن حسابي الجاري هذا الشهر بالسالب بمبلغ 250 يورو. | أريد أن أرتّب هذا الأمر فوراً."],
    ["A", "Guten Tag, Herr Khalid! | Gut, dass Sie direkt vorbeikommen. | Sie haben den Dispo genutzt, weil zwei Abbuchungen kurz vor Ihrem Gehalt abgebucht wurden.", "نهارك سعيد يا سيد خالد! | جيد أنك جئتَ مباشرة. | لقد استُخدم السحب على المكشوف (Dispo) لأن عمليتي سحب خُصِمتا قبل نزول راتبك بوقت قصير."],
    ["B", "Genau, das wollte ich eigentlich gar nicht! | Und beim Dispo fallen ja hohe Zinsen an, und ich möchte grundsätzlich keine Zinsen zahlen.", "بالضبط، لم أرد ذلك أصلاً! | ومع السحب على المكشوف تُفرَض فوائد مرتفعة، وأنا من حيث المبدأ لا أريد دفع فوائد أبداً."],
    ["A", "Das verstehe ich sehr gut. | Sie können Ihren Dispo komplett auf null setzen lassen oder Ihr Konto als reines Guthabenkonto führen.", "أتفهم ذلك جيداً. | يمكنك أن تجعل حدّ السحب على المكشوف صفراً بالكامل، أو تدير حسابك كحساب رصيد فقط (Guthabenkonto)."],
    ["B", "Was passiert dann, wenn einmal nicht genug Geld auf dem Konto ist?", "وماذا يحدث عندها إذا لم يكن هناك مال كافٍ في الحساب مرةً؟"],
    ["A", "Dann wird eine Lastschrift nicht ausgeführt, und es kann eine Rücklastschriftgebühr entstehen. | Deshalb hilft ein kleines Polster auf dem Konto und der richtige Abbuchungstag.", "عندها لا تُنفَّذ عملية السحب المباشر، وقد تنتج رسوم إرجاع. | لذلك يساعد وجود مبلغ احتياطي صغير في الحساب وضبط يوم السحب المناسب."],
    ["B", "Das ist ein super Tipp! | Ich zahle die 250 Euro heute bar ein, um das Konto sofort auszugleichen, und bitte setzen Sie den Dispo auf null.", "هذه نصيحة رائعة! | سأودع الـ250 يورو اليوم نقداً لتسوية الحساب فوراً، ومن فضلك اجعل حدّ السحب على المكشوف صفراً."],
    ["A", "Gern, ich bereite das Formular für die Dispo-Änderung direkt vor. | Außerdem können Sie in der Banking-App eine Push-Benachrichtigung bei jeder Abbuchung aktivieren.", "بكل سرور، أجهّز استمارة تعديل السحب على المكشوف حالاً. | وإضافةً إلى ذلك يمكنك في تطبيق البنك تفعيل إشعار فوري عند كل عملية سحب."],
    ["B", "Perfekt, so behalte ich immer den Überblick! | Vielen Dank, Herr Peters.", "ممتاز، هكذا أحتفظ دائماً بالمتابعة الواضحة! | شكراً جزيلاً يا سيد بيترس."]
  ],
  phrases: [
    ["im Minus sein", "يكون الحساب بالسالب"],
    ["den Dispo auf null setzen lassen", "يجعل حدّ السحب على المكشوف صفراً"],
    ["das Konto ausgleichen", "يسوّي الحساب (يعيده للموجب)"],
    ["ein reines Guthabenkonto", "حساب رصيد فقط (بلا سحب على المكشوف)"],
    ["eine Push-Benachrichtigung aktivieren", "يفعّل الإشعارات الفورية"],
    ["den Überblick behalten", "يظلّ ملمّاً بالوضع ومتابعاً له"]
  ],
  vocab: [
    ["überziehen (Konto)", "يتجاوز رصيد الحساب (ينزل للسالب)"],
    ["der Dispo (Dispositionskredit)", "السحب على المكشوف"],
    ["die Abbuchung, -en", "عملية الخصم من الحساب"],
    ["das Guthabenkonto, -konten", "حساب الرصيد الفعلي فقط (دون سالب)"],
    ["die Lastschrift, -en", "السحب البنكي المباشر (SEPA)"],
    ["der Überblick", "النظرة الشاملة / المتابعة"]
  ],
  tip: "كثير من الحسابات البنكية في ألمانيا يُفعَّل فيها «Dispo» تلقائياً بعد نزول الراتب، وفوائده مرتفعة جداً. يمكنك في أي وقت الطلب من البنك خطياً أو عبر التطبيق «Dispo auf 0 Euro setzen» لتجنّب الفوائد والديون.",
  quiz: [
    { q: "Warum ist Herr Khalids Konto im Minus?", qa: "لماذا حساب السيد خالد بالسالب؟", o: ["Weil er eine Reise gebucht hat", "Weil zwei Abbuchungen kurz vor dem Gehalt abgebucht wurden", "Weil die Karte gestohlen wurde"], a: 1, e: "خُصمت عمليتا سحب قبل وصول الراتب." },
    { q: "Was lässt Herr Khalid beim Bankberater ändern?", qa: "ماذا يطلب السيد خالد من مستشار البنك تعديله؟", o: ["Den Dispo erhöhen", "Den Dispo komplett auf null setzen", "Das Konto schließen"], a: 1, e: "إلغاء السحب على المكشوف وجعله صفراً." },
    { q: "Was empfiehlt der Berater in der Banking-App?", qa: "بماذا ينصح المستشار في تطبيق البنك؟", o: ["Die App zu löschen", "Eine Push-Benachrichtigung bei jeder Abbuchung zu aktivieren", "Niemals nachzuschauen"], a: 1, e: "تفعيل الإشعارات لمتابعة الحساب." },
    { q: "Ergänzen Sie: „Sie können Ihren … komplett auf null setzen lassen.“", qa: "أكمل", t: 1, a: ["dispo"], s: "Dispo", e: "«Dispo» = السحب على المكشوف." }
  ]
},
{
  id: "top82", col: "top", level: 2, topic: "finanzen",
  title: "Geld ins Ausland überweisen: Gebühren und Dauer", title_ar: "تحويل المال إلى الخارج: الرسوم والمدة",
  setting_ar: "السيد حسان يريد إرسال مبلغ مالي إلى عائلته خارج الاتحاد الأوروبي، ويستفسر في البنك عن التحويل الدولي والبيانات المطلوبة والرسوم.",
  speakers: { A: { name: "Bankberaterin", role: "موظفة في البنك", g: "f" }, B: { name: "Hassan", role: "عميل", g: "m" } },
  lines: [
    ["B", "Guten Tag! | Ich möchte meiner Familie Geld ins Ausland überweisen — außerhalb der EU. | Was brauche ich dafür?", "نهاركِ سعيد! | أريد تحويل مال لعائلتي إلى الخارج — خارج الاتحاد الأوروبي. | ماذا أحتاج من أجل ذلك؟"],
    ["A", "Guten Tag, Herr Hassan! | Für eine Auslandsüberweisung außerhalb des SEPA-Raums brauchen Sie den vollständigen Namen des Empfängers, die IBAN oder Kontonummer und den BIC- bzw. SWIFT-Code der Bank.", "نهارك سعيد يا سيد حسان! | من أجل تحويل دولي خارج منطقة SEPA تحتاج إلى الاسم الكامل للمستلم، ورقم IBAN أو رقم الحساب، ورمز BIC أو SWIFT للبنك."],
    ["B", "Ich habe alle Daten von meinem Bruder aufgeschrieben. | Wie hoch sind die Gebühren?", "كتبتُ كل البيانات من أخي. | كم تبلغ الرسوم؟"],
    ["A", "Bei einer Auslandsüberweisung gibt es verschiedene Gebührenoptionen: Sie zahlen alle Gebühren, der Empfänger zahlt sie, oder die Gebühren werden geteilt. | Ich zeige Ihnen die genaue Preistabelle.", "في التحويل الدولي توجد خيارات مختلفة للرسوم: إما أن تدفع أنت كل الرسوم، أو يدفعها المستلم، أو تُقسَم الرسوم بينكما. | سأريك جدول الأسعار الدقيق."],
    ["B", "Und wie funktioniert das mit dem Wechselkurs?", "وكيف يعمل الأمر بالنسبة لسعر الصرف؟"],
    ["A", "Der Euro-Betrag wird zum aktuellen Tageskurs umgerechnet. | Vor der Bestätigung sehen Sie immer genau, wie viel beim Empfänger ankommt.", "يُحوَّل مبلغ اليورو وفق سعر الصرف اليومي الحالي. | وقبل التأكيد ترى دائماً بدقة كم سيصل إلى المستلم."],
    ["B", "Wie lange dauert es, bis das Geld auf dem Konto dort ist?", "كم يستغرق الأمر حتى يصل المال إلى الحساب هناك؟"],
    ["A", "Außerhalb Europas dauert eine klassische Banküberweisung meistens zwei bis fünf Werktage.", "خارج أوروبا يستغرق التحويل البنكي التقليدي غالباً من يومي عمل إلى خمسة أيام عمل."],
    ["B", "Muss ich ab einem bestimmten Betrag etwas besonders melden?", "هل يجب أن أبلغ عن شيء خاص ابتداءً من مبلغ معيّن؟"],
    ["A", "Erst bei sehr hohen Beträgen gibt es die sogenannte AWV-Meldepflicht bei der Bundesbank — bei normalen Familienüberweisungen fällt das nicht an.", "فقط عند المبالغ الكبيرة جداً يوجد ما يُسمّى واجب الإبلاغ (AWV) للبنك المركزي — في التحويلات العائلية العادية لا ينطبق ذلك."],
    ["B", "Super, dann möchte ich die Überweisung jetzt gern aufgeben.", "رائع، إذن أودّ إجراء التحويل الآن بكل سرور."]
  ],
  phrases: [
    ["Geld ins Ausland überweisen", "يحوّل مالاً إلى الخارج"],
    ["außerhalb des SEPA-Raums", "خارج منطقة التحويل الأوروبي (SEPA)"],
    ["die Gebühren teilen", "يقسم الرسوم (بين المرسل والمستلم)"],
    ["zum aktuellen Tageskurs umrechnen", "يحوّل العملة بسعر الصرف اليومي"],
    ["zwei bis fünf Werktage", "يومان إلى خمسة أيام عمل"],
    ["eine Überweisung aufgeben", "يُجري / يرسل تحويلاً بنكياً"]
  ],
  vocab: [
    ["die Auslandsüberweisung, -en", "التحويل البنكي الدولي"],
    ["der Empfänger, -", "المستلم"],
    ["der Wechselkurs, -e", "سعر الصرف"],
    ["umrechnen", "يحوّل العملة / يحسب المعادل"],
    ["der Werktag, -e", "يوم العمل (عادةً الإثنين–السبت دون العطل)"],
    ["die Gebührenoption, -en", "خيار تحمّل الرسوم"]
  ],
  tip: "قبل إرسال تحويل خارج الاتحاد الأوروبي، قارن دائماً بين شيئين: «Gebühr» (الرسوم الظاهرة) و«Wechselkurs» (سعر الصرف الفعلي)، لأن الفرق في سعر الصرف قد يكون أكبر من الرسوم نفسها. وتأكّد من كتابة الاسم وIBAN/SWIFT بدقة تامة.",
  quiz: [
    { q: "Welche Daten braucht man für eine Überweisung außerhalb des SEPA-Raums?", qa: "ما البيانات المطلوبة للتحويل خارج منطقة SEPA؟", o: ["Nur die Handynummer", "Name des Empfängers, IBAN/Kontonummer und BIC/SWIFT-Code", "Nur die Adresse"], a: 1, e: "الاسم الكامل ورقم الحساب/IBAN ورمز SWIFT/BIC." },
    { q: "Wie lange dauert eine klassische Überweisung außerhalb Europas meistens?", qa: "كم يستغرق التحويل البنكي التقليدي خارج أوروبا غالباً؟", o: ["Fünf Sekunden", "Zwei bis fünf Werktage", "Zwei Monate"], a: 1, e: "من يومين إلى خمسة أيام عمل." },
    { q: "Was sieht Herr Hassan immer vor der Bestätigung?", qa: "ماذا يرى السيد حسان دائماً قبل التأكيد؟", o: ["Gar nichts", "Wie viel genau beim Empfänger ankommt", "Den Namen des Bankdirektors"], a: 1, e: "المبلغ الدقيق الذي سيصل بعد التحويل والرسوم." },
    { q: "Ergänzen Sie: „Der Betrag wird zum aktuellen Tageskurs … .“", qa: "أكمل", t: 1, a: ["umgerechnet"], s: "umgerechnet", e: "«umrechnen» = يحوّل العملة." }
  ]
},
{
  id: "top83", col: "top", level: 2, topic: "wohnung",
  title: "Wasserschaden in der Küche: Sofort den Vermieter anrufen", title_ar: "تسرّب ماء في المطبخ: الاتصال الفوري بالمؤجّر",
  setting_ar: "السيدة ياسمين تكتشف تسرّب ماء تحت مغسلة المطبخ، فتغلق الصنبور الرئيسي وتتصل فوراً بإدارة العقار (Hausverwaltung).",
  speakers: { A: { name: "Hausverwaltung", role: "موظف إدارة العقار", g: "m" }, B: { name: "Yasmin", role: "مستأجرة", g: "f" } },
  lines: [
    ["A", "Hausverwaltung Meier, guten Tag!", "إدارة العقارات ماير، نهاركِ سعيد!"],
    ["B", "Guten Tag, hier ist Yasmin Al-Ali aus der Lindenstraße 12, dritter Stock! | Ich habe einen akuten Wasserschaden in der Küche — unter der Spüle läuft Wasser aus einem Rohr!", "نهارك سعيد، معك ياسمين العلي من شارع ليندن 12، الطابق الثالث! | عندي تسرّب ماء طارئ في المطبخ — تحت المغسلة يتسرّب الماء من أنبوب!"],
    ["A", "Bleiben Sie ganz ruhig — sehr gut, dass Sie sofort anrufen! | Haben Sie das Wasser schon abgedreht?", "ابقي هادئة تماماً — جيد جداً أنكِ تتصلين فوراً! | هل أغلقتِ الماء بالفعل؟"],
    ["B", "Ja, ich habe das Eckventil unter der Spüle zugedreht und Handtücher ausgelegt. | Aber der Boden ist schon ziemlich nass.", "نعم، أغلقتُ صمّام الزاوية تحت المغسلة وفرشتُ مناشف. | لكن الأرضية مبلّلة جداً بالفعل."],
    ["A", "Perfekt reagiert! | Läuft es vielleicht auch schon durch die Decke zum Nachbarn unter Ihnen?", "تصرّفتِ بشكل ممتاز! | هل يتسرّب ربما أيضاً عبر السقف إلى الجار تحتكِ؟"],
    ["B", "Ich klingele gleich bei ihm und frage nach. | Wann kann ein Klempner vorbeikommen?", "سأرنّ الجرس عنده حالاً وأسأل. | متى يستطيع السباك أن يأتي؟"],
    ["A", "Ich schicke sofort unseren Notdienst-Installateur los — er ist voraussichtlich in einer Stunde bei Ihnen.", "سأرسل فوراً سباك الطوارئ التابع لنا — من المتوقّع أن يكون عندكِ خلال ساعة."],
    ["B", "Soll ich Fotos vom Schaden machen?", "هل ينبغي أن ألتقط صوراً للضرر؟"],
    ["A", "Ja, unbedingt! | Machen Sie Fotos vom Rohr und vom nassen Boden für die Gebäudeversicherung. | Wir schicken Ihnen danach auch alles schriftlich.", "نعم، بكل تأكيد! | التقطي صوراً للأنبوب وللأرضية المبلّلة من أجل تأمين المبنى. | وسنرسل لكِ بعدها كل شيء خطياً أيضاً."],
    ["B", "Gut, ich bin die ganze Zeit zu Hause und warte auf den Installateur. | Vielen Dank für die schnelle Reaktion!", "حسناً، أنا في البيت طوال الوقت وسأنتظر السباك. | شكراً جزيلاً على الاستجابة السريعة!"]
  ],
  phrases: [
    ["einen akuten Wasserschaden haben", "لديه تسرّب ماء طارئ"],
    ["das Wasser abdrehen", "يغلق صمّام الماء"],
    ["Handtücher auslegen", "يفرش مناشف (لامتصاص الماء)"],
    ["beim Nachbarn klingeln", "يرنّ جرس الجار"],
    ["Fotos vom Schaden machen", "يلتقط صوراً للضرر"],
    ["den Notdienst-Installateur losschicken", "يرسل فني الطوارئ فوراً"]
  ],
  vocab: [
    ["der Wasserschaden, -¨", "ضرر تسرّب المياه"],
    ["die Spüle, -n", "مغسلة المطبخ"],
    ["das Rohr, -e", "الأنبوب / الماسورة"],
    ["zudrehen", "يغلق (الصنبور/الصمام)"],
    ["der Klempner / Installateur, -e", "السباك / فني التمديدات الصحية"],
    ["die Gebäudeversicherung", "تأمين المبنى (لدى المالك)"]
  ],
  tip: "عند أي تسرّب ماء (Wasserschaden) في الشقة: 1) أغلق الصمّام فوراً (Eckventil أو Haupthahn)، 2) بلّغ المؤجّر أو «Hausverwaltung» فوراً بالهاتف ثم أرسل إيميلاً مع صور للتوثيق، 3) تفقد الشقة أسفلك إذا كان الماء كثيراً.",
  quiz: [
    { q: "Was hat Frau Yasmin sofort gemacht, als sie das Wasser sah?", qa: "ماذا فعلت السيدة ياسمين فوراً عندما رأت الماء؟", o: ["Sie ist spazieren gegangen", "Sie hat das Ventil zugedreht und Handtücher ausgelegt", "Sie hat das Fenster geöffnet"], a: 1, e: "أغلقت صمّام الماء وفرشت مناشف." },
    { q: "Wer kommt voraussichtlich in einer Stunde?", qa: "من سيأتي خلال ساعة تقريباً؟", o: ["Der Vermieter mit Farbe", "Der Notdienst-Installateur", "Der Postbote"], a: 1, e: "سباك الطوارئ." },
    { q: "Wofür soll sie Fotos machen?", qa: "لماذا يجب أن تلتقط صوراً؟", o: ["Für soziale Medien", "Für die Gebäudeversicherung", "Für die Schule"], a: 1, e: "لتوثيق الضرر لتأمين المبنى." },
    { q: "Ergänzen Sie: „Ich habe einen akuten … in der Küche.“", qa: "أكمل", t: 1, a: ["wasserschaden"], s: "Wasserschaden", e: "«Wasserschaden» = ضرر تسرّب مياه." }
  ]
},
{
  id: "top84", col: "top", level: 2, topic: "fuehrerschein",
  title: "Reifenwechsel und Inspektion in der Werkstatt", title_ar: "تغيير الإطارات والصيانة الدورية في الورشة",
  setting_ar: "السيد عمر يأخذ سيارته إلى ورشة السيارات لتغيير الإطارات من الصيفية إلى الشتوية وإجراء صيانة دورية (Inspektion) مع تغيير الزيت.",
  speakers: { A: { name: "Kfz-Meister", role: "مشرف ورشة السيارات", g: "m" }, B: { name: "Omar", role: "صاحب السيارة", g: "m" } },
  lines: [
    ["B", "Guten Morgen! | Ich habe um neun Uhr einen Termin für den Reifenwechsel und die Inspektion.", "صباح الخير! | عندي موعد الساعة التاسعة لتغيير الإطارات والصيانة الدورية."],
    ["A", "Guten Morgen, Herr Omar! | Prima, geben Sie mir bitte kurz den Fahrzeugschein und den Schlüssel.", "صباح الخير يا سيد عمر! | ممتاز، أعطني من فضلك سريعاً رخصة السيارة (Fahrzeugschein) والمفتاح."],
    ["B", "Hier bitte. | Die Winterreifen liegen hinten im Kofferraum. | Können Sie bitte prüfen, ob das Profil noch gut genug ist?", "تفضّل. | الإطارات الشتوية موجودة في الخلف في صندوق السيارة. | هل يمكنك من فضلك فحص ما إذا كانت نقشة الإطار ما زالت جيدة بما يكفي؟"],
    ["A", "Klar, wir messen die Profiltiefe und prüfen auch gleich den Luftdruck und die Bremsen.", "طبعاً، نقيس عمق النقشة ونفحص أيضاً في نفس الوقت ضغط الهواء والفرامل."],
    ["B", "Was gehört bei der Inspektion heute alles dazu?", "ما الذي يشمله فحص الصيانة الدورية اليوم؟"],
    ["A", "Ölwechsel, Ölfilter, Luftfilter, Bremsflüssigkeit prüfen, Lichter kontrollieren und der Eintrag ins Serviceheft.", "تغيير الزيت، فلتر الزيت، فلتر الهواء، فحص سائل الفرامل، فحص الأضواء، والتسجيل في دفتر الصيانة."],
    ["B", "Wie hoch sind die Kosten ungefähr?", "كم تبلغ التكاليف تقريباً؟"],
    ["A", "Für Reifenwechsel und die kleine Inspektion rechnen wir mit etwa 260 Euro. | Falls wir etwas Zusätzliches finden — zum Beispiel abgenutzte Bremsbeläge —, rufen wir Sie auf jeden Fall vorher an.", "لتغيير الإطارات والصيانة الصغيرة نتوقّع حوالي 260 يورو. | وإذا وجدنا شيئاً إضافياً — مثلاً تيل فرامل متآكلاً — فسنتّصل بك بالتأكيد قبل ذلك."],
    ["B", "Das ist mir sehr wichtig, bitte nichts ohne Rücksprache reparieren. | Wann kann ich das Auto wieder abholen?", "هذا مهم جداً لي، من فضلك لا تصلحوا شيئاً دون استشارتي. | متى أستطيع استلام السيارة مرة أخرى؟"],
    ["A", "Ab sechzehn Uhr ist der Wagen fertig. | Denken Sie bitte daran, nach fünfzig Kilometern die Radmuttern kurz nachziehen zu lassen — das machen wir kostenlos.", "ابتداءً من الساعة الرابعة عصراً تكون السيارة جاهزة. | وتذكّر من فضلك بعد خمسين كيلومتراً إعادة شدّ صواميل العجلات سريعاً — ونحن نفعل ذلك مجاناً."],
    ["B", "Vielen Dank, bis heute Nachmittag!", "شكراً جزيلاً، أراك بعد الظهر!"]
  ],
  phrases: [
    ["das Profil prüfen", "يفحص نقشة الإطار"],
    ["den Luftdruck kontrollieren", "يفحص ضغط الهواء"],
    ["nichts ohne Rücksprache reparieren", "لا يُصلح شيئاً دون استشارة وموافقة مسبقة"],
    ["den Eintrag ins Serviceheft machen", "يسجّل الصيانة في دفتر الخدمة"],
    ["die Radmuttern nachziehen lassen", "يعيد شدّ صواميل العجلات (بعد 50 كم)"],
    ["mit etwa … Euro rechnen", "يتوقّع تكلفة حوالي … يورو"]
  ],
  vocab: [
    ["der Reifenwechsel", "تغيير الإطارات"],
    ["die Inspektion, -en", "الصيانة الدورية للسيارة"],
    ["der Kofferraum, -¨e", "صندوق السيارة الخلفي"],
    ["die Profiltiefe", "عمق نقشة الإطار"],
    ["der Bremsbelag, -¨e", "تيل / بطانة الفرامل"],
    ["die Rücksprache", "الاستشارة / الموافقة المسبقة"]
  ],
  tip: "في ألمانيا يُنصح بقاعدة «O bis O» (من أكتوبر إلى أبريل) للإطارات الشتوية، مع شرط وجود رمز الجبل والندفة الثلجية (Alpine-Symbol). واطلب دائماً في الورشة: «Bitte rufen Sie mich an, bevor Sie etwas Zusätzliches reparieren!» لتفادي فواتير مفاجئة.",
  quiz: [
    { q: "Wo liegen die Winterreifen?", qa: "أين توجد الإطارات الشتوية؟", o: ["Zu Hause", "Hinten im Kofferraum", "In der Garage der Werkstatt"], a: 1, e: "في صندوق السيارة الخلفي." },
    { q: "Was macht die Werkstatt, falls sie abgenutzte Bremsbeläge findet?", qa: "ماذا تفعل الورشة إذا وجدت تيل فرامل متآكلاً؟", o: ["Sofort ohne Frage wechseln", "Herrn Omar auf jeden Fall vorher anrufen", "Gar nichts sagen"], a: 1, e: "يتّصلون به قبل أيّ إصلاح إضافي." },
    { q: "Was soll Herr Omar nach fünfzig Kilometern tun?", qa: "ماذا ينبغي أن يفعل السيد عمر بعد خمسين كيلومتراً؟", o: ["Öl ablassen", "Die Radmuttern kurz nachziehen lassen", "Neue Reifen kaufen"], a: 1, e: "إعادة شدّ صواميل العجلات مجاناً." },
    { q: "Ergänzen Sie: „Bitte nichts ohne … reparieren.“", qa: "أكمل", t: 1, a: ["rücksprache"], s: "Rücksprache", e: "«ohne Rücksprache» = دون استشارة مسبقة." }
  ]
},
{
  id: "top85", col: "top", level: 1, topic: "verkehr",
  title: "Deutschlandticket kündigen oder pausieren", title_ar: "إلغاء أو إيقاف تذكرة ألمانيا (Deutschlandticket)",
  setting_ar: "السيدة نوال سافرت لفترة وتريد معرفة كيف تلغي اشتراك تذكرة ألمانيا (Deutschlandticket) في الموعد الصحيح دون أن يتجدّد تلقائياً للشهر التالي.",
  speakers: { A: { name: "Kundenberater", role: "موظف خدمة عملاء النقل العام", g: "m" }, B: { name: "Nawal", role: "راكبة", g: "f" } },
  lines: [
    ["B", "Guten Tag! | Ich habe das Deutschlandticket als Abo auf dem Handy, aber nächsten Monat bin ich im Ausland und brauche es nicht. | Kann man das einfach pausieren?", "نهارك سعيد! | عندي تذكرة ألمانيا (Deutschlandticket) كاشتراك على الهاتف، لكن الشهر القادم سأكون في الخارج ولا أحتاجها. | هل يمكن إيقافها مؤقتاً ببساطة؟"],
    ["A", "Guten Tag! | Das Deutschlandticket ist ein monatlich kündbares Abo. | Wenn Sie es einen Monat nicht brauchen, kündigen Sie es einfach und bestellen es später wieder neu.", "نهاركِ سعيد! | تذكرة ألمانيا اشتراك شهري قابل للإلغاء شهرياً. | إذا لم تحتاجيها لشهر، ألغيها ببساطة ثم اطلبيها مجدداً لاحقاً."],
    ["B", "Bis wann muss ich kündigen, damit es für den nächsten Monat nicht verlängert wird?", "حتى متى يجب أن ألغي حتى لا يتجدّد للشهر القادم؟"],
    ["A", "In der Regel bis zum zehnten des laufenden Monats zum Monatsende — manche Anbieter haben aber noch flexiblere Fristen.", "في العادة حتى العاشر من الشهر الجاري لينتهي في نهاية الشهر — لكن بعض مزوّدي الخدمة لديهم مهل أكثر مرونة."],
    ["B", "Heute ist der siebte — dann bin ich ja noch rechtzeitig! | Wo genau kündige ich das Abo?", "اليوم هو السابع — إذن أنا ما زلتُ في الوقت المناسب! | أين بالضبط ألغي الاشتراك؟"],
    ["A", "Immer direkt bei dem Anbieter, bei dem Sie es gekauft haben — also in der App oder im Kundenportal unter „Abo verwalten“.", "دائماً مباشرة لدى المزوّد الذي اشتريتِها منه — أي في التطبيق أو في بوابة العملاء تحت «إدارة الاشتراك»."],
    ["B", "Bekomme ich dann eine Kündigungsbestätigung?", "هل سأحصل عندها على تأكيد الإلغاء؟"],
    ["A", "Ja, sofort per E-Mail! | Bitte heben Sie diese Bestätigung gut auf, falls es später Fragen zur Abbuchung gibt.", "نعم، فوراً عبر البريد الإلكتروني! | من فضلكِ احتفظي بهذا التأكيد جيداً، في حال ظهرت لاحقاً أي أسئلة حول الخصم البنكي."],
    ["B", "Und gilt mein Ticket noch bis zum letzten Tag dieses Monats?", "وهل تبقى تذكرتي سارية حتى آخر يوم في هذا الشهر؟"],
    ["A", "Ja, genau — Sie können bis zum Monatsende noch ganz normal mit Bus, Straßenbahn und Regionalzügen fahren.", "نعم، بالضبط — يمكنكِ حتى نهاية الشهر أن تركبي بشكل طبيعي تماماً الباص والترام والقطارات الإقليمية."],
    ["B", "Super, das ist sehr klar! | Vielen Dank!", "رائع، هذا واضح جداً! | شكراً جزيلاً!"]
  ],
  phrases: [
    ["ein monatlich kündbares Abo", "اشتراك يمكن إلغاؤه شهرياً"],
    ["bis zum zehnten des laufenden Monats", "حتى اليوم العاشر من الشهر الجاري"],
    ["noch rechtzeitig sein", "ما زال في الوقت المناسب"],
    ["unter „Abo verwalten“", "تحت خيار «إدارة الاشتراك»"],
    ["die Kündigungsbestätigung gut aufheben", "يحتفظ بتأكيد الإلغاء جيداً"],
    ["bis zum Monatsende gültig sein", "ساري المفعول حتى نهاية الشهر"]
  ],
  vocab: [
    ["das Abo (Abonnement), -s", "الاشتراك الشهري"],
    ["pausieren", "يوقف مؤقتاً"],
    ["die Frist, -en", "المهلة / الموعد النهائي"],
    ["der Anbieter, -", "مزوّد الخدمة"],
    ["die Kündigungsbestätigung, -en", "تأكيد إلغاء الاشتراك"],
    ["der Regionalzug, -¨e", "القطار الإقليمي (RE / RB / S-Bahn)"]
  ],
  tip: "تذكرة «Deutschlandticket» لا تشمل قطارات المسافات الطويلة (ICE / IC / EC)، لكنها تشمل كل وسائل النقل العام والقطارات الإقليمية في كل ألمانيا. تذكّر دائماً الإلغاء قبل يوم 10 من الشهر لدى نفس الجهة التي اشتريتها منها (DB Navigator أو شركة النقل المحلية) والاحتفاظ بإيميل تأكيد الإلغاء.",
  quiz: [
    { q: "Warum möchte Frau Nawal ihr Deutschlandticket kündigen?", qa: "لماذا تريد السيدة نوال إلغاء تذكرة ألمانيا؟", o: ["Weil der Zug zu langsam ist", "Weil sie nächsten Monat im Ausland ist", "Weil sie ihr Handy verloren hat"], a: 1, e: "لأنها ستسافر للخارج الشهر القادم." },
    { q: "Bis wann muss man das Abo in der Regel kündigen?", qa: "حتى متى يجب إلغاء الاشتراك عادةً؟", o: ["Bis zum letzten Tag des Monats", "Bis zum zehnten des laufenden Monats", "Ein Jahr vorher"], a: 1, e: "حتى اليوم العاشر من الشهر الجاري." },
    { q: "Welche Züge sind mit dem Deutschlandticket nutzbar?", qa: "ما القطارات التي يمكن استخدامها بتذكرة ألمانيا؟", o: ["Nur ICE", "Bus, Straßenbahn und Regionalzüge", "Nur Flugzeuge"], a: 1, e: "الباصات والترام والقطارات الإقليمية." },
    { q: "Ergänzen Sie: „Bitte heben Sie diese … gut auf.“", qa: "أكمل", t: 1, a: ["kündigungsbestätigung"], s: "Kündigungsbestätigung", e: "«Kündigungsbestätigung» = تأكيد الإلغاء." }
  ]
}
]);
