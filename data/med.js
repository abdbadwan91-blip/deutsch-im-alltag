/* Liste A – Beim Arzt
   automatisch erzeugt aus content/med_*.txt mit tools/build_content.py – bitte dort bearbeiten.
   Format: siehe data/README.md */
DA.addDialogues([
{
  id: "med01", col: "med", level: 2, topic: "arzt",
  title: "Schmerzen im unteren Rücken", title_ar: "ألم أسفل الظهر عند طبيب العائلة",
  setting_ar: "عيادة طبيب العائلة في فيزل. السيد حداد يعاني منذ أيام من ألم في أسفل ظهره، والطبيبة تسأله الأسئلة المعتادة.",
  speakers: { A: { name: "Dr. Schulz", role: "طبيبة العائلة", g: "f" }, B: { name: "Herr Haddad", role: "مريض", g: "m" } },
  lines: [
    ["A", "Guten Morgen, Herr Haddad. | Was führt Sie zu mir?", "صباح الخير يا سيد حداد. | ما الذي أتى بك إليّ؟"],
    ["B", "Ich habe seit fünf Tagen starke Schmerzen im unteren Rücken. | Es wird einfach nicht besser.", "عندي منذ خمسة أيام ألم شديد في أسفل الظهر. | الأمر لا يتحسّن أبداً."],
    ["A", "Wie hat das angefangen? | Haben Sie etwas Schweres gehoben?", "كيف بدأ ذلك؟ | هل رفعت شيئاً ثقيلاً؟"],
    ["B", "Ja, ich habe beim Umzug einem Freund geholfen. | Beim Tragen einer Waschmaschine hat es plötzlich gestochen.", "نعم، ساعدت صديقاً في نقل أغراضه. | أثناء حمل غسالة شعرت فجأة بوخزة."],
    ["A", "Können Sie mir zeigen, wo es genau wehtut? | Strahlt der Schmerz ins Bein aus?", "هل يمكنك أن تريني أين يؤلمك بالضبط؟ | هل يمتد الألم إلى الساق؟"],
    ["B", "Hier, ungefähr in der Mitte, etwas mehr links. | Manchmal zieht es bis ins linke Bein, aber nur bis zum Knie.", "هنا، تقريباً في الوسط، أكثر قليلاً إلى اليسار. | أحياناً يشدّ حتى الساق اليسرى، لكن فقط حتى الركبة."],
    ["A", "Haben Sie Taubheitsgefühle oder Kribbeln im Fuß? | Gibt es Probleme beim Wasserlassen?", "هل تشعر بتنميل أو وخز في القدم؟ | هل توجد مشاكل عند التبوّل؟"],
    ["B", "Nein, das nicht. | Aber morgens komme ich kaum aus dem Bett, und Sitzen ist sehr unangenehm.", "لا، ليس ذلك. | لكنني في الصباح بالكاد أستطيع النهوض من السرير، والجلوس مزعج جداً."],
    ["A", "Wie stark sind die Schmerzen auf einer Skala von null bis zehn?", "ما شدة الألم على مقياس من صفر إلى عشرة؟"],
    ["B", "Im Moment ungefähr sechs. | Wenn ich mich bücke, eher acht.", "حالياً حوالي ستة. | عندما أنحني، أقرب إلى ثمانية."],
    ["A", "Gut, dann untersuche ich Sie jetzt. | Bitte machen Sie den Oberkörper frei und legen Sie sich auf die Liege.", "حسناً، سأفحصك الآن. | من فضلك اخلع ملابس الجزء العلوي واستلقِ على السرير."]
  ],
  phrases: [
    ["Was führt Sie zu mir?", "ما الذي أتى بك إليّ؟ (سؤال الطبيب الأول)"],
    ["Schmerzen im unteren Rücken", "ألم في أسفل الظهر"],
    ["Es wird einfach nicht besser", "الأمر لا يتحسّن أبداً"],
    ["etwas Schweres gehoben", "رفع شيئاً ثقيلاً"],
    ["wo es genau wehtut", "أين يؤلم بالضبط"],
    ["Strahlt der Schmerz ins Bein aus?", "هل يمتد الألم إلى الساق؟"],
    ["es zieht bis ins Bein", "الألم يشدّ حتى الساق"],
    ["Taubheitsgefühle oder Kribbeln", "تنميل أو وخز"],
    ["auf einer Skala von null bis zehn", "على مقياس من صفر إلى عشرة"],
    ["Machen Sie den Oberkörper frei", "اخلع ملابس الجزء العلوي"],
    ["legen Sie sich auf die Liege", "استلقِ على سرير الفحص"]
  ],
  vocab: [
    ["der Rücken, -", "الظهر"],
    ["der Schmerz, -en", "الألم"],
    ["heben (hat gehoben)", "يرفع"],
    ["ausstrahlen", "يمتد / ينتشر (الألم)"],
    ["das Taubheitsgefühl, -e", "الخدر / التنميل"],
    ["sich bücken", "ينحني"],
    ["die Liege, -n", "سرير الفحص"],
    ["der Oberkörper, -", "الجزء العلوي من الجسم"]
  ],
  tip: "الطبيب يسأل عادة: منذ متى؟ كيف بدأ؟ أين بالضبط؟ هل يمتد؟ ما شدته من 0 إلى 10؟ جهّز هذه الإجابات قبل الموعد. عبارات مفيدة: «Es sticht» (يخز)، «Es zieht» (يشدّ)، «Es brennt» (يحرق)، «Es drückt» (يضغط). (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Seit wann hat Herr Haddad Schmerzen?", qa: "منذ متى يعاني السيد حداد من الألم؟", o: ["Seit zwei Tagen", "Seit fünf Tagen", "Seit fünf Wochen"], a: 1, e: "قال: «seit fünf Tagen»." },
    { q: "Wie ist der Schmerz entstanden?", qa: "كيف بدأ الألم؟", o: ["Beim Fußballspielen", "Beim Tragen einer Waschmaschine", "Im Schlaf"], a: 1, e: "ساعد صديقه في الانتقال وحمل غسالة." },
    { q: "Was bedeutet „Der Schmerz strahlt ins Bein aus“?", qa: "ما معنى هذه الجملة؟", o: ["الألم يمتد إلى الساق", "الساق مكسورة", "الألم توقف"], a: 0, e: "ausstrahlen = يمتد / ينتشر." },
    { q: "Wann sind die Schmerzen am stärksten?", qa: "متى يكون الألم أشد؟", o: ["Beim Liegen", "Wenn er sich bückt", "Beim Gehen"], a: 1, e: "«Wenn ich mich bücke, eher acht.»" },
    { q: "Wie fragt die Ärztin nach der Stärke? Ergänze: „Wie stark sind die Schmerzen auf einer … von null bis zehn?“", qa: "أكمل الكلمة الناقصة", t: 1, a: ["skala", "einer skala"], s: "Skala", e: "die Skala = المقياس. سؤال يتكرر كثيراً عند الطبيب." }
  ]
},
{
  id: "med02", col: "med", level: 2, topic: "arzt",
  title: "Die Ärztin erklärt die Rückenschmerzen", title_ar: "الطبيبة تشرح سبب ألم الظهر",
  setting_ar: "بعد الفحص تشرح الطبيبة للسيد حداد ما عنده وماذا عليه أن يفعل.",
  speakers: { A: { name: "Dr. Schulz", role: "طبيبة العائلة", g: "f" }, B: { name: "Herr Haddad", role: "مريض", g: "m" } },
  lines: [
    ["A", "Sie können sich wieder anziehen. | Die gute Nachricht ist: Ich sehe keine Hinweise auf etwas Gefährliches.", "يمكنك أن ترتدي ملابسك. | الخبر الجيد: لا أرى أي مؤشرات على شيء خطير."],
    ["B", "Was ist es denn genau? | Ist das ein Bandscheibenvorfall?", "ما هو بالضبط إذن؟ | هل هو انزلاق غضروفي؟"],
    ["A", "Das glaube ich nicht. | Ihre Muskeln sind stark verspannt, wahrscheinlich durch das schwere Heben.", "لا أظن ذلك. | عضلاتك متشنجة جداً، على الأرجح بسبب رفع الأشياء الثقيلة."],
    ["B", "Muss ich ein Röntgenbild oder ein MRT machen?", "هل يجب أن أعمل صورة أشعة أو رنيناً مغناطيسياً؟"],
    ["A", "Im Moment nicht. | Bei solchen Rückenschmerzen ist das am Anfang meistens nicht nötig.", "ليس الآن. | مع آلام الظهر من هذا النوع لا يكون ذلك ضرورياً غالباً في البداية."],
    ["B", "Und was soll ich jetzt machen? | Soll ich mich ins Bett legen?", "وماذا يجب أن أفعل الآن؟ | هل أبقى في السرير؟"],
    ["A", "Nein, bitte nicht nur liegen. | Bleiben Sie in Bewegung, gehen Sie spazieren und machen Sie Wärme auf den Rücken.", "لا، من فضلك لا تبقَ مستلقياً فقط. | ابقَ متحركاً، تمشَّ، وضع شيئاً دافئاً على ظهرك."],
    ["B", "Darf ich in dieser Zeit arbeiten? | Ich arbeite im Lager und muss viel heben.", "هل يُسمح لي بالعمل خلال هذه الفترة؟ | أنا أعمل في مستودع وعليّ أن أرفع كثيراً."],
    ["A", "Schweres Heben sollten Sie jetzt vermeiden. | Ich schreibe Sie bis Freitag krank.", "يجب أن تتجنب رفع الأشياء الثقيلة الآن. | سأعطيك إجازة مرضية حتى يوم الجمعة."],
    ["B", "Und wenn es nicht besser wird?", "وإذا لم يتحسّن الأمر؟"],
    ["A", "Dann kommen Sie bitte wieder. | Wenn Ihr Bein taub wird oder Sie plötzlich Probleme mit Blase oder Darm haben, gehen Sie sofort ins Krankenhaus.", "عندها عُد إليّ من فضلك. | إذا أصبحت ساقك مخدّرة أو ظهرت فجأة مشاكل في المثانة أو الأمعاء، اذهب فوراً إلى المستشفى."]
  ],
  phrases: [
    ["Sie können sich wieder anziehen", "يمكنك أن ترتدي ملابسك"],
    ["keine Hinweise auf etwas Gefährliches", "لا مؤشرات على شيء خطير"],
    ["Die Muskeln sind verspannt", "العضلات متشنجة"],
    ["Bleiben Sie in Bewegung", "ابقَ متحركاً"],
    ["Wärme auf den Rücken", "تدفئة الظهر"],
    ["Schweres Heben vermeiden", "تجنّب رفع الأشياء الثقيلة"],
    ["Ich schreibe Sie krank", "سأعطيك إجازة مرضية"],
    ["Wenn es nicht besser wird", "إذا لم يتحسّن الأمر"],
    ["Dann kommen Sie bitte wieder", "عندها عُد من فضلك"]
  ],
  vocab: [
    ["der Bandscheibenvorfall, -fälle", "الانزلاق الغضروفي (الديسك)"],
    ["verspannt", "متشنج / مشدود"],
    ["das Röntgenbild, -er", "صورة الأشعة"],
    ["das MRT", "التصوير بالرنين المغناطيسي"],
    ["die Bewegung, -en", "الحركة"],
    ["vermeiden", "يتجنب"],
    ["krankschreiben", "يعطي إجازة مرضية"],
    ["die Blase, -n", "المثانة"]
  ],
  tip: "إذا لم تفهم شرح الطبيب قل: «Können Sie das bitte einfacher erklären?» أو «Was bedeutet das genau?». ولا تخجل أن تطلب منه أن يكتب الاسم: «Können Sie mir das bitte aufschreiben?» (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was hat Herr Haddad laut Ärztin?", qa: "ماذا عند السيد حداد حسب الطبيبة؟", o: ["Einen Bandscheibenvorfall", "Verspannte Muskeln", "Einen Knochenbruch"], a: 1, e: "«Ihre Muskeln sind stark verspannt»." },
    { q: "Was empfiehlt die Ärztin?", qa: "ماذا تنصح الطبيبة؟", o: ["Nur im Bett liegen", "In Bewegung bleiben und Wärme", "Sofort ein MRT"], a: 1, e: "«Bleiben Sie in Bewegung … Wärme auf den Rücken»." },
    { q: "Was bedeutet „Ich schreibe Sie krank“?", qa: "ما معنى هذه الجملة؟", o: ["أكتب لك وصفة دواء", "أعطيك إجازة مرضية", "أحوّلك إلى المستشفى"], a: 1, e: "krankschreiben = إعطاء شهادة عدم القدرة على العمل." },
    { q: "Wann soll er sofort ins Krankenhaus?", qa: "متى يجب أن يذهب فوراً إلى المستشفى؟", o: ["Wenn der Rücken warm ist", "Wenn das Bein taub wird", "Wenn er müde ist"], a: 1, e: "هذه علامات إنذار يذكرها الأطباء دائماً." },
    { q: "Bis wann ist Herr Haddad krankgeschrieben?", qa: "حتى متى إجازته المرضية؟ (اكتب بالألمانية)", t: 1, a: ["bis freitag", "freitag"], s: "Bis Freitag.", e: "«Ich schreibe Sie bis Freitag krank.»" }
  ]
},
{
  id: "med03", col: "med", level: 2, topic: "arzt",
  title: "Überweisung zum Orthopäden", title_ar: "تحويل إلى طبيب العظام",
  setting_ar: "بعد أسبوعين ما زال ألم الظهر موجوداً. السيد حداد يعود إلى طبيبة العائلة ويطلب تحويلاً.",
  speakers: { A: { name: "Herr Haddad", role: "مريض", g: "m" }, B: { name: "Dr. Schulz", role: "طبيبة العائلة", g: "f" } },
  lines: [
    ["A", "Frau Doktor, die Schmerzen sind leider immer noch da. | Ich habe alles gemacht, was Sie gesagt haben.", "دكتورة، الألم للأسف ما زال موجوداً. | فعلت كل ما قلتِه."],
    ["B", "Das tut mir leid. | Sind sie besser, gleich oder schlimmer geworden?", "آسفة لذلك. | هل أصبح أفضل، أم بقي كما هو، أم أسوأ؟"],
    ["A", "Ein bisschen besser, aber nach der Arbeit ist es wieder sehr schlimm.", "أفضل قليلاً، لكن بعد العمل يعود سيئاً جداً."],
    ["B", "Dann überweise ich Sie zum Orthopäden. | Der kann sich das genauer ansehen.", "إذن سأحوّلك إلى طبيب العظام. | يمكنه أن يفحص ذلك بدقة أكبر."],
    ["A", "Brauche ich dafür eine Überweisung? | Oder kann ich auch direkt hingehen?", "هل أحتاج لذلك إلى ورقة تحويل؟ | أم أستطيع الذهاب مباشرة؟"],
    ["B", "Mit Überweisung bekommen Sie oft schneller einen Termin. | Ich schreibe auf die Überweisung, dass es dringend ist.", "مع التحويل تحصل غالباً على موعد أسرع. | سأكتب على التحويل أن الأمر مستعجل."],
    ["A", "Kennen Sie einen Orthopäden hier in Wesel?", "هل تعرفين طبيب عظام هنا في فيزل؟"],
    ["B", "Am Empfang bekommen Sie eine Liste. | Wenn Sie lange keinen Termin finden, rufen Sie die 116 117 an, die Terminservicestelle hilft Ihnen.", "ستحصل على قائمة من الاستقبال. | إذا لم تجد موعداً لفترة طويلة، اتصل بالرقم 116 117، فمركز خدمة المواعيد سيساعدك."],
    ["A", "Was soll ich zum Termin mitnehmen?", "ماذا يجب أن آخذ معي إلى الموعد؟"],
    ["B", "Ihre Gesundheitskarte, die Überweisung und eine Liste Ihrer Medikamente.", "بطاقتك الصحية، وورقة التحويل، وقائمة بأدويتك."],
    ["A", "Vielen Dank, Frau Doktor. | Bis zum nächsten Mal.", "شكراً جزيلاً يا دكتورة. | إلى المرة القادمة."]
  ],
  phrases: [
    ["Die Schmerzen sind immer noch da", "الألم ما زال موجوداً"],
    ["besser, gleich oder schlimmer", "أفضل، كما هو، أم أسوأ"],
    ["Ich überweise Sie zum Orthopäden", "سأحوّلك إلى طبيب العظام"],
    ["sich das genauer ansehen", "يفحص الأمر بدقة أكبر"],
    ["Brauche ich dafür eine Überweisung?", "هل أحتاج لذلك تحويلاً؟"],
    ["dass es dringend ist", "أن الأمر مستعجل"],
    ["die Terminservicestelle", "مركز خدمة المواعيد"],
    ["eine Liste Ihrer Medikamente", "قائمة بأدويتك"]
  ],
  vocab: [
    ["der Orthopäde, -n", "طبيب العظام"],
    ["die Überweisung, -en", "التحويل (إلى طبيب مختص)"],
    ["überweisen", "يحوّل"],
    ["dringend", "مستعجل / عاجل"],
    ["der Empfang", "الاستقبال"],
    ["die Gesundheitskarte, -n", "البطاقة الصحية (بطاقة التأمين)"],
    ["das Medikament, -e", "الدواء"]
  ],
  tip: "في ألمانيا يبدأ المريض عادة عند طبيب العائلة (Hausarzt). الرقم 116 117 للطبيب المناوب ولمركز خدمة المواعيد. اسأل دائماً: «Ist das dringend?» حتى يُكتب ذلك على التحويل. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wie geht es Herrn Haddad jetzt?", qa: "كيف حال السيد حداد الآن؟", o: ["Viel schlimmer", "Ein bisschen besser", "Ganz gesund"], a: 1, e: "«Ein bisschen besser, aber nach der Arbeit …»" },
    { q: "Wohin überweist ihn die Ärztin?", qa: "إلى أين تحوّله الطبيبة؟", o: ["Zum Zahnarzt", "Zum Orthopäden", "Ins Krankenhaus"], a: 1, e: "der Orthopäde = طبيب العظام." },
    { q: "Wobei hilft die 116 117?", qa: "بماذا يساعد الرقم 116 117؟", o: ["Bei der Terminsuche", "Bei Unfällen auf der Autobahn", "Bei Polizeifragen"], a: 0, e: "مركز خدمة المواعيد يساعد على إيجاد موعد عند طبيب مختص." },
    { q: "Was soll er NICHT unbedingt mitnehmen?", qa: "ما الشيء غير المطلوب؟", o: ["Die Gesundheitskarte", "Die Überweisung", "Den Reisepass"], a: 2, e: "الطبيبة ذكرت البطاقة الصحية والتحويل وقائمة الأدوية." },
    { q: "Wie heißt das Papier vom Hausarzt für den Facharzt? (die …)", qa: "ما اسم الورقة من طبيب العائلة إلى المختص؟", t: 1, a: ["überweisung", "die überweisung"], s: "die Überweisung", e: "Überweisung = تحويل." }
  ]
},
{
  id: "med04", col: "med", level: 3, topic: "arzt",
  title: "Beim Orthopäden: das MRT-Ergebnis", title_ar: "عند طبيب العظام: نتيجة الرنين المغناطيسي",
  setting_ar: "عيادة طبيب العظام. السيد حداد عمل رنيناً مغناطيسياً للظهر، والطبيب يشرح النتيجة والعلاج.",
  speakers: { A: { name: "Dr. Berger", role: "طبيب العظام", g: "m" }, B: { name: "Herr Haddad", role: "مريض", g: "m" } },
  lines: [
    ["A", "Herr Haddad, ich habe mir Ihre MRT-Bilder angesehen. | Sie haben eine leichte Vorwölbung der Bandscheibe zwischen dem vierten und fünften Lendenwirbel.", "سيد حداد، اطّلعت على صور الرنين المغناطيسي. | عندك بروز خفيف في الغضروف بين الفقرة القطنية الرابعة والخامسة."],
    ["B", "Ist das schlimm? | Muss ich operiert werden?", "هل هذا خطير؟ | هل يجب أن أُجري عملية؟"],
    ["A", "Nein, eine Operation ist in Ihrem Fall nicht nötig. | So eine Vorwölbung haben viele Menschen, auch ohne Schmerzen.", "لا، العملية ليست ضرورية في حالتك. | كثير من الناس عندهم بروز كهذا، حتى بدون ألم."],
    ["B", "Warum tut es dann so weh?", "لماذا يؤلم إذن إلى هذه الدرجة؟"],
    ["A", "Die Bandscheibe drückt etwas auf einen Nerv. | Deshalb zieht der Schmerz manchmal ins Bein.", "الغضروف يضغط قليلاً على عصب. | لذلك يمتد الألم أحياناً إلى الساق."],
    ["B", "Was kann ich dagegen tun?", "ماذا يمكنني أن أفعل ضد ذلك؟"],
    ["A", "Ich verschreibe Ihnen Physiotherapie, zuerst sechs Termine. | Dazu bekommen Sie ein Schmerzmittel für die nächsten Tage.", "سأصف لك علاجاً طبيعياً، في البداية ست جلسات. | وإضافة لذلك ستحصل على مسكّن للأيام القادمة."],
    ["B", "Wie lange dauert es, bis es wieder gut ist?", "كم يستغرق حتى يصبح الوضع جيداً مرة أخرى؟"],
    ["A", "Das ist unterschiedlich, oft einige Wochen. | Wichtig ist, dass Sie die Übungen auch zu Hause regelmäßig machen.", "هذا يختلف، غالباً بضعة أسابيع. | المهم أن تمارس التمارين في البيت أيضاً بانتظام."],
    ["B", "Und meine Arbeit im Lager? | Ich habe Angst, dass es wieder passiert.", "وعملي في المستودع؟ | أخاف أن يتكرر ذلك."],
    ["A", "Lernen Sie in der Physiotherapie, richtig zu heben: aus den Knien, mit geradem Rücken. | Sprechen Sie auch mit Ihrem Arbeitgeber über Hilfsmittel.", "تعلّم في العلاج الطبيعي كيف ترفع بشكل صحيح: من الركبتين، والظهر مستقيم. | وتحدّث أيضاً مع صاحب العمل عن أدوات مساعدة."]
  ],
  phrases: [
    ["ich habe mir die Bilder angesehen", "اطّلعت على الصور"],
    ["Muss ich operiert werden?", "هل يجب أن أخضع لعملية؟"],
    ["in Ihrem Fall", "في حالتك"],
    ["drückt auf einen Nerv", "يضغط على عصب"],
    ["Was kann ich dagegen tun?", "ماذا يمكنني أن أفعل ضد ذلك؟"],
    ["Ich verschreibe Ihnen Physiotherapie", "أصف لك علاجاً طبيعياً"],
    ["die Übungen regelmäßig machen", "ممارسة التمارين بانتظام"],
    ["aus den Knien heben", "الرفع بثني الركبتين"],
    ["mit geradem Rücken", "بظهر مستقيم"]
  ],
  vocab: [
    ["die Bandscheibe, -n", "الغضروف بين الفقرات"],
    ["die Vorwölbung, -en", "البروز / النتوء"],
    ["der Lendenwirbel, -", "الفقرة القطنية"],
    ["der Nerv, -en", "العصب"],
    ["verschreiben", "يصف (دواء / علاجاً)"],
    ["die Physiotherapie", "العلاج الطبيعي"],
    ["das Schmerzmittel, -", "المسكّن"],
    ["das Hilfsmittel, -", "الأداة المساعدة"]
  ],
  tip: "اسأل الطبيب دائماً ثلاثة أسئلة: «Ist das schlimm?» – «Was kann ich selbst tun?» – «Wann soll ich wiederkommen?». وإن أعطاك نتيجة مكتوبة (Befund) اطلب نسخة: «Kann ich eine Kopie vom Befund bekommen?» (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was zeigt das MRT?", qa: "ماذا أظهر الرنين المغناطيسي؟", o: ["Einen Knochenbruch", "Eine leichte Vorwölbung der Bandscheibe", "Nichts"], a: 1, e: "«eine leichte Vorwölbung der Bandscheibe»." },
    { q: "Braucht Herr Haddad eine Operation?", qa: "هل يحتاج إلى عملية؟", o: ["Ja, sofort", "Nein, nicht nötig", "Ja, in sechs Wochen"], a: 1, e: "«eine Operation ist in Ihrem Fall nicht nötig»." },
    { q: "Wie soll man richtig heben?", qa: "كيف يجب الرفع بشكل صحيح؟", o: ["Mit rundem Rücken", "Aus den Knien, mit geradem Rücken", "Nur mit einer Hand"], a: 1, e: "هذه نصيحة مهمة لكل من يعمل في المستودع." },
    { q: "Was bedeutet „Ich verschreibe Ihnen …“?", qa: "ما معنى «Ich verschreibe Ihnen»؟", o: ["أصف لك", "أكتب لك رسالة", "أحجز لك موعداً"], a: 0, e: "verschreiben = يصف دواء أو علاجاً." },
    { q: "Wie viele Physiotherapie-Termine bekommt er zuerst?", qa: "كم جلسة علاج طبيعي في البداية؟ (بالألمانية)", t: 1, a: ["sechs", "6", "sechs termine"], s: "Sechs Termine.", e: "«zuerst sechs Termine»." }
  ]
},
{
  id: "med05", col: "med", level: 2, topic: "arzt",
  title: "Erste Stunde Physiotherapie", title_ar: "أول جلسة علاج طبيعي",
  setting_ar: "في عيادة العلاج الطبيعي. المعالجة تسأل عن الألم وتشرح التمارين.",
  speakers: { A: { name: "Frau Kowalski", role: "معالجة فيزيائية", g: "f" }, B: { name: "Herr Haddad", role: "مريض", g: "m" } },
  lines: [
    ["A", "Hallo, Herr Haddad, ich bin Frau Kowalski. | Haben Sie Ihr Rezept dabei?", "مرحباً سيد حداد، أنا السيدة كوفالسكي. | هل معك الوصفة؟"],
    ["B", "Ja, hier, vom Orthopäden. | Sechs Termine Krankengymnastik.", "نعم، تفضّلي، من طبيب العظام. | ست جلسات علاج حركي."],
    ["A", "Prima. | Wie geht es Ihrem Rücken heute?", "ممتاز. | كيف حال ظهرك اليوم؟"],
    ["B", "Heute ist es okay. | Nur beim Aufstehen vom Stuhl spüre ich einen Stich.", "اليوم جيد. | فقط عند النهوض من الكرسي أشعر بوخزة."],
    ["A", "Dann fangen wir langsam an. | Legen Sie sich bitte auf den Rücken und stellen Sie die Beine auf.", "إذن نبدأ ببطء. | استلقِ من فضلك على ظهرك واثنِ ساقيك."],
    ["B", "So richtig?", "هكذا صحيح؟"],
    ["A", "Genau. | Jetzt drücken Sie den unteren Rücken leicht auf die Matte und halten Sie das fünf Sekunden.", "بالضبط. | الآن اضغط أسفل ظهرك برفق على الفرشة وابقَ هكذا خمس ثوانٍ."],
    ["B", "Das ist anstrengender, als ich dachte.", "هذا متعب أكثر مما ظننت."],
    ["A", "Das ist normal. | Wenn es wehtut, sagen Sie bitte sofort Bescheid.", "هذا طبيعي. | إذا آلمك، أخبرني فوراً من فضلك."],
    ["B", "Nein, es geht. | Wie oft soll ich das zu Hause machen?", "لا، لا بأس. | كم مرة يجب أن أفعل هذا في البيت؟"],
    ["A", "Am besten jeden Tag, zweimal zehn Wiederholungen. | Ich gebe Ihnen ein Blatt mit den Übungen mit.", "الأفضل كل يوم، مرتين، عشر مرات في كل مرة. | سأعطيك ورقة فيها التمارين."]
  ],
  phrases: [
    ["Haben Sie Ihr Rezept dabei?", "هل معك الوصفة؟"],
    ["beim Aufstehen", "عند النهوض"],
    ["einen Stich spüren", "الشعور بوخزة"],
    ["Legen Sie sich auf den Rücken", "استلقِ على ظهرك"],
    ["stellen Sie die Beine auf", "اثنِ ساقيك (القدمان على الأرض)"],
    ["halten Sie das fünf Sekunden", "ابقَ هكذا خمس ثوانٍ"],
    ["anstrengender, als ich dachte", "أكثر تعباً مما ظننت"],
    ["sagen Sie bitte sofort Bescheid", "أخبرني فوراً من فضلك"],
    ["Es geht", "لا بأس / مقبول"],
    ["zweimal zehn Wiederholungen", "مرتان، عشر تكرارات في كل مرة"]
  ],
  vocab: [
    ["die Krankengymnastik", "العلاج الحركي / الطبيعي"],
    ["das Rezept, -e", "الوصفة الطبية"],
    ["der Stich, -e", "الوخزة"],
    ["die Matte, -n", "الفرشة (للتمارين)"],
    ["die Wiederholung, -en", "التكرار"],
    ["die Übung, -en", "التمرين"],
    ["anstrengend", "متعب"]
  ],
  tip: "في العلاج الطبيعي ستسمع كثيراً أوامر بصيغة الأمر المهذّب: «Legen Sie sich …»، «Heben Sie …»، «Atmen Sie aus». وإن آلمك تمرين قل فوراً: «Das tut weh» أو «Das ist zu viel». (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was hat Herr Haddad dabei?", qa: "ماذا أحضر معه السيد حداد؟", o: ["Eine Überweisung", "Ein Rezept", "Ein MRT-Bild"], a: 1, e: "«Haben Sie Ihr Rezept dabei?» – «Ja, hier»." },
    { q: "Wann spürt er einen Stich?", qa: "متى يشعر بوخزة؟", o: ["Beim Schlafen", "Beim Aufstehen vom Stuhl", "Beim Essen"], a: 1, e: "«beim Aufstehen vom Stuhl»." },
    { q: "Was soll er sagen, wenn es wehtut?", qa: "ماذا يفعل إذا آلمه؟", o: ["Nichts", "Sofort Bescheid sagen", "Schneller machen"], a: 1, e: "«sagen Sie bitte sofort Bescheid»." },
    { q: "Wie oft soll er zu Hause üben?", qa: "كم مرة يتمرن في البيت؟", o: ["Einmal pro Woche", "Jeden Tag", "Nur bei Schmerzen"], a: 1, e: "«Am besten jeden Tag»." },
    { q: "Was bekommt er mit den Übungen mit? (ein …)", qa: "ماذا يأخذ معه وفيه التمارين؟", t: 1, a: ["blatt", "ein blatt"], s: "ein Blatt", e: "das Blatt = الورقة." }
  ]
},
{
  id: "med06", col: "med", level: 2, topic: "arzt",
  title: "Krankschreibung wegen Hexenschuss", title_ar: "إجازة مرضية بسبب «ضربة الساحرة» في الظهر",
  setting_ar: "صباح الإثنين. السيد كريمي لم يستطع الذهاب إلى العمل بسبب ألم مفاجئ في الظهر، ويحتاج شهادة مرضية.",
  speakers: { A: { name: "Herr Karimi", role: "مريض", g: "m" }, B: { name: "Dr. Yilmaz", role: "طبيب العائلة", g: "m" } },
  lines: [
    ["A", "Guten Morgen, Herr Doktor. | Heute früh beim Schuheanziehen hat es plötzlich im Rücken geknackt.", "صباح الخير يا دكتور. | اليوم صباحاً عند لبس الحذاء طقطق ظهري فجأة."],
    ["B", "Und seitdem können Sie sich kaum bewegen?", "ومنذ ذلك الوقت بالكاد تستطيع الحركة؟"],
    ["A", "Genau. | Ich kann nicht gerade stehen, und jeder Schritt tut weh.", "بالضبط. | لا أستطيع الوقوف مستقيماً، وكل خطوة تؤلمني."],
    ["B", "Das klingt nach einem Hexenschuss. | Das ist sehr schmerzhaft, aber meistens harmlos.", "هذا يبدو كـ«ضربة الساحرة» (شدّ مفاجئ في الظهر). | هذا مؤلم جداً، لكنه غير خطير غالباً."],
    ["A", "Ich muss meinem Chef Bescheid sagen. | Brauche ich eine Krankmeldung?", "يجب أن أخبر مديري. | هل أحتاج شهادة مرضية؟"],
    ["B", "Ja, ich stelle Ihnen eine Arbeitsunfähigkeitsbescheinigung aus, zunächst für drei Tage.", "نعم، سأكتب لك شهادة عدم القدرة على العمل، مبدئياً لثلاثة أيام."],
    ["A", "Bekomme ich dafür ein Papier, das ich zur Firma schicken muss?", "هل أحصل على ورقة يجب أن أرسلها إلى الشركة؟"],
    ["B", "Nein, das läuft heute elektronisch. | Ihr Arbeitgeber ruft die Krankmeldung bei der Krankenkasse ab.", "لا، هذا يتم اليوم إلكترونياً. | صاحب العمل يطلب الشهادة المرضية من شركة التأمين الصحي."],
    ["A", "Dann muss ich nur anrufen?", "إذن عليّ فقط أن أتصل؟"],
    ["B", "Richtig. | Sagen Sie Ihrem Arbeitgeber heute noch, dass Sie krank sind und wie lange voraussichtlich.", "صحيح. | أخبر صاحب العمل اليوم أنك مريض وكم من المدة على الأرجح."],
    ["A", "Das mache ich gleich. | Danke für die schnelle Hilfe.", "سأفعل ذلك فوراً. | شكراً على المساعدة السريعة."]
  ],
  phrases: [
    ["es hat im Rücken geknackt", "طقطق ظهري"],
    ["Ich kann nicht gerade stehen", "لا أستطيع الوقوف مستقيماً"],
    ["jeder Schritt tut weh", "كل خطوة تؤلم"],
    ["Das klingt nach einem Hexenschuss", "هذا يبدو كشدّ مفاجئ في الظهر"],
    ["meinem Chef Bescheid sagen", "أن أخبر مديري"],
    ["Brauche ich eine Krankmeldung?", "هل أحتاج شهادة مرضية؟"],
    ["Das läuft elektronisch", "هذا يتم إلكترونياً"],
    ["wie lange voraussichtlich", "كم من المدة على الأرجح"]
  ],
  vocab: [
    ["der Hexenschuss", "ألم مفاجئ حاد أسفل الظهر (لمباغو)"],
    ["harmlos", "غير خطير / غير مؤذٍ"],
    ["die Krankmeldung, -en", "الإبلاغ عن المرض / الشهادة المرضية"],
    ["die Arbeitsunfähigkeitsbescheinigung (AU)", "شهادة عدم القدرة على العمل"],
    ["der Arbeitgeber, -", "صاحب العمل"],
    ["abrufen", "يطلب / يستدعي (بيانات)"],
    ["voraussichtlich", "على الأرجح / من المتوقع"]
  ],
  tip: "الشهادة المرضية تسمى اختصاراً «AU» أو «Krankschreibung». اليوم يطلبها صاحب العمل إلكترونياً (eAU)، لكن عليك أنت أن تبلغه بنفسك أنك مريض في أول يوم. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wann ist der Schmerz gekommen?", qa: "متى جاء الألم؟", o: ["Beim Fußball", "Beim Schuheanziehen", "Beim Autofahren"], a: 1, e: "«beim Schuheanziehen hat es plötzlich … geknackt»." },
    { q: "Was ist ein Hexenschuss laut Arzt?", qa: "ماذا يقول الطبيب عن الـHexenschuss؟", o: ["Gefährlich", "Schmerzhaft, aber meistens harmlos", "Ansteckend"], a: 1, e: "«sehr schmerzhaft, aber meistens harmlos»." },
    { q: "Wie bekommt der Arbeitgeber die Krankmeldung?", qa: "كيف يحصل صاحب العمل على الشهادة؟", o: ["Per Post vom Patienten", "Elektronisch über die Krankenkasse", "Per WhatsApp"], a: 1, e: "«Ihr Arbeitgeber ruft die Krankmeldung bei der Krankenkasse ab»." },
    { q: "Was muss Herr Karimi selbst tun?", qa: "ماذا يجب أن يفعل السيد كريمي بنفسه؟", o: ["Nichts", "Den Arbeitgeber informieren", "Zur Krankenkasse gehen"], a: 1, e: "«Sagen Sie Ihrem Arbeitgeber heute noch, dass Sie krank sind»." },
    { q: "Für wie viele Tage schreibt der Arzt ihn zuerst krank?", qa: "لكم يوم يكتب له الطبيب الإجازة مبدئياً؟", t: 1, a: ["drei", "3", "drei tage", "für drei tage"], s: "Für drei Tage.", e: "«zunächst für drei Tage»." }
  ]
},
{
  id: "med07", col: "med", level: 1, topic: "arzt",
  title: "Erkältung beim Hausarzt", title_ar: "زكام عند طبيب العائلة",
  setting_ar: "السيدة نوري مصابة بالزكام منذ أيام وتذهب إلى طبيب العائلة.",
  speakers: { A: { name: "Dr. Hoffmann", role: "طبيب العائلة", g: "m" }, B: { name: "Frau Nouri", role: "مريضة", g: "f" } },
  lines: [
    ["A", "Guten Tag, Frau Nouri. | Was kann ich für Sie tun?", "نهارك سعيد يا سيدة نوري. | ماذا يمكنني أن أفعل لك؟"],
    ["B", "Ich bin seit drei Tagen erkältet. | Ich habe Schnupfen, Halsschmerzen und Husten.", "أنا مصابة بالزكام منذ ثلاثة أيام. | عندي سيلان أنف، وألم في الحلق، وسعال."],
    ["A", "Haben Sie auch Fieber?", "هل عندك حرارة أيضاً؟"],
    ["B", "Gestern Abend hatte ich 38,2. | Heute Morgen war es ein bisschen weniger.", "مساء أمس كانت حرارتي 38.2. | صباح اليوم كانت أقل قليلاً."],
    ["A", "Ist der Husten trocken oder mit Schleim?", "هل السعال جاف أم مع بلغم؟"],
    ["B", "Eher trocken. | Nachts muss ich oft husten und kann schlecht schlafen.", "جاف أكثر. | في الليل أسعل كثيراً ولا أنام جيداً."],
    ["A", "Ich höre mal Ihre Lunge ab. | Bitte tief einatmen … und ausatmen.", "سأستمع إلى رئتيك. | من فضلك خذي نفساً عميقاً … وأخرجيه."],
    ["B", "Ist es etwas Schlimmes?", "هل هو شيء خطير؟"],
    ["A", "Nein, die Lunge ist frei. | Das ist ein normaler Infekt, Antibiotika helfen da nicht.", "لا، الرئتان سليمتان. | هذه عدوى عادية، والمضادات الحيوية لا تفيد فيها."],
    ["B", "Was kann ich denn machen?", "ماذا يمكنني أن أفعل إذن؟"],
    ["A", "Viel trinken, zum Beispiel Tee, sich ausruhen und Nasenspray für ein paar Tage. | Wenn das Fieber über drei Tage bleibt, kommen Sie bitte wieder.", "اشربي كثيراً، مثلاً الشاي، واستريحي، واستعملي بخاخ الأنف لبضعة أيام. | إذا بقيت الحرارة أكثر من ثلاثة أيام، عودي من فضلك."]
  ],
  phrases: [
    ["Was kann ich für Sie tun?", "ماذا يمكنني أن أفعل لك؟"],
    ["Ich bin erkältet", "أنا مصابة بالزكام"],
    ["Haben Sie auch Fieber?", "هل عندك حرارة أيضاً؟"],
    ["trocken oder mit Schleim", "جاف أم مع بلغم"],
    ["Ich höre Ihre Lunge ab", "أستمع إلى رئتيك"],
    ["tief einatmen und ausatmen", "شهيق عميق وزفير"],
    ["Die Lunge ist frei", "الرئتان سليمتان"],
    ["Antibiotika helfen da nicht", "المضادات الحيوية لا تفيد هنا"],
    ["viel trinken und sich ausruhen", "الإكثار من الشرب والراحة"]
  ],
  vocab: [
    ["die Erkältung, -en", "الزكام / نزلة البرد"],
    ["der Schnupfen", "سيلان الأنف"],
    ["die Halsschmerzen (Pl.)", "ألم الحلق"],
    ["der Husten", "السعال"],
    ["das Fieber", "الحرارة / الحمّى"],
    ["der Schleim", "البلغم"],
    ["die Lunge, -n", "الرئة"],
    ["das Nasenspray, -s", "بخاخ الأنف"]
  ],
  tip: "عند قراءة الحرارة يقول الألمان «achtunddreißig Komma zwei» (38,2) — بفاصلة لا بنقطة. «Ich bin erkältet» = عندي زكام، أما «Ich habe Grippe» فتعني إنفلونزا حقيقية أشد. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was hat Frau Nouri NICHT?", qa: "ما الذي ليس عند السيدة نوري؟", o: ["Schnupfen", "Husten", "Bauchschmerzen"], a: 2, e: "قالت: Schnupfen, Halsschmerzen und Husten." },
    { q: "Wie ist ihr Husten?", qa: "كيف هو سعالها؟", o: ["Eher trocken", "Mit viel Schleim", "Nur morgens"], a: 0, e: "«Eher trocken»." },
    { q: "Warum bekommt sie kein Antibiotikum?", qa: "لماذا لا تحصل على مضاد حيوي؟", o: ["Es ist zu teuer", "Es ist ein normaler Infekt", "Sie ist allergisch"], a: 1, e: "«Das ist ein normaler Infekt, Antibiotika helfen da nicht»." },
    { q: "Was bedeutet „Ich bin erkältet“?", qa: "ما معنى «Ich bin erkältet»؟", o: ["أنا بردانة", "عندي زكام", "أنا متعبة من العمل"], a: 1, e: "erkältet sein = مصاب بالزكام." },
    { q: "Was soll sie viel trinken? (ein Beispiel)", qa: "ماذا تشرب كثيراً؟ (مثال من الحوار)", t: 1, a: ["tee", "tee trinken"], s: "Tee.", e: "«Viel trinken, zum Beispiel Tee»." }
  ]
},
{
  id: "med08", col: "med", level: 1, topic: "termin",
  title: "Anruf in der Praxis: Fieber", title_ar: "اتصال بالعيادة: حرارة مرتفعة",
  setting_ar: "السيد علي يتصل صباحاً بعيادة طبيب العائلة لأنه مريض ويريد موعداً اليوم.",
  speakers: { A: { name: "Frau Lange", role: "موظفة الاستقبال", g: "f" }, B: { name: "Herr Ali", role: "مريض", g: "m" } },
  lines: [
    ["A", "Praxis Dr. Hoffmann, Lange am Apparat, guten Morgen.", "عيادة الدكتور هوفمان، معك لانغه، صباح الخير."],
    ["B", "Guten Morgen, mein Name ist Ali. | Ich bin Patient bei Ihnen und habe seit gestern hohes Fieber.", "صباح الخير، اسمي علي. | أنا مريض عندكم وعندي حرارة مرتفعة منذ أمس."],
    ["A", "Wie hoch ist das Fieber?", "كم درجة الحرارة؟"],
    ["B", "Heute Morgen 39 Grad. | Mir tut auch alles weh, Kopf, Arme, Beine.", "صباح اليوم 39 درجة. | وكل جسمي يؤلمني، الرأس والذراعان والساقان."],
    ["A", "Haben Sie schon einen Corona- oder Grippetest gemacht?", "هل عملت فحص كورونا أو إنفلونزا؟"],
    ["B", "Einen Schnelltest, der war negativ.", "فحصاً سريعاً، وكان سلبياً."],
    ["A", "Gut. | Können Sie heute um 11:30 Uhr kommen? | Bitte tragen Sie eine Maske im Wartezimmer.", "جيد. | هل تستطيع المجيء اليوم الساعة 11:30؟ | من فضلك ارتدِ كمامة في غرفة الانتظار."],
    ["B", "Ja, das schaffe ich. | Muss ich etwas mitbringen?", "نعم، أستطيع. | هل يجب أن أحضر شيئاً؟"],
    ["A", "Nur Ihre Versichertenkarte. | Wenn es Ihnen vorher deutlich schlechter geht, rufen Sie den Notruf 112 an.", "فقط بطاقة التأمين. | إذا ساءت حالتك بشكل واضح قبل ذلك، اتصل برقم الطوارئ 112."],
    ["B", "Alles klar. | Vielen Dank, bis später.", "تمام. | شكراً جزيلاً، إلى اللقاء لاحقاً."],
    ["A", "Gute Besserung, Herr Ali.", "أتمنى لك الشفاء يا سيد علي."]
  ],
  phrases: [
    ["Lange am Apparat", "معك لانغه (على الهاتف)"],
    ["Ich bin Patient bei Ihnen", "أنا مريض عندكم"],
    ["seit gestern hohes Fieber", "حرارة مرتفعة منذ أمس"],
    ["Mir tut alles weh", "كل جسمي يؤلمني"],
    ["Der Test war negativ", "الفحص كان سلبياً"],
    ["Das schaffe ich", "أستطيع ذلك / سأتمكن"],
    ["Muss ich etwas mitbringen?", "هل يجب أن أحضر شيئاً؟"],
    ["Gute Besserung", "أتمنى لك الشفاء"]
  ],
  vocab: [
    ["die Praxis, Praxen", "العيادة"],
    ["der Schnelltest, -s", "الفحص السريع"],
    ["negativ / positiv", "سلبي / إيجابي"],
    ["das Wartezimmer, -", "غرفة الانتظار"],
    ["die Versichertenkarte, -n", "بطاقة التأمين الصحي"],
    ["der Notruf", "رقم / اتصال الطوارئ"]
  ],
  tip: "عند الاتصال بالعيادة قل اسمك، وأنك مريض عندهم («Ich bin Patient bei Ihnen»)، ثم المشكلة باختصار. «Gute Besserung!» هي الجملة التي يقولها الجميع للمريض. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was hat Herr Ali?", qa: "ماذا عند السيد علي؟", o: ["Zahnschmerzen", "Hohes Fieber und Gliederschmerzen", "Eine Allergie"], a: 1, e: "39 Grad و«Mir tut alles weh»." },
    { q: "Wie war sein Schnelltest?", qa: "كيف كانت نتيجة الفحص السريع؟", o: ["Positiv", "Negativ", "Er hat keinen gemacht"], a: 1, e: "«der war negativ»." },
    { q: "Was soll er im Wartezimmer tragen?", qa: "ماذا يرتدي في غرفة الانتظار؟", o: ["Handschuhe", "Eine Maske", "Eine Jacke"], a: 1, e: "«Bitte tragen Sie eine Maske im Wartezimmer»." },
    { q: "Was sagt man zu einem kranken Menschen?", qa: "ماذا نقول لشخص مريض؟", o: ["Guten Appetit", "Gute Besserung", "Viel Spaß"], a: 1, e: "Gute Besserung = أتمنى لك الشفاء." },
    { q: "Um wie viel Uhr ist der Termin?", qa: "في أي ساعة الموعد؟", t: 1, a: ["11:30", "11.30", "um 11:30", "halb zwölf", "um halb zwölf", "11:30 uhr", "um 11:30 uhr"], s: "Um 11:30 Uhr (halb zwölf).", e: "11:30 = elf Uhr dreißig = halb zwölf." }
  ]
},
{
  id: "med09", col: "med", level: 1, topic: "arzt",
  title: "Magen-Darm-Infekt", title_ar: "التهاب المعدة والأمعاء",
  setting_ar: "السيد بكر يشعر بغثيان وإسهال منذ ليلة أمس ويذهب إلى العيادة.",
  speakers: { A: { name: "Dr. Weber", role: "طبيبة العائلة", g: "f" }, B: { name: "Herr Bakr", role: "مريض", g: "m" } },
  lines: [
    ["A", "Was ist los, Herr Bakr? | Sie sehen blass aus.", "ما الأمر يا سيد بكر؟ | تبدو شاحباً."],
    ["B", "Seit gestern Abend ist mir schlecht. | Ich musste dreimal erbrechen und habe Durchfall.", "منذ مساء أمس أشعر بغثيان. | تقيأت ثلاث مرات وعندي إسهال."],
    ["A", "Haben Sie etwas Besonderes gegessen?", "هل أكلت شيئاً غير عادي؟"],
    ["B", "Ich weiß nicht. | Mittags war ich mit Kollegen in einem Imbiss. | Meinen Kollegen geht es aber gut.", "لا أعرف. | في الظهر كنت مع زملائي في مطعم وجبات سريعة. | لكن زملائي بخير."],
    ["A", "Haben Sie Bauchkrämpfe? | Und können Sie Wasser trinken und bei sich behalten?", "هل عندك تقلصات في البطن؟ | وهل تستطيع أن تشرب الماء دون أن تتقيأه؟"],
    ["B", "Ja, ich habe Krämpfe. | Wasser geht, aber nur in kleinen Schlucken.", "نعم، عندي تقلصات. | الماء يمشي، لكن فقط برشفات صغيرة."],
    ["A", "Das ist wahrscheinlich ein Magen-Darm-Infekt. | Das Wichtigste ist jetzt, genug zu trinken.", "هذا على الأرجح التهاب في المعدة والأمعاء. | أهم شيء الآن أن تشرب بما يكفي."],
    ["B", "Was darf ich essen?", "ماذا يُسمح لي أن آكل؟"],
    ["A", "Erst einmal leichte Sachen: Zwieback, Reis, Banane, Salzstangen. | Kein Kaffee, kein fettes Essen.", "في البداية أشياء خفيفة: خبز محمّص، رز، موز، أعواد مملّحة. | لا قهوة ولا طعام دسم."],
    ["B", "Ist das ansteckend? | Ich habe zwei kleine Kinder.", "هل هو معدٍ؟ | عندي طفلان صغيران."],
    ["A", "Ja, das kann ansteckend sein. | Waschen Sie sich oft die Hände und benutzen Sie ein eigenes Handtuch.", "نعم، قد يكون معدياً. | اغسل يديك كثيراً واستعمل منشفة خاصة بك."]
  ],
  phrases: [
    ["Sie sehen blass aus", "تبدو شاحباً"],
    ["Mir ist schlecht", "أشعر بغثيان"],
    ["Ich musste erbrechen", "تقيأت"],
    ["etwas Besonderes gegessen", "أكل شيئاً غير عادي"],
    ["bei sich behalten", "يحتفظ به (لا يتقيأه)"],
    ["in kleinen Schlucken", "برشفات صغيرة"],
    ["genug trinken", "الشرب بما يكفي"],
    ["Ist das ansteckend?", "هل هذا معدٍ؟"],
    ["ein eigenes Handtuch", "منشفة خاصة"]
  ],
  vocab: [
    ["der Durchfall", "الإسهال"],
    ["erbrechen", "يتقيأ"],
    ["der Krampf, Krämpfe", "التقلّص / التشنّج"],
    ["der Imbiss, -e", "مطعم وجبات سريعة"],
    ["ansteckend", "معدٍ"],
    ["der Zwieback", "الخبز المحمّص (البقسماط)"],
    ["blass", "شاحب"]
  ],
  tip: "«Mir ist schlecht» تعني «عندي غثيان» وليس «أنا سيئ». ولقول «تقيأت» في الحياة اليومية يُقال أيضاً: «Ich musste mich übergeben». (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was hat Herr Bakr?", qa: "ماذا عند السيد بكر؟", o: ["Husten", "Übelkeit, Erbrechen und Durchfall", "Rückenschmerzen"], a: 1, e: "«Mir ist schlecht … erbrechen … Durchfall»." },
    { q: "Was ist jetzt am wichtigsten?", qa: "ما الأهم الآن؟", o: ["Viel Sport", "Genug trinken", "Kaffee trinken"], a: 1, e: "«Das Wichtigste ist jetzt, genug zu trinken»." },
    { q: "Was soll er NICHT essen?", qa: "ماذا لا يأكل؟", o: ["Reis", "Banane", "Fettes Essen"], a: 2, e: "«Kein Kaffee, kein fettes Essen»." },
    { q: "Was bedeutet „Mir ist schlecht“?", qa: "ما معنى «Mir ist schlecht»؟", o: ["عندي غثيان", "أنا شخص سيئ", "أنا حزين"], a: 0, e: "تعبير شائع جداً عند الطبيب." },
    { q: "Wie viele Kinder hat Herr Bakr?", qa: "كم طفلاً عنده؟ (بالألمانية)", t: 1, a: ["zwei", "2", "zwei kinder"], s: "Zwei kleine Kinder.", e: "«Ich habe zwei kleine Kinder»." }
  ]
},
{
  id: "med10", col: "med", level: 2, topic: "arzt",
  title: "Migräne", title_ar: "الشقيقة (الصداع النصفي)",
  setting_ar: "السيدة حسن تعاني منذ أشهر من صداع قوي متكرر وتتحدث مع الطبيبة.",
  speakers: { A: { name: "Frau Hassan", role: "مريضة", g: "f" }, B: { name: "Dr. Weber", role: "طبيبة العائلة", g: "f" } },
  lines: [
    ["A", "Ich habe immer wieder sehr starke Kopfschmerzen. | Manchmal muss ich mich im dunklen Zimmer hinlegen.", "عندي صداع شديد جداً يتكرر. | أحياناً يجب أن أستلقي في غرفة مظلمة."],
    ["B", "Wo genau tut es weh? | Auf einer Seite oder im ganzen Kopf?", "أين يؤلم بالضبط؟ | في جهة واحدة أم في كل الرأس؟"],
    ["A", "Meistens nur links, hinter dem Auge. | Es pocht richtig.", "غالباً في اليسار فقط، خلف العين. | ينبض بقوة."],
    ["B", "Wie oft kommt das vor und wie lange dauert es?", "كم مرة يحدث ذلك وكم يدوم؟"],
    ["A", "Zwei- bis dreimal im Monat, oft einen ganzen Tag. | Licht und Lärm sind dann ganz schlimm für mich.", "مرتين إلى ثلاث مرات في الشهر، غالباً يوماً كاملاً. | عندها يكون الضوء والضجيج مزعجين جداً لي."],
    ["B", "Ist Ihnen dabei übel?", "هل تشعرين بغثيان معه؟"],
    ["A", "Ja, oft. | Einmal habe ich vorher auch so ein Flimmern vor den Augen gesehen.", "نعم، كثيراً. | ومرة رأيت قبله وميضاً أمام عينيّ."],
    ["B", "Das klingt typisch nach Migräne. | Ich möchte, dass Sie ein Kopfschmerztagebuch führen.", "هذا يبدو نموذجياً للشقيقة. | أريدك أن تكتبي مفكرة للصداع."],
    ["A", "Was soll ich da aufschreiben?", "ماذا أكتب فيها؟"],
    ["B", "Wann die Kopfschmerzen kommen, wie stark sie sind, was Sie gegessen haben und wie Sie geschlafen haben. | So finden wir vielleicht Auslöser.", "متى يأتي الصداع، وما شدته، وماذا أكلتِ وكيف نمتِ. | هكذا ربما نجد المسببات."],
    ["A", "Und welche Tabletten darf ich nehmen?", "وأي حبوب يُسمح لي أن آخذ؟"],
    ["B", "Ich verschreibe Ihnen ein Migränemittel. | Aber nehmen Sie Schmerzmittel bitte nicht an mehr als zehn Tagen im Monat.", "سأصف لك دواء للشقيقة. | لكن من فضلك لا تأخذي المسكنات في أكثر من عشرة أيام في الشهر."]
  ],
  phrases: [
    ["immer wieder", "مراراً / بشكل متكرر"],
    ["auf einer Seite", "في جهة واحدة"],
    ["Es pocht", "ينبض (الألم)"],
    ["Wie oft kommt das vor?", "كم مرة يحدث ذلك؟"],
    ["Ist Ihnen dabei übel?", "هل تشعرين بغثيان معه؟"],
    ["Flimmern vor den Augen", "وميض أمام العينين"],
    ["Das klingt typisch nach Migräne", "هذا يبدو نموذجياً للشقيقة"],
    ["ein Kopfschmerztagebuch führen", "كتابة مفكرة للصداع"],
    ["Auslöser finden", "إيجاد المسببات"]
  ],
  vocab: [
    ["die Migräne", "الشقيقة / الصداع النصفي"],
    ["pochen", "ينبض"],
    ["der Lärm", "الضجيج"],
    ["übel", "غثيان (mir ist übel)"],
    ["das Flimmern", "الوميض / الرجفان (في النظر)"],
    ["der Auslöser, -", "المسبّب / المُحفّز"],
    ["das Tagebuch, -bücher", "المفكرة / اليوميات"]
  ],
  tip: "لوصف نوع الألم: «Es pocht» (ينبض)، «Es drückt» (يضغط)، «Es sticht» (يخز). الطبيب سيسأل غالباً: «Wie oft?» و«Wie lange?» و«Was hilft?». (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wo hat Frau Hassan meistens Schmerzen?", qa: "أين تتألم غالباً؟", o: ["Im Nacken", "Links, hinter dem Auge", "Im ganzen Körper"], a: 1, e: "«Meistens nur links, hinter dem Auge»." },
    { q: "Wie oft hat sie Migräne?", qa: "كم مرة تأتيها الشقيقة؟", o: ["Jeden Tag", "Zwei- bis dreimal im Monat", "Einmal im Jahr"], a: 1, e: "«Zwei- bis dreimal im Monat»." },
    { q: "Wozu ist das Kopfschmerztagebuch gut?", qa: "ما فائدة مفكرة الصداع؟", o: ["Auslöser finden", "Deutsch lernen", "Termine planen"], a: 0, e: "«So finden wir vielleicht Auslöser»." },
    { q: "Was bedeutet „Es pocht“?", qa: "ما معنى «Es pocht»؟", o: ["يحرق", "ينبض", "يحك"], a: 1, e: "pochen = ينبض." },
    { q: "Was stört sie bei Migräne? Nenne eines: Licht oder …", qa: "ما الذي يزعجها أيضاً غير الضوء؟", t: 1, a: ["lärm", "der lärm"], s: "Lärm", e: "«Licht und Lärm sind dann ganz schlimm»." }
  ]
},
{
  id: "med11", col: "med", level: 2, topic: "arzt",
  title: "Blutdruck messen", title_ar: "قياس ضغط الدم",
  setting_ar: "فحص روتيني. الممرضة تقيس ضغط السيد صالح، ثم يتحدث مع الطبيب عن النتيجة.",
  speakers: { A: { name: "Dr. Neumann", role: "طبيب العائلة", g: "m" }, B: { name: "Herr Saleh", role: "مريض", g: "m" } },
  lines: [
    ["A", "Herr Saleh, Ihr Blutdruck ist heute 160 zu 95. | Das ist zu hoch.", "سيد صالح، ضغط دمك اليوم 160 على 95. | هذا مرتفع جداً."],
    ["B", "Oh. | Ich fühle mich aber eigentlich ganz gut.", "أوه. | لكنني في الحقيقة أشعر بأنني بخير."],
    ["A", "Das ist typisch. | Hoher Blutdruck tut oft nicht weh, aber er kann auf Dauer Herz und Gefäße schädigen.", "هذا نموذجي. | الضغط المرتفع لا يؤلم غالباً، لكنه قد يضر بالقلب والأوعية على المدى الطويل."],
    ["B", "Vielleicht war ich nur aufgeregt. | Ich bin schnell hierhergelaufen.", "ربما كنت متوتراً فقط. | جئت إلى هنا مسرعاً."],
    ["A", "Das kann sein. | Deshalb möchte ich, dass Sie zu Hause eine Woche lang messen, morgens und abends.", "ممكن. | لذلك أريدك أن تقيس في البيت لمدة أسبوع، صباحاً ومساءً."],
    ["B", "Ich habe aber kein Messgerät.", "لكن ليس عندي جهاز قياس."],
    ["A", "Ein Gerät für den Oberarm bekommen Sie in der Apotheke. | Schreiben Sie die Werte bitte in eine Tabelle.", "تحصل على جهاز للعضد من الصيدلية. | اكتب القيم من فضلك في جدول."],
    ["B", "Was kann ich selbst für einen besseren Blutdruck tun?", "ماذا يمكنني أن أفعل بنفسي لضغط أفضل؟"],
    ["A", "Weniger Salz, mehr Bewegung, nicht rauchen und wenig Alkohol. | Rauchen Sie?", "ملح أقل، حركة أكثر، عدم التدخين، وقليل من الكحول. | هل تدخّن؟"],
    ["B", "Ja, leider, ungefähr zehn Zigaretten am Tag.", "نعم، للأسف، حوالي عشر سجائر في اليوم."],
    ["A", "Dann wäre Aufhören das Beste für Ihr Herz. | Wir sprechen in einer Woche über die Werte.", "إذن التوقف هو الأفضل لقلبك. | سنتحدث عن القيم بعد أسبوع."]
  ],
  phrases: [
    ["160 zu 95", "160 على 95 (قراءة الضغط)"],
    ["Das ist zu hoch", "هذا مرتفع جداً"],
    ["auf Dauer", "على المدى الطويل"],
    ["Ich war nur aufgeregt", "كنت متوتراً فقط"],
    ["eine Woche lang messen", "القياس لمدة أسبوع"],
    ["morgens und abends", "صباحاً ومساءً"],
    ["die Werte in eine Tabelle schreiben", "كتابة القيم في جدول"],
    ["Was kann ich selbst tun?", "ماذا يمكنني أن أفعل بنفسي؟"]
  ],
  vocab: [
    ["der Blutdruck", "ضغط الدم"],
    ["das Gefäß, -e", "الوعاء الدموي"],
    ["schädigen", "يضر / يؤذي"],
    ["aufgeregt", "متوتر / منفعل"],
    ["das Messgerät, -e", "جهاز القياس"],
    ["der Oberarm, -e", "العضد (الجزء العلوي من الذراع)"],
    ["der Wert, -e", "القيمة"]
  ],
  tip: "قراءة الضغط تُقال: «hundertsechzig zu fünfundneunzig». وإذا قال الطبيب «Ihre Werte sind gut» فهذا يعني أن النتائج جيدة. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wie ist der Blutdruck von Herrn Saleh?", qa: "كيف ضغط السيد صالح؟", o: ["Zu niedrig", "Normal", "Zu hoch"], a: 2, e: "«Das ist zu hoch»." },
    { q: "Was soll er eine Woche lang machen?", qa: "ماذا يفعل لمدة أسبوع؟", o: ["Nichts essen", "Zu Hause Blutdruck messen", "Im Bett bleiben"], a: 1, e: "«zu Hause eine Woche lang messen»." },
    { q: "Wo bekommt er ein Messgerät?", qa: "أين يحصل على جهاز القياس؟", o: ["Im Jobcenter", "In der Apotheke", "Beim Bäcker"], a: 1, e: "«bekommen Sie in der Apotheke»." },
    { q: "Was ist NICHT gut für den Blutdruck?", qa: "ما الذي ليس جيداً للضغط؟", o: ["Bewegung", "Viel Salz", "Nicht rauchen"], a: 1, e: "«Weniger Salz»." },
    { q: "Wie viele Zigaretten raucht er am Tag?", qa: "كم سيجارة يدخن يومياً؟", t: 1, a: ["zehn", "10", "ungefähr zehn", "zehn zigaretten"], s: "Ungefähr zehn.", e: "«ungefähr zehn Zigaretten am Tag»." }
  ]
},
{
  id: "med12", col: "med", level: 2, topic: "arzt",
  title: "Blutabnahme und Laborwerte", title_ar: "سحب الدم ونتائج المختبر",
  setting_ar: "السيدة عمر جاءت لسحب الدم صباحاً، وبعد أسبوع تسأل عن النتائج.",
  speakers: { A: { name: "Frau Omar", role: "مريضة", g: "f" }, B: { name: "Frau Krüger", role: "مساعدة طبية", g: "f" } },
  lines: [
    ["A", "Guten Morgen, ich habe heute einen Termin zur Blutabnahme.", "صباح الخير، عندي اليوم موعد لسحب الدم."],
    ["B", "Guten Morgen. | Sind Sie nüchtern? | Haben Sie heute schon etwas gegessen oder getrunken?", "صباح الخير. | هل أنت صائمة؟ | هل أكلتِ أو شربتِ شيئاً اليوم؟"],
    ["A", "Nur Wasser, so wie man mir gesagt hat.", "ماء فقط، كما قيل لي."],
    ["B", "Sehr gut. | Bitte machen Sie den linken Arm frei und machen Sie eine Faust.", "ممتاز. | من فضلك اكشفي الذراع اليسرى واقبضي يدك."],
    ["A", "Ich muss ehrlich sagen, ich habe ein bisschen Angst vor Spritzen.", "يجب أن أقول بصراحة، أخاف قليلاً من الإبر."],
    ["B", "Das sagen viele. | Schauen Sie einfach weg, es piekst nur kurz.", "كثيرون يقولون ذلك. | انظري بعيداً فقط، إنها وخزة قصيرة."],
    ["A", "Wann bekomme ich die Ergebnisse?", "متى أحصل على النتائج؟"],
    ["B", "In etwa einer Woche. | Rufen Sie dann bitte an oder machen Sie einen Termin zur Besprechung.", "بعد أسبوع تقريباً. | اتصلي عندها أو احجزي موعداً لمناقشتها."],
    ["A", "Und wenn etwas nicht in Ordnung ist?", "وإذا كان هناك شيء غير سليم؟"],
    ["B", "Dann meldet sich die Praxis bei Ihnen. | So, fertig. | Drücken Sie bitte zwei Minuten auf das Pflaster.", "عندها تتصل بك العيادة. | هكذا، انتهينا. | اضغطي من فضلك دقيقتين على اللاصق."],
    ["A", "Das ging ja schnell. | Danke schön!", "كان ذلك سريعاً. | شكراً جزيلاً!"]
  ],
  phrases: [
    ["einen Termin zur Blutabnahme", "موعد لسحب الدم"],
    ["Sind Sie nüchtern?", "هل أنت صائمة (بلا أكل)؟"],
    ["machen Sie den Arm frei", "اكشفي الذراع"],
    ["eine Faust machen", "قبض اليد"],
    ["Angst vor Spritzen", "الخوف من الإبر"],
    ["es piekst nur kurz", "وخزة قصيرة فقط"],
    ["einen Termin zur Besprechung", "موعد لمناقشة النتائج"],
    ["Dann meldet sich die Praxis bei Ihnen", "عندها تتصل بك العيادة"]
  ],
  vocab: [
    ["die Blutabnahme, -n", "سحب الدم"],
    ["nüchtern", "صائم (دون أكل قبل الفحص)"],
    ["die Faust, Fäuste", "قبضة اليد"],
    ["die Spritze, -n", "الإبرة / الحقنة"],
    ["pieksen", "يخز"],
    ["das Ergebnis, -se", "النتيجة"],
    ["das Pflaster, -", "اللاصق الطبي"]
  ],
  tip: "«nüchtern» عند الطبيب تعني: لا أكل ولا قهوة قبل الفحص، الماء غالباً مسموح. اسأل دائماً: «Darf ich vorher Wasser trinken?» (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was hat Frau Omar heute getrunken?", qa: "ماذا شربت اليوم؟", o: ["Kaffee", "Nur Wasser", "Tee mit Zucker"], a: 1, e: "«Nur Wasser»." },
    { q: "Wovor hat sie Angst?", qa: "ممّ تخاف؟", o: ["Vor dem Arzt", "Vor Spritzen", "Vor Hunden"], a: 1, e: "«ich habe … Angst vor Spritzen»." },
    { q: "Wann kommen die Ergebnisse?", qa: "متى تأتي النتائج؟", o: ["Morgen", "In etwa einer Woche", "In einem Monat"], a: 1, e: "«In etwa einer Woche»." },
    { q: "Was bedeutet „nüchtern“ hier?", qa: "ما معنى nüchtern هنا؟", o: ["دون أكل", "دون نوم", "دون دواء"], a: 0, e: "قبل فحص الدم: لا تأكل." },
    { q: "Wie lange soll sie auf das Pflaster drücken?", qa: "كم دقيقة تضغط على اللاصق؟", t: 1, a: ["zwei minuten", "2 minuten", "zwei"], s: "Zwei Minuten.", e: "«Drücken Sie bitte zwei Minuten auf das Pflaster»." }
  ]
},
{
  id: "med13", col: "med", level: 3, topic: "arzt",
  title: "Diabetes-Kontrolle", title_ar: "فحص دوري للسكري",
  setting_ar: "السيد منصور مصاب بالسكري من النوع الثاني، ويأتي إلى الفحص الدوري كل ثلاثة أشهر.",
  speakers: { A: { name: "Dr. Neumann", role: "طبيب العائلة", g: "m" }, B: { name: "Herr Mansour", role: "مريض سكري", g: "m" } },
  lines: [
    ["A", "Herr Mansour, Ihr Langzeitzucker ist leider etwas gestiegen.", "سيد منصور، السكر التراكمي عندك ارتفع قليلاً للأسف."],
    ["B", "Ja, das habe ich befürchtet. | In den letzten Wochen hatte ich viel Stress und habe unregelmäßig gegessen.", "نعم، كنت أخشى ذلك. | في الأسابيع الأخيرة كان عندي ضغط كثير وأكلت بشكل غير منتظم."],
    ["A", "Nehmen Sie Ihre Tabletten regelmäßig?", "هل تأخذ حبوبك بانتظام؟"],
    ["B", "Meistens schon. | Ehrlich gesagt vergesse ich die Abendtablette manchmal.", "في الغالب نعم. | بصراحة، أنسى حبة المساء أحياناً."],
    ["A", "Danke für Ihre Ehrlichkeit. | Vielleicht hilft ein Wecker im Handy.", "شكراً لصراحتك. | ربما يساعدك منبّه في الهاتف."],
    ["B", "Gute Idee. | Muss ich jetzt Insulin spritzen?", "فكرة جيدة. | هل يجب أن أحقن الإنسولين الآن؟"],
    ["A", "Nein, im Moment nicht. | Wir versuchen es zuerst mit regelmäßiger Einnahme und etwas mehr Bewegung.", "لا، ليس الآن. | سنحاول أولاً بأخذ الدواء بانتظام وبحركة أكثر قليلاً."],
    ["B", "Was genau meinen Sie mit Bewegung? | Ich arbeite den ganzen Tag.", "ماذا تقصد بالحركة بالضبط؟ | أنا أعمل طوال اليوم."],
    ["A", "Schon dreißig Minuten zügiges Gehen am Tag helfen. | Zum Beispiel eine Haltestelle früher aussteigen.", "حتى ثلاثون دقيقة من المشي السريع يومياً تساعد. | مثلاً أن تنزل قبل محطة واحدة."],
    ["B", "Das kann ich machen. | Soll ich auch zum Augenarzt gehen?", "أستطيع ذلك. | هل يجب أن أذهب أيضاً إلى طبيب العيون؟"],
    ["A", "Ja, Diabetiker sollten die Augen regelmäßig kontrollieren lassen. | Und zeigen Sie mir bitte noch Ihre Füße.", "نعم، يجب على مرضى السكري فحص أعينهم بانتظام. | وأرني من فضلك قدميك أيضاً."]
  ],
  phrases: [
    ["Der Langzeitzucker ist gestiegen", "السكر التراكمي ارتفع"],
    ["Das habe ich befürchtet", "كنت أخشى ذلك"],
    ["unregelmäßig gegessen", "أكل بشكل غير منتظم"],
    ["Ehrlich gesagt", "بصراحة"],
    ["Danke für Ihre Ehrlichkeit", "شكراً لصراحتك"],
    ["Insulin spritzen", "حقن الإنسولين"],
    ["eine Haltestelle früher aussteigen", "النزول قبل محطة واحدة"],
    ["regelmäßig kontrollieren lassen", "إجراء فحص منتظم"]
  ],
  vocab: [
    ["der Diabetes", "السكري"],
    ["der Langzeitzucker (HbA1c)", "السكر التراكمي"],
    ["befürchten", "يخشى"],
    ["die Einnahme", "تناول (الدواء)"],
    ["zügig", "سريع / بخطى سريعة"],
    ["der Diabetiker, -", "مريض السكري"],
    ["das Insulin", "الإنسولين"]
  ],
  tip: "الصراحة مع الطبيب مهمة: «Ehrlich gesagt vergesse ich manchmal …». الطبيب في ألمانيا لا يلومك عادة، بل يبحث معك عن حل. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was ist gestiegen?", qa: "ما الذي ارتفع؟", o: ["Der Blutdruck", "Der Langzeitzucker", "Das Gewicht"], a: 1, e: "«Ihr Langzeitzucker ist … gestiegen»." },
    { q: "Welche Tablette vergisst er manchmal?", qa: "أي حبة ينساها أحياناً؟", o: ["Die Morgentablette", "Die Abendtablette", "Keine"], a: 1, e: "«vergesse ich die Abendtablette manchmal»." },
    { q: "Was schlägt der Arzt als Erinnerung vor?", qa: "ماذا يقترح الطبيب للتذكير؟", o: ["Einen Wecker im Handy", "Einen Zettel im Auto", "Seine Frau"], a: 0, e: "«Vielleicht hilft ein Wecker im Handy»." },
    { q: "Was bedeutet „zügiges Gehen“?", qa: "ما معنى zügiges Gehen؟", o: ["المشي البطيء", "المشي السريع", "الجري"], a: 1, e: "zügig = بسرعة." },
    { q: "Zu welchem Facharzt soll er auch gehen? (zum …)", qa: "إلى أي طبيب مختص يذهب أيضاً؟", t: 1, a: ["augenarzt", "zum augenarzt"], s: "Zum Augenarzt.", e: "مرضى السكري يفحصون العيون بانتظام." }
  ]
},
{
  id: "med14", col: "med", level: 1, topic: "arzt",
  title: "Impfung", title_ar: "التطعيم",
  setting_ar: "السيدة سعيد تسأل طبيبة العائلة عن التطعيمات التي تحتاجها.",
  speakers: { A: { name: "Frau Said", role: "مريضة", g: "f" }, B: { name: "Dr. Weber", role: "طبيبة العائلة", g: "f" } },
  lines: [
    ["A", "Frau Doktor, ich habe noch eine Frage zu Impfungen. | Brauche ich eine Grippeimpfung?", "دكتورة، عندي سؤال آخر عن التطعيمات. | هل أحتاج لقاح الإنفلونزا؟"],
    ["B", "Haben Sie Ihren Impfpass dabei? | Dann schaue ich gleich nach.", "هل معك دفتر التطعيم؟ | عندها أنظر فوراً."],
    ["A", "Ja, hier. | Den habe ich aus meinem Heimatland mitgebracht, aber er ist auf Arabisch.", "نعم، تفضّلي. | أحضرته من بلدي، لكنه بالعربية."],
    ["B", "Kein Problem, die Namen der Impfstoffe kann ich meistens lesen. | Ihre Tetanusimpfung ist schon über zehn Jahre alt.", "لا مشكلة، أسماء اللقاحات أستطيع قراءتها غالباً. | لقاح الكزاز عندك مر عليه أكثر من عشر سنوات."],
    ["A", "Muss ich die auffrischen?", "هل يجب أن أجدّده؟"],
    ["B", "Ja, das empfehle ich. | Wir können das heute gleich machen.", "نعم، أنصح بذلك. | يمكننا أن نفعل ذلك اليوم مباشرة."],
    ["A", "Hat die Impfung Nebenwirkungen?", "هل للقاح آثار جانبية؟"],
    ["B", "Der Arm kann ein, zwei Tage wehtun oder etwas rot werden. | Das ist normal.", "قد يؤلم الذراع يوماً أو يومين أو يحمرّ قليلاً. | هذا طبيعي."],
    ["A", "Und die Grippeimpfung?", "ولقاح الإنفلونزا؟"],
    ["B", "Die gibt es jeden Herbst. | Für Sie ist sie nicht unbedingt nötig, aber Sie können sie gern bekommen.", "يُعطى كل خريف. | ليس ضرورياً لكِ بالضرورة، لكن يمكنك أخذه إن أردتِ."],
    ["A", "Dann mache ich heute Tetanus und überlege mir die Grippeimpfung noch.", "إذن آخذ اليوم لقاح الكزاز وأفكر بعد في لقاح الإنفلونزا."]
  ],
  phrases: [
    ["eine Frage zu Impfungen", "سؤال عن التطعيمات"],
    ["Haben Sie Ihren Impfpass dabei?", "هل معك دفتر التطعيم؟"],
    ["Dann schaue ich gleich nach", "عندها أتحقق فوراً"],
    ["die Impfung auffrischen", "تجديد اللقاح (جرعة منشطة)"],
    ["Das empfehle ich", "أنصح بذلك"],
    ["Hat die Impfung Nebenwirkungen?", "هل للقاح آثار جانبية؟"],
    ["nicht unbedingt nötig", "ليس ضرورياً بالضرورة"],
    ["Ich überlege mir das noch", "سأفكر في ذلك بعد"]
  ],
  vocab: [
    ["die Impfung, -en", "التطعيم / اللقاح"],
    ["der Impfpass, -pässe", "دفتر التطعيم"],
    ["der Impfstoff, -e", "مادة اللقاح"],
    ["der Tetanus", "الكزاز"],
    ["auffrischen", "يجدّد / ينشّط"],
    ["die Nebenwirkung, -en", "الأثر الجانبي"]
  ],
  tip: "احتفظ بدفتر التطعيم (Impfpass) الأصفر دائماً. وإذا لم يكن معك، اطلب من الطبيب أن يصدر لك واحداً جديداً: «Können Sie mir einen neuen Impfpass ausstellen?» (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was hat Frau Said mitgebracht?", qa: "ماذا أحضرت معها؟", o: ["Ihren Pass", "Ihren Impfpass", "Ein Rezept"], a: 1, e: "«Haben Sie Ihren Impfpass dabei?» – «Ja, hier»." },
    { q: "Welche Impfung bekommt sie heute?", qa: "أي لقاح تأخذ اليوم؟", o: ["Grippe", "Tetanus", "Keine"], a: 1, e: "«Dann mache ich heute Tetanus»." },
    { q: "Welche Nebenwirkung ist normal?", qa: "أي أثر جانبي طبيعي؟", o: ["Hohes Fieber eine Woche", "Der Arm tut ein, zwei Tage weh", "Kopfschmerzen ein Monat"], a: 1, e: "«Der Arm kann ein, zwei Tage wehtun»." },
    { q: "Was bedeutet „auffrischen“?", qa: "ما معنى auffrischen؟", o: ["يجدّد", "يغسل", "يلغي"], a: 0, e: "تجديد اللقاح بجرعة جديدة." },
    { q: "Wann gibt es die Grippeimpfung? (jeden …)", qa: "متى يُعطى لقاح الإنفلونزا؟", t: 1, a: ["herbst", "jeden herbst", "im herbst"], s: "Jeden Herbst.", e: "der Herbst = الخريف." }
  ]
},
{
  id: "med15", col: "med", level: 1, topic: "arzt",
  title: "Neu in der Praxis: Anmeldung", title_ar: "مريض جديد: التسجيل في العيادة",
  setting_ar: "السيد يوسف انتقل إلى فيزل ويريد أن يسجّل كمريض جديد عند طبيب عائلة.",
  speakers: { A: { name: "Herr Youssef", role: "مريض جديد", g: "m" }, B: { name: "Frau Lange", role: "موظفة الاستقبال", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ich bin neu in Wesel und suche einen Hausarzt. | Nehmen Sie noch neue Patienten auf?", "نهارك سعيد. | أنا جديد في فيزل وأبحث عن طبيب عائلة. | هل ما زلتم تقبلون مرضى جدداً؟"],
    ["B", "Ja, im Moment noch. | Bei welcher Krankenkasse sind Sie versichert?", "نعم، حالياً ما زلنا. | لدى أي شركة تأمين صحي أنت مؤمَّن؟"],
    ["A", "Bei der AOK. | Hier ist meine Karte.", "لدى AOK. | هذه بطاقتي."],
    ["B", "Danke. | Bitte füllen Sie diesen Fragebogen aus: Adresse, Telefonnummer, Vorerkrankungen und Medikamente.", "شكراً. | من فضلك املأ هذا الاستبيان: العنوان، ورقم الهاتف، والأمراض السابقة، والأدوية."],
    ["A", "Was bedeutet „Vorerkrankungen“?", "ماذا تعني «Vorerkrankungen»؟"],
    ["B", "Das sind Krankheiten, die Sie schon hatten oder haben, zum Beispiel Asthma oder Diabetes.", "هي أمراض كانت عندك أو عندك الآن، مثلاً الربو أو السكري."],
    ["A", "Ah, verstehe. | Ich habe keine. | Nur eine Allergie gegen Penicillin.", "آه، فهمت. | ليس عندي شيء. | فقط حساسية من البنسلين."],
    ["B", "Das ist sehr wichtig, schreiben Sie das bitte unbedingt auf.", "هذا مهم جداً، اكتب ذلك بالتأكيد من فضلك."],
    ["A", "Mache ich. | Wie sind Ihre Sprechzeiten?", "سأفعل. | ما هي أوقات الدوام عندكم؟"],
    ["B", "Montag bis Freitag von acht bis zwölf, Montag und Donnerstag auch nachmittags. | Termine machen Sie am besten telefonisch oder online.", "من الإثنين إلى الجمعة من الثامنة حتى الثانية عشرة، والإثنين والخميس بعد الظهر أيضاً. | الأفضل أن تحجز المواعيد هاتفياً أو عبر الإنترنت."],
    ["A", "Super, vielen Dank.", "ممتاز، شكراً جزيلاً."]
  ],
  phrases: [
    ["Nehmen Sie noch neue Patienten auf?", "هل ما زلتم تقبلون مرضى جدداً؟"],
    ["Bei welcher Krankenkasse sind Sie versichert?", "لدى أي شركة تأمين أنت مؤمَّن؟"],
    ["einen Fragebogen ausfüllen", "ملء استبيان"],
    ["eine Allergie gegen Penicillin", "حساسية من البنسلين"],
    ["schreiben Sie das unbedingt auf", "اكتب ذلك بالتأكيد"],
    ["Wie sind Ihre Sprechzeiten?", "ما هي أوقات الدوام؟"],
    ["Termine telefonisch oder online", "المواعيد هاتفياً أو عبر الإنترنت"]
  ],
  vocab: [
    ["der Hausarzt, -ärzte", "طبيب العائلة"],
    ["die Krankenkasse, -n", "شركة التأمين الصحي"],
    ["versichert", "مؤمَّن عليه"],
    ["der Fragebogen, -", "الاستبيان / الاستمارة"],
    ["die Vorerkrankung, -en", "مرض سابق / مزمن"],
    ["die Allergie, -n", "الحساسية"],
    ["die Sprechzeiten (Pl.)", "أوقات استقبال المرضى"]
  ],
  tip: "بعض العيادات لا تقبل مرضى جدداً («Aufnahmestopp»). اسأل بأدب: «Nehmen Sie noch neue Patienten auf?». وإن لم تجد طبيباً، تساعد شركة التأمين أو الرقم 116 117. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was sucht Herr Youssef?", qa: "عمّ يبحث السيد يوسف؟", o: ["Einen Zahnarzt", "Einen Hausarzt", "Eine Apotheke"], a: 1, e: "«suche einen Hausarzt»." },
    { q: "Was sind „Vorerkrankungen“?", qa: "ما هي Vorerkrankungen؟", o: ["Neue Termine", "Krankheiten, die man schon hatte oder hat", "Medikamente aus der Apotheke"], a: 1, e: "الموظفة شرحت ذلك بأمثلة: Asthma, Diabetes." },
    { q: "Wogegen ist er allergisch?", qa: "ممّ عنده حساسية؟", o: ["Gegen Nüsse", "Gegen Penicillin", "Gegen Katzen"], a: 1, e: "«eine Allergie gegen Penicillin»." },
    { q: "Wann hat die Praxis nachmittags auf?", qa: "متى تفتح العيادة بعد الظهر؟", o: ["Jeden Tag", "Montag und Donnerstag", "Nie"], a: 1, e: "«Montag und Donnerstag auch nachmittags»." },
    { q: "Bei welcher Krankenkasse ist er versichert?", qa: "لدى أي شركة تأمين هو؟", t: 1, a: ["aok", "bei der aok"], s: "Bei der AOK.", e: "AOK شركة تأمين صحي حكومية كبيرة." }
  ]
},
{
  id: "med16", col: "med", level: 1, topic: "arzt",
  title: "Versichertenkarte vergessen", title_ar: "نسيت بطاقة التأمين",
  setting_ar: "السيد عثمان وصل إلى موعده، لكنه نسي بطاقة التأمين الصحي في البيت.",
  speakers: { A: { name: "Frau Lange", role: "موظفة الاستقبال", g: "f" }, B: { name: "Herr Osman", role: "مريض", g: "m" } },
  lines: [
    ["A", "Guten Morgen. | Darf ich bitte Ihre Versichertenkarte haben?", "صباح الخير. | هل يمكنني أن آخذ بطاقة التأمين من فضلك؟"],
    ["B", "Oh nein, die liegt noch zu Hause auf dem Tisch. | Das tut mir leid.", "أوه لا، ما زالت في البيت على الطاولة. | أنا آسف."],
    ["A", "Das ist nicht so schlimm. | Waren Sie dieses Quartal schon bei uns?", "هذا ليس سيئاً جداً. | هل كنت عندنا في هذا الربع من السنة؟"],
    ["B", "Nein, heute ist das erste Mal in diesem Quartal.", "لا، اليوم أول مرة في هذا الربع."],
    ["A", "Dann brauchen wir die Karte innerhalb von zehn Tagen. | Sonst müssen wir Ihnen die Behandlung privat in Rechnung stellen.", "إذن نحتاج البطاقة خلال عشرة أيام. | وإلا سنضطر إلى أن نرسل لك فاتورة العلاج على حسابك الخاص."],
    ["B", "Ich kann sie heute Nachmittag vorbeibringen. | Geht das?", "أستطيع أن أحضرها اليوم بعد الظهر. | هل هذا ممكن؟"],
    ["A", "Ja, natürlich. | Bis 18 Uhr sind wir da.", "نعم، طبعاً. | نحن هنا حتى الساعة 18."],
    ["B", "Kann ich trotzdem heute zum Arzt?", "هل أستطيع مع ذلك أن أدخل إلى الطبيب اليوم؟"],
    ["A", "Ja, nehmen Sie bitte noch kurz im Wartezimmer Platz. | Sie werden aufgerufen.", "نعم، تفضّل اجلس قليلاً في غرفة الانتظار. | سيتم مناداتك."],
    ["B", "Danke, das ist sehr nett von Ihnen.", "شكراً، هذا لطف كبير منكِ."]
  ],
  phrases: [
    ["Darf ich Ihre Versichertenkarte haben?", "هل يمكنني أن آخذ بطاقة التأمين؟"],
    ["Das ist nicht so schlimm", "ليس سيئاً جداً"],
    ["dieses Quartal", "هذا الربع من السنة"],
    ["innerhalb von zehn Tagen", "خلال عشرة أيام"],
    ["privat in Rechnung stellen", "إرسال فاتورة على الحساب الخاص"],
    ["Ich kann sie vorbeibringen", "أستطيع أن أحضرها"],
    ["nehmen Sie Platz", "تفضّل اجلس"],
    ["Sie werden aufgerufen", "سيتم مناداتك"]
  ],
  vocab: [
    ["die Versichertenkarte, -n", "بطاقة التأمين الصحي"],
    ["das Quartal, -e", "ربع السنة (ثلاثة أشهر)"],
    ["die Behandlung, -en", "العلاج"],
    ["die Rechnung, -en", "الفاتورة"],
    ["vorbeibringen", "يحضر (شيئاً إلى مكان ما)"],
    ["aufrufen", "ينادي (باسم)"]
  ],
  tip: "في العيادات الألمانية تُقرأ البطاقة مرة كل ربع سنة (Quartal). القاعدة الدقيقة للمهلة قد تختلف من عيادة لأخرى، فاسأل: «Bis wann muss ich die Karte bringen?» (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wo ist die Karte von Herrn Osman?", qa: "أين بطاقة السيد عثمان؟", o: ["Im Auto", "Zu Hause auf dem Tisch", "Verloren"], a: 1, e: "«die liegt noch zu Hause auf dem Tisch»." },
    { q: "Was passiert, wenn er die Karte nicht bringt?", qa: "ماذا يحدث إن لم يحضر البطاقة؟", o: ["Nichts", "Er bekommt eine private Rechnung", "Er muss zur Polizei"], a: 1, e: "«privat in Rechnung stellen»." },
    { q: "Darf er heute zum Arzt?", qa: "هل يُسمح له بالدخول اليوم؟", o: ["Ja", "Nein", "Nur morgen"], a: 0, e: "«Ja, nehmen Sie bitte noch kurz im Wartezimmer Platz»." },
    { q: "Was bedeutet „Quartal“?", qa: "ما معنى Quartal؟", o: ["أسبوع", "ثلاثة أشهر", "سنة"], a: 1, e: "das Quartal = ربع سنة." },
    { q: "Bis wie viel Uhr ist die Praxis heute da?", qa: "حتى أي ساعة العيادة مفتوحة اليوم؟", t: 1, a: ["18", "18 uhr", "bis 18 uhr", "achtzehn uhr"], s: "Bis 18 Uhr.", e: "«Bis 18 Uhr sind wir da»." }
  ]
},
{
  id: "med17", col: "med", level: 1, topic: "arzt",
  title: "Zahnschmerzen", title_ar: "ألم الأسنان",
  setting_ar: "السيد جابر عنده ألم شديد في الأسنان ويتصل بعيادة الأسنان صباحاً.",
  speakers: { A: { name: "Herr Jaber", role: "مريض", g: "m" }, B: { name: "Frau Peters", role: "موظفة في عيادة الأسنان", g: "f" } },
  lines: [
    ["A", "Guten Morgen, ich habe seit gestern starke Zahnschmerzen. | Kann ich heute noch kommen?", "صباح الخير، عندي منذ أمس ألم شديد في الأسنان. | هل أستطيع المجيء اليوم؟"],
    ["B", "Ist es ein Notfall? | Ist Ihre Wange geschwollen?", "هل هي حالة طارئة؟ | هل خدك منتفخ؟"],
    ["A", "Ja, ein bisschen, auf der rechten Seite. | Ich konnte die ganze Nacht nicht schlafen.", "نعم، قليلاً، في الجهة اليمنى. | لم أستطع النوم طوال الليل."],
    ["B", "Dann kommen Sie bitte zur Schmerzsprechstunde um 8:30 Uhr. | Sie müssen eventuell etwas warten.", "إذن تعال من فضلك إلى ساعة الألم الطارئ الساعة 8:30. | قد تضطر للانتظار قليلاً."],
    ["A", "Kein Problem. | Soll ich vorher eine Tablette nehmen?", "لا مشكلة. | هل آخذ حبة قبل ذلك؟"],
    ["B", "Das dürfen Sie, aber sagen Sie dem Zahnarzt bitte, was Sie genommen haben.", "يُسمح لك، لكن أخبر طبيب الأسنان من فضلك بما أخذت."],
    ["A", "Mache ich. | Tut es weh, wenn er den Zahn behandelt?", "سأفعل. | هل يؤلم عندما يعالج السن؟"],
    ["B", "Sie bekommen vorher eine Betäubung. | Dann spüren Sie fast nichts.", "ستحصل قبلها على تخدير. | عندها لا تشعر بشيء تقريباً."],
    ["A", "Gut zu wissen. | Ich bin ein bisschen nervös.", "جيد أن أعرف ذلك. | أنا متوتر قليلاً."],
    ["B", "Das verstehe ich. | Bringen Sie bitte Ihre Karte mit, bis gleich!", "أفهم ذلك. | أحضر بطاقتك من فضلك، أراك بعد قليل!"]
  ],
  phrases: [
    ["seit gestern starke Zahnschmerzen", "ألم أسنان شديد منذ أمس"],
    ["Kann ich heute noch kommen?", "هل أستطيع المجيء اليوم؟"],
    ["Ist Ihre Wange geschwollen?", "هل خدك منتفخ؟"],
    ["die ganze Nacht nicht schlafen", "عدم النوم طوال الليل"],
    ["zur Schmerzsprechstunde", "إلى ساعة استقبال حالات الألم"],
    ["Sie bekommen eine Betäubung", "ستحصل على تخدير"],
    ["Gut zu wissen", "جيد أن أعرف"],
    ["bis gleich", "أراك بعد قليل"]
  ],
  vocab: [
    ["der Zahn, Zähne", "السن"],
    ["der Zahnarzt, -ärzte", "طبيب الأسنان"],
    ["der Notfall, -fälle", "الحالة الطارئة"],
    ["die Wange, -n", "الخد"],
    ["geschwollen", "منتفخ / متورم"],
    ["die Betäubung", "التخدير"],
    ["nervös", "متوتر"]
  ],
  tip: "كثير من عيادات الأسنان عندها «Schmerzsprechstunde» صباحاً لحالات الألم دون موعد. في عطلة نهاية الأسبوع ابحث عن «zahnärztlicher Notdienst» في منطقتك. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was ist bei Herrn Jaber geschwollen?", qa: "ما المنتفخ عند السيد جابر؟", o: ["Das Auge", "Die Wange", "Der Fuß"], a: 1, e: "«Ist Ihre Wange geschwollen?» – «Ja, ein bisschen»." },
    { q: "Wann soll er kommen?", qa: "متى يأتي؟", o: ["Morgen", "Heute um 8:30 Uhr", "Nächste Woche"], a: 1, e: "«zur Schmerzsprechstunde um 8:30 Uhr»." },
    { q: "Warum spürt er bei der Behandlung fast nichts?", qa: "لماذا لا يشعر بشيء تقريباً؟", o: ["Er schläft", "Er bekommt eine Betäubung", "Der Zahn ist tot"], a: 1, e: "«Sie bekommen vorher eine Betäubung»." },
    { q: "Was bedeutet „bis gleich“?", qa: "ما معنى bis gleich؟", o: ["إلى الغد", "أراك بعد قليل", "إلى الأبد"], a: 1, e: "bis gleich = إلى اللقاء بعد وقت قصير." },
    { q: "Auf welcher Seite ist die Wange geschwollen?", qa: "في أي جهة الخد منتفخ؟", t: 1, a: ["rechts", "rechte seite", "auf der rechten seite", "rechten"], s: "Auf der rechten Seite.", e: "rechts = يمين." }
  ]
},
{
  id: "med18", col: "med", level: 2, topic: "arzt",
  title: "Zahnreinigung und Kosten", title_ar: "تنظيف الأسنان والتكاليف",
  setting_ar: "بعد الفحص الدوري يقترح طبيب الأسنان تنظيفاً احترافياً، والسيدة كريم تسأل عن التكاليف.",
  speakers: { A: { name: "Dr. Lehmann", role: "طبيب الأسنان", g: "m" }, B: { name: "Frau Karim", role: "مريضة", g: "f" } },
  lines: [
    ["A", "Ihre Zähne sehen insgesamt gut aus, Frau Karim. | Ich sehe aber etwas Zahnstein und Ihr Zahnfleisch blutet leicht.", "أسنانك تبدو جيدة عموماً يا سيدة كريم. | لكنني أرى بعض الجير، ولثّتك تنزف قليلاً."],
    ["B", "Ja, beim Zähneputzen blutet es manchmal. | Ist das gefährlich?", "نعم، أحياناً تنزف عند تنظيف الأسنان. | هل هذا خطير؟"],
    ["A", "Es ist ein Zeichen für eine leichte Entzündung. | Den Zahnstein entferne ich heute.", "هذه علامة على التهاب خفيف. | سأزيل الجير اليوم."],
    ["B", "Kostet das etwas?", "هل يكلف ذلك شيئاً؟"],
    ["A", "Die normale Zahnsteinentfernung zahlt die Krankenkasse. | Ich empfehle Ihnen aber zusätzlich eine professionelle Zahnreinigung.", "إزالة الجير العادية تدفعها شركة التأمين. | لكنني أنصحك إضافة إلى ذلك بتنظيف احترافي للأسنان."],
    ["B", "Und die müsste ich selbst bezahlen?", "وهذا يجب أن أدفعه بنفسي؟"],
    ["A", "Meistens ja, oder teilweise. | Manche Krankenkassen geben einen Zuschuss. | Fragen Sie am besten bei Ihrer Kasse nach.", "غالباً نعم، أو جزئياً. | بعض شركات التأمين تعطي دعماً مالياً. | الأفضل أن تسألي شركة التأمين."],
    ["B", "Können Sie mir einen Kostenvoranschlag geben?", "هل يمكنك أن تعطيني تقديراً مسبقاً للتكاليف؟"],
    ["A", "Natürlich, den bekommen Sie vorne am Empfang. | Und benutzen Sie bitte jeden Abend Zahnseide.", "طبعاً، تحصلين عليه في الأمام عند الاستقبال. | واستعملي من فضلك خيط الأسنان كل مساء."],
    ["B", "Ehrlich gesagt mache ich das fast nie.", "بصراحة لا أفعل ذلك تقريباً أبداً."],
    ["A", "Dann ist jetzt ein guter Zeitpunkt, damit anzufangen.", "إذن الآن وقت مناسب للبدء بذلك."]
  ],
  phrases: [
    ["Die Zähne sehen gut aus", "الأسنان تبدو جيدة"],
    ["Das Zahnfleisch blutet", "اللثة تنزف"],
    ["ein Zeichen für eine Entzündung", "علامة على التهاب"],
    ["Kostet das etwas?", "هل يكلف ذلك شيئاً؟"],
    ["Die Krankenkasse zahlt das", "شركة التأمين تدفع ذلك"],
    ["selbst bezahlen", "الدفع على الحساب الخاص"],
    ["einen Zuschuss geben", "إعطاء دعم مالي"],
    ["Fragen Sie bei Ihrer Kasse nach", "اسألي شركة التأمين"],
    ["ein guter Zeitpunkt", "وقت مناسب"]
  ],
  vocab: [
    ["der Zahnstein", "جير الأسنان"],
    ["das Zahnfleisch", "اللثة"],
    ["die Entzündung, -en", "الالتهاب"],
    ["die Zahnreinigung, -en", "تنظيف الأسنان"],
    ["der Zuschuss, Zuschüsse", "الدعم المالي / المساهمة"],
    ["der Kostenvoranschlag, -schläge", "التقدير المسبق للتكاليف"],
    ["die Zahnseide", "خيط الأسنان"]
  ],
  tip: "قبل أي علاج قد تدفع جزءاً منه، اسأل: «Was kostet das?» و«Zahlt das die Krankenkasse?» واطلب «Kostenvoranschlag» مكتوباً. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was blutet bei Frau Karim?", qa: "ما الذي ينزف؟", o: ["Die Nase", "Das Zahnfleisch", "Die Lippe"], a: 1, e: "«Ihr Zahnfleisch blutet leicht»." },
    { q: "Was zahlt die Krankenkasse?", qa: "ماذا تدفع شركة التأمين؟", o: ["Die normale Zahnsteinentfernung", "Alles", "Nichts"], a: 0, e: "«Die normale Zahnsteinentfernung zahlt die Krankenkasse»." },
    { q: "Was ist ein „Kostenvoranschlag“?", qa: "ما هو Kostenvoranschlag؟", o: ["فاتورة نهائية", "تقدير مسبق للتكاليف", "وصفة دواء"], a: 1, e: "يُعطى قبل العلاج." },
    { q: "Was soll sie jeden Abend benutzen?", qa: "ماذا تستعمل كل مساء؟", o: ["Mundwasser", "Zahnseide", "Kaugummi"], a: 1, e: "«benutzen Sie bitte jeden Abend Zahnseide»." },
    { q: "Wo bekommt sie den Kostenvoranschlag? (am …)", qa: "أين تحصل على التقدير؟", t: 1, a: ["empfang", "am empfang", "vorne am empfang"], s: "Am Empfang.", e: "der Empfang = الاستقبال." }
  ]
},
{
  id: "med19", col: "med", level: 1, topic: "arzt",
  title: "Beim Kinderarzt: Fieber", title_ar: "عند طبيب الأطفال: حرارة",
  setting_ar: "السيدة رحمن مع ابنها آدم (4 سنوات) عند طبيبة الأطفال لأنه محموم منذ يومين.",
  speakers: { A: { name: "Dr. Schmitt", role: "طبيبة الأطفال", g: "f" }, B: { name: "Frau Rahman", role: "أم آدم", g: "f" } },
  lines: [
    ["A", "Hallo Adam! | Frau Rahman, was ist denn los mit ihm?", "أهلاً آدم! | سيدة رحمن، ما به؟"],
    ["B", "Er hat seit zwei Tagen Fieber, bis 39,5. | Er isst kaum und ist sehr müde.", "عنده حرارة منذ يومين، تصل إلى 39.5. | بالكاد يأكل ومتعب جداً."],
    ["A", "Trinkt er genug? | Hat er nasse Windeln oder geht er normal auf die Toilette?", "هل يشرب بما يكفي؟ | هل حفاضه مبلل أو يذهب إلى الحمام بشكل طبيعي؟"],
    ["B", "Er trinkt, aber weniger als sonst. | Auf die Toilette geht er noch.", "يشرب، لكن أقل من العادة. | ما زال يذهب إلى الحمام."],
    ["A", "Hat er über Ohrenschmerzen geklagt?", "هل اشتكى من ألم في الأذن؟"],
    ["B", "Ja, heute Nacht hat er geweint und sich ans rechte Ohr gefasst.", "نعم، الليلة بكى ولمس أذنه اليمنى."],
    ["A", "Ich schaue mal ins Ohr. | Adam, ganz still halten, das dauert nur eine Sekunde.", "سأنظر في الأذن. | آدم، ابقَ ساكناً تماماً، هذا يستغرق ثانية فقط."],
    ["A", "Das Trommelfell ist gerötet. | Er hat eine Mittelohrentzündung.", "طبلة الأذن محمرّة. | عنده التهاب في الأذن الوسطى."],
    ["B", "Braucht er ein Antibiotikum?", "هل يحتاج مضاداً حيوياً؟"],
    ["A", "Zuerst geben wir Fiebersaft und Nasentropfen. | Wenn es in zwei Tagen nicht besser ist, kommen Sie wieder, dann entscheiden wir neu.", "في البداية نعطيه شراب خافض للحرارة وقطرات أنف. | إذا لم يتحسن خلال يومين، عودي، وعندها نقرر من جديد."],
    ["B", "Und kann er morgen in die Kita?", "وهل يستطيع الذهاب غداً إلى الروضة؟"],
    ["A", "Nein, erst wenn er einen Tag fieberfrei ist.", "لا، فقط عندما يبقى يوماً كاملاً بلا حرارة."]
  ],
  phrases: [
    ["Was ist denn los mit ihm?", "ما به؟"],
    ["Er isst kaum", "بالكاد يأكل"],
    ["weniger als sonst", "أقل من العادة"],
    ["über Ohrenschmerzen klagen", "يشتكي من ألم الأذن"],
    ["ganz still halten", "البقاء ساكناً تماماً"],
    ["Das Trommelfell ist gerötet", "طبلة الأذن محمرّة"],
    ["dann entscheiden wir neu", "عندها نقرر من جديد"],
    ["einen Tag fieberfrei", "يوماً كاملاً بلا حرارة"]
  ],
  vocab: [
    ["der Kinderarzt / die Kinderärztin", "طبيب / طبيبة الأطفال"],
    ["die Windel, -n", "الحفاض"],
    ["klagen über", "يشتكي من"],
    ["das Trommelfell", "طبلة الأذن"],
    ["die Mittelohrentzündung", "التهاب الأذن الوسطى"],
    ["der Fiebersaft", "شراب خافض للحرارة"],
    ["die Kita, -s", "الروضة / الحضانة"]
  ],
  tip: "عند طبيب الأطفال تتحدث أنت عن الطفل: «Er hat …» / «Sie hat …». جهّز: منذ متى؟ كم الحرارة؟ هل يشرب؟ هل يأكل؟ ماذا أعطيته من دواء؟ (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Seit wann hat Adam Fieber?", qa: "منذ متى عنده حرارة؟", o: ["Seit heute", "Seit zwei Tagen", "Seit einer Woche"], a: 1, e: "«seit zwei Tagen Fieber»." },
    { q: "Was hat Adam?", qa: "ماذا عند آدم؟", o: ["Eine Erkältung ohne Probleme", "Eine Mittelohrentzündung", "Zahnschmerzen"], a: 1, e: "«Er hat eine Mittelohrentzündung»." },
    { q: "Was bekommt Adam zuerst?", qa: "ماذا يأخذ في البداية؟", o: ["Fiebersaft und Nasentropfen", "Sofort Antibiotikum", "Nichts"], a: 0, e: "ثم يقرر الطبيب بعد يومين." },
    { q: "Wann darf er wieder in die Kita?", qa: "متى يعود إلى الروضة؟", o: ["Morgen", "Wenn er einen Tag fieberfrei ist", "Nach einem Monat"], a: 1, e: "«erst wenn er einen Tag fieberfrei ist»." },
    { q: "An welches Ohr hat Adam sich gefasst?", qa: "أي أذن لمسها؟", t: 1, a: ["rechte", "rechts", "das rechte ohr", "rechte ohr"], s: "Ans rechte Ohr.", e: "rechts = يمين." }
  ]
},
{
  id: "med20", col: "med", level: 2, topic: "arzt",
  title: "Vorsorgeuntersuchung beim Kinderarzt", title_ar: "الفحص الوقائي عند طبيب الأطفال",
  setting_ar: "ليلى (سنتان) في فحص الوقاية الدوري (U-Untersuchung). والدها يحضر معها.",
  speakers: { A: { name: "Dr. Schmitt", role: "طبيبة الأطفال", g: "f" }, B: { name: "Herr Darwish", role: "والد ليلى", g: "m" } },
  lines: [
    ["A", "Guten Tag, Herr Darwish. | Heute ist bei Leila die U7, also die Vorsorge mit zwei Jahren. | Haben Sie das gelbe Heft dabei?", "نهارك سعيد يا سيد درويش. | اليوم عند ليلى الفحص U7، أي فحص الوقاية في عمر السنتين. | هل معك الدفتر الأصفر؟"],
    ["B", "Ja, hier ist es. | Und der Impfpass auch.", "نعم، ها هو. | ودفتر التطعيم أيضاً."],
    ["A", "Danke. | Wie viele Wörter spricht Leila schon ungefähr?", "شكراً. | كم كلمة تتكلم ليلى تقريباً؟"],
    ["B", "Auf Arabisch ziemlich viele, auf Deutsch ein paar, zum Beispiel „Ball“ und „Hallo“.", "بالعربية كثيراً، وبالألمانية بعض الكلمات، مثلاً «Ball» و«Hallo»."],
    ["A", "Das ist völlig in Ordnung. | Kinder, die zwei Sprachen lernen, mischen am Anfang oft. | Sprechen Sie zu Hause ruhig weiter Arabisch.", "هذا طبيعي تماماً. | الأطفال الذين يتعلمون لغتين يخلطون غالباً في البداية. | استمروا في التحدث بالعربية في البيت بلا قلق."],
    ["B", "Das beruhigt mich. | Ich hatte Angst, dass sie durcheinanderkommt.", "هذا يطمئنني. | كنت أخاف أن تختلط عليها الأمور."],
    ["A", "Nein, das ist sogar ein Vorteil. | Kann sie schon Treppen steigen und einen Ball werfen?", "لا، بل هذه ميزة. | هل تستطيع صعود الدرج ورمي الكرة؟"],
    ["B", "Ja, beides. | Nur nachts schläft sie noch schlecht.", "نعم، الاثنين. | فقط في الليل ما زالت تنام بشكل سيئ."],
    ["A", "Das ist in diesem Alter häufig. | Ein festes Abendritual kann helfen, zum Beispiel immer dieselbe Geschichte vorlesen.", "هذا شائع في هذا العمر. | روتين ثابت في المساء قد يساعد، مثلاً قراءة نفس القصة دائماً."],
    ["B", "Das probieren wir. | Wann ist die nächste Untersuchung?", "سنجرّب ذلك. | متى الفحص القادم؟"],
    ["A", "Die U7a ist mit etwa drei Jahren. | Am Empfang bekommen Sie eine Erinnerung.", "الـU7a في عمر ثلاث سنوات تقريباً. | ستحصل على تذكير من الاستقبال."]
  ],
  phrases: [
    ["die Vorsorge mit zwei Jahren", "فحص الوقاية في عمر سنتين"],
    ["das gelbe Heft", "الدفتر الأصفر (دفتر فحوص الطفل)"],
    ["Das ist völlig in Ordnung", "هذا طبيعي تماماً"],
    ["Sprechen Sie ruhig weiter Arabisch", "استمروا بالعربية بلا قلق"],
    ["Das beruhigt mich", "هذا يطمئنني"],
    ["Das ist sogar ein Vorteil", "بل هذه ميزة"],
    ["in diesem Alter häufig", "شائع في هذا العمر"],
    ["ein festes Abendritual", "روتين ثابت في المساء"]
  ],
  vocab: [
    ["die Vorsorgeuntersuchung, -en", "الفحص الوقائي"],
    ["das Heft, -e", "الدفتر"],
    ["mischen", "يخلط"],
    ["durcheinanderkommen", "يختلط عليه الأمر"],
    ["der Vorteil, -e", "الميزة / الفائدة"],
    ["Treppen steigen", "يصعد الدرج"],
    ["vorlesen", "يقرأ بصوت عالٍ (لشخص)"]
  ],
  tip: "الفحوص U1 إلى U9 للأطفال مسجلة في «das gelbe Heft». احمله إلى كل فحص. وطبيب الأطفال غالباً يشجع على التحدث بلغة الأم في البيت. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was ist das „gelbe Heft“?", qa: "ما هو الدفتر الأصفر؟", o: ["Ein Schulbuch", "Das Heft für die Vorsorgeuntersuchungen", "Ein Rezept"], a: 1, e: "فيه نتائج الفحوص U." },
    { q: "Was sagt die Ärztin zu zwei Sprachen?", qa: "ماذا تقول الطبيبة عن اللغتين؟", o: ["Nur Deutsch sprechen", "Das ist ein Vorteil", "Das ist gefährlich"], a: 1, e: "«das ist sogar ein Vorteil»." },
    { q: "Welches Problem hat Leila?", qa: "ما مشكلة ليلى؟", o: ["Sie läuft nicht", "Sie schläft nachts schlecht", "Sie isst nicht"], a: 1, e: "«Nur nachts schläft sie noch schlecht»." },
    { q: "Was bedeutet „Das beruhigt mich“?", qa: "ما معنى Das beruhigt mich؟", o: ["هذا يطمئنني", "هذا يغضبني", "هذا يتعبني"], a: 0, e: "beruhigen = يهدّئ / يطمئن." },
    { q: "Wie alt ist Leila? (Zahl)", qa: "كم عمر ليلى؟", t: 1, a: ["zwei", "2", "zwei jahre", "2 jahre"], s: "Zwei Jahre.", e: "«die Vorsorge mit zwei Jahren»." }
  ]
},
{
  id: "med21", col: "med", level: 2, topic: "arzt",
  title: "Bei der Frauenärztin: schwanger?", title_ar: "عند طبيبة النساء: هل أنا حامل؟",
  setting_ar: "السيدة عبد الله تأتي إلى طبيبة النساء بعد اختبار حمل إيجابي في البيت. الحديث محترم وهادئ.",
  speakers: { A: { name: "Dr. Albers", role: "طبيبة نساء", g: "f" }, B: { name: "Frau Abdullah", role: "مريضة", g: "f" } },
  lines: [
    ["A", "Frau Abdullah, Sie haben am Telefon gesagt, dass Ihr Schwangerschaftstest positiv war.", "سيدة عبد الله، قلتِ على الهاتف إن اختبار الحمل كان إيجابياً."],
    ["B", "Ja, vor einer Woche. | Ich möchte sicher sein, dass alles in Ordnung ist.", "نعم، قبل أسبوع. | أريد أن أتأكد أن كل شيء على ما يرام."],
    ["A", "Wann war der erste Tag Ihrer letzten Periode?", "متى كان أول يوم من آخر دورة شهرية؟"],
    ["B", "Ungefähr am 3. Oktober. | Ich habe es mir im Kalender notiert.", "تقريباً في الثالث من أكتوبر. | سجّلته في التقويم."],
    ["A", "Sehr gut. | Ich mache jetzt einen Ultraschall, dann sehen wir mehr.", "ممتاز. | سأعمل الآن تصويراً بالموجات فوق الصوتية، وعندها نرى أكثر."],
    ["A", "Hier sehen Sie das Herz schlagen. | Sie sind in der siebten Woche schwanger.", "هنا ترين القلب ينبض. | أنتِ حامل في الأسبوع السابع."],
    ["B", "Oh, wie schön! | Mir ist aber morgens oft übel. | Ist das normal?", "آه، ما أجمل ذلك! | لكنني أشعر بغثيان كثيراً في الصباح. | هل هذا طبيعي؟"],
    ["A", "Ja, das ist in den ersten Wochen sehr häufig. | Essen Sie lieber mehrere kleine Mahlzeiten.", "نعم، هذا شائع جداً في الأسابيع الأولى. | الأفضل أن تأكلي عدة وجبات صغيرة."],
    ["B", "Darf ich weiter arbeiten? | Ich arbeite in einer Bäckerei.", "هل يمكنني متابعة العمل؟ | أعمل في مخبز."],
    ["A", "Grundsätzlich ja. | Sagen Sie Ihrem Arbeitgeber Bescheid, damit er den Mutterschutz beachten kann. | Sie bekommen heute auch Ihren Mutterpass.", "من حيث المبدأ نعم. | أخبري صاحب العمل حتى يراعي قواعد حماية الأمومة. | وستحصلين اليوم أيضاً على دفتر الأمومة."],
    ["B", "Vielen Dank. | Ich bin so erleichtert.", "شكراً جزيلاً. | أشعر براحة كبيرة."]
  ],
  phrases: [
    ["Der Test war positiv", "الاختبار كان إيجابياً"],
    ["dass alles in Ordnung ist", "أن كل شيء على ما يرام"],
    ["der erste Tag der letzten Periode", "أول يوم من آخر دورة شهرية"],
    ["Ich mache einen Ultraschall", "سأعمل تصويراً بالموجات فوق الصوتية"],
    ["das Herz schlagen sehen", "رؤية القلب ينبض"],
    ["in der siebten Woche schwanger", "حامل في الأسبوع السابع"],
    ["mehrere kleine Mahlzeiten", "عدة وجبات صغيرة"],
    ["den Mutterschutz beachten", "مراعاة حماية الأمومة"],
    ["Ich bin so erleichtert", "أشعر براحة كبيرة"]
  ],
  vocab: [
    ["die Frauenärztin, -nen", "طبيبة النساء"],
    ["schwanger", "حامل"],
    ["die Schwangerschaft, -en", "الحمل"],
    ["die Periode, -n", "الدورة الشهرية"],
    ["der Ultraschall", "التصوير بالموجات فوق الصوتية"],
    ["der Mutterschutz", "حماية الأمومة (قانونياً)"],
    ["der Mutterpass", "دفتر الأمومة (دفتر متابعة الحمل)"]
  ],
  tip: "يمكنك أن تطلبي طبيبة امرأة عند الحجز: «Ich hätte gern einen Termin bei einer Ärztin». ودفتر الأمومة (Mutterpass) احمليه إلى كل موعد. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was war positiv?", qa: "ما الذي كان إيجابياً؟", o: ["Der Bluttest", "Der Schwangerschaftstest", "Der Corona-Test"], a: 1, e: "«Ihr Schwangerschaftstest positiv war»." },
    { q: "In welcher Woche ist sie schwanger?", qa: "في أي أسبوع هي حامل؟", o: ["In der dritten", "In der siebten", "In der zwanzigsten"], a: 1, e: "«in der siebten Woche»." },
    { q: "Was hilft gegen Übelkeit am Morgen?", qa: "ما الذي يساعد ضد غثيان الصباح؟", o: ["Viel Kaffee", "Mehrere kleine Mahlzeiten", "Nichts essen"], a: 1, e: "«Essen Sie lieber mehrere kleine Mahlzeiten»." },
    { q: "Was bekommt sie heute?", qa: "ماذا تأخذ اليوم؟", o: ["Einen Impfpass", "Den Mutterpass", "Eine Überweisung"], a: 1, e: "«Sie bekommen heute auch Ihren Mutterpass»." },
    { q: "Wo arbeitet Frau Abdullah? (in einer …)", qa: "أين تعمل؟", t: 1, a: ["bäckerei", "in einer bäckerei"], s: "In einer Bäckerei.", e: "die Bäckerei = المخبز." }
  ]
},
{
  id: "med22", col: "med", level: 2, topic: "arzt",
  title: "In der Notaufnahme: Schnittwunde", title_ar: "في الطوارئ: جرح قطعي",
  setting_ar: "السيد ناصر جرح يده بسكين في المطبخ في العمل، وزميله أوصله إلى قسم الطوارئ.",
  speakers: { A: { name: "Pfleger Tim", role: "ممرض في الطوارئ", g: "m" }, B: { name: "Herr Nasser", role: "مصاب", g: "m" } },
  lines: [
    ["A", "Hallo, was ist passiert?", "مرحباً، ماذا حدث؟"],
    ["B", "Ich habe mich bei der Arbeit mit einem Messer in die Hand geschnitten. | Es blutet stark.", "جرحت يدي بسكين أثناء العمل. | إنه ينزف بقوة."],
    ["A", "Zeigen Sie mal. | Drücken Sie das Tuch weiter fest drauf. | Wann ist das passiert?", "أرني. | استمر في الضغط على القماشة بقوة. | متى حدث ذلك؟"],
    ["B", "Vor etwa zwanzig Minuten.", "قبل عشرين دقيقة تقريباً."],
    ["A", "Können Sie alle Finger bewegen? | Spüren Sie die Fingerspitzen?", "هل تستطيع تحريك كل أصابعك؟ | هل تشعر بأطراف أصابعك؟"],
    ["B", "Ja, bewegen geht, aber es tut sehr weh.", "نعم، التحريك ممكن، لكنه يؤلم كثيراً."],
    ["A", "Wann war Ihre letzte Tetanusimpfung?", "متى كان آخر لقاح كزاز لك؟"],
    ["B", "Das weiß ich leider nicht genau.", "للأسف لا أعرف بالضبط."],
    ["A", "Dann impfen wir sicherheitshalber. | Die Wunde muss wahrscheinlich genäht werden. | Ist das ein Arbeitsunfall?", "إذن نطعّمك احتياطاً. | الجرح يحتاج على الأرجح إلى خياطة. | هل هذا حادث عمل؟"],
    ["B", "Ja, ich war in der Küche im Restaurant.", "نعم، كنت في مطبخ المطعم."],
    ["A", "Dann sagen Sie das bitte gleich bei der Anmeldung. | Das ist wichtig für die Versicherung. | Setzen Sie sich, der Arzt kommt gleich.", "إذن قل ذلك من فضلك فوراً عند التسجيل. | هذا مهم للتأمين. | اجلس، الطبيب سيأتي حالاً."]
  ],
  phrases: [
    ["Was ist passiert?", "ماذا حدث؟"],
    ["mich in die Hand geschnitten", "جرحت يدي"],
    ["Es blutet stark", "ينزف بقوة"],
    ["Drücken Sie fest drauf", "اضغط عليه بقوة"],
    ["Spüren Sie die Fingerspitzen?", "هل تشعر بأطراف أصابعك؟"],
    ["sicherheitshalber impfen", "التطعيم احتياطاً"],
    ["Die Wunde muss genäht werden", "الجرح يحتاج إلى خياطة"],
    ["Ist das ein Arbeitsunfall?", "هل هذا حادث عمل؟"],
    ["wichtig für die Versicherung", "مهم للتأمين"]
  ],
  vocab: [
    ["die Notaufnahme", "قسم الطوارئ"],
    ["sich schneiden", "يجرح نفسه"],
    ["das Messer, -", "السكين"],
    ["die Wunde, -n", "الجرح"],
    ["nähen", "يخيط"],
    ["der Arbeitsunfall, -unfälle", "حادث العمل"],
    ["sicherheitshalber", "احتياطاً"]
  ],
  tip: "إذا حدثت الإصابة في العمل أو في الطريق إلى العمل، قل ذلك دائماً: «Das ist ein Arbeitsunfall» أو «ein Wegeunfall». عندها يتكفل تأمين حوادث العمل (Berufsgenossenschaft). (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wie hat sich Herr Nasser verletzt?", qa: "كيف أصيب؟", o: ["Er ist gefallen", "Mit einem Messer", "Mit heißem Wasser"], a: 1, e: "«mit einem Messer in die Hand geschnitten»." },
    { q: "Warum bekommt er eine Impfung?", qa: "لماذا يأخذ لقاحاً؟", o: ["Gegen Grippe", "Er weiß nicht, wann die letzte Tetanusimpfung war", "Weil er Fieber hat"], a: 1, e: "«sicherheitshalber»." },
    { q: "Was muss er bei der Anmeldung sagen?", qa: "ماذا يقول عند التسجيل؟", o: ["Seine Adresse in Syrien", "Dass es ein Arbeitsunfall ist", "Nichts"], a: 1, e: "«Das ist wichtig für die Versicherung»." },
    { q: "Was bedeutet „Die Wunde muss genäht werden“?", qa: "ما معنى الجملة؟", o: ["الجرح يحتاج إلى خياطة", "الجرح نظيف", "الجرح صغير"], a: 0, e: "nähen = يخيط." },
    { q: "Vor wie vielen Minuten ist es passiert?", qa: "قبل كم دقيقة حدث ذلك؟", t: 1, a: ["zwanzig", "20", "zwanzig minuten", "vor zwanzig minuten"], s: "Vor etwa zwanzig Minuten.", e: "«Vor etwa zwanzig Minuten»." }
  ]
},
{
  id: "med23", col: "med", level: 2, topic: "arzt",
  title: "Notruf 112", title_ar: "اتصال بالطوارئ 112",
  setting_ar: "في الشارع في فيزل يسقط رجل كبير في السن فجأة. السيد خليل يتصل برقم الطوارئ 112.",
  speakers: { A: { name: "Leitstelle", role: "موظفة مركز الطوارئ", g: "f" }, B: { name: "Herr Khalil", role: "المتصل", g: "m" } },
  lines: [
    ["A", "Notruf Feuerwehr und Rettungsdienst. | Wo genau ist der Notfallort?", "طوارئ الإطفاء والإسعاف. | أين مكان الحالة الطارئة بالضبط؟"],
    ["B", "In Wesel, Hohe Straße, vor der Apotheke, gegenüber vom Café.", "في فيزل، شارع Hohe Straße، أمام الصيدلية، مقابل المقهى."],
    ["A", "Was ist passiert?", "ماذا حدث؟"],
    ["B", "Ein älterer Mann ist plötzlich umgefallen. | Er liegt auf dem Boden.", "رجل كبير في السن سقط فجأة. | إنه ممدد على الأرض."],
    ["A", "Ist er wach? | Spricht er mit Ihnen?", "هل هو واعٍ؟ | هل يتكلم معك؟"],
    ["B", "Nein, er reagiert nicht, wenn ich ihn anspreche.", "لا، لا يستجيب عندما أكلّمه."],
    ["A", "Atmet er normal? | Schauen Sie auf den Brustkorb.", "هل يتنفس بشكل طبيعي؟ | انظر إلى صدره."],
    ["B", "Ich glaube nicht … | Nein, ich sehe keine Atmung.", "لا أظن … | لا، لا أرى تنفساً."],
    ["A", "Der Rettungswagen ist schon unterwegs. | Ich helfe Ihnen jetzt bei der Herzdruckmassage. | Legen Sie das Handy auf laut.", "سيارة الإسعاف في الطريق. | سأساعدك الآن في تدليك القلب. | ضع الهاتف على مكبر الصوت."],
    ["B", "Okay, das Handy ist auf laut. | Was soll ich machen?", "حسناً، الهاتف على مكبر الصوت. | ماذا أفعل؟"],
    ["A", "Knien Sie sich neben ihn, Hände in die Mitte der Brust und fest und schnell drücken. | Ich zähle mit Ihnen. | Legen Sie nicht auf!", "اجثُ بجانبه، يداك في منتصف الصدر، واضغط بقوة وبسرعة. | سأعدّ معك. | لا تغلق الخط!"]
  ],
  phrases: [
    ["Wo genau ist der Notfallort?", "أين مكان الحالة بالضبط؟"],
    ["gegenüber vom Café", "مقابل المقهى"],
    ["ist plötzlich umgefallen", "سقط فجأة"],
    ["Er reagiert nicht", "لا يستجيب"],
    ["Atmet er normal?", "هل يتنفس بشكل طبيعي؟"],
    ["Der Rettungswagen ist unterwegs", "سيارة الإسعاف في الطريق"],
    ["Legen Sie das Handy auf laut", "ضع الهاتف على مكبر الصوت"],
    ["Legen Sie nicht auf!", "لا تغلق الخط!"]
  ],
  vocab: [
    ["der Notruf", "اتصال الطوارئ"],
    ["der Rettungsdienst", "خدمة الإسعاف"],
    ["umfallen", "يسقط / يقع"],
    ["wach", "واعٍ / مستيقظ"],
    ["die Atmung", "التنفس"],
    ["der Brustkorb", "القفص الصدري"],
    ["die Herzdruckmassage", "تدليك القلب / الإنعاش القلبي"],
    ["der Rettungswagen, -", "سيارة الإسعاف"]
  ],
  tip: "رقم 112 مجاني في كل أوروبا. أهم شيء: قل أولاً «أين» بالضبط، ثم أجب عن الأسئلة، ولا تغلق الخط حتى يقول لك الموظف ذلك. الموظف يقود المحادثة. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was fragt die Leitstelle zuerst?", qa: "ماذا تسأل الطوارئ أولاً؟", o: ["Den Namen", "Wo der Notfallort ist", "Die Versicherung"], a: 1, e: "«Wo genau ist der Notfallort?»" },
    { q: "Reagiert der Mann?", qa: "هل يستجيب الرجل؟", o: ["Ja", "Nein", "Nur mit den Augen"], a: 1, e: "«er reagiert nicht»." },
    { q: "Was soll Herr Khalil mit dem Handy machen?", qa: "ماذا يفعل بالهاتف؟", o: ["Auflegen", "Auf laut stellen", "Eine SMS schreiben"], a: 1, e: "«Legen Sie das Handy auf laut»." },
    { q: "Was bedeutet „Legen Sie nicht auf!“?", qa: "ما معنى الجملة؟", o: ["لا تغلق الخط", "لا تستلقِ", "لا تضع الهاتف"], a: 0, e: "auflegen = إغلاق المكالمة." },
    { q: "Wie ist die Notrufnummer für Rettungsdienst und Feuerwehr?", qa: "ما رقم الإسعاف والإطفاء؟", t: 1, a: ["112", "eins eins zwei"], s: "112", e: "في ألمانيا: 112 للإسعاف والإطفاء، 110 للشرطة." }
  ]
},
{
  id: "med24", col: "med", level: 2, topic: "arzt",
  title: "Ärztlicher Bereitschaftsdienst am Wochenende", title_ar: "الطبيب المناوب في عطلة نهاية الأسبوع",
  setting_ar: "يوم السبت مساءً، ابنة السيدة مراد عندها ألم شديد في الأذن. العيادات مغلقة، فتتصل بالرقم 116 117.",
  speakers: { A: { name: "Frau Murad", role: "أم", g: "f" }, B: { name: "Herr Kaiser", role: "موظف في خدمة 116 117", g: "m" } },
  lines: [
    ["A", "Guten Abend. | Meine Tochter hat starke Ohrenschmerzen, und unsere Kinderarztpraxis ist geschlossen. | Was kann ich tun?", "مساء الخير. | ابنتي عندها ألم شديد في الأذن، وعيادة طبيب الأطفال مغلقة. | ماذا أستطيع أن أفعل؟"],
    ["B", "Ich stelle Ihnen ein paar Fragen. | Wie alt ist Ihre Tochter und hat sie Fieber?", "سأطرح عليك بعض الأسئلة. | كم عمر ابنتك وهل عندها حرارة؟"],
    ["A", "Sie ist sechs und hat 38,5. | Sie weint seit einer Stunde.", "عمرها ست سنوات وحرارتها 38.5. | تبكي منذ ساعة."],
    ["B", "Ist sie ansprechbar, trinkt sie etwas?", "هل تستجيب للكلام، هل تشرب شيئاً؟"],
    ["A", "Ja, sie spricht normal und trinkt auch.", "نعم، تتكلم بشكل طبيعي وتشرب أيضاً."],
    ["B", "Gut, das klingt nicht lebensbedrohlich. | Sie können heute bis 22 Uhr in die Notdienstpraxis am Krankenhaus kommen.", "جيد، هذا لا يبدو خطراً على الحياة. | يمكنك أن تأتي اليوم حتى الساعة 22 إلى عيادة الطوارئ عند المستشفى."],
    ["A", "Brauche ich einen Termin?", "هل أحتاج إلى موعد؟"],
    ["B", "Nein, kommen Sie einfach vorbei. | Bringen Sie die Versichertenkarte Ihrer Tochter mit.", "لا، تعالي ببساطة. | أحضري بطاقة تأمين ابنتك."],
    ["A", "Und wenn es schlimmer wird?", "وإذا ساءت الحالة؟"],
    ["B", "Wenn sie zum Beispiel Atemnot bekommt oder nicht mehr ansprechbar ist, rufen Sie sofort die 112.", "إذا أصابها مثلاً ضيق تنفس أو لم تعد تستجيب، اتصلي فوراً بـ112."],
    ["A", "Verstanden. | Vielen Dank für Ihre Hilfe.", "فهمت. | شكراً جزيلاً على مساعدتك."]
  ],
  phrases: [
    ["Was kann ich tun?", "ماذا أستطيع أن أفعل؟"],
    ["Ich stelle Ihnen ein paar Fragen", "سأطرح عليك بعض الأسئلة"],
    ["Ist sie ansprechbar?", "هل تستجيب للكلام؟"],
    ["das klingt nicht lebensbedrohlich", "هذا لا يبدو خطراً على الحياة"],
    ["in die Notdienstpraxis kommen", "المجيء إلى عيادة الطوارئ"],
    ["kommen Sie einfach vorbei", "تعالي ببساطة (بدون موعد)"],
    ["Wenn es schlimmer wird", "إذا ساءت الحالة"]
  ],
  vocab: [
    ["der Bereitschaftsdienst", "خدمة الطبيب المناوب"],
    ["geschlossen", "مغلق"],
    ["ansprechbar", "يستجيب للكلام / واعٍ"],
    ["lebensbedrohlich", "يهدد الحياة"],
    ["die Notdienstpraxis", "عيادة الطوارئ / المناوبة"],
    ["die Atemnot", "ضيق التنفس"]
  ],
  tip: "الرقم 116 117 للحالات غير الخطرة عندما تكون العيادات مغلقة. أما 112 فللحالات التي تهدد الحياة. أوقات وعناوين عيادات المناوبة تختلف، والموظف يخبرك بها. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Warum ruft Frau Murad an?", qa: "لماذا تتصل؟", o: ["Ihr Sohn hat Bauchschmerzen", "Ihre Tochter hat Ohrenschmerzen", "Sie braucht ein Rezept"], a: 1, e: "«Meine Tochter hat starke Ohrenschmerzen»." },
    { q: "Wohin soll sie gehen?", qa: "إلى أين تذهب؟", o: ["Zum Zahnarzt", "In die Notdienstpraxis am Krankenhaus", "Zur Apotheke"], a: 1, e: "«in die Notdienstpraxis am Krankenhaus»." },
    { q: "Braucht sie einen Termin?", qa: "هل تحتاج موعداً؟", o: ["Ja", "Nein", "Nur online"], a: 1, e: "«kommen Sie einfach vorbei»." },
    { q: "Wann soll sie die 112 rufen?", qa: "متى تتصل بـ112؟", o: ["Bei leichtem Fieber", "Bei Atemnot", "Wenn das Kind weint"], a: 1, e: "«Wenn sie zum Beispiel Atemnot bekommt»." },
    { q: "Wie alt ist die Tochter?", qa: "كم عمر الابنة؟", t: 1, a: ["sechs", "6", "sechs jahre"], s: "Sechs Jahre.", e: "«Sie ist sechs»." }
  ]
},
{
  id: "med25", col: "med", level: 1, topic: "apotheke",
  title: "Rezept in der Apotheke einlösen", title_ar: "صرف الوصفة في الصيدلية",
  setting_ar: "السيد حمدان يذهب إلى الصيدلية بوصفة إلكترونية من الطبيب.",
  speakers: { A: { name: "Herr Hamdan", role: "زبون", g: "m" }, B: { name: "Frau Vogel", role: "صيدلانية", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Mein Arzt hat mir ein Rezept ausgestellt. | Es ist auf meiner Karte gespeichert.", "نهارك سعيد. | طبيبي كتب لي وصفة. | وهي محفوظة على بطاقتي."],
    ["B", "Dann stecken Sie die Karte bitte hier ins Gerät.", "إذن أدخل البطاقة هنا في الجهاز من فضلك."],
    ["B", "Ja, ich sehe es: ein Antibiotikum. | Das habe ich da. | Die Zuzahlung beträgt fünf Euro.", "نعم، أراها: مضاد حيوي. | هذا متوفر عندي. | المساهمة خمسة يورو."],
    ["A", "Kann ich mit Karte bezahlen?", "هل أستطيع الدفع بالبطاقة؟"],
    ["B", "Ja, natürlich. | Wissen Sie, wie Sie das Medikament nehmen müssen?", "نعم، طبعاً. | هل تعرف كيف يجب أن تأخذ الدواء؟"],
    ["A", "Der Arzt hat gesagt, dreimal täglich. | Vor oder nach dem Essen?", "الطبيب قال ثلاث مرات يومياً. | قبل الأكل أم بعده؟"],
    ["B", "Am besten zu den Mahlzeiten, mit einem Glas Wasser. | Und bitte nehmen Sie die Packung bis zum Ende, auch wenn es Ihnen früher besser geht.", "الأفضل مع الوجبات، مع كأس ماء. | ومن فضلك أكمل العلبة حتى النهاية، حتى لو تحسنت قبل ذلك."],
    ["A", "Darf ich dabei Milch trinken?", "هل يمكنني أن أشرب الحليب معه؟"],
    ["B", "Bei diesem Mittel trinken Sie Milch bitte nicht zur gleichen Zeit. | Halten Sie zwei Stunden Abstand.", "مع هذا الدواء لا تشرب الحليب في نفس الوقت من فضلك. | اترك فاصلاً من ساعتين."],
    ["A", "Gut, dass Sie das sagen. | Das hätte ich nicht gewusst.", "جيد أنك قلتِ ذلك. | لم أكن لأعرف ذلك."],
    ["B", "Dafür sind wir da. | Gute Besserung!", "هذا عملنا. | أتمنى لك الشفاء!"]
  ],
  phrases: [
    ["ein Rezept ausstellen", "كتابة وصفة"],
    ["auf der Karte gespeichert", "محفوظة على البطاقة"],
    ["Das habe ich da", "هذا متوفر عندي"],
    ["Die Zuzahlung beträgt fünf Euro", "المساهمة خمسة يورو"],
    ["dreimal täglich", "ثلاث مرات يومياً"],
    ["vor oder nach dem Essen", "قبل الأكل أم بعده"],
    ["die Packung bis zum Ende nehmen", "إكمال العلبة حتى النهاية"],
    ["zwei Stunden Abstand halten", "ترك فاصل ساعتين"],
    ["Dafür sind wir da", "هذا عملنا / لهذا نحن هنا"]
  ],
  vocab: [
    ["das E-Rezept, -e", "الوصفة الإلكترونية"],
    ["einlösen", "يصرف (وصفة)"],
    ["die Zuzahlung, -en", "المساهمة (جزء يدفعه المريض)"],
    ["täglich", "يومياً"],
    ["die Mahlzeit, -en", "الوجبة"],
    ["die Packung, -en", "العلبة"],
    ["der Abstand", "الفاصل / المسافة"]
  ],
  tip: "اليوم أغلب الوصفات إلكترونية (E-Rezept) وتُصرف بالبطاقة الصحية. اسأل الصيدلي دائماً: «Wie muss ich das nehmen?» و«Gibt es etwas, worauf ich achten muss?» (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wo ist das Rezept?", qa: "أين الوصفة؟", o: ["Auf Papier", "Auf der Karte gespeichert", "Beim Arzt"], a: 1, e: "«Es ist auf meiner Karte gespeichert»." },
    { q: "Wie oft soll er das Medikament nehmen?", qa: "كم مرة يأخذ الدواء؟", o: ["Einmal täglich", "Dreimal täglich", "Nur bei Schmerzen"], a: 1, e: "«dreimal täglich»." },
    { q: "Was soll er nicht zur gleichen Zeit trinken?", qa: "ماذا لا يشرب في نفس الوقت؟", o: ["Wasser", "Milch", "Tee"], a: 1, e: "«trinken Sie Milch bitte nicht zur gleichen Zeit»." },
    { q: "Wann soll er aufhören?", qa: "متى يتوقف؟", o: ["Wenn es ihm besser geht", "Wenn die Packung leer ist", "Nach einem Tag"], a: 1, e: "«bis zum Ende, auch wenn es Ihnen früher besser geht»." },
    { q: "Wie hoch ist die Zuzahlung?", qa: "كم المساهمة؟", t: 1, a: ["fünf euro", "5 euro", "5", "fünf"], s: "Fünf Euro.", e: "die Zuzahlung = الجزء الذي يدفعه المريض." }
  ]
},
{
  id: "med26", col: "med", level: 1, topic: "apotheke",
  title: "Etwas gegen Husten", title_ar: "دواء للسعال دون وصفة",
  setting_ar: "السيدة فاطمة تذهب إلى الصيدلية لتشتري شيئاً للسعال دون وصفة طبية.",
  speakers: { A: { name: "Frau Fatima", role: "زبونة", g: "f" }, B: { name: "Herr Brandt", role: "صيدلاني", g: "m" } },
  lines: [
    ["A", "Hallo, ich hätte gern etwas gegen Husten.", "مرحباً، أريد شيئاً للسعال."],
    ["B", "Gern. | Ist es ein trockener Reizhusten oder haben Sie Schleim?", "بكل سرور. | هل هو سعال جاف مهيّج أم عندك بلغم؟"],
    ["A", "Ich habe viel Schleim, besonders morgens.", "عندي بلغم كثير، خاصة في الصباح."],
    ["B", "Dann empfehle ich Ihnen einen Schleimlöser. | Den gibt es als Brausetablette oder als Saft.", "إذن أنصحك بمذيب للبلغم. | يوجد كأقراص فوارة أو كشراب."],
    ["A", "Lieber als Saft, bitte. | Darf ich ihn nehmen, wenn ich stille?", "الأفضل شراباً من فضلك. | هل يمكنني أخذه وأنا أُرضع؟"],
    ["B", "Gut, dass Sie fragen. | Dann gebe ich Ihnen lieber einen pflanzlichen Saft mit Efeu, der ist dafür geeignet.", "جيد أنك سألتِ. | إذن الأفضل أن أعطيك شراباً عشبياً من اللبلاب، فهو مناسب لذلك."],
    ["A", "Wie viel kostet er?", "كم سعره؟"],
    ["B", "8,95 Euro. | Wenn der Husten nach einer Woche nicht besser ist oder Sie Fieber bekommen, gehen Sie bitte zum Arzt.", "8.95 يورو. | إذا لم يتحسن السعال بعد أسبوع أو أصابتك حرارة، اذهبي إلى الطبيب من فضلك."],
    ["A", "Mache ich. | Haben Sie auch Halsbonbons?", "سأفعل. | هل عندكم حلوى للحلق أيضاً؟"],
    ["B", "Ja, hier vorne. | Die mit Salbei sind sehr beliebt.", "نعم، هنا في الأمام. | التي بالمريمية محبوبة جداً."],
    ["A", "Dann nehme ich die auch. | Danke!", "إذن آخذها أيضاً. | شكراً!"]
  ],
  phrases: [
    ["Ich hätte gern etwas gegen Husten", "أريد شيئاً للسعال"],
    ["ein trockener Reizhusten", "سعال جاف مهيّج"],
    ["Haben Sie Schleim?", "هل عندك بلغم؟"],
    ["Ich empfehle Ihnen", "أنصحك بـ"],
    ["als Brausetablette oder als Saft", "كقرص فوار أو كشراب"],
    ["wenn ich stille", "وأنا أُرضع"],
    ["Gut, dass Sie fragen", "جيد أنك سألتِ"],
    ["der ist dafür geeignet", "هو مناسب لذلك"]
  ],
  vocab: [
    ["der Reizhusten", "السعال المهيّج"],
    ["der Schleimlöser, -", "مذيب البلغم"],
    ["die Brausetablette, -n", "القرص الفوار"],
    ["der Saft, Säfte", "الشراب / العصير"],
    ["stillen", "يُرضع (رضاعة طبيعية)"],
    ["pflanzlich", "عشبي / نباتي"],
    ["das Halsbonbon, -s", "حلوى الحلق"]
  ],
  tip: "في الصيدلية اذكر دائماً إن كنتِ حاملاً أو تُرضعين أو تأخذ أدوية أخرى. الصيدلي في ألمانيا يقدّم نصيحة مجانية مفيدة جداً. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was für einen Husten hat Frau Fatima?", qa: "أي نوع سعال عندها؟", o: ["Trocken", "Mit viel Schleim", "Keinen"], a: 1, e: "«Ich habe viel Schleim»." },
    { q: "Warum bekommt sie einen pflanzlichen Saft?", qa: "لماذا تحصل على شراب عشبي؟", o: ["Er ist billiger", "Weil sie stillt", "Weil sie Kinder hat"], a: 1, e: "«Darf ich ihn nehmen, wenn ich stille?»" },
    { q: "Wann soll sie zum Arzt gehen?", qa: "متى تذهب إلى الطبيب؟", o: ["Sofort", "Wenn es nach einer Woche nicht besser ist", "Nie"], a: 1, e: "أو إذا أصابتها حرارة." },
    { q: "Was bedeutet „Ich hätte gern …“?", qa: "ما معنى Ich hätte gern؟", o: ["أريد (بأدب)", "كان عندي", "أحب جداً"], a: 0, e: "صيغة مهذبة للطلب." },
    { q: "Was kauft sie zusätzlich?", qa: "ماذا تشتري إضافة؟", t: 1, a: ["halsbonbons", "bonbons", "die halsbonbons"], s: "Halsbonbons.", e: "«Haben Sie auch Halsbonbons?»" }
  ]
},
{
  id: "med27", col: "med", level: 2, topic: "apotheke",
  title: "Medikament nicht vertragen", title_ar: "لم أتحمّل الدواء",
  setting_ar: "السيد رشيد بدأ دواءً جديداً للضغط، ومنذ ذلك يسعل. يعود إلى الصيدلية ليسأل.",
  speakers: { A: { name: "Herr Rashid", role: "زبون", g: "m" }, B: { name: "Frau Vogel", role: "صيدلانية", g: "f" } },
  lines: [
    ["A", "Guten Tag, ich habe vor zwei Wochen dieses Blutdruckmittel bekommen. | Seitdem habe ich einen trockenen Husten.", "نهارك سعيد، أخذت قبل أسبوعين دواء الضغط هذا. | ومنذ ذلك عندي سعال جاف."],
    ["B", "Darf ich mal sehen? | Ja, trockener Husten ist bei diesem Wirkstoff eine bekannte Nebenwirkung.", "هل يمكنني أن أرى؟ | نعم، السعال الجاف أثر جانبي معروف لهذه المادة الفعالة."],
    ["A", "Soll ich die Tabletten einfach weglassen?", "هل أتوقف عن الحبوب ببساطة؟"],
    ["B", "Nein, bitte setzen Sie sie nicht selbst ab. | Sprechen Sie zuerst mit Ihrem Arzt.", "لا، من فضلك لا توقفها بنفسك. | تحدّث أولاً مع طبيبك."],
    ["A", "Und was kann der Arzt machen?", "وماذا يمكن للطبيب أن يفعل؟"],
    ["B", "Es gibt andere Mittel gegen hohen Blutdruck, die diesen Husten meistens nicht machen. | Der Arzt kann Ihnen wahrscheinlich ein anderes verschreiben.", "هناك أدوية أخرى للضغط المرتفع لا تسبب هذا السعال غالباً. | الطبيب يستطيع على الأرجح أن يصف لك دواء آخر."],
    ["A", "Nehme ich noch etwas anderes, das ein Problem sein könnte? | Ich nehme auch manchmal Ibuprofen gegen Rückenschmerzen.", "هل آخذ شيئاً آخر قد يسبب مشكلة؟ | آخذ أحياناً أيضاً إيبوبروفين لألم الظهر."],
    ["B", "Gut, dass Sie das erwähnen. | Ibuprofen kann den Blutdruck erhöhen, wenn man es oft nimmt. | Sagen Sie das bitte auch Ihrem Arzt.", "جيد أنك ذكرت ذلك. | الإيبوبروفين قد يرفع الضغط إذا أُخذ كثيراً. | أخبر طبيبك بذلك أيضاً من فضلك."],
    ["A", "Ich schreibe mir das auf. | Können Sie mir einen Medikationsplan ausdrucken?", "سأكتب ذلك. | هل يمكنك أن تطبعي لي خطة الأدوية؟"],
    ["B", "Den macht normalerweise Ihr Hausarzt. | Ich kann Ihnen aber eine Liste Ihrer Medikamente geben, die Sie hier gekauft haben.", "هذه يعدّها عادة طبيب العائلة. | لكن يمكنني أن أعطيك قائمة بالأدوية التي اشتريتها هنا."],
    ["A", "Das wäre super, danke.", "هذا سيكون رائعاً، شكراً."]
  ],
  phrases: [
    ["Seitdem habe ich einen trockenen Husten", "منذ ذلك عندي سعال جاف"],
    ["eine bekannte Nebenwirkung", "أثر جانبي معروف"],
    ["einfach weglassen", "التوقف عنه ببساطة"],
    ["Setzen Sie sie nicht selbst ab", "لا توقفها بنفسك"],
    ["Sprechen Sie zuerst mit Ihrem Arzt", "تحدّث أولاً مع طبيبك"],
    ["Gut, dass Sie das erwähnen", "جيد أنك ذكرت ذلك"],
    ["den Blutdruck erhöhen", "يرفع الضغط"],
    ["einen Medikationsplan ausdrucken", "طباعة خطة الأدوية"]
  ],
  vocab: [
    ["vertragen", "يتحمّل (دواء / طعاماً)"],
    ["der Wirkstoff, -e", "المادة الفعالة"],
    ["absetzen", "يوقف (دواء)"],
    ["weglassen", "يترك / يحذف"],
    ["erwähnen", "يذكر"],
    ["erhöhen", "يرفع / يزيد"],
    ["der Medikationsplan", "خطة / قائمة الأدوية"]
  ],
  tip: "«Ich vertrage das Medikament nicht» = لا أتحمّل الدواء. لا توقف دواءً مزمناً بنفسك دون أن تسأل الطبيب. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Welche Nebenwirkung hat Herr Rashid?", qa: "ما الأثر الجانبي عنده؟", o: ["Kopfschmerzen", "Trockenen Husten", "Durchfall"], a: 1, e: "«Seitdem habe ich einen trockenen Husten»." },
    { q: "Was sagt die Apothekerin zum Absetzen?", qa: "ماذا تقول عن التوقف؟", o: ["Sofort aufhören", "Nicht selbst absetzen, zuerst mit dem Arzt sprechen", "Die Dosis verdoppeln"], a: 1, e: "«bitte setzen Sie sie nicht selbst ab»." },
    { q: "Was kann Ibuprofen machen, wenn man es oft nimmt?", qa: "ماذا قد يفعل الإيبوبروفين؟", o: ["Den Blutdruck erhöhen", "Husten heilen", "Müde machen"], a: 0, e: "«Ibuprofen kann den Blutdruck erhöhen»." },
    { q: "Was bedeutet „Ich vertrage das nicht“?", qa: "ما معنى Ich vertrage das nicht؟", o: ["لا أتحمّله", "لا أفهمه", "لا أحبه"], a: 0, e: "vertragen = يتحمّل." },
    { q: "Wogegen nimmt er manchmal Ibuprofen?", qa: "لماذا يأخذ الإيبوبروفين أحياناً؟", t: 1, a: ["rückenschmerzen", "gegen rückenschmerzen", "rücken"], s: "Gegen Rückenschmerzen.", e: "«gegen Rückenschmerzen»." }
  ]
},
{
  id: "med28", col: "med", level: 2, topic: "arzt",
  title: "Heuschnupfen und Allergietest", title_ar: "حساسية الربيع واختبار الحساسية",
  setting_ar: "في الربيع، السيد عمرو يعاني كل سنة من العطس وحكة العينين، ويسأل الطبيب.",
  speakers: { A: { name: "Herr Amr", role: "مريض", g: "m" }, B: { name: "Dr. Hoffmann", role: "طبيب العائلة", g: "m" } },
  lines: [
    ["A", "Jedes Jahr im Frühling geht es wieder los. | Ich muss ständig niesen und meine Augen jucken.", "كل سنة في الربيع تبدأ القصة من جديد. | أعطس باستمرار وعيناي تحكّانني."],
    ["B", "Ist es draußen schlimmer als drinnen?", "هل هو أسوأ في الخارج منه في الداخل؟"],
    ["A", "Ja, deutlich. | Besonders wenn ich mit dem Fahrrad zur Arbeit fahre.", "نعم، بشكل واضح. | خاصة عندما أذهب بالدراجة إلى العمل."],
    ["B", "Das klingt nach Heuschnupfen, also einer Pollenallergie. | Hatten Sie das schon in Ihrer Heimat?", "هذا يبدو كحساسية الربيع، أي حساسية من حبوب اللقاح. | هل كان عندك ذلك في بلدك؟"],
    ["A", "Nein, erst seit ich in Deutschland bin. | Komisch, oder?", "لا، فقط منذ أن جئت إلى ألمانيا. | غريب، أليس كذلك؟"],
    ["B", "Das passiert öfter, hier blühen andere Pflanzen. | Ich überweise Sie zum Hautarzt oder HNO-Arzt für einen Allergietest.", "هذا يحدث أحياناً، هنا تزهر نباتات أخرى. | سأحوّلك إلى طبيب الجلد أو طبيب الأنف والأذن والحنجرة لاختبار الحساسية."],
    ["A", "Was kann ich bis dahin nehmen?", "ماذا أستطيع أن آخذ حتى ذلك الحين؟"],
    ["B", "Tabletten gegen Allergie gibt es in der Apotheke, manche machen etwas müde. | Nehmen Sie sie am besten abends.", "حبوب الحساسية موجودة في الصيدلية، بعضها يسبب نعاساً قليلاً. | الأفضل أن تأخذها مساءً."],
    ["A", "Gibt es noch andere Tipps?", "هل هناك نصائح أخرى؟"],
    ["B", "Abends die Haare waschen, die Kleidung nicht im Schlafzimmer ausziehen und eher kurz lüften.", "غسل الشعر مساءً، وعدم خلع الملابس في غرفة النوم، والتهوية لوقت قصير."],
    ["A", "Das probiere ich. | Danke, Herr Doktor.", "سأجرّب ذلك. | شكراً يا دكتور."]
  ],
  phrases: [
    ["Es geht wieder los", "تبدأ القصة من جديد"],
    ["ständig niesen", "العطس باستمرار"],
    ["Meine Augen jucken", "عيناي تحكّانني"],
    ["draußen schlimmer als drinnen", "أسوأ في الخارج منه في الداخل"],
    ["erst seit ich in Deutschland bin", "فقط منذ أن جئت إلى ألمانيا"],
    ["für einen Allergietest", "لاختبار حساسية"],
    ["bis dahin", "حتى ذلك الحين"],
    ["manche machen müde", "بعضها يسبب النعاس"]
  ],
  vocab: [
    ["der Heuschnupfen", "حساسية الربيع (حمّى القش)"],
    ["die Pollen (Pl.)", "حبوب اللقاح"],
    ["niesen", "يعطس"],
    ["jucken", "يحكّ"],
    ["blühen", "يزهر"],
    ["der HNO-Arzt", "طبيب الأنف والأذن والحنجرة"],
    ["lüften", "يهوّي (الغرفة)"]
  ],
  tip: "«Meine Augen jucken» = عيناي تحكّانني. كثير من القادمين الجدد تظهر عندهم حساسية الربيع في ألمانيا بعد سنوات قليلة. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wann hat Herr Amr Probleme?", qa: "متى تظهر عنده المشاكل؟", o: ["Im Winter", "Im Frühling", "Nur nachts"], a: 1, e: "«Jedes Jahr im Frühling»." },
    { q: "Was ist Heuschnupfen?", qa: "ما هو Heuschnupfen؟", o: ["Eine Erkältung", "Eine Pollenallergie", "Eine Grippe"], a: 1, e: "«also einer Pollenallergie»." },
    { q: "Wann soll er die Tabletten am besten nehmen?", qa: "متى يأخذ الحبوب؟", o: ["Morgens", "Abends", "Beim Fahrradfahren"], a: 1, e: "«manche machen etwas müde. Nehmen Sie sie am besten abends»." },
    { q: "Was ist ein guter Tipp?", qa: "ما النصيحة الجيدة؟", o: ["Lange lüften", "Abends die Haare waschen", "Mehr draußen sein"], a: 1, e: "«Abends die Haare waschen»." },
    { q: "Womit fährt er zur Arbeit? (mit dem …)", qa: "بماذا يذهب إلى العمل؟", t: 1, a: ["fahrrad", "mit dem fahrrad", "rad"], s: "Mit dem Fahrrad.", e: "das Fahrrad = الدراجة." }
  ]
},
{
  id: "med29", col: "med", level: 2, topic: "arzt",
  title: "Hautausschlag beim Hautarzt", title_ar: "طفح جلدي عند طبيبة الجلدية",
  setting_ar: "السيدة جميلة عندها منذ أسبوع طفح أحمر على اليدين وتذهب إلى طبيبة الجلدية.",
  speakers: { A: { name: "Dr. Franke", role: "طبيبة جلدية", g: "f" }, B: { name: "Frau Jamila", role: "مريضة", g: "f" } },
  lines: [
    ["A", "Zeigen Sie mir bitte mal die Stellen. | Seit wann haben Sie den Ausschlag?", "أريني الأماكن من فضلك. | منذ متى عندك الطفح؟"],
    ["B", "Seit etwa einer Woche. | Es juckt sehr stark, vor allem nachts.", "منذ أسبوع تقريباً. | يحك بشدة، خصوصاً في الليل."],
    ["A", "Haben Sie in letzter Zeit etwas Neues benutzt? | Ein neues Waschmittel, eine Creme oder Handschuhe?", "هل استعملتِ مؤخراً شيئاً جديداً؟ | مسحوق غسيل جديد، أو كريماً، أو قفازات؟"],
    ["B", "Hmm, ich arbeite seit zwei Wochen als Reinigungskraft. | Dort benutze ich viele Putzmittel.", "همم، أعمل منذ أسبوعين عاملة تنظيف. | هناك أستعمل مواد تنظيف كثيرة."],
    ["A", "Tragen Sie dabei Handschuhe?", "هل ترتدين قفازات أثناء ذلك؟"],
    ["B", "Nicht immer, manchmal vergesse ich es.", "ليس دائماً، أحياناً أنسى."],
    ["A", "Das ist wahrscheinlich ein Kontaktekzem. | Die Haut reagiert auf die Reinigungsmittel.", "هذا على الأرجح أكزيما تلامسية. | الجلد يتفاعل مع مواد التنظيف."],
    ["B", "Geht das wieder weg?", "هل يزول ذلك؟"],
    ["A", "Ja, mit einer Creme und wenn Sie die Haut schützen. | Tragen Sie immer Handschuhe, am besten mit Baumwollhandschuhen darunter.", "نعم، مع كريم وإذا حميتِ الجلد. | ارتدي القفازات دائماً، والأفضل قفازات قطنية تحتها."],
    ["B", "Muss ich meinem Arbeitgeber etwas sagen?", "هل يجب أن أقول شيئاً لصاحب العمل؟"],
    ["A", "Ja, das wäre gut. | Er muss Ihnen passende Schutzhandschuhe geben.", "نعم، سيكون ذلك جيداً. | يجب أن يعطيك قفازات حماية مناسبة."]
  ],
  phrases: [
    ["Zeigen Sie mir die Stellen", "أريني الأماكن"],
    ["Seit wann haben Sie den Ausschlag?", "منذ متى عندك الطفح؟"],
    ["Es juckt sehr stark", "يحك بشدة"],
    ["in letzter Zeit", "مؤخراً"],
    ["Die Haut reagiert auf", "الجلد يتفاعل مع"],
    ["Geht das wieder weg?", "هل يزول ذلك؟"],
    ["die Haut schützen", "حماية الجلد"],
    ["passende Schutzhandschuhe", "قفازات حماية مناسبة"]
  ],
  vocab: [
    ["der Hautausschlag", "الطفح الجلدي"],
    ["die Stelle, -n", "المكان / الموضع"],
    ["das Waschmittel, -", "مسحوق الغسيل"],
    ["die Reinigungskraft, -kräfte", "عامل / عاملة تنظيف"],
    ["das Putzmittel, -", "مادة التنظيف"],
    ["das Ekzem, -e", "الأكزيما"],
    ["die Baumwolle", "القطن"]
  ],
  tip: "إذا كان المرض بسبب العمل، أخبر الطبيب بنوع عملك. «Ich arbeite als …» معلومة مهمة جداً للتشخيص. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wann juckt es am stärksten?", qa: "متى يحك أكثر؟", o: ["Morgens", "Nachts", "Bei der Arbeit"], a: 1, e: "«vor allem nachts»." },
    { q: "Was ist wahrscheinlich die Ursache?", qa: "ما السبب على الأرجح؟", o: ["Essen", "Putzmittel bei der Arbeit", "Die Sonne"], a: 1, e: "«Die Haut reagiert auf die Reinigungsmittel»." },
    { q: "Was soll sie immer tragen?", qa: "ماذا ترتدي دائماً؟", o: ["Eine Maske", "Handschuhe", "Eine Brille"], a: 1, e: "«Tragen Sie immer Handschuhe»." },
    { q: "Was bedeutet „Geht das wieder weg?“", qa: "ما معنى الجملة؟", o: ["هل يزول ذلك؟", "هل تذهبين؟", "هل هذا بعيد؟"], a: 0, e: "weggehen = يزول / يذهب." },
    { q: "Als was arbeitet Frau Jamila? (als …)", qa: "بماذا تعمل؟", t: 1, a: ["reinigungskraft", "als reinigungskraft", "putzfrau"], s: "Als Reinigungskraft.", e: "die Reinigungskraft = عاملة تنظيف." }
  ]
},
{
  id: "med30", col: "med", level: 2, topic: "arzt",
  title: "Beim Augenarzt", title_ar: "عند طبيب العيون",
  setting_ar: "السيد طارق لم يعد يرى جيداً من بعيد، خاصة عند القيادة ليلاً.",
  speakers: { A: { name: "Dr. Roth", role: "طبيب عيون", g: "m" }, B: { name: "Herr Tarek", role: "مريض", g: "m" } },
  lines: [
    ["A", "Was führt Sie zu uns, Herr Tarek?", "ما الذي أتى بك إلينا يا سيد طارق؟"],
    ["B", "Ich sehe in der Ferne nicht mehr so scharf. | Besonders abends beim Autofahren sind die Schilder verschwommen.", "لم أعد أرى بوضوح من بعيد. | خاصة مساءً أثناء القيادة تكون اللافتات ضبابية."],
    ["A", "Tragen Sie bisher eine Brille?", "هل تلبس نظارة حتى الآن؟"],
    ["B", "Nein, noch nie.", "لا، أبداً."],
    ["A", "Gut, dann machen wir einen Sehtest. | Bitte lesen Sie die Buchstaben in der dritten Reihe vor.", "حسناً، إذن نعمل فحص نظر. | من فضلك اقرأ الحروف في السطر الثالث."],
    ["B", "E … F … P … | Die nächste Reihe kann ich nicht mehr richtig lesen.", "E … F … P … | السطر التالي لا أستطيع قراءته جيداً."],
    ["A", "Sie sind leicht kurzsichtig. | Für das Autofahren sollten Sie eine Brille tragen.", "عندك قصر نظر خفيف. | يجب أن تلبس نظارة للقيادة."],
    ["B", "Ich mache gerade meinen Führerschein. | Muss ich einen Sehtest für die Fahrschule machen?", "أنا أعمل الآن رخصة القيادة. | هل يجب أن أعمل فحص نظر للمدرسة؟"],
    ["A", "Ja, für den Antrag brauchen Sie einen Sehtest. | Den kann man beim Optiker oder bei uns machen. | Wenn Sie eine Brille brauchen, wird das im Führerschein eingetragen.", "نعم، للطلب تحتاج فحص نظر. | يمكن إجراؤه عند محل النظارات أو عندنا. | إذا احتجت نظارة، يُسجَّل ذلك في الرخصة."],
    ["B", "Okay. | Bekomme ich ein Rezept für die Brille?", "حسناً. | هل أحصل على وصفة للنظارة؟"],
    ["A", "Ja, ich schreibe Ihnen die Werte auf. | Damit gehen Sie zum Optiker.", "نعم، سأكتب لك القيم. | تذهب بها إلى محل النظارات."]
  ],
  phrases: [
    ["in der Ferne nicht scharf sehen", "عدم الرؤية بوضوح من بعيد"],
    ["Die Schilder sind verschwommen", "اللافتات ضبابية"],
    ["einen Sehtest machen", "إجراء فحص نظر"],
    ["lesen Sie die Buchstaben vor", "اقرأ الحروف بصوت عالٍ"],
    ["Sie sind leicht kurzsichtig", "عندك قصر نظر خفيف"],
    ["im Führerschein eingetragen", "مسجَّل في الرخصة"],
    ["Ich schreibe Ihnen die Werte auf", "سأكتب لك القيم"]
  ],
  vocab: [
    ["der Augenarzt, -ärzte", "طبيب العيون"],
    ["scharf", "واضح / حاد"],
    ["verschwommen", "ضبابي / غير واضح"],
    ["die Brille, -n", "النظارة"],
    ["der Sehtest, -s", "فحص النظر"],
    ["kurzsichtig", "قصير النظر"],
    ["der Optiker, -", "أخصائي / محل النظارات"]
  ],
  tip: "لطلب رخصة القيادة تحتاج فحص نظر (Sehtest) وإسعافات أولية (Erste-Hilfe-Kurs). فحص النظر البسيط يُجرى غالباً عند محل النظارات. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wann sieht Herr Tarek besonders schlecht?", qa: "متى يرى بشكل أسوأ؟", o: ["Morgens beim Lesen", "Abends beim Autofahren", "Am Computer"], a: 1, e: "«abends beim Autofahren»." },
    { q: "Was hat er?", qa: "ماذا عنده؟", o: ["Er ist weitsichtig", "Er ist leicht kurzsichtig", "Er ist blind"], a: 1, e: "«Sie sind leicht kurzsichtig»." },
    { q: "Wo kann man den Sehtest für den Führerschein machen?", qa: "أين يُجرى فحص النظر للرخصة؟", o: ["Nur im Krankenhaus", "Beim Optiker oder beim Augenarzt", "In der Fahrschule"], a: 1, e: "«beim Optiker oder bei uns»." },
    { q: "Was bedeutet „verschwommen“?", qa: "ما معنى verschwommen؟", o: ["لامع", "ضبابي", "ملوّن"], a: 1, e: "غير واضح." },
    { q: "Was soll er beim Autofahren tragen? (eine …)", qa: "ماذا يلبس أثناء القيادة؟", t: 1, a: ["brille", "eine brille"], s: "Eine Brille.", e: "die Brille = النظارة." }
  ]
},
{
  id: "med31", col: "med", level: 1, topic: "arzt",
  title: "Ohrenschmerzen beim HNO-Arzt", title_ar: "ألم الأذن عند طبيب الأنف والأذن",
  setting_ar: "السيد حمزة عنده ألم في الأذن وسمعه ضعيف منذ أيام بعد السباحة.",
  speakers: { A: { name: "Herr Hamza", role: "مريض", g: "m" }, B: { name: "Dr. Klein", role: "طبيبة أنف وأذن وحنجرة", g: "f" } },
  lines: [
    ["A", "Mein rechtes Ohr tut weh und ich höre schlechter. | Es fühlt sich an wie Watte im Ohr.", "أذني اليمنى تؤلمني وأسمع أسوأ. | أشعر كأن في أذني قطناً."],
    ["B", "Seit wann? | Waren Sie schwimmen?", "منذ متى؟ | هل ذهبت للسباحة؟"],
    ["A", "Seit vier Tagen. | Ja, am Wochenende war ich mit meinen Kindern im Schwimmbad.", "منذ أربعة أيام. | نعم، في عطلة نهاية الأسبوع كنت مع أولادي في المسبح."],
    ["B", "Ich schaue mir das an. | Das kann kurz unangenehm sein.", "سأفحص ذلك. | قد يكون مزعجاً للحظة."],
    ["B", "Der Gehörgang ist entzündet. | Das nennt man auch Badeotitis.", "قناة الأذن ملتهبة. | يسمّى هذا أيضاً «التهاب أذن السباحين»."],
    ["A", "Ist das schlimm? | Brauche ich Tabletten?", "هل هذا خطير؟ | هل أحتاج حبوباً؟"],
    ["B", "Nein, meistens reichen Ohrentropfen. | Ich verschreibe Ihnen Tropfen, dreimal täglich vier Tropfen.", "لا، غالباً تكفي قطرات الأذن. | سأصف لك قطرات، ثلاث مرات يومياً أربع قطرات."],
    ["A", "Darf ich weiter schwimmen?", "هل أستطيع مواصلة السباحة؟"],
    ["B", "Bitte nicht, bis das Ohr gesund ist. | Und beim Duschen kein Wasser ins Ohr.", "من فضلك لا، حتى تشفى الأذن. | وعند الاستحمام لا تدخل الماء إلى الأذن."],
    ["A", "Und mit Wattestäbchen sauber machen?", "وأنظفها بأعواد القطن؟"],
    ["B", "Lieber nicht. | Wattestäbchen schieben den Schmutz eher tiefer ins Ohr.", "الأفضل لا. | أعواد القطن تدفع الوسخ أعمق في الأذن."]
  ],
  phrases: [
    ["Es fühlt sich an wie", "أشعر كأن"],
    ["Ich höre schlechter", "أسمع أسوأ"],
    ["Das kann kurz unangenehm sein", "قد يكون مزعجاً للحظة"],
    ["Der Gehörgang ist entzündet", "قناة الأذن ملتهبة"],
    ["meistens reichen Ohrentropfen", "غالباً تكفي قطرات الأذن"],
    ["dreimal täglich vier Tropfen", "ثلاث مرات يومياً أربع قطرات"],
    ["bis das Ohr gesund ist", "حتى تشفى الأذن"],
    ["Lieber nicht", "الأفضل لا"]
  ],
  vocab: [
    ["das Ohr, -en", "الأذن"],
    ["die Watte", "القطن"],
    ["das Schwimmbad, -bäder", "المسبح"],
    ["der Gehörgang", "قناة الأذن"],
    ["entzündet", "ملتهب"],
    ["der Tropfen, -", "القطرة"],
    ["das Wattestäbchen, -", "عود القطن"]
  ],
  tip: "«Es fühlt sich an wie …» جملة رائعة لوصف أي شعور غريب في الجسم: «Es fühlt sich an wie ein Druck / wie Nadeln / wie Watte». (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wie fühlt sich das Ohr an?", qa: "كيف يشعر بالأذن؟", o: ["Wie Feuer", "Wie Watte", "Wie Eis"], a: 1, e: "«Es fühlt sich an wie Watte im Ohr»." },
    { q: "Wo war er am Wochenende?", qa: "أين كان في عطلة الأسبوع؟", o: ["Im Park", "Im Schwimmbad", "Beim Arzt"], a: 1, e: "«im Schwimmbad»." },
    { q: "Was bekommt er?", qa: "ماذا يأخذ؟", o: ["Tabletten", "Ohrentropfen", "Eine Spritze"], a: 1, e: "«Ich verschreibe Ihnen Tropfen»." },
    { q: "Warum keine Wattestäbchen?", qa: "لماذا لا أعواد القطن؟", o: ["Sie sind teuer", "Sie schieben den Schmutz tiefer", "Sie machen laut"], a: 1, e: "«schieben den Schmutz eher tiefer ins Ohr»." },
    { q: "Welches Ohr tut weh? (das …)", qa: "أي أذن تؤلمه؟", t: 1, a: ["rechte", "das rechte", "rechts", "das rechte ohr"], s: "Das rechte Ohr.", e: "«Mein rechtes Ohr tut weh»." }
  ]
},
{
  id: "med32", col: "med", level: 2, topic: "arzt",
  title: "Knieverletzung beim Fußball", title_ar: "إصابة الركبة في كرة القدم",
  setting_ar: "السيد إلياس التوت ركبته أثناء مباراة كرة قدم مع الأصدقاء، وذهب في اليوم التالي إلى الطبيب.",
  speakers: { A: { name: "Dr. Berger", role: "طبيب عظام", g: "m" }, B: { name: "Herr Elias", role: "مريض", g: "m" } },
  lines: [
    ["A", "Erzählen Sie mal, wie ist das passiert?", "احكِ لي، كيف حدث ذلك؟"],
    ["B", "Beim Fußball bin ich mit dem Fuß stehen geblieben und habe mich gleichzeitig gedreht. | Dann hat es im Knie geknallt.", "في كرة القدم علقت قدمي في الأرض ودُرت في نفس الوقت. | ثم سمعت فرقعة في الركبة."],
    ["A", "Konnten Sie danach weiterspielen?", "هل استطعت متابعة اللعب بعد ذلك؟"],
    ["B", "Nein, ich musste sofort aufhören. | Das Knie ist dann ganz dick geworden.", "لا، اضطررت للتوقف فوراً. | ثم انتفخت الركبة كثيراً."],
    ["A", "Fühlt sich das Knie instabil an, als ob es wegknickt?", "هل تشعر بأن الركبة غير ثابتة، كأنها تنثني فجأة؟"],
    ["B", "Ja, beim Treppensteigen habe ich so ein unsicheres Gefühl.", "نعم، عند صعود الدرج عندي شعور بعدم الثبات."],
    ["A", "Ich teste jetzt die Bänder. | Sagen Sie mir, wenn es wehtut.", "سأفحص الأربطة الآن. | قل لي إذا آلمك."],
    ["B", "Au! Da, genau da tut es weh.", "آي! هنا، بالضبط هنا يؤلم."],
    ["A", "Ich vermute eine Verletzung am Kreuzband oder Meniskus. | Um sicher zu sein, brauchen wir ein MRT.", "أظن أن هناك إصابة في الرباط الصليبي أو الغضروف الهلالي. | لنكون متأكدين، نحتاج رنيناً مغناطيسياً."],
    ["B", "Was soll ich bis dahin machen?", "ماذا أفعل حتى ذلك الحين؟"],
    ["A", "Das Bein hochlegen, kühlen und Gehstützen benutzen. | Ich gebe Ihnen auch eine Schiene für das Knie.", "ارفع الساق، برّدها، واستعمل العكازات. | وسأعطيك أيضاً جبيرة للركبة."]
  ],
  phrases: [
    ["Erzählen Sie mal", "احكِ لي"],
    ["Es hat im Knie geknallt", "سمعت فرقعة في الركبة"],
    ["Das Knie ist dick geworden", "الركبة انتفخت"],
    ["als ob es wegknickt", "كأنها تنثني فجأة"],
    ["ein unsicheres Gefühl", "شعور بعدم الثبات"],
    ["Sagen Sie mir, wenn es wehtut", "قل لي إذا آلمك"],
    ["Um sicher zu sein", "لنكون متأكدين"],
    ["das Bein hochlegen und kühlen", "رفع الساق وتبريدها"]
  ],
  vocab: [
    ["das Knie, -", "الركبة"],
    ["sich drehen", "يدور / يلتفّ"],
    ["knallen", "يفرقع"],
    ["instabil", "غير ثابت"],
    ["das Band, Bänder", "الرباط (في الجسم)"],
    ["das Kreuzband", "الرباط الصليبي"],
    ["die Gehstützen (Pl.)", "العكازات"],
    ["die Schiene, -n", "الجبيرة"]
  ],
  tip: "«Ich vermute …» = أظن / أشك في … الطبيب يستعملها قبل التأكد. اسأل: «Wann bekomme ich das Ergebnis?» (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was ist beim Fußball passiert?", qa: "ماذا حدث في كرة القدم؟", o: ["Er ist gefallen", "Er hat sich mit festem Fuß gedreht", "Ein Ball hat ihn getroffen"], a: 1, e: "«mit dem Fuß stehen geblieben und habe mich gleichzeitig gedreht»." },
    { q: "Was vermutet der Arzt?", qa: "بماذا يشك الطبيب؟", o: ["Einen Knochenbruch", "Eine Verletzung am Kreuzband oder Meniskus", "Nichts Schlimmes"], a: 1, e: "«Ich vermute eine Verletzung am Kreuzband oder Meniskus»." },
    { q: "Was soll er NICHT tun?", qa: "ماذا لا يفعل؟", o: ["Das Bein hochlegen", "Kühlen", "Weiter Fußball spielen"], a: 2, e: "الطبيب نصح بالراحة والتبريد والعكازات." },
    { q: "Was bedeutet „Das Knie ist dick geworden“?", qa: "ما معنى الجملة؟", o: ["الركبة انتفخت", "الركبة صارت قوية", "الركبة صارت سمينة"], a: 0, e: "dick هنا = منتفخ." },
    { q: "Welche Untersuchung braucht er? (ein …)", qa: "أي فحص يحتاج؟", t: 1, a: ["mrt", "ein mrt"], s: "Ein MRT.", e: "das MRT = الرنين المغناطيسي." }
  ]
},
{
  id: "med33", col: "med", level: 3, topic: "arzt",
  title: "Schulterschmerzen durch die Arbeit", title_ar: "ألم الكتف بسبب العمل",
  setting_ar: "السيد سامي يعمل في المستودع ويرفع الصناديق فوق رأسه. كتفه يؤلمه منذ أسابيع، والطبيب يناقش معه العمل.",
  speakers: { A: { name: "Dr. Yilmaz", role: "طبيب العائلة", g: "m" }, B: { name: "Herr Sami", role: "مريض", g: "m" } },
  lines: [
    ["A", "Wie lange haben Sie die Schulterschmerzen schon?", "منذ متى عندك ألم الكتف؟"],
    ["B", "Seit ungefähr sechs Wochen. | Am Anfang nur nach der Schicht, jetzt auch nachts, wenn ich auf der Seite liege.", "منذ ستة أسابيع تقريباً. | في البداية بعد الوردية فقط، والآن في الليل أيضاً عندما أنام على جنبي."],
    ["A", "Was genau machen Sie bei der Arbeit?", "ماذا تفعل بالضبط في العمل؟"],
    ["B", "Ich räume Pakete in hohe Regale. | Oft muss ich die Arme über den Kopf heben, acht Stunden lang.", "أرتب الطرود في رفوف عالية. | غالباً أرفع ذراعيّ فوق رأسي لمدة ثماني ساعات."],
    ["A", "Können Sie den Arm so seitlich hochheben?", "هل تستطيع أن ترفع ذراعك هكذا جانبياً؟"],
    ["B", "Bis hier geht es, dann sticht es.", "حتى هنا يمكن، ثم يخز."],
    ["A", "Das spricht für eine Reizung der Sehnen in der Schulter. | Das entsteht oft durch Überlastung, also wenn man immer dieselbe Bewegung macht.", "هذا يشير إلى تهيج في أوتار الكتف. | يحدث ذلك غالباً بسبب الإجهاد الزائد، أي عندما يكرر الإنسان نفس الحركة دائماً."],
    ["B", "Ich kann aber nicht einfach aufhören zu arbeiten. | Ich brauche das Geld.", "لكنني لا أستطيع ببساطة أن أتوقف عن العمل. | أحتاج المال."],
    ["A", "Das verstehe ich gut. | Vielleicht können Sie mit Ihrem Teamleiter sprechen, ob Sie zeitweise unten im Lager arbeiten können.", "أفهم ذلك جيداً. | ربما تستطيع أن تتحدث مع مسؤول الفريق إن كان بإمكانك العمل مؤقتاً في الأسفل في المستودع."],
    ["B", "Gute Idee, es gibt eine Leiter und einen Hubwagen, aber niemand benutzt sie.", "فكرة جيدة، هناك سلّم ورافعة، لكن لا أحد يستعملهما."],
    ["A", "Dann benutzen Sie sie. | Ich verschreibe Ihnen Physiotherapie, und wenn es in vier Wochen nicht besser ist, machen wir einen Ultraschall.", "إذن استعملهما أنت. | سأصف لك علاجاً طبيعياً، وإذا لم يتحسن خلال أربعة أسابيع، نعمل تصويراً بالموجات فوق الصوتية."]
  ],
  phrases: [
    ["nach der Schicht", "بعد الوردية"],
    ["wenn ich auf der Seite liege", "عندما أنام على جنبي"],
    ["die Arme über den Kopf heben", "رفع الذراعين فوق الرأس"],
    ["Bis hier geht es", "حتى هنا يمكن"],
    ["Das spricht für", "هذا يشير إلى"],
    ["durch Überlastung", "بسبب الإجهاد الزائد"],
    ["immer dieselbe Bewegung", "دائماً نفس الحركة"],
    ["Ich brauche das Geld", "أحتاج المال"],
    ["zeitweise unten arbeiten", "العمل مؤقتاً في الأسفل"]
  ],
  vocab: [
    ["die Schulter, -n", "الكتف"],
    ["die Schicht, -en", "الوردية"],
    ["das Regal, -e", "الرف"],
    ["seitlich", "جانبياً"],
    ["die Sehne, -n", "الوتر (في الجسم)"],
    ["die Reizung, -en", "التهيّج"],
    ["die Überlastung", "الإجهاد الزائد"],
    ["der Hubwagen, -", "الرافعة اليدوية (عربة الرفع)"]
  ],
  tip: "إذا كان العمل سبب الألم، يمكن الحديث مع الطبيب أيضاً عن «Betriebsarzt» (طبيب الشركة). والطبيب قد يكتب لك توصية بعمل أخف مؤقتاً. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wann hat Herr Sami jetzt auch Schmerzen?", qa: "متى عنده ألم الآن أيضاً؟", o: ["Beim Essen", "Nachts, wenn er auf der Seite liegt", "Beim Autofahren"], a: 1, e: "«jetzt auch nachts, wenn ich auf der Seite liege»." },
    { q: "Was ist wahrscheinlich die Ursache?", qa: "ما السبب على الأرجح؟", o: ["Ein Unfall", "Überlastung durch immer dieselbe Bewegung", "Eine Erkältung"], a: 1, e: "«Das entsteht oft durch Überlastung»." },
    { q: "Was schlägt der Arzt vor?", qa: "ماذا يقترح الطبيب؟", o: ["Sofort kündigen", "Mit dem Teamleiter sprechen", "Nur nachts arbeiten"], a: 1, e: "«mit Ihrem Teamleiter sprechen»." },
    { q: "Was bedeutet „Das spricht für …“?", qa: "ما معنى Das spricht für؟", o: ["هذا يشير إلى", "هذا يتكلم عن", "هذا ضد"], a: 0, e: "تعبير يستعمله الأطباء كثيراً." },
    { q: "Wie viele Stunden hebt er die Arme über den Kopf?", qa: "كم ساعة يرفع ذراعيه؟", t: 1, a: ["acht", "8", "acht stunden", "8 stunden"], s: "Acht Stunden.", e: "«acht Stunden lang»." }
  ]
},
{
  id: "med34", col: "med", level: 2, topic: "arzt",
  title: "Schlafprobleme", title_ar: "مشاكل النوم",
  setting_ar: "السيدة منى لا تنام جيداً منذ أشهر وتتحدث مع طبيبة العائلة.",
  speakers: { A: { name: "Frau Mona", role: "مريضة", g: "f" }, B: { name: "Dr. Schulz", role: "طبيبة العائلة", g: "f" } },
  lines: [
    ["A", "Ich schlafe seit Monaten sehr schlecht. | Ich bin den ganzen Tag müde.", "أنام بشكل سيئ جداً منذ أشهر. | أنا متعبة طوال اليوم."],
    ["B", "Haben Sie Probleme beim Einschlafen oder wachen Sie nachts auf?", "هل عندك مشاكل في النوم في البداية أم تستيقظين في الليل؟"],
    ["A", "Beides. | Ich liege lange wach und um drei Uhr bin ich wieder wach und denke an alles Mögliche.", "الاثنان. | أبقى مستيقظة طويلاً، وفي الساعة الثالثة أستيقظ من جديد وأفكر في كل شيء."],
    ["B", "Gibt es gerade Sorgen, die Sie belasten?", "هل هناك هموم تثقل عليك حالياً؟"],
    ["A", "Ja, meine Familie ist noch in der Türkei und ich mache mir viele Sorgen.", "نعم، عائلتي ما زالت في تركيا وأنا قلقة كثيراً."],
    ["B", "Das ist verständlich. | Wie ist es mit Handy oder Fernsehen vor dem Schlafen?", "هذا مفهوم. | ماذا عن الهاتف أو التلفاز قبل النوم؟"],
    ["A", "Ehrlich gesagt schaue ich im Bett oft Nachrichten auf dem Handy.", "بصراحة أشاهد الأخبار على الهاتف في السرير كثيراً."],
    ["B", "Das hält den Kopf wach. | Versuchen Sie, eine Stunde vor dem Schlafen das Handy wegzulegen.", "هذا يبقي الرأس مستيقظاً. | حاولي أن تضعي الهاتف جانباً قبل النوم بساعة."],
    ["A", "Können Sie mir keine Schlaftabletten geben?", "ألا يمكنك أن تعطيني حبوب نوم؟"],
    ["B", "Schlaftabletten helfen nur kurz und können abhängig machen. | Ich möchte Ihnen lieber eine Beratung empfehlen, zum Beispiel bei der Migrationsberatung oder einer Psychologin.", "حبوب النوم تساعد لوقت قصير فقط وقد تسبب الإدمان. | أفضّل أن أنصحك باستشارة، مثلاً عند استشارة المهاجرين أو عند أخصائية نفسية."],
    ["A", "Ich überlege es mir. | Danke, dass Sie zuhören.", "سأفكر في ذلك. | شكراً لأنك تستمعين."]
  ],
  phrases: [
    ["beim Einschlafen", "عند بداية النوم"],
    ["nachts aufwachen", "الاستيقاظ في الليل"],
    ["Ich liege lange wach", "أبقى مستيقظة طويلاً"],
    ["an alles Mögliche denken", "التفكير في كل شيء"],
    ["Sorgen, die Sie belasten", "هموم تثقل عليك"],
    ["Ich mache mir viele Sorgen", "أنا قلقة كثيراً"],
    ["Das hält den Kopf wach", "هذا يبقي الرأس مستيقظاً"],
    ["das Handy weglegen", "وضع الهاتف جانباً"],
    ["können abhängig machen", "قد تسبب الإدمان"]
  ],
  vocab: [
    ["einschlafen", "ينام / يغفو"],
    ["aufwachen", "يستيقظ"],
    ["die Sorge, -n", "الهمّ / القلق"],
    ["belasten", "يثقل / يرهق"],
    ["die Schlaftablette, -n", "حبة النوم"],
    ["abhängig", "مدمن / معتمد على"],
    ["die Beratung, -en", "الاستشارة"]
  ],
  tip: "«Ich mache mir Sorgen» = أنا قلق. الحديث عن الضغط النفسي عند الطبيب أمر طبيعي في ألمانيا، والطبيب ملزم بالسرية. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Welches Schlafproblem hat Frau Mona?", qa: "ما مشكلة النوم عندها؟", o: ["Nur Einschlafen", "Nur Aufwachen", "Beides"], a: 2, e: "«Beides»." },
    { q: "Warum macht sie sich Sorgen?", qa: "لماذا هي قلقة؟", o: ["Wegen der Arbeit", "Ihre Familie ist in der Türkei", "Wegen des Geldes"], a: 1, e: "«meine Familie ist noch in der Türkei»." },
    { q: "Was soll sie vor dem Schlafen tun?", qa: "ماذا تفعل قبل النوم؟", o: ["Nachrichten lesen", "Das Handy weglegen", "Kaffee trinken"], a: 1, e: "«eine Stunde vor dem Schlafen das Handy wegzulegen»." },
    { q: "Warum gibt die Ärztin keine Schlaftabletten?", qa: "لماذا لا تعطي حبوب نوم؟", o: ["Sie sind zu teuer", "Sie helfen nur kurz und können abhängig machen", "Sie sind verboten"], a: 1, e: "هذا ما قالته الطبيبة." },
    { q: "Um wie viel Uhr wacht sie nachts auf?", qa: "في أي ساعة تستيقظ ليلاً؟", t: 1, a: ["drei", "3", "um drei", "drei uhr", "um drei uhr", "3 uhr"], s: "Um drei Uhr.", e: "«um drei Uhr bin ich wieder wach»." }
  ]
},
{
  id: "med35", col: "med", level: 3, topic: "arzt",
  title: "Wenn die Seele leidet", title_ar: "عندما تتعب النفس",
  setting_ar: "السيد قاسم يشعر منذ أشهر بالحزن وفقدان الطاقة. يتحدث بحذر مع طبيبه. الحوار هادئ ومحترم.",
  speakers: { A: { name: "Herr Qasim", role: "مريض", g: "m" }, B: { name: "Dr. Neumann", role: "طبيب العائلة", g: "m" } },
  lines: [
    ["A", "Herr Doktor, es fällt mir schwer, darüber zu sprechen. | Ich bin seit Monaten nicht mehr ich selbst.", "دكتور، يصعب عليّ أن أتحدث عن ذلك. | منذ أشهر لم أعد أنا نفسي."],
    ["B", "Nehmen Sie sich Zeit. | Was hat sich verändert?", "خذ وقتك. | ما الذي تغيّر؟"],
    ["A", "Ich habe zu nichts mehr Lust, nicht einmal zu Dingen, die mir früher Spaß gemacht haben. | Ich ziehe mich von Freunden zurück.", "لم تعد لدي رغبة في أي شيء، ولا حتى في الأشياء التي كانت تمتعني سابقاً. | أبتعد عن أصدقائي."],
    ["B", "Danke, dass Sie mir das sagen. | Das ist ein mutiger Schritt. | Wie schlafen und essen Sie?", "شكراً لأنك تخبرني بذلك. | هذه خطوة شجاعة. | كيف نومك وأكلك؟"],
    ["A", "Ich schlafe viel, aber ich bin trotzdem immer erschöpft. | Appetit habe ich kaum.", "أنام كثيراً، لكنني مع ذلك منهك دائماً. | بالكاد عندي شهية."],
    ["B", "Ich muss Sie etwas Wichtiges fragen: | Haben Sie manchmal Gedanken, sich das Leben zu nehmen?", "يجب أن أسألك شيئاً مهماً: | هل تأتيك أحياناً أفكار بإنهاء حياتك؟"],
    ["A", "Nein, so weit ist es nicht. | Aber manchmal denke ich, alles ist sinnlos.", "لا، لم يصل الأمر إلى هذا الحد. | لكنني أفكر أحياناً أن كل شيء بلا معنى."],
    ["B", "Ich bin froh, dass Sie gekommen sind. | Das klingt nach einer Depression, und die kann man gut behandeln.", "أنا سعيد لأنك جئت. | هذا يبدو كاكتئاب، ويمكن علاجه جيداً."],
    ["A", "Muss ich in eine Klinik?", "هل يجب أن أذهب إلى مصحة؟"],
    ["B", "Nicht unbedingt. | Ich gebe Ihnen eine Überweisung zur Psychotherapie, und wir sehen uns in zwei Wochen wieder. | Wenn es Ihnen plötzlich viel schlechter geht, können Sie jederzeit die 112 rufen oder in die Notaufnahme gehen.", "ليس بالضرورة. | سأعطيك تحويلاً إلى العلاج النفسي، ونلتقي بعد أسبوعين. | إذا ساءت حالتك فجأة كثيراً، يمكنك في أي وقت الاتصال بـ112 أو الذهاب إلى الطوارئ."],
    ["A", "Danke. | Es tut gut, dass mir jemand zuhört.", "شكراً. | من الجيد أن أحداً يستمع إليّ."]
  ],
  phrases: [
    ["Es fällt mir schwer", "يصعب عليّ"],
    ["nicht mehr ich selbst", "لم أعد أنا نفسي"],
    ["Nehmen Sie sich Zeit", "خذ وقتك"],
    ["zu nichts mehr Lust haben", "لا رغبة في أي شيء"],
    ["sich zurückziehen", "الانعزال / الابتعاد"],
    ["ein mutiger Schritt", "خطوة شجاعة"],
    ["so weit ist es nicht", "لم يصل الأمر إلى هذا الحد"],
    ["kann man gut behandeln", "يمكن علاجه جيداً"],
    ["Es tut gut", "هذا مريح / من الجيد"]
  ],
  vocab: [
    ["die Seele, -n", "النفس / الروح"],
    ["die Lust", "الرغبة"],
    ["erschöpft", "منهك"],
    ["der Appetit", "الشهية"],
    ["sinnlos", "بلا معنى"],
    ["die Depression, -en", "الاكتئاب"],
    ["die Psychotherapie", "العلاج النفسي"]
  ],
  tip: "الحديث عن الحالة النفسية ليس عيباً. جمل مفيدة: «Ich bin seit Wochen sehr traurig», «Ich habe keine Energie». في حالة الخطر الشديد: 112 أو أقرب قسم طوارئ. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was ist das Problem von Herrn Qasim?", qa: "ما مشكلة السيد قاسم؟", o: ["Rückenschmerzen", "Er hat zu nichts mehr Lust und ist immer erschöpft", "Er hat Fieber"], a: 1, e: "«Ich habe zu nichts mehr Lust»." },
    { q: "Wie reagiert der Arzt?", qa: "كيف يتصرف الطبيب؟", o: ["Er lacht", "Er bedankt sich und nimmt es ernst", "Er schickt ihn weg"], a: 1, e: "«Danke, dass Sie mir das sagen … mutiger Schritt»." },
    { q: "Was bekommt er?", qa: "ماذا يأخذ؟", o: ["Schlaftabletten", "Eine Überweisung zur Psychotherapie", "Eine Krankmeldung für ein Jahr"], a: 1, e: "«Überweisung zur Psychotherapie»." },
    { q: "Was bedeutet „Es fällt mir schwer“?", qa: "ما معنى Es fällt mir schwer؟", o: ["يصعب عليّ", "وقعتُ", "هو ثقيل"], a: 0, e: "تعبير مهم للتعبير عن الصعوبة." },
    { q: "Wann sehen sich Arzt und Patient wieder? (in zwei …)", qa: "متى يلتقيان مرة أخرى؟", t: 1, a: ["wochen", "zwei wochen", "in zwei wochen"], s: "In zwei Wochen.", e: "«wir sehen uns in zwei Wochen wieder»." }
  ]
},
{
  id: "med36", col: "med", level: 3, topic: "termin",
  title: "Facharzttermin über die Terminservicestelle", title_ar: "موعد عند المختص عبر مركز المواعيد",
  setting_ar: "السيدة ريم تحتاج موعداً عند طبيب أعصاب، وكل العيادات تقول «بعد أربعة أشهر». تتصل بمركز خدمة المواعيد.",
  speakers: { A: { name: "Herr Busch", role: "موظف في مركز خدمة المواعيد", g: "m" }, B: { name: "Frau Reem", role: "مريضة", g: "f" } },
  lines: [
    ["A", "Terminservicestelle, guten Tag. | Wie kann ich Ihnen helfen?", "مركز خدمة المواعيد، نهارك سعيد. | كيف يمكنني مساعدتك؟"],
    ["B", "Guten Tag. | Ich habe eine Überweisung zum Neurologen, aber überall bekomme ich erst in vier Monaten einen Termin.", "نهارك سعيد. | عندي تحويل إلى طبيب أعصاب، لكنني في كل مكان لا أحصل على موعد إلا بعد أربعة أشهر."],
    ["A", "Steht auf Ihrer Überweisung ein Vermittlungscode? | Das ist ein Code mit zwölf Zeichen, meistens oben rechts.", "هل على تحويلك رمز وساطة؟ | هو رمز من اثني عشر حرفاً ورقماً، غالباً في الأعلى يميناً."],
    ["B", "Moment … | Ja, hier steht ein Code.", "لحظة … | نعم، هنا يوجد رمز."],
    ["A", "Sehr gut. | Dann kann ich Ihnen einen Termin vermitteln. | Wie weit können Sie fahren?", "ممتاز. | إذن أستطيع أن أرتب لك موعداً. | إلى أي مسافة تستطيعين السفر؟"],
    ["B", "Ich habe kein Auto, aber mit dem Zug bis Duisburg ist okay.", "ليس عندي سيارة، لكن بالقطار حتى دويسبورغ لا بأس."],
    ["A", "Ich habe einen Termin am 12. Dezember um 9:40 Uhr in Duisburg-Mitte. | Passt Ihnen das?", "عندي موعد في 12 ديسمبر الساعة 9:40 في وسط دويسبورغ. | هل يناسبك ذلك؟"],
    ["B", "Ja, das passt. | Muss ich etwas Besonderes beachten?", "نعم، يناسبني. | هل يجب أن أنتبه لشيء خاص؟"],
    ["A", "Bringen Sie die Überweisung und Ihre Karte mit. | Wenn Sie nicht kommen können, sagen Sie den Termin bitte rechtzeitig ab, damit ihn jemand anderes bekommt.", "أحضري التحويل وبطاقتك. | إذا لم تستطيعي المجيء، ألغي الموعد في الوقت المناسب من فضلك، حتى يحصل عليه شخص آخر."],
    ["B", "Selbstverständlich. | Bekomme ich eine Bestätigung?", "طبعاً. | هل أحصل على تأكيد؟"],
    ["A", "Ja, per SMS mit Adresse und Uhrzeit.", "نعم، برسالة قصيرة فيها العنوان والوقت."]
  ],
  phrases: [
    ["Wie kann ich Ihnen helfen?", "كيف يمكنني مساعدتك؟"],
    ["erst in vier Monaten", "فقط بعد أربعة أشهر"],
    ["einen Termin vermitteln", "ترتيب موعد (كوسيط)"],
    ["Wie weit können Sie fahren?", "إلى أي مسافة تستطيعين السفر؟"],
    ["Passt Ihnen das?", "هل يناسبك ذلك؟"],
    ["Muss ich etwas Besonderes beachten?", "هل أنتبه لشيء خاص؟"],
    ["den Termin rechtzeitig absagen", "إلغاء الموعد في الوقت المناسب"],
    ["Bekomme ich eine Bestätigung?", "هل أحصل على تأكيد؟"]
  ],
  vocab: [
    ["die Terminservicestelle", "مركز خدمة المواعيد"],
    ["der Neurologe, -n", "طبيب الأعصاب"],
    ["der Vermittlungscode", "رمز الوساطة (على التحويل)"],
    ["vermitteln", "يتوسط / يرتّب"],
    ["rechtzeitig", "في الوقت المناسب"],
    ["absagen", "يلغي (موعداً)"],
    ["die Bestätigung, -en", "التأكيد"]
  ],
  tip: "مركز خدمة المواعيد يُتصل به عبر 116 117 أو موقع eTerminservice. إن كان على التحويل «رمز وساطة» (Vermittlungscode) فاحتفظ به. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wohin hat Frau Reem eine Überweisung?", qa: "إلى من التحويل؟", o: ["Zum Zahnarzt", "Zum Neurologen", "Zum Hautarzt"], a: 1, e: "«Überweisung zum Neurologen»." },
    { q: "Was steht auf der Überweisung?", qa: "ماذا يوجد على التحويل؟", o: ["Ihre IBAN", "Ein Vermittlungscode", "Ihr Geburtsort"], a: 1, e: "«ein Code mit zwölf Zeichen»." },
    { q: "Wo ist der Termin?", qa: "أين الموعد؟", o: ["In Wesel", "In Duisburg", "In Köln"], a: 1, e: "«in Duisburg-Mitte»." },
    { q: "Was soll sie tun, wenn sie nicht kommen kann?", qa: "ماذا تفعل إن لم تستطع المجيء؟", o: ["Nichts", "Rechtzeitig absagen", "Eine Freundin schicken"], a: 1, e: "«sagen Sie den Termin bitte rechtzeitig ab»." },
    { q: "Wie bekommt sie die Bestätigung? (per …)", qa: "كيف تحصل على التأكيد؟", t: 1, a: ["sms", "per sms"], s: "Per SMS.", e: "SMS = رسالة قصيرة." }
  ]
},
{
  id: "med37", col: "med", level: 3, topic: "arzt",
  title: "Aufnahme im Krankenhaus vor der OP", title_ar: "الدخول إلى المستشفى قبل العملية",
  setting_ar: "السيد فراس يدخل المستشفى لعملية فتق مخطط لها. الطبيبة تشرح وتطلب توقيعه.",
  speakers: { A: { name: "Dr. Meier", role: "طبيبة جراحة", g: "f" }, B: { name: "Herr Firas", role: "مريض", g: "m" } },
  lines: [
    ["A", "Guten Morgen, Herr Firas. | Ich bespreche heute mit Ihnen die Operation morgen.", "صباح الخير يا سيد فراس. | سأناقش معك اليوم العملية التي ستُجرى غداً."],
    ["B", "Ich bin ein bisschen nervös. | Wie lange dauert die Operation?", "أنا متوتر قليلاً. | كم تستغرق العملية؟"],
    ["A", "Etwa eine Stunde. | Wir operieren den Leistenbruch minimalinvasiv, also mit kleinen Schnitten.", "حوالي ساعة. | سنجري عملية الفتق الإربي بطريقة طفيفة التوغل، أي بشقوق صغيرة."],
    ["B", "Bekomme ich eine Vollnarkose?", "هل سأحصل على تخدير كامل؟"],
    ["A", "Ja. | Die Narkoseärztin kommt heute Nachmittag noch zu Ihnen und erklärt alles. | Ab Mitternacht dürfen Sie nichts mehr essen.", "نعم. | طبيبة التخدير ستأتي إليك اليوم بعد الظهر وتشرح كل شيء. | ابتداءً من منتصف الليل لا يُسمح لك أن تأكل شيئاً."],
    ["B", "Und trinken?", "والشرب؟"],
    ["A", "Wasser oder Tee ohne Zucker noch bis zwei Stunden vor der OP, das sagt Ihnen die Pflege genau.", "الماء أو الشاي بلا سكر حتى ساعتين قبل العملية، والتمريض سيخبرك بالضبط."],
    ["B", "Welche Risiken gibt es?", "ما هي المخاطر؟"],
    ["A", "Wie bei jeder Operation: Blutungen, Infektionen, selten Nervenschmerzen. | Das steht alles in diesem Aufklärungsbogen. | Lesen Sie ihn bitte in Ruhe und fragen Sie, wenn etwas unklar ist.", "كما في أي عملية: نزيف، عدوى، ونادراً ألم في الأعصاب. | كل ذلك مكتوب في ورقة التوضيح هذه. | اقرأها بهدوء من فضلك واسأل إن كان شيء غير واضح."],
    ["B", "Kann ich das auf Arabisch bekommen? | Mein Deutsch ist gut, aber medizinische Wörter sind schwer.", "هل يمكنني الحصول عليها بالعربية؟ | ألمانيتي جيدة، لكن الكلمات الطبية صعبة."],
    ["A", "Wir haben die Bögen in mehreren Sprachen, ich bringe Ihnen eine arabische Version. | Unterschreiben Sie bitte erst, wenn Sie alles verstanden haben.", "عندنا الأوراق بعدة لغات، سأحضر لك نسخة عربية. | لا توقّع إلا بعد أن تفهم كل شيء من فضلك."]
  ],
  phrases: [
    ["Ich bespreche mit Ihnen die Operation", "سأناقش معك العملية"],
    ["Wie lange dauert die Operation?", "كم تستغرق العملية؟"],
    ["mit kleinen Schnitten", "بشقوق صغيرة"],
    ["Bekomme ich eine Vollnarkose?", "هل سأحصل على تخدير كامل؟"],
    ["Ab Mitternacht nichts mehr essen", "لا أكل ابتداءً من منتصف الليل"],
    ["Welche Risiken gibt es?", "ما هي المخاطر؟"],
    ["Lesen Sie ihn in Ruhe", "اقرأها بهدوء"],
    ["wenn etwas unklar ist", "إن كان شيء غير واضح"],
    ["erst unterschreiben, wenn Sie alles verstanden haben", "لا توقّع إلا بعد فهم كل شيء"]
  ],
  vocab: [
    ["die Operation (OP), -en", "العملية الجراحية"],
    ["der Leistenbruch", "الفتق الإربي"],
    ["die Vollnarkose", "التخدير الكامل"],
    ["die Narkoseärztin", "طبيبة التخدير"],
    ["das Risiko, Risiken", "الخطر / المخاطرة"],
    ["die Blutung, -en", "النزيف"],
    ["der Aufklärungsbogen, -bögen", "ورقة توضيح المخاطر (للتوقيع)"],
    ["unterschreiben", "يوقّع"]
  ],
  tip: "من حقك أن تفهم قبل أن توقّع. قل: «Ich möchte das erst verstehen, bevor ich unterschreibe» واطلب مترجماً أو نسخة بلغتك. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wie lange dauert die OP?", qa: "كم تستغرق العملية؟", o: ["Zehn Minuten", "Etwa eine Stunde", "Vier Stunden"], a: 1, e: "«Etwa eine Stunde»." },
    { q: "Ab wann darf er nichts mehr essen?", qa: "متى يتوقف عن الأكل؟", o: ["Ab 18 Uhr", "Ab Mitternacht", "Ab dem Frühstück"], a: 1, e: "«Ab Mitternacht dürfen Sie nichts mehr essen»." },
    { q: "Was ist ein „Aufklärungsbogen“?", qa: "ما هو Aufklärungsbogen؟", o: ["Eine Rechnung", "Ein Formular über die Risiken", "Ein Rezept"], a: 1, e: "فيه المخاطر ويوقّع عليه المريض." },
    { q: "Wann soll er unterschreiben?", qa: "متى يوقّع؟", o: ["Sofort", "Wenn er alles verstanden hat", "Nach der OP"], a: 1, e: "«erst, wenn Sie alles verstanden haben»." },
    { q: "Wer kommt am Nachmittag? (die …)", qa: "من يأتي بعد الظهر؟", t: 1, a: ["narkoseärztin", "die narkoseärztin", "narkosearztin"], s: "Die Narkoseärztin.", e: "طبيبة التخدير تشرح التخدير." }
  ]
},
{
  id: "med38", col: "med", level: 3, topic: "arzt",
  title: "Entlassung aus dem Krankenhaus", title_ar: "الخروج من المستشفى",
  setting_ar: "بعد العملية بيومين يخرج السيد فراس. الطبيبة تعطيه التعليمات.",
  speakers: { A: { name: "Dr. Meier", role: "طبيبة جراحة", g: "f" }, B: { name: "Herr Firas", role: "مريض", g: "m" } },
  lines: [
    ["A", "Herr Firas, die Wunden heilen gut. | Sie dürfen heute nach Hause.", "سيد فراس، الجروح تلتئم جيداً. | يُسمح لك اليوم بالعودة إلى البيت."],
    ["B", "Das freut mich. | Worauf muss ich zu Hause achten?", "هذا يسعدني. | على ماذا يجب أن أنتبه في البيت؟"],
    ["A", "Bitte heben Sie vier Wochen lang nichts, was schwerer als fünf Kilo ist.", "من فضلك لا ترفع لمدة أربعة أسابيع أي شيء أثقل من خمسة كيلوغرامات."],
    ["B", "Das ist schwierig. | Ich habe zwei kleine Kinder, die ich oft trage.", "هذا صعب. | عندي طفلان صغيران أحملهما كثيراً."],
    ["A", "Dann muss Ihnen in dieser Zeit jemand helfen. | Spazierengehen ist aber gut und sogar wichtig.", "إذن يجب أن يساعدك أحد في هذه الفترة. | لكن المشي جيد بل ومهم."],
    ["B", "Wann darf ich duschen?", "متى يُسمح لي بالاستحمام؟"],
    ["A", "Ab morgen, die Pflaster sind wasserdicht. | Baden oder Schwimmen erst, wenn die Wunden ganz zu sind.", "ابتداءً من الغد، اللاصقات مقاومة للماء. | أما الحمّام في البانيو أو السباحة فبعد أن تلتئم الجروح تماماً."],
    ["B", "Wer zieht die Fäden?", "من يزيل الخيوط؟"],
    ["A", "Die Fäden lösen sich von selbst auf. | Sie gehen in einer Woche zur Kontrolle zu Ihrem Hausarzt. | Hier ist der Entlassbrief für ihn.", "الخيوط تذوب من تلقاء نفسها. | ستذهب بعد أسبوع إلى طبيب العائلة للمراجعة. | هذه رسالة الخروج له."],
    ["B", "Und wenn die Wunde rot wird oder ich Fieber bekomme?", "وإذا احمرّ الجرح أو أصابتني حرارة؟"],
    ["A", "Dann gehen Sie bitte sofort zum Arzt oder kommen hierher in die Notaufnahme. | Alles Gute!", "عندها اذهب فوراً إلى الطبيب أو تعال إلى هنا إلى الطوارئ. | كل التوفيق!"]
  ],
  phrases: [
    ["Die Wunden heilen gut", "الجروح تلتئم جيداً"],
    ["Sie dürfen nach Hause", "يُسمح لك بالعودة إلى البيت"],
    ["Worauf muss ich achten?", "على ماذا يجب أن أنتبه؟"],
    ["schwerer als fünf Kilo", "أثقل من خمسة كيلوغرامات"],
    ["Spazierengehen ist sogar wichtig", "المشي بل ومهم"],
    ["wenn die Wunden ganz zu sind", "عندما تلتئم الجروح تماماً"],
    ["Die Fäden lösen sich von selbst auf", "الخيوط تذوب من تلقاء نفسها"],
    ["zur Kontrolle", "للمراجعة"]
  ],
  vocab: [
    ["die Entlassung", "الخروج (من المستشفى)"],
    ["heilen", "يلتئم / يشفى"],
    ["wasserdicht", "مقاوم للماء"],
    ["der Faden, Fäden", "الخيط (الغرزة)"],
    ["sich auflösen", "يذوب"],
    ["der Entlassbrief, -e", "رسالة الخروج (تقرير المستشفى)"],
    ["die Kontrolle, -n", "المراجعة / الفحص"]
  ],
  tip: "احفظ «Entlassbrief» وخذه إلى طبيب العائلة. واسأل قبل الخروج: «Brauche ich eine Krankschreibung?» إن كنت تعمل. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wie lange darf er nichts Schweres heben?", qa: "كم مدة عدم رفع الثقيل؟", o: ["Eine Woche", "Vier Wochen", "Ein Jahr"], a: 1, e: "«vier Wochen lang»." },
    { q: "Ab wann darf er duschen?", qa: "متى يستحم؟", o: ["Sofort", "Ab morgen", "In vier Wochen"], a: 1, e: "«Ab morgen»." },
    { q: "Was passiert mit den Fäden?", qa: "ماذا يحدث للخيوط؟", o: ["Der Hausarzt zieht sie", "Sie lösen sich von selbst auf", "Er zieht sie selbst"], a: 1, e: "«lösen sich von selbst auf»." },
    { q: "Was ist der „Entlassbrief“?", qa: "ما هو Entlassbrief؟", o: ["رسالة/تقرير الخروج للطبيب", "فاتورة المستشفى", "إذن العمل"], a: 0, e: "يُعطى لطبيب العائلة." },
    { q: "Wie viel Kilo darf er höchstens heben?", qa: "كم كيلوغراماً أقصى ما يرفع؟", t: 1, a: ["fünf", "5", "fünf kilo", "5 kilo"], s: "Fünf Kilo.", e: "«schwerer als fünf Kilo»." }
  ]
},
{
  id: "med39", col: "med", level: 2, topic: "arzt",
  title: "Wundkontrolle beim Hausarzt", title_ar: "مراجعة الجرح عند طبيب العائلة",
  setting_ar: "بعد أسبوع يأتي السيد فراس إلى طبيب العائلة مع رسالة المستشفى.",
  speakers: { A: { name: "Herr Firas", role: "مريض", g: "m" }, B: { name: "Dr. Yilmaz", role: "طبيب العائلة", g: "m" } },
  lines: [
    ["A", "Guten Tag, ich komme zur Wundkontrolle nach meiner Leistenbruch-OP. | Hier ist der Brief vom Krankenhaus.", "نهارك سعيد، جئت لمراجعة الجرح بعد عملية الفتق. | هذه رسالة المستشفى."],
    ["B", "Danke. | Wie geht es Ihnen? | Haben Sie noch Schmerzen?", "شكراً. | كيف حالك؟ | هل ما زال عندك ألم؟"],
    ["A", "Nur ein bisschen, wenn ich aufstehe oder huste.", "قليلاً فقط، عندما أنهض أو أسعل."],
    ["B", "Das ist normal. | Ich nehme mal die Pflaster ab.", "هذا طبيعي. | سأنزع اللاصقات."],
    ["B", "Sieht gut aus. | Keine Rötung, keine Schwellung.", "يبدو جيداً. | لا احمرار ولا انتفاخ."],
    ["A", "Gott sei Dank. | Wann kann ich wieder arbeiten? | Ich bin Busfahrer.", "الحمد لله. | متى أستطيع العودة إلى العمل؟ | أنا سائق حافلة."],
    ["B", "Als Busfahrer sitzen Sie lange, und Sie müssen auch mal schnell bremsen. | Ich würde Sie noch eine Woche krankschreiben.", "كسائق حافلة تجلس طويلاً، وعليك أحياناً أن تكبح بسرعة. | سأعطيك إجازة مرضية لأسبوع آخر."],
    ["A", "Ist das eine neue Krankmeldung oder eine Verlängerung?", "هل هذه شهادة جديدة أم تمديد؟"],
    ["B", "Eine Folgebescheinigung, also eine Verlängerung. | Die geht auch elektronisch an Ihre Krankenkasse.", "شهادة متابعة، أي تمديد. | وتذهب أيضاً إلكترونياً إلى شركة تأمينك."],
    ["A", "Gut, dann rufe ich gleich meinen Chef an.", "جيد، إذن أتصل بمديري فوراً."],
    ["B", "Genau. | Und kommen Sie in einer Woche noch einmal, dann schauen wir weiter.", "بالضبط. | وتعال مرة أخرى بعد أسبوع، وعندها نرى."]
  ],
  phrases: [
    ["Ich komme zur Wundkontrolle", "جئت لمراجعة الجرح"],
    ["Haben Sie noch Schmerzen?", "هل ما زال عندك ألم؟"],
    ["Ich nehme die Pflaster ab", "سأنزع اللاصقات"],
    ["Sieht gut aus", "يبدو جيداً"],
    ["keine Rötung, keine Schwellung", "لا احمرار ولا انتفاخ"],
    ["Wann kann ich wieder arbeiten?", "متى أستطيع العودة إلى العمل؟"],
    ["noch eine Woche krankschreiben", "إجازة مرضية لأسبوع آخر"],
    ["dann schauen wir weiter", "عندها نرى"]
  ],
  vocab: [
    ["die Wundkontrolle", "مراجعة الجرح"],
    ["abnehmen", "ينزع"],
    ["die Rötung", "الاحمرار"],
    ["die Schwellung", "الانتفاخ"],
    ["die Folgebescheinigung", "شهادة المتابعة (تمديد الإجازة المرضية)"],
    ["die Verlängerung", "التمديد"],
    ["bremsen", "يكبح / يفرمل"]
  ],
  tip: "«Erstbescheinigung» = الشهادة الأولى، «Folgebescheinigung» = تمديدها. في كل مرة أخبر صاحب العمل بالتاريخ الجديد. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wann hat Herr Firas noch Schmerzen?", qa: "متى ما زال يتألم؟", o: ["Beim Schlafen", "Beim Aufstehen oder Husten", "Nie"], a: 1, e: "«wenn ich aufstehe oder huste»." },
    { q: "Wie sieht die Wunde aus?", qa: "كيف يبدو الجرح؟", o: ["Rot und dick", "Gut, ohne Rötung und Schwellung", "Offen"], a: 1, e: "«Keine Rötung, keine Schwellung»." },
    { q: "Was ist eine „Folgebescheinigung“?", qa: "ما هي Folgebescheinigung؟", o: ["تمديد الإجازة المرضية", "شهادة عمل", "وصفة"], a: 0, e: "«also eine Verlängerung»." },
    { q: "Wen ruft er gleich an?", qa: "بمن يتصل فوراً؟", o: ["Die Krankenkasse", "Seinen Chef", "Seine Frau"], a: 1, e: "«dann rufe ich gleich meinen Chef an»." },
    { q: "Was ist Herr Firas von Beruf?", qa: "ما مهنته؟", t: 1, a: ["busfahrer", "ein busfahrer", "ich bin busfahrer"], s: "Busfahrer.", e: "«Ich bin Busfahrer»." }
  ]
},
{
  id: "med40", col: "med", level: 2, topic: "arzt",
  title: "Röntgen nach einem Sturz", title_ar: "أشعة بعد السقوط",
  setting_ar: "السيدة نادية تزحلقت على الجليد ووقعت على يدها. في الطوارئ تحصل على صورة أشعة.",
  speakers: { A: { name: "Dr. Wolf", role: "طبيب في الطوارئ", g: "m" }, B: { name: "Frau Nadia", role: "مصابة", g: "f" } },
  lines: [
    ["A", "Wie sind Sie gestürzt, Frau Nadia?", "كيف سقطتِ يا سيدة نادية؟"],
    ["B", "Auf dem Gehweg war Glatteis. | Ich bin ausgerutscht und habe mich mit der Hand abgefangen.", "كان هناك جليد على الرصيف. | تزحلقت وسندت نفسي بيدي."],
    ["A", "Welche Hand? | Können Sie die Finger bewegen?", "أي يد؟ | هل تستطيعين تحريك أصابعك؟"],
    ["B", "Die linke. | Die Finger gehen, aber das Handgelenk tut höllisch weh und ist geschwollen.", "اليسرى. | الأصابع تتحرك، لكن الرسغ يؤلمني بشدة ومنتفخ."],
    ["A", "Wir machen ein Röntgenbild. | Sind Sie schwanger oder könnten Sie schwanger sein?", "سنعمل صورة أشعة. | هل أنت حامل أو يمكن أن تكوني حاملاً؟"],
    ["B", "Nein.", "لا."],
    ["A", "Das Bild zeigt einen Bruch am Handgelenk. | Er ist zum Glück nicht verschoben.", "الصورة تُظهر كسراً في الرسغ. | لحسن الحظ ليس مُزاحاً."],
    ["B", "Muss das operiert werden?", "هل يحتاج إلى عملية؟"],
    ["A", "Nein, Sie bekommen einen Gips für etwa sechs Wochen. | Halten Sie die Hand möglichst hoch, das hilft gegen die Schwellung.", "لا، ستحصلين على جبس لمدة ستة أسابيع تقريباً. | أبقي اليد مرتفعة قدر الإمكان، فهذا يساعد ضد الانتفاخ."],
    ["B", "Ich bin Linkshänderin. | Wie soll ich arbeiten?", "أنا أستعمل يدي اليسرى. | كيف سأعمل؟"],
    ["A", "Mit Gips können Sie wahrscheinlich nicht arbeiten. | Sie bekommen eine Krankschreibung, und nächste Woche kontrollieren wir das Röntgenbild noch einmal.", "مع الجبس على الأرجح لا تستطيعين العمل. | ستحصلين على إجازة مرضية، والأسبوع القادم نراجع صورة الأشعة مرة أخرى."]
  ],
  phrases: [
    ["Wie sind Sie gestürzt?", "كيف سقطتِ؟"],
    ["Ich bin ausgerutscht", "تزحلقت"],
    ["mich mit der Hand abgefangen", "سندت نفسي بيدي"],
    ["tut höllisch weh", "يؤلم بشدة (عامي)"],
    ["könnten Sie schwanger sein?", "هل يمكن أن تكوني حاملاً؟"],
    ["einen Bruch am Handgelenk", "كسر في الرسغ"],
    ["zum Glück nicht verschoben", "لحسن الحظ ليس مُزاحاً"],
    ["die Hand möglichst hoch halten", "إبقاء اليد مرتفعة قدر الإمكان"]
  ],
  vocab: [
    ["der Sturz, Stürze", "السقوط"],
    ["das Glatteis", "الجليد الزلق"],
    ["ausrutschen", "يتزحلق"],
    ["das Handgelenk, -e", "الرسغ / المعصم"],
    ["der Bruch, Brüche", "الكسر"],
    ["der Gips", "الجبس"],
    ["die Linkshänderin", "التي تستعمل اليد اليسرى"]
  ],
  tip: "قبل الأشعة تُسأل النساء دائماً: «Sind Sie schwanger?» — هذا سؤال روتيني للأمان. «höllisch» تعبير عامي يعني «بشدة جداً». (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Warum ist Frau Nadia gestürzt?", qa: "لماذا سقطت؟", o: ["Sie ist gestolpert", "Glatteis", "Ein Fahrrad"], a: 1, e: "«Auf dem Gehweg war Glatteis»." },
    { q: "Was zeigt das Röntgenbild?", qa: "ماذا تُظهر الأشعة؟", o: ["Nichts", "Einen Bruch am Handgelenk", "Einen Bruch am Arm"], a: 1, e: "«einen Bruch am Handgelenk»." },
    { q: "Wie lange bekommt sie einen Gips?", qa: "كم مدة الجبس؟", o: ["Zwei Wochen", "Etwa sechs Wochen", "Drei Monate"], a: 1, e: "«für etwa sechs Wochen»." },
    { q: "Was bedeutet „Linkshänderin“?", qa: "ما معنى Linkshänderin؟", o: ["تكتب وتعمل باليد اليسرى", "تعمل في اليسار", "مريضة باليد"], a: 0, e: "links = يسار، die Hand = يد." },
    { q: "Welche Hand ist verletzt? (die …)", qa: "أي يد مصابة؟", t: 1, a: ["linke", "die linke", "links", "linke hand"], s: "Die linke Hand.", e: "«Die linke»." }
  ]
},
{
  id: "med41", col: "med", level: 3, topic: "arzt",
  title: "Check-up beim Hausarzt", title_ar: "الفحص الشامل الدوري",
  setting_ar: "السيد عادل عمره 36 سنة ويسأل عن الفحص الوقائي الشامل.",
  speakers: { A: { name: "Herr Adel", role: "مريض", g: "m" }, B: { name: "Dr. Hoffmann", role: "طبيب العائلة", g: "m" } },
  lines: [
    ["A", "Ich habe gehört, dass man ab 35 einen Check-up machen kann. | Stimmt das?", "سمعت أنه يمكن عمل فحص شامل ابتداءً من سن 35. | هل هذا صحيح؟"],
    ["B", "Ja, das stimmt. | Die Krankenkasse bezahlt die Gesundheitsuntersuchung regelmäßig.", "نعم، هذا صحيح. | شركة التأمين تدفع الفحص الصحي بشكل دوري."],
    ["A", "Was wird da genau gemacht?", "ماذا يُعمل فيه بالضبط؟"],
    ["B", "Wir sprechen über Ihre Vorgeschichte und Ihre Familie, messen den Blutdruck, und es gibt eine Blut- und Urinuntersuchung.", "نتحدث عن تاريخك الصحي وعائلتك، ونقيس الضغط، وهناك فحص للدم والبول."],
    ["A", "Warum ist meine Familie wichtig?", "لماذا عائلتي مهمة؟"],
    ["B", "Manche Krankheiten kommen in Familien häufiger vor, zum Beispiel Herzinfarkt oder Diabetes. | Gibt es so etwas bei Ihren Eltern?", "بعض الأمراض أكثر شيوعاً في بعض العائلات، مثلاً الجلطة القلبية أو السكري. | هل يوجد شيء كهذا عند والديك؟"],
    ["A", "Mein Vater hatte mit fünfzig einen Herzinfarkt.", "أبي أصيب بجلطة قلبية في سن الخمسين."],
    ["B", "Das ist eine wichtige Information. | Dann schauen wir uns Ihre Cholesterinwerte besonders genau an.", "هذه معلومة مهمة. | إذن سننظر إلى قيم الكوليسترول عندك بدقة خاصة."],
    ["A", "Muss ich dafür nüchtern sein?", "هل يجب أن أكون صائماً لذلك؟"],
    ["B", "Ja, bitte kommen Sie morgens nüchtern. | Und bringen Sie, wenn möglich, Urin in einem Becher mit, den bekommen Sie vorne.", "نعم، تعال صباحاً صائماً من فضلك. | وأحضر إن أمكن عيّنة بول في كوب، تحصل عليه في الأمام."],
    ["A", "Alles klar, dann mache ich gleich einen Termin.", "تمام، إذن أحجز موعداً فوراً."]
  ],
  phrases: [
    ["ab 35 einen Check-up machen", "عمل فحص شامل ابتداءً من 35"],
    ["Stimmt das?", "هل هذا صحيح؟"],
    ["Was wird da genau gemacht?", "ماذا يُعمل فيه بالضبط؟"],
    ["kommen in Familien häufiger vor", "أكثر شيوعاً في بعض العائلات"],
    ["Das ist eine wichtige Information", "هذه معلومة مهمة"],
    ["besonders genau anschauen", "النظر بدقة خاصة"],
    ["morgens nüchtern kommen", "المجيء صباحاً صائماً"]
  ],
  vocab: [
    ["die Gesundheitsuntersuchung", "الفحص الصحي الشامل"],
    ["die Vorgeschichte", "التاريخ المرضي"],
    ["der Urin", "البول"],
    ["der Herzinfarkt, -e", "الجلطة القلبية / النوبة القلبية"],
    ["das Cholesterin", "الكوليسترول"],
    ["der Becher, -", "الكوب"]
  ],
  tip: "الطبيب يسأل كثيراً عن «Familienanamnese» أي أمراض العائلة. جهّز: هل في العائلة سكري، ضغط، أمراض قلب، سرطان؟ والمدد الدقيقة للفحوص المجانية اسأل عنها الطبيب أو شركة التأمين. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Ab welchem Alter kann man den Check-up machen?", qa: "من أي عمر يمكن عمل الفحص؟", o: ["Ab 18", "Ab 35", "Ab 60"], a: 1, e: "«ab 35»." },
    { q: "Was hatte der Vater von Herrn Adel?", qa: "ماذا أصاب والده؟", o: ["Diabetes", "Einen Herzinfarkt", "Krebs"], a: 1, e: "«Mein Vater hatte mit fünfzig einen Herzinfarkt»." },
    { q: "Was schaut der Arzt besonders genau an?", qa: "ماذا يفحص الطبيب بدقة خاصة؟", o: ["Die Augen", "Die Cholesterinwerte", "Die Zähne"], a: 1, e: "«Ihre Cholesterinwerte»." },
    { q: "Was soll er mitbringen?", qa: "ماذا يحضر؟", o: ["Ein Foto", "Urin in einem Becher", "Seinen Vater"], a: 1, e: "«Urin in einem Becher»." },
    { q: "Wie soll er morgens kommen?", qa: "كيف يأتي صباحاً؟", t: 1, a: ["nüchtern", "nuechtern"], s: "Nüchtern.", e: "nüchtern = دون أكل." }
  ]
},
{
  id: "med42", col: "med", level: 3, topic: "arzt",
  title: "Cholesterin und Ernährung", title_ar: "الكوليسترول والتغذية",
  setting_ar: "بعد الفحص الشامل يناقش الطبيب مع السيد عادل نتائج الدم ونمط الأكل.",
  speakers: { A: { name: "Dr. Hoffmann", role: "طبيب العائلة", g: "m" }, B: { name: "Herr Adel", role: "مريض", g: "m" } },
  lines: [
    ["A", "Ihre Blutwerte sind größtenteils gut. | Nur das LDL-Cholesterin ist erhöht.", "نتائج دمك جيدة في أغلبها. | فقط الكوليسترول الضار LDL مرتفع."],
    ["B", "Was bedeutet das für mich? | Brauche ich Tabletten?", "ماذا يعني ذلك بالنسبة لي؟ | هل أحتاج حبوباً؟"],
    ["A", "Noch nicht. | Zuerst versuchen wir es drei Monate mit Ernährung und Bewegung.", "ليس بعد. | أولاً نحاول ثلاثة أشهر بالتغذية والحركة."],
    ["B", "Was esse ich denn falsch? | Ich esse eigentlich ganz normal.", "ماذا آكل بشكل خاطئ إذن؟ | أنا آكل بشكل عادي في الحقيقة."],
    ["A", "Erzählen Sie mal, was Sie an einem typischen Tag essen.", "احكِ لي ماذا تأكل في يوم عادي."],
    ["B", "Morgens Weißbrot mit Käse, mittags oft Döner oder Pommes in der Kantine, abends kocht meine Frau, meistens mit viel Öl.", "في الصباح خبز أبيض مع جبن، وفي الظهر غالباً دونر أو بطاطا مقلية في مطعم الشركة، وفي المساء تطبخ زوجتي، غالباً بزيت كثير."],
    ["A", "Da gibt es ein paar Stellschrauben. | Vollkornbrot statt Weißbrot, mehr Gemüse und Hülsenfrüchte, zum Beispiel Linsen und Kichererbsen.", "هناك بعض الأشياء التي يمكن تعديلها. | خبز القمح الكامل بدلاً من الأبيض، وخضار وبقوليات أكثر، مثلاً العدس والحمص."],
    ["B", "Linsen und Kichererbsen esse ich gern, das ist kein Problem.", "العدس والحمص أحبهما، هذه ليست مشكلة."],
    ["A", "Sehr gut. | Und Olivenöl ist besser als Butter, aber auch davon nicht zu viel. | Frittiertes Essen höchstens einmal pro Woche.", "ممتاز. | وزيت الزيتون أفضل من الزبدة، لكن ليس كثيراً منه أيضاً. | الأكل المقلي مرة في الأسبوع على الأكثر."],
    ["B", "Und Sport? | Ich habe wenig Zeit.", "والرياضة؟ | وقتي قليل."],
    ["A", "Dreimal pro Woche eine halbe Stunde Radfahren oder schnelles Gehen reicht schon. | In drei Monaten messen wir noch einmal.", "ثلاث مرات أسبوعياً نصف ساعة ركوب دراجة أو مشي سريع يكفي. | بعد ثلاثة أشهر نقيس مرة أخرى."]
  ],
  phrases: [
    ["größtenteils gut", "جيدة في أغلبها"],
    ["ist erhöht", "مرتفع"],
    ["Was bedeutet das für mich?", "ماذا يعني ذلك بالنسبة لي؟"],
    ["an einem typischen Tag", "في يوم عادي"],
    ["ein paar Stellschrauben", "بعض الأشياء التي يمكن تعديلها"],
    ["Vollkornbrot statt Weißbrot", "خبز القمح الكامل بدلاً من الأبيض"],
    ["höchstens einmal pro Woche", "مرة في الأسبوع على الأكثر"],
    ["reicht schon", "يكفي"]
  ],
  vocab: [
    ["die Ernährung", "التغذية"],
    ["erhöht", "مرتفع"],
    ["die Kantine, -n", "مطعم الشركة / المقصف"],
    ["das Vollkornbrot", "خبز القمح الكامل"],
    ["die Hülsenfrüchte (Pl.)", "البقوليات"],
    ["die Linsen (Pl.)", "العدس"],
    ["die Kichererbsen (Pl.)", "الحمص"],
    ["frittiert", "مقلي"]
  ],
  tip: "«Stellschrauben» حرفياً «براغي ضبط»، ومعناها: أشياء صغيرة يمكن تغييرها. عبارة يحبها الألمان في العمل والحياة. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Welcher Wert ist erhöht?", qa: "أي قيمة مرتفعة؟", o: ["Der Blutzucker", "Das LDL-Cholesterin", "Der Blutdruck"], a: 1, e: "«Nur das LDL-Cholesterin ist erhöht»." },
    { q: "Was isst er mittags oft?", qa: "ماذا يأكل غالباً في الظهر؟", o: ["Salat", "Döner oder Pommes", "Suppe"], a: 1, e: "«mittags oft Döner oder Pommes»." },
    { q: "Was empfiehlt der Arzt statt Weißbrot?", qa: "ماذا ينصح بدل الخبز الأبيض؟", o: ["Toast", "Vollkornbrot", "Kuchen"], a: 1, e: "«Vollkornbrot statt Weißbrot»." },
    { q: "Wie oft frittiertes Essen?", qa: "كم مرة الأكل المقلي؟", o: ["Jeden Tag", "Höchstens einmal pro Woche", "Nie wieder"], a: 1, e: "«höchstens einmal pro Woche»." },
    { q: "In wie vielen Monaten wird noch einmal gemessen?", qa: "بعد كم شهر يُقاس مرة أخرى؟", t: 1, a: ["drei", "3", "drei monaten", "in drei monaten"], s: "In drei Monaten.", e: "«In drei Monaten messen wir noch einmal»." }
  ]
},
{
  id: "med43", col: "med", level: 2, topic: "arzt",
  title: "Schwindel", title_ar: "الدوخة",
  setting_ar: "السيدة سلمى تشعر بالدوار منذ أيام، خاصة عند النهوض.",
  speakers: { A: { name: "Frau Salma", role: "مريضة", g: "f" }, B: { name: "Dr. Weber", role: "طبيبة العائلة", g: "f" } },
  lines: [
    ["A", "Mir ist seit ein paar Tagen oft schwindelig.", "أشعر بالدوخة كثيراً منذ بضعة أيام."],
    ["B", "Wie fühlt sich der Schwindel an? | Dreht sich alles, oder ist Ihnen eher schwarz vor Augen?", "كيف تشعرين بالدوخة؟ | هل يدور كل شيء، أم يسودّ أمام عينيك؟"],
    ["A", "Eher schwarz vor Augen, wenn ich schnell aufstehe. | Dann muss ich mich festhalten.", "أكثر سواداً أمام العينين، عندما أنهض بسرعة. | عندها يجب أن أمسك بشيء."],
    ["B", "Trinken Sie genug? | Wie viel am Tag ungefähr?", "هل تشربين بما يكفي؟ | كم تقريباً في اليوم؟"],
    ["A", "Nicht so viel, vielleicht zwei Tassen Tee. | Bei der Arbeit vergesse ich es oft.", "ليس كثيراً، ربما كوبين من الشاي. | في العمل أنسى غالباً."],
    ["B", "Das ist zu wenig. | Ich messe jetzt Ihren Blutdruck im Liegen und dann im Stehen.", "هذا قليل جداً. | سأقيس الآن ضغطك وأنت مستلقية ثم وأنت واقفة."],
    ["B", "Ihr Blutdruck ist eher niedrig, und im Stehen fällt er noch weiter.", "ضغطك منخفض نوعاً ما، وعند الوقوف ينخفض أكثر."],
    ["A", "Ist das gefährlich?", "هل هذا خطير؟"],
    ["B", "Meistens nicht. | Trinken Sie anderthalb bis zwei Liter am Tag und stehen Sie langsam auf, erst sitzen, dann stehen.", "غالباً لا. | اشربي لتراً ونصفاً إلى لترين في اليوم وانهضي ببطء، اجلسي أولاً ثم قفي."],
    ["A", "Und wenn es nicht besser wird?", "وإذا لم يتحسن؟"],
    ["B", "Dann machen wir noch ein Blutbild und ein EKG. | Und wenn Sie bewusstlos werden oder Brustschmerzen haben, rufen Sie die 112.", "عندها نعمل تحليل دم وتخطيط قلب. | وإذا فقدتِ الوعي أو أصابك ألم في الصدر، اتصلي بـ112."]
  ],
  phrases: [
    ["Mir ist schwindelig", "أشعر بالدوخة"],
    ["Dreht sich alles?", "هل يدور كل شيء؟"],
    ["schwarz vor Augen", "سواد أمام العينين"],
    ["wenn ich schnell aufstehe", "عندما أنهض بسرعة"],
    ["Ich muss mich festhalten", "يجب أن أمسك بشيء"],
    ["im Liegen und im Stehen", "وأنت مستلقية وأنت واقفة"],
    ["erst sitzen, dann stehen", "اجلسي أولاً ثم قفي"],
    ["anderthalb bis zwei Liter", "لتر ونصف إلى لترين"]
  ],
  vocab: [
    ["der Schwindel", "الدوخة / الدوار"],
    ["schwindelig", "دائخ"],
    ["sich festhalten", "يتمسّك بشيء"],
    ["niedrig", "منخفض"],
    ["anderthalb", "واحد ونصف"],
    ["das Blutbild", "تحليل الدم الشامل"],
    ["bewusstlos", "فاقد الوعي"],
    ["das EKG", "تخطيط القلب"]
  ],
  tip: "هناك نوعان من الدوخة: «Drehschwindel» (كل شيء يدور) و«schwarz vor Augen» (سواد أمام العينين). وصف النوع يساعد الطبيب كثيراً. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wann hat Frau Salma Schwindel?", qa: "متى تشعر بالدوخة؟", o: ["Beim Essen", "Wenn sie schnell aufsteht", "Beim Schlafen"], a: 1, e: "«wenn ich schnell aufstehe»." },
    { q: "Wie viel trinkt sie?", qa: "كم تشرب؟", o: ["Drei Liter", "Zwei Tassen Tee", "Viel Wasser"], a: 1, e: "«vielleicht zwei Tassen Tee»." },
    { q: "Wie ist ihr Blutdruck?", qa: "كيف ضغطها؟", o: ["Sehr hoch", "Eher niedrig", "Normal"], a: 1, e: "«Ihr Blutdruck ist eher niedrig»." },
    { q: "Was bedeutet „schwarz vor Augen“?", qa: "ما معنى schwarz vor Augen؟", o: ["يسودّ النظر للحظة", "عيون سوداء", "نظارة شمسية"], a: 0, e: "شعور قبل الإغماء." },
    { q: "Wie viele Liter soll sie am Tag trinken? (Zahl)", qa: "كم لتراً تشرب يومياً؟", t: 1, a: ["anderthalb bis zwei", "zwei", "2", "1,5 bis 2", "1,5", "anderthalb"], s: "Anderthalb bis zwei Liter.", e: "anderthalb = 1.5." }
  ]
},
{
  id: "med44", col: "med", level: 3, topic: "arzt",
  title: "Druck auf der Brust", title_ar: "ضغط على الصدر",
  setting_ar: "السيد معتز في العيادة يشكو من ضغط في الصدر. الطبيب يتصرف بسرعة.",
  speakers: { A: { name: "Herr Moataz", role: "مريض", g: "m" }, B: { name: "Dr. Neumann", role: "طبيب العائلة", g: "m" } },
  lines: [
    ["A", "Seit einer Stunde habe ich so einen Druck auf der Brust. | Es fühlt sich an, als ob jemand daraufsitzt.", "منذ ساعة عندي ضغط على صدري. | أشعر كأن أحداً يجلس عليه."],
    ["B", "Strahlt der Schmerz aus, zum Beispiel in den Arm, den Kiefer oder den Rücken?", "هل يمتد الألم، مثلاً إلى الذراع أو الفك أو الظهر؟"],
    ["A", "Ja, in den linken Arm. | Und mir ist übel, ich schwitze.", "نعم، إلى الذراع اليسرى. | وعندي غثيان، وأتعرّق."],
    ["B", "Ich schreibe sofort ein EKG. | Bitte legen Sie sich hin und bleiben Sie ruhig.", "سأعمل تخطيط قلب فوراً. | من فضلك استلقِ وابقَ هادئاً."],
    ["A", "Ist es das Herz?", "هل هو القلب؟"],
    ["B", "Das müssen wir ausschließen. | Ich rufe jetzt den Rettungswagen. | Sie müssen ins Krankenhaus.", "يجب أن نستبعد ذلك. | سأتصل الآن بسيارة الإسعاف. | يجب أن تذهب إلى المستشفى."],
    ["A", "Kann ich nicht mit dem Auto fahren? | Mein Auto steht vor der Tür.", "ألا أستطيع الذهاب بالسيارة؟ | سيارتي أمام الباب."],
    ["B", "Auf keinen Fall. | Mit diesen Beschwerden fährt man nicht selbst. | Im Rettungswagen kann man Sie sofort behandeln.", "مستحيل. | مع هذه الأعراض لا يقود المرء بنفسه. | في سيارة الإسعاف يمكن معالجتك فوراً."],
    ["A", "Können Sie meine Frau anrufen? | Die Nummer ist in meinem Handy unter „Zuhause“.", "هل يمكنك أن تتصل بزوجتي؟ | الرقم في هاتفي تحت اسم «البيت»."],
    ["B", "Ja, das macht meine Kollegin. | Haben Sie Allergien, nehmen Sie Medikamente?", "نعم، زميلتي ستفعل ذلك. | هل عندك حساسية، هل تأخذ أدوية؟"],
    ["A", "Nur Tabletten für den Blutdruck. | Keine Allergien.", "فقط حبوب للضغط. | لا حساسية."]
  ],
  phrases: [
    ["einen Druck auf der Brust", "ضغط على الصدر"],
    ["als ob jemand daraufsitzt", "كأن أحداً يجلس عليه"],
    ["Strahlt der Schmerz aus?", "هل يمتد الألم؟"],
    ["in den linken Arm", "إلى الذراع اليسرى"],
    ["Bleiben Sie ruhig", "ابقَ هادئاً"],
    ["Das müssen wir ausschließen", "يجب أن نستبعد ذلك"],
    ["Auf keinen Fall", "مستحيل / بأي حال"],
    ["Mit diesen Beschwerden", "مع هذه الأعراض"]
  ],
  vocab: [
    ["der Druck", "الضغط"],
    ["die Brust", "الصدر"],
    ["der Kiefer, -", "الفك"],
    ["schwitzen", "يتعرّق"],
    ["ausschließen", "يستبعد"],
    ["die Beschwerden (Pl.)", "الأعراض / الشكاوى"]
  ],
  tip: "ألم الصدر الذي يمتد إلى الذراع أو الفك مع تعرّق وغثيان علامة إنذار: اتصل فوراً بـ112 ولا تقود بنفسك. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wohin strahlt der Schmerz aus?", qa: "إلى أين يمتد الألم؟", o: ["In das rechte Bein", "In den linken Arm", "In den Kopf"], a: 1, e: "«in den linken Arm»." },
    { q: "Was macht der Arzt zuerst?", qa: "ماذا يفعل الطبيب أولاً؟", o: ["Ein Rezept", "Ein EKG", "Einen Termin für nächste Woche"], a: 1, e: "«Ich schreibe sofort ein EKG»." },
    { q: "Darf Herr Moataz selbst fahren?", qa: "هل يقود بنفسه؟", o: ["Ja", "Auf keinen Fall", "Nur langsam"], a: 1, e: "«Mit diesen Beschwerden fährt man nicht selbst»." },
    { q: "Was bedeutet „Das müssen wir ausschließen“?", qa: "ما معنى الجملة؟", o: ["يجب أن نستبعد ذلك", "يجب أن نغلق ذلك", "يجب أن نشتري ذلك"], a: 0, e: "ausschließen = يستبعد." },
    { q: "Welche Medikamente nimmt er? (Tabletten für den …)", qa: "أي أدوية يأخذ؟", t: 1, a: ["blutdruck", "für den blutdruck"], s: "Für den Blutdruck.", e: "«Nur Tabletten für den Blutdruck»." }
  ]
},
{
  id: "med45", col: "med", level: 2, topic: "arzt",
  title: "Asthma und Inhalator", title_ar: "الربو وجهاز الاستنشاق",
  setting_ar: "الشاب يزن عنده ربو، والطبيبة تشرح له كيف يستعمل البخاخ بشكل صحيح.",
  speakers: { A: { name: "Dr. Klein", role: "طبيبة رئة", g: "f" }, B: { name: "Yazan", role: "مريض شاب", g: "m" } },
  lines: [
    ["A", "Zeig mir bitte mal, wie du dein Spray benutzt.", "أرني من فضلك كيف تستعمل البخاخ."],
    ["B", "So: Deckel ab, in den Mund und drücken.", "هكذا: أنزع الغطاء، أضعه في الفم وأضغط."],
    ["A", "Okay, fast richtig. | Vorher musst du das Spray schütteln und ganz ausatmen.", "حسناً، تقريباً صحيح. | قبل ذلك يجب أن ترجّ البخاخ وتُخرج كل الهواء."],
    ["B", "Und dann?", "ثم؟"],
    ["A", "Dann gleichzeitig drücken und langsam tief einatmen. | Danach die Luft etwa zehn Sekunden anhalten.", "ثم اضغط وفي نفس الوقت خذ نفساً بطيئاً وعميقاً. | بعد ذلك احبس النفَس حوالي عشر ثوانٍ."],
    ["B", "Ah, das wusste ich nicht. | Deshalb hat es vielleicht nicht so gut geholfen.", "آه، لم أكن أعرف ذلك. | ربما لهذا لم يساعد جيداً."],
    ["A", "Wie oft brauchst du das Notfallspray im Moment?", "كم مرة تحتاج بخاخ الطوارئ حالياً؟"],
    ["B", "Fast jeden Tag, besonders beim Fußballtraining.", "تقريباً كل يوم، خاصة في تدريب كرة القدم."],
    ["A", "Das ist zu oft. | Ich gebe dir zusätzlich ein Kortisonspray für jeden Tag, morgens und abends. | Danach den Mund ausspülen.", "هذا كثير جداً. | سأعطيك إضافة بخاخ كورتيزون لكل يوم، صباحاً ومساءً. | بعده اشطف فمك."],
    ["B", "Kortison? | Ist das nicht gefährlich?", "كورتيزون؟ | أليس خطيراً؟"],
    ["A", "Als Spray ist die Menge sehr klein und wirkt fast nur in der Lunge. | Es schützt deine Bronchien. | Wir sehen uns in vier Wochen.", "كبخاخ الكمية صغيرة جداً وتعمل تقريباً في الرئة فقط. | إنه يحمي قصباتك الهوائية. | نلتقي بعد أربعة أسابيع."]
  ],
  phrases: [
    ["Zeig mir, wie du … benutzt", "أرني كيف تستعمل"],
    ["Deckel ab", "أنزع الغطاء"],
    ["das Spray schütteln", "رجّ البخاخ"],
    ["ganz ausatmen", "إخراج كل الهواء"],
    ["langsam tief einatmen", "أخذ نفس بطيء وعميق"],
    ["die Luft anhalten", "حبس النفَس"],
    ["Das ist zu oft", "هذا كثير جداً"],
    ["den Mund ausspülen", "شطف الفم"]
  ],
  vocab: [
    ["das Asthma", "الربو"],
    ["der Inhalator / das Spray", "جهاز الاستنشاق / البخاخ"],
    ["der Deckel, -", "الغطاء"],
    ["schütteln", "يرجّ / يهزّ"],
    ["anhalten", "يحبس / يوقف"],
    ["das Kortison", "الكورتيزون"],
    ["die Bronchien (Pl.)", "القصبات الهوائية"]
  ],
  tip: "الطبيبة تقول «du» لأن المريض شاب (حوالي 16 سنة). مع البالغين يُستعمل «Sie» عادة. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was hat Yazan vorher nicht gemacht?", qa: "ماذا لم يكن يفعل؟", o: ["Den Deckel abnehmen", "Schütteln und ausatmen", "Drücken"], a: 1, e: "«Vorher musst du das Spray schütteln und ganz ausatmen»." },
    { q: "Wie lange soll er die Luft anhalten?", qa: "كم يحبس النفس؟", o: ["Eine Minute", "Etwa zehn Sekunden", "Gar nicht"], a: 1, e: "«etwa zehn Sekunden»." },
    { q: "Wann braucht er das Notfallspray oft?", qa: "متى يحتاج بخاخ الطوارئ؟", o: ["Beim Schlafen", "Beim Fußballtraining", "In der Schule"], a: 1, e: "«besonders beim Fußballtraining»." },
    { q: "Was soll er nach dem Kortisonspray tun?", qa: "ماذا يفعل بعد بخاخ الكورتيزون؟", o: ["Essen", "Den Mund ausspülen", "Laufen"], a: 1, e: "«Danach den Mund ausspülen»." },
    { q: "Wann sieht er die Ärztin wieder? (in vier …)", qa: "متى يرى الطبيبة؟", t: 1, a: ["wochen", "vier wochen", "in vier wochen"], s: "In vier Wochen.", e: "«Wir sehen uns in vier Wochen»." }
  ]
},
{
  id: "med46", col: "med", level: 3, topic: "arzt",
  title: "Mit dem Rauchen aufhören", title_ar: "الإقلاع عن التدخين",
  setting_ar: "السيد بلال يريد أن يتوقف عن التدخين، ويتحدث مع طبيبه عن الطرق الممكنة.",
  speakers: { A: { name: "Herr Bilal", role: "مريض", g: "m" }, B: { name: "Dr. Yilmaz", role: "طبيب العائلة", g: "m" } },
  lines: [
    ["A", "Herr Doktor, ich möchte endlich mit dem Rauchen aufhören. | Ich habe es schon dreimal versucht.", "دكتور، أريد أخيراً أن أتوقف عن التدخين. | جربت ذلك ثلاث مرات."],
    ["B", "Das ist eine sehr gute Entscheidung. | Woran ist es bisher gescheitert?", "هذا قرار جيد جداً. | بسبب ماذا فشلت المحاولات حتى الآن؟"],
    ["A", "Nach zwei, drei Tagen werde ich total nervös und gereizt. | Und beim Kaffee mit Kollegen rauchen alle.", "بعد يومين أو ثلاثة أصبح متوتراً وعصبياً جداً. | وعند القهوة مع الزملاء الجميع يدخّنون."],
    ["B", "Das kennen viele. | Der Körper ist abhängig vom Nikotin, und die Gewohnheit ist auch stark.", "كثيرون يعرفون ذلك. | الجسم مدمن على النيكوتين، والعادة قوية أيضاً."],
    ["A", "Gibt es etwas, das mir hilft?", "هل هناك شيء يساعدني؟"],
    ["B", "Nikotinpflaster oder Kaugummis können die Entzugserscheinungen lindern. | Es gibt auch kostenlose Beratung am Telefon und Kurse, die manche Krankenkassen bezahlen.", "لصقات أو علكة النيكوتين يمكن أن تخفف أعراض الانسحاب. | وهناك أيضاً استشارة مجانية بالهاتف ودورات تدفعها بعض شركات التأمين."],
    ["A", "Und was mache ich in der Kaffeepause?", "وماذا أفعل في استراحة القهوة؟"],
    ["B", "Planen Sie etwas anderes: kurz spazieren gehen, Wasser trinken oder mit einem Kollegen ohne Zigarette quatschen.", "خطّط لشيء آخر: تمشَّ قليلاً، أو اشرب ماء، أو دردش مع زميل بلا سيجارة."],
    ["A", "Und wenn ich doch wieder eine rauche?", "وإذا دخّنت سيجارة مرة أخرى؟"],
    ["B", "Dann ist nicht alles verloren. | Machen Sie einfach weiter. | Legen Sie am besten ein festes Datum fest, zum Beispiel nächsten Montag.", "عندها لا يضيع كل شيء. | تابع ببساطة. | الأفضل أن تحدد تاريخاً ثابتاً، مثلاً الإثنين القادم."],
    ["A", "Okay, nächster Montag. | Ich sage es auch meiner Familie, dann kontrollieren die mich.", "حسناً، الإثنين القادم. | سأخبر عائلتي أيضاً، وعندها يراقبونني."]
  ],
  phrases: [
    ["mit dem Rauchen aufhören", "التوقف عن التدخين"],
    ["Woran ist es gescheitert?", "بسبب ماذا فشل؟"],
    ["nervös und gereizt", "متوتر وعصبي"],
    ["Das kennen viele", "كثيرون يعرفون ذلك"],
    ["abhängig vom Nikotin", "مدمن على النيكوتين"],
    ["die Entzugserscheinungen lindern", "تخفيف أعراض الانسحاب"],
    ["Dann ist nicht alles verloren", "عندها لا يضيع كل شيء"],
    ["ein festes Datum festlegen", "تحديد تاريخ ثابت"]
  ],
  vocab: [
    ["die Entscheidung, -en", "القرار"],
    ["scheitern", "يفشل"],
    ["gereizt", "عصبي / سريع الغضب"],
    ["die Gewohnheit, -en", "العادة"],
    ["das Nikotinpflaster", "لصقة النيكوتين"],
    ["lindern", "يخفف"],
    ["quatschen", "يدردش (عامي)"]
  ],
  tip: "«Das kennen viele» جملة لطيفة يقولها الأطباء ليطمئنوك أنك لست وحدك. و«quatschen» كلمة عامية شائعة جداً بمعنى «يدردش». (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wie oft hat Herr Bilal es schon versucht?", qa: "كم مرة حاول؟", o: ["Einmal", "Dreimal", "Nie"], a: 1, e: "«Ich habe es schon dreimal versucht»." },
    { q: "Was hilft gegen Entzugserscheinungen?", qa: "ما الذي يساعد ضد أعراض الانسحاب؟", o: ["Kaffee", "Nikotinpflaster oder Kaugummis", "Schlaftabletten"], a: 1, e: "«Nikotinpflaster oder Kaugummis»." },
    { q: "Was soll er tun, wenn er doch wieder raucht?", qa: "ماذا يفعل إن دخّن مرة أخرى؟", o: ["Aufgeben", "Einfach weitermachen", "Zum Arzt gehen"], a: 1, e: "«Dann ist nicht alles verloren. Machen Sie einfach weiter»." },
    { q: "Was bedeutet „quatschen“?", qa: "ما معنى quatschen؟", o: ["يدردش", "يدخّن", "يشرب"], a: 0, e: "كلمة عامية." },
    { q: "Wann will er aufhören? (nächsten …)", qa: "متى يريد أن يتوقف؟", t: 1, a: ["montag", "nächsten montag", "am montag", "nächster montag"], s: "Nächsten Montag.", e: "«zum Beispiel nächsten Montag»." }
  ]
},
{
  id: "med47", col: "med", level: 3, topic: "arzt",
  title: "Arbeitsunfall beim Durchgangsarzt", title_ar: "حادث عمل عند طبيب حوادث العمل",
  setting_ar: "السيد مهدي سقط عن سلّم في ورشة البناء. مديره أرسله إلى «طبيب حوادث العمل» (D-Arzt).",
  speakers: { A: { name: "Dr. Schröder", role: "طبيب حوادث العمل", g: "m" }, B: { name: "Herr Mahdi", role: "عامل بناء", g: "m" } },
  lines: [
    ["A", "Herr Mahdi, Ihr Chef hat Sie zu mir geschickt, weil es ein Arbeitsunfall war. | Erzählen Sie bitte genau, was passiert ist.", "سيد مهدي، مديرك أرسلك إليّ لأنه حادث عمل. | احكِ لي بالضبط ماذا حدث من فضلك."],
    ["B", "Ich stand auf einer Leiter, ungefähr zwei Meter hoch. | Die Leiter ist weggerutscht, und ich bin auf die rechte Seite gefallen.", "كنت واقفاً على سلّم، على ارتفاع مترين تقريباً. | السلم انزلق، ووقعت على جنبي الأيمن."],
    ["A", "Um wie viel Uhr war das, und wo genau?", "في أي ساعة كان ذلك، وأين بالضبط؟"],
    ["B", "Heute um 10:15 Uhr, auf der Baustelle in der Schillstraße.", "اليوم الساعة 10:15، في ورشة البناء في شارع شيل."],
    ["A", "Haben Sie den Kopf angeschlagen? | Waren Sie bewusstlos?", "هل ضربت رأسك؟ | هل فقدت الوعي؟"],
    ["B", "Nein, der Kopf ist okay. | Aber die Rippen tun beim Atmen weh und das Knie blutet.", "لا، الرأس سليم. | لكن الأضلاع تؤلمني عند التنفس والركبة تنزف."],
    ["A", "Wir machen ein Röntgenbild von den Rippen. | Den Unfall melde ich an die Berufsgenossenschaft.", "سنعمل صورة أشعة للأضلاع. | سأبلغ عن الحادث إلى نقابة التأمين المهني."],
    ["B", "Muss ich etwas bezahlen?", "هل يجب أن أدفع شيئاً؟"],
    ["A", "Nein, bei Arbeitsunfällen bezahlt die Berufsgenossenschaft die Behandlung, nicht Ihre Krankenkasse.", "لا، في حوادث العمل تدفع نقابة التأمين المهني العلاج، لا شركة التأمين الصحي."],
    ["B", "Gut zu wissen. | Mein Chef wollte, dass ich gleich weiterarbeite.", "جيد أن أعرف. | مديري أراد أن أتابع العمل فوراً."],
    ["A", "Das entscheide ich nach dem Röntgen. | Ihre Gesundheit geht vor.", "أنا أقرر ذلك بعد الأشعة. | صحتك أولاً."]
  ],
  phrases: [
    ["Erzählen Sie genau, was passiert ist", "احكِ بالضبط ماذا حدث"],
    ["Die Leiter ist weggerutscht", "السلم انزلق"],
    ["auf die rechte Seite gefallen", "وقع على الجنب الأيمن"],
    ["den Kopf angeschlagen", "ضرب رأسه"],
    ["tun beim Atmen weh", "تؤلم عند التنفس"],
    ["den Unfall melden", "الإبلاغ عن الحادث"],
    ["Gut zu wissen", "جيد أن أعرف"],
    ["Ihre Gesundheit geht vor", "صحتك أولاً"]
  ],
  vocab: [
    ["der Durchgangsarzt (D-Arzt)", "طبيب حوادث العمل"],
    ["die Leiter, -n", "السلّم"],
    ["die Baustelle, -n", "ورشة البناء"],
    ["anschlagen", "يصطدم / يضرب"],
    ["die Rippe, -n", "الضلع"],
    ["die Berufsgenossenschaft (BG)", "نقابة التأمين المهني (تأمين حوادث العمل)"],
    ["vorgehen", "له الأولوية"]
  ],
  tip: "في حادث العمل اذهب إلى طبيب «D-Arzt» وقل «Das war ein Arbeitsunfall». اذكر الوقت والمكان بدقة، فهذه معلومات مهمة للتأمين. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wie hoch stand Herr Mahdi?", qa: "على أي ارتفاع كان؟", o: ["Fünf Meter", "Etwa zwei Meter", "Einen Meter"], a: 1, e: "«ungefähr zwei Meter hoch»." },
    { q: "Was tut beim Atmen weh?", qa: "ماذا يؤلم عند التنفس؟", o: ["Der Kopf", "Die Rippen", "Der Fuß"], a: 1, e: "«die Rippen tun beim Atmen weh»." },
    { q: "Wer bezahlt die Behandlung?", qa: "من يدفع العلاج؟", o: ["Die Krankenkasse", "Die Berufsgenossenschaft", "Herr Mahdi"], a: 1, e: "«bei Arbeitsunfällen bezahlt die Berufsgenossenschaft»." },
    { q: "Was bedeutet „Ihre Gesundheit geht vor“?", qa: "ما معنى الجملة؟", o: ["صحتك أولاً", "صحتك تمشي", "صحتك جيدة"], a: 0, e: "vorgehen = له الأولوية." },
    { q: "Um wie viel Uhr war der Unfall?", qa: "في أي ساعة كان الحادث؟", t: 1, a: ["10:15", "10.15", "um 10:15", "viertel nach zehn", "10:15 uhr", "um 10:15 uhr"], s: "Um 10:15 Uhr.", e: "10:15 = Viertel nach zehn." }
  ]
},
{
  id: "med48", col: "med", level: 2, topic: "arzt",
  title: "Krankmeldung verlängern am Telefon", title_ar: "تمديد الإجازة المرضية بالهاتف",
  setting_ar: "السيدة سارة ما زالت مريضة بالإنفلونزا وتتصل بالعيادة لتسأل عن تمديد الإجازة.",
  speakers: { A: { name: "Frau Sara", role: "مريضة", g: "f" }, B: { name: "Frau Lange", role: "موظفة الاستقبال", g: "f" } },
  lines: [
    ["A", "Guten Morgen, hier ist Sara Hamid. | Ich bin bis heute krankgeschrieben, aber es geht mir noch nicht besser.", "صباح الخير، معك سارة حامد. | عندي إجازة مرضية حتى اليوم، لكنني لم أتحسن بعد."],
    ["B", "Oh, das tut mir leid. | Was haben Sie noch für Beschwerden?", "أوه، آسفة لذلك. | ما الأعراض التي ما زالت عندك؟"],
    ["A", "Ich habe immer noch Fieber und starken Husten. | Ich kann kaum aufstehen.", "ما زالت عندي حرارة وسعال قوي. | بالكاد أستطيع النهوض."],
    ["B", "Dann sollte der Arzt Sie noch einmal sehen. | Oder geht es Ihnen so schlecht, dass Sie nicht kommen können?", "إذن يجب أن يراك الطبيب مرة أخرى. | أم أن حالتك سيئة لدرجة أنك لا تستطيعين المجيء؟"],
    ["A", "Ich könnte kommen, aber nur mit dem Taxi.", "أستطيع المجيء، لكن فقط بالتاكسي."],
    ["B", "Bei bekannten Patienten kann der Arzt in manchen Fällen auch telefonisch verlängern. | Ich frage ihn kurz. | Bleiben Sie bitte dran.", "للمرضى المعروفين يستطيع الطبيب في بعض الحالات أن يمدد بالهاتف أيضاً. | سأسأله بسرعة. | ابقي على الخط من فضلك."],
    ["B", "Frau Hamid? | Der Doktor ruft Sie in einer halben Stunde zurück und bespricht das mit Ihnen.", "سيدة حامد؟ | الطبيب سيعاود الاتصال بك بعد نصف ساعة ويناقش ذلك معك."],
    ["A", "Super, vielen Dank. | Ich bin unter dieser Nummer erreichbar.", "ممتاز، شكراً جزيلاً. | يمكن الوصول إليّ على هذا الرقم."],
    ["B", "Gut. | Denken Sie bitte daran, Ihrem Arbeitgeber Bescheid zu geben.", "جيد. | تذكّري من فضلك أن تخبري صاحب العمل."],
    ["A", "Ja, das mache ich gleich nach dem Gespräch mit dem Arzt.", "نعم، سأفعل ذلك فوراً بعد الحديث مع الطبيب."]
  ],
  phrases: [
    ["Ich bin bis heute krankgeschrieben", "عندي إجازة مرضية حتى اليوم"],
    ["Was haben Sie noch für Beschwerden?", "ما الأعراض التي ما زالت عندك؟"],
    ["Ich kann kaum aufstehen", "بالكاد أستطيع النهوض"],
    ["in manchen Fällen", "في بعض الحالات"],
    ["telefonisch verlängern", "التمديد بالهاتف"],
    ["Bleiben Sie bitte dran", "ابقي على الخط"],
    ["ruft Sie zurück", "يعاود الاتصال بك"],
    ["unter dieser Nummer erreichbar", "يمكن الوصول إليّ على هذا الرقم"],
    ["Denken Sie daran", "تذكّري"]
  ],
  vocab: [
    ["krankgeschrieben", "في إجازة مرضية"],
    ["die Beschwerden (Pl.)", "الأعراض"],
    ["telefonisch", "هاتفياً"],
    ["verlängern", "يمدّد"],
    ["zurückrufen", "يعاود الاتصال"],
    ["erreichbar", "يمكن الوصول إليه"]
  ],
  tip: "«Bleiben Sie bitte dran» = ابقَ على الخط. و«Ich rufe zurück» = سأعاود الاتصال. الإجازة المرضية بالهاتف ممكنة فقط في حالات محددة، والطبيب هو من يقرر. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Bis wann ist Frau Hamid krankgeschrieben?", qa: "حتى متى إجازتها؟", o: ["Bis morgen", "Bis heute", "Bis nächste Woche"], a: 1, e: "«Ich bin bis heute krankgeschrieben»." },
    { q: "Welche Beschwerden hat sie noch?", qa: "ما أعراضها؟", o: ["Bauchschmerzen", "Fieber und starken Husten", "Rückenschmerzen"], a: 1, e: "«immer noch Fieber und starken Husten»." },
    { q: "Was macht der Arzt?", qa: "ماذا يفعل الطبيب؟", o: ["Er kommt zu ihr nach Hause", "Er ruft sie in einer halben Stunde zurück", "Nichts"], a: 1, e: "«Der Doktor ruft Sie in einer halben Stunde zurück»." },
    { q: "Was bedeutet „Bleiben Sie bitte dran“?", qa: "ما معنى الجملة؟", o: ["ابقي على الخط", "ابقي في البيت", "تعالي هنا"], a: 0, e: "عبارة هاتفية شائعة جداً." },
    { q: "Wem soll sie Bescheid geben? (ihrem …)", qa: "من تُخبر؟", t: 1, a: ["arbeitgeber", "ihrem arbeitgeber", "chef", "dem arbeitgeber"], s: "Ihrem Arbeitgeber.", e: "der Arbeitgeber = صاحب العمل." }
  ]
},
{
  id: "med49", col: "med", level: 1, topic: "arzt",
  title: "Ich habe das nicht verstanden", title_ar: "لم أفهم ذلك",
  setting_ar: "السيد حسام يفهم الألمانية جيداً، لكن الطبيب يتكلم بسرعة وبكلمات طبية. يتعلّم كيف يطلب التوضيح بأدب.",
  speakers: { A: { name: "Dr. Lehmann", role: "طبيب العائلة", g: "m" }, B: { name: "Herr Hossam", role: "مريض", g: "m" } },
  lines: [
    ["A", "Also, Ihre Leberwerte sind leicht erhöht, wahrscheinlich medikamentös bedingt, wir sollten das in vier Wochen kontrollieren.", "إذن، قيم الكبد عندك مرتفعة قليلاً، على الأرجح بسبب الأدوية، يجب أن نراقب ذلك بعد أربعة أسابيع."],
    ["B", "Entschuldigung, das war etwas schnell für mich. | Können Sie das bitte langsamer sagen?", "عذراً، كان ذلك سريعاً قليلاً بالنسبة لي. | هل يمكنك أن تقوله ببطء أكثر من فضلك؟"],
    ["A", "Natürlich, Entschuldigung. | Ihre Leber ist ein bisschen gestresst.", "طبعاً، عذراً. | كبدك مرهق قليلاً."],
    ["B", "Was heißt „medikamentös bedingt“?", "ماذا تعني «medikamentös bedingt»؟"],
    ["A", "Das heißt: Das kommt wahrscheinlich von Ihren Tabletten. | Nicht von einer Krankheit.", "يعني: هذا على الأرجح من حبوبك. | ليس من مرض."],
    ["B", "Ah, jetzt verstehe ich. | Habe ich richtig verstanden, dass ich in vier Wochen wiederkommen soll?", "آه، الآن فهمت. | هل فهمت بشكل صحيح أنني يجب أن أعود بعد أربعة أسابيع؟"],
    ["A", "Genau, zur Blutabnahme. | Bis dahin bitte keinen Alkohol und keine Schmerztabletten ohne Rücksprache.", "بالضبط، لسحب الدم. | حتى ذلك الحين من فضلك لا كحول ولا مسكنات دون استشارة."],
    ["B", "Können Sie mir das bitte aufschreiben? | Dann kann ich es zu Hause noch mal lesen.", "هل يمكنك أن تكتب لي ذلك من فضلك؟ | عندها أستطيع أن أقرأه في البيت مرة أخرى."],
    ["A", "Gute Idee. | Ich drucke Ihnen die Werte aus und schreibe die wichtigsten Punkte dazu.", "فكرة جيدة. | سأطبع لك القيم وأكتب أهم النقاط معها."],
    ["B", "Vielen Dank für Ihre Geduld.", "شكراً جزيلاً على صبرك."],
    ["A", "Gerne. | Fragen Sie immer, wenn etwas unklar ist.", "بكل سرور. | اسأل دائماً إذا كان شيء غير واضح."]
  ],
  phrases: [
    ["Das war etwas schnell für mich", "كان ذلك سريعاً بالنسبة لي"],
    ["Können Sie das bitte langsamer sagen?", "هل يمكنك قوله ببطء أكثر؟"],
    ["Was heißt …?", "ماذا تعني …؟"],
    ["Das kommt von Ihren Tabletten", "هذا من حبوبك"],
    ["Habe ich richtig verstanden, dass …?", "هل فهمت بشكل صحيح أن …؟"],
    ["ohne Rücksprache", "دون استشارة"],
    ["Können Sie mir das aufschreiben?", "هل يمكنك أن تكتب لي ذلك؟"],
    ["Vielen Dank für Ihre Geduld", "شكراً على صبرك"]
  ],
  vocab: [
    ["die Leber", "الكبد"],
    ["medikamentös bedingt", "بسبب الأدوية"],
    ["die Rücksprache", "الاستشارة / المراجعة"],
    ["ausdrucken", "يطبع"],
    ["die Geduld", "الصبر"],
    ["unklar", "غير واضح"]
  ],
  tip: "أهم ثلاث جمل عند الطبيب: «Können Sie das bitte langsamer sagen?» – «Was heißt …?» – «Habe ich richtig verstanden, dass …?». يمكنك أيضاً طلب مترجم أو إحضار شخص تثق به. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was ist das Problem für Herrn Hossam?", qa: "ما مشكلة السيد حسام؟", o: ["Er hört schlecht", "Der Arzt spricht zu schnell", "Er hat keine Zeit"], a: 1, e: "«das war etwas schnell für mich»." },
    { q: "Was bedeutet „medikamentös bedingt“?", qa: "ما معنى medikamentös bedingt؟", o: ["Von einer Krankheit", "Von den Tabletten", "Vom Essen"], a: 1, e: "«Das kommt wahrscheinlich von Ihren Tabletten»." },
    { q: "Was soll er bis dahin nicht tun?", qa: "ماذا لا يفعل حتى ذلك الحين؟", o: ["Wasser trinken", "Alkohol trinken", "Spazieren gehen"], a: 1, e: "«bitte keinen Alkohol»." },
    { q: "Wie prüft man, ob man richtig verstanden hat?", qa: "كيف تتأكد أنك فهمت؟", o: ["Habe ich richtig verstanden, dass …?", "Was ist los?", "Wie bitte, was?"], a: 0, e: "جملة مهذبة للتأكد." },
    { q: "Was druckt der Arzt aus? (die …)", qa: "ماذا يطبع الطبيب؟", t: 1, a: ["werte", "die werte", "die blutwerte"], s: "Die Werte.", e: "«Ich drucke Ihnen die Werte aus»." }
  ]
},
{
  id: "med50", col: "med", level: 1, topic: "arzt",
  title: "Rückenschmerzen: Es geht mir besser", title_ar: "ألم الظهر: صرت أفضل",
  setting_ar: "بعد ستة أسابيع من العلاج الطبيعي يعود السيد حداد إلى طبيبة العائلة للمراجعة الأخيرة.",
  speakers: { A: { name: "Dr. Schulz", role: "طبيبة العائلة", g: "f" }, B: { name: "Herr Haddad", role: "مريض", g: "m" } },
  lines: [
    ["A", "Herr Haddad, schön Sie zu sehen. | Wie geht es Ihrem Rücken?", "سيد حداد، سعيدة برؤيتك. | كيف حال ظهرك؟"],
    ["B", "Viel besser, danke! | Die Physiotherapie hat sehr geholfen.", "أفضل بكثير، شكراً! | العلاج الطبيعي ساعد كثيراً."],
    ["A", "Das freut mich. | Haben Sie noch Schmerzen?", "هذا يسعدني. | هل ما زال عندك ألم؟"],
    ["B", "Nur manchmal, wenn ich lange sitze. | Dann stehe ich kurz auf und mache meine Übungen.", "فقط أحياناً، عندما أجلس طويلاً. | عندها أنهض قليلاً وأعمل تماريني."],
    ["A", "Genau richtig. | Und auf einer Skala von null bis zehn?", "صحيح تماماً. | وعلى مقياس من صفر إلى عشرة؟"],
    ["B", "Höchstens zwei. | Am Anfang war es acht.", "اثنان على الأكثر. | في البداية كان ثمانية."],
    ["A", "Super. | Wie klappt es bei der Arbeit?", "ممتاز. | كيف تسير الأمور في العمل؟"],
    ["B", "Ich hebe jetzt richtig, aus den Knien. | Und mein Chef hat uns einen neuen Hubwagen besorgt.", "أرفع الآن بشكل صحيح، من الركبتين. | ومديري أحضر لنا رافعة جديدة."],
    ["A", "Das ist toll. | Machen Sie die Übungen bitte weiter, zwei- bis dreimal pro Woche reicht.", "هذا رائع. | تابع التمارين من فضلك، مرتين إلى ثلاث مرات أسبوعياً تكفي."],
    ["B", "Mache ich. | Muss ich noch einmal kommen?", "سأفعل. | هل يجب أن آتي مرة أخرى؟"],
    ["A", "Nur wenn es wieder schlimmer wird. | Alles Gute, Herr Haddad!", "فقط إذا ساءت الحالة مرة أخرى. | كل التوفيق يا سيد حداد!"]
  ],
  phrases: [
    ["schön Sie zu sehen", "سعيدة برؤيتك"],
    ["Viel besser, danke!", "أفضل بكثير، شكراً!"],
    ["hat sehr geholfen", "ساعد كثيراً"],
    ["wenn ich lange sitze", "عندما أجلس طويلاً"],
    ["Genau richtig", "صحيح تماماً"],
    ["Wie klappt es bei der Arbeit?", "كيف تسير الأمور في العمل؟"],
    ["Ich hebe jetzt richtig", "أرفع الآن بشكل صحيح"],
    ["Nur wenn es wieder schlimmer wird", "فقط إذا ساءت الحالة مرة أخرى"]
  ],
  vocab: [
    ["höchstens", "على الأكثر"],
    ["klappen", "ينجح / يسير جيداً (عامي)"],
    ["besorgen", "يحضر / يؤمّن"],
    ["der Hubwagen, -", "الرافعة اليدوية"],
    ["weitermachen", "يتابع"]
  ],
  tip: "لوصف التحسن: «Es geht mir viel besser», «Die Schmerzen sind fast weg», «Es ist deutlich besser geworden». و«Wie klappt es?» سؤال عامي لطيف يعني «كيف تسير الأمور؟». (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was hat sehr geholfen?", qa: "ما الذي ساعد كثيراً؟", o: ["Die Tabletten", "Die Physiotherapie", "Das Bett"], a: 1, e: "«Die Physiotherapie hat sehr geholfen»." },
    { q: "Wann hat er noch manchmal Schmerzen?", qa: "متى ما زال يتألم أحياناً؟", o: ["Beim Gehen", "Wenn er lange sitzt", "Beim Schlafen"], a: 1, e: "«wenn ich lange sitze»." },
    { q: "Was hat der Chef besorgt?", qa: "ماذا أحضر المدير؟", o: ["Einen Stuhl", "Einen neuen Hubwagen", "Ein Auto"], a: 1, e: "«einen neuen Hubwagen»." },
    { q: "Wie oft soll er weiter üben?", qa: "كم مرة يتمرن؟", o: ["Jeden Tag dreimal", "Zwei- bis dreimal pro Woche", "Gar nicht"], a: 1, e: "«zwei- bis dreimal pro Woche reicht»." },
    { q: "Wie stark sind die Schmerzen jetzt höchstens? (Zahl)", qa: "ما شدة الألم الآن على الأكثر؟", t: 1, a: ["zwei", "2", "höchstens zwei"], s: "Höchstens zwei.", e: "في البداية ثمانية، الآن اثنان." }
  ]
},
{
  id: "med51", col: "med", level: 2, topic: "arzt",
  title: "Beim Zahnarzt: Füllung oder Krone?", title_ar: "عند طبيب الأسنان: حشوة أم تاج؟",
  setting_ar: "السيد كريم في عيادة طبيب الأسنان بسبب سنّ مكسور قليلاً. الطبيبة تشرح له خيارات العلاج والتكاليف وخطة العلاج والتكلفة.",
  speakers: { A: { name: "Dr. Weber", role: "طبيبة أسنان", g: "f" }, B: { name: "Karim", role: "مريض", g: "m" } },
  lines: [
    ["A", "Guten Tag, Herr Karim. | Bitte nehmen Sie Platz. | Welcher Zahn macht denn Probleme?", "نهارك سعيد يا سيد كريم. | تفضّل بالجلوس من فضلك. | أيّ سنّ يسبّب لك مشاكل؟"],
    ["B", "Guten Tag, Frau Doktor. | Hinten links ist gestern beim Essen ein kleines Stück abgebrochen.", "نهارك سعيد يا دكتورة. | في الخلف على اليسار انكسرت قطعة صغيرة أمس أثناء الأكل."],
    ["A", "Haben Sie Schmerzen, wenn Sie etwas Kaltes oder Warmes trinken?", "هل تشعر بألم عندما تشرب شيئاً بارداً أو ساخناً؟"],
    ["B", "Bei kaltem Wasser zieht es kurz, aber sonst tut es nicht weh.", "مع الماء البارد أشعر بوخزة قصيرة، لكن عدا ذلك لا يؤلمني."],
    ["A", "Gut, ich schaue mir das genau an. | Bitte öffnen Sie den Mund weit.", "حسناً، سأفحص ذلك بدقّة. | افتح فمك واسعاً من فضلك."],
    ["A", "Der Nerv ist zum Glück nicht betroffen. | Aber das Loch ist ziemlich groß.", "لحسن الحظ العصب غير متأثّر. | لكن التجويف كبير نوعاً ما."],
    ["B", "Reicht eine normale Füllung, oder brauche ich eine Krone?", "هل تكفي حشوة عادية، أم أحتاج إلى تاج؟"],
    ["A", "Eine Kunststofffüllung ist möglich, aber eine Krone hält langfristig viel besser.", "حشوة البلاستيك (الكمبوزيت) ممكنة، لكن التاج يدوم بشكل أفضل بكثير على المدى الطويل."],
    ["B", "Was übernimmt die Krankenkasse davon?", "ماذا تغطّي شركة التأمين الصحي من ذلك؟"],
    ["A", "Die Krankenkasse zahlt einen festen Zuschuss. | Den Rest zahlen Sie selbst. | Ich erstelle Ihnen einen Heil- und Kostenplan.", "شركة التأمين الصحي تدفع مساهمة ثابتة. | والباقي تدفعه أنت بنفسك. | سأعدّ لك خطة العلاج والتكلفة."],
    ["B", "Und diesen Plan schicke ich zuerst an meine Krankenkasse?", "وهذه الخطة أرسلها أولاً إلى شركة التأمين الصحي الخاصة بي؟"],
    ["A", "Genau. | Erst wenn die Kasse zustimmt, fangen wir mit der Krone an. | Heute mache ich eine provisorische Füllung, damit nichts wehtut.", "بالضبط. | فقط عندما توافق الشركة، نبدأ بالتاج. | اليوم سأضع حشوة مؤقتة حتى لا يؤلمك شيء."]
  ],
  phrases: [
    ["ein Stück ist abgebrochen", "انكسرت قطعة"],
    ["bei kaltem Wasser zieht es kurz", "مع الماء البارد أشعر بوخزة قصيرة"],
    ["Was übernimmt die Krankenkasse?", "ماذا تغطّي شركة التأمين الصحي؟"],
    ["einen festen Zuschuss zahlen", "يدفع مساهمة ثابتة"],
    ["der Heil- und Kostenplan", "خطة العلاج والتكلفة"],
    ["eine provisorische Füllung", "حشوة مؤقتة"]
  ],
  vocab: [
    ["die Füllung, -en", "الحشوة"],
    ["die Krone, -n", "التاج (للسن)"],
    ["abbrechen", "ينكسر (قطعة منه)"],
    ["der Nerv, -en", "العصب"],
    ["der Zuschuss, -¨e", "المساهمة المالية / الدعم"],
    ["provisorisch", "مؤقت"]
  ],
  tip: "قبل أي علاج أسنان مكلف مثل التاج أو الجسر، اطلب دائماً «Heil- und Kostenplan» وأرسله إلى شركة التأمين الصحي قبل بدء العلاج. لا تنسَ دفتر الفحص السنوي (Bonusheft) لأنه قد يرفع مساهمة التأمين. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Warum ist Herr Karim beim Zahnarzt?", qa: "لماذا السيد كريم عند طبيب الأسنان؟", o: ["Er möchte eine Zahnreinigung", "Ein Stück vom Zahn ist abgebrochen", "Er hat Fieber"], a: 1, e: "«ein kleines Stück abgebrochen»." },
    { q: "Was macht die Ärztin heute?", qa: "ماذا تفعل الطبيبة اليوم؟", o: ["Sie zieht den Zahn", "Sie macht eine provisorische Füllung", "Sie setzt sofort die Krone ein"], a: 1, e: "حشوة مؤقتة اليوم." },
    { q: "Wohin muss der Heil- und Kostenplan zuerst?", qa: "إلى أين يجب إرسال خطة العلاج والتكلفة أولاً؟", o: ["Zum Hausarzt", "Zur Krankenkasse", "Zur Apotheke"], a: 1, e: "لتوافق شركة التأمين على المساهمة." },
    { q: "Ergänzen Sie: „Ich erstelle Ihnen einen Heil- und … .“", qa: "أكمل", t: 1, a: ["kostenplan"], s: "Kostenplan", e: "«Heil- und Kostenplan» = خطة العلاج والتكلفة." }
  ]
},
{
  id: "med52", col: "med", level: 2, topic: "arzt",
  title: "Schwangerschaft: Vorsorge und Mutterpass", title_ar: "الحمل: المتابعة الدورية ودفتر الأمومة",
  setting_ar: "السيدة ندى حامل في الأسبوع العاشر، وتحضر أول موعد متابعة دورية عند طبيبة النساء وتستلم دفتر الأمومة (Mutterpass).",
  speakers: { A: { name: "Dr. Klein", role: "طبيبة نساء", g: "f" }, B: { name: "Nada", role: "مريضة حامل", g: "f" } },
  lines: [
    ["A", "Guten Tag, Frau Nada. | Wie fühlen Sie sich in den letzten Wochen?", "نهاركِ سعيد يا سيدة ندى. | كيف تشعرين في الأسابيع الأخيرة؟"],
    ["B", "Guten Tag, Frau Doktor. | Morgens ist mir oft etwas übel, aber sonst geht es mir gut.", "نهاركِ سعيد يا دكتورة. | في الصباح أشعر غالباً ببعض الغثيان، لكن عدا ذلك أنا بخير."],
    ["A", "Das ist am Anfang der Schwangerschaft ganz normal. | Essen Sie morgens am besten schon eine Kleinigkeit, zum Beispiel Zwieback.", "هذا طبيعي تماماً في بداية الحمل. | من الأفضل أن تأكلي صباحاً شيئاً بسيطاً، مثل البقسماط."],
    ["B", "Danke für den Tipp. | Was machen wir heute bei der Untersuchung?", "شكراً على النصيحة. | ماذا سنفعل اليوم في الفحص؟"],
    ["A", "Heute messen wir Blutdruck und Gewicht, nehmen Blut ab und machen einen Ultraschall.", "اليوم نقيس ضغط الدم والوزن، ونسحب دماً، ونجري فحصاً بالموجات فوق الصوتية (السونار)."],
    ["B", "Bekomme ich heute auch den Mutterpass?", "هل سأحصل اليوم أيضاً على دفتر الأمومة (Mutterpass)؟"],
    ["A", "Ja, genau. | In den Mutterpass tragen wir alle wichtigen Ergebnisse ein. | Bitte nehmen Sie ihn immer zu jedem Arzttermin mit.", "نعم، بالضبط. | في دفتر الأمومة نسجّل كل النتائج المهمة. | من فضلكِ أحضريه معكِ دائماً إلى كل موعد طبي."],
    ["B", "Wie oft muss ich zur Vorsorge kommen?", "كم مرة يجب أن آتي للمتابعة الدورية؟"],
    ["A", "Am Anfang alle vier Wochen, und später gegen Ende der Schwangerschaft alle zwei Wochen.", "في البداية كل أربعة أسابيع، ولاحقاً قرب نهاية الحمل كل أسبوعين."],
    ["B", "Sollte ich mir schon früh eine Hebamme suchen?", "هل ينبغي أن أبحث مبكراً عن قابلة (ممرضة ولادة ورعاية بعد الولادة)؟"],
    ["A", "Ja, unbedingt! | Hebammen sind schnell ausgebucht. | Sie hilft Ihnen nach der Geburt zu Hause mit dem Baby.", "نعم، بكل تأكيد! | القابلات تُحجز مواعيدهن بسرعة. | هي تساعدكِ بعد الولادة في المنزل مع الطفل."],
    ["B", "Vielen Dank, Frau Doktor. | Dann mache ich gleich vorne den nächsten Termin aus.", "شكراً جزيلاً يا دكتورة. | إذن سأحجز فوراً في الاستقبال الموعد القادم."]
  ],
  phrases: [
    ["mir ist morgens oft übel", "أشعر صباحاً بالغثيان غالباً"],
    ["einen Ultraschall machen", "يجري فحصاً بالسونار (الموجات فوق الصوتية)"],
    ["alle wichtigen Ergebnisse eintragen", "يسجّل كل النتائج المهمة"],
    ["zur Vorsorge kommen", "يأتي للمتابعة الوقائية الدورية"],
    ["eine Hebamme suchen", "يبحث عن قابلة"],
    ["schnell ausgebucht sein", "تكون مواعيده محجوزة بسرعة"]
  ],
  vocab: [
    ["die Schwangerschaft, -en", "الحمل"],
    ["der Mutterpass, -¨e", "دفتر الأمومة"],
    ["der Ultraschall", "السونار (الموجات فوق الصوتية)"],
    ["die Hebamme, -n", "القابلة (تساعد قبل الولادة وبعدها)"],
    ["übel", "يشعر بالغثيان"],
    ["ausgebucht", "محجوز بالكامل"]
  ],
  tip: "«Mutterpass» دفتر مهم جداً في ألمانيا، احمليه دائماً في حقيبتكِ حتى في حالات الطوارئ. والبحث عن «Hebamme» مبكراً ضروري لأن شركة التأمين الصحي تغطّي زياراتها المنزلية بعد الولادة. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Welche Beschwerden hat Frau Nada?", qa: "ما الأعراض التي تشعر بها السيدة ندى؟", o: ["Starke Rückenschmerzen", "Morgens ist ihr oft etwas übel", "Fieber"], a: 1, e: "الغثيان الصباحي الخفيف." },
    { q: "Was soll Frau Nada zu jedem Arzttermin mitnehmen?", qa: "ماذا يجب أن تحضر السيدة ندى إلى كل موعد طبي؟", o: ["Nur den Pass", "Den Mutterpass", "Ein Foto"], a: 1, e: "دفتر الأمومة." },
    { q: "Warum soll sie früh eine Hebamme suchen?", qa: "لماذا ينبغي أن تبحث عن قابلة مبكراً؟", o: ["Weil es sonst Geld kostet", "Weil Hebammen schnell ausgebucht sind", "Weil das Krankenhaus es verbietet"], a: 1, e: "لأن القابلات تُحجز مواعيدهن بسرعة." },
    { q: "Ergänzen Sie: „Bekomme ich heute auch den …?“", qa: "أكمل", t: 1, a: ["mutterpass"], s: "Mutterpass", e: "«Mutterpass» = دفتر الأمومة." }
  ]
},
{
  id: "med53", col: "med", level: 2, topic: "arzt",
  title: "Im Kreißsaal: Die Wehen haben begonnen", title_ar: "في غرفة الولادة: بدأ المخاض",
  setting_ar: "السيد سامي يصل مع زوجته إلى قسم الولادة في المستشفى بعد بدء الطلق، ويتحدث مع القابلة عند الاستقبال.",
  speakers: { A: { name: "Hebamme", role: "قابلة في المستشفى", g: "f" }, B: { name: "Sami", role: "الزوج", g: "m" } },
  lines: [
    ["B", "Guten Abend! | Meine Frau hat seit zwei Stunden regelmäßige Wehen.", "مساء الخير! | زوجتي عندها طلق منتظم منذ ساعتين."],
    ["A", "Guten Abend, kommen Sie bitte herein. | In welchem Abstand kommen die Wehen jetzt?", "مساء الخير، تفضّلا بالدخول من فضلكما. | كل كم دقيقة يأتي الطلق الآن؟"],
    ["B", "Etwa alle fünf Minuten, und sie dauern ungefähr eine Minute.", "تقريباً كل خمس دقائق، وتستمرّ حوالي دقيقة."],
    ["A", "Ist die Fruchtblase schon geplatzt?", "هل انفجر كيس الماء (السائل الأمنيوسي)؟"],
    ["B", "Nein, bisher nicht. | Aber die Schmerzen sind deutlich stärker geworden.", "لا، ليس حتى الآن. | لكن الآلام أصبحت أقوى بوضوح."],
    ["A", "Gut, dass Sie gekommen sind. | Haben Sie den Mutterpass und die Versichertenkarte dabei?", "جيد أنكما جئتما. | هل معكما دفتر الأمومة وبطاقة التأمين الصحي؟"],
    ["B", "Ja, hier ist alles zusammen in dieser Mappe.", "نعم، كل شيء هنا معاً في هذا الملف."],
    ["A", "Wunderbar. | Wir schreiben jetzt zuerst ein CTG, um die Herztöne des Babys und die Wehen zu messen.", "رائع. | سنُجري الآن أولاً تخطيطاً (CTG) لقياس نبضات قلب الطفل والطلق."],
    ["B", "Darf ich die ganze Zeit bei meiner Frau bleiben?", "هل يُسمح لي أن أبقى طوال الوقت مع زوجتي؟"],
    ["A", "Ja, natürlich. | Sie können ihr helfen, ruhig zu atmen, und ihr Wasser reichen.", "نعم، بالطبع. | يمكنك مساعدتها على التنفّس بهدوء، ومناولتها الماء."],
    ["B", "Falls sie etwas gegen die Schmerzen braucht, sagen wir Ihnen einfach Bescheid?", "إذا احتاجت شيئاً ضد الألم، هل نخبركِ فقط؟"],
    ["A", "Auf jeden Fall. | Wir besprechen alle Möglichkeiten in Ruhe, sobald wir die Untersuchung fertig haben.", "بكل تأكيد. | سنناقش كل الخيارات بهدوء حالما ننتهي من الفحص."]
  ],
  phrases: [
    ["regelmäßige Wehen haben", "عندها طلق منتظم"],
    ["in welchem Abstand?", "كل كم من الوقت (ما الفاصل الزمني)؟"],
    ["Ist die Fruchtblase geplatzt?", "هل انفجر كيس الماء؟"],
    ["die Herztöne messen", "يقيس نبضات القلب"],
    ["ruhig atmen", "يتنفّس بهدوء"],
    ["Bescheid sagen", "يخبر / يُعلم"]
  ],
  vocab: [
    ["der Kreißsaal, -säle", "غرفة الولادة"],
    ["die Wehe, -n", "طلقة الولادة (المخاض)"],
    ["der Abstand, -¨e", "الفاصل الزمني / المسافة"],
    ["die Fruchtblase", "كيس الماء (حول الجنين)"],
    ["platzen", "ينفجر"],
    ["atmen", "يتنفّس"]
  ],
  tip: "في ألمانيا يُنصح بحمل ملف جاهز قرب موعد الولادة فيه «Mutterpass» و«Versichertenkarte» والهوية، ومعرفة رقم قسم الولادة (Kreißsaal) للاتصال قبل التوجّه إلى المستشفى. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wie oft kommen die Wehen?", qa: "كل كم دقيقة يأتي الطلق؟", o: ["Alle dreißig Minuten", "Etwa alle fünf Minuten", "Einmal pro Stunde"], a: 1, e: "«Etwa alle fünf Minuten»." },
    { q: "Was macht die Hebamme zuerst?", qa: "ماذا تفعل القابلة أولاً؟", o: ["Sie schickt beide nach Hause", "Sie schreibt ein CTG", "Sie macht ein Röntgenbild"], a: 1, e: "لقياس نبضات قلب الجنين والطلق." },
    { q: "Darf der Ehemann bei seiner Frau bleiben?", qa: "هل يُسمح للزوج بالبقاء مع زوجته؟", o: ["Nein, er muss draußen warten", "Ja, die ganze Zeit", "Nur zehn Minuten"], a: 1, e: "«Ja, natürlich»." },
    { q: "Ergänzen Sie: „Meine Frau hat seit zwei Stunden regelmäßige … .“", qa: "أكمل", t: 1, a: ["wehen"], s: "Wehen", e: "«Wehen» = طلق الولادة." }
  ]
},
{
  id: "med54", col: "med", level: 2, topic: "arzt",
  title: "Rezept und Überweisung telefonisch bestellen", title_ar: "طلب وصفة وتحويل عبر الهاتف",
  setting_ar: "السيدة سارة تتصل بعيادة طبيب العائلة لطلب تجديد وصفة دواء منتظم (eRezept) وتحويل إلى طبيبة العيون.",
  speakers: { A: { name: "Arzthelferin", role: "موظفة الاستقبال في العيادة", g: "f" }, B: { name: "Sara", role: "مريضة", g: "f" } },
  lines: [
    ["A", "Praxis Dr. Hartmann, guten Tag!", "عيادة الدكتور هارتمان، نهاركِ سعيد!"],
    ["B", "Guten Tag, hier ist Sara Mansour. | Ich brauche ein Folgerezept für meine Blutdrucktabletten.", "نهاركِ سعيد، معكِ سارة منصور. | أحتاج إلى تجديد وصفة لحبوب ضغط الدم الخاصة بي."],
    ["A", "Sehr gern. | Nennen Sie mir bitte kurz Ihr Geburtsdatum.", "بكل سرور. | اذكري لي تاريخ ميلادكِ سريعاً من فضلكِ."],
    ["B", "Am zwölften März 1988.", "في الثاني عشر من مارس 1988."],
    ["A", "Danke, ich sehe Ihre Akte. | Waren Sie in diesem Quartal schon mit Ihrer Gesundheitskarte bei uns?", "شكراً، أرى ملفكِ. | هل زرتِنا في هذا الربع السنوي ببطاقة التأمين الصحي الخاصة بكِ؟"],
    ["B", "Ja, letzten Monat war ich zur Blutabnahme da.", "نعم، الشهر الماضي كنتُ عندكم لسحب الدم."],
    ["A", "Perfekt! | Dann lade ich das E-Rezept direkt auf Ihre Gesundheitskarte. | Ab morgen früh können Sie die Tabletten in jeder Apotheke abholen.", "ممتاز! | إذن سأحمّل الوصفة الإلكترونية مباشرة على بطاقة التأمين الصحي الخاصة بكِ. | ابتداءً من صباح الغد يمكنكِ استلام الحبوب من أيّ صيدلية."],
    ["B", "Das ist sehr praktisch. | Und ich bräuchte bitte noch eine Überweisung zum Augenarzt.", "هذا عملي جداً. | وأحتاج من فضلكِ أيضاً إلى تحويل إلى طبيب العيون."],
    ["A", "Die Überweisung drucken wir auf Papier aus. | Die können Sie morgen ab zehn Uhr an der Anmeldung abholen.", "التحويل نطبعه على ورق. | يمكنكِ استلامه غداً ابتداءً من الساعة العاشرة من الاستقبال."],
    ["B", "Muss ich dafür lange warten?", "هل يجب أن أنتظر طويلاً من أجل ذلك؟"],
    ["A", "Nein, sagen Sie einfach am Tresen Bescheid, dass Sie nur eine Überweisung abholen.", "لا، أخبريهم فقط عند مكتب الاستقبال أنكِ تستلمين تحويلاً فقط."],
    ["B", "Vielen Dank und auf Wiederhören!", "شكراً جزيلاً وإلى اللقاء!"]
  ],
  phrases: [
    ["ein Folgerezept brauchen", "يحتاج إلى تجديد وصفة دواء"],
    ["in diesem Quartal", "في هذا الربع السنوي (كل 3 أشهر)"],
    ["auf die Gesundheitskarte laden", "يحمّل على بطاقة التأمين الصحي"],
    ["das E-Rezept", "الوصفة الإلكترونية"],
    ["auf Papier ausdrucken", "يطبع على ورق"],
    ["am Tresen Bescheid sagen", "يخبر عند مكتب الاستقبال"]
  ],
  vocab: [
    ["das Folgerezept, -e", "وصفة التجديد (لدواء مستمر)"],
    ["das Geburtsdatum, -daten", "تاريخ الميلاد"],
    ["die Akte, -n", "الملف الطبي"],
    ["das Quartal, -e", "الربع السنوي (3 أشهر)"],
    ["die Überweisung, -en", "التحويل الطبي"],
    ["der Tresen, -", "مكتب الاستقبال (الكاونتر)"]
  ],
  tip: "في ألمانيا تُحفظ الوصفات العادية غالباً كـ«E-Rezept» على بطاقة التأمين الصحي نفسها، بشرط أن تكون البطاقة قد مُسحت في العيادة خلال الربع السنوي الحالي (Quartal). (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Was braucht Frau Mansour?", qa: "ماذا تحتاج السيدة منصور؟", o: ["Einen Krankenwagen", "Ein Folgerezept und eine Überweisung", "Eine Impfung"], a: 1, e: "تجديد وصفة حبوب الضغط وتحويل لطبيب العيون." },
    { q: "Wie bekommt sie die Blutdrucktabletten?", qa: "كيف تحصل على حبوب الضغط؟", o: ["Per Post", "Über das E-Rezept auf ihrer Gesundheitskarte in der Apotheke", "Gar nicht"], a: 1, e: "الوصفة تُحمَّل إلكترونياً على بطاقتها." },
    { q: "Wie bekommt sie die Überweisung?", qa: "كيف تحصل على التحويل؟", o: ["Per SMS", "Auf Papier an der Anmeldung ab zehn Uhr", "In der Apotheke"], a: 1, e: "مطبوعاً على ورق من الاستقبال." },
    { q: "Ergänzen Sie: „Ich brauche ein … für meine Blutdrucktabletten.“", qa: "أكمل", t: 1, a: ["folgerezept"], s: "Folgerezept", e: "«Folgerezept» = وصفة تجديد." }
  ]
},
{
  id: "med55", col: "med", level: 2, topic: "arzt",
  title: "Krankenkasse: Zuzahlungsbefreiung beantragen", title_ar: "شركة التأمين الصحي: طلب الإعفاء من المساهمة الإضافية",
  setting_ar: "السيد طارق يراجع فرع شركة التأمين الصحي ليستفسر عن حدّ المساهمة الإضافية (Zuzahlung) للأدوية والمستشفى، وكيف يحصل على بطاقة الإعفاء.",
  speakers: { A: { name: "Beraterin", role: "موظفة التأمين الصحي", g: "f" }, B: { name: "Tariq", role: "مؤمَّن لديه", g: "m" } },
  lines: [
    ["B", "Guten Tag! | Ich musste dieses Jahr schon viel für Medikamente und meinen Krankenhausaufenthalt zuzahlen.", "نهاركِ سعيد! | اضطررتُ هذا العام أن أدفع مبالغ إضافية كثيرة للأدوية وإقامتي في المستشفى."],
    ["A", "Guten Tag! | Dann sollten wir prüfen, ob Sie die Belastungsgrenze schon erreicht haben.", "نهارك سعيد! | إذن ينبغي أن نفحص ما إذا كنتَ قد وصلتَ بالفعل إلى الحدّ الأقصى للمساهمة."],
    ["B", "Wie hoch ist diese Grenze denn?", "كم تبلغ هذه الحدود؟"],
    ["A", "In der Regel zwei Prozent vom jährlichen Bruttoeinkommen der Familie. | Bei einer anerkannten chronischen Krankheit ist es nur ein Prozent.", "في العادة اثنان بالمئة من الدخل الإجمالي السنوي للعائلة. | وعند وجود مرض مزمن معترف به تكون واحداً بالمئة فقط."],
    ["B", "Ich habe Diabetes und nehme regelmäßig Medikamente. | Gilt das als chronisch?", "عندي سكري وآخذ أدوية بانتظام. | هل يُعتبر ذلك مزمناً؟"],
    ["A", "Dafür braucht es eine kurze Bescheinigung von Ihrem Hausarzt. | Dann gilt für Sie die Grenze von einem Prozent.", "من أجل ذلك يلزم شهادة قصيرة من طبيب عائلتك. | عندها ينطبق عليك حدّ الواحد بالمئة."],
    ["B", "Ich habe alle Quittungen aus der Apotheke und vom Krankenhaus gesammelt.", "لقد جمعتُ كل الإيصالات من الصيدلية ومن المستشفى."],
    ["A", "Das ist super! | Bringen Sie die Quittungen, Ihren Einkommensnachweis und die Bescheinigung vom Arzt mit.", "هذا رائع! | أحضر الإيصالات، وإثبات الدخل، والشهادة من الطبيب معك."],
    ["B", "Und was passiert, wenn ich schon mehr bezahlt habe als die Grenze?", "وماذا يحدث إذا كنتُ قد دفعتُ أكثر من الحدّ؟"],
    ["A", "Dann bekommen Sie den zu viel gezahlten Betrag zurück und erhalten einen Befreiungsausweis für den Rest des Jahres.", "عندها تستردّ المبلغ الزائد الذي دفعتَه وتحصل على بطاقة إعفاء لبقية العام."],
    ["B", "Mit diesem Ausweis muss ich in der Apotheke nichts mehr zuzahlen?", "بهذه البطاقة لا أضطرّ لدفع أي مبلغ إضافي في الصيدلية؟"],
    ["A", "Genau, bei den normalen gesetzlichen Zuzahlungen sind Sie dann befreit.", "بالضبط، في المساهمات القانونية العادية تكون معفىً عندها."]
  ],
  phrases: [
    ["viel zuzahlen müssen", "يضطرّ لدفع مساهمات إضافية كثيرة"],
    ["die Belastungsgrenze erreichen", "يصل إلى الحدّ الأقصى للمساهمة"],
    ["eine chronische Krankheit", "مرض مزمن"],
    ["alle Quittungen sammeln", "يجمع كل الإيصالات"],
    ["den Betrag zurückbekommen", "يستردّ المبلغ"],
    ["der Befreiungsausweis", "بطاقة الإعفاء"]
  ],
  vocab: [
    ["die Zuzahlung, -en", "المساهمة الإضافية (التي يدفعها المريض)"],
    ["die Belastungsgrenze, -n", "الحدّ الأقصى للمساهمة"],
    ["chronisch", "مزمن"],
    ["die Quittung, -en", "الإيصال"],
    ["der Einkommensnachweis, -e", "إثبات الدخل"],
    ["befreit", "معفى"]
  ],
  tip: "احتفظ دائماً بإيصالات الصيدلية والمستشفى والعلاج الطبيعي، أو اطلب من صيدلية واحدة «Sammelquittung» في نهاية السنة، فإذا تجاوزتَ حدّ المساهمة (Belastungsgrenze) تعيد لك شركة التأمين الصحي الفارق. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Warum ist Herr Tariq bei der Krankenkasse?", qa: "لماذا السيد طارق في شركة التأمين الصحي؟", o: ["Er möchte die Kasse wechseln", "Er möchte eine Zuzahlungsbefreiung prüfen lassen", "Er sucht einen Zahnarzt"], a: 1, e: "لأنه دفع مبالغ إضافية كثيرة." },
    { q: "Welche Bescheinigung braucht er für die niedrigere Grenze bei chronischer Krankheit?", qa: "ما الشهادة التي يحتاجها للحدّ الأقل عند المرض المزمن؟", o: ["Eine vom Arbeitgeber", "Eine vom Hausarzt", "Eine von der Polizei"], a: 1, e: "شهادة قصيرة من طبيب العائلة." },
    { q: "Was bekommt er, wenn er zu viel gezahlt hat?", qa: "ماذا يحصل إذا كان قد دفع أكثر من الحدّ؟", o: ["Nichts", "Das zu viel gezahlte Geld zurück und einen Befreiungsausweis", "Neue Tabletten"], a: 1, e: "استرداد المبلغ الزائد وبطاقة إعفاء." },
    { q: "Ergänzen Sie: „Ich habe alle … aus der Apotheke gesammelt.“", qa: "أكمل", t: 1, a: ["quittungen"], s: "Quittungen", e: "«Quittungen» = إيصالات." }
  ]
},
{
  id: "med56", col: "med", level: 2, topic: "arzt",
  title: "Reha nach einer Operation beantragen", title_ar: "طلب إعادة التأهيل (Reha) بعد العملية",
  setting_ar: "السيد جمال بعد عملية جراحية في الركبة يتحدث مع موظفة الخدمة الاجتماعية في المستشفى حول طلب إعادة التأهيل الطبي (Reha).",
  speakers: { A: { name: "Sozialdienst", role: "موظفة الخدمة الاجتماعية في المستشفى", g: "f" }, B: { name: "Jamal", role: "مريض", g: "m" } },
  lines: [
    ["A", "Guten Tag, Herr Jamal. | Ich bin vom Sozialdienst im Krankenhaus. | Ihr Arzt empfiehlt nach der Knieoperation eine Reha.", "نهارك سعيد يا سيد جمال. | أنا من قسم الخدمة الاجتماعية في المستشفى. | طبيبك ينصح بإعادة تأهيل (Reha) بعد عملية الركبة."],
    ["B", "Guten Tag! | Das klingt gut, denn ich kann noch kaum richtig gehen. | Wie läuft so eine Reha ab?", "نهاركِ سعيد! | هذا يبدو جيداً، لأنني بالكاد أستطيع المشي بشكل سليم. | كيف تجري إعادة التأهيل هذه؟"],
    ["A", "Eine Reha dauert normalerweise drei Wochen. | Dort bekommen Sie täglich Physiotherapie, Bewegungstraining und ärztliche Betreuung.", "تستمرّ إعادة التأهيل عادةً ثلاثة أسابيع. | هناك تحصل يومياً على علاج طبيعي وتدريب حركي وإشراف طبي."],
    ["B", "Muss ich dort übernachten, oder kann ich abends nach Hause?", "هل يجب أن أبيت هناك، أم أستطيع العودة مساءً إلى البيت؟"],
    ["A", "Beides ist möglich: stationär in einer Reha-Klinik oder ambulant in der Nähe von zu Hause. | Was wäre Ihnen lieber?", "كلا الأمرين ممكن: إقامة كاملة في عيادة تأهيل أو علاج نهاري بالقرب من البيت. | أيهما تفضّل؟"],
    ["B", "Lieber ambulant, weil meine Frau arbeitet und ich unsere Kinder nachmittags sehen möchte.", "أفضّل العلاجي النهاري، لأن زوجتي تعمل وأريد أن أرى أطفالنا بعد الظهر."],
    ["A", "Das schreiben wir als Wunsch in den Antrag. | Wer trägt die Kosten — arbeiten Sie zurzeit?", "نكتب ذلك كرغبة في الطلب. | من يتحمّل التكاليف — هل تعمل حالياً؟"],
    ["B", "Ja, ich arbeite seit fünf Jahren in einer Firma.", "نعم، أعمل منذ خمس سنوات في شركة."],
    ["A", "Dann ist meistens die Deutsche Rentenversicherung zuständig. | Wir füllen den Antrag heute gemeinsam aus und schicken ihn direkt ab.", "إذن تكون هيئة التأمين التقاعدي الألمانية هي الجهة المختصة غالباً. | نملأ الطلب اليوم معاً ونرسله مباشرة."],
    ["B", "Und wie sieht es mit meinem Lohn während der Reha aus?", "وكيف يكون الوضع بالنسبة لراتبي أثناء إعادة التأهيل؟"],
    ["A", "Sie bekommen in der Regel Lohnfortzahlung oder Übergangsgeld. | Ich gebe Ihnen dazu ein Informationsblatt mit.", "تحصل في العادة على استمرار الراتب أو بدل انتقالي. | سأعطيك ورقة معلومات حول ذلك."]
  ],
  phrases: [
    ["eine Reha empfehlen", "ينصح بإعادة تأهيل طبي"],
    ["stationär oder ambulant", "إقامة كاملة أم علاج نهاري (دون مبيت)"],
    ["als Wunsch in den Antrag schreiben", "يكتب كرغبة في الطلب"],
    ["Wer trägt die Kosten?", "من يتحمّل التكاليف؟"],
    ["den Antrag gemeinsam ausfüllen", "يملأ الطلب معاً"],
    ["das Informationsblatt", "ورقة المعلومات"]
  ],
  vocab: [
    ["die Reha (Rehabilitation)", "إعادة التأهيل الطبي"],
    ["der Sozialdienst, -e", "قسم الخدمة الاجتماعية"],
    ["stationär", "مع إقامة ومبيت في المستشفى/العيادة"],
    ["ambulant", "نهاري (دون مبيت)"],
    ["zuständig", "مختص / مسؤول عن"],
    ["das Übergangsgeld", "البدل الانتقالي (أثناء التأهيل)"]
  ],
  tip: "في كل مستشفى ألماني يوجد «Sozialdienst» مجاني يساعد المرضى في تقديم طلب الـ«Reha» (وغالباً تُسمّى بعد العملية مباشرة Anschlussheilbehandlung). لا تتردّد في سؤاله قبل الخروج من المستشفى. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Warum möchte Herr Jamal lieber eine ambulante Reha?", qa: "لماذا يفضّل السيد جمال إعادة التأهيل النهارية؟", o: ["Weil sie billiger ist", "Weil seine Frau arbeitet und er die Kinder nachmittags sehen möchte", "Weil er Angst vor Ärzten hat"], a: 1, e: "يريد العودة للبيت لرؤية أطفاله." },
    { q: "Wie lange dauert eine Reha normalerweise?", qa: "كم تستمرّ إعادة التأهيل عادةً؟", o: ["Drei Tage", "Drei Wochen", "Sechs Monate"], a: 1, e: "«normalerweise drei Wochen»." },
    { q: "Wer hilft beim Ausfüllen des Antrags?", qa: "من يساعد في ملء الطلب؟", o: ["Der Arbeitgeber", "Der Sozialdienst im Krankenhaus", "Die Apotheke"], a: 1, e: "موظفة الخدمة الاجتماعية في المستشفى." },
    { q: "Ergänzen Sie: „Eine Reha kann stationär oder … sein.“", qa: "أكمل", t: 1, a: ["ambulant"], s: "ambulant", e: "«ambulant» = علاجي نهاري دون مبيت." }
  ]
},
{
  id: "med57", col: "med", level: 2, topic: "arzt",
  title: "Beim Kardiologen: Belastungs-EKG", title_ar: "عند طبيب القلب: تخطيط القلب مع الجهد",
  setting_ar: "السيد نبيل عند طبيب القلب لإجراء فحص تخطيط القلب مع الجهد (على الدراجة الثابتة) بسبب ضيق نفس عند صعود الدرج.",
  speakers: { A: { name: "Dr. Hofstetter", role: "طبيب قلب", g: "m" }, B: { name: "Nabil", role: "مريض", g: "m" } },
  lines: [
    ["A", "Guten Tag, Herr Nabil. | Ihr Hausarzt hat Sie zu mir überwiesen. | Was genau spüren Sie?", "نهارك سعيد يا سيد نبيل. | طبيب عائلتك حوّلك إليّ. | بماذا تشعر بالتحديد؟"],
    ["B", "Guten Tag, Herr Doktor. | Wenn ich Treppen steige oder schnell gehe, bekomme ich schlecht Luft und mein Herz klopft sehr stark.", "نهارك سعيد يا دكتور. | عندما أصعد الدرج أو أمشي بسرعة، أشعر بضيق في التنفّس وقلبي يخفق بقوة شديدة."],
    ["A", "Haben Sie auch Schmerzen in der Brust oder im linken Arm?", "هل لديك أيضاً آلام في الصدر أو في الذراع اليسرى؟"],
    ["B", "Nein, Schmerzen habe ich nicht, aber ich bin schnell erschöpft.", "لا، ليس عندي آلام، لكنني أتعب بسرعة."],
    ["A", "Gut. | Wir machen heute ein Belastungs-EKG auf dem Fahrrad und danach einen Ultraschall vom Herzen.", "حسناً. | سنجري اليوم تخطيط قلب مع الجهد على الدراجة الثابتة، وبعد ذلك سوناراً للقلب."],
    ["B", "Wie funktioniert das Belastungs-EKG genau?", "كيف يعمل تخطيط القلب مع الجهد بالضبط؟"],
    ["A", "Sie treten ganz normal in die Pedale. | Alle zwei Minuten wird der Widerstand etwas schwerer, während wir Ihren Puls und Blutdruck beobachten.", "تدوس على الدواسات بشكل طبيعي تماماً. | وكل دقيقتين تصبح المقاومة أصعب قليلاً، بينما نراقب نبضك وضغط دمك."],
    ["B", "Und was, wenn mir schwindelig wird oder ich nicht mehr kann?", "وماذا لو شعرتُ بدوخة أو لم أعد أستطيع المتابعة؟"],
    ["A", "Dann sagen Sie sofort Bescheid, und wir brechen den Test sofort ab. | Sie müssen sich nicht überfordern.", "عندها تخبرنا فوراً، ونوقف الفحص في الحال. | ليس عليك أن تجهد نفسك فوق طاقتك."],
    ["B", "Alles klar, das beruhigt mich. | Wann erfahre ich das Ergebnis?", "مفهوم، هذا يطمئنني. | متى سأعرف النتيجة؟"],
    ["A", "Das besprechen wir direkt im Anschluss. | Und Ihr Hausarzt bekommt meinen Bericht per Post.", "نناقش ذلك مباشرة بعد الفحص. | وطبيب عائلتك سيحصل على تقريري بالبريد."]
  ],
  phrases: [
    ["schlecht Luft bekommen", "يشعر بضيق في التنفّس"],
    ["mein Herz klopft stark", "قلبي يخفق بقوة"],
    ["schnell erschöpft sein", "يتعب بسرعة"],
    ["ein Belastungs-EKG machen", "يجري تخطيط قلب مع الجهد"],
    ["den Test abbrechen", "يوقف الفحص"],
    ["direkt im Anschluss", "مباشرة بعد ذلك"]
  ],
  vocab: [
    ["der Kardiologe, -n", "طبيب القلب"],
    ["das Belastungs-EKG", "تخطيط القلب مع الجهد"],
    ["erschöpft", "مُنهَك / متعب"],
    ["der Widerstand, -¨e", "المقاومة"],
    ["der Puls", "النبض"],
    ["überfordern", "يجهد فوق الطاقة"]
  ],
  tip: "إذا كان لديك موعد «Belastungs-EKG»، ارتدِ ملابس مريحة وحذاءً رياضياً، واسأل العيادة مسبقاً إن كان يجب تناول أدويتك المعتادة صباح الفحص أم لا. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wann bekommt Herr Nabil schlecht Luft?", qa: "متى يشعر السيد نبيل بضيق في التنفّس؟", o: ["Beim Schlafen", "Beim Treppensteigen oder schnellen Gehen", "Beim Sitzen"], a: 1, e: "عند صعود الدرج أو المشي السريع." },
    { q: "Was passiert alle zwei Minuten beim Belastungs-EKG?", qa: "ماذا يحدث كل دقيقتين أثناء تخطيط القلب مع الجهد؟", o: ["Das Licht geht aus", "Der Widerstand wird etwas schwerer", "Der Test ist vorbei"], a: 1, e: "تزداد المقاومة تدريجياً." },
    { q: "Was soll Herr Nabil tun, wenn ihm schwindelig wird?", qa: "ماذا يفعل السيد نبيل إذا شعر بدوخة؟", o: ["Weiterfahren", "Sofort Bescheid sagen, dann wird abgebrochen", "Wasser trinken und nichts sagen"], a: 1, e: "يخبرهم فوراً ليوقفوا الفحص." },
    { q: "Ergänzen Sie: „Wir machen heute ein … auf dem Fahrrad.“", qa: "أكمل", t: 1, a: ["belastungs-ekg"], s: "Belastungs-EKG", e: "«Belastungs-EKG» = تخطيط القلب مع الجهد." }
  ]
},
{
  id: "med58", col: "med", level: 2, topic: "arzt",
  title: "Starke Flankenschmerzen: Verdacht auf Nierensteine", title_ar: "ألم شديد في الخاصرة: اشتباه بحصوات الكلى",
  setting_ar: "السيد عماد يعاني من ألم حاد مفاجئ في الجانب الأيمن من الظهر والبطن ويراجع الطبيب.",
  speakers: { A: { name: "Dr. Bauer", role: "طبيب", g: "m" }, B: { name: "Imad", role: "مريض", g: "m" } },
  lines: [
    ["B", "Guten Tag, Herr Doktor. | Ich habe seit heute Morgen plötzlich sehr starke Schmerzen rechts in der Seite.", "نهارك سعيد يا دكتور. | عندي منذ صباح اليوم فجأة آلام شديدة جداً في الجانب الأيمن (الخاصرة)."],
    ["A", "Guten Tag, Herr Imad. | Strahlen die Schmerzen nach vorne in den Unterbauch aus?", "نهارك سعيد يا سيد عماد. | هل يمتدّ الألم إلى الأمام نحو أسفل البطن؟"],
    ["B", "Ja, genau! | Es kommt in Wellen, und mir ist auch ein bisschen schlecht.", "نعم، بالضبط! | يأتي على شكل موجات، وأشعر أيضاً ببعض الغثيان."],
    ["A", "Haben Sie Fieber oder Schüttelfrost?", "هل عندك حرارة أو قشعريرة؟"],
    ["B", "Nein, Fieber habe ich nicht. | Aber beim Wasserlassen hat es leicht gebrannt.", "لا، ليس عندي حرارة. | لكن أثناء التبوّل شعرتُ بحرقة خفيفة."],
    ["A", "Das klingt typisch nach einem Nierenstein. | Wir brauchen jetzt eine Urinprobe und machen sofort einen Ultraschall der Nieren.", "هذا يبدو نموذجياً لحصوة في الكلى. | نحتاج الآن إلى عيّنة بول، وسنجري فوراً سوناراً للكلى."],
    ["B", "Ist das gefährlich? | Muss ich operiert werden?", "هل هذا خطير؟ | هل يجب أن أُجري عملية؟"],
    ["A", "Keine Sorge, die meisten kleinen Steine gehen von selbst ab. | Gegen die Schmerzen bekommen Sie jetzt erst einmal ein starkes Schmerzmittel.", "لا تقلق، معظم الحصوات الصغيرة تنزل من تلقاء نفسها. | وللألم ستحصل الآن أولاً على مسكّن قوي."],
    ["B", "Was kann ich selbst tun, damit der Stein abgeht?", "ماذا أستطيع أن أفعل بنفسي حتى تنزل الحصوة؟"],
    ["A", "Viel Wasser trinken und sich bewegen, sobald die Schmerzen nachlassen. | Wenn Sie aber Fieber bekommen, fahren Sie bitte sofort in die Notaufnahme!", "اشرب الكثير من الماء وتحرّك حالما يخفّ الألم. | لكن إذا ارتفعت حرارتك، فاذهب فوراً إلى قسم الطوارئ من فضلك!"],
    ["B", "Verstanden, Herr Doktor. | Vielen Dank!", "مفهوم يا دكتور. | شكراً جزيلاً!"]
  ],
  phrases: [
    ["es kommt in Wellen", "يأتي على شكل موجات"],
    ["beim Wasserlassen brennt es", "هناك حرقة أثناء التبوّل"],
    ["eine Urinprobe abgeben", "يقدّم عيّنة بول"],
    ["von selbst abgehen", "ينزل من تلقاء نفسه"],
    ["sobald die Schmerzen nachlassen", "حالما يخفّ الألم"],
    ["sofort in die Notaufnahme fahren", "يذهب فوراً إلى الطوارئ"]
  ],
  vocab: [
    ["die Niere, -n", "الكلية"],
    ["der Nierenstein, -e", "حصوة الكلى"],
    ["der Unterbauch", "أسفل البطن"],
    ["der Schüttelfrost", "القشعريرة (الرجفة مع الحمّى)"],
    ["die Urinprobe, -n", "عيّنة البول"],
    ["nachlassen", "يخفّ / يتراجع"]
  ],
  tip: "كلمات مهمّة لوصف الألم عند الطبيب: «stechend» (طاعن/حاد)، «krampfartig» (تشنجي)، «in Wellen» (على شكل موجات)، «ausstrahlen» (يمتدّ إلى مكان آخر). (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wie beschreibt Herr Imad seine Schmerzen?", qa: "كيف يصف السيد عماد آلامه؟", o: ["Leicht und nur beim Schlafen", "Sehr stark rechts in der Seite, in Wellen", "Nur im Knie"], a: 1, e: "ألم شديد في الجانب الأيمن يأتي على شكل موجات." },
    { q: "Welche Untersuchungen macht der Arzt?", qa: "ما الفحوصات التي يجريها الطبيب؟", o: ["Nur Blutdruck", "Urinprobe und Ultraschall der Nieren", "Einen Sehtest"], a: 1, e: "عيّنة بول وسونار للكلى." },
    { q: "Wann muss Herr Imad sofort in die Notaufnahme?", qa: "متى يجب أن يذهب السيد عماد فوراً إلى الطوارئ؟", o: ["Wenn er Durst hat", "Wenn er Fieber bekommt", "Wenn der Stein abgeht"], a: 1, e: "عند ظهور الحرارة." },
    { q: "Ergänzen Sie: „Das klingt typisch nach einem … .“", qa: "أكمل", t: 1, a: ["nierenstein"], s: "Nierenstein", e: "«Nierenstein» = حصوة الكلى." }
  ]
},
{
  id: "med59", col: "med", level: 1, topic: "apotheke",
  title: "In der Notdienst-Apotheke am Abend", title_ar: "في الصيدلية المناوبة مساءً",
  setting_ar: "الساعة التاسعة مساءً يوم الأحد، السيدة لينا تذهب إلى الصيدلية المناوبة لإحضار دواء خافض للحرارة لطفلها.",
  speakers: { A: { name: "Apotheker", role: "صيدلي مناوب", g: "m" }, B: { name: "Lina", role: "أم", g: "f" } },
  lines: [
    ["B", "Guten Abend! | Zum Glück haben Sie heute Notdienst. | Mein Sohn hat hohes Fieber, fast 39,5 Grad.", "مساء الخير! | لحسن الحظ أنتم مناوبون اليوم. | ابني عنده حرارة مرتفعة، قرابة 39,5 درجة."],
    ["A", "Guten Abend. | Wie alt ist Ihr Sohn, und wie viel wiegt er ungefähr?", "مساء الخير. | كم عمر ابنكِ، وكم يزن تقريباً؟"],
    ["B", "Er ist vier Jahre alt und wiegt etwa siebzehn Kilo. | Wir waren vorhin beim Bereitschaftsdienst, hier ist das Rezept.", "عمره أربع سنوات ويزن حوالي سبعة عشر كيلوغراماً. | كنا قبل قليل عند الطبيب المناوب، وهذه هي الوصفة."],
    ["A", "Gut, das ist ein Fiebersaft. | Ich hole ihn sofort für Sie.", "حسناً، هذا شراب خافض للحرارة. | سأحضره لكِ فوراً."],
    ["A", "Bitte schön. | Geben Sie ihm fünf Milliliter, maximal dreimal am Tag, im Abstand von mindestens sechs Stunden.", "تفضّلي. | أعطيه خمسة ملليلترات، بحدّ أقصى ثلاث مرات في اليوم، بفاصل لا يقل عن ست ساعات."],
    ["B", "Ist eine Dosierspritze in der Packung?", "هل يوجد محقنة قياس (سرنجة جرعة) داخل العلبة؟"],
    ["A", "Ja, die liegt direkt bei. | Bitte schütteln Sie die Flasche vor jedem Gebrauch gut.", "نعم، هي مرفقة مباشرة. | من فضلكِ رجّي الزجاجة جيداً قبل كل استخدام."],
    ["B", "Kostet der Notdienst extra?", "هل تكلّف الخدمة المناوبة مبلغاً إضافياً؟"],
    ["A", "Mit einem ärztlichen Rezept für ein Kind fällt die Notdienstgebühr weg. | Das Rezept ist kostenlos.", "مع وصفة طبية لطفل لا تُفرض رسوم المناوبة. | الوصفة مجانية."],
    ["B", "Das ist eine große Erleichterung. | Vielen Dank und eine ruhige Schicht!", "هذا يريحني كثيراً. | شكراً جزيلاً ومناوبة هادئة!"],
    ["A", "Danke schön, und gute Besserung für Ihren Kleinen!", "شكراً جزيلاً، وبالشفاء العاجل لصغيركِ!"]
  ],
  phrases: [
    ["Zum Glück haben Sie Notdienst", "لحسن الحظ أنتم مناوبون"],
    ["maximal dreimal am Tag", "بحدّ أقصى ثلاث مرات في اليوم"],
    ["im Abstand von mindestens sechs Stunden", "بفاصل لا يقل عن ست ساعات"],
    ["die Flasche gut schütteln", "يرجّ الزجاجة جيداً"],
    ["die Notdienstgebühr fällt weg", "تُلغى رسوم المناوبة"],
    ["eine ruhige Schicht!", "مناوبة هادئة!"]
  ],
  vocab: [
    ["die Notdienst-Apotheke, -n", "الصيدلية المناوبة (ليلاً أو في العطل)"],
    ["der Fiebersaft, -¨e", "شراب خافض للحرارة"],
    ["die Dosierspritze, -n", "محقنة قياس الجرعة"],
    ["schütteln", "يرجّ"],
    ["die Gebühr, -en", "الرسوم"],
    ["die Erleichterung", "الارتياح / التخفيف"]
  ],
  tip: "لمعرفة أقرب «Notdienst-Apotheke» في الليل أو يوم الأحد، ابحث على الإنترنت عن «Apotheken Notdienst» مع الرمز البريدي (PLZ)، أو اقرأ اللوحة المعلّقة على باب أيّ صيدلية قريبة. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wie alt ist Linas Sohn?", qa: "كم عمر ابن لينا؟", o: ["Zwei Jahre", "Vier Jahre", "Zehn Jahre"], a: 1, e: "«vier Jahre alt»." },
    { q: "Wie oft darf er den Fiebersaft maximal bekommen?", qa: "كم مرة كحدّ أقصى يُسمح بإعطائه شراب الحرارة؟", o: ["Einmal am Tag", "Dreimal am Tag", "Sechsmal am Tag"], a: 1, e: "ثلاث مرات كحدّ أقصى بفاصل ست ساعات." },
    { q: "Was muss Lina vor jedem Gebrauch tun?", qa: "ماذا يجب أن تفعل لينا قبل كل استخدام؟", o: ["Die Flasche erwärmen", "Die Flasche gut schütteln", "Wasser dazugießen"], a: 1, e: "رجّ الزجاجة جيداً." },
    { q: "Ergänzen Sie: „Bitte … Sie die Flasche vor jedem Gebrauch gut.“", qa: "أكمل", t: 1, a: ["schütteln"], s: "schütteln", e: "«schütteln» = يرجّ." }
  ]
},
{
  id: "med60", col: "med", level: 3, topic: "arzt",
  title: "Pflegegrad für die kranke Mutter beantragen", title_ar: "طلب درجة الرعاية (Pflegegrad) للأم المريضة",
  setting_ar: "السيدة هدى تتصل بمكتب استشارة الرعاية (Pflegestützpunkt) لتستفسر عن كيفية تقديم طلب درجة رعاية (Pflegegrad) لوالدتها المسنّة.",
  speakers: { A: { name: "Berater", role: "مستشار رعاية", g: "m" }, B: { name: "Huda", role: "ابنة ترعى والدتها", g: "f" } },
  lines: [
    ["A", "Pflegestützpunkt Wesel, guten Tag!", "مركز استشارات الرعاية في فيزل، نهاركِ سعيد!"],
    ["B", "Guten Tag! | Meine Mutter ist 78 Jahre alt und braucht nach einem Sturz viel Hilfe im Alltag. | Ich möchte einen Pflegegrad für sie beantragen.", "نهارك سعيد! | والدتي عمرها 78 سنة وتحتاج بعد سقوط إلى مساعدة كبيرة في الحياة اليومية. | أريد أن أقدّم لها طلب درجة رعاية (Pflegegrad)."],
    ["A", "Das ist genau richtig. | Den Antrag stellen Sie bei der Pflegekasse Ihrer Mutter — die gehört direkt zu ihrer Krankenkasse.", "هذا صحيح تماماً. | الطلب تقدّمينه لدى صندوق الرعاية التابع لوالدتكِ — وهو يتبع مباشرة لشركة تأمينها الصحي."],
    ["B", "Wie geht es nach dem Antrag weiter?", "ماذا يحدث بعد تقديم الطلب؟"],
    ["A", "Dann vereinbart der Medizinische Dienst einen Termin für einen Hausbesuch. | Eine Gutachterin prüft, wie selbstständig Ihre Mutter noch ist.", "عندها يحدّد «الخدمة الطبية» (MD) موعداً لزيارة منزلية. | وتفحص خبيرة مدى استقلالية والدتكِ."],
    ["B", "Worauf achtet die Gutachterin dabei?", "على ماذا تركز الخبيرة في ذلك؟"],
    ["A", "Zum Beispiel auf Mobilität, Körperpflege, Medikamente und ob sie den Haushalt noch schafft. | Am besten führen Sie vorher eine Woche lang ein kurzes Pflegetagebuch.", "مثلاً على الحركة، والعناية الشخصية، والأدوية، وما إذا كانت لا تزال تقدر على شؤون البيت. | والأفضل أن تكتبي قبلها لمدة أسبوع مذكّرات رعاية قصيرة."],
    ["B", "Darf ich bei diesem Hausbesuch dabei sein?", "هل يُسمح لي أن أكون موجودة في هذه الزيارة المنزلية؟"],
    ["A", "Ja, unbedingt! | Ältere Menschen sagen oft aus Höflichkeit, es gehe ihnen gut, obwohl sie Hilfe brauchen.", "نعم، بكل تأكيد! | كبار السن يقولون غالباً من باب اللطف إنهم بخير، رغم أنهم يحتاجون إلى مساعدة."],
    ["B", "Und welche Unterstützung bekommt man mit einem Pflegegrad?", "وما الدعم الذي يحصل عليه الشخص بدرجة الرعاية؟"],
    ["A", "Zum Beispiel Pflegegeld, wenn Angehörige pflegen, oder einen ambulanten Pflegedienst, der täglich vorbeikommt. | Kommen Sie gern zu einer kostenlosen Beratung vorbei.", "مثلاً بدل رعاية مالي إذا كان الأقارب يقومون بالرعاية، أو خدمة تمريض منزلية تأتي يومياً. | تفضّلي بزيارتنا لاستشارة مجانية بكل سرور."],
    ["B", "Das mache ich sehr gern. | Vielen Dank für die hilfreiche Auskunft!", "سأفعل ذلك بكل سرور. | شكراً جزيلاً على هذه المعلومات المفيدة!"]
  ],
  phrases: [
    ["einen Pflegegrad beantragen", "يقدّم طلب درجة رعاية"],
    ["einen Hausbesuch vereinbaren", "يحدّد موعداً لزيارة منزلية"],
    ["ein Pflegetagebuch führen", "يكتب مذكّرات يومية للرعاية"],
    ["aus Höflichkeit", "من باب اللطف والمجاملة"],
    ["Angehörige pflegen", "الأقارب يقومون بالرعاية"],
    ["ein ambulanter Pflegedienst", "خدمة تمريض ورعاية منزلية"]
  ],
  vocab: [
    ["der Pflegegrad, -e", "درجة الرعاية (من 1 إلى 5)"],
    ["die Pflegekasse, -n", "صندوق التأمين للرعاية"],
    ["die Gutachterin, -nen", "الخبيرة / المقيِّمة"],
    ["selbstständig", "مستقلّ (يعتمد على نفسه)"],
    ["das Pflegegeld", "بدل الرعاية المالي"],
    ["der Angehörige, -n", "القريب / أحد أفراد العائلة"]
  ],
  tip: "الاستشارة في «Pflegestützpunkt» في ألمانيا مجانية ومستقلة. وقبل زيارة «Medizinischer Dienst»، يساعد تدوين كل ما تقوم به يومياً لوالديك (مساعدة في الاستحمام، الأدوية، المشي، الطبخ) في إعطاء صورة دقيقة عن الحاجة الفعلية. (تنبيه: هذا الحوار للتدرّب على اللغة فقط، وليس نصيحة طبية.)",
  quiz: [
    { q: "Wo stellt man den Antrag auf einen Pflegegrad?", qa: "أين يُقدَّم طلب درجة الرعاية؟", o: ["Beim Finanzamt", "Bei der Pflegekasse (Teil der Krankenkasse)", "Bei der Polizei"], a: 1, e: "صندوق الرعاية التابع لشركة التأمين الصحي." },
    { q: "Wer kommt für die Einschätzung nach Hause?", qa: "من يأتي إلى المنزل للتقييم؟", o: ["Der Vermieter", "Der Medizinische Dienst", "Die Apotheke"], a: 1, e: "خبيرة من «Medizinischer Dienst»." },
    { q: "Warum sollte Frau Huda beim Hausbesuch dabei sein?", qa: "لماذا ينبغي أن تحضر السيدة هدى الزيارة المنزلية؟", o: ["Um Kaffee zu kochen", "Weil ältere Menschen oft aus Höflichkeit sagen, alles sei gut", "Weil es Pflicht ist"], a: 1, e: "لتوضيح الحاجة الحقيقية للمساعدة." },
    { q: "Ergänzen Sie: „Am besten führen Sie vorher ein kurzes … .“", qa: "أكمل", t: 1, a: ["pflegetagebuch"], s: "Pflegetagebuch", e: "«Pflegetagebuch» = مذكّرات الرعاية." }
  ]
}
]);
