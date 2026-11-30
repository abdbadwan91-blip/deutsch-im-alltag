/* Liste D – Die gefragtesten Alltagsgespräche (50 Dialoge)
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
    ["A", "Das ist Apfelkuchen, heute frisch gebacken. | Ein Stück kostet zwei Euro achtzig.", "هذه كعكة التفاح، مخبوزة طازجة اليوم. | القطعة بيوروين وثمانين سنتاً."],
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
}
]);
