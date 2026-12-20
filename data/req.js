/* Liste F – Gewünschte Dialoge (المحادثات التي تم طلبها)
   automatisch erzeugt aus content/req_*.txt mit tools/build_content.py – bitte dort bearbeiten.
   Format: siehe data/README.md */
DA.addDialogues([
{
  id: "req01", col: "req", level: 1, topic: "schule",
  title: "Kita: Abholberechtigung und tägliche Übergabe", title_ar: "الروضة: المخوّلون بالاستلام والتسليم اليومي",
  setting_ar: "السيدة ندى تتحدث مع مربية ابنها في الروضة لتحديد الأشخاص المخوّلين باستلام الطفل، وشرح عادات الطفل اليومية في النوم والأكل.",
  speakers: { A: { name: "Frau Krüger", role: "مربية في الروضة", g: "f" }, B: { name: "Nada", role: "أم", g: "f" } },
  lines: [
    ["A", "Guten Morgen, Frau Nada! | Wie war die Nacht bei Adam? | Hat er gut geschlafen?", "صباح الخير يا سيدة ندى! | كيف كانت الليلة عند آدم؟ | هل نام جيداً؟"],
    ["B", "Guten Morgen, Frau Krüger! | Ja, er hat gut geschlafen, nur heute Morgen war er etwas müde.", "صباح الخير يا سيدة كروغر! | نعم، نام جيداً، فقط صباح اليوم كان متعباً قليلاً."],
    ["A", "Gut, dass Sie Bescheid sagen — dann achten wir darauf, dass er mittags in Ruhe schläft. | Wer holt ihn heute Nachmittag ab?", "جيد أنكِ تخبريننا — عندها ننتبه إلى أن ينام ظهراً بهدوء. | من سيستلمه بعد ظهر اليوم؟"],
    ["B", "Heute holt ihn ausnahmsweise mein Bruder ab, weil ich einen Arzttermin habe. | Muss ich dafür etwas ausfüllen?", "اليوم سيستلمه أخي استثناءً لأن لديّ موعد طبيب. | هل يجب أن أملأ شيئاً من أجل ذلك؟"],
    ["A", "Ja, unbedingt! | Wir dürfen Kinder nur an Personen übergeben, die schriftlich auf der Abholberechtigung stehen.", "نعم، بكل تأكيد! | لا يُسمح لنا بتسليم الأطفال إلا لأشخاص مكتوبة أسماؤهم خطياً في ورقة التفويض بالاستلام (Abholberechtigung)."],
    ["B", "Verstanden, das gibt mir auch ein sicheres Gefühl. | Soll mein Bruder beim ersten Mal seinen Ausweis zeigen?", "مفهوم، وهذا يعطيني أيضاً شعوراً بالأمان. | هل ينبغي لأخي أن يُظهر هويته في المرة الأولى؟"],
    ["A", "Genau, bitte sagen Sie ihm, dass er seinen Personalausweis mitbringt. | Und tragen Sie ihn am besten gleich in unser Formular ein.", "بالضبط، أخبريه من فضلكِ أن يحضر بطاقته الشخصية. | ومن الأفضل أن تسجّليه فوراً في استمارتنا."],
    ["B", "Gern! | Noch eine kleine Sache: Adam braucht zum Einschlafen immer sein kleines Stofftier aus dem Rucksack.", "بكل سرور! | وشيء صغير آخر: آدم يحتاج دائماً عند النوم إلى دميته القماشية الصغيرة من حقيبة الظهر."],
    ["A", "Danke für den Hinweis! | Bitte beschriften Sie das Stofftier und seine Kleidung kurz mit seinem Namen, damit nichts verloren geht.", "شكراً على المعلومة! | من فضلكِ اكتبي اسمه باختصار على الدمية وعلى ملابسه حتى لا يضيع شيء."],
    ["B", "Das mache ich heute Abend direkt. | Bis heute Nachmittag, Frau Krüger!", "سأفعل ذلك مساء اليوم فوراً. | أراكِ بعد الظهر يا سيدة كروغر!"]
  ],
  phrases: [
    ["auf der Abholberechtigung stehen", "يكون اسمه في تفويض الاستلام"],
    ["ein sicheres Gefühl geben", "يعطي شعوراً بالأمان"],
    ["beim ersten Mal den Ausweis zeigen", "يُظهر الهوية في المرة الأولى"],
    ["mit dem Namen beschriften", "يكتب الاسم عليه"],
    ["damit nichts verloren geht", "حتى لا يضيع شيء"],
    ["ausnahmsweise", "بشكل استثنائي (اليوم فقط)"]
  ],
  vocab: [
    ["die Abholberechtigung, -en", "تفويض استلام الطفل من الروضة"],
    ["die Übergabe, -n", "التسليم والاستلام"],
    ["ausnahmsweise", "استثناءً"],
    ["das Stofftier, -e", "الدمية القماشية"],
    ["beschriften", "يكتب الاسم/الملصق عليه"],
    ["der Hinweis, -e", "الملاحظة / الإشارة"]
  ],
  tip: "في ألمانيا لا تسلّم الروضة الطفل لأي شخص — حتى الجدة أو العم أو صديق العائلة — إلا إذا كان اسمه مكتوباً في «Abholberechtigung» مع إبراز الهوية عند الاستلام لأول مرة. واكتب اسم طفلك على كل قطعة ملابس وعلبة طعام.",
  quiz: [
    { q: "Warum holt heute der Bruder das Kind ab?", qa: "لماذا يستلم الأخ الطفل اليوم؟", o: ["Weil die Mutter im Urlaub ist", "Weil die Mutter einen Arzttermin hat", "Weil der Bruder in der Kita arbeitet"], a: 1, e: "لأن الأم لديها موعد عند الطبيب." },
    { q: "Was muss der Bruder beim ersten Abholen mitbringen?", qa: "ماذا يجب أن يحضر الأخ معه عند الاستلام لأول مرة؟", o: ["Ein Geschenk", "Seinen Personalausweis", "Einen Ball"], a: 1, e: "بطاقته الشخصية للتحقق من الهوية." },
    { q: "Warum soll Frau Nada das Stofftier beschriften?", qa: "لماذا ينبغي كتابة الاسم على الدمية والملابس؟", o: ["Weil es schöner aussieht", "Damit nichts verloren geht", "Weil es Pflicht für den Arzt ist"], a: 1, e: "حتى لا تضيع أغراض الطفل." },
    { q: "Ergänzen Sie: „Wir dürfen Kinder nur an Personen übergeben, die auf der … stehen.“", qa: "أكمل", t: 1, a: ["abholberechtigung"], s: "Abholberechtigung", e: "«Abholberechtigung» = ورقة التفويض بالاستلام." }
  ]
},
{
  id: "req02", col: "req", level: 1, topic: "schule",
  title: "Kita: Essen, Allergien und kein Schweinefleisch", title_ar: "الروضة: الطعام والحساسية وعدم أكل لحم الخنزير",
  setting_ar: "السيد كريم يتحدث مع مديرة الروضة قبل بدء ابنته ليلى، ليوضح أنها لا تأكل لحم الخنزير ولا الجيلاتين ولديها حساسية من الفول السوداني.",
  speakers: { A: { name: "Kita-Leiterin", role: "مديرة الروضة", g: "f" }, B: { name: "Karim", role: "أب", g: "m" } },
  lines: [
    ["A", "Guten Tag, Herr Karim! | Bevor Layla nächste Woche startet, gehen wir noch kurz das Thema Essen durch.", "نهارك سعيد يا سيد كريم! | قبل أن تبدأ ليلى الأسبوع القادم، نراجع سريعاً موضوع الطعام."],
    ["B", "Guten Tag! | Das ist uns sehr wichtig: Unsere Familie isst kein Schweinefleisch und keine Gelatine vom Schwein.", "نهاركِ سعيد! | هذا مهم جداً لنا: عائلتنا لا تأكل لحم الخنزير ولا الجيلاتين المشتق من الخنزير."],
    ["A", "Kein Problem! | In unserer Kita gibt es jeden Tag eine vegetarische Alternative oder Geflügel ohne Schweinefleisch.", "لا مشكلة! | في روضتنا يوجد كل يوم بديل نباتي أو دواجن بدون لحم خنزير."],
    ["B", "Das ist wunderbar. | Achten die Erzieherinnen auch bei Gummibärchen oder Kuchen auf Geburtstagen darauf?", "هذا رائع. | وهل تنتبه المربيات لذلك أيضاً في حلوى الجيلي أو الكيك في أعياد الميلاد؟"],
    ["A", "Ja, wir tragen das deutlich in unsere Gruppenliste ein. | Wenn Kinder Süßigkeiten mitbringen, prüfen wir immer die Zutatenliste.", "نعم، نسجّل ذلك بوضوح في قائمة المجموعة. | وعندما يحضر الأطفال حلويات، نفحص دائماً قائمة المكوّنات."],
    ["B", "Außerdem hat Layla eine starke Erdnussallergie. | Sie darf gar keine Erdnüsse und keine Produkte mit Spuren von Erdnüssen essen.", "وإضافة إلى ذلك لدى ليلى حساسية شديدة من الفول السوداني. | لا يُسمح لها بتناول الفول السوداني أبداً ولا منتجات فيها آثار من الفول السوداني."],
    ["A", "Danke, dass Sie das sofort sagen! | Bei einer starken Allergie brauchen wir ein ärztliches Attest und einen Notfallplan vom Kinderarzt.", "شكراً لأنك تقول ذلك فوراً! | عند وجود حساسية شديدة نحتاج إلى تقرير طبي وخطة طوارئ من طبيب الأطفال."],
    ["B", "Den Notfallplan vom Kinderarzt habe ich schon dabei. | Wie läuft es mit dem Frühstück — geben wir eine Brotdose von zu Hause mit?", "خطة الطوارئ من طبيب الأطفال معي بالفعل. | وكيف يجري أمر الفطور — هل نرسل علبة طعام من البيت؟"],
    ["A", "Genau, bitte eine gesunde Brotdose ohne Süßigkeiten und eine Trinkflasche mit Wasser. | Obst schneiden wir jeden Vormittag frisch in der Gruppe.", "بالضبط، من فضلك علبة فطور صحية بدون حلويات وقارورة ماء. | والفواكه نقطّعها طازجة كل صباح في المجموعة."],
    ["B", "Super, dann ist alles gut organisiert! | Vielen Dank!", "رائع، إذن كل شيء منظّم جيداً! | شكراً جزيلاً!"]
  ],
  phrases: [
    ["kein Schweinefleisch und keine Gelatine", "لا لحم خنزير ولا جيلاتين"],
    ["eine vegetarische Alternative", "بديل نباتي"],
    ["die Zutatenliste prüfen", "يفحص قائمة المكوّنات"],
    ["eine starke Allergie haben", "لديه حساسية شديدة"],
    ["ein ärztliches Attest", "تقرير طبي"],
    ["eine gesunde Brotdose mitgeben", "يرسل معه علبة فطور صحية"]
  ],
  vocab: [
    ["das Schweinefleisch", "لحم الخنزير"],
    ["die Gelatine", "الجيلاتين"],
    ["die Zutatenliste, -n", "قائمة المكوّنات"],
    ["die Erdnussallergie", "حساسية الفول السوداني"],
    ["das Attest, -e", "الشهادة / التقرير الطبي"],
    ["die Brotdose, -n", "علبة الطعام (اللانش بوكس)"]
  ],
  tip: "عند تسجيل الطفل في الروضة أو المدرسة، أبلغهم خطياً بـ«kein Schweinefleisch, keine Gelatine» وبأي حساسية طعام مع تقرير من طبيب الأطفال. وفي معظم الروضات يُمنع وضع الشوكولاتة أو العصائر السكرية في علبة الفطور (Brotdose).",
  quiz: [
    { q: "Was isst Laylas Familie nicht?", qa: "ماذا لا تأكل عائلة ليلى؟", o: ["Kein Obst", "Kein Schweinefleisch und keine Gelatine vom Schwein", "Kein Brot"], a: 1, e: "لا لحم خنزير ولا جيلاتين منه." },
    { q: "Was braucht die Kita bei einer starken Allergie?", qa: "ماذا تحتاج الروضة عند وجود حساسية شديدة؟", o: ["Nur ein Foto", "Ein ärztliches Attest und einen Notfallplan vom Kinderarzt", "Einen Kuchen"], a: 1, e: "تقريراً طبياً وخطة طوارئ من طبيب الأطفال." },
    { q: "Was soll in der Brotdose sein?", qa: "ماذا ينبغي أن يكون في علبة الفطور؟", o: ["Viele Süßigkeiten", "Ein gesundes Frühstück ohne Süßigkeiten", "Cola"], a: 1, e: "فطور صحي بدون حلويات." },
    { q: "Ergänzen Sie: „Wir prüfen immer die … .“", qa: "أكمل", t: 1, a: ["zutatenliste"], s: "Zutatenliste", e: "«Zutatenliste» = قائمة المكوّنات." }
  ]
},
{
  id: "req03", col: "req", level: 2, topic: "schule",
  title: "Kita: Krankmeldung, Meldepflicht und Kopfläuse", title_ar: "الروضة: الإبلاغ عن المرض والأمراض المعدية والقمل",
  setting_ar: "السيدة سارة تتصل بالروضة صباحاً للإبلاغ عن مرض ابنها وتستفسر عن قواعد الأمراض المعدية (مثل القمل أو الإسهال) ومتى يُسمح له بالعودة.",
  speakers: { A: { name: "Erzieherin", role: "مربية في الروضة", g: "f" }, B: { name: "Sara", role: "أم", g: "f" } },
  lines: [
    ["A", "Kita Sonnenschein, guten Morgen!", "روضة زوننشاين، صباح الخير!"],
    ["B", "Guten Morgen! | Hier ist Sara, die Mutter von Sami aus der Bärengruppe. | Sami hat seit heute Nacht Fieber und Durchfall und kann heute leider nicht kommen.", "صباح الخير! | معكِ سارة، والدة سامي من مجموعة الدببة. | سامي عنده منذ الليلة الماضية حرارة وإسهال ولن يستطيع الحضور اليوم للأسف."],
    ["A", "Oh, der Arme! | Danke, dass Sie vor acht Uhr anrufen oder über die Kita-App Bescheid geben. | Gute Besserung für Sami!", "أوه، مسكين! | شكراً لأنكِ تتصلين قبل الساعة الثامنة أو تبلغين عبر تطبيق الروضة. | بالشفاء العاجل لسامي!"],
    ["B", "Danke schön! | Wann darf er denn wieder in die Kita kommen?", "شكراً جزيلاً! | متى يُسمح له بالعودة إلى الروضة؟"],
    ["A", "Bei Fieber oder Magen-Darm-Beschwerden muss ein Kind mindestens 48 Stunden symptomfrei sein, bevor es zurückkommt — damit sich keine anderen Kinder anstecken.", "عند الحرارة أو مشاكل المعدة والأمعاء يجب أن يكون الطفل خالياً من الأعراض لمدة 48 ساعة على الأقل قبل أن يعود — حتى لا يُعدي الأطفال الآخرين."],
    ["B", "Brauchen wir dafür ein Attest vom Kinderarzt?", "هل نحتاج من أجل ذلك إلى تقرير من طبيب الأطفال؟"],
    ["A", "Bei einer normalen Erkältung nicht. | Aber bei bestimmten ansteckenden Krankheiten — zum Beispiel Windpocken, Scharlach oder Kopfläusen — gilt die Meldepflicht.", "عند زكام عادي لا. | لكن في أمراض معدية معيّنة — مثل جدري الماء أو الحمّى القرمزية أو قمل الرأس — ينطبق واجب الإبلاغ (Meldepflicht)."],
    ["B", "Muss ich der Kita also sofort Bescheid sagen, wenn ein Kind Kopfläuse hat?", "هل يجب إذن أن أبلغ الروضة فوراً إذا أصيب الطفل بقمل الرأس؟"],
    ["A", "Ja, bitte unbedingt! | Niemand muss sich dafür schämen, Kopfläuse kommen in jeder Kita mal vor. | Nach der Behandlung mit einem speziellen Mittel aus der Apotheke darf das Kind meist schnell wieder kommen.", "نعم، من فضلكِ بالتأكيد! | لا أحد يجب أن يخجل من ذلك، فقمل الرأس يحدث في كل روضة أحياناً. | وبعد العلاج بمستحضر خاص من الصيدلية يُسمح للطفل غالباً بالعودة سريعاً."],
    ["B", "Das ist gut zu wissen! | Ich melde mich über die Kita-App, sobald es Sami wieder besser geht.", "جيد أن أعرف ذلك! | سأتواصل عبر تطبيق الروضة حالما يتحسّن سامي."]
  ],
  phrases: [
    ["vor acht Uhr Bescheid geben", "يبلغ قبل الساعة الثامنة صباحاً"],
    ["symptomfrei sein", "يكون خالياً من الأعراض"],
    ["sich anstecken", "يُصاب بالعدوى"],
    ["es gilt die Meldepflicht", "ينطبق واجب الإبلاغ القانوني"],
    ["sich nicht dafür schämen", "لا يخجل من ذلك"],
    ["über die Kita-App melden", "يبلغ عبر تطبيق الروضة"]
  ],
  vocab: [
    ["die Meldepflicht", "واجب الإبلاغ (عن الأمراض المعدية)"],
    ["ansteckend", "مُعدٍ"],
    ["symptomfrei", "خالٍ من الأعراض"],
    ["die Windpocken (Pl.)", "جدري الماء"],
    ["der Scharlach", "الحمّى القرمزية"],
    ["die Kopfläuse (Pl.)", "قمل الرأس"]
  ],
  tip: "في ألمانيا يُطلب الإبلاغ عن غياب الطفل قبل الساعة 8 صباحاً (بالهاتف أو عبر تطبيق الروضة/المدرسة مثل Sdui أو Kita-App). وبموجب قانون الحماية من العدوى (Infektionsschutzgesetz)، يجب إبلاغ الروضة فوراً عند وجود أمراض معدية أو قمل الرأس.",
  quiz: [
    { q: "Wann soll man ein krankes Kind in der Kita abmelden?", qa: "متى ينبغي الإبلاغ عن غياب الطفل المريض؟", o: ["Erst am nächsten Tag", "Vor acht Uhr morgens per Telefon oder Kita-App", "Gar nicht"], a: 1, e: "صباحاً قبل الساعة الثامنة." },
    { q: "Wie lange muss Sami nach Fieber oder Durchfall symptomfrei sein?", qa: "كم يجب أن يبقى سامي خالياً من الأعراض بعد الحرارة أو الإسهال؟", o: ["Zwei Stunden", "Mindestens 48 Stunden", "Zwei Monate"], a: 1, e: "48 ساعة على الأقل لمنع العدوى." },
    { q: "Was gilt bei Windpocken, Scharlach oder Kopfläusen?", qa: "ماذا ينطبق عند جدري الماء أو الحمّى القرمزية أو القمل؟", o: ["Man sagt nichts", "Es gilt die Meldepflicht gegenüber der Kita", "Die Kita schließt für immer"], a: 1, e: "يجب إبلاغ الروضة فوراً." },
    { q: "Ergänzen Sie: „Bei ansteckenden Krankheiten gilt die … .“", qa: "أكمل", t: 1, a: ["meldepflicht"], s: "Meldepflicht", e: "«Meldepflicht» = واجب الإبلاغ." }
  ]
},
{
  id: "req04", col: "req", level: 2, topic: "schule",
  title: "Kita: Sommerfest, Ausflug und höflich Grenzen erklären", title_ar: "الروضة: حفلة الصيف والرحلة وتوضيح حدود الأهل بلباقة",
  setting_ar: "السيدة هدى تتحدث مع مربية الروضة حول حفلة الصيف وورقة الموافقة على الرحلة، وتوضح بلباقة واحترام كيف تشارك عائلتها في المناسبات.",
  speakers: { A: { name: "Frau Brandt", role: "مربية في الروضة", g: "f" }, B: { name: "Huda", role: "أم", g: "f" } },
  lines: [
    ["A", "Hallo, Frau Huda! | Nächsten Freitag machen wir unseren Ausflug in den Tierpark. | Haben Sie die Einverständniserklärung schon unterschrieben?", "مرحباً يا سيدة هدى! | يوم الجمعة القادم سنقوم برحلتنا إلى حديقة الحيوانات. | هل وقّعتِ بالفعل على ورقة الموافقة (Einverständniserklärung)؟"],
    ["B", "Hallo, Frau Brandt! | Ja, hier ist der unterschriebene Zettel, und die fünf Euro Eintrittsgeld habe ich auch dabei.", "مرحباً يا سيدة براندت! | نعم، هذه هي الورقة الموقّعة، ومعي أيضاً الخمسة يورو لرسوم الدخول."],
    ["A", "Perfekt, danke! | Und am Monatsende ist unser Sommerfest mit gemeinsamem Buffet. | Möchten Sie vielleicht etwas beisteuern?", "ممتاز، شكراً! | وفي نهاية الشهر لدينا حفلة الصيف مع بوفيه مشترك. | هل ترغبين ربما بالمساهمة بشيء؟"],
    ["B", "Sehr gern! | Ich backe gern Fladenbrot und mache einen frischen Salat — ich schreibe auch eine kleine Karte mit allen Zutaten dazu.", "بكل سرور! | أخبز بكل سرور خبزاً مسطحاً وأعدّ سلطة طازجة — وسأكتب أيضاً بطاقة صغيرة بكل المكوّنات معها."],
    ["A", "Das ist eine tolle Idee, besonders wegen der Allergien! | Und nächsten Monat feiert Ihr Sohn ja seinen fünften Geburtstag — möchten Sie etwas für die Gruppe mitbringen?", "هذه فكرة رائعة، خصوصاً بسبب الحساسية! | والشهر القادم يحتفل ابنكِ بعيد ميلاده الخامس — هل ترغبين بإحضار شيء للمجموعة؟"],
    ["B", "Ja, gern Obstspieße oder kleine Muffins ohne Gelatine. | Darf ich noch etwas offen und freundlich ansprechen?", "نعم، بكل سرور أسياخ فواكه أو كعكات صغيرة بدون جيلاتين. | هل أستطيع أن أتحدّث بصراحة ولطف عن أمر آخر؟"],
    ["A", "Natürlich, immer gern!", "بالطبع، دائماً بكل سرور!"],
    ["B", "Wir freuen uns immer sehr über Sommerfeste, Ausflüge und gemeinsames Frühstück. | Bei religiösen Festen anderer Religionen möchten wir aber, dass unser Sohn nicht an religiösen Ritualen teilnimmt. | Können wir das vorher immer kurz absprechen?", "نحن نسعد دائماً كثيراً بحفلات الصيف والرحلات والفطور المشترك. | لكن في الأعياد الدينية للديانات الأخرى نرغب ألا يشارك ابننا في الطقوس الدينية. | هل يمكننا دائماً التنسيق حول ذلك مسبقاً باختصار؟"],
    ["A", "Danke, dass Sie das so offen und respektvoll sagen! | Selbstverständlich respektieren wir Ihre Wünsche und informieren Sie vor jedem Fest rechtzeitig.", "شكراً لأنكِ تقولين ذلك بهذه الصراحة والاحترام! | بالطبع نحترم رغباتكم ونبلغكم قبل كل مناسبة في الوقت المناسب."],
    ["B", "Vielen Dank für Ihr Verständnis! | Das bedeutet uns viel.", "شكراً جزيلاً على تفهّمكِ! | هذا يعني لنا الكثير."]
  ],
  phrases: [
    ["die Einverständniserklärung unterschreiben", "يوقّع على ورقة الموافقة"],
    ["etwas zum Buffet beisteuern", "يساهم بشيء في البوفيه المشترك"],
    ["eine Karte mit allen Zutaten", "بطاقة فيها كل المكوّنات"],
    ["offen und freundlich ansprechen", "يتحدّث بصراحة ولطف"],
    ["vorher kurz absprechen", "ينسّق مسبقاً باختصار"],
    ["Vielen Dank für Ihr Verständnis!", "شكراً جزيلاً على تفهّمك!"]
  ],
  vocab: [
    ["die Einverständniserklärung, -en", "ورقة الموافقة الخطية من الأهل"],
    ["das Eintrittsgeld", "رسوم الدخول"],
    ["das Sommerfest, -e", "حفلة الصيف"],
    ["beisteuern", "يساهم (بطعام أو مساعدة)"],
    ["das Ritual, -e", "الطقس الديني"],
    ["respektvoll", "باحترام ولباقة"]
  ],
  tip: "في الروضات الألمانية، الحديث المباشر الهادئ والمهذّب مع المربية حول مشاركة الطفل في الأنشطة والمناسبات يُستقبل عادةً بتقدير واحترام. واحرص دائماً على إرجاع «Einverständniserklärung» موقّعة قبل موعد الرحلة.",
  quiz: [
    { q: "Was gibt Frau Huda der Erzieherin für den Tierpark-Ausflug?", qa: "ماذا تعطي السيدة هدى للمربية من أجل رحلة حديقة الحيوانات؟", o: ["Einen Rucksack", "Die unterschriebene Einverständniserklärung und fünf Euro Eintrittsgeld", "Ein Fahrrad"], a: 1, e: "ورقة الموافقة الموقّعة ورسوم الدخول." },
    { q: "Warum schreibt sie beim Sommerfest eine Karte mit den Zutaten?", qa: "لماذا تكتب بطاقة بالمكوّنات في حفلة الصيف؟", o: ["Für ein Spiel", "Wegen möglicher Allergien bei anderen Kindern", "Weil es Pflicht ist"], a: 1, e: "بسبب احتمالية وجود حساسية لدى الأطفال." },
    { q: "Wie reagiert die Erzieherin auf den Wunsch der Eltern?", qa: "كيف تتفاعل المربية مع رغبة الأهل؟", o: ["Sie wird böse", "Sie dankt für die Offenheit und respektiert den Wunsch", "Sie sagt nichts"], a: 1, e: "تشكرهم على صراحتهم وتحترم رغبتهم." },
    { q: "Ergänzen Sie: „Haben Sie die … schon unterschrieben?“", qa: "أكمل", t: 1, a: ["einverständniserklärung"], s: "Einverständniserklärung", e: "«Einverständniserklärung» = ورقة الموافقة." }
  ]
},
{
  id: "req05", col: "req", level: 2, topic: "schule",
  title: "Kita: Entwicklungsgespräch, Sprachförderung und Logopädie", title_ar: "الروضة: اجتماع التطور ودعم اللغة وعلاج النطق",
  setting_ar: "السيد طارق يحضر اجتماع التطور السنوي (Entwicklungsgespräch) لابنته في الروضة، ويناقش مع المربية تطورها اللغوي والاجتماعي وإمكانية دعم النطق.",
  speakers: { A: { name: "Frau Sommer", role: "مربية مسؤولة عن المجموعة", g: "f" }, B: { name: "Tariq", role: "أب", g: "m" } },
  lines: [
    ["A", "Schön, dass Sie heute zum Entwicklungsgespräch gekommen sind, Herr Tariq! | Wir schauen gemeinsam, wie sich Yara entwickelt.", "جميل أنك جئتَ اليوم إلى اجتماع التطور يا سيد طارق! | سننظر معاً في كيفية تطوّر يارا."],
    ["B", "Guten Tag, Frau Sommer! | Ich bin sehr gespannt — wie fühlt sie sich denn in der Gruppe?", "نهاركِ سعيد يا سيدة زومر! | أنا متحمّس جداً لمعرفة ذلك — كيف تشعر في المجموعة؟"],
    ["A", "Sozial ist Yara wunderbar: Sie spielt gern mit anderen Kindern, teilt Spielsachen und hilft beim Aufräumen.", "اجتماعياً يارا رائعة: تحب اللعب مع الأطفال الآخرين، وتشارك الألعاب، وتساعد في الترتيب."],
    ["B", "Das freut mich sehr zu hören! | Und wie sieht es mit der deutschen Sprache aus?", "يسعدني جداً سماع ذلك! | وكيف الوضع بالنسبة للغة الألمانية؟"],
    ["A", "Sie versteht schon fast alles auf Deutsch. | Beim Sprechen ist sie noch etwas schüchtern, und manche Laute wie „sch“ oder „r“ fallen ihr noch schwer.", "هي تفهم تقريباً كل شيء بالألمانية. | لكن عند التحدّث ما زالت خجولة قليلاً، وبعض الأصوات مثل «sch» أو «r» ما زالت صعبة عليها."],
    ["B", "Zu Hause sprechen wir Arabisch, damit sie ihre Muttersprache gut lernt. | Ist das ein Problem?", "في البيت نتحدّث العربية حتى تتعلّم لغتها الأم جيداً. | هل هذا يسبّب مشكلة؟"],
    ["A", "Nein, im Gegenteil! | Eine starke Muttersprache hilft beim Deutschlernen sehr. | Lesen Sie ihr gern jeden Tag auf Arabisch vor, und wir fördern ihr Deutsch hier in der Kita.", "لا، بالعكس! | اللغة الأم القوية تساعد كثيراً في تعلّم الألمانية. | اقرؤوا لها يومياً بالعربية بكل سرور، ونحن ندعم ألمانيتها هنا في الروضة."],
    ["B", "Gibt es zusätzlich eine besondere Sprachförderung oder sollten wir zur Logopädie gehen?", "هل يوجد بالإضافة إلى ذلك دعم لغوي خاص، أم ينبغي أن نذهب إلى علاج النطق (Logopädie)؟"],
    ["A", "Yara nimmt ab nächsten Monat zweimal pro Woche an unserer kostenlosen Alltags-Sprachförderung teil. | Und wegen der Aussprache der Laute fragen Sie am besten bei der nächsten U-Untersuchung den Kinderarzt nach einer Verordnung für Logopädie.", "يارا ستشارك ابتداءً من الشهر القادم مرتين أسبوعياً في دعمنا اللغوي اليومي المجاني. | وبخصوص نطق الأصوات، الأفضل أن تسأل طبيب الأطفال في الفحص الدوري القادم (U-Untersuchung) عن وصفة لعلاج النطق (Logopädie)."],
    ["B", "Übernimmt die Krankenkasse die Logopädie für Kinder?", "هل تغطّي شركة التأمين الصحي علاج النطق للأطفال؟"],
    ["A", "Ja, mit einer ärztlichen Verordnung ist Logopädie für Kinder kostenlos. | Wir bleiben im engen Austausch!", "نعم، مع وصفة طبية يكون علاج النطق للأطفال مجانياً. | سنبقى على تواصل وثيق!"]
  ],
  phrases: [
    ["sich gut entwickeln", "يتطوّر بشكل جيد"],
    ["eine starke Muttersprache hilft", "اللغة الأم القوية تساعد"],
    ["jeden Tag vorlesen", "يقرأ للطفل بصوت عالٍ يومياً"],
    ["an der Sprachförderung teilnehmen", "يشارك في الدعم اللغوي"],
    ["eine Verordnung für Logopädie", "وصفة طبية لعلاج النطق"],
    ["im engen Austausch bleiben", "يبقى على تواصل وثيق"]
  ],
  vocab: [
    ["das Entwicklungsgespräch, -e", "اجتماع متابعة تطور الطفل في الروضة"],
    ["schüchtern", "خجول"],
    ["die Muttersprache, -n", "اللغة الأم"],
    ["die Sprachförderung", "الدعم اللغوي"],
    ["die Logopädie", "علاج النطق والكلام"],
    ["die Verordnung, -en", "الوصفة / التحويل الطبي للعلاج"]
  ],
  tip: "تحدّث مع طفلك في البيت بلغتك الأم بشكل سليم وواضح؛ فخبراء اللغة في ألمانيا يؤكدون أن إتقان اللغة الأم يُسهّل تعلّم الألمانية. وإذا لاحظتَ صعوبة في نطق حروف معيّنة، اطلب من طبيب الأطفال فحص الحاجة لـ«Logopädie» (مجاني للأطفال بالتأمين الصحي).",
  quiz: [
    { q: "Was lobt die Erzieherin an Yara?", qa: "ماذا تمدح المربية في يارا؟", o: ["Dass sie sehr laut ist", "Dass sie sozial wunderbar ist, gern teilt und beim Aufräumen hilft", "Dass sie schon liest"], a: 1, e: "تطورها الاجتماعي ومساعدتها في الترتيب." },
    { q: "Soll die Familie zu Hause aufhören, Arabisch zu sprechen?", qa: "هل يجب على العائلة التوقف عن التحدث بالعربية في البيت؟", o: ["Ja, sofort", "Nein, eine starke Muttersprache hilft beim Deutschlernen", "Nur am Wochenende"], a: 1, e: "بالعكس، اللغة الأم القوية تساعد." },
    { q: "Wer stellt eine Verordnung für Logopädie aus?", qa: "من يُصدر وصفة علاج النطق؟", o: ["Die Kita-Leiterin", "Der Kinderarzt", "Der Vermieter"], a: 1, e: "طبيب الأطفال." },
    { q: "Ergänzen Sie: „Eine starke … hilft beim Deutschlernen sehr.“", qa: "أكمل", t: 1, a: ["muttersprache"], s: "Muttersprache", e: "«Muttersprache» = اللغة الأم." }
  ]
},
{
  id: "req06", col: "req", level: 2, topic: "schule",
  title: "Kita: Konflikt unter Kindern ruhig klären", title_ar: "الروضة: حلّ خلاف بين الأطفال بهدوء مع المربية",
  setting_ar: "السيد رامي لاحظ كدمة صغيرة على ذراع ابنه بعد الروضة، فيتحدث بهدوء مع المربية لفهم ما حدث ووضع حلّ مشترك.",
  speakers: { A: { name: "Erzieherin", role: "مربية في الروضة", g: "f" }, B: { name: "Rami", role: "أب", g: "m" } },
  lines: [
    ["B", "Guten Morgen, Frau Hof! | Haben Sie zwei Minuten für ein kurzes Gespräch unter vier Augen?", "صباح الخير يا سيدة هوف! | هل لديكِ دقيقتان لحديث قصير على انفراد؟"],
    ["A", "Guten Morgen, Herr Rami! | Ja, natürlich — kommen Sie kurz mit ins Büro. | Worum geht es?", "صباح الخير يا سيد رامي! | نعم، بالطبع — تفضّل معي سريعاً إلى المكتب. | عمَّ يدور الأمر؟"],
    ["B", "Gestern Abend habe ich gesehen, dass mein Sohn einen kleinen blauen Fleck am Arm hat. | Er sagte, ein anderes Kind habe ihn beim Spielen geschubst.", "مساء أمس رأيتُ أن ابني عنده كدمة زرقاء صغيرة على ذراعه. | وقال إن طفلاً آخر دفعه أثناء اللعب."],
    ["A", "Oh, das tut mir leid, das habe ich gestern wohl nicht mitbekommen. | Gut, dass Sie es direkt und ruhig ansprechen!", "أوه، يؤسفني ذلك، يبدو أنني لم أنتبه له أمس. | جيد أنك تتحدّث عنه مباشرة وبهدوء!"],
    ["B", "Ich weiß, dass unter kleinen Kindern mal Streit passiert. | Aber ich möchte, dass er sich hier sicher fühlt und weiß, dass er Hilfe holen darf.", "أعلم أنه بين الأطفال الصغار قد يحدث شجار أحياناً. | لكنني أريد أن يشعر هنا بالأمان ويعرف أنه يحقّ له طلب المساعدة."],
    ["A", "Da stimme ich Ihnen völlig zu! | Wir beobachten die Spielsituationen ab heute genauer und üben mit allen Kindern die Stopp-Regel: „Stopp, ich will das nicht!“", "أتفق معك تماماً في ذلك! | سنراقب مواقف اللعب بدقّة أكبر ابتداءً من اليوم، ونتدرّب مع كل الأطفال على قاعدة التوقّف: «توقّف، أنا لا أريد ذلك!»."],
    ["B", "Das ist eine sehr gute Methode! | Wie gehen wir damit um, wenn mein Sohn selbst einmal ein anderes Kind schubst?", "هذه طريقة ممتازة جداً! | وكيف نتعامل مع الأمر إذا دفع ابني نفسه طفلاً آخر مرةً؟"],
    ["A", "Dann sagen wir es Ihnen beim Abholen ehrlich und ohne Vorwürfe, damit wir am selben Strang ziehen.", "عندها نخبرك عند الاستلام بصراحة ودون لوم، حتى نعمل معاً في نفس الاتجاه."],
    ["B", "Genau so stelle ich mir gute Zusammenarbeit vor. | Vielen Dank, Frau Hof!", "هكذا بالضبط أتخيّل التعاون الجيد. | شكراً جزيلاً يا سيدة هوف!"]
  ],
  phrases: [
    ["ein Gespräch unter vier Augen", "حديث على انفراد"],
    ["ruhig ansprechen", "يتحدّث عنه بهدوء"],
    ["die Stopp-Regel üben", "يتدرّب على قاعدة «توقّف»"],
    ["ohne Vorwürfe", "دون لوم أو اتهام"],
    ["am selben Strang ziehen", "يعملان معاً في نفس الاتجاه"],
    ["gute Zusammenarbeit", "تعاون جيد"]
  ],
  vocab: [
    ["der blaue Fleck, -en", "الكدمة الزرقاء"],
    ["schubsen", "يدفع (شخصاً بقوة)"],
    ["die Stopp-Regel", "قاعدة التوقّف (لتعليم الطفل وضع الحدود)"],
    ["der Vorwurf, -¨e", "اللوم / العتاب"],
    ["beobachten", "يراقب"],
    ["die Zusammenarbeit", "التعاون"]
  ],
  tip: "في الروضة الألمانية، لا تتوجّه مباشرة لتوبيخ طفل آخر أو أهله عند حدوث خلاف؛ تحدّث دائماً بهدوء مع المربية «unter vier Augen». وعلّم طفلك جملة الحدود المهمة في ألمانيا: «Stopp! Ich will das nicht!».",
  quiz: [
    { q: "Warum bittet Herr Rami um ein Gespräch?", qa: "لماذا يطلب السيد رامي حديثاً على انفراد؟", o: ["Er möchte Urlaub machen", "Sein Sohn hat einen blauen Fleck und wurde beim Spielen geschubst", "Er sucht die Brotdose"], a: 1, e: "ليتفهم ما حدث بهدوء." },
    { q: "Welche Regel übt die Kita mit den Kindern?", qa: "ما القاعدة التي تتدرّب عليها الروضة مع الأطفال؟", o: ["Niemals spielen", "Die Stopp-Regel: „Stopp, ich will das nicht!“", "Immer weglaufen"], a: 1, e: "تعليم الأطفال وضع الحدود بالكلام." },
    { q: "Wie will die Kita reagieren, wenn Ramis Sohn einmal jemanden schubst?", qa: "كيف ستتصرف الروضة إذا دفع ابن رامي طفلاً آخر؟", o: ["Gar nichts sagen", "Es ehrlich und ohne Vorwürfe beim Abholen besprechen", "Ihn sofort rauswerfen"], a: 1, e: "التحدث بصراحة وتعاون دون لوم." },
    { q: "Ergänzen Sie: „Wir üben die …: Stopp, ich will das nicht!“", qa: "أكمل", t: 1, a: ["stopp-regel"], s: "Stopp-Regel", e: "«Stopp-Regel» = قاعدة التوقّف." }
  ]
},
{
  id: "req07", col: "req", level: 1, topic: "schule",
  title: "Kita-Ausstattung packen: Was braucht mein Kind jeden Tag?", title_ar: "لوازم الروضة: ماذا يحتاج طفلي كل يوم؟",
  setting_ar: "السيدة مريم تسأل المربية في الأسبوع الأول عن كل اللوازم والملابس التي يجب إحضارها للروضة في الصيف والشتاء.",
  speakers: { A: { name: "Erzieherin", role: "مربية في الروضة", g: "f" }, B: { name: "Maryam", role: "أم جديدة في الروضة", g: "f" } },
  lines: [
    ["B", "Guten Tag! | Ich habe eine kurze Frage zur Kita-Ausstattung. | Was muss ich jeden Tag in den Rucksack packen, und was bleibt hier im Fach?", "نهاركِ سعيد! | عندي سؤال قصير حول لوازم الروضة. | ماذا يجب أن أضع كل يوم في حقيبة الظهر، وماذا يبقى هنا في الدرج/الخزانة؟"],
    ["A", "Guten Tag, Frau Maryam! | Jeden Tag im Rucksack braucht Ihr Kind nur die Brotdose, die Trinkflasche und bei Bedarf ein kleines Kuscheltier.", "نهاركِ سعيد يا سيدة مريم! | كل يوم في حقيبة الظهر يحتاج طفلكِ فقط إلى علبة الفطور، وقارورة الماء، وعند الحاجة دمية صغيرة."],
    ["B", "Und welche Kleidung soll dauerhaft hier in der Kita bleiben?", "وما الملابس التي ينبغي أن تبقى دائماً هنا في الروضة؟"],
    ["A", "Ein Paar feste Hausschuhe, ein kompletter Satz Wechselkleidung — also Unterwäsche, Socken, Hose und Pullover — und ein Turnbeutel für den Sporttag.", "زوج من أحذية البيت الثابتة، وطقم كامل من ملابس التبديل — أي ملابس داخلية وجوارب وبنطال وكنزة — وحقيبة رياضة ليوم الرياضة."],
    ["B", "Und was brauchen die Kinder für draußen bei Regen?", "وماذا يحتاج الأطفال للخارج عند المطر؟"],
    ["A", "Ganz wichtig: Wir gehen fast bei jedem Wetter in den Garten! | Deshalb brauchen wir eine Matschhose, eine Regenjacke und Gummistiefel.", "مهم جداً: نحن نخرج إلى الحديقة في كل طقس تقريباً! | ولذلك نحتاج إلى بنطال مطري مقاوم للوحل (Matschhose)، ومعطف مطر، وحذاء مطري (Gummistiefel)."],
    ["B", "Und im Sommer, wenn die Sonne stark scheint?", "وفي الصيف، عندما تكون الشمس قوية؟"],
    ["A", "Im Sommer bitte einen Sonnenhut mit Nackenschutz und Sonnencreme — am besten cremen Sie Ihr Kind schon morgens zu Hause ein.", "في الصيف من فضلكِ قبعة شمس مع واقٍ للرقبة وكريم واقٍ من الشمس — والأفضل أن تدهني طفلكِ صباحاً في البيت بالفعل."],
    ["B", "Braucht man für jüngere Kinder auch eigene Windeln und Feuchttücher?", "وهل يحتاج الأطفال الأصغر سناً أيضاً إلى حفاضات ومناديل مبلّلة خاصة بهم؟"],
    ["A", "Ja, genau! | Windeln, Feuchttücher und bei Bedarf eine kleine Schlafdecke bringen die Eltern mit — wir sagen immer rechtzeitig Bescheid, wenn etwas leer wird.", "نعم، بالضبط! | الحفاضات والمناديل المبلّلة وعند الحاجة بطانية نوم صغيرة يحضرها الأهل معهم — ونحن نبلغكم دائماً في الوقت المناسب عندما يوشك شيء على النفاد."],
    ["B", "Vielen Dank! | Ich schreibe mir sofort eine Einkaufsliste.", "شكراً جزيلاً! | سأكتب لنفسي قائمة تسوّق فوراً."]
  ],
  phrases: [
    ["im Fach bleiben", "يبقى في خزانة/درج الطفل بالروضة"],
    ["bei jedem Wetter nach draußen gehen", "يخرجون إلى الخارج في كل طقس"],
    ["ein kompletter Satz Wechselkleidung", "طقم كامل من ملابس التبديل"],
    ["morgens schon eincremen", "يدهنه بواقي الشمس صباحاً"],
    ["Bescheid sagen, wenn etwas leer wird", "يبلغ عندما يوشك شيء على النفاد"],
    ["eine Einkaufsliste schreiben", "يكتب قائمة تسوّق"]
  ],
  vocab: [
    ["die Kita-Ausstattung", "لوازم الروضة"],
    ["die Hausschuhe (Pl.)", "أحذية البيت (للروضة)"],
    ["die Wechselkleidung", "ملابس التبديل الاحتياطية"],
    ["die Matschhose, -n", "بنطال الوحل والمطر (للملعب)"],
    ["die Gummistiefel (Pl.)", "الحذاء المطري"],
    ["der Sonnenhut, -¨e", "قبعة الشمس"]
  ],
  tip: "في ألمانيا شعار الروضات هو «Es gibt kein schlechtes Wetter, nur falsche Kleidung!» (لا يوجد طقس سيئ، بل ملابس غير مناسبة فقط!). لذلك «Matschhose» و«Gummistiefel» من أهم لوازم الطفل طوال السنة.",
  quiz: [
    { q: "Was bleibt dauerhaft in der Kita?", qa: "ما الذي يبقى دائماً في خزانة الطفل في الروضة؟", o: ["Nur das Frühstück", "Hausschuhe, Wechselkleidung, Regensachen und Turnbeutel", "Das Fahrrad"], a: 1, e: "أحذية البيت وملابس التبديل وملابس المطر وحقيبة الرياضة." },
    { q: "Warum braucht das Kind eine Matschhose und Gummistiefel?", qa: "لماذا يحتاج الطفل إلى بنطال المطر والحذاء المطري؟", o: ["Für den Unterricht", "Weil die Kinder fast bei jedem Wetter nach draußen gehen", "Zum Schlafen"], a: 1, e: "لأنهم يخرجون للحديقة في كل طقس تقريباً." },
    { q: "Was braucht das Kind im Sommer?", qa: "ماذا يحتاج الطفل في الصيف؟", o: ["Winterstiefel", "Sonnenhut und Sonnencreme", "Einen Schal"], a: 1, e: "قبعة شمس وكريم واقٍ من الشمس." },
    { q: "Ergänzen Sie: „Für Regenwetter brauchen wir eine … und Gummistiefel.“", qa: "أكمل", t: 1, a: ["matschhose"], s: "Matschhose", e: "«Matschhose» = بنطال المطر والوحل." }
  ]
},
{
  id: "req08", col: "req", level: 2, topic: "schule",
  title: "Impfpass, Masernimpfung und Medikamente in der Kita", title_ar: "دفتر التطعيم وتطعيم الحصبة والأدوية في الروضة",
  setting_ar: "السيدة ياسمين تحضر أوراق التسجيل للروضة وتسأل عن إثبات تطعيم الحصبة الإلزامي (Masernimpfung) وعن قواعد إعطاء الأدوية للطفل داخل الروضة.",
  speakers: { A: { name: "Kita-Leiterin", role: "مديرة الروضة", g: "f" }, B: { name: "Yasmin", role: "أم", g: "f" } },
  lines: [
    ["A", "Guten Tag, Frau Yasmin! | Für die Aufnahme Ihres Sohnes brauche ich heute noch den Nachweis über die Masernimpfung. | Haben Sie den Impfpass dabei?", "نهاركِ سعيد يا سيدة ياسمين! | من أجل قبول ابنكِ أحتاج اليوم أيضاً إلى إثبات تطعيم الحصبة (Masernimpfung). | هل دفتر التطعيم معكِ؟"],
    ["B", "Guten Tag! | Ja, hier ist der gelbe Impfpass und auch das gelbe U-Heft von den Vorsorgeuntersuchungen.", "نهاركِ سعيد! | نعم، هذا هو دفتر التطعيم الأصفر وكذلك دفتر فحوصات الأطفال الأصفر (U-Heft)."],
    ["A", "Sehr gut — ich sehe beide Masernimpfungen sind eingetragen! | Ohne diesen Nachweis darf ein Kind in Deutschland gesetzlich leider keine Kita und keine Schule besuchen.", "جيد جداً — أرى أن جرعتي تطعيم الحصبة مسجّلتان! | بدون هذا الإثبات لا يُسمح لطفل في ألمانيا قانونياً للأسف بدخول الروضة أو المدرسة."],
    ["B", "Gut, dass unser Kinderarzt das alles rechtzeitig gemacht hat! | Darf ich noch fragen: Mein Sohn hat leichtes Asthma und braucht manchmal ein Notfallspray. | Können die Erzieherinnen ihm das geben?", "جيد أن طبيب الأطفال لدينا فعل كل ذلك في الوقت المناسب! | هل أستطيع أن أسأل أيضاً: ابني عنده ربو خفيف ويحتاج أحياناً إلى بخاخ طوارئ. | هل تستطيع المربيات إعطاءه إياه؟"],
    ["A", "Grundsätzlich dürfen wir keine Medikamente einfach so verabreichen — auch keinen Fiebersaft und keine Hustentropfen.", "من حيث المبدأ لا يُسمح لنا بإعطاء أي أدوية هكذا ببساطة — ولا حتى شراب حرارة أو قطرات سعال."],
    ["B", "Und wie ist es bei einem lebenswichtigen Notfallmedikament wie einem Asthma-Spray?", "وكيف يكون الأمر مع دواء طوارئ حيوي مثل بخاخ الربو؟"],
    ["A", "Bei chronischen Erkrankungen oder Notfallmedikamenten machen wir eine Ausnahme — aber nur mit einer genauen schriftlichen Anweisung vom Kinderarzt und Ihrer unterschriebenen Einverständniserklärung.", "في الأمراض المزمنة أو أدوية الطوارئ نعمل استثناءً — ولكن فقط مع تعليمات خطية دقيقة من طبيب الأطفال وموافقتكِ الخطية الموقّعة."],
    ["B", "Verstanden! | Ich lasse das Formular nächste Woche vom Kinderarzt ausfüllen und bringe ein zweites Spray für die Kita mit.", "مفهوم! | سأدع طبيب الأطفال يملأ الاستمارة الأسبوع القادم وسأحضر بخاخاً ثانياً للروضة."],
    ["A", "Perfekt! | Wir lagern es sicher, kindersicher und griffbereit für den Notfall.", "ممتاز! | سنحفظه بشكل آمن وبعيداً عن متناول الأطفال وفي متناول اليد للطوارئ."]
  ],
  phrases: [
    ["der Nachweis über die Masernimpfung", "إثبات تطعيم الحصبة"],
    ["das gelbe U-Heft", "دفتر الفحوصات الدورية للأطفال (الأصفر)"],
    ["keine Medikamente einfach so verabreichen", "لا يعطون أدوية هكذا دون تفويض"],
    ["eine schriftliche Anweisung vom Kinderarzt", "تعليمات خطية من طبيب الأطفال"],
    ["kindersicher und griffbereit lagern", "يُحفظ بشكل آمن عن الأطفال وفي متناول اليد"],
    ["gesetzlich vorgeschrieben", "مطلوب قانونياً"]
  ],
  vocab: [
    ["der Impfpass, -¨e", "دفتر التطعيم"],
    ["die Masernimpfung, -en", "تطعيم الحصبة"],
    ["das U-Heft, -e", "دفتر الفحوصات الدورية للطفل (U1–U9)"],
    ["verabreichen", "يُعطي (دواءً)"],
    ["die Anweisung, -en", "التعليمات / الإرشادات"],
    ["griffbereit", "في متناول اليد (جاهز فوراً)"]
  ],
  tip: "بموجب قانون الحماية من الحصبة في ألمانيا (Masernschutzgesetz)، إثبات تطعيم الحصبة (في Impfpass) شرط قانوني لدخول الروضة والمدرسة. ولا تضع أبداً أدوية في حقيبة الطفل للروضة أو المدرسة دون تنسيق خطي مع الإدارة وتقرير من طبيب الأطفال.",
  quiz: [
    { q: "Welcher Nachweis ist für den Besuch von Kita und Schule gesetzlich nötig?", qa: "ما الإثبات المطلوب قانونياً لدخول الروضة والمدرسة في ألمانيا؟", o: ["Ein Führerschein", "Der Nachweis über die Masernimpfung", "Ein Mietvertrag"], a: 1, e: "إثبات تطعيم الحصبة." },
    { q: "Dürfen Erzieherinnen einfach so Fiebersaft geben?", qa: "هل يُسمح للمربيات بإعطاء شراب حرارة هكذا ببساطة؟", o: ["Ja, immer", "Nein, grundsätzlich keine Medikamente ohne schriftliche Anweisung und Einverständnis", "Nur freitags"], a: 1, e: "لا يُسمح بإعطاء الأدوية دون تعليمات طبية وموافقة خطية." },
    { q: "Was bringt Frau Yasmin für das Asthma-Spray mit?", qa: "ماذا ستحضر السيدة ياسمين من أجل بخاخ الربو؟", o: ["Nur eine SMS", "Ein vom Kinderarzt ausgefülltes Formular, ihre Unterschrift und ein zweites Spray", "Einen Kuchen"], a: 1, e: "استمارة الطبيب وتوقيعها وبخاخاً ثانياً." },
    { q: "Ergänzen Sie: „Für die Aufnahme brauche ich den Nachweis über die … .“", qa: "أكمل", t: 1, a: ["masernimpfung"], s: "Masernimpfung", e: "«Masernimpfung» = تطعيم الحصبة." }
  ]
},
{
  id: "req09", col: "req", level: 2, topic: "schule",
  title: "Schuleingangsuntersuchung beim Gesundheitsamt", title_ar: "فحص الجاهزية المدرسية في مكتب الصحة",
  setting_ar: "السيدة دينا تحضر مع ابنها البالغ خمس سنوات ونصف موعد فحص الجاهزية المدرسية (Schuleingangsuntersuchung) في مكتب الصحة (Gesundheitsamt).",
  speakers: { A: { name: "Schulärztin", role: "طبيبة مكتب الصحة", g: "f" }, B: { name: "Dina", role: "أم", g: "f" } },
  lines: [
    ["A", "Guten Tag, Frau Dina! | Schön, dass Sie mit Omar zur Schuleingangsuntersuchung gekommen sind. | Ist das gelbe U-Heft und der Impfpass dabei?", "نهاركِ سعيد يا سيدة دينا! | جميل أنكِ جئتِ مع عمر إلى فحص الجاهزية المدرسية. | هل دفتر الفحوصات الأصفر ودفتر التطعيم معكما؟"],
    ["B", "Guten Tag, Frau Doktor! | Ja, hier ist beides. | Omar ist ein bisschen aufgeregt — was wird heute genau gemacht?", "نهاركِ سعيد يا دكتورة! | نعم، كلاهما هنا. | عمر متوتّر قليلاً — ماذا سيُفعل اليوم بالتحديد؟"],
    ["A", "Keine Sorge, Omar, das ist wie ein kleines Spiel und tut überhaupt nicht weh! | Wir machen zuerst einen Seh- und Hörtest und messen Größe und Gewicht.", "لا تقلق يا عمر، هذا مثل لعبة صغيرة ولا يؤلم أبداً! | سنجري أولاً فحصاً للنظر والسمع ونقيس الطول والوزن."],
    ["B", "Prüfen Sie auch, ob er schon gut Deutsch spricht und einen Stift halten kann?", "وهل تفحصون أيضاً ما إذا كان يتحدّث الألمانية جيداً ويستطيع إمساك القلم؟"],
    ["A", "Genau! | Wir schauen auf die Sprachentwicklung, die Feinmotorik — also Malen und Ausschneiden — sowie auf Gleichgewicht und Konzentration.", "بالضبط! | ننظر في تطوّر اللغة، والحركات الدقيقة — أي الرسم والقصّ — وكذلك التوازن والتركيز."],
    ["B", "Was passiert, wenn bei einem Bereich noch etwas Übung fehlt?", "وماذا يحدث إذا كان هناك مجال لا يزال يحتاج فيه إلى بعض التدريب؟"],
    ["A", "Dann geben wir Ihnen und der Grundschule hilfreiche Empfehlungen — zum Beispiel Ergotherapie, Logopädie oder eine Sprachförderung vor dem Schulstart.", "عندها نعطيكِ وللمدرسة الابتدائية توصيات مفيدة — مثل العلاج الوظيفي (Ergotherapie)، أو علاج النطق، أو دعم لغوي قبل بداية المدرسة."],
    ["B", "Entscheiden Sie heute, ob mein Kind eingeschult wird?", "هل تقرّرين اليوم ما إذا كان طفلي سيدخل المدرسة؟"],
    ["A", "Wir geben eine medizinische Einschätzung ab. | Die endgültige Entscheidung über die Einschulung oder eine mögliche Rückstellung trifft die Schulleitung im Gespräch mit Ihnen.", "نحن نُصدر تقييماً طبياً. | أما القرار النهائي بشأن دخول المدرسة أو احتمال التأجيل (Rückstellung) فتتّخذه إدارة المدرسة بالتشاور معكِ."],
    ["B", "Das beruhigt mich sehr! | Vielen Dank für die freundliche Erklärung.", "هذا يطمئنني كثيراً! | شكراً جزيلاً على الشرح اللطيف."]
  ],
  phrases: [
    ["ein bisschen aufgeregt sein", "متوتّر قليلاً"],
    ["einen Seh- und Hörtest machen", "يجري فحص نظر وسمع"],
    ["auf die Feinmotorik schauen", "يفحص الحركات الدقيقة (كالرسم والقص)"],
    ["hilfreiche Empfehlungen geben", "يعطي توصيات مفيدة"],
    ["eine medizinische Einschätzung", "تقييم طبي"],
    ["die endgültige Entscheidung treffen", "يتّخذ القرار النهائي"]
  ],
  vocab: [
    ["die Schuleingangsuntersuchung", "فحص الجاهزية المدرسية (قبل الصف الأول)"],
    ["das Gesundheitsamt, -¨er", "مكتب الصحة الحكومي"],
    ["die Feinmotorik", "الحركات الدقيقة (إمساك القلم، القص)"],
    ["das Gleichgewicht", "التوازن"],
    ["die Ergotherapie", "العلاج الوظيفي (لدعم الحركة والتركيز)"],
    ["die Rückstellung", "تأجيل دخول المدرسة (سنة إضافية)"]
  ],
  tip: "«Schuleingangsuntersuchung» فحص روتيني وإلزامي قبل دخول المدرسة الابتدائية في ألمانيا، وهدفه اكتشاف أي حاجة لدعم مبكر (نظارة، سمع، نطق، حركات دقيقة) وليس «امتحان رسوب»! أحضر معك دائماً «U-Heft» و«Impfpass».",
  quiz: [
    { q: "Was wird bei der Schuleingangsuntersuchung geprüft?", qa: "ماذا يُفحص في فحص الجاهزية المدرسية؟", o: ["Lesen und Rechnen", "Sehen, Hören, Größe, Gewicht, Sprache, Feinmotorik und Konzentration", "Schwimmen"], a: 1, e: "النظر والسمع واللغة والحركات الدقيقة والتركيز." },
    { q: "Wer trifft die endgültige Entscheidung über die Einschulung?", qa: "من يتّخذ القرار النهائي بشأن دخول المدرسة؟", o: ["Die Apotheke", "Die Schulleitung im Gespräch mit den Eltern", "Der Nachbar"], a: 1, e: "إدارة المدرسة بالتشاور مع الأهل." },
    { q: "Welche Dokumente muss Frau Dina mitbringen?", qa: "ما الوثائق التي يجب أن تحضرها السيدة دينا؟", o: ["Den Mietvertrag", "Das gelbe U-Heft und den Impfpass", "Einen Arbeitsvertrag"], a: 1, e: "دفتر الفحوصات الأصفر ودفتر التطعيم." },
    { q: "Ergänzen Sie: „Wir schauen auch auf die … — also Malen und Ausschneiden.“", qa: "أكمل", t: 1, a: ["feinmotorik"], s: "Feinmotorik", e: "«Feinmotorik» = الحركات الدقيقة." }
  ]
},
{
  id: "req10", col: "req", level: 1, topic: "schule",
  title: "Einschulung, Schultüte und Anmeldung für die OGS", title_ar: "يوم دخول المدرسة وحقيبة الهدايا والرعاية المسائية (OGS)",
  setting_ar: "السيدة هبة تسأل سكرتيرة المدرسة الابتدائية عن برنامج يوم دخول المدرسة (Einschulung) والتسجيل في الرعاية المسائية بعد الدوام (OGS / Hort).",
  speakers: { A: { name: "Sekretärin", role: "سكرتيرة المدرسة الابتدائية", g: "f" }, B: { name: "Hiba", role: "أم لطفل يدخل الصف الأول", g: "f" } },
  lines: [
    ["B", "Guten Tag! | Mein Sohn kommt nach den Sommerferien in die erste Klasse. | Ich habe ein paar Fragen zur Einschulung und zur OGS.", "نهاركِ سعيد! | ابني سيدخل الصف الأول بعد العطلة الصيفية. | عندي بضعة أسئلة حول يوم دخول المدرسة (Einschulung) والرعاية المسائية (OGS)."],
    ["A", "Guten Tag, Frau Hiba! | Sehr gern. | Die Einschulungsfeier findet am zweiten Schultag morgens in der Turnhalle statt.", "نهاركِ سعيد يا سيدة هبة! | بكل سرور. | حفل دخول المدرسة يُقام في ثاني يوم دراسي صباحاً في صالة الرياضة."],
    ["B", "Bringt man an diesem Tag schon den Schulranzen und die Schultüte mit?", "هل يُحضر الطفل في ذلك اليوم حقيبة المدرسة وقمع الهدايا (Schultüte)؟"],
    ["A", "Ja, genau! | Nach der kurzen Begrüßung gehen die Kinder mit ihrer Klassenlehrerin für eine halbe Stunde in ihr neues Klassenzimmer — währenddessen warten die Eltern auf dem Schulhof.", "نعم، بالضبط! | بعد الترحيب القصير يذهب الأطفال مع معلّمة الصف لمدة نصف ساعة إلى صفّهم الجديد — وفي هذه الأثناء ينتظر الأهل في ساحة المدرسة."],
    ["B", "Wie schön! | Und wir möchten unseren Sohn gern für die Offene Ganztagsschule — also die OGS — anmelden, weil mein Mann und ich arbeiten.", "كم هذا جميل! | ونرغب بكل سرور في تسجيل ابننا في المدرسة المسائية المفتوحة (OGS)، لأنني وزوجي نعمل."],
    ["A", "Das Anmeldeformular für die OGS bekommen Sie direkt hier. | Dort gibt es jeden Tag warmes Mittagessen, Hausaufgabenbetreuung und Spielgruppen bis sechzehn Uhr.", "استمارة التسجيل للـOGS تحصلين عليها هنا مباشرة. | هناك يوجد كل يوم غداء ساخن، وإشراف على الواجبات المنزلية، ومجموعات لعب حتى الساعة الرابعة عصراً."],
    ["B", "Brauchen wir dafür Arbeitsbescheinigungen von unseren Arbeitgebern?", "هل نحتاج من أجل ذلك إلى شهادات عمل من أصحاب العمل لدينا؟"],
    ["A", "Ja, da die OGS-Plätze oft sehr gefragt sind, helfen aktuelle Arbeitsbescheinigungen bei der Vergabe. | Bitte geben Sie den Antrag so früh wie möglich ab.", "نعم، بما أن مقاعد الـOGS مطلوبة جداً غالباً، فإن شهادات العمل الحديثة تساعد عند التوزيع. | من فضلكِ سلّمي الطلب بأسرع وقت ممكن."],
    ["B", "Und wie erfahren wir, welche Hefte und Stifte wir kaufen müssen?", "وكيف نعرف ما الدفاتر والأقلام التي يجب أن نشتريها؟"],
    ["A", "Beim ersten Elternabend vor den Ferien bekommen Sie die genaue Materialliste von der Klassenlehrerin.", "في أول اجتماع للأهل قبل العطلة تحصلين على قائمة اللوازم الدقيقة من معلّمة الصف."],
    ["B", "Vielen Dank! | Wir freuen uns schon sehr auf den Schulstart.", "شكراً جزيلاً! | نحن متحمّسون جداً لبداية المدرسة."]
  ],
  phrases: [
    ["in die erste Klasse kommen", "يدخل الصف الأول الابتدائي"],
    ["die Einschulungsfeier findet statt", "يُقام حفل دخول المدرسة"],
    ["die Offene Ganztagsschule (OGS)", "الرعاية المدرسية المسائية بعد الدوام"],
    ["warmes Mittagessen und Hausaufgabenbetreuung", "غداء ساخن وإشراف على الواجبات"],
    ["sehr gefragt sein", "مطلوب جداً (عليه إقبال كبير)"],
    ["die genaue Materialliste", "قائمة اللوازم المدرسية الدقيقة"]
  ],
  vocab: [
    ["die Einschulung, -en", "دخول المدرسة (أول يوم في الصف الأول)"],
    ["der Schulranzen, -", "حقيبة المدرسة الابتدائية"],
    ["die Schultüte, -n", "قمع الهدايا والحلويات ليوم دخول المدرسة"],
    ["die Hausaufgabenbetreuung", "الإشراف على الواجبات المنزلية"],
    ["die Arbeitsbescheinigung, -en", "شهادة العمل (من صاحب العمل)"],
    ["die Materialliste, -n", "قائمة اللوازم المدرسية"]
  ],
  tip: "في ألمانيا يُحتفل بـ«Einschulung» كفرحة كبيرة للطفل؛ تُملأ «Schultüte» بأشياء مفيدة ومبهجة (قلم جميل، علبة طعام، ساعة أطفال، حلوى بسيطة). وسجّل في «OGS» أو «Hort» مبكراً جداً لأن المقاعد محدودة!",
  quiz: [
    { q: "Was bietet die OGS nach dem Unterricht?", qa: "ماذا تقدّم الرعاية المسائية (OGS) بعد الدوام؟", o: ["Nur Hausaufgaben ohne Essen", "Warmes Mittagessen, Hausaufgabenbetreuung und Spielgruppen bis 16 Uhr", "Nur Sport am Sonntag"], a: 1, e: "غداء ساخن وإشراف على الواجبات ولعب حتى الساعة الرابعة." },
    { q: "Was hilft bei der Vergabe eines OGS-Platzes?", qa: "ما الذي يساعد في الحصول على مقعد في الـOGS؟", o: ["Ein Foto", "Aktuelle Arbeitsbescheinigungen beider Eltern", "Ein Fahrrad"], a: 1, e: "شهادات العمل الحديثة للوالدين." },
    { q: "Wann bekommen die Eltern die genaue Materialliste?", qa: "متى يحصل الأهل على قائمة اللوازم الدقيقة؟", o: ["Im zweiten Schuljahr", "Beim ersten Elternabend vor den Ferien", "Gar nicht"], a: 1, e: "في أول اجتماع للأهل قبل العطلة." },
    { q: "Ergänzen Sie: „Sie bekommen die genaue … von der Klassenlehrerin.“", qa: "أكمل", t: 1, a: ["materialliste"], s: "Materialliste", e: "«Materialliste» = قائمة اللوازم المدرسية." }
  ]
},
{
  id: "req11", col: "req", level: 1, topic: "schule",
  title: "Schulbedarf nach der Materialliste im Schreibwarengeschäft kaufen", title_ar: "شراء لوازم المدرسة حسب قائمة المعلمة في المكتبة",
  setting_ar: "السيد فادي يذهب إلى محل القرطاسية (Schreibwarengeschäft) ومعه قائمة لوازم الصف الأول، ويساعده البائع في اختيار الدفاتر والأقلام المناسبة.",
  speakers: { A: { name: "Verkäufer", role: "بائع في محل القرطاسية", g: "m" }, B: { name: "Fadi", role: "أب يشتري لوازم المدرسة", g: "m" } },
  lines: [
    ["B", "Guten Tag! | Ich habe hier die Materialliste für die erste Klasse meines Sohnes. | Können Sie mir helfen, alles richtig zu finden?", "نهارك سعيد! | معي هنا قائمة لوازم الصف الأول لابني. | هل يمكنك مساعدتي في إيجاد كل شيء بشكل صحيح؟"],
    ["A", "Guten Tag! | Sehr gern, zeigen Sie mal her! | Zuerst stehen hier drei Schreibhefte mit Lineatur eins und zwei Rechenhefte mit großen Kästchen.", "نهارك سعيد! | بكل سرور، أرني القائمة! | أولاً مكتوب هنا ثلاثة دفاتر كتابة بتسطير الصف الأول (Lineatur 1) ودفترا حساب بمربعات كبيرة."],
    ["B", "Gut, dass Sie das erklären — ich wusste gar nicht, was „Lineatur eins“ bedeutet! | Brauchen wir auch Umschläge dazu?", "جيد أنك تشرح ذلك — لم أكن أعرف أصلاً ماذا يعني «Lineatur 1»! | وهل نحتاج أيضاً إلى أغلفة لها؟"],
    ["A", "Ja, hier steht: rote, blaue und grüne Heftumschläge in DIN A4 sowie drei Schnellhefter.", "نعم، مكتوب هنا: أغلفة دفاتر حمراء وزرقاء وخضراء بمقاس DIN A4 وكذلك ثلاثة ملفات سريعة (Schnellhefter)."],
    ["B", "Und was gehört alles ins Federmäppchen?", "وما الذي يُوضع كله داخل المقلمة (Federmäppchen)؟"],
    ["A", "Zwei dicke dreieckige Bleistifte, ein weicher Radiergummi, ein Anspitzer mit Dose, ein kurzes Lineal und zwölf gute Buntstifte. | Außerdem eine Bastelschere und ein Klebestift.", "قلما رصاص سميكان مثلثا الشكل، وممحاة طرية، ومبراة مع علبة، ومسطرة قصيرة، واثنا عشر قلم تلوين جيداً. | وإضافةً إلى ذلك مقص أشغال يدوية وقلم صمغ لاصق."],
    ["B", "Und für den Kunstunterricht steht hier noch ein Wasserfarbkasten mit zwölf Farben und verschiedene Pinsel.", "ومن أجل حصة الرسم مكتوب هنا أيضاً علبة ألوان مائية باثني عشر لوناً وفراشي مختلفة."],
    ["A", "Genau, und vergessen Sie nicht den Wasserbecher und ein altes Hemd als Malkittel! | Für den Sportunterricht brauchen Sie noch einen Turnbeutel und Hallenschuhe mit heller Sohle.", "بالضبط، ولا تنسَ كوب الماء وقميصاً قديماً كمريول للرسم! | ومن أجل حصة الرياضة تحتاج أيضاً إلى حقيبة رياضة وحذاء صالة بنعل فاتح اللون."],
    ["B", "Warum muss die Sohle hell sein?", "لماذا يجب أن يكون النعل فاتح اللون؟"],
    ["A", "Weil dunkle Sohlen schwarze Streifen auf dem Hallenboden hinterlassen. | Möchten Sie eine Quittung für das Jobcenter oder Bildung und Teilhabe?", "لأن النعال الداكنة تترك خطوطاً سوداء على أرضية الصالة الرياضية. | هل تريد إيصالاً للجوب سنتر أو لدعم التعليم والمشاركة؟"],
    ["B", "Ja, bitte, das ist sehr praktisch! | Vielen Dank für die tolle Beratung!", "نعم من فضلك، هذا عملي جداً! | شكراً جزيلاً على المساعدة الرائعة!"]
  ],
  phrases: [
    ["zeigen Sie mal her", "أرني من فضلك"],
    ["Schreibheft mit Lineatur 1", "دفتر كتابة بتسطير الصف الأول"],
    ["ein Anspitzer mit Dose", "مبراة مع علبة (لجمع النشارة)"],
    ["Hallenschuhe mit heller Sohle", "حذاء صالة رياضية بنعل فاتح لا يترك أثراً"],
    ["eine Quittung brauchen", "يحتاج إلى إيصال"],
    ["für den Kunst- und Sportunterricht", "لحصتي الرسم والرياضة"]
  ],
  vocab: [
    ["das Federmäppchen, -", "المقلمة (حقيبة الأقلام)"],
    ["der Radiergummi, -s", "الممحاة"],
    ["der Anspitzer, -", "المبراة"],
    ["der Schnellhefter, -", "الملف البلاستيكي السريع (للأوراق)"],
    ["der Wasserfarbkasten, -¨", "علبة الألوان المائية"],
    ["die Hallenschuhe (Pl.)", "أحذية الصالة الرياضية"]
  ],
  tip: "في ألمانيا، لكل صف تسطير خاص للدفاتر (Lineatur 1 للصف الأول، 2 للثاني، إلخ). خذ «Materialliste» معك إلى محل القرطاسية واطلب المساعدة — ولاحظ أن «Hallenschuhe mit heller Sohle» (أو non-marking) شرط أساسي في كل صالات الرياضة المدرسية!",
  quiz: [
    { q: "Was bedeutet „Lineatur eins“?", qa: "ماذا يعني «Lineatur eins»؟", o: ["Ein roter Stift", "Das spezielle Linienformat für Schreibhefte in der ersten Klasse", "Eine Schuhgröße"], a: 1, e: "تسطير خاص لدفاتر الكتابة في الصف الأول." },
    { q: "Warum müssen Hallenschuhe eine helle Sohle haben?", qa: "لماذا يجب أن يكون لحذاء الرياضة نعل فاتح اللون؟", o: ["Weil es moderner ist", "Weil dunkle Sohlen schwarze Streifen auf dem Hallenboden hinterlassen", "Weil sie billiger sind"], a: 1, e: "حتى لا تترك خطوطاً سوداء على أرضية الصالة." },
    { q: "Was kommt in das Federmäppchen?", qa: "ماذا يُوضع داخل المقلمة؟", o: ["Gummistiefel", "Bleistifte, Radiergummi, Anspitzer, Lineal und Buntstifte", "Der Wasserbecher"], a: 1, e: "الأقلام والممحاة والمبراة والمسطرة وأقلام التلوين." },
    { q: "Ergänzen Sie: „Für den Sportunterricht braucht man Hallenschuhe mit heller … .“", qa: "أكمل", t: 1, a: ["sohle"], s: "Sohle", e: "«Sohle» = نعل الحذاء." }
  ]
},
{
  id: "req12", col: "req", level: 2, topic: "schule",
  title: "Das Zeugnis verstehen: Stärken, Schwächen und Hausaufgaben", title_ar: "فهم الشهادة المدرسية: نقاط القوة والضعف والواجبات",
  setting_ar: "السيد مازن يجلس مع معلمة ابنه في الصف الثالث لفهم الشهادة المدرسية (Zeugnis) ومعرفة كيف يدعم ابنه في البيت.",
  speakers: { A: { name: "Klassenlehrerin", role: "معلّمة الصف", g: "f" }, B: { name: "Mazen", role: "أب", g: "m" } },
  lines: [
    ["A", "Guten Tag, Herr Mazen! | Schön, dass Sie Zeit für das Zeugnisgespräch haben.", "نهارك سعيد يا سيد مازن! | جميل أن لديك وقتاً لحديث الشهادة المدرسية."],
    ["B", "Guten Tag, Frau Beck! | Ich habe das Halbjahreszeugnis gelesen, aber manche Formulierungen auf Deutsch sind für mich schwer einzuschätzen.", "نهاركِ سعيد يا سيدة بيك! | قرأتُ شهادة منتصف العام، لكن بعض الصياغات بالألمانية يصعب عليّ تقدير معناها بدقة."],
    ["A", "Das verstehe ich sehr gut! | In den ersten beiden Klassen gab es ja nur Textzeugnisse, jetzt ab der dritten Klasse gibt es erstmals Noten von eins bis sechs.", "أتفهم ذلك جيداً! | في الصفين الأول والثاني كانت هناك شهادات وصفية فقط، والآن ابتداءً من الصف الثالث توجد لأول مرة علامات من 1 إلى 6."],
    ["B", "Eins ist die beste Note und sechs die schlechteste, richtig? | Mein Sohn hat in Mathe eine Zwei und in Deutsch eine Drei.", "واحد هي أفضل علامة وستة هي الأسوأ، أليس كذلك؟ | ابني حصل في الرياضيات على 2 وفي الألمانية على 3."],
    ["A", "Genau! | In Mathe ist er wirklich stark, er rechnet sehr schnell und genau. | In Deutsch liest er schon flüssig, nur bei der Rechtschreibung und bei langen Aufsätzen braucht er noch etwas Übung.", "بالضبط! | في الرياضيات هو قوي حقاً، ويحسب بسرعة ودقّة. | وفي الألمانية يقرأ بطلاقة بالفعل، فقط في الإملاء وفي موضوعات التعبير الطويلة لا يزال يحتاج إلى بعض التدريب."],
    ["B", "Wie können wir ihn zu Hause am besten unterstützen?", "كيف نستطيع دعمه في البيت بأفضل شكل؟"],
    ["A", "Eine feste, ruhige Zeit für die Hausaufgaben hilft enorm — am besten ohne Fernseher oder Handy nebenbei. | Und jeden Tag fünfzehn Minuten laut vorlesen stärkt den Wortschatz und die Rechtschreibung.", "وجود وقت ثابت وهادئ للواجبات المنزلية يساعد بشكل هائل — ومن الأفضل دون تلفاز أو هاتف بجانبه. | والقراءة بصوت عالٍ لمدة 15 دقيقة يومياً تقوّي المفردات والإملاء."],
    ["B", "Und wie ist sein Arbeits- und Sozialverhalten im Unterricht?", "وكيف سلوكه الدراسي والاجتماعي في الصف؟"],
    ["A", "Sehr positiv! | Er ist hilfsbereit, arbeitet gut in Gruppen mit und meldet sich regelmäßig im Unterricht.", "إيجابي جداً! | هو متعاون، ويعمل جيداً في المجموعات، ويرفع يده للمشاركة بانتظام في الصف."],
    ["B", "Das macht mich wirklich stolz! | Vielen Dank für die hilfreichen Tipps, Frau Beck.", "هذا يجعلني فخوراً حقاً! | شكراً جزيلاً على النصائح المفيدة يا سيدة بيك."]
  ],
  phrases: [
    ["schwer einzuschätzen sein", "يصعب تقديره بدقة"],
    ["flüssig lesen", "يقرأ بطلاقة"],
    ["bei der Rechtschreibung Übung brauchen", "يحتاج لتدريب في الإملاء"],
    ["eine feste, ruhige Zeit", "وقت ثابت وهادئ"],
    ["sich regelmäßig im Unterricht melden", "يرفع يده للمشاركة بانتظام في الصف"],
    ["das Arbeits- und Sozialverhalten", "السلوك الدراسي والاجتماعي"]
  ],
  vocab: [
    ["das Halbjahreszeugnis, -se", "شهادة منتصف العام الدراسي"],
    ["die Note, -n", "العلامة / الدرجة المدرسية (1 ممتاز – 6 راسب)"],
    ["die Rechtschreibung", "الإملاء"],
    ["der Aufsatz, -¨e", "موضوع التعبير (الإنشاء)"],
    ["der Wortschatz", "الحصيلة اللغوية / المفردات"],
    ["sich melden", "يرفع يده للمشاركة في الصف"]
  ],
  tip: "نظام العلامات المدرسي في ألمانيا: 1 = ممتاز (sehr gut)، 2 = جيد (gut)، 3 = مرضٍ (befriedigend)، 4 = كافٍ/ناجح (ausreichend)، 5 = ضعيف (mangelhaft)، 6 = غير كافٍ/راسب (ungenügend). وفي الشهادات الوصفية الأولى، لا تتردد في سؤال المعلمة عن معنى أي عبارة غير واضحة.",
  quiz: [
    { q: "Welche Noten hat der Sohn im Halbjahreszeugnis?", qa: "ما العلامات التي حصل عليها الابن؟", o: ["In Mathe 5, in Deutsch 6", "In Mathe eine Zwei und in Deutsch eine Drei", "Nur Text ohne Noten"], a: 1, e: "في الرياضيات 2 وفي الألمانية 3." },
    { q: "Wo braucht er in Deutsch noch etwas Übung?", qa: "في أي جانب يحتاج لتدريب إضافي في الألمانية؟", o: ["Beim Zählen", "Bei der Rechtschreibung und bei langen Aufsätzen", "Beim Sport"], a: 1, e: "في الإملاء وموضوعات التعبير الطويلة." },
    { q: "Was empfiehlt die Lehrerin für zu Hause?", qa: "بماذا تنصح المعلمة في البيت؟", o: ["Drei Stunden Fernsehen", "Feste ruhige Hausaufgabenzeit ohne Handy und täglich 15 Minuten laut lesen", "Gar keine Hausaufgaben"], a: 1, e: "وقت ثابت للواجبات وقراءة يومية 15 دقيقة." },
    { q: "Ergänzen Sie: „Er … sich regelmäßig im Unterricht.“", qa: "أكمل", t: 1, a: ["meldet"], s: "meldet", e: "«sich melden» = يرفع يده للمشاركة." }
  ]
},
{
  id: "req13", col: "req", level: 2, topic: "schule",
  title: "Bildung und Teilhabe (BuT): Schulbedarf, Nachhilfe und Sportverein", title_ar: "دعم التعليم والمشاركة (BuT): لوازم المدرسة والتقوية والنادي الرياضي",
  setting_ar: "السيدة سمر تسأل موظفة مكتب التعليم والمشاركة (Bildung und Teilhabe) عن كل المساعدات التي يحق لأطفالها الاستفادة منها في المدرسة ووقت الفراغ.",
  speakers: { A: { name: "Sachbearbeiterin", role: "موظفة دعم التعليم والمشاركة", g: "f" }, B: { name: "Samar", role: "أم", g: "f" } },
  lines: [
    ["B", "Guten Tag! | Wir bekommen Wohngeld und Kinderzuschlag. | Eine Freundin hat mir gesagt, dass wir damit auch Leistungen aus Bildung und Teilhabe beantragen können.", "نهاركِ سعيد! | نحن نحصل على دعم الإيجار (Wohngeld) وعلاوة الأطفال (Kinderzuschlag). | أخبرتني صديقة أننا بذلك نستطيع أيضاً طلب خدمات «التعليم والمشاركة» (BuT)."],
    ["A", "Guten Tag, Frau Samar! | Ja, das stimmt genau! | Wer Wohngeld, Kinderzuschlag, Leistungen vom Jobcenter oder Sozialamt bekommt, hat Anspruch auf das Bildungspaket.", "نهاركِ سعيد يا سيدة سمر! | نعم، هذا صحيح تماماً! | من يحصل على Wohngeld أو Kinderzuschlag أو مساعدات الجوب سنتر أو الشؤون الاجتماعية، له حق في حزمة التعليم والمشاركة."],
    ["B", "Was genau gehört alles dazu?", "ما الذي يشمله ذلك كله بالتحديد؟"],
    ["A", "Zum Beispiel ein Zuschuss für den persönlichen Schulbedarf — jeweils zu Beginn des neuen Schuljahres und im zweiten Halbjahr — sowie die Kosten für Klassenfahrten und Ausflüge.", "مثلاً دعم للوازم المدرسة الشخصية — في بداية العام الدراسي الجديد وفي الفصل الثاني — وكذلك تكاليف الرحلات المدرسية والنزهات."],
    ["B", "Übernimmt BuT auch das Mittagessen in der Kita und in der Schule?", "وهل يغطّي BuT أيضاً وجبة الغداء في الروضة والمدرسة؟"],
    ["A", "Ja, das gemeinschaftliche Mittagessen in Kita, Schule oder OGS wird komplett übernommen.", "نعم، وجبة الغداء المشتركة في الروضة أو المدرسة أو الـOGS تُغطّى بالكامل."],
    ["B", "Mein großer Sohn hat gerade Schwierigkeiten in Mathe — gibt es über BuT auch kostenlose Nachhilfe?", "ابني الكبير يواجه حالياً صعوبات في الرياضيات — هل يوجد عبر BuT أيضاً دروس تقوية مجانية؟"],
    ["A", "Ja, die sogenannte Lernförderung! | Dafür füllt die Klassenlehrerin oder der Fachlehrer kurz eine Bestätigung aus, dass Ihr Sohn Unterstützung braucht, um das Lernziel zu erreichen.", "نعم، ما يُسمّى «دعم التعلّم» (Lernförderung)! | من أجل ذلك تملأ معلمة الصف أو معلم المادة باختصار تأكيداً بأن ابنكِ يحتاج إلى دعم لتحقيق الهدف الدراسي."],
    ["B", "Und darf meine Tochter auch in einen Sportverein oder zur Musikschule gehen?", "وهل تستطيع ابنتي أيضاً الذهاب إلى نادٍ رياضي أو مدرسة موسيقى؟"],
    ["A", "Auf jeden Fall! | Dafür gibt es einen monatlichen Beitrag für Sport, Kultur und Freizeit. | Bringen Sie einfach Ihren aktuellen Wohngeld- oder Kinderzuschlagbescheid mit.", "بكل تأكيد! | من أجل ذلك يوجد مساهمة شهرية للرياضة والثقافة ووقت الفراغ. | أحضري فقط قرار الـWohngeld أو الـKinderzuschlag الحالي معكِ."],
    ["B", "Das ist eine riesige Entlastung für unsere Familie! | Vielen Dank!", "هذا تخفيف هائل عن كاهل عائلتنا! | شكراً جزيلاً!"]
  ],
  phrases: [
    ["Anspruch auf das Bildungspaket haben", "له حق في حزمة التعليم والمشاركة"],
    ["der persönliche Schulbedarf", "اللوازم المدرسية الشخصية"],
    ["das gemeinschaftliche Mittagessen", "وجبة الغداء المشتركة"],
    ["das Lernziel erreichen", "يحقّق الهدف الدراسي (ينجح في المادة)"],
    ["eine riesige Entlastung", "تخفيف هائل للعبء المالي"],
    ["den aktuellen Bescheid mitbringen", "يُحضر القرار الرسمي الحالي"]
  ],
  vocab: [
    ["das Bildungspaket", "حزمة التعليم والمشاركة (BuT)"],
    ["der Schulbedarf", "اللوازم المدرسية"],
    ["die Lernförderung", "دروس التقوية / دعم التعلّم"],
    ["das Lernziel, -e", "الهدف الدراسي"],
    ["der Sportverein, -e", "النادي الرياضي"],
    ["die Entlastung", "التخفيف / تخفيف العبء"]
  ],
  tip: "دعم «Bildung und Teilhabe (BuT)» لا يقتصر على مستفيدي الجوب سنتر فقط، بل يشمل أيضاً العائلات العاملة التي تحصل على «Wohngeld» أو «Kinderzuschlag»! استفد منه في الغداء، واللوازم المدرسية، والرحلات، ودروس التقوية، واشتراك النادي الرياضي لأطفالك.",
  quiz: [
    { q: "Wer hat Anspruch auf Bildung und Teilhabe (BuT)?", qa: "من له حق في دعم التعليم والمشاركة؟", o: ["Nur Millionäre", "Familien mit Wohngeld, Kinderzuschlag, Jobcenter- oder Sozialamt-Leistungen", "Nur Studenten"], a: 1, e: "العائلات التي تتلقى هذه المساعدات أو الإعانات." },
    { q: "Was braucht man für kostenlose Nachhilfe (Lernförderung) über BuT?", qa: "ماذا يلزم للحصول على دروس تقوية مجانية عبر BuT؟", o: ["Ein neues Fahrrad", "Eine kurze Bestätigung der Lehrerin oder des Fachlehrers", "Einen Pass"], a: 1, e: "تأكيد قصير من المعلمة أو معلم المادة." },
    { q: "Was wird neben Schulbedarf und Ausflügen noch unterstützt?", qa: "ما الذي يُدعم أيضاً إلى جانب لوازم المدرسة والرحلات؟", o: ["Nur Urlaubsflüge", "Mittagessen in Kita/Schule und Beiträge für Sportverein oder Freizeit", "Ein Auto"], a: 1, e: "الغداء المشترك واشتراك النادي الرياضي والأنشطة." },
    { q: "Ergänzen Sie: „Für Nachhilfe gibt es die sogenannte … .“", qa: "أكمل", t: 1, a: ["lernförderung"], s: "Lernförderung", e: "«Lernförderung» = دعم التعلّم / دروس التقوية." }
  ]
},
{
  id: "req14", col: "req", level: 3, topic: "schule",
  title: "Mobbing in der Schule: Offizielles Gespräch und Schutzplan", title_ar: "التنمّر في المدرسة: بلاغ منظّم وخطة حماية",
  setting_ar: "السيد خالد يتحدث مع مدير المدرسة والأخصائية الاجتماعية بعد تعرّض ابنه لتنمّر متكرر، ليطلب توثيق الأمر ووضع خطة حماية واضحة.",
  speakers: { A: { name: "Schulleiter", role: "مدير المدرسة", g: "m" }, B: { name: "Khalid", role: "أب", g: "m" } },
  lines: [
    ["A", "Guten Tag, Herr Khalid! | Danke, dass Sie direkt einen Termin vereinbart haben. | Sie schrieben, Ihr Sohn fühle sich in der Pause nicht mehr sicher?", "نهارك سعيد يا سيد خالد! | شكراً لأنك حجزتَ موعداً مباشرة. | كتبتَ أن ابنك لم يعد يشعر بالأمان في الاستراحة؟"],
    ["B", "Guten Tag! | Ja, seit drei Wochen wird mein Sohn fast jeden Tag von derselben Gruppe ausgelacht, geschubst und ihm wird das Pausenbrot weggenommen.", "نهارك سعيد! | نعم، منذ ثلاثة أسابيع يسخر منه تقريباً كل يوم نفس المجموعة ويدفعونه ويأخذون منه طعام استراحته."],
    ["A", "Das nehmen wir sehr ernst — Mobbing tolerieren wir an unserer Schule überhaupt nicht! | Haben Sie die Vorfälle vielleicht schon kurz aufgeschrieben?", "نحن نأخذ هذا الأمر بجدّية بالغة — لا نتسامح مع التنمّر في مدرستنا أبداً! | هل دوّنتَ الوقائع باختصار ربما؟"],
    ["B", "Ja, ich habe ein kleines Protokoll mit Datum, Uhrzeit und was passiert ist mitgebracht. | Mein Sohn wollte gestern Morgen schon Bauchschmerzen vortäuschen, um nicht in die Schule zu gehen.", "نعم، أحضرتُ محضراً صغيراً بالتاريخ والوقت وما حدث. | ابني حاول صباح أمس التظاهر بآلام في البطن كي لا يذهب إلى المدرسة."],
    ["A", "Dieses Protokoll ist extrem hilfreich. | Wir schalten sofort unsere Schulsozialarbeiterin ein und führen getrennte Gespräche mit den beteiligten Schülern und ihren Eltern.", "هذا المحضر مفيد للغاية. | سنُشرك فوراً الأخصائية الاجتماعية المدرسية وسنجري محادثات منفصلة مع الطلاب المعنيين وأهلهم."],
    ["B", "Was wird konkret getan, damit mein Sohn ab morgen in der Pause geschützt ist?", "ماذا سيُفعل بشكل ملموس حتى يكون ابني محمياً في الاستراحة ابتداءً من الغد؟"],
    ["A", "Die Pausenaufsicht achtet ab morgen gezielt auf die Situation, und Ihr Sohn bekommt eine feste Vertrauensperson, an die er sich jederzeit wenden kann.", "مراقبة الاستراحة ستنتبه ابتداءً من الغد بشكل موجّه للوضع، وسيكون لابنك شخص ثقة محدد يمكنه اللجوء إليه في أي وقت."],
    ["B", "Können wir in zwei Wochen einen Folgetermin vereinbaren, um zu prüfen, ob es wirklich aufgehört hat?", "هل يمكننا تحديد موعد متابعة بعد أسبوعين للتأكد مما إذا كان الأمر قد توقّف فعلاً؟"],
    ["A", "Sehr gern! | Wir halten alles schriftlich fest und bleiben bis dahin in engem Kontakt.", "بكل سرور! | سنوثّق كل شيء خطياً وسنبقى حتى ذلك الحين على تواصل وثيق."],
    ["B", "Vielen Dank für Ihre schnelle und konsequente Reaktion!", "شكراً جزيلاً على استجابتك السريعة والحازمة!"]
  ],
  phrases: [
    ["etwas sehr ernst nehmen", "يأخذ الأمر بجدّية بالغة"],
    ["ein kurzes Protokoll führen", "يكتب محضراً قصيراً بالتاريخ والوقائع"],
    ["die Schulsozialarbeiterin einschalten", "يُشرك الأخصائية الاجتماعية المدرسية"],
    ["eine feste Vertrauensperson", "شخص ثقة محدد (يلجأ إليه الطفل)"],
    ["einen Folgetermin vereinbaren", "يحدّد موعد متابعة"],
    ["alles schriftlich festhalten", "يوثّق كل شيء خطياً"]
  ],
  vocab: [
    ["das Mobbing", "التنمّر"],
    ["auslachen", "يسخر من / يضحك على"],
    ["der Vorfall, -¨e", "الواقعة / الحادثة"],
    ["das Protokoll, -e", "المحضر / التوثيق المكتوب"],
    ["die Pausenaufsicht", "الإشراف والمراقبة في الاستراحة"],
    ["die Vertrauensperson, -en", "شخص الثقة"]
  ],
  tip: "عند تعرّض طفلك للتنمّر في المدرسة: 1) استمع له وطمئنه أنه ليس المذنب، 2) دوّن الوقائع بالتاريخ والوقت (Mobbing-Tagebuch)، 3) اطلب موعداً رسمياً مع معلمة الصف أو المدير والأخصائية الاجتماعية، ولا تواجه الطلاب الآخرين بنفسك في ساحة المدرسة.",
  quiz: [
    { q: "Was hat Herr Khalid zum Gespräch mitgebracht?", qa: "ماذا أحضر السيد خالد معه إلى المقابلة؟", o: ["Nichts", "Ein kurzes Protokoll mit Datum, Uhrzeit und Vorfällen", "Ein Buch"], a: 1, e: "محضراً موثقاً بالتواريخ والوقائع." },
    { q: "Wie merkte Herr Khalid, wie stark sein Sohn leidet?", qa: "كيف لاحظ السيد خالد مدى معاناة ابنه؟", o: ["Der Sohn hat viel gelacht", "Der Sohn wollte Bauchschmerzen vortäuschen, um nicht in die Schule zu gehen", "Der Sohn bekam bessere Noten"], a: 1, e: "تظاهر بألم البطن لتجنب الذهاب للمدرسة." },
    { q: "Was vereinbaren beide für die Überprüfung?", qa: "على ماذا يتفق الطرفان للمتابعة؟", o: ["Nichts mehr zu besprechen", "Einen Folgetermin in zwei Wochen und schriftliche Dokumentation", "Die Schule sofort zu wechseln"], a: 1, e: "موعد متابعة بعد أسبوعين مع توثيق خطي." },
    { q: "Ergänzen Sie: „Ihr Sohn bekommt eine feste … , an die er sich wenden kann.“", qa: "أكمل", t: 1, a: ["vertrauensperson"], s: "Vertrauensperson", e: "«Vertrauensperson» = شخص الثقة." }
  ]
},
{
  id: "req15", col: "req", level: 3, topic: "schule",
  title: "Übergang nach Klasse 4: Welche weiterführende Schule passt?", title_ar: "الانتقال بعد الصف الرابع: أيّ مدرسة ثانوية تناسب طفلي؟",
  setting_ar: "السيدة نوال تتحدث مع معلمة الصف الرابع حول التوصية المدرسية (Schulformempfehlung) للانتقال بعد المدرسة الابتدائية، والخيارات المختلفة بين المدارس الثانوية.",
  speakers: { A: { name: "Klassenlehrerin", role: "معلّمة الصف الرابع", g: "f" }, B: { name: "Nawal", role: "أم", g: "f" } },
  lines: [
    ["A", "Guten Tag, Frau Nawal! | Heute sprechen wir über den Übergang Ihrer Tochter nach der vierten Klasse.", "نهاركِ سعيد يا سيدة نوال! | اليوم نتحدّث عن انتقال ابنتكِ بعد الصف الرابع."],
    ["B", "Guten Tag, Frau Weber! | Das deutsche Schulsystem nach der Grundschule ist für uns neu. | Welche Schulformen gibt es hier überhaupt?", "نهاركِ سعيد يا سيدة فيبر! | النظام المدرسي الألماني بعد الابتدائية جديد علينا. | ما أنواع المدارس الموجودة هنا أصلاً؟"],
    ["A", "In Nordrhein-Westfalen gibt es vor allem das Gymnasium, die Realschule, die Gesamtschule und die Hauptschule — manche Städte haben auch Sekundarschulen.", "في شمال الراين-وستفاليا توجد أساساً الـGymnasium، والـRealschule، والـGesamtschule، والـHauptschule — وبعض المدن فيها أيضاً مدارس Sekundarschule."],
    ["B", "Welche Empfehlung bekommt meine Tochter auf dem Halbjahreszeugnis?", "ما التوصية التي ستحصل عليها ابنتي في شهادة منتصف العام؟"],
    ["A", "Wir empfehlen für sie die Realschule oder die Gesamtschule. | Sie ist fleißig und ordentlich, braucht bei neuen Aufgaben aber manchmal etwas mehr Zeit und Erklärung.", "نحن نوصي لها بالـRealschule أو الـGesamtschule. | هي مجتهدة ومنظّمة، لكنها تحتاج أحياناً عند المهام الجديدة إلى وقت وشرح إضافيين."],
    ["B", "Kann man an einer Gesamtschule oder nach der Realschule später trotzdem das Abitur machen und studieren?", "وهل يمكن في الـGesamtschule أو بعد الـRealschule الحصول لاحقاً رغم ذلك على الثانوية (Abitur) والدراسة في الجامعة؟"],
    ["A", "Ja, absolut! | In Deutschland gibt es viele Wege zum Abitur — eine Gesamtschule bietet alle Abschlüsse unter einem Dach, und auch nach der Realschule kann man noch in die Oberstufe wechseln.", "نعم، بالتأكيد! | في ألمانيا توجد طرق كثيرة للوصول إلى الـAbitur — فالـGesamtschule تقدّم كل الشهادات تحت سقف واحد، وحتى بعد الـRealschule يمكن الانتقال إلى المرحلة الثانوية العليا (Oberstufe)."],
    ["B", "Wer entscheidet am Ende — die Grundschule oder wir Eltern?", "من يقرّر في النهاية — المدرسة الابتدائية أم نحن الأهل؟"],
    ["A", "In NRW ist unsere Empfehlung eine Beratung, und die letzte Entscheidung liegt bei den Eltern. | Schauen Sie sich am besten gemeinsam mit Ihrer Tochter die Tage der offenen Tür an!", "في ولاية NRW توصيتنا استشارية، والقرار النهائي بيد الأهل. | ومن الأفضل أن تزوروا مع ابنتكم «أيام الأبواب المفتوحة» (Tag der offenen Tür) للمدارس!"],
    ["B", "Das machen wir auf jeden Fall! | Vielen Dank für die klare und ehrliche Beratung.", "سنفعل ذلك بكل تأكيد! | شكراً جزيلاً على الاستشارة الواضحة والصريحة."]
  ],
  phrases: [
    ["der Übergang nach Klasse 4", "الانتقال بعد الصف الرابع"],
    ["alle Abschlüsse unter einem Dach", "كل الشهادات المدرسية تحت سقف واحد"],
    ["viele Wege zum Abitur", "طرق كثيرة للوصول إلى الثانوية العامة"],
    ["die letzte Entscheidung liegt bei den Eltern", "القرار النهائي بيد الأهل"],
    ["den Tag der offenen Tür besuchen", "يزور يوم الباب المفتوح للمدرسة"],
    ["in die Oberstufe wechseln", "ينتقل إلى المرحلة الثانوية العليا"]
  ],
  vocab: [
    ["die weiterführende Schule, -n", "المدرسة الثانوية (بعد الابتدائية)"],
    ["die Empfehlung, -en", "التوصية المدرسية"],
    ["die Gesamtschule, -n", "المدرسة الشاملة (تجمع كل المسارات)"],
    ["das Gymnasium, Gymnasien", "المدرسة الثانوية الأكاديمية (المؤهّلة مباشرة للجامعة)"],
    ["die Realschule, -n", "المدرسة المتوسطة (يمكن بعدها إكمال Abitur أو Ausbildung)"],
    ["die Oberstufe", "المرحلة الثانوية العليا (المؤهّلة للـAbitur)"]
  ],
  tip: "في ألمانيا يختلف نظام التوصية المدرسية من ولاية لأخرى (في بعض الولايات استشارية كـNRW، وفي ولايات أخرى مرتبطة بالمعدل). المهم أن تعرف: مسار طفلك التعليمي في ألمانيا مرن، ويمكن الوصول إلى الـAbitur والجامعة عبر Gesamtschule أو Realschule أو Berufskolleg أيضاً!",
  quiz: [
    { q: "Welche Schulformen empfiehlt die Lehrerin für Nawals Tochter?", qa: "بأيّ مدارس توصي المعلمة لابنة نوال؟", o: ["Keine Schule", "Realschule oder Gesamtschule", "Universität direkt"], a: 1, e: "الـRealschule أو الـGesamtschule." },
    { q: "Kann man auch nach der Realschule oder an einer Gesamtschule das Abitur machen?", qa: "هل يمكن الحصول على Abitur عبر Gesamtschule أو بعد Realschule؟", o: ["Nein, niemals", "Ja, es gibt in Deutschland viele Wege zum Abitur", "Nur im Ausland"], a: 1, e: "نعم، توجد عدة مسارات مرنة للوصول إلى الـAbitur." },
    { q: "Was sollen Mutter und Tochter vor der Anmeldung besuchen?", qa: "ماذا ينبغي للأم والابنة زيارته قبل التسجيل؟", o: ["Das Rathaus", "Die Tage der offenen Tür der Schulen", "Das Krankenhaus"], a: 1, e: "أيام الأبواب المفتوحة للتعرف على المدارس." },
    { q: "Ergänzen Sie: „Eine … bietet alle Abschlüsse unter einem Dach.“", qa: "أكمل", t: 1, a: ["gesamtschule"], s: "Gesamtschule", e: "«Gesamtschule» = المدرسة الشاملة." }
  ]
},
{
  id: "req16", col: "req", level: 2, topic: "schule",
  title: "Beurlaubung zum Eid, Religions- und Schwimmunterricht", title_ar: "طلب إذن غياب للعيد وحصص الدين والأخلاق والسباحة",
  setting_ar: "السيد عمر يزور إدارة المدرسة الابتدائية ليقدّم طلباً خطياً لإذن غياب ليوم العيد، ويستفسر بلباقة عن حصة الدين/الأخلاق وحصة السباحة (Seepferdchen).",
  speakers: { A: { name: "Schulleiterin", role: "مديرة المدرسة", g: "f" }, B: { name: "Omar", role: "أب", g: "m" } },
  lines: [
    ["B", "Guten Tag, Frau Keller! | Nächsten Monat ist unser islamisches Fest — Eid al-Fitr. | Ich möchte für meine Kinder rechtzeitig eine eintägige Beurlaubung beantragen.", "نهاركِ سعيد يا سيدة كيلر! | الشهر القادم هو عيدنا الإسلامي — عيد الفطر. | أريد أن أقدّم مبكراً طلب إذن غياب ليوم واحد لأطفالي."],
    ["A", "Guten Tag, Herr Omar! | Ja, für hohe religiöse Feiertage wie das Zuckerfest oder das Opferfest gewähren wir auf schriftlichen Antrag gern einen Tag Befreiung vom Unterricht.", "نهارك سعيد يا سيد عمر! | نعم، للأعياد الدينية الكبرى مثل عيد الفطر أو عيد الأضحى نمنح بكل سرور يوم إعفاء من الدوام بناءً على طلب خطي."],
    ["B", "Vielen Dank! | Ich habe den kurzen schriftlichen Antrag schon vorbereitet. | Und ich weiß natürlich, dass wir nicht einfach vor den Ferien ohne Genehmigung verreisen dürfen.", "شكراً جزيلاً! | لقد أعددتُ الطلب الخطي القصير بالفعل. | وأعلم بالطبع أنه لا يُسمح لنا بالسفر قبل العطلة دون موافقة رسمية."],
    ["A", "Genau, in Deutschland gilt die gesetzliche Schulpflicht — deshalb ist eine rechtzeitige schriftliche Beurlaubung so wichtig. | Haben Sie noch eine weitere Frage?", "بالضبط، في ألمانيا ينطبق إلزام التعليم القانوني (Schulpflicht) — ولذلك فإن طلب الإذن الخطي مبكراً مهم جداً. | هل لديك سؤال آخر؟"],
    ["B", "Ja, zwei kurze Fragen: Erstens, unsere Kinder nehmen nicht am christlichen Religionsunterricht teil. | Was besuchen sie stattdessen?", "نعم، سؤالان قصيران: أولاً، أطفالنا لا يشاركون في حصة الدين المسيحي. | ماذا يحضرون بدلاً منها؟"],
    ["A", "An unserer Schule bieten wir islamischen Religionsunterricht an — und alternativ gibt es das Fach Praktische Philosophie beziehungsweise Ethik. | Sie können sich einfach schriftlich anmelden.", "في مدرستنا نقدّم حصة التربية الإسلامية — وكبديل توجد مادة الفلسفة العملية أو الأخلاق (Ethik). | يمكنك التسجيل خطياً ببساطة."],
    ["B", "Und zweitens: Im dritten Schuljahr beginnt der Schwimmunterricht. | Ist Schwimmen Pflicht, und darf meine Tochter Badekleidung tragen, die mehr bedeckt?", "وثانياً: في الصف الثالث تبدأ حصة السباحة. | هل السباحة إلزامية، وهل يُسمح لابنتي بارتداء لباس سباحة يغطّي أكثر؟"],
    ["A", "Ja, Schwimmen gehört zum regulären Sportunterricht, damit alle Kinder sicher schwimmen lernen und idealerweise das Seepferdchen schaffen. | Und selbstverständlich darf Ihre Tochter einen passenden Sport-Burkini tragen!", "نعم، السباحة جزء من حصة الرياضة الرسمية، حتى يتعلّم كل الأطفال السباحة بأمان ويحصلوا بشكل مثالي على شهادة السباحة الأولى (Seepferdchen). | وبالطبع يُسمح لابنتكِ بارتداء بوركيني رياضي مناسب!"],
    ["B", "Das ist eine sehr gute Lösung! | Vielen Dank für das offene Gespräch.", "هذا حلّ ممتاز جداً! | شكراً جزيلاً على الحديث الصريح."]
  ],
  phrases: [
    ["eine Beurlaubung beantragen", "يقدّم طلب إذن غياب رسمي"],
    ["auf schriftlichen Antrag", "بناءً على طلب خطي"],
    ["es gilt die gesetzliche Schulpflicht", "ينطبق إلزام التعليم القانوني"],
    ["das Fach Ethik / Praktische Philosophie", "مادة الأخلاق / الفلسفة العملية"],
    ["das Seepferdchen schaffen", "ينجح في شهادة السباحة الأولى للأطفال"],
    ["eine sehr gute Lösung", "حلّ ممتاز جداً"]
  ],
  vocab: [
    ["die Beurlaubung, -en", "إذن الغياب الرسمي من المدرسة"],
    ["die Schulpflicht", "إلزامية التعليم (إلزام حضور المدرسة قانونياً)"],
    ["die Genehmigung, -en", "الموافقة الرسمية"],
    ["der Religionsunterricht", "حصة التربية الدينية"],
    ["der Schwimmunterricht", "حصة السباحة المدرسية"],
    ["das Seepferdchen", "شهادة السباحة الأولى للأطفال في ألمانيا"]
  ],
  tip: "في ألمانيا «Schulpflicht» إلزامي — لا تغيّب طفلك قبل أو بعد العطل المدرسية للسفر، وقدّم دائماً طلباً خطياً مسبقاً لإذن يوم العيد (عيد الفطر / عيد الأضحى). وتعلّم السباحة في المدرسة مهم جداً لسلامة الطفل، والبوركيني الرياضي مسموح به كحلّ عملي.",
  quiz: [
    { q: "Was braucht Herr Omar für die Befreiung am Eid-Tag?", qa: "ماذا يحتاج السيد عمر من أجل إذن الغياب يوم العيد؟", o: ["Nichts", "Einen rechtzeitigen schriftlichen Antrag an die Schule", "Ein ärztliches Attest"], a: 1, e: "طلباً خطياً مقدّماً مسبقاً للمدرسة." },
    { q: "Welche Alternative gibt es, wenn Kinder keinen christlichen Religionsunterricht besuchen?", qa: "ما البديل عندما لا يحضر الأطفال حصة الدين المسيحي؟", o: ["Nach Hause gehen", "Islamischer Religionsunterricht oder Ethik / Praktische Philosophie", "Zusätzliche Mathe-Stunden"], a: 1, e: "التربية الإسلامية أو مادة الأخلاق/الفلسفة العملية." },
    { q: "Welches erste Schwimmabzeichen lernen viele Grundschulkinder?", qa: "ما أول شهادة سباحة يحصل عليها كثير من أطفال الابتدائية؟", o: ["Den Führerschein", "Das Seepferdchen", "Das Abitur"], a: 1, e: "شهادة السباحة الأولى للأطفال (Seepferdchen)." },
    { q: "Ergänzen Sie: „In Deutschland gilt die gesetzliche … .“", qa: "أكمل", t: 1, a: ["schulpflicht"], s: "Schulpflicht", e: "«Schulpflicht» = إلزامية المدرسة." }
  ]
},
{
  id: "req17", col: "req", level: 2, topic: "schule",
  title: "Schulweg, Schülerfahrkarte, Fahrradprüfung und Eltern-App", title_ar: "طريق المدرسة وتذكرة الطالب واختبار الدراجة وتطبيق الأهل",
  setting_ar: "السيد حسام يتحدث مع معلّمة الصف الرابع حول أمان طريق المدرسة وتذكرة الباص المدرسي واختبار الدراجة الهوائية (Fahrradprüfung) والتواصل عبر تطبيق المدرسة.",
  speakers: { A: { name: "Lehrerin", role: "معلّمة الصف الرابع", g: "f" }, B: { name: "Hussam", role: "أب", g: "m" } },
  lines: [
    ["B", "Guten Tag, Frau Neumann! | Wir sind umgezogen, und unser neuer Schulweg ist jetzt etwas länger. | Wie funktioniert das mit der Schülerfahrkarte?", "نهاركِ سعيد يا سيدة نويمان! | لقد انتقلنا، وطريق المدرسة الجديد أصبح الآن أطول قليلاً. | كيف يعمل موضوع تذكرة الطالب للمواصلات (Schülerfahrkarte)؟"],
    ["A", "Guten Tag, Herr Hussam! | Wenn der kürzeste sichere Fußweg zur Schule eine bestimmte Entfernung überschreitet, übernimmt die Stadt die Kosten für die Schülerfahrkarte. | Das Antragsformular bekommen Sie im Sekretariat.", "نهارك سعيد يا سيد حسام! | إذا تجاوز أقصر طريق مشي آمن إلى المدرسة مسافةً معيّنة، تتحمّل المدينة تكاليف تذكرة الطالب. | استمارة الطلب تحصل عليها من سكرتارية المدرسة."],
    ["B", "Super, ich frage gleich im Sekretariat nach! | Bis dahin übe ich den neuen Schulweg mit meinem Sohn ein paar Mal gemeinsam.", "رائع، سأسأل فوراً في السكرتارية! | وحتى ذلك الحين سأتدرّب مع ابني على طريق المدرسة الجديد عدة مرات معاً."],
    ["A", "Das ist vorbildlich! | Bitte achten Sie darauf, dass er an der Ampel wartet und im Dunkeln eine reflektierende Jacke oder einen Schulranzen mit Reflektoren trägt.", "هذا تصرّف مثالي! | انتبه من فضلك إلى أن ينتظر عند إشارة المرور وأن يرتدي في الظلام سترة عاكسة للضوء أو حقيبة مدرسة بعاكسات."],
    ["B", "Stimmt es, dass in der vierten Klasse bald die Fahrradprüfung mit der Polizei stattfindet?", "هل صحيح أنه في الصف الرابع سيُجرى قريباً اختبار الدراجة الهوائية (Fahrradprüfung) مع الشرطة؟"],
    ["A", "Ja, genau! | Die Kinder lernen die wichtigsten Verkehrsregeln, das Handzeichen beim Abbiegen und fahren eine kleine Strecke im echten Verkehr. | Bitte prüfen Sie vorher, ob sein Fahrrad verkehrssicher ist — also Licht, Klingel und Bremsen — und dass er einen passenden Fahrradhelm hat.", "نعم، بالضبط! | يتعلّم الأطفال أهم قواعد المرور، وإشارة اليد عند الانعطاف، ويقودون مسافة قصيرة في حركة المرور الحقيقية. | من فضلك افحص مسبقاً ما إذا كانت دراجته آمنة مرورياً — أي الأضواء والجرس والفرامل — وأن لديه خوذة دراجة مناسبة."],
    ["B", "Alles klar, das kontrolliere ich am Wochenende! | Und noch eine Frage: Bekommen wir den Termin über die Eltern-App?", "مفهوم، سأتفقّد ذلك في عطلة نهاية الأسبوع! | وسؤال آخر: هل سيصلنا الموعد عبر تطبيق الأهل؟"],
    ["A", "Ja, über unsere Schul-App schicken wir alle Termine, Elternbriefe und auch die digitale Krankmeldung. | Bitte schauen Sie jeden Abend kurz hinein, damit keine Frist verloren geht.", "نعم، عبر تطبيق المدرسة نرسل كل المواعيد ورسائل الأهل وكذلك الإبلاغ الرقمي عن المرض. | من فضلك تفقد التطبيق كل مساء باختصار حتى لا يفوتك أي موعد نهائي."],
    ["B", "Vielen Dank, Frau Neumann!", "شكراً جزيلاً يا سيدة نويمان!"]
  ],
  phrases: [
    ["den neuen Schulweg gemeinsam üben", "يتدرّب معه على طريق المدرسة الجديد"],
    ["eine Schülerfahrkarte beantragen", "يطلب تذكرة مواصلات للطالب"],
    ["im Dunkeln Reflektoren tragen", "يرتدي عاكسات ضوئية في الظلام"],
    ["ein verkehrssicheres Fahrrad", "دراجة آمنة مرورياً (أضواء وجرس وفرامل)"],
    ["Handzeichen beim Abbiegen geben", "يعطي إشارة باليد عند الانعطاف"],
    ["jeden Abend in die Schul-App schauen", "يتفقّد تطبيق المدرسة كل مساء"]
  ],
  vocab: [
    ["der Schulweg, -e", "طريق المدرسة"],
    ["die Schülerfahrkarte, -n", "تذكرة المواصلات للطلاب"],
    ["der Reflektor, -en", "العاكس الضوئي (للأمان في الظلام)"],
    ["die Fahrradprüfung, -en", "اختبار قيادة الدراجة في الصف الرابع"],
    ["verkehrssicher", "آمن ومستوفٍ لشروط المرور"],
    ["der Fahrradhelm, -e", "خوذة الدراجة الهوائية"]
  ],
  tip: "في الصف الرابع الابتدائي في ألمانيا يجتاز الأطفال «Fahrradprüfung» بإشراف الشرطة؛ وتأكّد دائماً أن دراجة طفلك فيها ضوء أمامي وخلفي وجرس وفرامل سليمة وخوذة مناسبة. وتفقّد تطبيق المدرسة (مثل Sdui أو SchoolFox) يومياً لأنه بديل الإشعارات الورقية.",
  quiz: [
    { q: "Wann übernimmt die Stadt oft die Schülerfahrkarte?", qa: "متى تتحمّل المدينة غالباً تكلفة تذكرة الطالب؟", o: ["Immer automatisch", "Wenn der sichere Fußweg eine bestimmte Entfernung überschreitet", "Nur im Sommer"], a: 1, e: "عند تجاوز المسافة المحددة للمشي الآمن." },
    { q: "Worauf muss Herr Hussam vor der Fahrradprüfung achten?", qa: "على ماذا يجب أن ينتبه السيد حسام قبل اختبار الدراجة؟", o: ["Neue Farbe", "Verkehrssicheres Fahrrad (Licht, Klingel, Bremsen) und passender Helm", "Ein großes Schloss"], a: 1, e: "أمان الدراجة مرورياً وخوذة مناسبة." },
    { q: "Warum soll er jeden Abend in die Schul-App schauen?", qa: "لماذا ينبغي تفقّد تطبيق المدرسة كل مساء؟", o: ["Für Spiele", "Für Termine, Elternbriefe und Fristen", "Für das Wetter"], a: 1, e: "لمتابعة المواعيد ورسائل الأهل والمُهَل." },
    { q: "Ergänzen Sie: „Bitte prüfen Sie, ob das Fahrrad … ist.“", qa: "أكمل", t: 1, a: ["verkehrssicher"], s: "verkehrssicher", e: "«verkehrssicher» = آمن ومستوفٍ لشروط المرور." }
  ]
},
{
  id: "req18", col: "req", level: 3, topic: "schule",
  title: "Kinderrechte, gewaltfreie Erziehung und Datenschutz in Deutschland", title_ar: "حقوق الطفل والتربية بلا عنف وحماية الصور في ألمانيا",
  setting_ar: "السيد وسيم يزور استشارة عائلية مجانية (Familienberatung) للتعرّف على حقوق الأطفال القانونية في ألمانيا، ودور مكتب الشباب (Jugendamt)، ومسألة موافقة الصور (Fotoerlaubnis).",
  speakers: { A: { name: "Beraterin", role: "مستشارة أسرية", g: "f" }, B: { name: "Wassim", role: "أب", g: "m" } },
  lines: [
    ["B", "Guten Tag! | Wir sind noch nicht lange in Deutschland und möchten gern wissen, welche wichtigen Rechte Kinder hier haben und worauf wir als Eltern besonders achten sollten.", "نهاركِ سعيد! | لم يمضِ وقت طويل على وجودنا في ألمانيا ونودّ أن نعرف ما الحقوق المهمة للأطفال هنا، وما الذي ينبغي أن ننتبه إليه كأهل بشكل خاص."],
    ["A", "Guten Tag, Herr Wassim! | Wie schön, dass Sie sich so aktiv informieren! | Das allerwichtigste Prinzip im deutschen Gesetz ist das Recht jedes Kindes auf gewaltfreie Erziehung.", "نهارك سعيد يا سيد وسيم! | كم هو جميل أنك تستفسر بنشاط هكذا! | أهم مبدأ على الإطلاق في القانون الألماني هو حق كل طفل في تربية خالية من العنف (gewaltfreie Erziehung)."],
    ["B", "Das heißt, körperliche Strafen — auch Ohrfeigen — und starke seelische Verletzungen sind komplett verboten?", "هذا يعني أن العقوبات الجسدية — حتى الصفع — والإيذاء النفسي الشديد ممنوعة تماماً؟"],
    ["A", "Ja, genau! | Kinder haben das Recht auf Schutz, Bildung, Gesundheit und darauf, ernst genommen zu werden.", "نعم، بالضبط! | للأطفال الحق في الحماية، والتعليم، والصحة، وأن يُؤخذوا على محمل الجد."],
    ["B", "Viele Eltern haben manchmal Angst vor dem Wort „Jugendamt“. | Welche Aufgabe hat das Jugendamt eigentlich?", "كثير من الأهل يخافون أحياناً من كلمة «Jugendamt». | ما هي مهمة مكتب الشباب أصلاً؟"],
    ["A", "Das Jugendamt ist in erster Linie eine Hilfs- und Beratungsstelle für Familien — zum Beispiel bei Erziehungsfragen, Trennung, Kita-Plätzen oder Überforderung. | Nur wenn das Wohl eines Kindes ernsthaft gefährdet ist, muss es zum Schutz des Kindes eingreifen.", "مكتب الشباب هو بالدرجة الأولى جهة مساعدة واستشارة للعائلات — مثلاً في أسئلة التربية، أو الانفصال، أو مقاعد الروضة، أو الإرهاق الشديد. | وفقط عندما تكون سلامة الطفل ومصلحته مهدّدة بجدّية، يجب عليه التدخّل لحماية الطفل."],
    ["B", "Das ist gut zu verstehen! | Und worauf sollten wir bei Briefen und Fotos in Kita und Schule achten?", "جيد فهم ذلك! | وعلى ماذا ينبغي أن ننتبه في الرسائل والصور في الروضة والمدرسة؟"],
    ["A", "Lesen Sie jedes Formular genau, bevor Sie unterschreiben — besonders die Fotoerlaubnis! | Ohne Ihre schriftliche Einwilligung dürfen Fotos Ihres Kindes nicht auf Websites oder in sozialen Medien veröffentlicht werden.", "اقرأ كل استمارة بدقة قبل أن توقّع — وخصوصاً إذن الصور (Fotoerlaubnis)! | بدون موافقتك الخطية لا يُسمح بنشر صور طفلك على المواقع الإلكترونية أو في وسائل التواصل الاجتماعي."],
    ["B", "Darf man bei der Fotoerlaubnis auch „Nein“ ankreuzen?", "وهل يُسمح بوضع إشارة «لا» في ورقة إذن الصور؟"],
    ["A", "Ja, natürlich — das ist Ihr gutes Recht beim Datenschutz, und es hat keinerlei Nachteil für Ihr Kind! | Und wenn Sie jemals einen Brief von Schule oder Amt nicht verstehen, kommen Sie gern kostenlos zu uns.", "نعم، بالطبع — هذا حقك الكامل في حماية البيانات، وليس له أي ضرر على طفلك! | وإذا لم تفهم يوماً أي رسالة من المدرسة أو الدائرة، تعال إلينا مجاناً بكل سرور."],
    ["B", "Vielen Dank für dieses wichtige und beruhigende Gespräch!", "شكراً جزيلاً على هذا الحديث المهم والمطمئن!"]
  ],
  phrases: [
    ["das Recht auf gewaltfreie Erziehung", "الحق في تربية خالية من العنف"],
    ["das Wohl des Kindes", "مصلحة وسلامة الطفل"],
    ["genau lesen, bevor man unterschreibt", "يقرأ بدقة قبل أن يوقّع"],
    ["ohne schriftliche Einwilligung", "بدون موافقة خطية"],
    ["„Nein“ ankreuzen dürfen", "يُسمح له باختيار «لا»"],
    ["das hat keinerlei Nachteil", "ليس لذلك أي ضرر إطلاقاً"]
  ],
  vocab: [
    ["die Kinderrechte (Pl.)", "حقوق الطفل"],
    ["gewaltfrei", "خالٍ من العنف"],
    ["die Erziehung", "التربية"],
    ["das Jugendamt, -¨er", "مكتب رعاية الشباب والأسرة"],
    ["die Fotoerlaubnis", "إذن التصوير ونشر الصور"],
    ["der Datenschutz", "حماية البيانات والخصوصية"]
  ],
  tip: "في ألمانيا، التربية الخالية من العنف (gewaltfreie Erziehung) حق قانوني ثابت للطفل. وتذكّر أيضاً: 1) لا توقّع أي ورقة مدرسية دون فهمها (اطلب المساعدة أو الترجمة)، 2) لك الحق الكامل في رفض نشر صور طفلك على الإنترنت (Fotoerlaubnis)، 3) ردّ دائماً على رسائل المدرسة ومواعيدها ولا تتجاهلها أبداً.",
  quiz: [
    { q: "Welches Prinzip steht im deutschen Gesetz für Kinder ganz oben?", qa: "ما المبدأ الأساسي الأهم في القانون الألماني للأطفال؟", o: ["Nur gute Noten", "Das Recht auf gewaltfreie Erziehung", "Keine Hausaufgaben"], a: 1, e: "الحق في تربية خالية من العنف." },
    { q: "Was ist in erster Linie die Aufgabe des Jugendamts?", qa: "ما هي مهمة مكتب الشباب بالدرجة الأولى؟", o: ["Kinder bestrafen", "Hilfs- und Beratungsstelle für Familien (Eingriff nur bei ernsthafter Gefährdung)", "Fahrräder prüfen"], a: 1, e: "جهة مساعدة واستشارة للعائلات." },
    { q: "Was gilt für Fotos des Kindes auf Schul-Websites?", qa: "ماذا ينطبق على صور الطفل على مواقع المدرسة؟", o: ["Sie werden immer veröffentlicht", "Nur mit schriftlicher Einwilligung — „Nein“ ankreuzen ist Ihr gutes Recht", "Man muss Geld zahlen"], a: 1, e: "لا تُنشر إلا بموافقة خطية، ويحق للأهل الرفض دون أي ضرر." },
    { q: "Ergänzen Sie: „Ohne Ihre schriftliche … dürfen keine Fotos veröffentlicht werden.“", qa: "أكمل", t: 1, a: ["einwilligung"], s: "Einwilligung", e: "«Einwilligung» = الموافقة الخطية." }
  ]
}
]);
