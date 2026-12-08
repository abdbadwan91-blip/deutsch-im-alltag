/* Liste E – Fragen zum Islam im Alltag (Sprachübung, keine Fatwa)
   automatisch erzeugt aus content/isl_*.txt mit tools/build_content.py – bitte dort bearbeiten.
   Format: siehe data/README.md */
DA.addDialogues([
{
  id: "isl01", col: "isl", level: 1, topic: "religion",
  title: "Ramadan bei der Arbeit", title_ar: "رمضان في العمل",
  setting_ar: "أول يوم من رمضان. في استراحة الغداء تسأل الزميلة يوليا زميلها سامر لماذا لا يأكل.",
  speakers: { A: { name: "Julia", role: "زميلة في العمل", g: "f" }, B: { name: "Samer", role: "موظف مسلم", g: "m" } },
  lines: [
    ["A", "Samer, kommst du mit in die Kantine?", "سامر، هل تأتي معي إلى المقصف؟"],
    ["B", "Heute nicht, danke. | Es ist Ramadan, ich faste.", "ليس اليوم، شكراً. | إنه رمضان، أنا صائم."],
    ["A", "Ach so! | Den ganzen Tag?", "آه هكذا! | طوال اليوم؟"],
    ["B", "Ja, von der Morgendämmerung bis zum Sonnenuntergang. | Ich esse und trinke in dieser Zeit nichts.", "نعم، من الفجر حتى غروب الشمس. | لا آكل ولا أشرب شيئاً في هذا الوقت."],
    ["A", "Nicht mal Wasser? | Das ist ja hart.", "ولا حتى الماء؟ | هذا صعب فعلاً."],
    ["B", "Die ersten Tage sind anstrengend, dann gewöhnt man sich daran.", "الأيام الأولى متعبة، ثم يعتاد الإنسان على ذلك."],
    ["A", "Stört es dich, wenn ich vor dir esse?", "هل يزعجك أن آكل أمامك؟"],
    ["B", "Nein, überhaupt nicht. | Iss ruhig, guten Appetit!", "لا، أبداً. | كُلي براحتك، بالهناء والشفاء!"],
    ["A", "Und wie lange dauert der Ramadan?", "وكم يستمر رمضان؟"],
    ["B", "Einen Monat, also neunundzwanzig oder dreißig Tage. | Am Ende feiern wir das Fest des Fastenbrechens.", "شهراً واحداً، أي تسعة وعشرين أو ثلاثين يوماً. | وفي النهاية نحتفل بعيد الفطر."],
    ["A", "Sag Bescheid, wenn ich dir bei der Arbeit etwas abnehmen kann.", "أخبرني إذا كان بإمكاني أن أخفف عنك شيئاً في العمل."],
    ["B", "Danke, das ist sehr lieb. | Aber ich schaffe das.", "شكراً، هذا لطيف جداً. | لكني أستطيع ذلك."]
  ],
  phrases: [
    ["Ich faste.", "أنا صائم/صائمة."],
    ["Stört es dich, wenn …?", "هل يزعجك إذا …؟"],
    ["Iss ruhig!", "كُل براحتك!"],
    ["Man gewöhnt sich daran.", "يعتاد الإنسان على ذلك."],
    ["Sag Bescheid, wenn …", "أخبرني إذا …"]
  ],
  vocab: [
    ["die Kantine, -n", "المقصف (مطعم العمل)"],
    ["fasten", "يصوم"],
    ["die Morgendämmerung", "الفجر"],
    ["der Sonnenuntergang", "غروب الشمس"],
    ["anstrengend", "متعب"],
    ["das Fest des Fastenbrechens", "عيد الفطر"]
  ],
  tip: "الصيام من الفجر حتى الليل ثابت في القرآن (البقرة 2:187: «ثم أتموا الصيام إلى الليل»). معظم الزملاء يسألون بدافع الفضول، فأجب بهدوء وقل لهم إنه لا مشكلة إذا أكلوا أمامك. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Warum geht Samer nicht in die Kantine?", qa: "لماذا لا يذهب سامر إلى المقصف؟", o: ["Er hat keinen Hunger", "Er fastet", "Er hat keine Zeit"], a: 1, e: "«Es ist Ramadan, ich faste.»" },
    { q: "Wie lange fastet man am Tag?", qa: "كم يصوم الإنسان في اليوم؟", o: ["Bis zum Mittag", "Bis zum Sonnenuntergang", "Bis Mitternacht"], a: 1, e: "«von der Morgendämmerung bis zum Sonnenuntergang»." },
    { q: "Stört es Samer, wenn Julia isst?", qa: "هل يزعج سامر أن تأكل يوليا؟", o: ["Nein", "Ja", "Ein bisschen"], a: 0, e: "«Nein, überhaupt nicht.»" },
    { q: "Wie lange dauert der Ramadan?", qa: "كم يستمر رمضان؟", o: ["Eine Woche", "29 oder 30 Tage", "40 Tage"], a: 1, e: "«neunundzwanzig oder dreißig Tage»." },
    { q: "Ergänzen Sie: „Es ist Ramadan, ich …“", qa: "أكمل الجملة", t: 1, a: ["faste"], s: "Es ist Ramadan, ich faste.", e: "fasten = يصوم." }
  ]
},
{
  id: "isl02", col: "isl", level: 1, topic: "religion",
  title: "Ramadan in der Schule", title_ar: "رمضان في المدرسة",
  setting_ar: "الأم أمل تتحدث مع معلمة ابنها يوسف (12 سنة) عن الصيام والرياضة.",
  speakers: { A: { name: "Frau Becker", role: "معلمة الصف", g: "f" }, B: { name: "Frau Amal", role: "أم يوسف", g: "f" } },
  lines: [
    ["A", "Guten Tag, Frau Amal. | Yusuf hat erzählt, dass er im Ramadan fasten möchte.", "مرحباً سيدة أمل. | حكى يوسف أنه يريد أن يصوم في رمضان."],
    ["B", "Ja, er möchte es dieses Jahr an ein paar Tagen probieren.", "نعم، يريد أن يجرّب ذلك هذا العام في بعض الأيام."],
    ["A", "Wir haben am Donnerstag Sport. | Ist das ein Problem?", "عندنا رياضة يوم الخميس. | هل هذه مشكلة؟"],
    ["B", "Wenn es ihm nicht gut geht, soll er bitte etwas trinken. | Die Gesundheit ist wichtiger.", "إذا لم يكن بخير فليشرب شيئاً من فضلك. | الصحة أهم."],
    ["A", "Gut zu wissen. | Muss er als Kind schon fasten?", "جيد أن أعرف ذلك. | هل يجب عليه أن يصوم وهو طفل؟"],
    ["B", "Nein, Pflicht ist es erst ab der Pubertät. | Kinder üben nur.", "لا، يصبح واجباً فقط بعد البلوغ. | الأطفال يتدرّبون فقط."],
    ["A", "Das wusste ich nicht. | Und wer krank ist?", "لم أكن أعرف ذلك. | ومن كان مريضاً؟"],
    ["B", "Wer krank ist, darf essen und holt die Tage später nach. | Das steht so im Koran.", "المريض يجوز له أن يأكل ويقضي الأيام لاحقاً. | هكذا ورد في القرآن."],
    ["A", "Dann passe ich auf ihn auf. | Wann ist das Fest?", "إذن سأنتبه له. | متى العيد؟"],
    ["B", "Ende nächsten Monats. | Kann Yusuf an dem Tag frei bekommen?", "في نهاية الشهر القادم. | هل يمكن أن يأخذ يوسف إجازة في ذلك اليوم؟"],
    ["A", "Schreiben Sie mir bitte eine kurze Nachricht, dann kläre ich das mit der Schulleitung.", "اكتبي لي من فضلك رسالة قصيرة، وسأوضح الأمر مع إدارة المدرسة."],
    ["B", "Vielen Dank für Ihr Verständnis!", "شكراً جزيلاً على تفهمك!"]
  ],
  phrases: [
    ["Er möchte es probieren.", "يريد أن يجرّب."],
    ["Die Gesundheit ist wichtiger.", "الصحة أهم."],
    ["Gut zu wissen.", "جيد أن أعرف."],
    ["Das steht so im Koran.", "هكذا ورد في القرآن."],
    ["Vielen Dank für Ihr Verständnis!", "شكراً على تفهمك!"]
  ],
  vocab: [
    ["die Pflicht, -en", "الواجب / الفرض"],
    ["die Pubertät", "البلوغ"],
    ["nachholen", "يقضي / يعوّض"],
    ["aufpassen auf", "ينتبه لـ"],
    ["die Schulleitung", "إدارة المدرسة"],
    ["frei bekommen", "يحصل على إجازة"]
  ],
  tip: "القضاء للمريض والمسافر ثابت في البقرة 2:184 و2:185 («يريد الله بكم اليسر»). أما الإجازة المدرسية في العيد فتنظمها كل ولاية بطريقتها؛ في كثير من الولايات يمكن طلب إعفاء ليوم العيد — اسأل المدرسة. هذا للتدرّب على اللغة فقط. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Was möchte Yusuf im Ramadan?", qa: "ماذا يريد يوسف في رمضان؟", o: ["Nicht zur Schule gehen", "An ein paar Tagen fasten", "Keinen Sport machen"], a: 1, e: "«an ein paar Tagen probieren»." },
    { q: "Was soll Yusuf tun, wenn es ihm nicht gut geht?", qa: "ماذا يفعل يوسف إذا لم يكن بخير؟", o: ["Nach Hause gehen", "Etwas trinken", "Weiter fasten"], a: 1, e: "«soll er bitte etwas trinken»." },
    { q: "Ab wann ist das Fasten Pflicht?", qa: "متى يصبح الصيام واجباً؟", o: ["Ab sechs Jahren", "Ab der Pubertät", "Ab achtzehn"], a: 1, e: "«erst ab der Pubertät»." },
    { q: "Was macht ein Kranker?", qa: "ماذا يفعل المريض؟", o: ["Er fastet trotzdem", "Er holt die Tage später nach", "Er zahlt Geld"], a: 1, e: "«holt die Tage später nach»." },
    { q: "Ergänzen Sie: „Die Gesundheit ist …“", qa: "أكمل الجملة", t: 1, a: ["wichtiger"], s: "Die Gesundheit ist wichtiger.", e: "wichtiger = أهم." }
  ]
},
{
  id: "isl03", col: "isl", level: 1, topic: "religion",
  title: "Kein Schweinefleisch, kein Alkohol", title_ar: "لا لحم خنزير ولا كحول",
  setting_ar: "حفلة نهاية السنة في الشركة. المدير يعرض على الموظفة الجديدة ليلى شراباً وطعاماً.",
  speakers: { A: { name: "Herr Wolf", role: "المدير", g: "m" }, B: { name: "Laila", role: "موظفة جديدة", g: "f" } },
  lines: [
    ["A", "Laila, schön, dass Sie da sind! | Möchten Sie ein Glas Sekt?", "ليلى، جميل أنك هنا! | هل تريدين كأس شمبانيا؟"],
    ["B", "Danke, sehr nett, aber ich trinke keinen Alkohol. | Haben Sie vielleicht einen Saft?", "شكراً، لطيف جداً، لكني لا أشرب الكحول. | هل عندكم عصير ربما؟"],
    ["A", "Natürlich, wir haben Orangensaft und Apfelschorle.", "طبعاً، عندنا عصير برتقال وعصير تفاح مع ماء غازي."],
    ["B", "Eine Apfelschorle, bitte.", "عصير تفاح مع ماء غازي من فضلك."],
    ["A", "Ist das aus religiösen Gründen?", "هل هذا لأسباب دينية؟"],
    ["B", "Ja, ich bin Muslimin. | Wir trinken keinen Alkohol und essen kein Schweinefleisch.", "نعم، أنا مسلمة. | نحن لا نشرب الكحول ولا نأكل لحم الخنزير."],
    ["A", "Oh, dann passen Sie beim Buffet auf. | Die Würstchen sind vom Schwein.", "أوه، إذن انتبهي عند البوفيه. | النقانق من لحم الخنزير."],
    ["B", "Danke für den Hinweis! | Gibt es auch etwas Vegetarisches?", "شكراً على التنبيه! | هل يوجد شيء نباتي أيضاً؟"],
    ["A", "Ja, Gemüse, Salate und eine Gemüselasagne. | Und den Fisch können Sie auch essen, oder?", "نعم، خضار وسلطات ولازانيا بالخضار. | والسمك تستطيعين أكله أيضاً، أليس كذلك؟"],
    ["B", "Ja, Fisch esse ich gern. | Ist in der Soße Wein?", "نعم، أحب السمك. | هل في الصلصة نبيذ؟"],
    ["A", "Das weiß ich nicht, ich frage in der Küche nach.", "لا أعرف، سأسأل في المطبخ."],
    ["B", "Das ist sehr freundlich, vielen Dank!", "هذا لطيف جداً، شكراً جزيلاً!"]
  ],
  phrases: [
    ["Ich trinke keinen Alkohol.", "لا أشرب الكحول."],
    ["Ich esse kein Schweinefleisch.", "لا آكل لحم الخنزير."],
    ["aus religiösen Gründen", "لأسباب دينية"],
    ["Danke für den Hinweis!", "شكراً على التنبيه!"],
    ["Ist in der Soße …?", "هل في الصلصة …؟"]
  ],
  vocab: [
    ["der Sekt", "الشمبانيا الألمانية"],
    ["die Apfelschorle", "عصير تفاح مع ماء غازي"],
    ["das Würstchen, -", "النقانق"],
    ["vom Schwein", "من الخنزير"],
    ["vegetarisch", "نباتي"],
    ["die Soße, -n", "الصلصة"]
  ],
  tip: "تحريم لحم الخنزير في البقرة 2:173، واجتناب الخمر في المائدة 5:90. في ألمانيا من الطبيعي أن تقول «Ich trinke keinen Alkohol» دون أي شرح، ولا أحد يعتبر ذلك قلة أدب. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Was trinkt Laila?", qa: "ماذا تشرب ليلى؟", o: ["Sekt", "Apfelschorle", "Wein"], a: 1, e: "«Eine Apfelschorle, bitte.»" },
    { q: "Was ist mit den Würstchen?", qa: "ما مشكلة النقانق؟", o: ["Sie sind kalt", "Sie sind vom Schwein", "Sie sind alle"], a: 1, e: "«Die Würstchen sind vom Schwein.»" },
    { q: "Was gibt es Vegetarisches?", qa: "ما الأطعمة النباتية؟", o: ["Würstchen", "Gemüse, Salate und Lasagne", "Nur Brot"], a: 1, e: "«Gemüse, Salate und eine Gemüselasagne»." },
    { q: "Was macht der Chef wegen der Soße?", qa: "ماذا يفعل المدير بخصوص الصلصة؟", o: ["Er isst sie", "Er fragt in der Küche", "Er weiß es"], a: 1, e: "«ich frage in der Küche nach»." },
    { q: "Ergänzen Sie: „Ich trinke … Alkohol.“", qa: "أكمل الجملة", t: 1, a: ["keinen"], s: "Ich trinke keinen Alkohol.", e: "keinen = لا (نفي مذكّر بالحالة المفعولية)." }
  ]
},
{
  id: "isl04", col: "isl", level: 2, topic: "religion",
  title: "Eine kurze Gebetspause", title_ar: "استراحة قصيرة للصلاة",
  setting_ar: "عمر يعمل في مستودع. يريد أن يتحدث مع مسؤولة الوردية عن وقت صلاة العصر.",
  speakers: { A: { name: "Omar", role: "عامل في المستودع", g: "m" }, B: { name: "Frau Schulz", role: "مسؤولة الوردية", g: "f" } },
  lines: [
    ["A", "Frau Schulz, haben Sie kurz Zeit? | Ich habe eine Frage.", "سيدة شولتس، هل عندك دقيقة؟ | عندي سؤال."],
    ["B", "Ja, klar. | Worum geht es?", "نعم طبعاً. | بخصوص ماذا؟"],
    ["A", "Ich bin Muslim und bete mehrmals am Tag. | Eines der Gebete fällt in meine Arbeitszeit.", "أنا مسلم وأصلي عدة مرات في اليوم. | إحدى الصلوات تقع في وقت عملي."],
    ["B", "Wie lange dauert so ein Gebet?", "كم تستغرق هذه الصلاة؟"],
    ["A", "Etwa zehn Minuten, mit der Waschung vorher.", "حوالي عشر دقائق، مع الوضوء قبلها."],
    ["B", "Und wann genau wäre das?", "ومتى بالضبط؟"],
    ["A", "Im Moment gegen halb vier. | Die Zeit ändert sich aber mit den Jahreszeiten.", "حالياً حوالي الثالثة والنصف. | لكن الوقت يتغير مع الفصول."],
    ["B", "Könnten Sie dafür einen Teil Ihrer Pause nehmen?", "هل تستطيع أن تأخذ جزءاً من استراحتك لذلك؟"],
    ["A", "Ja, das wäre perfekt. | Ich kann die Pause auch teilen.", "نعم، هذا سيكون ممتازاً. | أستطيع أيضاً أن أقسم الاستراحة."],
    ["B", "Gut. | Wo möchten Sie beten?", "حسناً. | أين تريد أن تصلي؟"],
    ["A", "Mir reicht eine ruhige Ecke, zum Beispiel im Lagerbüro, wenn es frei ist.", "تكفيني زاوية هادئة، مثلاً في مكتب المستودع إذا كان فارغاً."],
    ["B", "Das geht. | Sagen Sie nur den Kollegen Bescheid, wenn Sie kurz weg sind.", "هذا ممكن. | فقط أخبر الزملاء عندما تغيب قليلاً."],
    ["A", "Mache ich. | Vielen Dank für Ihr Verständnis!", "سأفعل. | شكراً جزيلاً على تفهمك!"]
  ],
  phrases: [
    ["Haben Sie kurz Zeit?", "هل عندك دقيقة؟"],
    ["Worum geht es?", "بخصوص ماذا؟"],
    ["Das Gebet fällt in meine Arbeitszeit.", "الصلاة تقع في وقت عملي."],
    ["Ich kann die Pause teilen.", "أستطيع تقسيم الاستراحة."],
    ["Mir reicht …", "يكفيني …"],
    ["Sagen Sie Bescheid.", "أخبرني / أخبرهم."]
  ],
  vocab: [
    ["beten", "يصلي"],
    ["die Gebetswaschung / die Waschung", "الوضوء"],
    ["die Arbeitszeit, -en", "وقت العمل"],
    ["die Jahreszeit, -en", "الفصل (من فصول السنة)"],
    ["die Pause, -n", "الاستراحة"],
    ["die Ecke, -n", "الزاوية"]
  ],
  tip: "الصلاة «كتاباً موقوتاً» (النساء 4:103)، لذلك يسأل كثير من المسلمين عن الاستراحة. اطلب الأمر بلطف واعرض حلاً بنفسك (تقسيم الاستراحة، تعويض الوقت). الحوار للتدرّب على اللغة فقط وليس استشارة قانونية. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Wie lange dauert das Gebet mit Waschung?", qa: "كم تستغرق الصلاة مع الوضوء؟", o: ["Eine Stunde", "Etwa zehn Minuten", "Zwei Minuten"], a: 1, e: "«Etwa zehn Minuten»." },
    { q: "Warum ändert sich die Gebetszeit?", qa: "لماذا يتغير وقت الصلاة؟", o: ["Wegen der Schicht", "Wegen der Jahreszeiten", "Wegen des Chefs"], a: 1, e: "«mit den Jahreszeiten»." },
    { q: "Welche Lösung schlägt Frau Schulz vor?", qa: "ما الحل الذي تقترحه السيدة شولتس؟", o: ["Länger arbeiten", "Einen Teil der Pause nehmen", "Zu Hause beten"], a: 1, e: "«einen Teil Ihrer Pause nehmen»." },
    { q: "Was soll Omar den Kollegen sagen?", qa: "ماذا يجب أن يقول عمر للزملاء؟", o: ["Nichts", "Dass er kurz weg ist", "Dass sie mitbeten sollen"], a: 1, e: "«Sagen Sie nur den Kollegen Bescheid»." },
    { q: "Ergänzen Sie: „Ich kann die Pause auch …“", qa: "أكمل الجملة", t: 1, a: ["teilen"], s: "Ich kann die Pause auch teilen.", e: "teilen = يقسم." }
  ]
},
{
  id: "isl05", col: "isl", level: 2, topic: "religion",
  title: "Freitagsgebet und Arbeitszeit", title_ar: "صلاة الجمعة ووقت العمل",
  setting_ar: "أحمد يعمل في ورشة تصليح سيارات. يطلب من مديره تعديل وقت استراحته يوم الجمعة.",
  speakers: { A: { name: "Ahmad", role: "ميكانيكي", g: "m" }, B: { name: "Herr Krüger", role: "صاحب الورشة", g: "m" } },
  lines: [
    ["A", "Herr Krüger, darf ich Sie etwas fragen?", "سيد كروغر، هل يمكنني أن أسألك شيئاً؟"],
    ["B", "Na klar, schießen Sie los.", "طبعاً، تفضّل."],
    ["A", "Am Freitag gibt es bei uns ein besonderes Gebet in der Moschee, das Freitagsgebet. | Für mich ist es sehr wichtig.", "يوم الجمعة عندنا صلاة خاصة في المسجد، صلاة الجمعة. | وهي مهمة جداً بالنسبة لي."],
    ["B", "Wann ist das denn?", "ومتى تكون؟"],
    ["A", "Mittags, im Winter ungefähr um halb eins. | Mit Predigt dauert es etwa eine Stunde.", "في الظهيرة، في الشتاء حوالي الثانية عشرة والنصف. | مع الخطبة تستغرق حوالي ساعة."],
    ["B", "Eine Stunde ist lang. | Freitags haben wir viele Kunden.", "ساعة وقت طويل. | يوم الجمعة عندنا زبائن كثيرون."],
    ["A", "Ich verstehe. | Ich könnte freitags meine Mittagspause verschieben und abends eine halbe Stunde länger bleiben.", "أفهم ذلك. | أستطيع أن أؤجل استراحة الغداء يوم الجمعة وأبقى في المساء نصف ساعة أطول."],
    ["B", "Hm, das klingt fair. | Ist die Moschee weit weg?", "همم، هذا يبدو عادلاً. | هل المسجد بعيد؟"],
    ["A", "Nein, zehn Minuten zu Fuß.", "لا، عشر دقائق مشياً."],
    ["B", "Gut, dann probieren wir das einen Monat lang. | Wenn es zu stressig wird, reden wir noch mal.", "حسناً، إذن نجرّب ذلك لمدة شهر. | وإذا صار الضغط كبيراً نتكلم مرة أخرى."],
    ["A", "Einverstanden. | Vielen Dank, das bedeutet mir viel.", "موافق. | شكراً جزيلاً، هذا يعني لي الكثير."]
  ],
  phrases: [
    ["Darf ich Sie etwas fragen?", "هل يمكنني أن أسألك شيئاً؟"],
    ["Schießen Sie los!", "تفضّل! (قل ما عندك)"],
    ["die Mittagspause verschieben", "تأجيل استراحة الغداء"],
    ["Das klingt fair.", "يبدو عادلاً."],
    ["Das bedeutet mir viel.", "هذا يعني لي الكثير."]
  ],
  vocab: [
    ["das Freitagsgebet", "صلاة الجمعة"],
    ["die Predigt, -en", "الخطبة"],
    ["der Kunde, -n", "الزبون"],
    ["verschieben", "يؤجّل"],
    ["einverstanden", "موافق"],
    ["zu Fuß", "مشياً على الأقدام"]
  ],
  tip: "صلاة الجمعة ثابتة في سورة الجمعة 62:9. في ألمانيا لا يوجد حق تلقائي في إجازة لصلاة الجمعة؛ الحل يكون غالباً بالاتفاق مع صاحب العمل. اعرض بنفسك تعويض الوقت. الحوار للتدرّب على اللغة فقط وليس استشارة قانونية. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Wann ist das Freitagsgebet im Winter?", qa: "متى صلاة الجمعة في الشتاء؟", o: ["Um acht Uhr", "Ungefähr um halb eins", "Am Abend"], a: 1, e: "«ungefähr um halb eins»." },
    { q: "Warum zögert Herr Krüger?", qa: "لماذا يتردد السيد كروغر؟", o: ["Er mag keine Moscheen", "Freitags gibt es viele Kunden", "Ahmad ist neu"], a: 1, e: "«Freitags haben wir viele Kunden.»" },
    { q: "Was bietet Ahmad an?", qa: "ماذا يعرض أحمد؟", o: ["Weniger Gehalt", "Abends länger bleiben", "Am Samstag arbeiten"], a: 1, e: "«abends eine halbe Stunde länger bleiben»." },
    { q: "Wie lange probieren sie das?", qa: "كم سيجربان ذلك؟", o: ["Eine Woche", "Einen Monat", "Ein Jahr"], a: 1, e: "«einen Monat lang»." },
    { q: "Ergänzen Sie: „Das klingt …“", qa: "أكمل الجملة", t: 1, a: ["fair"], s: "Das klingt fair.", e: "fair = عادل." }
  ]
},
{
  id: "isl06", col: "isl", level: 2, topic: "religion",
  title: "Urlaub für das Opferfest", title_ar: "إجازة لعيد الأضحى",
  setting_ar: "مريم تعمل في دار رعاية المسنين. تتحدث مع المسؤولة عن خطة الإجازات.",
  speakers: { A: { name: "Mariam", role: "ممرضة رعاية", g: "f" }, B: { name: "Frau Neumann", role: "مسؤولة القسم", g: "f" } },
  lines: [
    ["A", "Frau Neumann, ich wollte für nächsten Monat einen Tag Urlaub beantragen.", "سيدة نويمان، أردت أن أطلب يوم إجازة للشهر القادم."],
    ["B", "Für welchen Tag?", "لأي يوم؟"],
    ["A", "Für das Opferfest. | Das ist eines unserer zwei großen Feste.", "لعيد الأضحى. | إنه أحد عيدينا الكبيرين."],
    ["B", "Ah, wie Weihnachten bei uns?", "آه، مثل عيد الميلاد عندنا؟"],
    ["A", "Ja, ein bisschen. | Morgens gehen wir zum Festgebet, danach besuchen wir Familie und Freunde.", "نعم، قليلاً. | في الصباح نذهب إلى صلاة العيد، وبعدها نزور العائلة والأصدقاء."],
    ["B", "Und welches Datum ist das genau?", "وما التاريخ بالضبط؟"],
    ["A", "Das kann ich erst kurz vorher sicher sagen, weil sich der Kalender nach dem Mond richtet. | Es ist aber einer von zwei möglichen Tagen.", "لا أستطيع أن أحدده بدقة إلا قبل وقت قصير، لأن التقويم يعتمد على القمر. | لكنه أحد يومين محتملين."],
    ["B", "Dann trage ich Sie für beide Tage vorläufig ein. | Den anderen Tag geben Sie dann wieder frei.", "إذن أسجّلك مبدئياً في اليومين. | ثم تعيدين اليوم الآخر."],
    ["A", "Das ist eine super Lösung. | Ich kann dafür gern an Weihnachten arbeiten.", "هذا حل ممتاز. | أستطيع مقابل ذلك أن أعمل في عيد الميلاد بكل سرور."],
    ["B", "Oh, das freut die Kollegen bestimmt!", "أوه، هذا سيُسعد الزملاء بالتأكيد!"],
    ["A", "Dann wünsche ich Ihnen schon mal frohe Weihnachten.", "إذن أتمنى لك من الآن عيد ميلاد سعيداً."],
    ["B", "Danke, und Ihnen ein schönes Fest!", "شكراً، ولكِ عيداً سعيداً!"]
  ],
  phrases: [
    ["Urlaub beantragen", "طلب إجازة"],
    ["Das kann ich erst kurz vorher sagen.", "لا أستطيع قوله إلا قبل وقت قصير."],
    ["vorläufig eintragen", "يسجّل مبدئياً"],
    ["Das ist eine super Lösung.", "هذا حل ممتاز."],
    ["Ich wünsche Ihnen ein schönes Fest!", "أتمنى لك عيداً سعيداً!"]
  ],
  vocab: [
    ["das Opferfest", "عيد الأضحى"],
    ["das Festgebet", "صلاة العيد"],
    ["der Urlaubstag, -e", "يوم الإجازة"],
    ["der Mond", "القمر"],
    ["das Datum, die Daten", "التاريخ"],
    ["Weihnachten", "عيد الميلاد"]
  ],
  tip: "عيدا المسلمين هما عيد الفطر وعيد الأضحى. لأن التقويم الهجري قمري يتقدم موعد العيد كل سنة بنحو أحد عشر يوماً، وقد تبدأ بعض الجاليات قبل يوم أو بعد يوم. اطلب الإجازة مبكراً وقدّم بديلاً. هذا للتدرّب على اللغة فقط. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Wofür möchte Mariam Urlaub?", qa: "لماذا تريد مريم إجازة؟", o: ["Für eine Reise", "Für das Opferfest", "Für einen Arzttermin"], a: 1, e: "«Für das Opferfest.»" },
    { q: "Was macht man morgens am Fest?", qa: "ماذا يفعلون صباح العيد؟", o: ["Arbeiten", "Zum Festgebet gehen", "Einkaufen"], a: 1, e: "«Morgens gehen wir zum Festgebet»." },
    { q: "Warum kennt Mariam das Datum nicht sicher?", qa: "لماذا لا تعرف مريم التاريخ بدقة؟", o: ["Sie hat es vergessen", "Der Kalender richtet sich nach dem Mond", "Die Moschee ist zu"], a: 1, e: "«weil sich der Kalender nach dem Mond richtet»." },
    { q: "Was bietet Mariam an?", qa: "ماذا تعرض مريم؟", o: ["Mehr Geld", "An Weihnachten zu arbeiten", "Zwei Wochen Urlaub"], a: 1, e: "«Ich kann dafür gern an Weihnachten arbeiten.»" },
    { q: "Ergänzen Sie: „Ich möchte einen Tag Urlaub …“", qa: "أكمل الجملة", t: 1, a: ["beantragen"], s: "Ich möchte einen Tag Urlaub beantragen.", e: "beantragen = يطلب رسمياً." }
  ]
},
{
  id: "isl07", col: "isl", level: 2, topic: "religion",
  title: "Fragen zum Kopftuch", title_ar: "أسئلة عن الحجاب",
  setting_ar: "في دورة الاندماج تسأل زميلة ألمانية في الاستراحة زميلتها هبة عن الحجاب.",
  speakers: { A: { name: "Anna", role: "زميلة في الدورة", g: "f" }, B: { name: "Hiba", role: "مشاركة في الدورة", g: "f" } },
  lines: [
    ["A", "Hiba, darf ich dich etwas Persönliches fragen?", "هبة، هل أستطيع أن أسألك سؤالاً شخصياً؟"],
    ["B", "Klar, frag ruhig.", "طبعاً، اسألي."],
    ["A", "Warum trägst du ein Kopftuch? | Musst du das tragen?", "لماذا ترتدين الحجاب؟ | هل يجب عليك أن ترتديه؟"],
    ["B", "Niemand zwingt mich. | Für mich gehört das Kopftuch zu meinem Glauben.", "لا أحد يجبرني. | الحجاب بالنسبة لي جزء من ديني."],
    ["A", "Seit wann trägst du es?", "منذ متى ترتدينه؟"],
    ["B", "Seit ich sechzehn bin. | Das war meine eigene Entscheidung.", "منذ أن كان عمري ستة عشر عاماً. | كان ذلك قراري الشخصي."],
    ["A", "Und trägst du es auch zu Hause?", "وهل ترتدينه في البيت أيضاً؟"],
    ["B", "Nein, zu Hause bei der Familie nicht. | Nur draußen und wenn fremde Männer da sind.", "لا، ليس في البيت مع العائلة. | فقط في الخارج وعندما يكون هناك رجال غرباء."],
    ["A", "Ich habe gehört, dass es manche Frauen schwer haben, mit Kopftuch eine Arbeit zu finden.", "سمعت أن بعض النساء يجدن صعوبة في إيجاد عمل مع الحجاب."],
    ["B", "Ja, das passiert leider. | Aber ich habe gute Erfahrungen gemacht, in meinem Praktikum war es kein Problem.", "نعم، هذا يحدث للأسف. | لكن تجربتي كانت جيدة، في تدريبي العملي لم تكن هناك مشكلة."],
    ["A", "Danke, dass du so offen erzählst.", "شكراً لأنك تتحدثين بهذا الانفتاح."],
    ["B", "Gern! | Fragen ist immer besser als Vorurteile.", "بكل سرور! | السؤال دائماً أفضل من الأحكام المسبقة."]
  ],
  phrases: [
    ["Darf ich dich etwas Persönliches fragen?", "هل أستطيع أن أسألك سؤالاً شخصياً؟"],
    ["Frag ruhig!", "اسأل/اسألي براحتك!"],
    ["Niemand zwingt mich.", "لا أحد يجبرني."],
    ["Das war meine eigene Entscheidung.", "كان ذلك قراري الشخصي."],
    ["gute Erfahrungen machen", "يمر بتجارب جيدة"],
    ["Fragen ist besser als Vorurteile.", "السؤال أفضل من الأحكام المسبقة."]
  ],
  vocab: [
    ["das Kopftuch, die Kopftücher", "الحجاب / غطاء الرأس"],
    ["der Glaube", "الإيمان / الدين"],
    ["zwingen", "يجبر"],
    ["die Entscheidung, -en", "القرار"],
    ["das Praktikum, die Praktika", "التدريب العملي"],
    ["das Vorurteil, -e", "الحكم المسبق"]
  ],
  tip: "يُستدل للحجاب عادةً بسورة النور 24:31. الإجابات في هذا الحوار شخصية للتدرّب على اللغة؛ لا تحتاج إلى نقاش فقهي مع زملائك. إذا شعرت بتمييز في البحث عن عمل فهناك مراكز استشارة ضد التمييز. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Muss Hiba das Kopftuch tragen?", qa: "هل هبة مجبرة على الحجاب؟", o: ["Ja, ihr Vater will es", "Niemand zwingt sie", "Nur in der Schule"], a: 1, e: "«Niemand zwingt mich.»" },
    { q: "Seit wann trägt Hiba das Kopftuch?", qa: "منذ متى ترتدي هبة الحجاب؟", o: ["Seit sie zehn ist", "Seit sie sechzehn ist", "Seit gestern"], a: 1, e: "«Seit ich sechzehn bin.»" },
    { q: "Trägt sie es zu Hause?", qa: "هل ترتديه في البيت؟", o: ["Ja, immer", "Nein, nicht bei der Familie", "Nur beim Essen"], a: 1, e: "«zu Hause bei der Familie nicht»." },
    { q: "Wie war es im Praktikum?", qa: "كيف كان الوضع في التدريب العملي؟", o: ["Schwierig", "Kein Problem", "Sie hat abgebrochen"], a: 1, e: "«in meinem Praktikum war es kein Problem»." },
    { q: "Ergänzen Sie: „Das war meine eigene …“", qa: "أكمل الجملة", t: 1, a: ["entscheidung"], s: "Das war meine eigene Entscheidung.", e: "die Entscheidung = القرار." }
  ]
},
{
  id: "isl08", col: "isl", level: 1, topic: "religion",
  title: "Besuch in der Moschee", title_ar: "زيارة المسجد",
  setting_ar: "يوم المسجد المفتوح. يأخذ خالد جاره الألماني توماس في زيارة إلى المسجد.",
  speakers: { A: { name: "Thomas", role: "جار ألماني", g: "m" }, B: { name: "Khalid", role: "جار مسلم", g: "m" } },
  lines: [
    ["A", "Darf ich als Christ überhaupt in die Moschee?", "هل يُسمح لي كمسيحي أن أدخل المسجد أصلاً؟"],
    ["B", "Natürlich, du bist herzlich willkommen. | Heute ist der Tag der offenen Moschee.", "طبعاً، أهلاً وسهلاً بك. | اليوم هو يوم المسجد المفتوح."],
    ["A", "Muss ich etwas Besonderes beachten?", "هل يجب أن أنتبه لشيء خاص؟"],
    ["B", "Zieh bitte die Schuhe aus, bevor du in den Gebetsraum gehst. | Dort stehen Regale für die Schuhe.", "اخلع حذاءك من فضلك قبل أن تدخل قاعة الصلاة. | هناك رفوف للأحذية."],
    ["A", "Warum liegt hier überall Teppich?", "لماذا يوجد سجاد في كل مكان هنا؟"],
    ["B", "Weil wir auf dem Boden beten. | Der Teppich muss sauber bleiben.", "لأننا نصلي على الأرض. | ويجب أن يبقى السجاد نظيفاً."],
    ["A", "Und was ist diese Nische in der Wand?", "وما هذه الفجوة في الجدار؟"],
    ["B", "Das ist die Gebetsnische. | Sie zeigt die Richtung nach Mekka, zur Kaaba.", "هذا هو المحراب. | يدل على الاتجاه نحو مكة، نحو الكعبة."],
    ["A", "Und der Mann vorne, ist das der Imam?", "والرجل في الأمام، هل هو الإمام؟"],
    ["B", "Ja, er leitet das Gebet und hält am Freitag die Predigt. | Gleich kannst du ihm Fragen stellen.", "نعم، هو يؤم الصلاة ويلقي خطبة الجمعة. | بعد قليل يمكنك أن تطرح عليه أسئلة."],
    ["A", "Darf ich Fotos machen?", "هل يمكنني التقاط صور؟"],
    ["B", "Frag am besten vorher, und bitte nicht während des Gebets.", "الأفضل أن تسأل قبل ذلك، ومن فضلك ليس أثناء الصلاة."],
    ["A", "Danke, dass du mich mitgenommen hast!", "شكراً لأنك أخذتني معك!"]
  ],
  phrases: [
    ["Du bist herzlich willkommen.", "أهلاً وسهلاً بك."],
    ["Muss ich etwas beachten?", "هل يجب أن أنتبه لشيء؟"],
    ["Zieh bitte die Schuhe aus.", "اخلع حذاءك من فضلك."],
    ["Fragen stellen", "يطرح أسئلة"],
    ["Danke, dass du mich mitgenommen hast!", "شكراً لأنك أخذتني معك!"]
  ],
  vocab: [
    ["die Moschee, -n", "المسجد"],
    ["der Gebetsraum", "قاعة الصلاة"],
    ["der Teppich, -e", "السجاد"],
    ["die Gebetsnische", "المحراب"],
    ["die Richtung, -en", "الاتجاه"],
    ["der Imam", "الإمام"],
    ["die Predigt, -en", "الخطبة"]
  ],
  tip: "يوم المسجد المفتوح في ألمانيا هو 3 أكتوبر من كل عام. اتجاه القبلة نحو الكعبة. إذا زارك ألماني في المسجد فاشرح له ببساطة وابتسامة؛ كثير من المساجد ترحب بالزوار وتقدم جولات. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Wann ist der Tag der offenen Moschee?", qa: "متى يوم المسجد المفتوح؟", o: ["Heute", "Morgen", "Am Freitag"], a: 0, e: "«Heute ist der Tag der offenen Moschee.»" },
    { q: "Was muss Thomas vor dem Gebetsraum tun?", qa: "ماذا يجب أن يفعل توماس قبل قاعة الصلاة؟", o: ["Die Jacke ausziehen", "Die Schuhe ausziehen", "Die Hände waschen"], a: 1, e: "«Zieh bitte die Schuhe aus»." },
    { q: "Was zeigt die Gebetsnische?", qa: "على ماذا يدل المحراب؟", o: ["Den Ausgang", "Die Richtung nach Mekka", "Die Uhrzeit"], a: 1, e: "«Sie zeigt die Richtung nach Mekka»." },
    { q: "Wann soll man keine Fotos machen?", qa: "متى لا يجوز التصوير؟", o: ["Am Eingang", "Während des Gebets", "Im Café"], a: 1, e: "«bitte nicht während des Gebets»." },
    { q: "Ergänzen Sie: „Du bist herzlich …“", qa: "أكمل الجملة", t: 1, a: ["willkommen"], s: "Du bist herzlich willkommen.", e: "willkommen = مرحب به." }
  ]
},
{
  id: "isl09", col: "isl", level: 1, topic: "religion",
  title: "Halal essen auf einer Party", title_ar: "طعام حلال في حفلة",
  setting_ar: "سارة دعت زميلتها نادية إلى حفلة عيد ميلادها، وتتصل بها قبل الحفلة لتسألها عن الطعام.",
  speakers: { A: { name: "Sarah", role: "صديقة ألمانية", g: "f" }, B: { name: "Nadia", role: "صديقة مسلمة", g: "f" } },
  lines: [
    ["A", "Hallo Nadia! | Ich plane gerade das Essen für meine Party. | Was darfst du denn essen?", "مرحباً نادية! | أنا أخطط الآن لطعام حفلتي. | ماذا يُسمح لك أن تأكلي؟"],
    ["B", "Das ist lieb, dass du fragst! | Ich esse kein Schweinefleisch und trinke keinen Alkohol.", "لطيف أنك تسألين! | لا آكل لحم الخنزير ولا أشرب الكحول."],
    ["A", "Und Rindfleisch oder Hähnchen?", "وماذا عن لحم البقر أو الدجاج؟"],
    ["B", "Am liebsten halal, also vom Halal-Metzger. | Aber mach dir keinen Stress, vegetarisch ist auch völlig okay.", "الأفضل أن يكون حلالاً، أي من جزار حلال. | لكن لا تقلقي، الطعام النباتي مقبول تماماً."],
    ["A", "Ich wollte Gummibärchen kaufen. | Geht das?", "كنت أريد أن أشتري حلوى الدببة الجيلاتينية. | هل هذا ممكن؟"],
    ["B", "Normale Gummibärchen haben meistens Gelatine vom Schwein. | Es gibt aber welche ohne Gelatine oder mit Halal-Gelatine.", "الحلوى العادية فيها غالباً جيلاتين من الخنزير. | لكن توجد أنواع بدون جيلاتين أو بجيلاتين حلال."],
    ["A", "Gut, dass du das sagst! | Und beim Grillen?", "جيد أنك قلت ذلك! | وعند الشواء؟"],
    ["B", "Vielleicht ein eigener Grill oder Alufolie für mein Essen, damit es nicht mit Schweinefleisch in Kontakt kommt.", "ربما شوّاية منفصلة أو ورق ألومنيوم لطعامي، حتى لا يلامس لحم الخنزير."],
    ["A", "Das ist kein Problem. | Ich kaufe Halloumi und Gemüsespieße.", "هذه ليست مشكلة. | سأشتري جبنة حلومي وأسياخ خضار."],
    ["B", "Super, Halloumi liebe ich! | Soll ich etwas mitbringen?", "رائع، أحب الحلومي! | هل أحضر شيئاً معي؟"],
    ["A", "Wenn du magst, einen Salat oder ein Dessert.", "إذا أحببتِ، سلطة أو حلوى."],
    ["B", "Ich bringe Baklava mit. | Bis Samstag!", "سأحضر البقلاوة. | إلى اللقاء يوم السبت!"]
  ],
  phrases: [
    ["Das ist lieb, dass du fragst!", "لطيف أنك تسأل/تسألين!"],
    ["Mach dir keinen Stress.", "لا تقلق/تقلقي."],
    ["Gut, dass du das sagst!", "جيد أنك قلت ذلك!"],
    ["Soll ich etwas mitbringen?", "هل أحضر شيئاً معي؟"],
    ["am liebsten", "الأفضل عندي"]
  ],
  vocab: [
    ["das Rindfleisch", "لحم البقر"],
    ["das Hähnchen", "الدجاج"],
    ["der Metzger, -", "الجزار"],
    ["die Gummibärchen (Pl.)", "حلوى الدببة الجيلاتينية"],
    ["die Alufolie", "ورق الألومنيوم"],
    ["der Grill, -s", "الشوّاية"]
  ],
  tip: "تحريم لحم الخنزير ثابت في البقرة 2:173. أما تفاصيل الذبح واللحوم والجيلاتين ففيها أقوال مختلفة بين العلماء، لذلك تعبّر نادية عن تفضيلها الشخصي فقط. هذا الحوار للتدرّب على اللغة وليس فتوى. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Was isst Nadia nicht?", qa: "ماذا لا تأكل نادية؟", o: ["Hähnchen", "Schweinefleisch", "Gemüse"], a: 1, e: "«Ich esse kein Schweinefleisch»." },
    { q: "Was ist das Problem mit normalen Gummibärchen?", qa: "ما المشكلة في الحلوى العادية؟", o: ["Zu viel Zucker", "Gelatine vom Schwein", "Sie sind teuer"], a: 1, e: "«haben meistens Gelatine vom Schwein»." },
    { q: "Was wünscht sich Nadia beim Grillen?", qa: "ماذا تتمنى نادية عند الشواء؟", o: ["Mehr Fleisch", "Einen eigenen Grill oder Alufolie", "Kein Grillen"], a: 1, e: "«ein eigener Grill oder Alufolie»." },
    { q: "Was bringt Nadia mit?", qa: "ماذا تحضر نادية؟", o: ["Salat", "Baklava", "Saft"], a: 1, e: "«Ich bringe Baklava mit.»" },
    { q: "Ergänzen Sie: „Soll ich etwas …?“", qa: "أكمل الجملة", t: 1, a: ["mitbringen"], s: "Soll ich etwas mitbringen?", e: "mitbringen = يحضر معه." }
  ]
},
{
  id: "isl10", col: "isl", level: 2, topic: "religion",
  title: "Beileid aussprechen", title_ar: "تقديم التعزية",
  setting_ar: "توفي والد الزميل باسل في سوريا. الزميلة كاترين تريد أن تعزيه ولا تعرف ماذا تقول.",
  speakers: { A: { name: "Katrin", role: "زميلة", g: "f" }, B: { name: "Basil", role: "زميل مسلم", g: "m" } },
  lines: [
    ["A", "Basil, ich habe gehört, dass dein Vater gestorben ist. | Mein herzliches Beileid.", "باسل، سمعت أن والدك توفي. | أحرّ التعازي."],
    ["B", "Danke, Katrin. | Das ist lieb von dir.", "شكراً يا كاترين. | هذا لطف منك."],
    ["A", "Ich weiß nicht genau, was man bei euch in so einem Moment sagt.", "لا أعرف بالضبط ماذا يقال عندكم في مثل هذه اللحظة."],
    ["B", "Wir sagen: Inna lillahi wa inna ilaihi radschiun. | Das heißt: Wir gehören Allah, und zu Ihm kehren wir zurück.", "نحن نقول: إنا لله وإنا إليه راجعون. | معناها: نحن ملك لله، وإليه نعود."],
    ["A", "Das ist ein schöner Gedanke. | Steht das im Koran?", "هذه فكرة جميلة. | هل هذا في القرآن؟"],
    ["B", "Ja, in der zweiten Sure. | Aber es reicht völlig, wenn du „Mein Beileid“ sagst.", "نعم، في السورة الثانية. | لكن يكفي تماماً أن تقولي «تعازيّ»."],
    ["A", "Kann ich irgendetwas für dich tun?", "هل أستطيع أن أفعل شيئاً من أجلك؟"],
    ["B", "Ich fliege morgen zur Beerdigung. | Kannst du in der Zeit meine Kunden übernehmen?", "سأسافر غداً إلى الجنازة. | هل يمكنك أن تتولي زبائني في هذه الفترة؟"],
    ["A", "Natürlich, mach dir darüber keine Sorgen. | Wie lange bist du weg?", "طبعاً، لا تقلق بشأن ذلك. | كم ستغيب؟"],
    ["B", "Eine Woche, ich habe schon Sonderurlaub beantragt.", "أسبوعاً، وقد طلبت إجازة خاصة."],
    ["A", "Ich wünsche dir und deiner Familie viel Kraft.", "أتمنى لك ولعائلتك الكثير من القوة."],
    ["B", "Danke, das bedeutet mir sehr viel.", "شكراً، هذا يعني لي الكثير."]
  ],
  phrases: [
    ["Mein herzliches Beileid.", "أحرّ التعازي."],
    ["Das ist lieb von dir.", "هذا لطف منك."],
    ["Kann ich etwas für dich tun?", "هل أستطيع أن أفعل شيئاً من أجلك؟"],
    ["Mach dir keine Sorgen.", "لا تقلق."],
    ["Ich wünsche dir viel Kraft.", "أتمنى لك الكثير من القوة."]
  ],
  vocab: [
    ["sterben (ist gestorben)", "يموت (مات)"],
    ["das Beileid", "التعزية"],
    ["die Beerdigung, -en", "الجنازة / الدفن"],
    ["übernehmen", "يتولّى"],
    ["der Sonderurlaub", "الإجازة الخاصة"],
    ["die Kraft, die Kräfte", "القوة"]
  ],
  tip: "«إنا لله وإنا إليه راجعون» من سورة البقرة 2:156. في ألمانيا يقول الناس عادة «Mein herzliches Beileid» أو «Ich wünsche dir viel Kraft». من حقوق المسلم على المسلم اتباع الجنائز (البخاري 1240، مسلم 2162). الإجازة الخاصة تحددها العقود والقوانين — هذا للتدرّب على اللغة فقط. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Was ist passiert?", qa: "ماذا حدث؟", o: ["Basil ist krank", "Basils Vater ist gestorben", "Basil hat gekündigt"], a: 1, e: "«dein Vater gestorben ist»." },
    { q: "Wo steht der Satz „Inna lillahi …“?", qa: "أين ترد عبارة «إنا لله…»؟", o: ["In einem Gedicht", "In der zweiten Sure", "Im Grundgesetz"], a: 1, e: "«in der zweiten Sure»." },
    { q: "Was soll Katrin übernehmen?", qa: "ماذا ستتولى كاترين؟", o: ["Die Beerdigung", "Basils Kunden", "Den Flug"], a: 1, e: "«meine Kunden übernehmen»." },
    { q: "Wie lange ist Basil weg?", qa: "كم سيغيب باسل؟", o: ["Einen Tag", "Eine Woche", "Einen Monat"], a: 1, e: "«Eine Woche»." },
    { q: "Ergänzen Sie: „Mein herzliches …“", qa: "أكمل الجملة", t: 1, a: ["beileid"], s: "Mein herzliches Beileid.", e: "das Beileid = التعزية." }
  ]
},
{
  id: "isl11", col: "isl", level: 2, topic: "religion",
  title: "Die Nachbarin fragt nach dem Ramadan", title_ar: "الجارة تسأل عن رمضان",
  setting_ar: "في الدرج تلتقي الجارة المسنّة السيدة هوفمان بجارها يوسف ومعه صحن طعام.",
  speakers: { A: { name: "Frau Hoffmann", role: "جارة مسنّة", g: "f" }, B: { name: "Yusuf", role: "جار مسلم", g: "m" } },
  lines: [
    ["A", "Guten Abend, Herr Yusuf! | Bei Ihnen ist es abends immer so lebhaft. | Feiern Sie etwas?", "مساء الخير يا سيد يوسف! | عندكم الجو دائماً حيوي في المساء. | هل تحتفلون بشيء؟"],
    ["B", "Guten Abend! | Entschuldigung, falls es zu laut ist. | Es ist Ramadan, wir essen erst nach Sonnenuntergang zusammen.", "مساء الخير! | عذراً إذا كان الصوت عالياً. | إنه رمضان، ونحن نأكل معاً فقط بعد غروب الشمس."],
    ["A", "Ach, nein, laut ist es nicht. | Ich war nur neugierig.", "لا، الصوت ليس عالياً. | كنت فقط فضولية."],
    ["B", "Das Fastenbrechen am Abend heißt Iftar. | Meine Frau hat Linsensuppe gekocht. | Möchten Sie probieren?", "الإفطار في المساء اسمه «إفطار». | زوجتي طبخت شوربة عدس. | هل تحبين أن تتذوقي؟"],
    ["A", "Oh, das ist aber nett! | Sind Sie sicher?", "أوه، هذا لطيف حقاً! | هل أنت متأكد؟"],
    ["B", "Ja, natürlich. | Im Ramadan teilt man gern mit den Nachbarn.", "نعم طبعاً. | في رمضان نحب أن نتقاسم الطعام مع الجيران."],
    ["A", "Und morgens, frühstücken Sie dann gar nicht?", "وفي الصباح، ألا تفطرون أبداً؟"],
    ["B", "Doch, ganz früh, vor der Morgendämmerung. | Das nennt man Suhur.", "بلى، مبكراً جداً، قبل الفجر. | هذا اسمه السحور."],
    ["A", "Da muss man ja mitten in der Nacht aufstehen!", "إذن يجب أن يستيقظ الإنسان في منتصف الليل!"],
    ["B", "Ja, gegen vier Uhr. | Daran gewöhnt man sich.", "نعم، حوالي الرابعة. | يعتاد الإنسان على ذلك."],
    ["A", "Vielen Dank für die Suppe. | Ich bringe Ihnen morgen den Teller zurück.", "شكراً جزيلاً على الشوربة. | سأعيد لك الصحن غداً."],
    ["B", "Gern geschehen. | Guten Appetit und einen schönen Abend!", "عفواً. | بالهناء والشفاء وأمسية سعيدة!"]
  ],
  phrases: [
    ["Feiern Sie etwas?", "هل تحتفلون بشيء؟"],
    ["Entschuldigung, falls es zu laut ist.", "عذراً إذا كان الصوت عالياً."],
    ["Ich war nur neugierig.", "كنت فقط فضولياً/فضولية."],
    ["Möchten Sie probieren?", "هل تحب/تحبين أن تتذوق؟"],
    ["Gern geschehen.", "عفواً / لا شكر على واجب."]
  ],
  vocab: [
    ["lebhaft", "حيوي"],
    ["das Fastenbrechen", "الإفطار"],
    ["die Linsensuppe", "شوربة العدس"],
    ["teilen", "يتقاسم / يشارك"],
    ["der Teller, -", "الصحن"],
    ["neugierig", "فضولي"]
  ],
  tip: "الإحسان إلى الجار من الأخلاق الثابتة: «ما زال يوصيني جبريل بالجار حتى ظننت أنه سيورثه» (البخاري 6014، مسلم 2624). والسحور سنّة: «تسحروا فإن في السحور بركة» (البخاري 1923، مسلم 1095). صحن طعام صغير للجيران في رمضان يفتح باب التعارف. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Warum ist es abends lebhaft?", qa: "لماذا يكون الجو حيوياً في المساء؟", o: ["Eine Hochzeit", "Iftar im Ramadan", "Ein Geburtstag"], a: 1, e: "«wir essen erst nach Sonnenuntergang zusammen»." },
    { q: "Was hat Yusufs Frau gekocht?", qa: "ماذا طبخت زوجة يوسف؟", o: ["Reis", "Linsensuppe", "Kuchen"], a: 1, e: "«Linsensuppe»." },
    { q: "Wann isst man Suhur?", qa: "متى يأكل الصائم السحور؟", o: ["Am Mittag", "Vor der Morgendämmerung", "Nach dem Abendessen"], a: 1, e: "«ganz früh, vor der Morgendämmerung»." },
    { q: "Was bringt Frau Hoffmann morgen zurück?", qa: "ماذا ستعيد السيدة هوفمان غداً؟", o: ["Die Suppe", "Den Teller", "Den Schlüssel"], a: 1, e: "«den Teller zurück»." },
    { q: "Ergänzen Sie: „Gern …“", qa: "أكمل الجملة", t: 1, a: ["geschehen"], s: "Gern geschehen.", e: "Gern geschehen = عفواً." }
  ]
},
{
  id: "isl12", col: "isl", level: 3, topic: "religion",
  title: "Was sind die fünf Säulen?", title_ar: "ما أركان الإسلام الخمسة؟",
  setting_ar: "في استراحة القهوة يسأل الزميل ماركوس زميله طارق أسئلة عن أساسيات الإسلام.",
  speakers: { A: { name: "Markus", role: "زميل في المكتب", g: "m" }, B: { name: "Tarek", role: "زميل مسلم", g: "m" } },
  lines: [
    ["A", "Tarek, man hört so viel über den Islam. | Was ist denn eigentlich das Wichtigste?", "طارق، يسمع المرء الكثير عن الإسلام. | ما الأهم في الحقيقة؟"],
    ["B", "Die Grundlage sind die fünf Säulen. | Das ist in einem bekannten Hadith überliefert.", "الأساس هو الأركان الخمسة. | هذا مروي في حديث مشهور."],
    ["A", "Und welche sind das?", "وما هي؟"],
    ["B", "Erstens das Glaubensbekenntnis: Es gibt keinen Gott außer Allah, und Muhammad ist sein Gesandter. | Zweitens das tägliche Gebet.", "أولاً الشهادتان: لا إله إلا الله، ومحمد رسوله. | ثانياً الصلاة اليومية."],
    ["A", "Das sind die fünf Gebete am Tag, oder?", "هذه هي الصلوات الخمس في اليوم، صحيح؟"],
    ["B", "Genau. | Drittens die Zakat, eine Pflichtabgabe für Bedürftige. | Viertens das Fasten im Ramadan.", "بالضبط. | ثالثاً الزكاة، وهي فريضة مالية للمحتاجين. | رابعاً صوم رمضان."],
    ["A", "Und fünftens?", "وخامساً؟"],
    ["B", "Die Pilgerfahrt nach Mekka, aber nur für den, der es gesundheitlich und finanziell kann.", "الحج إلى مكة، لكن فقط لمن يستطيع صحياً ومادياً."],
    ["A", "Interessant. | Und woran glaubt ihr?", "مثير للاهتمام. | وبماذا تؤمنون؟"],
    ["B", "An Allah, an die Engel, an die Bücher Gottes, an die Gesandten, an den Jüngsten Tag und an die Vorherbestimmung. | Das sind die sechs Glaubensgrundsätze.", "بالله، وبالملائكة، وبالكتب، وبالرسل، وباليوم الآخر، وبالقدر. | هذه أركان الإيمان الستة."],
    ["A", "Glaubt ihr auch an Jesus?", "هل تؤمنون بعيسى أيضاً؟"],
    ["B", "Ja, als einen großen Propheten, so wie Moses und Abraham.", "نعم، كنبي عظيم، مثل موسى وإبراهيم."],
    ["A", "Das wusste ich nicht. | Danke für die Erklärung!", "لم أكن أعرف ذلك. | شكراً على الشرح!"]
  ],
  phrases: [
    ["Was ist das Wichtigste?", "ما الأهم؟"],
    ["Die Grundlage ist …", "الأساس هو …"],
    ["erstens, zweitens, drittens", "أولاً، ثانياً، ثالثاً"],
    ["Woran glaubt ihr?", "بماذا تؤمنون؟"],
    ["Danke für die Erklärung!", "شكراً على الشرح!"]
  ],
  vocab: [
    ["die Säule, -n", "الركن / العمود"],
    ["das Glaubensbekenntnis", "الشهادة"],
    ["die Pflichtabgabe", "الفريضة المالية (الزكاة)"],
    ["bedürftig", "محتاج"],
    ["die Pilgerfahrt", "الحج"],
    ["überliefert", "مروي / منقول"]
  ],
  tip: "الأركان الخمسة: «بني الإسلام على خمس» (البخاري 8، مسلم 16)، والحج «لمن استطاع إليه سبيلاً» (آل عمران 3:97). أركان الإيمان الستة من حديث جبريل (مسلم 8). والإيمان بالرسل جميعاً في البقرة 2:285: «لا نفرق بين أحد من رسله». وذكر إبراهيم وموسى وعيسى عليهم السلام في البقرة 2:136. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Woher kommen die fünf Säulen?", qa: "من أين أخذت الأركان الخمسة؟", o: ["Aus einem Buch über Deutschland", "Aus einem bekannten Hadith", "Vom Imam"], a: 1, e: "«in einem bekannten Hadith überliefert»." },
    { q: "Was ist die dritte Säule?", qa: "ما الركن الثالث؟", o: ["Das Fasten", "Die Zakat", "Die Pilgerfahrt"], a: 1, e: "«Drittens die Zakat»." },
    { q: "Wer muss nach Mekka pilgern?", qa: "من يجب عليه الحج؟", o: ["Jeder Muslim jedes Jahr", "Wer es gesundheitlich und finanziell kann", "Nur der Imam"], a: 1, e: "«nur für den, der es … kann»." },
    { q: "Wie viele Glaubensgrundsätze gibt es?", qa: "كم عدد أركان الإيمان؟", o: ["Fünf", "Sechs", "Sieben"], a: 1, e: "«die sechs Glaubensgrundsätze»." },
    { q: "Ergänzen Sie: „Danke für die …!“", qa: "أكمل الجملة", t: 1, a: ["erklärung"], s: "Danke für die Erklärung!", e: "die Erklärung = الشرح." }
  ]
},
{
  id: "isl13", col: "isl", level: 2, topic: "religion",
  title: "Was bedeutet Dschihad?", title_ar: "ما معنى الجهاد؟",
  setting_ar: "في استراحة القهوة يسأل الزميل توبياس زميله كريم عن كلمة سمعها في نشرة الأخبار.",
  speakers: { A: { name: "Tobias", role: "زميل في المكتب", g: "m" }, B: { name: "Karim", role: "زميل مسلم", g: "m" } },
  lines: [
    ["A", "Karim, darf ich dich etwas fragen? | Im Fernsehen fällt oft das Wort Dschihad. | Viele denken dabei an Krieg.", "كريم، هل أستطيع أن أسألك شيئاً؟ | في التلفزيون كثيراً ما تُذكر كلمة جهاد. | وكثير من الناس يفكرون عندها في الحرب."],
    ["B", "Das Wort bedeutet zuerst: sich anstrengen, sich mühen. | Auf Arabisch heißt Krieg „harb“, nicht Dschihad.", "الكلمة تعني أولاً: أن يجتهد الإنسان ويبذل جهده. | وكلمة الحرب بالعربية «حرب»، وليست «جهاد»."],
    ["A", "Aber in den Nachrichten geht es doch oft um Gewalt?", "لكن في الأخبار كثيراً ما يكون الحديث عن العنف؟"],
    ["B", "Es gibt im Koran auch Regeln für den Kampf, aber nur zur Verteidigung und ohne Übertretung. | Unschuldige zu töten ist verboten.", "في القرآن أيضاً أحكام للقتال، لكن للدفاع ومن دون اعتداء. | وقتل الأبرياء محرّم."],
    ["A", "Und im Alltag? | Was heißt Dschihad dann für dich?", "وفي الحياة اليومية؟ | ماذا يعني الجهاد عندك إذن؟"],
    ["B", "Zum Beispiel ehrlich zu bleiben, meinen Eltern beizustehen und mich zu beherrschen. | Der Prophet hat einem Mann gesagt: Wenn deine Eltern leben, dann mühe dich für sie.", "مثلاً أن أبقى صادقاً، وأن أقف مع والديّ، وأن أضبط نفسي. | النبي ﷺ قال لرجل: إذا كان والداك على قيد الحياة فجاهد فيهما."],
    ["A", "Das klingt ganz anders als im Fernsehen.", "هذا يبدو مختلفاً تماماً عما في التلفزيون."],
    ["B", "Deshalb erkläre ich das lieber selbst, mit Quellen. | Nicht jeder, der das Wort benutzt, meint dasselbe.", "لذلك أفضّل أن أشرحه بنفسي، مع المصادر. | وليس كل من يستخدم الكلمة يقصد المعنى نفسه."]
  ],
  phrases: [
    ["sich anstrengen", "يبذل جهده / يجتهد"],
    ["zur Verteidigung", "للدفاع"],
    ["ohne Übertretung", "من دون اعتداء"],
    ["Unschuldige töten ist verboten.", "قتل الأبرياء محرّم."],
    ["Das klingt ganz anders.", "هذا يبدو مختلفاً تماماً."]
  ],
  vocab: [
    ["der Dschihad", "الجهاد"],
    ["die Nachricht, -en", "الخبر / النشرة"],
    ["die Gewalt", "العنف"],
    ["unschuldig", "بريء"],
    ["beistehen", "يقف مع / يساند"]
  ],
  tip: "معنى الجذر «جهد» هو بذل الوسع (العنكبوت 29:69، والفرقان 25:52: الجهاد بالقرآن). القتال للدفاع بلا اعتداء في البقرة 2:190، وتحريم قتل النساء والصبيان في البخاري 3015 ومسلم 1744. وحديث خدمة الوالدين: البخاري 3004. لا تستخدم حديث «الجهاد الأكبر والأصغر» فهو ضعيف عند أهل الحديث. هذا الحوار للتدرّب على اللغة فقط. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Was bedeutet das Wort Dschihad zuerst?", qa: "ما المعنى الأول لكلمة جهاد؟", o: ["Heiliger Krieg", "Sich anstrengen", "Ein Fest"], a: 1, e: "«sich anstrengen, sich mühen»." },
    { q: "Wie heißt „Krieg“ auf Arabisch?", qa: "ما كلمة «حرب» بالعربية؟", o: ["Dschihad", "Harb", "Salam"], a: 1, e: "«heißt Krieg „harb“»." },
    { q: "Was sagte der Prophet zu dem Mann mit lebenden Eltern?", qa: "ماذا قال النبي للرجل الذي والداه على قيد الحياة؟", o: ["Geh in den Kampf", "Mühe dich für sie", "Warte ein Jahr"], a: 1, e: "«dann mühe dich für sie»." },
    { q: "Ist das Töten Unschuldiger erlaubt?", qa: "هل قتل الأبرياء جائز؟", o: ["Ja, im Krieg", "Nein, es ist verboten", "Nur nachts"], a: 1, e: "«Unschuldige zu töten ist verboten.»" },
    { q: "Ergänzen Sie: „Auf Arabisch heißt Krieg …“", qa: "أكمل الجملة", t: 1, a: ["harb", "harb"], s: "Auf Arabisch heißt Krieg „harb“.", e: "harb = حرب." }
  ]
},
{
  id: "isl14", col: "isl", level: 2, topic: "religion",
  title: "Keine Sorgen um morgen – Tawakkul", title_ar: "لا تقلق من الغد — التوكّل",
  setting_ar: "عقد سارة ينتهي بعد شهرين. تتحدث مع زميلتها هدى في المطبخ الصغير بالشركة.",
  speakers: { A: { name: "Sarah", role: "زميلة في العمل", g: "f" }, B: { name: "Huda", role: "زميلة مسلمة", g: "f" } },
  lines: [
    ["A", "Huda, ich bin so unsicher. | Mein Vertrag läuft in zwei Monaten aus.", "هدى، أنا قلقة جداً. | عقدي ينتهي بعد شهرين."],
    ["B", "Das verstehe ich. | Hast du dich schon beworben?", "أفهم ذلك. | هل تقدّمتِ بطلبات عمل بعد؟"],
    ["A", "Ja, bei drei Firmen. | Aber ich habe immer Angst, dass nichts klappt.", "نعم، في ثلاث شركات. | لكن يخيفني دائماً أن لا ينجح شيء."],
    ["B", "Du hast schon den ersten Schritt gemacht, das ist wichtig. | Bei uns nennt man das Tawakkul: man tut, was man kann, und vertraut den Rest Gott an.", "لقد خطوتِ الخطوة الأولى، وهذا مهم. | عندنا نسمّي هذا التوكّل: يفعل المرء ما يستطيع، ويترك الباقي لله."],
    ["A", "Tawakkul? | Ist das dasselbe wie Inschallah?", "توكّل؟ | هل هذا مثل إن شاء الله؟"],
    ["B", "Es gehört zusammen. | Inschallah sagt man über die Zukunft. | Tawakkul heißt: ich arbeite, und ich weiß, dass ich nicht alles kontrollieren kann.", "هما مرتبطان. | إن شاء الله تُقال عن المستقبل. | والتوكّل يعني: أعمل، وأعلم أنني لا أتحكم في كل شيء."],
    ["A", "Das nimmt ein bisschen den Druck weg.", "هذا يخفف الضغط قليلاً."],
    ["B", "Im Koran steht sinngemäß: Mit der Erschwernis kommt eine Erleichterung. | Ich drücke dir die Daumen für die Bewerbungen.", "في القرآن يرد بالمعنى: مع العسر يسراً. | وأتمنى لك التوفيق في الطلبات."],
    ["A", "Danke, das tut gut. | Ich schicke heute noch eine Bewerbung ab.", "شكراً، هذا يريحني. | سأرسل اليوم طلباً آخر."]
  ],
  phrases: [
    ["Mein Vertrag läuft aus.", "عقدي ينتهي."],
    ["den ersten Schritt machen", "يخطو الخطوة الأولى"],
    ["den Rest anvertrauen", "يترك الباقي / يأتمن على الباقي"],
    ["Das nimmt den Druck weg.", "هذا يخفف الضغط."],
    ["Ich drücke dir die Daumen.", "أتمنى لك التوفيق (حظاً سعيداً)."]
  ],
  vocab: [
    ["unsicher", "قلق / غير مطمئن"],
    ["der Vertrag, die Verträge", "العقد"],
    ["sich bewerben", "يتقدّم لوظيفة"],
    ["das Gottvertrauen", "التوكّل"],
    ["die Erschwernis, -se", "العسر / المشقة"],
    ["die Erleichterung, -en", "اليسر / الفرج"]
  ],
  tip: "التوكّل بعد العزم في آل عمران 3:159، و«من يتوكل على الله فهو حسبه» في الطلاق 65:3. و«فإن مع العسر يسراً» في الشرح 94:5-6. إن شاء الله سبقت في قائمة العبارات (الكهف 18:23-24). الحوار للتدرّب على اللغة، وليس وعظاً. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Warum ist Sarah unsicher?", qa: "لماذا سارة قلقة؟", o: ["Sie ist krank", "Ihr Vertrag läuft aus", "Sie zieht um"], a: 1, e: "«Mein Vertrag läuft in zwei Monaten aus.»" },
    { q: "Was hat Sarah schon getan?", qa: "ماذا فعلت سارة مسبقاً؟", o: ["Nichts", "Sie hat sich bei drei Firmen beworben", "Sie hat gekündigt"], a: 1, e: "«bei drei Firmen»." },
    { q: "Was bedeutet Tawakkul hier?", qa: "ما معنى التوكّل هنا؟", o: ["Abwarten ohne Arbeit", "Tun, was man kann, und den Rest Gott anvertrauen", "Nur beten"], a: 1, e: "«man tut, was man kann, und vertraut den Rest Gott an»." },
    { q: "Welchen Satz aus dem Koran nennt Huda?", qa: "أي آية تذكرها هدى؟", o: ["Es gibt keinen Zwang", "Mit der Erschwernis kommt eine Erleichterung", "Fastet!"], a: 1, e: "«Mit der Erschwernis kommt eine Erleichterung.»" },
    { q: "Ergänzen Sie: „Ich drücke dir die …“", qa: "أكمل الجملة", t: 1, a: ["daumen"], s: "Ich drücke dir die Daumen.", e: "die Daumen drücken = يتمنى التوفيق." }
  ]
},
{
  id: "isl15", col: "isl", level: 2, topic: "religion",
  title: "Eine Einladung zu Weihnachten", title_ar: "دعوة إلى عيد الميلاد",
  setting_ar: "الزميلة أنيا تدعو يوسف إلى حفلة عيد الميلاد في بيتها.",
  speakers: { A: { name: "Anja", role: "زميلة", g: "f" }, B: { name: "Yusuf", role: "زميل مسلم", g: "m" } },
  lines: [
    ["A", "Yusuf, wir feiern am 24. Dezember zu Hause. | Du bist herzlich eingeladen!", "يوسف، نحن نحتفل في 24 ديسمبر في البيت. | أنت مدعو بكل سرور!"],
    ["B", "Das ist sehr nett, danke! | Ich komme gern vorbei und wünsche euch ein schönes Fest.", "هذا لطيف جداً، شكراً! | سأمرّ بكل سرور وأتمنى لكم عيداً سعيداً."],
    ["A", "Ihr feiert Weihnachten doch nicht, oder?", "أنتم لا تحتفلون بعيد الميلاد، أليس كذلك؟"],
    ["B", "Richtig, Weihnachten ist kein islamisches Fest. | Wir haben zwei eigene Feste: das Fest des Fastenbrechens und das Opferfest.", "صحيح، عيد الميلاد ليس عيداً إسلامياً. | لنا عيدان خاصان: عيد الفطر وعيد الأضحى."],
    ["A", "Aber ihr glaubt doch an Jesus? | Das verstehe ich nicht ganz.", "لكنكم تؤمنون بعيسى، أليس كذلك؟ | أنا لا أفهم هذا تماماً."],
    ["B", "Ja, sehr. | Für uns ist Jesus ein großer Prophet, der Sohn der Maria. | Wir ehren ihn, aber wir feiern nicht seine Geburt wie in der Kirche.", "نعم، كثيراً. | عندنا عيسى نبي عظيم، ابن مريم. | نكرّمه، لكننا لا نحتفل بمولده كما في الكنيسة."],
    ["A", "Schön, dass du das so ruhig erklärst. | Kann ich dir etwas Vegetarisches kochen?", "جميل أنك تشرحه بهدوء هكذا. | هل أطبخ لك شيئاً نباتياً؟"],
    ["B", "Ja, gern, das wäre perfekt. | Ich bringe auch etwas Süßes mit.", "نعم بكل سرور، هذا سيكون ممتازاً. | وسأحضر أيضاً شيئاً حلواً."],
    ["A", "Super. | Dann bis zum 24.!", "رائع. | إلى اللقاء في 24!"],
    ["B", "Bis dann, und schon mal frohe Weihnachten!", "إلى اللقاء، ومن الآن عيد ميلاد سعيد!"]
  ],
  phrases: [
    ["Du bist herzlich eingeladen!", "أنت مدعو بكل سرور!"],
    ["Ich komme gern vorbei.", "سأمرّ بكل سرور."],
    ["Das verstehe ich nicht ganz.", "لا أفهم هذا تماماً."],
    ["etwas Süßes mitbringen", "يحضر شيئاً حلواً"],
    ["schon mal frohe Weihnachten", "من الآن عيد ميلاد سعيد"]
  ],
  vocab: [
    ["Weihnachten", "عيد الميلاد"],
    ["die Einladung, -en", "الدعوة"],
    ["die Geburt, -en", "الولادة / الميلاد"],
    ["die Kirche, -n", "الكنيسة"],
    ["vegetarisch", "نباتي"]
  ],
  tip: "تكريم عيسى ومريم ثابت في القرآن (النساء 4:171، آل عمران 3:45). عيدا المسلمين هما الفطر والأضحى فقط. أما تهنئة الزملاء بأعيادهم ففيها اختلاف بين العلماء؛ يوسف هنا يختار عبارة مجاملة، وهذا للتدرّب على اللغة وليس فتوى. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Wann ist Anjas Feier?", qa: "متى حفلة أنيا؟", o: ["Am 31. Dezember", "Am 24. Dezember", "Am 1. Januar"], a: 1, e: "«am 24. Dezember»." },
    { q: "Feiern Muslime Weihnachten?", qa: "هل يحتفل المسلمون بعيد الميلاد؟", o: ["Ja", "Nein, es ist kein islamisches Fest", "Nur in Deutschland"], a: 1, e: "«Weihnachten ist kein islamisches Fest.»" },
    { q: "Wie sehen Muslime Jesus?", qa: "كيف يرى المسلمون عيسى؟", o: ["Als Gott", "Als einen großen Propheten", "Sie kennen ihn nicht"], a: 1, e: "«ein großer Prophet, der Sohn der Maria»." },
    { q: "Was kocht Anja für Yusuf?", qa: "ماذا تطبخ أنيا ليوسف؟", o: ["Würstchen", "Etwas Vegetarisches", "Fisch mit Wein"], a: 1, e: "«etwas Vegetarisches»." },
    { q: "Ergänzen Sie: „Du bist herzlich …!“", qa: "أكمل الجملة", t: 1, a: ["eingeladen"], s: "Du bist herzlich eingeladen!", e: "eingeladen = مدعو." }
  ]
},
{
  id: "isl16", col: "isl", level: 2, topic: "religion",
  title: "Nach der Pilgerfahrt", title_ar: "بعد الحج",
  setting_ar: "عاد خالد من الحج. جاره الألماني مارك يلتقيه في الدرج ويسأله عن الرحلة.",
  speakers: { A: { name: "Marc", role: "جار", g: "m" }, B: { name: "Khalid", role: "جار مسلم", g: "m" } },
  lines: [
    ["A", "Khalid, willkommen zu Hause! | Du warst in Mekka, oder?", "خالد، أهلاً بعودتك! | كنت في مكة، أليس كذلك؟"],
    ["B", "Ja, ich habe den Hadsch gemacht. | Es war anstrengend, aber sehr bewegend.", "نعم، أديت الحج. | كان مجهداً لكنه مؤثر جداً."],
    ["A", "Was macht man da genau?", "ماذا تفعلون هناك بالضبط؟"],
    ["B", "Zuerst kommen wir in den Weihezustand, den Ihram. | Dann umkreisen wir die Kaaba, das nennt man Tawaf.", "أولاً ندخل في الإحرام. | ثم نطوف حول الكعبة، وهذا اسمه الطواف."],
    ["A", "Umkreisen? | Wie oft?", "تطوفون؟ | كم مرة؟"],
    ["B", "Siebenmal. | Danach laufen wir zwischen zwei Hügeln, Safa und Marwa.", "سبع مرات. | وبعد ذلك نسعى بين تلين، الصفا والمروة."],
    ["A", "Und der Berg, den man im Fernsehen sieht?", "والجبل الذي يظهر في التلفزيون؟"],
    ["B", "Das ist Arafat. | Dort steht man einen Nachmittag lang und betet. | Danach feiern wir das Opferfest.", "هذا عرفات. | يقف الناس هناك عصراً ويدعون. | وبعدها نحتفل بعيد الأضحى."],
    ["A", "Gibt es auch eine kleinere Pilgerfahrt?", "وهل توجد حجّة أصغر؟"],
    ["B", "Ja, die Umra. | Die kann man das ganze Jahr machen, der Hadsch nur zu einer bestimmten Zeit.", "نعم، العمرة. | يمكن أداؤها طوال العام، أما الحج ففي وقت محدد."],
    ["A", "Danke für die Erklärung! | Willkommen nochmal.", "شكراً على الشرح! | أهلاً بعودتك مرة أخرى."]
  ],
  phrases: [
    ["Willkommen zu Hause!", "أهلاً بعودتك!"],
    ["Das war sehr bewegend.", "كان مؤثراً جداً."],
    ["das ganze Jahr", "طوال العام"],
    ["zu einer bestimmten Zeit", "في وقت محدد"]
  ],
  vocab: [
    ["die Pilgerfahrt, -en", "الحج / العمرة (رحلة الحج)"],
    ["der Weihezustand", "الإحرام"],
    ["umkreisen", "يطوف حول"],
    ["der Hügel, -", "التل"],
    ["der Nachmittag, -e", "فترة العصر / بعد الظهر"]
  ],
  tip: "الطواف في الحج 22:29، والصفا والمروة في البقرة 2:158، وعرفات في البقرة 2:198، وإتمام الحج والعمرة في البقرة 2:196. عدد أشواط الطواف السبعة من السنّة العملية المشهورة؛ الحوار للتدرّب على المفردات لا ليكون دليل مناسك. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Was hat Khalid gemacht?", qa: "ماذا أدى خالد؟", o: ["Nur Urlaub", "Den Hadsch", "Eine Umra"], a: 1, e: "«ich habe den Hadsch gemacht.»" },
    { q: "Wie nennt man das Umkreisen der Kaaba?", qa: "ما اسم الطواف حول الكعبة؟", o: ["Ihram", "Tawaf", "Arafat"], a: 1, e: "«das nennt man Tawaf»." },
    { q: "Wie oft umkreist man die Kaaba?", qa: "كم مرة يُطاف حول الكعبة؟", o: ["Dreimal", "Siebenmal", "Einmal"], a: 1, e: "«Siebenmal.»" },
    { q: "Wann kann man die Umra machen?", qa: "متى يمكن أداء العمرة؟", o: ["Nur im Ramadan", "Das ganze Jahr", "Nur im Sommer"], a: 1, e: "«das ganze Jahr»." },
    { q: "Ergänzen Sie: „Willkommen zu …!“", qa: "أكمل الجملة", t: 1, a: ["hause", "hause"], s: "Willkommen zu Hause!", e: "zu Hause = في البيت / أهلاً بعودتك." }
  ]
},
{
  id: "isl17", col: "isl", level: 2, topic: "religion",
  title: "Glaubt ihr an Jesus?", title_ar: "هل تؤمنون بعيسى؟",
  setting_ar: "بعد درس اللغة تسأل المشاركة كريستينه زميلتها أمل عن عيسى ومريم.",
  speakers: { A: { name: "Christine", role: "مشاركة في الدورة", g: "f" }, B: { name: "Amal", role: "مشاركة مسلمة", g: "f" } },
  lines: [
    ["A", "Amal, eine Frage, die mich schon lange beschäftigt: | Glaubt ihr Muslime eigentlich an Jesus?", "أمل، سؤال يشغلني منذ وقت طويل: | هل تؤمنون أنتم المسلمين بعيسى أصلاً؟"],
    ["B", "Ja, unbedingt. | Für uns ist er ein großer Gesandter Gottes, der Sohn der Maria.", "نعم، بالتأكيد. | هو عندنا رسول عظيم من الله، ابن مريم."],
    ["A", "Und Maria? | Spielt sie bei euch auch eine Rolle?", "ومريم؟ | هل لها دور عندكم أيضاً؟"],
    ["B", "Eine sehr große. | Im Koran gibt es eine ganze Sure mit ihrem Namen. | Sie wird dort sehr respektvoll beschrieben.", "دور كبير جداً. | في القرآن سورة كاملة باسمها. | وتُذكر هناك باحترام كبير."],
    ["A", "Ich habe gehört, ihr glaubt, dass sie Jungfrau war. | Stimmt das?", "سمعت أنكم تؤمنون أنها كانت عذراء. | هل هذا صحيح؟"],
    ["B", "Ja. | Im Koran fragt sie: Wie soll ich ein Kind haben, wo mich kein Mann berührt hat? | Gott sagt: Es ist Ihm ein Leichtes.", "نعم. | في القرآن تسأل: أنى يكون لي غلام ولم يمسسني بشر؟ | ويقول الله: ذلك عليه هيّن."],
    ["A", "Aber ihr sagt nicht, dass Jesus Gott ist, oder?", "لكنكم لا تقولون إن عيسى هو الله، أليس كذلك؟"],
    ["B", "Genau. | Wir sagen: Er ist ein Gesandter, nicht Gott. | Deshalb beten wir nur Allah an, nicht Jesus.", "بالضبط. | نقول: هو رسول، وليس إلهاً. | لذلك نعبد الله وحده، لا عيسى."],
    ["A", "Danke, dass du das so klar sagst. | Ich wusste gar nicht, dass Maria im Koran so wichtig ist.", "شكراً لأنك قلته بهذا الوضوح. | لم أكن أعلم أن مريم مهمة إلى هذا الحد في القرآن."],
    ["B", "Viele wissen das nicht. | Deshalb erzähle ich das gern.", "كثير من الناس لا يعرفون ذلك. | لذلك أحب أن أحكيه."]
  ],
  phrases: [
    ["Das beschäftigt mich schon lange.", "هذا يشغلني منذ وقت طويل."],
    ["Ja, unbedingt.", "نعم، بالتأكيد."],
    ["eine ganze Sure", "سورة كاملة"],
    ["Es ist Ihm ein Leichtes.", "ذلك عليه هيّن / يسير."],
    ["Das wusste ich gar nicht.", "لم أكن أعلم ذلك أصلاً."]
  ],
  vocab: [
    ["der Gesandte, -n", "الرسول"],
    ["respektvoll", "باحترام"],
    ["die Jungfrau, -en", "العذراء"],
    ["berühren", "يلمس"],
    ["klar sagen", "يقول بوضوح"]
  ],
  tip: "البشارة لمريم في آل عمران 3:45، وسؤالها في مريم 19:20 والجواب في 19:21 وآل عمران 3:47. وأن عيسى كآدم بكلمة «كن» في آل عمران 3:59. وأنه رسول لا إله في النساء 4:171 والمائدة 5:75 و5:116. الحوار للتدرّب على اللغة وبأسلوب محترم، وليس مناظرة دينية. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Wie sehen Muslime Jesus?", qa: "كيف ينظر المسلمون إلى عيسى؟", o: ["Als Gott", "Als einen großen Gesandten, den Sohn der Maria", "Nur als Lehrer"], a: 1, e: "«ein großer Gesandter Gottes, der Sohn der Maria»." },
    { q: "Gibt es im Koran eine Sure über Maria?", qa: "هل في القرآن سورة عن مريم؟", o: ["Nein", "Ja, eine ganze Sure mit ihrem Namen", "Nur ein Vers"], a: 1, e: "«eine ganze Sure mit ihrem Namen»." },
    { q: "Glauben Muslime an die Geburt ohne Vater?", qa: "هل يؤمن المسلمون بولادته من غير أب؟", o: ["Nein", "Ja", "Nur einige"], a: 1, e: "«Ja. Im Koran fragt sie: Wie soll ich ein Kind haben…»." },
    { q: "Beten Muslime Jesus an?", qa: "هل يعبد المسلمون عيسى؟", o: ["Ja", "Nein, nur Allah", "Nur an Weihnachten"], a: 1, e: "«Deshalb beten wir nur Allah an, nicht Jesus.»" },
    { q: "Ergänzen Sie: „Ja, …“", qa: "أكمل الجملة", t: 1, a: ["unbedingt"], s: "Ja, unbedingt.", e: "unbedingt = بالتأكيد." }
  ]
},
{
  id: "isl18", col: "isl", level: 2, topic: "religion",
  title: "Die Kaaba ist keine Gottheit", title_ar: "الكعبة ليست إلهاً",
  setting_ar: "في يوم المسجد المفتوح يسأل الزائر شتيفان الإمام بعد الجولة سؤالاً متردداً.",
  speakers: { A: { name: "Stefan", role: "زائر", g: "m" }, B: { name: "Imam Yusuf", role: "إمام المسجد", g: "m" } },
  lines: [
    ["A", "Ich habe eine vielleicht merkwürdige Frage. | Manche sagen, Muslime würden einen schwarzen Würfel anbeten.", "عندي سؤال قد يبدو غريباً. | بعض الناس يقولون إن المسلمين يعبدون مكعباً أسود."],
    ["B", "Das ist eine häufige Frage, danke dass Sie sie stellen. | Wir beten nicht die Kaaba an. Wir beten nur Allah an.", "هذا سؤال شائع، شكراً لأنك طرحته. | نحن لا نعبد الكعبة. نحن نعبد الله وحده."],
    ["A", "Warum dreht ihr euch dann alle in dieselbe Richtung?", "فلماذا تتجهون جميعاً إلى جهة واحدة؟"],
    ["B", "Die Kaaba in Mekka ist unsere gemeinsame Gebetsrichtung, die Qibla. | So beten Muslime auf der ganzen Welt zur gleichen Seite.", "الكعبة في مكة هي قبلة صلاتنا المشتركة. | وهكذا يصلي المسلمون في العالم كله إلى الجهة نفسها."],
    ["A", "Und warum läuft man um sie herum?", "ولماذا يطوف الناس حولها؟"],
    ["B", "Das ist ein Teil der Pilgerfahrt, der Tawaf. | Auch dabei gilt die Anbetung Allah, nicht dem Gebäude.", "هذا جزء من الحج، وهو الطواف. | وحتى عندئذٍ العبادة لله، لا للمبنى."],
    ["A", "Ah, jetzt verstehe ich den Unterschied.", "آه، الآن فهمت الفرق."],
    ["B", "Genau. | Die Richtung eint uns, aber Gott ist nicht in dem Gebäude.", "بالضبط. | الجهة تجمعنا، لكن الله ليس داخل المبنى."],
    ["A", "Danke für die klare Antwort.", "شكراً على الجواب الواضح."]
  ],
  phrases: [
    ["eine merkwürdige Frage", "سؤال غريب / غير مألوف"],
    ["Danke, dass Sie sie stellen.", "شكراً لأنك طرحته."],
    ["auf der ganzen Welt", "في العالم كله"],
    ["Jetzt verstehe ich den Unterschied.", "الآن فهمت الفرق."]
  ],
  vocab: [
    ["der Würfel, -", "المكعب"],
    ["anbeten", "يعبد"],
    ["die Gebetsrichtung", "القبلة"],
    ["das Gebäude, -", "المبنى"],
    ["eint uns", "يجمعنا / يوحّدنا"]
  ],
  tip: "القبلة في البقرة 2:144: «فولِّ وجهك شطر المسجد الحرام». والطواف في الحج 22:29. العبادة لله وحده (الإخلاص 112:1-4). الحوار للتدرّب على اللغة في زيارة المسجد، وليس درساً عقدياً مطوّلاً. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Beten Muslime die Kaaba an?", qa: "هل يعبد المسلمون الكعبة؟", o: ["Ja", "Nein, sie beten nur Allah an", "Nur im Hadsch"], a: 1, e: "«Wir beten nicht die Kaaba an.»" },
    { q: "Was ist die Qibla?", qa: "ما هي القبلة؟", o: ["Ein Fest", "Die gemeinsame Gebetsrichtung", "Ein Gebet"], a: 1, e: "«unsere gemeinsame Gebetsrichtung, die Qibla»." },
    { q: "Wie nennt man das Umkreisen der Kaaba?", qa: "ما اسم الطواف حول الكعبة؟", o: ["Qibla", "Tawaf", "Ihram"], a: 1, e: "«der Tawaf»." },
    { q: "Wozu dient die gemeinsame Richtung?", qa: "لأي شيء تُفيد الجهة المشتركة؟", o: ["Zum Laufen", "Sie eint die Muslime weltweit", "Zur Dekoration"], a: 1, e: "«So beten Muslime auf der ganzen Welt zur gleichen Seite.»" },
    { q: "Ergänzen Sie: „Jetzt verstehe ich den …“", qa: "أكمل الجملة", t: 1, a: ["unterschied"], s: "Jetzt verstehe ich den Unterschied.", e: "der Unterschied = الفرق." }
  ]
},
{
  id: "isl19", col: "isl", level: 2, topic: "religion",
  title: "Eid Mubarak: Glückwünsche zum Fest nach dem Ramadan", title_ar: "عيد مبارك: التهنئة بالعيد بعد رمضان",
  setting_ar: "في مكتب في فيزل، قبل نهاية رمضان بيومين. الزميلة زابينه تسأل زميلها المسلم يوسف كيف تهنّئه بالعيد.",
  speakers: { A: { name: "Sabine", role: "زميلة في المكتب", g: "f" }, B: { name: "Yousef", role: "زميل مسلم", g: "m" } },
  lines: [
    ["A", "Guten Morgen, Yousef! | Ich habe gehört, der Ramadan ist bald zu Ende.", "صباح الخير يا يوسف! | سمعت أن رمضان سينتهي قريباً."],
    ["B", "Ja, vielleicht schon in zwei Tagen. | Danach feiern wir Eid al-Fitr, das Fest des Fastenbrechens.", "نعم، ربما بعد يومين فقط. | بعد ذلك نحتفل بعيد الفطر، أي «Fest des Fastenbrechens»."],
    ["A", "Warum sagst du „vielleicht“? | Weißt du das Datum nicht genau?", "لماذا تقول «ربما»؟ | ألا تعرف التاريخ بالضبط؟"],
    ["B", "Der Ramadan ist ein Monat im Mondkalender. | Er endet mit der Sichtung der Mondsichel, deshalb weiß ich es erst am Vorabend.", "رمضان شهر في التقويم القمري. | وهو ينتهي برؤية الهلال، لذلك لا أعرف التاريخ إلا في الليلة السابقة."],
    ["A", "Ist das in Deutschland überall gleich?", "هل هذا متشابه في كل ألمانيا؟"],
    ["B", "Nicht immer. | Je nach Gemeinde kann das Fest einen Tag früher oder später sein.", "ليس دائماً. | حسب الجماعة قد يكون العيد قبل يوم أو بعد يوم."],
    ["A", "Und was sagt man zum Fest? | Ich möchte dir gern gratulieren.", "وماذا يقول الناس في العيد؟ | أريد أن أهنّئك."],
    ["B", "Das ist nett von dir! | Wir sagen „Eid Mubarak“, das heißt „Gesegnetes Fest“.", "هذا لطف منك! | نقول «عيد مبارك»، ومعناها «Gesegnetes Fest»."],
    ["A", "Und am Anfang vom Ramadan?", "وفي بداية رمضان؟"],
    ["B", "Da sagt man „Ramadan Mubarak“, also „Gesegneter Ramadan“. | Das ist ein schöner Brauch unter Muslimen.", "هناك يقول الناس «رمضان مبارك»، أي «Gesegneter Ramadan». | وهذه عادة جميلة بين المسلمين."],
    ["A", "Dann sage ich dir „Eid Mubarak“, wenn es so weit ist. | Ist „Frohes Fest“ auf Deutsch auch in Ordnung?", "إذن سأقول لك «عيد مبارك» عندما يحين الوقت. | وهل «Frohes Fest» بالألمانية مناسب أيضاً؟"],
    ["B", "Ja, sehr gern! | Beide Wünsche freuen mich.", "نعم، بكل سرور! | كلا التمنيّين يسعدانني."],
    ["A", "Was machst du am Festtag?", "ماذا ستفعل في يوم العيد؟"],
    ["B", "Morgens gehen wir zum Festgebet in die Moschee. | Davor zahlen wir noch die Zakat al-Fitr.", "في الصباح نذهب إلى صلاة العيد في المسجد. | وقبل ذلك ندفع زكاة الفطر."],
    ["A", "Und danach?", "وبعد ذلك؟"],
    ["B", "Danach besuchen wir Familie und Freunde und essen Süßes. | Ich bringe dir auch etwas ins Büro mit.", "بعد ذلك نزور العائلة والأصدقاء ونأكل الحلويات. | وسأحضر لك شيئاً إلى المكتب أيضاً."],
    ["A", "Wie schön, danke! | Dann wünsche ich dir und deiner Familie schon jetzt ein frohes Fest.", "ما أجمل ذلك، شكراً! | إذن أتمنى لك ولعائلتك منذ الآن عيداً سعيداً."],
    ["B", "Danke, Sabine! | Dir wünsche ich auch eine schöne Zeit.", "شكراً يا زابينه! | وأتمنى لك أنت أيضاً وقتاً جميلاً."]
  ],
  phrases: [
    ["Eid Mubarak!", "عيد مبارك!"],
    ["Ramadan Mubarak!", "رمضان مبارك!"],
    ["Frohes Fest!", "عيد سعيد!"],
    ["Ich möchte dir gern gratulieren.", "أريد أن أهنّئك."],
    ["Ich weiß es erst am Vorabend.", "لا أعرف إلا في الليلة السابقة."],
    ["Je nach Gemeinde", "حسب الجماعة"],
    ["einen Tag früher oder später", "قبل يوم أو بعد يوم"],
    ["Wenn es so weit ist", "عندما يحين الوقت"]
  ],
  vocab: [
    ["das Fest, -e", "العيد / الحفل"],
    ["das Fastenbrechen", "كسر الصيام / الفطر"],
    ["der Mondkalender", "التقويم القمري"],
    ["die Mondsichel", "الهلال"],
    ["der Vorabend", "الليلة السابقة"],
    ["gratulieren", "يهنّئ"],
    ["das Festgebet", "صلاة العيد"],
    ["die Zakat al-Fitr", "زكاة الفطر"],
    ["der Brauch, -¨e", "العادة / التقليد"]
  ],
  tip: "رمضان هو الشهر الذي فُرض فيه الصيام: البقرة 2:183 و2:185 («فمن شهد منكم الشهر فليصمه… ولتكملوا العدة ولتكبروا الله على ما هداكم ولعلكم تشكرون»). والأهلّة مواقيت للناس: البقرة 2:189. ويبدأ الشهر وينتهي برؤية الهلال: «صوموا لرؤيته وأفطروا لرؤيته» (البخاري 1909، وبمعناه مسلم 1081)، فإن غُمّ فتُكمل العدّة ثلاثين (البخاري 1907). لذلك يُعرف يوم العيد في الليلة السابقة، وقد يختلف التاريخ يوماً بين جماعة وأخرى. وزكاة الفطر فرضها النبي ﷺ وأمر بأدائها قبل خروج الناس إلى صلاة العيد (البخاري 1503، مسلم 984). أمّا «رمضان مبارك» و«عيد مبارك» فهما من العادات الطيّبة وليس لهما نصّ في القرآن أو في البخاري ومسلم. هذا الحوار للتدرّب على اللغة فقط. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس فتوى ولا استشارة قانونية. المصادر: القرآن الكريم بالسورة والآية، وصحيحا البخاري ومسلم برقم الحديث.)",
  quiz: [
    { q: "Wie heißt das Fest nach dem Ramadan?", qa: "ما اسم العيد بعد رمضان؟", o: ["Das Opferfest", "Eid al-Fitr, das Fest des Fastenbrechens", "Das Frühlingsfest"], a: 1, e: "«Danach feiern wir Eid al-Fitr, das Fest des Fastenbrechens»." },
    { q: "Warum weiß Yousef das Datum nicht genau?", qa: "لماذا لا يعرف يوسف التاريخ بالضبط؟", o: ["Weil er den Kalender vergessen hat", "Weil das Ende mit der Sichtung der Mondsichel zusammenhängt", "Weil das Fest immer am Montag ist"], a: 1, e: "«Er endet mit der Sichtung der Mondsichel»." },
    { q: "Was sagt man zum Fest nach dem Ramadan?", qa: "ماذا يقول الناس في عيد الفطر؟", o: ["Ramadan Mubarak", "Eid Mubarak", "Guten Appetit"], a: 1, e: "«Wir sagen „Eid Mubarak“»." },
    { q: "Was macht Yousef am Festtag morgens?", qa: "ماذا يفعل يوسف صباح يوم العيد؟", o: ["Er geht zur Arbeit", "Er geht zum Festgebet", "Er schläft lange"], a: 1, e: "«Morgens gehen wir zum Festgebet in die Moschee»." },
    { q: "Ergänzen Sie: „Eid …“", qa: "أكمل العبارة", t: 1, a: ["mubarak"], s: "Eid Mubarak", e: "«Eid Mubarak» = عيد مبارك (بالألمانية: Gesegnetes Fest)." }
  ]
}
]);
