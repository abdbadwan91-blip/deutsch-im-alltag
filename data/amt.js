/* Liste B – Jobcenter, Sozialamt & Beratungsstellen
   automatisch erzeugt aus content/amt_*.txt mit tools/build_content.py – bitte dort bearbeiten.
   Format: siehe data/README.md */
DA.addDialogues([
{
  id: "amt01", col: "amt", level: 1, topic: "jobcenter",
  title: "Antrag auf Grundsicherungsgeld: Welche Unterlagen?", title_ar: "طلب Grundsicherungsgeld: ما الأوراق المطلوبة؟",
  setting_ar: "في مكتب الاستقبال في جوب سنتر فيزل. السيد حداد يريد أن يقدّم طلباً للحصول على المساعدة (Grundsicherungsgeld، سابقاً Bürgergeld).",
  speakers: { A: { name: "Herr Haddad", role: "مُراجع", g: "m" }, B: { name: "Frau Becker", role: "موظفة الاستقبال", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ich möchte Grundsicherungsgeld beantragen. | Früher hieß das Bürgergeld, oder?", "نهارك سعيد. | أريد أن أقدّم طلباً للحصول على Grundsicherungsgeld. | سابقاً كان اسمه Bürgergeld، صحيح؟"],
    ["B", "Genau, seit Juli 2026 heißt es Grundsicherungsgeld. | Sind Sie zum ersten Mal bei uns?", "بالضبط، منذ يوليو 2026 اسمه Grundsicherungsgeld. | هل هذه أول مرة عندنا؟"],
    ["A", "Ja. | Ich habe meine Arbeit verloren und mein Geld reicht nicht mehr für die Miete.", "نعم. | فقدت عملي ومالي لم يعد يكفي للإيجار."],
    ["B", "Dann bekommen Sie von mir den Hauptantrag und eine Liste mit den Unterlagen. | Sie können den Antrag auch online stellen.", "إذن ستحصل مني على الطلب الرئيسي وقائمة بالأوراق. | يمكنك أيضاً تقديم الطلب عبر الإنترنت."],
    ["A", "Welche Unterlagen brauche ich genau?", "ما الأوراق التي أحتاجها بالضبط؟"],
    ["B", "Ihren Ausweis oder Pass mit Aufenthaltstitel, den Mietvertrag, Kontoauszüge der letzten drei Monate und die Kündigung von Ihrem Arbeitgeber.", "هويتك أو جواز سفرك مع الإقامة، وعقد الإيجار، وكشوف الحساب لآخر ثلاثة أشهر، ورسالة الفصل من صاحب العمل."],
    ["A", "Und die Nebenkostenabrechnung?", "وفاتورة التكاليف الإضافية للسكن؟"],
    ["B", "Ja, die auch, wenn Sie eine haben. | Und eine Bescheinigung von der Krankenkasse.", "نعم، هذه أيضاً، إن كانت عندك. | وشهادة من شركة التأمين الصحي."],
    ["A", "Gilt der Antrag ab heute, auch wenn noch Unterlagen fehlen?", "هل يُحسب الطلب من اليوم، حتى لو كانت بعض الأوراق ناقصة؟"],
    ["B", "Ja, wichtig ist, dass Sie heute den Antrag stellen. | Fehlende Unterlagen können Sie nachreichen.", "نعم، المهم أن تقدّم الطلب اليوم. | الأوراق الناقصة يمكنك تقديمها لاحقاً."],
    ["A", "Gut, dann gebe ich das Formular heute schon ab. | Danke für die Hilfe.", "جيد، إذن أسلّم الاستمارة اليوم. | شكراً على المساعدة."]
  ],
  phrases: [
    ["Ich möchte Grundsicherungsgeld beantragen", "أريد تقديم طلب Grundsicherungsgeld"],
    ["Früher hieß das", "سابقاً كان اسمه"],
    ["Sind Sie zum ersten Mal bei uns?", "هل هذه أول مرة عندنا؟"],
    ["Mein Geld reicht nicht mehr für die Miete", "مالي لم يعد يكفي للإيجار"],
    ["den Antrag online stellen", "تقديم الطلب عبر الإنترنت"],
    ["Kontoauszüge der letzten drei Monate", "كشوف الحساب لآخر ثلاثة أشهر"],
    ["Gilt der Antrag ab heute?", "هل يُحسب الطلب من اليوم؟"],
    ["Unterlagen nachreichen", "تقديم الأوراق لاحقاً"]
  ],
  vocab: [
    ["das Grundsicherungsgeld", "مساعدة الإعانة الأساسية (سابقاً Bürgergeld)"],
    ["beantragen", "يقدّم طلباً"],
    ["der Antrag, Anträge", "الطلب"],
    ["die Unterlagen (Pl.)", "الأوراق / المستندات"],
    ["der Kontoauszug, -auszüge", "كشف الحساب البنكي"],
    ["die Kündigung, -en", "الفصل / إنهاء العقد"],
    ["die Nebenkostenabrechnung", "فاتورة التكاليف الإضافية للسكن"],
    ["nachreichen", "يقدّم لاحقاً"]
  ],
  tip: "منذ 1 يوليو 2026 تغيّر اسم Bürgergeld إلى Grundsicherungsgeld، وما زال كثير من الناس يقولون Bürgergeld. القاعدة الذهبية: قدّم الطلب في أقرب وقت، والأوراق الناقصة تُسلَّم لاحقاً. احتفظ بنسخة من كل ورقة تسلّمها.",
  quiz: [
    { q: "Wie heißt das Bürgergeld seit Juli 2026?", qa: "ما اسم Bürgergeld منذ يوليو 2026؟", o: ["Arbeitslosengeld", "Grundsicherungsgeld", "Wohngeld"], a: 1, e: "«seit Juli 2026 heißt es Grundsicherungsgeld»." },
    { q: "Warum braucht Herr Haddad Hilfe?", qa: "لماذا يحتاج المساعدة؟", o: ["Er ist krank", "Er hat seine Arbeit verloren", "Er hat ein Baby"], a: 1, e: "«Ich habe meine Arbeit verloren»." },
    { q: "Welche Kontoauszüge braucht er?", qa: "أي كشوف حساب يحتاج؟", o: ["Vom letzten Jahr", "Der letzten drei Monate", "Nur von heute"], a: 1, e: "«Kontoauszüge der letzten drei Monate»." },
    { q: "Was bedeutet „nachreichen“?", qa: "ما معنى nachreichen؟", o: ["تقديم لاحقاً", "إلغاء", "نسخ"], a: 0, e: "الأوراق الناقصة يمكن تسليمها فيما بعد." },
    { q: "Was soll er heute unbedingt tun? (den … stellen)", qa: "ماذا يفعل اليوم بالتأكيد؟", t: 1, a: ["antrag", "den antrag stellen", "antrag stellen"], s: "Den Antrag stellen.", e: "«wichtig ist, dass Sie heute den Antrag stellen»." }
  ]
},
{
  id: "amt02", col: "amt", level: 1, topic: "jobcenter",
  title: "Termin absagen: Ich bin krank", title_ar: "إلغاء موعد: أنا مريض",
  setting_ar: "السيدة نور عندها موعد في الجوب سنتر غداً، لكنها مريضة. تتصل بالخط الساخن.",
  speakers: { A: { name: "Herr Wagner", role: "موظف خدمة الهاتف", g: "m" }, B: { name: "Frau Nour", role: "مستفيدة", g: "f" } },
  lines: [
    ["A", "Jobcenter Kreis Wesel, Wagner, guten Tag.", "جوب سنتر مقاطعة فيزل، فاغنر، نهارك سعيد."],
    ["B", "Guten Tag, mein Name ist Nour Khatib. | Ich habe morgen um 9 Uhr einen Termin bei meiner Arbeitsvermittlerin, aber ich bin krank.", "نهارك سعيد، اسمي نور خطيب. | عندي غداً الساعة 9 موعد عند موظفة التوظيف، لكنني مريضة."],
    ["A", "Gute Besserung. | Können Sie mir Ihre Kundennummer oder BG-Nummer sagen?", "أتمنى لك الشفاء. | هل يمكنك أن تعطيني رقم الزبون أو رقم الأسرة (BG)؟"],
    ["B", "Moment, die steht auf dem Brief. | Ja, hier: 123D456789.", "لحظة، إنه على الرسالة. | نعم، هنا: 123D456789."],
    ["A", "Danke. | Waren Sie schon beim Arzt?", "شكراً. | هل ذهبتِ إلى الطبيب؟"],
    ["B", "Ja, heute Morgen. | Ich habe eine Krankschreibung bis Freitag.", "نعم، صباح اليوم. | عندي إجازة مرضية حتى الجمعة."],
    ["A", "Gut. | Bitte schicken Sie uns eine Kopie der Arbeitsunfähigkeitsbescheinigung, zum Beispiel über jobcenter.digital oder per Post.", "جيد. | أرسلي لنا من فضلك نسخة من شهادة عدم القدرة على العمل، مثلاً عبر jobcenter.digital أو بالبريد."],
    ["B", "Reicht die normale Krankschreibung, oder braucht das Jobcenter etwas Besonderes?", "هل تكفي الإجازة المرضية العادية، أم يحتاج الجوب سنتر شيئاً خاصاً؟"],
    ["A", "Wichtig ist, dass daraus hervorgeht, dass Sie den Termin nicht wahrnehmen konnten. | Wenn Sie unsicher sind, fragen Sie Ihren Arzt nach einer Bescheinigung für das Jobcenter.", "المهم أن يتضح منها أنك لم تستطيعي حضور الموعد. | إن لم تكوني متأكدة، اسألي طبيبك عن شهادة للجوب سنتر."],
    ["B", "Okay. | Bekomme ich dann einen neuen Termin?", "حسناً. | هل سأحصل على موعد جديد؟"],
    ["A", "Ja, Ihre Arbeitsvermittlerin schickt Ihnen eine neue Einladung. | Ich notiere Ihre Absage jetzt.", "نعم، موظفة التوظيف سترسل لك دعوة جديدة. | سأسجّل إلغاءك الآن."]
  ],
  phrases: [
    ["Ich habe morgen einen Termin", "عندي موعد غداً"],
    ["Können Sie mir Ihre Kundennummer sagen?", "هل يمكنك إعطائي رقم الزبون؟"],
    ["Die steht auf dem Brief", "إنه على الرسالة"],
    ["eine Krankschreibung bis Freitag", "إجازة مرضية حتى الجمعة"],
    ["Schicken Sie uns eine Kopie", "أرسلي لنا نسخة"],
    ["den Termin nicht wahrnehmen", "عدم حضور الموعد"],
    ["eine neue Einladung", "دعوة جديدة"],
    ["Ich notiere Ihre Absage", "سأسجّل إلغاءك"]
  ],
  vocab: [
    ["die Arbeitsvermittlerin, -nen", "موظفة التوظيف (الوسيطة)"],
    ["die Kundennummer", "رقم الزبون"],
    ["die BG-Nummer", "رقم الأسرة / مجموعة الاحتياج (Bedarfsgemeinschaft)"],
    ["die Einladung, -en", "الدعوة (رسالة الموعد)"],
    ["wahrnehmen", "يحضر (موعداً)"],
    ["die Absage, -n", "الإلغاء / الاعتذار"]
  ],
  tip: "إذا لم تستطع حضور موعد الجوب سنتر، أبلغ قبل الموعد إن أمكن، وأرسل الدليل. عدم الحضور دون سبب مهم قد يؤثر على المساعدة.",
  quiz: [
    { q: "Warum kann Frau Nour nicht kommen?", qa: "لماذا لا تستطيع المجيء؟", o: ["Sie hat keine Zeit", "Sie ist krank", "Sie ist im Urlaub"], a: 1, e: "«aber ich bin krank»." },
    { q: "Wo steht die Kundennummer?", qa: "أين رقم الزبون؟", o: ["Auf dem Pass", "Auf dem Brief vom Jobcenter", "Auf der Krankenkarte"], a: 1, e: "«die steht auf dem Brief»." },
    { q: "Was soll sie schicken?", qa: "ماذا ترسل؟", o: ["Ein Foto", "Eine Kopie der Krankschreibung", "Ihren Mietvertrag"], a: 1, e: "«eine Kopie der Arbeitsunfähigkeitsbescheinigung»." },
    { q: "Was bedeutet „einen Termin wahrnehmen“?", qa: "ما معنى einen Termin wahrnehmen؟", o: ["حضور الموعد", "نسيان الموعد", "إلغاء الموعد"], a: 0, e: "wahrnehmen = يحضر." },
    { q: "Bis wann ist sie krankgeschrieben?", qa: "حتى متى إجازتها؟", t: 1, a: ["freitag", "bis freitag"], s: "Bis Freitag.", e: "«eine Krankschreibung bis Freitag»." }
  ]
},
{
  id: "amt03", col: "amt", level: 2, topic: "jobcenter",
  title: "Termin verpasst – was jetzt?", title_ar: "فاتني الموعد – ماذا الآن؟",
  setting_ar: "السيد كريم نسي موعده في الجوب سنتر، ووصلته رسالة. يذهب ليشرح.",
  speakers: { A: { name: "Herr Karim", role: "مستفيد", g: "m" }, B: { name: "Frau Schmitz", role: "موظفة توظيف", g: "f" } },
  lines: [
    ["A", "Guten Tag, Frau Schmitz. | Ich habe einen Brief bekommen, weil ich letzte Woche nicht zum Termin gekommen bin.", "نهارك سعيد يا سيدة شميتس. | وصلتني رسالة لأنني لم أحضر الموعد الأسبوع الماضي."],
    ["B", "Ja, Herr Karim. | Sie waren am Dienstag eingeladen. | Was war denn los?", "نعم يا سيد كريم. | كنت مدعواً يوم الثلاثاء. | ماذا حدث؟"],
    ["A", "Ehrlich gesagt habe ich den Brief zu spät gesehen. | Er lag unter der Werbung. | Es tut mir wirklich leid.", "بصراحة رأيت الرسالة متأخراً. | كانت تحت الإعلانات. | أنا آسف حقاً."],
    ["B", "Ich verstehe. | Aber Sie wissen, dass Termine beim Jobcenter verpflichtend sind?", "أفهم. | لكنك تعرف أن مواعيد الجوب سنتر إلزامية؟"],
    ["A", "Ja, das weiß ich. | Was passiert jetzt?", "نعم، أعرف ذلك. | ماذا سيحدث الآن؟"],
    ["B", "In dem Brief werden Sie gefragt, ob Sie einen wichtigen Grund hatten. | Bitte antworten Sie schriftlich, bis zu dem Datum im Brief.", "في الرسالة يُسأل إن كان لديك سبب مهم. | أجب من فضلك كتابياً، قبل التاريخ المذكور في الرسالة."],
    ["A", "Und wenn mein Grund nicht reicht?", "وإذا لم يكن سببي كافياً؟"],
    ["B", "Dann kann das Folgen für Ihre Leistungen haben. | Das wird im Einzelfall entschieden, ich kann Ihnen heute noch nichts Genaues sagen.", "عندها قد تكون لذلك عواقب على مساعدتك. | يُقرَّر ذلك في كل حالة على حدة، لا أستطيع أن أقول لك اليوم شيئاً دقيقاً."],
    ["A", "Verstehe. | Wie kann ich so etwas in Zukunft vermeiden?", "فهمت. | كيف أتجنّب شيئاً كهذا في المستقبل؟"],
    ["B", "Schauen Sie jeden Tag in den Briefkasten und tragen Sie Termine sofort ins Handy ein. | Sie können auch jobcenter.digital nutzen, dann sehen Sie Ihre Post online.", "افحص صندوق البريد كل يوم وسجّل المواعيد فوراً في الهاتف. | ويمكنك أيضاً استخدام jobcenter.digital، فترى بريدك عبر الإنترنت."],
    ["A", "Das mache ich ab jetzt. | Kann ich heute gleich einen neuen Termin bekommen?", "سأفعل ذلك من الآن. | هل يمكنني الحصول على موعد جديد اليوم مباشرة؟"]
  ],
  phrases: [
    ["nicht zum Termin gekommen", "لم يحضر الموعد"],
    ["Was war denn los?", "ماذا حدث؟"],
    ["zu spät gesehen", "رآها متأخراً"],
    ["Termine sind verpflichtend", "المواعيد إلزامية"],
    ["einen wichtigen Grund haben", "لديه سبب مهم"],
    ["schriftlich antworten", "الرد كتابياً"],
    ["Folgen für Ihre Leistungen", "عواقب على المساعدة"],
    ["im Einzelfall entschieden", "يُقرَّر في كل حالة على حدة"],
    ["Termine ins Handy eintragen", "تسجيل المواعيد في الهاتف"]
  ],
  vocab: [
    ["verpassen", "يفوّت"],
    ["verpflichtend", "إلزامي"],
    ["der Grund, Gründe", "السبب"],
    ["schriftlich", "كتابياً"],
    ["die Folge, -n", "العاقبة / النتيجة"],
    ["die Leistungen (Pl.)", "المساعدات / الخدمات"],
    ["der Briefkasten, -kästen", "صندوق البريد"]
  ],
  tip: "إذا وصلتك رسالة «Anhörung» (طلب توضيح) أجب دائماً كتابياً قبل الموعد المحدد، واشرح سببك بصدق، وأرفق أي دليل. يمكنك طلب المساعدة من استشارة المهاجرين.",
  quiz: [
    { q: "Warum hat Herr Karim den Termin verpasst?", qa: "لماذا فاته الموعد؟", o: ["Er war krank", "Er hat den Brief zu spät gesehen", "Er hatte keine Lust"], a: 1, e: "«Er lag unter der Werbung»." },
    { q: "Wie soll er antworten?", qa: "كيف يرد؟", o: ["Gar nicht", "Schriftlich bis zum Datum im Brief", "Per WhatsApp"], a: 1, e: "«Bitte antworten Sie schriftlich»." },
    { q: "Was kann passieren?", qa: "ماذا قد يحدث؟", o: ["Nichts", "Es kann Folgen für die Leistungen haben", "Er muss ins Gefängnis"], a: 1, e: "«Dann kann das Folgen für Ihre Leistungen haben»." },
    { q: "Was bedeutet „verpflichtend“?", qa: "ما معنى verpflichtend؟", o: ["اختياري", "إلزامي", "مجاني"], a: 1, e: "يجب الحضور." },
    { q: "Wo sieht er seine Post online?", qa: "أين يرى بريده عبر الإنترنت؟", t: 1, a: ["jobcenter.digital", "jobcenter digital"], s: "jobcenter.digital", e: "الخدمة الإلكترونية للجوب سنتر." }
  ]
},
{
  id: "amt04", col: "amt", level: 2, topic: "jobcenter",
  title: "Das erste Gespräch: Was können Sie?", title_ar: "المقابلة الأولى: ماذا تستطيع أن تعمل؟",
  setting_ar: "أول مقابلة شخصية مع موظف التوظيف في الجوب سنتر. الموظف يسأل عن الخبرات والأهداف (Potenzialanalyse).",
  speakers: { A: { name: "Herr Peters", role: "موظف توظيف", g: "m" }, B: { name: "Frau Samira", role: "مستفيدة", g: "f" } },
  lines: [
    ["A", "Frau Samira, heute möchte ich Sie besser kennenlernen. | Erzählen Sie mir bitte etwas über Ihre Schul- und Berufsausbildung.", "سيدة سميرة، اليوم أريد أن أتعرّف عليك أكثر. | حدّثيني من فضلك عن تعليمك المدرسي والمهني."],
    ["B", "Ich habe in Syrien Abitur gemacht und danach zwei Jahre Buchhaltung studiert. | Das Studium konnte ich wegen des Krieges nicht abschließen.", "حصلت على الثانوية العامة في سوريا، ثم درست المحاسبة سنتين. | لم أستطع إنهاء الدراسة بسبب الحرب."],
    ["A", "Haben Sie Zeugnisse dabei?", "هل معك شهادات؟"],
    ["B", "Ja, mein Abiturzeugnis, übersetzt und beglaubigt. | Vom Studium habe ich nur eine Bescheinigung.", "نعم، شهادة الثانوية مترجمة ومصدّقة. | ومن الجامعة عندي فقط إفادة."],
    ["A", "Sehr gut. | Haben Sie schon in Deutschland gearbeitet?", "ممتاز. | هل عملتِ في ألمانيا؟"],
    ["B", "Ja, ich habe ein Jahr als Minijobberin in einem Supermarkt an der Kasse gearbeitet.", "نعم، عملت سنة بعمل صغير (ميني جوب) على صندوق الدفع في سوبرماركت."],
    ["A", "Was ist Ihr Ziel? | Wo sehen Sie sich in zwei Jahren?", "ما هدفك؟ | أين ترين نفسك بعد سنتين؟"],
    ["B", "Ich möchte gern im Büro arbeiten, am liebsten in der Buchhaltung. | Aber mein Deutsch muss noch besser werden.", "أود أن أعمل في مكتب، والأفضل في المحاسبة. | لكن لغتي الألمانية يجب أن تتحسن بعد."],
    ["A", "Das ist ein realistisches Ziel. | Gibt es etwas, das die Arbeit schwierig macht, zum Beispiel Kinderbetreuung oder Gesundheit?", "هذا هدف واقعي. | هل هناك شيء يجعل العمل صعباً، مثلاً رعاية الأطفال أو الصحة؟"],
    ["B", "Mein Sohn ist drei und geht bis 14 Uhr in die Kita. | Deshalb kann ich im Moment nur vormittags arbeiten.", "ابني عمره ثلاث سنوات ويذهب إلى الروضة حتى الساعة 14. | لذلك لا أستطيع حالياً أن أعمل إلا قبل الظهر."],
    ["A", "Das notiere ich. | Beim nächsten Termin machen wir daraus zusammen Ihren Kooperationsplan.", "سأسجّل ذلك. | في الموعد القادم سنعدّ من هذا معاً خطة التعاون الخاصة بك."]
  ],
  phrases: [
    ["Ich möchte Sie besser kennenlernen", "أريد أن أتعرّف عليك أكثر"],
    ["Abitur gemacht", "حصلت على الثانوية العامة"],
    ["das Studium nicht abschließen", "عدم إنهاء الدراسة"],
    ["übersetzt und beglaubigt", "مترجمة ومصدّقة"],
    ["Wo sehen Sie sich in zwei Jahren?", "أين ترين نفسك بعد سنتين؟"],
    ["am liebsten", "الأفضل / أكثر ما أحب"],
    ["ein realistisches Ziel", "هدف واقعي"],
    ["nur vormittags arbeiten", "العمل قبل الظهر فقط"]
  ],
  vocab: [
    ["die Berufsausbildung", "التدريب / التعليم المهني"],
    ["das Abitur", "الثانوية العامة (البكالوريا)"],
    ["die Buchhaltung", "المحاسبة"],
    ["das Zeugnis, -se", "الشهادة"],
    ["beglaubigt", "مصدّق"],
    ["die Kinderbetreuung", "رعاية الأطفال"],
    ["der Kooperationsplan", "خطة التعاون (مع الجوب سنتر)"]
  ],
  tip: "في المقابلة الأولى (Potenzialanalyse) تكلّم عن نقاط قوتك وعن العوائق بصدق (أطفال، صحة، لغة). من هذا تُبنى «خطة التعاون» (Kooperationsplan) التي حلّت محل Eingliederungsvereinbarung.",
  quiz: [
    { q: "Was hat Frau Samira studiert?", qa: "ماذا درست؟", o: ["Medizin", "Buchhaltung", "Informatik"], a: 1, e: "«zwei Jahre Buchhaltung studiert»." },
    { q: "Wo hat sie in Deutschland gearbeitet?", qa: "أين عملت في ألمانيا؟", o: ["In einem Büro", "An der Kasse in einem Supermarkt", "In einer Kita"], a: 1, e: "«in einem Supermarkt an der Kasse»." },
    { q: "Warum kann sie nur vormittags arbeiten?", qa: "لماذا تعمل قبل الظهر فقط؟", o: ["Sie lernt nachmittags", "Ihr Sohn ist bis 14 Uhr in der Kita", "Sie ist krank"], a: 1, e: "«geht bis 14 Uhr in die Kita»." },
    { q: "Was bedeutet „beglaubigt“?", qa: "ما معنى beglaubigt؟", o: ["مترجم", "مصدّق رسمياً", "ممزّق"], a: 1, e: "beglaubigt = مصدّق." },
    { q: "Wo möchte sie gern arbeiten? (im …)", qa: "أين تريد أن تعمل؟", t: 1, a: ["büro", "im büro", "buchhaltung", "in der buchhaltung"], s: "Im Büro (in der Buchhaltung).", e: "«Ich möchte gern im Büro arbeiten»." }
  ]
},
{
  id: "amt05", col: "amt", level: 3, topic: "jobcenter",
  title: "Den Kooperationsplan besprechen", title_ar: "مناقشة خطة التعاون",
  setting_ar: "في الموعد الثاني يعدّ موظف التوظيف مع السيدة سميرة خطة التعاون ويتحدثان عن الخطوات.",
  speakers: { A: { name: "Herr Peters", role: "موظف توظيف", g: "m" }, B: { name: "Frau Samira", role: "مستفيدة", g: "f" } },
  lines: [
    ["A", "Frau Samira, wir schreiben heute Ihren Kooperationsplan. | Darin stehen Ihr Ziel und die nächsten Schritte.", "سيدة سميرة، نكتب اليوم خطة التعاون الخاصة بك. | فيها هدفك والخطوات القادمة."],
    ["B", "Was genau sind meine Pflichten?", "ما هي واجباتي بالضبط؟"],
    ["A", "Als erstes besuchen Sie einen Berufssprachkurs B2. | Und Sie schreiben jeden Monat mindestens vier Bewerbungen für Teilzeitstellen am Vormittag.", "أولاً تحضرين دورة لغة مهنية B2. | وتكتبين كل شهر أربعة طلبات عمل على الأقل لوظائف بدوام جزئي قبل الظهر."],
    ["B", "Vier Bewerbungen, auch während des Kurses?", "أربعة طلبات، حتى أثناء الدورة؟"],
    ["A", "Wenn der Kurs Vollzeit ist, passen wir das an. | Das ist ein Plan, den wir gemeinsam machen. | Was meinen Sie?", "إذا كانت الدورة بدوام كامل، نعدّل ذلك. | هذه خطة نعدّها معاً. | ما رأيك؟"],
    ["B", "Ich finde das fair. | Was macht das Jobcenter für mich?", "أجدها عادلة. | وماذا يفعل الجوب سنتر من أجلي؟"],
    ["A", "Wir bezahlen den Kurs und Ihre Fahrtkosten. | Außerdem schicke ich Ihnen passende Stellenangebote.", "ندفع تكاليف الدورة وتكاليف مواصلاتك. | إضافة إلى ذلك أرسل لك عروض عمل مناسبة."],
    ["B", "Und was passiert, wenn ich etwas nicht schaffe, zum Beispiel weil mein Sohn krank ist?", "وماذا يحدث إن لم أستطع فعل شيء، مثلاً لأن ابني مريض؟"],
    ["A", "Dann melden Sie sich bitte sofort bei mir. | Mit einem wichtigen Grund ist das kein Problem. | Ohne Grund kann ich Sie aber auch schriftlich zu den Schritten verpflichten.", "عندها تواصلي معي فوراً من فضلك. | مع سبب مهم لا مشكلة. | أما دون سبب فيمكنني أن ألزمك بالخطوات كتابياً."],
    ["B", "Verstanden. | Bekomme ich eine Kopie vom Plan?", "فهمت. | هل أحصل على نسخة من الخطة؟"],
    ["A", "Ja, natürlich, Sie bekommen den Plan schriftlich. | In sechs Monaten schauen wir gemeinsam, was gut funktioniert hat.", "نعم، طبعاً، ستحصلين على الخطة مكتوبة. | بعد ستة أشهر ننظر معاً ما الذي نجح."]
  ],
  phrases: [
    ["Darin stehen Ihr Ziel und die nächsten Schritte", "فيها هدفك والخطوات القادمة"],
    ["Was sind meine Pflichten?", "ما هي واجباتي؟"],
    ["mindestens vier Bewerbungen", "أربعة طلبات على الأقل"],
    ["Wir passen das an", "نعدّل ذلك"],
    ["Was meinen Sie?", "ما رأيك؟"],
    ["Ich finde das fair", "أجدها عادلة"],
    ["Melden Sie sich sofort bei mir", "تواصلي معي فوراً"],
    ["zu den Schritten verpflichten", "الإلزام بالخطوات"],
    ["Bekomme ich eine Kopie?", "هل أحصل على نسخة؟"]
  ],
  vocab: [
    ["die Pflicht, -en", "الواجب"],
    ["der Berufssprachkurs, -e", "دورة اللغة المهنية"],
    ["die Bewerbung, -en", "طلب العمل"],
    ["die Teilzeitstelle, -n", "وظيفة بدوام جزئي"],
    ["anpassen", "يعدّل / يكيّف"],
    ["die Fahrtkosten (Pl.)", "تكاليف المواصلات"],
    ["das Stellenangebot, -e", "عرض العمل"],
    ["verpflichten", "يُلزم"]
  ],
  tip: "«Kooperationsplan» يُعدّ بالاتفاق، ومن حقك أن تقول رأيك: «Ich finde das (nicht) realistisch, weil …». منذ 2026 يمكن للجوب سنتر أن يُلزم بالخطوات كتابياً إن لم تُنفَّذ دون سبب مهم.",
  quiz: [
    { q: "Was steht im Kooperationsplan?", qa: "ماذا يوجد في خطة التعاون؟", o: ["Nur das Geld", "Das Ziel und die nächsten Schritte", "Die Adresse"], a: 1, e: "«Darin stehen Ihr Ziel und die nächsten Schritte»." },
    { q: "Wie viele Bewerbungen pro Monat?", qa: "كم طلب عمل شهرياً؟", o: ["Zwei", "Mindestens vier", "Zehn"], a: 1, e: "«mindestens vier Bewerbungen»." },
    { q: "Was bezahlt das Jobcenter?", qa: "ماذا يدفع الجوب سنتر؟", o: ["Die Miete für ein Jahr", "Den Kurs und die Fahrtkosten", "Ein Auto"], a: 1, e: "«Wir bezahlen den Kurs und Ihre Fahrtkosten»." },
    { q: "Was soll sie tun, wenn ihr Sohn krank ist?", qa: "ماذا تفعل إذا مرض ابنها؟", o: ["Nichts", "Sich sofort beim Vermittler melden", "Den Plan zerreißen"], a: 1, e: "«Dann melden Sie sich bitte sofort bei mir»." },
    { q: "Wann schauen sie wieder gemeinsam auf den Plan? (in sechs …)", qa: "متى ينظران مجدداً في الخطة؟", t: 1, a: ["monaten", "sechs monaten", "in sechs monaten"], s: "In sechs Monaten.", e: "الخطة تُحدَّث كل ستة أشهر تقريباً." }
  ]
},
{
  id: "amt06", col: "amt", level: 2, topic: "jobcenter",
  title: "Berufssprachkurs beantragen", title_ar: "طلب دورة لغة مهنية",
  setting_ar: "السيد عمر عنده شهادة B1 ويريد أن يصل إلى B2 ليعمل كفني. يسأل موظفة التوظيف.",
  speakers: { A: { name: "Herr Omar", role: "مستفيد", g: "m" }, B: { name: "Frau Schmitz", role: "موظفة توظيف", g: "f" } },
  lines: [
    ["A", "Frau Schmitz, ich habe letzten Monat meine B1-Prüfung bestanden. | Hier ist das Zertifikat.", "سيدة شميتس، نجحت الشهر الماضي في امتحان B1. | هذه الشهادة."],
    ["B", "Herzlichen Glückwunsch, Herr Omar! | Das ist ein großer Schritt.", "تهانينا يا سيد عمر! | هذه خطوة كبيرة."],
    ["A", "Danke. | Für meinen Beruf als Elektroniker brauche ich aber besseres Deutsch. | Kann ich einen B2-Kurs machen?", "شكراً. | لكن لمهنتي كفني إلكترونيات أحتاج ألمانية أفضل. | هل أستطيع أن أعمل دورة B2؟"],
    ["B", "Ja, dafür gibt es die Berufssprachkurse. | Ich stelle Ihnen eine Berechtigung aus, damit können Sie sich bei einem Kursträger anmelden.", "نعم، لذلك توجد دورات اللغة المهنية. | سأصدر لك إذن مشاركة، وبه تستطيع التسجيل عند جهة تقدّم الدورات."],
    ["A", "Muss ich den Kurs selbst bezahlen?", "هل يجب أن أدفع الدورة بنفسي؟"],
    ["B", "Nein, für Sie als Kunde des Jobcenters ist er kostenlos. | Die Fahrtkosten können Sie auch beantragen.", "لا، بالنسبة لك كزبون للجوب سنتر هي مجانية. | ويمكنك أيضاً طلب تكاليف المواصلات."],
    ["A", "Gibt es auch Kurse am Abend? | Dann könnte ich tagsüber einen Minijob machen.", "هل توجد دورات مسائية أيضاً؟ | عندها أستطيع العمل بعمل صغير في النهار."],
    ["B", "Manche Träger bieten Abendkurse an, fragen Sie direkt nach. | Wichtig ist, dass Sie regelmäßig teilnehmen.", "بعض الجهات تقدّم دورات مسائية، اسأل مباشرة. | المهم أن تحضر بانتظام."],
    ["A", "Was passiert, wenn ich mal fehle?", "ماذا يحدث إذا غبت مرة؟"],
    ["B", "Wenn Sie krank sind, brauchen Sie eine Krankschreibung. | Unentschuldigte Fehlzeiten meldet der Kursträger dem Jobcenter.", "إذا كنت مريضاً، تحتاج إجازة مرضية. | أيام الغياب دون عذر تبلغ عنها جهة الدورة إلى الجوب سنتر."],
    ["A", "Alles klar. | Ich suche mir heute noch einen Kurs.", "تمام. | سأبحث اليوم عن دورة."]
  ],
  phrases: [
    ["die Prüfung bestanden", "نجح في الامتحان"],
    ["Herzlichen Glückwunsch!", "تهانينا!"],
    ["Das ist ein großer Schritt", "هذه خطوة كبيرة"],
    ["eine Berechtigung ausstellen", "إصدار إذن / أهلية"],
    ["sich bei einem Kursträger anmelden", "التسجيل عند جهة الدورة"],
    ["Muss ich den Kurs selbst bezahlen?", "هل أدفع الدورة بنفسي؟"],
    ["regelmäßig teilnehmen", "الحضور بانتظام"],
    ["Was passiert, wenn ich mal fehle?", "ماذا يحدث إذا غبت مرة؟"]
  ],
  vocab: [
    ["bestehen (hat bestanden)", "ينجح (في امتحان)"],
    ["das Zertifikat, -e", "الشهادة"],
    ["die Berechtigung, -en", "الإذن / الأهلية"],
    ["der Kursträger, -", "الجهة التي تقدّم الدورة"],
    ["kostenlos", "مجاني"],
    ["tagsüber", "في النهار"],
    ["unentschuldigt", "دون عذر"],
    ["die Fehlzeit, -en", "فترة الغياب"]
  ],
  tip: "دورات اللغة المهنية (Berufssprachkurse) تمولها الدولة عبر BAMF. الجوب سنتر يعطيك «Berechtigung». احتفظ بشهادة كل مستوى (Zertifikat) في ملف واحد.",
  quiz: [
    { q: "Was hat Herr Omar bestanden?", qa: "بماذا نجح؟", o: ["Die Führerscheinprüfung", "Die B1-Prüfung", "Den Einbürgerungstest"], a: 1, e: "«meine B1-Prüfung bestanden»." },
    { q: "Was ist sein Beruf?", qa: "ما مهنته؟", o: ["Koch", "Elektroniker", "Fahrer"], a: 1, e: "«als Elektroniker»." },
    { q: "Was kostet der Kurs für ihn?", qa: "كم تكلفه الدورة؟", o: ["500 Euro", "Nichts", "Die Hälfte"], a: 1, e: "«für Sie … ist er kostenlos»." },
    { q: "Wer meldet unentschuldigte Fehlzeiten?", qa: "من يبلغ عن الغياب دون عذر؟", o: ["Der Arzt", "Der Kursträger", "Die Polizei"], a: 1, e: "«meldet der Kursträger dem Jobcenter»." },
    { q: "Welches Niveau will er machen?", qa: "أي مستوى يريد؟", t: 1, a: ["b2", "b 2", "einen b2-kurs"], s: "B2", e: "«Kann ich einen B2-Kurs machen?»" }
  ]
},
{
  id: "amt07", col: "amt", level: 2, topic: "jobcenter",
  title: "Eine Maßnahme: Bewerbungstraining", title_ar: "دورة تأهيل: تدريب على التقديم للوظائف",
  setting_ar: "وصلت السيد يحيى رسالة من الجوب سنتر: عليه أن يحضر «إجراءً» (Maßnahme) للتدريب على طلبات العمل. يسأل عن التفاصيل.",
  speakers: { A: { name: "Herr Yahya", role: "مستفيد", g: "m" }, B: { name: "Herr Peters", role: "موظف توظيف", g: "m" } },
  lines: [
    ["A", "Herr Peters, ich habe eine Zuweisung zu einer Maßnahme bekommen. | Was ist das genau?", "سيد بيترز، وصلني تكليف بحضور «إجراء». | ما هو بالضبط؟"],
    ["B", "Das ist ein Bewerbungstraining, sechs Wochen lang, jeden Vormittag. | Dort lernen Sie, wie man einen Lebenslauf schreibt und sich im Vorstellungsgespräch präsentiert.", "هو تدريب على طلبات العمل، لمدة ستة أسابيع، كل يوم قبل الظهر. | هناك تتعلم كيف تكتب سيرة ذاتية وكيف تقدّم نفسك في مقابلة العمل."],
    ["A", "Ich habe aber schon einen Lebenslauf.", "لكن عندي سيرة ذاتية."],
    ["B", "Das ist gut. | Bringen Sie ihn mit, dann wird er dort verbessert. | Außerdem bekommen Sie Hilfe bei Online-Bewerbungen.", "هذا جيد. | أحضرها معك، فتُحسَّن هناك. | إضافة إلى ذلك تحصل على مساعدة في التقديم عبر الإنترنت."],
    ["A", "Muss ich da wirklich hin? | Ich suche ja schon selbst.", "هل يجب أن أذهب فعلاً؟ | أنا أبحث بنفسي أصلاً."],
    ["B", "Die Teilnahme ist Teil Ihres Kooperationsplans. | Aber sagen Sie mir ehrlich: Gibt es einen Grund, warum es nicht passt?", "المشاركة جزء من خطة التعاون الخاصة بك. | لكن قل لي بصراحة: هل هناك سبب يجعلها غير مناسبة؟"],
    ["A", "Ich habe nächste Woche ein Vorstellungsgespräch bei einer Spedition.", "عندي الأسبوع القادم مقابلة عمل عند شركة شحن."],
    ["B", "Super! | Das ist natürlich ein wichtiger Grund. | Geben Sie dem Träger Bescheid, für den Termin werden Sie freigestellt.", "ممتاز! | هذا طبعاً سبب مهم. | أبلغ جهة الدورة، وستُعفى في يوم المقابلة."],
    ["A", "Gut. | Und wenn ich die Stelle bekomme?", "جيد. | وإذا حصلت على الوظيفة؟"],
    ["B", "Dann beenden wir die Maßnahme natürlich. | Arbeit geht vor. | Viel Erfolg!", "عندها ننهي الإجراء طبعاً. | العمل له الأولوية. | بالتوفيق!"]
  ],
  phrases: [
    ["eine Zuweisung zu einer Maßnahme", "تكليف بحضور إجراء/دورة"],
    ["Was ist das genau?", "ما هو بالضبط؟"],
    ["sich im Vorstellungsgespräch präsentieren", "تقديم النفس في مقابلة العمل"],
    ["Muss ich da wirklich hin?", "هل يجب أن أذهب فعلاً؟"],
    ["Teil Ihres Kooperationsplans", "جزء من خطة التعاون"],
    ["ein wichtiger Grund", "سبب مهم"],
    ["Geben Sie dem Träger Bescheid", "أبلغ جهة الدورة"],
    ["Arbeit geht vor", "العمل له الأولوية"]
  ],
  vocab: [
    ["die Maßnahme, -n", "الإجراء / دورة التأهيل"],
    ["die Zuweisung, -en", "التكليف / الإحالة"],
    ["das Bewerbungstraining", "التدريب على التقديم للوظائف"],
    ["der Lebenslauf, -läufe", "السيرة الذاتية"],
    ["die Teilnahme", "المشاركة"],
    ["die Spedition, -en", "شركة الشحن والنقل"],
    ["freistellen", "يُعفي (من الحضور)"]
  ],
  tip: "إذا لم تكن الـ«Maßnahme» مناسبة لك، تكلّم بهدوء وبأسباب: «Ich verstehe den Sinn, aber …». لا تتجاهل الرسالة أبداً.",
  quiz: [
    { q: "Wie lange dauert das Bewerbungstraining?", qa: "كم مدة التدريب؟", o: ["Zwei Tage", "Sechs Wochen", "Ein Jahr"], a: 1, e: "«sechs Wochen lang»." },
    { q: "Was lernt man dort?", qa: "ماذا يتعلم هناك؟", o: ["Autofahren", "Lebenslauf schreiben und sich präsentieren", "Kochen"], a: 1, e: "«wie man einen Lebenslauf schreibt …»." },
    { q: "Was hat Herr Yahya nächste Woche?", qa: "ماذا عنده الأسبوع القادم؟", o: ["Urlaub", "Ein Vorstellungsgespräch", "Einen Arzttermin"], a: 1, e: "«ein Vorstellungsgespräch bei einer Spedition»." },
    { q: "Was bedeutet „Arbeit geht vor“?", qa: "ما معنى الجملة؟", o: ["العمل له الأولوية", "العمل يمشي", "العمل أمامي"], a: 0, e: "vorgehen = يتقدّم / له الأولوية." },
    { q: "Bei welcher Firma hat er das Gespräch? (bei einer …)", qa: "عند أي شركة المقابلة؟", t: 1, a: ["spedition", "bei einer spedition"], s: "Bei einer Spedition.", e: "die Spedition = شركة الشحن." }
  ]
},
{
  id: "amt08", col: "amt", level: 2, topic: "jobcenter",
  title: "Bewerbungen nachweisen", title_ar: "إثبات طلبات العمل",
  setting_ar: "السيدة رنا يجب أن تثبت للجوب سنتر أنها قدّمت طلبات عمل. تسأل كيف.",
  speakers: { A: { name: "Frau Rana", role: "مستفيدة", g: "f" }, B: { name: "Frau Becker", role: "موظفة توظيف", g: "f" } },
  lines: [
    ["A", "Ich soll meine Eigenbemühungen nachweisen. | Wie mache ich das richtig?", "عليّ أن أثبت جهودي الذاتية. | كيف أفعل ذلك بشكل صحيح؟"],
    ["B", "Sie füllen diese Liste aus: Datum, Firma, Stelle, wie Sie sich beworben haben und die Antwort.", "تملئين هذه القائمة: التاريخ، الشركة، الوظيفة، كيف قدّمتِ، والرد."],
    ["A", "Und wenn ich keine Antwort bekommen habe?", "وإذا لم أحصل على رد؟"],
    ["B", "Dann schreiben Sie „keine Antwort“. | Das passiert leider oft.", "عندها تكتبين «لا رد». | هذا يحدث للأسف كثيراً."],
    ["A", "Zählen auch Bewerbungen per E-Mail und über Online-Portale?", "هل تُحسب الطلبات عبر البريد الإلكتروني ومواقع الإنترنت أيضاً؟"],
    ["B", "Ja, natürlich. | Machen Sie am besten einen Screenshot oder speichern Sie die Bestätigungs-E-Mail.", "نعم، طبعاً. | الأفضل أن تأخذي صورة شاشة أو تحفظي رسالة التأكيد."],
    ["A", "Ich habe auch einmal persönlich in einer Bäckerei gefragt. | Zählt das?", "وسألت مرة شخصياً في مخبز. | هل يُحسب ذلك؟"],
    ["B", "Ja, schreiben Sie den Namen der Ansprechperson dazu, wenn Sie ihn wissen.", "نعم، اكتبي معه اسم الشخص الذي كلّمتِه إن كنتِ تعرفينه."],
    ["A", "Bis wann muss ich die Liste abgeben?", "حتى متى يجب أن أسلّم القائمة؟"],
    ["B", "Jeweils bis zum Ende des Monats. | Sie können sie hochladen oder in den Briefkasten vom Jobcenter werfen.", "كل مرة حتى نهاية الشهر. | يمكنك رفعها عبر الإنترنت أو وضعها في صندوق بريد الجوب سنتر."],
    ["A", "Perfekt, das bekomme ich hin.", "ممتاز، أستطيع فعل ذلك."]
  ],
  phrases: [
    ["die Eigenbemühungen nachweisen", "إثبات الجهود الذاتية"],
    ["Wie mache ich das richtig?", "كيف أفعل ذلك بشكل صحيح؟"],
    ["wie Sie sich beworben haben", "كيف قدّمتِ"],
    ["Das passiert leider oft", "يحدث للأسف كثيراً"],
    ["einen Screenshot machen", "أخذ صورة شاشة"],
    ["die Bestätigungs-E-Mail speichern", "حفظ رسالة التأكيد"],
    ["die Ansprechperson", "الشخص المسؤول / الذي كلّمتِه"],
    ["bis zum Ende des Monats", "حتى نهاية الشهر"],
    ["Das bekomme ich hin", "أستطيع فعل ذلك"]
  ],
  vocab: [
    ["die Eigenbemühungen (Pl.)", "الجهود الذاتية"],
    ["nachweisen", "يثبت"],
    ["sich bewerben (hat sich beworben)", "يقدّم طلب عمل"],
    ["das Online-Portal, -e", "موقع / بوابة إلكترونية"],
    ["persönlich", "شخصياً"],
    ["hochladen", "يرفع (ملفاً)"]
  ],
  tip: "احتفظ بقائمة الطلبات في ملف على الهاتف أو الحاسوب. حتى الطلبات التي لم يُرد عليها تُحسب. اكتب «keine Antwort» أو «Absage» (رفض).",
  quiz: [
    { q: "Was schreibt man in die Liste?", qa: "ماذا يُكتب في القائمة؟", o: ["Nur den Namen", "Datum, Firma, Stelle, Art und Antwort", "Die Kontonummer"], a: 1, e: "هذه الأعمدة الخمسة." },
    { q: "Was tun, wenn keine Antwort kam?", qa: "ماذا تفعل إن لم يأتِ رد؟", o: ["Nichts schreiben", "„keine Antwort“ schreiben", "Die Firma anzeigen"], a: 1, e: "«Dann schreiben Sie „keine Antwort“»." },
    { q: "Zählt die persönliche Frage in der Bäckerei?", qa: "هل يُحسب السؤال الشخصي في المخبز؟", o: ["Ja", "Nein", "Nur mit Foto"], a: 0, e: "«Ja, schreiben Sie den Namen der Ansprechperson dazu»." },
    { q: "Was bedeutet „Das bekomme ich hin“?", qa: "ما معنى الجملة؟", o: ["أستطيع فعل ذلك", "سأحصل عليه", "سأذهب إليه"], a: 0, e: "hinbekommen = يتمكن من فعل الشيء (عامي)." },
    { q: "Bis wann muss sie die Liste abgeben? (bis zum … des Monats)", qa: "حتى متى تسلّم القائمة؟", t: 1, a: ["ende", "bis zum ende des monats", "ende des monats"], s: "Bis zum Ende des Monats.", e: "das Ende = النهاية." }
  ]
},
{
  id: "amt09", col: "amt", level: 2, topic: "jobcenter",
  title: "Weiterbewilligungsantrag", title_ar: "طلب تمديد المساعدة",
  setting_ar: "السيد زياد يحصل على المساعدة منذ سنة، والقرار سينتهي قريباً. يسأل في الجوب سنتر.",
  speakers: { A: { name: "Herr Ziad", role: "مستفيد", g: "m" }, B: { name: "Herr Schulte", role: "موظف قسم المساعدات المالية", g: "m" } },
  lines: [
    ["A", "Guten Tag, mein Bewilligungszeitraum endet Ende nächsten Monats. | Was muss ich machen?", "نهارك سعيد، فترة الموافقة على مساعدتي تنتهي في نهاية الشهر القادم. | ماذا يجب أن أفعل؟"],
    ["B", "Sie müssen einen Weiterbewilligungsantrag stellen. | Den Vordruck haben wir Ihnen eigentlich zugeschickt.", "يجب أن تقدّم طلب استمرار المساعدة. | في الحقيقة أرسلنا لك الاستمارة."],
    ["A", "Ja, der Brief ist gekommen, aber ich verstehe einige Fragen nicht.", "نعم، وصلت الرسالة، لكنني لا أفهم بعض الأسئلة."],
    ["B", "Zeigen Sie mal. | Hier fragen wir, ob sich etwas geändert hat: Einkommen, Miete, Personen im Haushalt.", "أرني. | هنا نسأل إن كان شيء قد تغيّر: الدخل، الإيجار، الأشخاص في البيت."],
    ["A", "Meine Miete ist seit Januar um 30 Euro gestiegen. | Muss ich das hier eintragen?", "إيجاري ارتفع منذ يناير بـ30 يورو. | هل يجب أن أسجّل ذلك هنا؟"],
    ["B", "Ja, und bitte legen Sie das Schreiben vom Vermieter bei. | Sonst können wir die neue Miete nicht berücksichtigen.", "نعم، ومن فضلك أرفق رسالة المؤجر. | وإلا لا نستطيع أن نأخذ الإيجار الجديد بعين الاعتبار."],
    ["A", "Und hier steht „Vermögen“. | Ich habe nur mein Konto mit ein paar hundert Euro.", "وهنا مكتوب «الثروة/الممتلكات». | عندي فقط حسابي فيه بضع مئات من اليوروهات."],
    ["B", "Dann tragen Sie den Kontostand ein und legen einen aktuellen Kontoauszug bei.", "إذن سجّل رصيد الحساب وأرفق كشف حساب حديثاً."],
    ["A", "Bis wann muss der Antrag hier sein?", "حتى متى يجب أن يصل الطلب إلى هنا؟"],
    ["B", "Am besten mindestens vier Wochen vor dem Ende, damit es keine Lücke bei der Zahlung gibt.", "الأفضل قبل النهاية بأربعة أسابيع على الأقل، حتى لا يحدث انقطاع في الدفع."],
    ["A", "Dann bringe ich ihn nächste Woche vorbei. | Vielen Dank!", "إذن أحضره الأسبوع القادم. | شكراً جزيلاً!"]
  ],
  phrases: [
    ["Mein Bewilligungszeitraum endet", "فترة الموافقة تنتهي"],
    ["einen Weiterbewilligungsantrag stellen", "تقديم طلب استمرار المساعدة"],
    ["ob sich etwas geändert hat", "إن كان شيء قد تغيّر"],
    ["Personen im Haushalt", "الأشخاص في البيت"],
    ["um 30 Euro gestiegen", "ارتفع بـ30 يورو"],
    ["das Schreiben vom Vermieter beilegen", "إرفاق رسالة المؤجر"],
    ["die neue Miete berücksichtigen", "أخذ الإيجار الجديد بالاعتبار"],
    ["damit es keine Lücke gibt", "حتى لا يحدث انقطاع"]
  ],
  vocab: [
    ["der Bewilligungszeitraum", "فترة الموافقة"],
    ["die Weiterbewilligung", "استمرار الموافقة / التمديد"],
    ["der Vordruck, -e", "الاستمارة المطبوعة"],
    ["das Einkommen", "الدخل"],
    ["der Vermieter, -", "المؤجر"],
    ["beilegen", "يرفق"],
    ["das Vermögen", "الثروة / الممتلكات المالية"],
    ["der Kontostand", "رصيد الحساب"]
  ],
  tip: "ضع تاريخ نهاية فترة المساعدة في هاتفك، وقدّم طلب التمديد مبكراً. أي تغيير (إيجار، دخل، ولادة طفل) يجب الإبلاغ عنه.",
  quiz: [
    { q: "Was endet bald bei Herrn Ziad?", qa: "ماذا ينتهي قريباً؟", o: ["Sein Mietvertrag", "Sein Bewilligungszeitraum", "Sein Sprachkurs"], a: 1, e: "«mein Bewilligungszeitraum endet»." },
    { q: "Was hat sich bei ihm geändert?", qa: "ماذا تغيّر عنده؟", o: ["Sein Einkommen", "Seine Miete", "Seine Familie"], a: 1, e: "«Meine Miete ist seit Januar um 30 Euro gestiegen»." },
    { q: "Was soll er beilegen?", qa: "ماذا يرفق؟", o: ["Ein Foto", "Das Schreiben vom Vermieter", "Seinen Pass"], a: 1, e: "«legen Sie das Schreiben vom Vermieter bei»." },
    { q: "Warum vier Wochen vorher?", qa: "لماذا قبل أربعة أسابيع؟", o: ["Weil das Amt zu ist", "Damit es keine Lücke bei der Zahlung gibt", "Wegen Urlaub"], a: 1, e: "«damit es keine Lücke bei der Zahlung gibt»." },
    { q: "Um wie viel Euro ist die Miete gestiegen?", qa: "بكم ارتفع الإيجار؟", t: 1, a: ["30", "dreißig", "30 euro", "dreißig euro"], s: "Um 30 Euro.", e: "«um 30 Euro gestiegen»." }
  ]
},
{
  id: "amt10", col: "amt", level: 2, topic: "jobcenter",
  title: "Ich habe einen Job gefunden!", title_ar: "وجدت عملاً!",
  setting_ar: "السيدة هالة وجدت عملاً بدوام جزئي. تتصل بالجوب سنتر لتبلّغ عن التغيير.",
  speakers: { A: { name: "Frau Hala", role: "مستفيدة", g: "f" }, B: { name: "Herr Schulte", role: "موظف قسم المساعدات المالية", g: "m" } },
  lines: [
    ["A", "Guten Tag, ich möchte eine Veränderung mitteilen. | Ich habe ab dem 1. Februar eine Teilzeitstelle.", "نهارك سعيد، أريد أن أبلّغ عن تغيير. | عندي ابتداءً من 1 فبراير وظيفة بدوام جزئي."],
    ["B", "Das ist ja toll, herzlichen Glückwunsch! | Wo arbeiten Sie?", "هذا رائع، تهانينا! | أين تعملين؟"],
    ["A", "In einer Kita als Küchenhilfe, zwanzig Stunden pro Woche.", "في روضة أطفال كمساعدة مطبخ، عشرون ساعة في الأسبوع."],
    ["B", "Haben Sie den Arbeitsvertrag schon?", "هل معك عقد العمل؟"],
    ["A", "Ja, ich habe ihn gestern unterschrieben.", "نعم، وقّعته أمس."],
    ["B", "Dann schicken Sie uns bitte eine Kopie und das Formular „Veränderungsmitteilung“. | Und später jeden Monat Ihre Lohnabrechnung.", "إذن أرسلي لنا من فضلك نسخة واستمارة «الإبلاغ عن التغيير». | ولاحقاً كل شهر كشف راتبك."],
    ["A", "Bekomme ich dann gar kein Geld mehr vom Jobcenter?", "هل لن أحصل على أي مال من الجوب سنتر بعد ذلك؟"],
    ["B", "Das hängt von Ihrem Einkommen ab. | Ein Teil vom Lohn wird angerechnet, aber Sie haben einen Freibetrag. | Wahrscheinlich bekommen Sie weniger, aber insgesamt haben Sie mehr Geld.", "هذا يتوقف على دخلك. | جزء من الراتب يُحتسب، لكن لك مبلغاً معفى. | على الأرجح ستحصلين على أقل، لكن إجمالاً سيكون عندك مال أكثر."],
    ["A", "Und wann bekomme ich den ersten Lohn?", "ومتى أحصل على أول راتب؟"],
    ["B", "Meistens am Ende des Monats oder Anfang des nächsten. | Wenn es eine Lücke gibt, melden Sie sich bei uns.", "غالباً في نهاية الشهر أو بداية الشهر التالي. | إذا حدث انقطاع، تواصلي معنا."],
    ["A", "Danke für die Erklärung. | Ich freue mich so auf die Arbeit!", "شكراً على التوضيح. | أنا متحمسة جداً للعمل!"]
  ],
  phrases: [
    ["eine Veränderung mitteilen", "الإبلاغ عن تغيير"],
    ["ab dem 1. Februar", "ابتداءً من 1 فبراير"],
    ["zwanzig Stunden pro Woche", "عشرون ساعة في الأسبوع"],
    ["den Arbeitsvertrag unterschreiben", "توقيع عقد العمل"],
    ["Das hängt von Ihrem Einkommen ab", "هذا يتوقف على دخلك"],
    ["Ein Teil vom Lohn wird angerechnet", "جزء من الراتب يُحتسب"],
    ["insgesamt mehr Geld", "مال أكثر إجمالاً"],
    ["Ich freue mich auf die Arbeit", "أنا متحمسة للعمل"]
  ],
  vocab: [
    ["die Veränderungsmitteilung", "استمارة الإبلاغ عن التغيير"],
    ["die Küchenhilfe, -n", "مساعدة المطبخ"],
    ["der Arbeitsvertrag, -verträge", "عقد العمل"],
    ["die Lohnabrechnung, -en", "كشف الراتب"],
    ["anrechnen", "يحتسب"],
    ["der Freibetrag", "المبلغ المعفى"],
    ["der Lohn, Löhne", "الأجر / الراتب"]
  ],
  tip: "كل تغيير يجب إبلاغ الجوب سنتر به فوراً: عمل جديد، دخل، انتقال، ولادة. العمل يستحق دائماً: جزء من راتبك يبقى لك (Freibetrag).",
  quiz: [
    { q: "Was für eine Stelle hat Frau Hala?", qa: "أي وظيفة عندها؟", o: ["Vollzeit im Büro", "Teilzeit als Küchenhilfe in einer Kita", "Minijob im Supermarkt"], a: 1, e: "«In einer Kita als Küchenhilfe»." },
    { q: "Was soll sie jeden Monat schicken?", qa: "ماذا ترسل كل شهر؟", o: ["Ein Foto", "Ihre Lohnabrechnung", "Ihre Krankenkarte"], a: 1, e: "«jeden Monat Ihre Lohnabrechnung»." },
    { q: "Was bedeutet „Freibetrag“?", qa: "ما معنى Freibetrag؟", o: ["ضريبة", "مبلغ لا يُحتسب", "غرامة"], a: 1, e: "جزء من الراتب يبقى لك." },
    { q: "Hat sie insgesamt mehr oder weniger Geld?", qa: "هل عندها مال أكثر أم أقل إجمالاً؟", o: ["Weniger", "Mehr", "Gleich"], a: 1, e: "«insgesamt haben Sie mehr Geld»." },
    { q: "Wie viele Stunden pro Woche arbeitet sie?", qa: "كم ساعة في الأسبوع؟", t: 1, a: ["zwanzig", "20", "zwanzig stunden", "20 stunden"], s: "Zwanzig Stunden.", e: "«zwanzig Stunden pro Woche»." }
  ]
},
{
  id: "amt11", col: "amt", level: 3, topic: "jobcenter",
  title: "Umzug: Erst fragen, dann unterschreiben", title_ar: "الانتقال: اسأل أولاً ثم وقّع",
  setting_ar: "السيد وليد وجد شقة أكبر لعائلته. قبل أن يوقّع العقد يسأل الجوب سنتر.",
  speakers: { A: { name: "Herr Walid", role: "مستفيد", g: "m" }, B: { name: "Frau Hartmann", role: "موظفة قسم المساعدات المالية", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Wir haben eine neue Wohnung gefunden, weil unsere jetzige mit drei Kindern zu klein ist. | Kann ich den Mietvertrag unterschreiben?", "نهارك سعيد. | وجدنا شقة جديدة، لأن شقتنا الحالية صغيرة على ثلاثة أطفال. | هل أستطيع توقيع عقد الإيجار؟"],
    ["B", "Gut, dass Sie vorher kommen. | Bitte unterschreiben Sie noch nicht. | Wir müssen erst prüfen, ob die Miete angemessen ist.", "جيد أنك جئت قبل ذلك. | من فضلك لا توقّع بعد. | يجب أولاً أن نتحقق إن كان الإيجار مناسباً."],
    ["A", "Was bedeutet „angemessen“?", "ماذا تعني «مناسب»؟"],
    ["B", "Es gibt Grenzen für Größe und Miete, je nach Anzahl der Personen und Stadt. | Wenn die Wohnung zu teuer ist, übernehmen wir eventuell nicht die ganze Miete.", "هناك حدود للمساحة والإيجار، حسب عدد الأشخاص والمدينة. | إذا كانت الشقة غالية جداً، قد لا نتكفل بالإيجار كاملاً."],
    ["A", "Ich habe das Wohnungsangebot dabei. | 95 Quadratmeter, vier Zimmer.", "معي عرض الشقة. | 95 متراً مربعاً، أربع غرف."],
    ["B", "Danke. | Ich leite das weiter, und Sie bekommen schriftlich eine Antwort, die Zusicherung.", "شكراً. | سأحوّل ذلك، وستحصل على جواب مكتوب، أي «الموافقة المسبقة»."],
    ["A", "Wie lange dauert das? | Der Vermieter will schnell eine Antwort.", "كم يستغرق ذلك؟ | المؤجر يريد جواباً بسرعة."],
    ["B", "Normalerweise ein paar Tage. | Sagen Sie dem Vermieter, dass Sie auf die Zusicherung vom Jobcenter warten. | Das kennen viele Vermieter.", "عادة بضعة أيام. | قل للمؤجر إنك تنتظر موافقة الجوب سنتر. | كثير من المؤجرين يعرفون ذلك."],
    ["A", "Und die Kaution? | Die ist drei Monatsmieten.", "والتأمين (الكفالة)؟ | هو إيجار ثلاثة أشهر."],
    ["B", "Dafür können Sie einen Antrag auf ein Darlehen stellen. | Das zahlen Sie dann in kleinen Raten zurück.", "لذلك يمكنك تقديم طلب قرض. | ثم تسدده بأقساط صغيرة."],
    ["A", "Gut, dann warte ich auf Ihre Antwort.", "جيد، إذن أنتظر جوابكم."]
  ],
  phrases: [
    ["Gut, dass Sie vorher kommen", "جيد أنك جئت قبل ذلك"],
    ["Bitte unterschreiben Sie noch nicht", "من فضلك لا توقّع بعد"],
    ["ob die Miete angemessen ist", "إن كان الإيجار مناسباً"],
    ["je nach Anzahl der Personen", "حسب عدد الأشخاص"],
    ["die ganze Miete übernehmen", "التكفل بالإيجار كاملاً"],
    ["Ich leite das weiter", "سأحوّل ذلك"],
    ["auf die Zusicherung warten", "انتظار الموافقة المسبقة"],
    ["in kleinen Raten zurückzahlen", "السداد بأقساط صغيرة"]
  ],
  vocab: [
    ["der Umzug, Umzüge", "الانتقال (من سكن)"],
    ["angemessen", "مناسب / معقول"],
    ["übernehmen", "يتكفّل / يتحمّل"],
    ["der Quadratmeter, -", "المتر المربع"],
    ["die Zusicherung", "الموافقة المسبقة (التعهد)"],
    ["die Kaution", "التأمين / الكفالة"],
    ["das Darlehen, -", "القرض"],
    ["die Rate, -n", "القسط"]
  ],
  tip: "قبل توقيع عقد سكن جديد وأنت تحصل على المساعدة، اطلب «Zusicherung» من الجوب سنتر. حدود «المناسب» تختلف حسب المدينة، فلا تعتمد على أرقام من الإنترنت.",
  quiz: [
    { q: "Warum will Familie Walid umziehen?", qa: "لماذا يريدون الانتقال؟", o: ["Die Miete ist zu hoch", "Die Wohnung ist zu klein", "Der Nachbar ist laut"], a: 1, e: "«zu klein»." },
    { q: "Was soll Herr Walid noch nicht tun?", qa: "ماذا لا يفعل بعد؟", o: ["Die Wohnung ansehen", "Den Mietvertrag unterschreiben", "Mit dem Vermieter sprechen"], a: 1, e: "«Bitte unterschreiben Sie noch nicht»." },
    { q: "Wie kann er die Kaution bezahlen?", qa: "كيف يدفع الكفالة؟", o: ["Gar nicht", "Mit einem Darlehen vom Jobcenter", "Der Vermieter zahlt"], a: 1, e: "«einen Antrag auf ein Darlehen»." },
    { q: "Was ist eine „Zusicherung“?", qa: "ما هي Zusicherung؟", o: ["موافقة مسبقة مكتوبة", "فاتورة", "عقد عمل"], a: 0, e: "«Sie bekommen schriftlich eine Antwort, die Zusicherung»." },
    { q: "Wie viele Quadratmeter hat die neue Wohnung?", qa: "كم متراً مربعاً؟", t: 1, a: ["95", "fünfundneunzig"], s: "95 Quadratmeter.", e: "«95 Quadratmeter, vier Zimmer»." }
  ]
},
{
  id: "amt12", col: "amt", level: 3, topic: "jobcenter",
  title: "Nachzahlung bei den Nebenkosten", title_ar: "مبلغ إضافي في التكاليف الإضافية للسكن",
  setting_ar: "السيدة عائشة وصلتها فاتورة التدفئة والتكاليف الإضافية، وعليها دفع مبلغ إضافي كبير. تسأل الجوب سنتر.",
  speakers: { A: { name: "Frau Aisha", role: "مستفيدة", g: "f" }, B: { name: "Frau Hartmann", role: "موظفة قسم المساعدات المالية", g: "f" } },
  lines: [
    ["A", "Ich habe die Nebenkostenabrechnung bekommen. | Ich muss 412 Euro nachzahlen. | Das kann ich nicht bezahlen.", "وصلتني فاتورة التكاليف الإضافية. | يجب أن أدفع 412 يورو إضافية. | لا أستطيع دفع ذلك."],
    ["B", "Keine Sorge. | Nachzahlungen für Heizung und Nebenkosten können wir übernehmen, wenn sie angemessen sind.", "لا تقلقي. | المبالغ الإضافية للتدفئة والتكاليف الإضافية يمكن أن نتكفّل بها إن كانت معقولة."],
    ["A", "Was muss ich dafür tun?", "ماذا يجب أن أفعل لذلك؟"],
    ["B", "Reichen Sie die Abrechnung bitte schnell bei uns ein. | Am besten innerhalb der Frist, die der Vermieter nennt.", "قدّمي الفاتورة لدينا بسرعة من فضلك. | الأفضل خلال المهلة التي يذكرها المؤجر."],
    ["A", "Hier steht, ich soll bis zum 15. März zahlen.", "هنا مكتوب أنه يجب أن أدفع حتى 15 مارس."],
    ["B", "Dann geben Sie uns die Abrechnung heute noch. | Wir zahlen dann, wenn alles bewilligt ist, direkt an den Vermieter.", "إذن أعطينا الفاتورة اليوم. | وعندما تتم الموافقة ندفع مباشرة إلى المؤجر."],
    ["A", "Und meine Abschläge? | Der Vermieter will ab April 40 Euro mehr pro Monat.", "والدفعات الشهرية؟ | المؤجر يريد ابتداءً من أبريل 40 يورو أكثر كل شهر."],
    ["B", "Das ist auch eine Veränderung. | Legen Sie das Schreiben bei, dann passen wir Ihre Leistungen an.", "هذا أيضاً تغيير. | أرفقي الرسالة، وعندها نعدّل مساعدتك."],
    ["A", "Was ist, wenn ich eine Gutschrift bekomme statt einer Nachzahlung?", "وماذا إذا حصلت على مبلغ مُسترد بدل الدفع الإضافي؟"],
    ["B", "Dann müssen Sie das auch melden, denn das Guthaben wird angerechnet.", "عندها يجب أن تبلّغي عن ذلك أيضاً، لأن الرصيد المسترد يُحتسب."],
    ["A", "Verstanden. | Danke, jetzt bin ich viel ruhiger.", "فهمت. | شكراً، الآن أنا أهدأ بكثير."]
  ],
  phrases: [
    ["Ich muss 412 Euro nachzahlen", "يجب أن أدفع 412 يورو إضافية"],
    ["Keine Sorge", "لا تقلقي"],
    ["wenn sie angemessen sind", "إن كانت معقولة"],
    ["Reichen Sie die Abrechnung ein", "قدّمي الفاتورة"],
    ["innerhalb der Frist", "خلال المهلة"],
    ["direkt an den Vermieter zahlen", "الدفع مباشرة إلى المؤجر"],
    ["40 Euro mehr pro Monat", "40 يورو أكثر كل شهر"],
    ["Jetzt bin ich viel ruhiger", "الآن أنا أهدأ بكثير"]
  ],
  vocab: [
    ["die Nachzahlung, -en", "الدفعة الإضافية (المتأخرة)"],
    ["die Heizung", "التدفئة"],
    ["einreichen", "يقدّم (أوراقاً)"],
    ["die Frist, -en", "المهلة"],
    ["bewilligen", "يوافق (على طلب)"],
    ["der Abschlag, Abschläge", "الدفعة الشهرية المسبقة"],
    ["die Gutschrift / das Guthaben", "المبلغ المسترد / الرصيد"]
  ],
  tip: "فاتورة التكاليف الإضافية (Nebenkostenabrechnung) تأتي مرة في السنة. قدّمها فوراً للجوب سنتر — سواء كانت دفعاً إضافياً أو مبلغاً مسترداً.",
  quiz: [
    { q: "Wie viel muss Frau Aisha nachzahlen?", qa: "كم يجب أن تدفع إضافياً؟", o: ["40 Euro", "412 Euro", "15 Euro"], a: 1, e: "«Ich muss 412 Euro nachzahlen»." },
    { q: "An wen zahlt das Jobcenter?", qa: "لمن يدفع الجوب سنتر؟", o: ["An Frau Aisha", "Direkt an den Vermieter", "An die Bank"], a: 1, e: "«direkt an den Vermieter»." },
    { q: "Was will der Vermieter ab April?", qa: "ماذا يريد المؤجر من أبريل؟", o: ["Weniger Geld", "40 Euro mehr pro Monat", "Eine neue Kaution"], a: 1, e: "«ab April 40 Euro mehr pro Monat»." },
    { q: "Muss sie eine Gutschrift melden?", qa: "هل تبلّغ عن المبلغ المسترد؟", o: ["Nein", "Ja", "Nur wenn sie will"], a: 1, e: "«Dann müssen Sie das auch melden»." },
    { q: "Bis wann soll sie bezahlen?", qa: "حتى متى تدفع؟", t: 1, a: ["15. märz", "15 märz", "bis zum 15. märz", "fünfzehnten märz", "15.03."], s: "Bis zum 15. März.", e: "«bis zum 15. März»." }
  ]
},
{
  id: "amt13", col: "amt", level: 2, topic: "jobcenter",
  title: "Mehrbedarf in der Schwangerschaft", title_ar: "احتياج إضافي أثناء الحمل",
  setting_ar: "السيدة لينا حامل في الشهر الخامس، وتسأل الجوب سنتر عن المساعدة الإضافية.",
  speakers: { A: { name: "Frau Lina", role: "مستفيدة", g: "f" }, B: { name: "Herr Schulte", role: "موظف قسم المساعدات المالية", g: "m" } },
  lines: [
    ["A", "Guten Tag, ich bin schwanger, im fünften Monat. | Eine Bekannte hat gesagt, dass ich mehr Geld bekommen kann.", "نهارك سعيد، أنا حامل في الشهر الخامس. | قالت لي معارفة إنني أستطيع الحصول على مال أكثر."],
    ["B", "Herzlichen Glückwunsch! | Ja, ab der 13. Schwangerschaftswoche gibt es einen Mehrbedarf.", "تهانينا! | نعم، ابتداءً من الأسبوع 13 من الحمل يوجد احتياج إضافي."],
    ["A", "Was brauchen Sie dafür von mir?", "ماذا تحتاجون مني لذلك؟"],
    ["B", "Eine Kopie aus dem Mutterpass mit dem errechneten Geburtstermin oder eine Bescheinigung von Ihrer Frauenärztin.", "نسخة من دفتر الأمومة فيها موعد الولادة المتوقع، أو شهادة من طبيبة النساء."],
    ["A", "Und gibt es auch Hilfe für Babysachen? | Wir haben noch gar nichts.", "وهل توجد مساعدة لأغراض الطفل أيضاً؟ | ليس عندنا شيء بعد."],
    ["B", "Ja, Sie können eine Erstausstattung bei Schwangerschaft und Geburt beantragen. | Zum Beispiel für Kleidung, einen Kinderwagen und ein Bett.", "نعم، يمكنك طلب «التجهيز الأول» عند الحمل والولادة. | مثلاً للملابس، وعربة الطفل، والسرير."],
    ["A", "Muss ich dafür Rechnungen sammeln?", "هل يجب أن أجمع فواتير لذلك؟"],
    ["B", "Meistens zahlen wir eine Pauschale. | Das steht dann in Ihrem Bescheid.", "غالباً ندفع مبلغاً مقطوعاً. | وهذا يُكتب في قرارك."],
    ["A", "Gibt es noch andere Stellen, die helfen?", "هل هناك جهات أخرى تساعد؟"],
    ["B", "Ja, die Schwangerschaftsberatung, zum Beispiel bei der Caritas oder pro familia. | Dort gibt es auch Hilfe bei Anträgen wie Kindergeld und Elterngeld.", "نعم، استشارة الحمل، مثلاً عند كاريتاس أو pro familia. | وهناك أيضاً مساعدة في طلبات مثل Kindergeld وElterngeld."],
    ["A", "Das ist sehr hilfreich, danke.", "هذا مفيد جداً، شكراً."]
  ],
  phrases: [
    ["im fünften Monat", "في الشهر الخامس"],
    ["ab der 13. Schwangerschaftswoche", "ابتداءً من الأسبوع 13 من الحمل"],
    ["Was brauchen Sie dafür von mir?", "ماذا تحتاجون مني لذلك؟"],
    ["der errechnete Geburtstermin", "موعد الولادة المتوقع"],
    ["Wir haben noch gar nichts", "ليس عندنا شيء بعد"],
    ["eine Erstausstattung beantragen", "طلب التجهيز الأول"],
    ["eine Pauschale zahlen", "دفع مبلغ مقطوع"],
    ["Hilfe bei Anträgen", "مساعدة في الطلبات"]
  ],
  vocab: [
    ["der Mehrbedarf", "الاحتياج الإضافي (مبلغ إضافي)"],
    ["die Bekannte, -n", "المعارفة / الصديقة"],
    ["der Geburtstermin", "موعد الولادة"],
    ["die Erstausstattung", "التجهيز الأول"],
    ["der Kinderwagen, -", "عربة الطفل"],
    ["die Pauschale, -n", "المبلغ المقطوع"],
    ["der Bescheid, -e", "القرار الرسمي"],
    ["hilfreich", "مفيد"]
  ],
  tip: "«Mehrbedarf» = مبلغ إضافي لحالات خاصة (حمل، أب/أم وحيد، مرض معين). المبالغ تتغيّر، فاسأل في الجوب سنتر أو مركز الاستشارة عن وضعك.",
  quiz: [
    { q: "Im wievielten Monat ist Frau Lina?", qa: "في أي شهر هي؟", o: ["Im dritten", "Im fünften", "Im achten"], a: 1, e: "«im fünften Monat»." },
    { q: "Ab wann gibt es den Mehrbedarf?", qa: "متى يبدأ الاحتياج الإضافي؟", o: ["Ab der Geburt", "Ab der 13. Schwangerschaftswoche", "Ab dem 1. Monat"], a: 1, e: "«ab der 13. Schwangerschaftswoche»." },
    { q: "Wofür ist die Erstausstattung?", qa: "لماذا التجهيز الأول؟", o: ["Für Urlaub", "Für Babysachen wie Kleidung und Kinderwagen", "Für ein Auto"], a: 1, e: "أمثلة: Kleidung, Kinderwagen, Bett." },
    { q: "Wo gibt es noch Beratung?", qa: "أين توجد استشارة أخرى؟", o: ["Bei der Polizei", "Bei der Schwangerschaftsberatung", "Im Supermarkt"], a: 1, e: "«Caritas oder pro familia»." },
    { q: "Was soll sie aus dem Mutterpass kopieren? (den …)", qa: "ماذا تنسخ من دفتر الأمومة؟", t: 1, a: ["geburtstermin", "den geburtstermin", "den errechneten geburtstermin"], s: "Den errechneten Geburtstermin.", e: "der Geburtstermin = موعد الولادة." }
  ]
},
{
  id: "amt14", col: "amt", level: 2, topic: "jobcenter",
  title: "Ich verstehe meinen Bescheid nicht", title_ar: "لا أفهم القرار الذي وصلني",
  setting_ar: "السيد أنس وصله «قرار» (Bescheid) من الجوب سنتر فيه أرقام كثيرة. يذهب ليسأل.",
  speakers: { A: { name: "Herr Anas", role: "مستفيد", g: "m" }, B: { name: "Frau Hartmann", role: "موظفة قسم المساعدات المالية", g: "f" } },
  lines: [
    ["A", "Entschuldigung, ich habe diesen Bescheid bekommen und verstehe ihn nicht ganz. | Können Sie mir helfen?", "عذراً، وصلني هذا القرار ولا أفهمه تماماً. | هل يمكنك أن تساعديني؟"],
    ["B", "Gern. | Schauen wir zusammen. | Auf der ersten Seite steht, für welchen Zeitraum Sie Geld bekommen.", "بكل سرور. | لننظر معاً. | في الصفحة الأولى مكتوب لأي فترة تحصل على المال."],
    ["A", "Ah, von Januar bis Dezember. | Und was ist der „Regelbedarf“?", "آه، من يناير حتى ديسمبر. | وما هو «Regelbedarf»؟"],
    ["B", "Das ist das Geld für Ihren Alltag: Essen, Kleidung, Strom, Handy.", "هذا هو المال لحياتك اليومية: الأكل، الملابس، الكهرباء، الهاتف."],
    ["A", "Und hier „Kosten der Unterkunft“?", "وهنا «تكاليف السكن»؟"],
    ["B", "Das ist Ihre Miete mit Heizung und Nebenkosten. | Die überweisen wir in Ihrem Fall direkt an den Vermieter.", "هذا إيجارك مع التدفئة والتكاليف الإضافية. | في حالتك نحوّلها مباشرة إلى المؤجر."],
    ["A", "Warum ist der Betrag im März kleiner?", "لماذا المبلغ في مارس أقل؟"],
    ["B", "Im März hatten Sie Einkommen von Ihrem Minijob. | Ein Teil davon wurde angerechnet.", "في مارس كان لديك دخل من عملك الصغير. | وجزء منه احتُسب."],
    ["A", "Ach so. | Und was ist das hier unten, „Rechtsbehelfsbelehrung“?", "آه، فهمت. | وما هذا هنا في الأسفل، «Rechtsbehelfsbelehrung»؟"],
    ["B", "Da steht, wie Sie Widerspruch einlegen können, wenn Sie nicht einverstanden sind, und bis wann.", "هناك مكتوب كيف تقدّم اعتراضاً إن لم تكن موافقاً، وحتى متى."],
    ["A", "Gut zu wissen. | Jetzt verstehe ich es viel besser.", "جيد أن أعرف. | الآن أفهمه أفضل بكثير."]
  ],
  phrases: [
    ["Ich verstehe ihn nicht ganz", "لا أفهمه تماماً"],
    ["Schauen wir zusammen", "لننظر معاً"],
    ["für welchen Zeitraum", "لأي فترة"],
    ["das Geld für Ihren Alltag", "المال لحياتك اليومية"],
    ["Miete mit Heizung und Nebenkosten", "الإيجار مع التدفئة والتكاليف الإضافية"],
    ["Warum ist der Betrag kleiner?", "لماذا المبلغ أقل؟"],
    ["Widerspruch einlegen", "تقديم اعتراض"],
    ["wenn Sie nicht einverstanden sind", "إن لم تكن موافقاً"]
  ],
  vocab: [
    ["der Bescheid, -e", "القرار الرسمي"],
    ["der Zeitraum", "الفترة الزمنية"],
    ["der Regelbedarf", "المبلغ الأساسي (لاحتياجات الحياة)"],
    ["die Kosten der Unterkunft (KdU)", "تكاليف السكن"],
    ["überweisen", "يحوّل (مالاً)"],
    ["der Betrag, Beträge", "المبلغ"],
    ["die Rechtsbehelfsbelehrung", "توضيح طرق الاعتراض القانونية"],
    ["einverstanden", "موافق"]
  ],
  tip: "اقرأ دائماً آخر جزء من أي قرار: «Rechtsbehelfsbelehrung» — فيه مهلة الاعتراض (غالباً شهر واحد). لا تخجل من السؤال: «Können Sie mir den Bescheid bitte erklären?»",
  quiz: [
    { q: "Was ist der „Regelbedarf“?", qa: "ما هو Regelbedarf؟", o: ["Die Miete", "Geld für Essen, Kleidung, Strom usw.", "Eine Strafe"], a: 1, e: "«das Geld für Ihren Alltag»." },
    { q: "Wohin geht das Geld für die Miete?", qa: "إلى أين يذهب مال الإيجار؟", o: ["Auf sein Konto", "Direkt an den Vermieter", "Zur Krankenkasse"], a: 1, e: "«direkt an den Vermieter»." },
    { q: "Warum ist der Betrag im März kleiner?", qa: "لماذا مبلغ مارس أقل؟", o: ["Strafe", "Einkommen vom Minijob", "Fehler"], a: 1, e: "«Im März hatten Sie Einkommen von Ihrem Minijob»." },
    { q: "Was steht in der Rechtsbehelfsbelehrung?", qa: "ماذا في Rechtsbehelfsbelehrung؟", o: ["Die Adresse vom Arzt", "Wie und bis wann man Widerspruch einlegt", "Die Öffnungszeiten"], a: 1, e: "هذا ما شرحته الموظفة." },
    { q: "Für welche Monate bekommt er Geld? (von … bis …)", qa: "لأي أشهر؟", t: 1, a: ["januar bis dezember", "von januar bis dezember"], s: "Von Januar bis Dezember.", e: "«von Januar bis Dezember»." }
  ]
},
{
  id: "amt15", col: "amt", level: 3, topic: "jobcenter",
  title: "Widerspruch einlegen", title_ar: "تقديم اعتراض",
  setting_ar: "السيد مصطفى يرى أن الجوب سنتر حسب إيجاره بشكل خاطئ. يذهب إلى استشارة اجتماعية ليكتب اعتراضاً.",
  speakers: { A: { name: "Herr Mustafa", role: "مستفيد", g: "m" }, B: { name: "Frau Graf", role: "مستشارة اجتماعية", g: "f" } },
  lines: [
    ["A", "Das Jobcenter zahlt nur 520 Euro Miete, aber meine Miete ist 580 Euro. | Ich glaube, das ist ein Fehler.", "الجوب سنتر يدفع 520 يورو إيجاراً فقط، لكن إيجاري 580 يورو. | أظن أن هذا خطأ."],
    ["B", "Wann haben Sie den Bescheid bekommen?", "متى وصلك القرار؟"],
    ["A", "Vor ungefähr zwei Wochen, hier ist der Umschlag mit dem Datum.", "قبل أسبوعين تقريباً، هذا هو الظرف مع التاريخ."],
    ["B", "Gut, dann haben Sie noch Zeit. | Gegen einen Bescheid können Sie innerhalb eines Monats Widerspruch einlegen.", "جيد، إذن عندك وقت. | يمكنك الاعتراض على القرار خلال شهر واحد."],
    ["A", "Muss ich einen Anwalt nehmen?", "هل يجب أن أوكّل محامياً؟"],
    ["B", "Für den Widerspruch nicht. | Wir schreiben ihn zusammen. | Wichtig sind Ihr Name, die Kunden- oder BG-Nummer, das Datum des Bescheids und Ihre Begründung.", "للاعتراض لا. | سنكتبه معاً. | المهم اسمك، ورقم الزبون أو الأسرة، وتاريخ القرار، وسببك."],
    ["A", "Was schreibe ich als Begründung?", "ماذا أكتب كسبب؟"],
    ["B", "Zum Beispiel: Die Miete wurde falsch berechnet, laut Mietvertrag beträgt sie 580 Euro. | Legen Sie eine Kopie vom Mietvertrag bei.", "مثلاً: الإيجار حُسب بشكل خاطئ، حسب عقد الإيجار هو 580 يورو. | أرفق نسخة من عقد الإيجار."],
    ["A", "Und muss ich den Widerspruch unterschreiben?", "وهل يجب أن أوقّع الاعتراض؟"],
    ["B", "Ja, unbedingt. | Geben Sie ihn persönlich ab und lassen Sie sich den Eingang auf einer Kopie bestätigen.", "نعم، بالتأكيد. | سلّمه شخصياً واطلب ختم الاستلام على نسخة."],
    ["A", "Sehr gut, dann habe ich einen Beweis. | Vielen Dank für Ihre Hilfe.", "ممتاز، هكذا يكون عندي دليل. | شكراً جزيلاً على مساعدتك."]
  ],
  phrases: [
    ["Ich glaube, das ist ein Fehler", "أظن أن هذا خطأ"],
    ["Dann haben Sie noch Zeit", "إذن عندك وقت"],
    ["innerhalb eines Monats Widerspruch einlegen", "الاعتراض خلال شهر"],
    ["Muss ich einen Anwalt nehmen?", "هل أوكّل محامياً؟"],
    ["Wir schreiben ihn zusammen", "سنكتبه معاً"],
    ["Die Miete wurde falsch berechnet", "الإيجار حُسب بشكل خاطئ"],
    ["laut Mietvertrag", "حسب عقد الإيجار"],
    ["den Eingang bestätigen lassen", "طلب تأكيد الاستلام"]
  ],
  vocab: [
    ["der Widerspruch, -sprüche", "الاعتراض"],
    ["der Fehler, -", "الخطأ"],
    ["der Umschlag, -schläge", "الظرف"],
    ["der Anwalt, Anwälte", "المحامي"],
    ["die Begründung, -en", "التعليل / السبب"],
    ["berechnen", "يحسب"],
    ["der Eingang", "الاستلام / الوصول"],
    ["der Beweis, -e", "الدليل"]
  ],
  tip: "الاعتراض (Widerspruch) مجاني ومن حقك. اكتبه كتابياً ووقّعه، وسلّمه قبل نهاية المهلة المذكورة في القرار، واطلب ختم «Eingangsstempel» على نسختك.",
  quiz: [
    { q: "Was ist das Problem?", qa: "ما المشكلة؟", o: ["Er hat kein Geld bekommen", "Das Jobcenter zahlt zu wenig Miete", "Er hat keine Wohnung"], a: 1, e: "520 statt 580 Euro." },
    { q: "Wie lange hat man Zeit für einen Widerspruch?", qa: "كم المهلة للاعتراض؟", o: ["Eine Woche", "Einen Monat", "Ein Jahr"], a: 1, e: "«innerhalb eines Monats»." },
    { q: "Was soll er beilegen?", qa: "ماذا يرفق؟", o: ["Ein Foto", "Eine Kopie vom Mietvertrag", "Seinen Pass"], a: 1, e: "«Legen Sie eine Kopie vom Mietvertrag bei»." },
    { q: "Warum soll er sich den Eingang bestätigen lassen?", qa: "لماذا تأكيد الاستلام؟", o: ["Für die Bank", "Damit er einen Beweis hat", "Weil es Pflicht ist"], a: 1, e: "«dann habe ich einen Beweis»." },
    { q: "Wie hoch ist seine Miete laut Mietvertrag?", qa: "كم إيجاره حسب العقد؟", t: 1, a: ["580", "580 euro", "fünfhundertachtzig"], s: "580 Euro.", e: "«laut Mietvertrag beträgt sie 580 Euro»." }
  ]
},
{
  id: "amt16", col: "amt", level: 2, topic: "jobcenter",
  title: "Erstausstattung für die Wohnung", title_ar: "التجهيز الأول للشقة",
  setting_ar: "عائلة حسين انتقلت من سكن اللاجئين إلى أول شقة. ليس عندهم أثاث. تسأل السيدة حسين في الجوب سنتر.",
  speakers: { A: { name: "Frau Hussein", role: "مستفيدة", g: "f" }, B: { name: "Herr Schulte", role: "موظف قسم المساعدات المالية", g: "m" } },
  lines: [
    ["A", "Wir sind gerade aus der Unterkunft in unsere erste eigene Wohnung gezogen. | Wir haben keine Möbel, nicht einmal Betten.", "انتقلنا للتو من سكن اللاجئين إلى أول شقة خاصة بنا. | ليس عندنا أثاث، ولا حتى أسرّة."],
    ["B", "Dann können Sie einen Antrag auf Erstausstattung für die Wohnung stellen.", "إذن يمكنك تقديم طلب «التجهيز الأول» للشقة."],
    ["A", "Was gehört dazu?", "ماذا يشمل ذلك؟"],
    ["B", "Zum Beispiel Betten, ein Tisch, Stühle, ein Schrank, Küchengeräte wie Herd oder Kühlschrank, wenn sie fehlen.", "مثلاً الأسرّة، طاولة، كراسٍ، خزانة، وأجهزة المطبخ كالموقد أو الثلاجة إن لم تكن موجودة."],
    ["A", "Muss ich vorher alles kaufen und dann die Rechnungen bringen?", "هل يجب أن أشتري كل شيء أولاً ثم أحضر الفواتير؟"],
    ["B", "Nein, bitte nicht vorher kaufen! | Erst stellen Sie den Antrag, dann prüfen wir und Sie bekommen einen Bescheid.", "لا، من فضلك لا تشتري قبل ذلك! | أولاً تقدّمين الطلب، ثم نتحقق وتحصلين على قرار."],
    ["A", "Kommt dann jemand in die Wohnung?", "هل يأتي أحد إلى الشقة؟"],
    ["B", "Manchmal macht ein Kollege einen Hausbesuch, um zu sehen, was fehlt. | Das ist ganz normal.", "أحياناً يقوم زميل بزيارة منزلية ليرى ما الناقص. | هذا طبيعي تماماً."],
    ["A", "Und bis dahin? | Die Kinder schlafen auf dem Boden.", "وحتى ذلك الحين؟ | الأطفال ينامون على الأرض."],
    ["B", "Fragen Sie auch im Sozialkaufhaus oder bei der Kleiderkammer nach. | Dort gibt es gebrauchte Möbel sehr günstig.", "اسألي أيضاً في المتجر الاجتماعي أو في مخزن الملابس الخيري. | هناك أثاث مستعمل رخيص جداً."],
    ["A", "Danke, das mache ich gleich morgen.", "شكراً، سأفعل ذلك غداً مباشرة."]
  ],
  phrases: [
    ["in unsere erste eigene Wohnung gezogen", "انتقلنا إلى أول شقة خاصة بنا"],
    ["nicht einmal Betten", "ولا حتى أسرّة"],
    ["Was gehört dazu?", "ماذا يشمل ذلك؟"],
    ["Bitte nicht vorher kaufen!", "من فضلك لا تشتري قبل ذلك!"],
    ["einen Hausbesuch machen", "القيام بزيارة منزلية"],
    ["um zu sehen, was fehlt", "ليرى ما الناقص"],
    ["bis dahin", "حتى ذلك الحين"],
    ["gebrauchte Möbel sehr günstig", "أثاث مستعمل رخيص جداً"]
  ],
  vocab: [
    ["die Unterkunft, -künfte", "السكن (الجماعي)"],
    ["die Möbel (Pl.)", "الأثاث"],
    ["der Schrank, Schränke", "الخزانة"],
    ["der Herd, -e", "الموقد / الطباخ"],
    ["der Kühlschrank", "الثلاجة"],
    ["der Hausbesuch, -e", "الزيارة المنزلية"],
    ["das Sozialkaufhaus", "المتجر الاجتماعي (بأسعار رخيصة)"],
    ["gebraucht", "مستعمل"]
  ],
  tip: "القاعدة المهمة: لا تشترِ قبل الحصول على القرار، وإلا قد لا تُعوَّض. أولاً «Antrag»، ثم «Bescheid»، ثم الشراء.",
  quiz: [
    { q: "Was fehlt der Familie?", qa: "ماذا ينقص العائلة؟", o: ["Kleidung", "Möbel", "Ein Auto"], a: 1, e: "«Wir haben keine Möbel»." },
    { q: "Soll sie vorher kaufen?", qa: "هل تشتري قبل ذلك؟", o: ["Ja", "Nein, erst Antrag stellen", "Egal"], a: 1, e: "«bitte nicht vorher kaufen!»" },
    { q: "Warum kommt vielleicht jemand in die Wohnung?", qa: "لماذا قد يأتي أحد؟", o: ["Zur Kontrolle der Sauberkeit", "Um zu sehen, was fehlt", "Zum Kaffee"], a: 1, e: "«um zu sehen, was fehlt»." },
    { q: "Wo gibt es günstige gebrauchte Möbel?", qa: "أين أثاث مستعمل رخيص؟", o: ["Im Sozialkaufhaus", "Im Rathaus", "Beim Arzt"], a: 0, e: "«im Sozialkaufhaus»." },
    { q: "Wo schlafen die Kinder im Moment? (auf dem …)", qa: "أين ينام الأطفال الآن؟", t: 1, a: ["boden", "auf dem boden"], s: "Auf dem Boden.", e: "der Boden = الأرض." }
  ]
},
{
  id: "amt17", col: "amt", level: 2, topic: "sozial",
  title: "Bildung und Teilhabe: Klassenfahrt", title_ar: "التعليم والمشاركة: رحلة مدرسية",
  setting_ar: "ابن السيد رامي سيذهب في رحلة مدرسية تكلّف 180 يورو. يسأل في المكتب عن مساعدة «التعليم والمشاركة».",
  speakers: { A: { name: "Herr Rami", role: "أب", g: "m" }, B: { name: "Frau Kühn", role: "موظفة قسم التعليم والمشاركة", g: "f" } },
  lines: [
    ["A", "Mein Sohn fährt im Mai mit der Klasse für fünf Tage an die Nordsee. | Die Fahrt kostet 180 Euro. | Bekomme ich dafür Hilfe?", "ابني سيسافر في مايو مع صفه لخمسة أيام إلى بحر الشمال. | الرحلة تكلّف 180 يورو. | هل أحصل على مساعدة لذلك؟"],
    ["B", "Ja, über das Bildungs- und Teilhabepaket. | Bekommen Sie Grundsicherungsgeld, Wohngeld oder Kinderzuschlag?", "نعم، عبر حزمة التعليم والمشاركة. | هل تحصل على Grundsicherungsgeld أو Wohngeld أو Kinderzuschlag؟"],
    ["A", "Wir bekommen Wohngeld.", "نحن نحصل على Wohngeld."],
    ["B", "Dann ist die Klassenfahrt möglich. | Ich brauche eine Bestätigung der Schule mit den Kosten und Ihren aktuellen Wohngeldbescheid.", "إذن الرحلة المدرسية ممكنة. | أحتاج تأكيداً من المدرسة مع التكاليف، وقرار Wohngeld الحالي."],
    ["A", "Muss ich das Geld erst selbst bezahlen?", "هل يجب أن أدفع المال بنفسي أولاً؟"],
    ["B", "Nein, meistens überweisen wir direkt an die Schule. | Geben Sie den Antrag deshalb früh genug ab.", "لا، غالباً نحوّل مباشرة إلى المدرسة. | لذلك سلّم الطلب مبكراً بما يكفي."],
    ["A", "Gibt es noch andere Leistungen aus dem Paket?", "هل هناك خدمات أخرى من الحزمة؟"],
    ["B", "Ja, zum Beispiel Geld für Schulbedarf, Mittagessen in der Schule, Nachhilfe und einen Zuschuss für den Sportverein.", "نعم، مثلاً مال للأدوات المدرسية، وغداء في المدرسة، ودروس تقوية، ودعم لنادي الرياضة."],
    ["A", "Sportverein? | Mein Sohn möchte so gern Fußball spielen!", "نادي الرياضة؟ | ابني يريد كثيراً أن يلعب كرة القدم!"],
    ["B", "Dafür gibt es einen monatlichen Betrag für die Mitgliedschaft. | Lassen Sie sich vom Verein eine Bestätigung geben.", "لذلك يوجد مبلغ شهري للاشتراك. | اطلب من النادي تأكيداً."],
    ["A", "Das ist wunderbar, danke!", "هذا رائع، شكراً!"]
  ],
  phrases: [
    ["mit der Klasse an die Nordsee", "مع الصف إلى بحر الشمال"],
    ["Bekomme ich dafür Hilfe?", "هل أحصل على مساعدة لذلك؟"],
    ["über das Bildungs- und Teilhabepaket", "عبر حزمة التعليم والمشاركة"],
    ["eine Bestätigung der Schule mit den Kosten", "تأكيد من المدرسة مع التكاليف"],
    ["direkt an die Schule überweisen", "التحويل مباشرة إلى المدرسة"],
    ["früh genug", "مبكراً بما يكفي"],
    ["einen Zuschuss für den Sportverein", "دعم لنادي الرياضة"],
    ["Lassen Sie sich eine Bestätigung geben", "اطلب تأكيداً"]
  ],
  vocab: [
    ["die Klassenfahrt, -en", "الرحلة المدرسية"],
    ["die Teilhabe", "المشاركة (الاجتماعية)"],
    ["der Schulbedarf", "الأدوات المدرسية"],
    ["die Nachhilfe", "دروس التقوية"],
    ["der Sportverein, -e", "النادي الرياضي"],
    ["die Mitgliedschaft", "العضوية / الاشتراك"],
    ["das Wohngeld", "دعم الإيجار"]
  ],
  tip: "حزمة «Bildung und Teilhabe» (BuT) متاحة لأطفال العائلات التي تحصل على Grundsicherungsgeld أو Wohngeld أو Kinderzuschlag. أين تقدّم الطلب يختلف حسب المدينة، اسأل في البلدية أو الجوب سنتر.",
  quiz: [
    { q: "Wohin fährt der Sohn?", qa: "إلى أين يسافر الابن؟", o: ["In die Berge", "An die Nordsee", "Nach Berlin"], a: 1, e: "«an die Nordsee»." },
    { q: "Welche Leistung bekommt die Familie?", qa: "أي مساعدة تحصل عليها العائلة؟", o: ["Grundsicherungsgeld", "Wohngeld", "Keine"], a: 1, e: "«Wir bekommen Wohngeld»." },
    { q: "An wen wird meistens überwiesen?", qa: "لمن يُحوَّل المال غالباً؟", o: ["An den Vater", "An die Schule", "An den Lehrer privat"], a: 1, e: "«direkt an die Schule»." },
    { q: "Was gehört NICHT zum Paket?", qa: "ما الذي لا ينتمي للحزمة؟", o: ["Nachhilfe", "Mittagessen", "Urlaub der Familie"], a: 2, e: "الحزمة للأطفال: مدرسة، غداء، تقوية، نادي." },
    { q: "Wie viel kostet die Klassenfahrt?", qa: "كم تكلّف الرحلة؟", t: 1, a: ["180", "180 euro", "hundertachtzig"], s: "180 Euro.", e: "«Die Fahrt kostet 180 Euro»." }
  ]
},
{
  id: "amt18", col: "amt", level: 2, topic: "jobcenter",
  title: "Urlaub: Ortsabwesenheit melden", title_ar: "العطلة: الإبلاغ عن الغياب عن مكان الإقامة",
  setting_ar: "السيد فادي يريد أن يزور أخاه في هامبورغ لأسبوعين. يسأل موظف التوظيف إن كان ذلك ممكناً.",
  speakers: { A: { name: "Herr Fadi", role: "مستفيد", g: "m" }, B: { name: "Herr Peters", role: "موظف توظيف", g: "m" } },
  lines: [
    ["A", "Herr Peters, mein Bruder heiratet im August in Hamburg. | Ich möchte zwei Wochen dort bleiben. | Darf ich das?", "سيد بيترز، أخي سيتزوج في أغسطس في هامبورغ. | أريد أن أبقى هناك أسبوعين. | هل يُسمح لي بذلك؟"],
    ["B", "Herzlichen Glückwunsch an Ihren Bruder! | Grundsätzlich ja, aber Sie müssen die Ortsabwesenheit vorher beantragen.", "تهانينا لأخيك! | من حيث المبدأ نعم، لكن يجب أن تطلب الإذن بالغياب مسبقاً."],
    ["A", "Was heißt Ortsabwesenheit genau?", "ماذا تعني Ortsabwesenheit بالضبط؟"],
    ["B", "Wenn Sie nicht an Ihrem Wohnort sind und wir Sie nicht erreichen können. | Sie müssen ja normalerweise für Termine und Stellenangebote erreichbar sein.", "عندما لا تكون في مكان سكنك ولا نستطيع الوصول إليك. | فأنت عادة يجب أن تكون متاحاً للمواعيد وعروض العمل."],
    ["A", "Wie lange vorher muss ich das sagen?", "قبل كم من الوقت يجب أن أقول ذلك؟"],
    ["B", "So früh wie möglich, am besten ein paar Wochen vorher. | Schreiben Sie die genauen Daten auf: von wann bis wann.", "في أقرب وقت ممكن، الأفضل قبل بضعة أسابيع. | اكتب التواريخ بالضبط: من متى إلى متى."],
    ["A", "Vom 3. bis zum 17. August.", "من 3 إلى 17 أغسطس."],
    ["B", "Gut. | Haben Sie in dieser Zeit einen Termin oder eine Maßnahme?", "جيد. | هل عندك في هذه الفترة موعد أو إجراء؟"],
    ["A", "Nein, mein Kurs hat Sommerpause.", "لا، دورتي في عطلة صيفية."],
    ["B", "Perfekt. | Dann spricht nichts dagegen. | Sie bekommen die Zustimmung schriftlich.", "ممتاز. | إذن لا يوجد ما يمنع. | ستحصل على الموافقة مكتوبة."],
    ["A", "Danke! | Ohne Zustimmung fahre ich auch nicht.", "شكراً! | دون موافقة لن أسافر."]
  ],
  phrases: [
    ["mein Bruder heiratet", "أخي سيتزوج"],
    ["Darf ich das?", "هل يُسمح لي بذلك؟"],
    ["Grundsätzlich ja", "من حيث المبدأ نعم"],
    ["die Ortsabwesenheit vorher beantragen", "طلب الإذن بالغياب مسبقاً"],
    ["für Termine erreichbar sein", "أن يكون متاحاً للمواعيد"],
    ["So früh wie möglich", "في أقرب وقت ممكن"],
    ["von wann bis wann", "من متى إلى متى"],
    ["Dann spricht nichts dagegen", "إذن لا يوجد ما يمنع"]
  ],
  vocab: [
    ["heiraten", "يتزوج"],
    ["die Ortsabwesenheit", "الغياب عن مكان الإقامة"],
    ["der Wohnort", "مكان السكن"],
    ["erreichbar", "يمكن الوصول إليه / متاح"],
    ["die Sommerpause", "العطلة الصيفية"],
    ["die Zustimmung", "الموافقة"]
  ],
  tip: "قبل أي سفر خارج منطقتك وأنت تحصل على المساعدة، اطلب الموافقة مسبقاً وكتابياً. السفر دون موافقة قد يسبب مشاكل في المساعدة.",
  quiz: [
    { q: "Warum will Herr Fadi nach Hamburg?", qa: "لماذا يريد الذهاب إلى هامبورغ؟", o: ["Für einen Job", "Die Hochzeit seines Bruders", "Zum Arzt"], a: 1, e: "«mein Bruder heiratet»." },
    { q: "Was muss er vorher tun?", qa: "ماذا يفعل مسبقاً؟", o: ["Nichts", "Die Ortsabwesenheit beantragen", "Ein Ticket schicken"], a: 1, e: "«vorher beantragen»." },
    { q: "Warum ist die Zeit kein Problem?", qa: "لماذا لا مشكلة في التوقيت؟", o: ["Er ist krank", "Sein Kurs hat Sommerpause", "Er hat Arbeit"], a: 1, e: "«mein Kurs hat Sommerpause»." },
    { q: "Was bedeutet „erreichbar“?", qa: "ما معنى erreichbar؟", o: ["يمكن التواصل معه", "غني", "مشغول"], a: 0, e: "erreichen = يصل إلى." },
    { q: "Wie lange will er in Hamburg bleiben?", qa: "كم يريد أن يبقى؟", t: 1, a: ["zwei wochen", "2 wochen"], s: "Zwei Wochen.", e: "«zwei Wochen dort bleiben»." }
  ]
},
{
  id: "amt19", col: "amt", level: 2, topic: "jobcenter",
  title: "Ein Stellenangebot vom Jobcenter", title_ar: "عرض عمل من الجوب سنتر",
  setting_ar: "وصل السيد سليم عرض عمل (Vermittlungsvorschlag) كعامل مستودع بنظام الورديات. عنده أسئلة.",
  speakers: { A: { name: "Herr Salim", role: "مستفيد", g: "m" }, B: { name: "Frau Schmitz", role: "موظفة توظيف", g: "f" } },
  lines: [
    ["A", "Frau Schmitz, ich habe einen Vermittlungsvorschlag bekommen, Lagerhelfer im Schichtdienst. | Muss ich mich da bewerben?", "سيدة شميتس، وصلني اقتراح عمل كمساعد مستودع بنظام الورديات. | هل يجب أن أقدّم عليه؟"],
    ["B", "Ja, bitte bewerben Sie sich innerhalb der Frist im Brief. | Und schicken Sie uns die Rückmeldung zurück.", "نعم، من فضلك قدّم خلال المهلة المذكورة في الرسالة. | وأرسل لنا قسيمة الرد."],
    ["A", "Ich habe nur ein Problem: | Die Nachtschicht endet um sechs Uhr, und um diese Zeit fährt kein Bus nach Hause.", "عندي مشكلة واحدة فقط: | الوردية الليلية تنتهي الساعة السادسة، وفي هذا الوقت لا يوجد باص إلى البيت."],
    ["B", "Das ist ein berechtigter Punkt. | Fragen Sie im Gespräch, ob es Fahrgemeinschaften gibt oder ob Sie nur Früh- und Spätschicht machen können.", "هذه نقطة مشروعة. | اسأل في المقابلة إن كانت هناك مشاركة في السيارات أو إن كان يمكنك العمل بالورديتين الصباحية والمسائية فقط."],
    ["A", "Und wenn das nicht geht?", "وإذا لم يكن ذلك ممكناً؟"],
    ["B", "Dann schreiben Sie das auf die Rückmeldung. | Wir können vielleicht auch ein Fahrrad oder Fahrtkosten fördern.", "عندها تكتب ذلك على قسيمة الرد. | ربما نستطيع أيضاً أن ندعم دراجة أو تكاليف المواصلات."],
    ["A", "Wie viel verdient man da ungefähr?", "كم يكسب المرء هناك تقريباً؟"],
    ["B", "Das steht im Angebot nicht genau. | Fragen Sie im Gespräch freundlich nach dem Stundenlohn und den Zuschlägen für Nachtarbeit.", "هذا غير مكتوب بالضبط في العرض. | اسأل في المقابلة بلطف عن الأجر بالساعة والإضافات على العمل الليلي."],
    ["A", "Ist es nicht unhöflich, nach Geld zu fragen?", "أليس من غير اللائق أن أسأل عن المال؟"],
    ["B", "Nein, in Deutschland ist das normal, besonders am Ende des Gesprächs. | Viel Glück!", "لا، في ألمانيا هذا طبيعي، خاصة في نهاية المقابلة. | حظاً موفقاً!"]
  ],
  phrases: [
    ["Muss ich mich da bewerben?", "هل يجب أن أقدّم عليه؟"],
    ["innerhalb der Frist", "خلال المهلة"],
    ["die Rückmeldung zurückschicken", "إعادة إرسال قسيمة الرد"],
    ["Ein berechtigter Punkt", "نقطة مشروعة"],
    ["ob es Fahrgemeinschaften gibt", "إن كانت هناك مشاركة في السيارات"],
    ["Wie viel verdient man da?", "كم يكسب المرء هناك؟"],
    ["nach dem Stundenlohn fragen", "السؤال عن الأجر بالساعة"],
    ["Ist es nicht unhöflich?", "أليس ذلك غير لائق؟"]
  ],
  vocab: [
    ["der Vermittlungsvorschlag", "اقتراح عمل (من الجوب سنتر)"],
    ["der Lagerhelfer, -", "مساعد المستودع"],
    ["der Schichtdienst", "نظام الورديات"],
    ["die Nachtschicht", "الوردية الليلية"],
    ["die Fahrgemeinschaft", "مشاركة السيارة"],
    ["fördern", "يدعم"],
    ["der Stundenlohn", "الأجر بالساعة"],
    ["der Zuschlag, Zuschläge", "الإضافة (على الأجر)"]
  ],
  tip: "إذا كان في عرض العمل مشكلة (مواصلات، أطفال)، لا ترفض بصمت: قدّم واذكر المشكلة واقترح حلاً. السؤال عن الأجر في نهاية المقابلة أمر طبيعي.",
  quiz: [
    { q: "Was für eine Stelle ist das?", qa: "أي وظيفة؟", o: ["Koch", "Lagerhelfer im Schichtdienst", "Busfahrer"], a: 1, e: "«Lagerhelfer im Schichtdienst»." },
    { q: "Was ist das Problem von Herrn Salim?", qa: "ما مشكلته؟", o: ["Er hat keine Lust", "Nach der Nachtschicht fährt kein Bus", "Er ist krank"], a: 1, e: "«um diese Zeit fährt kein Bus»." },
    { q: "Was kann das Jobcenter vielleicht fördern?", qa: "ماذا قد يدعم الجوب سنتر؟", o: ["Ein Auto", "Ein Fahrrad oder Fahrtkosten", "Ein Taxi jeden Tag"], a: 1, e: "«ein Fahrrad oder Fahrtkosten»." },
    { q: "Ist es unhöflich, nach dem Lohn zu fragen?", qa: "هل السؤال عن الأجر غير لائق؟", o: ["Ja", "Nein, das ist normal", "Nur am Anfang"], a: 1, e: "«in Deutschland ist das normal»." },
    { q: "Um wie viel Uhr endet die Nachtschicht?", qa: "متى تنتهي الوردية الليلية؟", t: 1, a: ["sechs", "6", "um sechs", "sechs uhr", "um sechs uhr", "6 uhr"], s: "Um sechs Uhr.", e: "«Die Nachtschicht endet um sechs Uhr»." }
  ]
},
{
  id: "amt20", col: "amt", level: 3, topic: "beratung",
  title: "Anerkennung des ausländischen Abschlusses", title_ar: "معادلة الشهادة الأجنبية",
  setting_ar: "السيد ماهر كان ممرضاً في سوريا. في مركز استشارة الاعتراف بالشهادات يسأل كيف تُعادل شهادته.",
  speakers: { A: { name: "Herr Maher", role: "مستفيد", g: "m" }, B: { name: "Frau Dr. Krause", role: "مستشارة الاعتراف بالشهادات", g: "f" } },
  lines: [
    ["A", "Ich habe in Syrien eine Ausbildung als Krankenpfleger gemacht und acht Jahre gearbeitet. | Kann ich hier in diesem Beruf arbeiten?", "درست التمريض في سوريا وعملت ثماني سنوات. | هل أستطيع العمل في هذه المهنة هنا؟"],
    ["B", "Pflege ist ein reglementierter Beruf. | Das heißt, Sie brauchen eine Anerkennung, bevor Sie als Pflegefachmann arbeiten dürfen.", "التمريض مهنة منظّمة قانونياً. | هذا يعني أنك تحتاج معادلة قبل أن يُسمح لك بالعمل كممرض متخصص."],
    ["A", "Wo stelle ich den Antrag?", "أين أقدّم الطلب؟"],
    ["B", "In NRW ist dafür die Bezirksregierung zuständig. | Ich helfe Ihnen, die richtigen Unterlagen zusammenzustellen.", "في ولاية NRW الجهة المسؤولة هي حكومة المقاطعة الإدارية. | سأساعدك في جمع الأوراق الصحيحة."],
    ["A", "Welche Unterlagen brauche ich?", "ما الأوراق التي أحتاجها؟"],
    ["B", "Ihr Diplom und die Fächerliste, also welche Fächer Sie mit wie vielen Stunden hatten. | Außerdem Arbeitszeugnisse, alles übersetzt von einem vereidigten Übersetzer.", "شهادتك وقائمة المواد، أي ما هي المواد وكم ساعة درستها. | إضافة إلى شهادات الخبرة، وكل ذلك مترجم من مترجم محلّف."],
    ["A", "Und wenn nicht alles gleich ist wie in Deutschland?", "وإذا لم يكن كل شيء مماثلاً لما في ألمانيا؟"],
    ["B", "Dann bekommen Sie einen Bescheid mit den Unterschieden. | Sie können diese durch eine Anpassungsmaßnahme oder eine Kenntnisprüfung ausgleichen.", "عندها تحصل على قرار فيه الفروق. | يمكنك تعويضها بدورة تكميلية أو بامتحان معرفة."],
    ["A", "Brauche ich dafür auch ein bestimmtes Sprachniveau?", "هل أحتاج أيضاً مستوى لغة معيناً؟"],
    ["B", "Für die Pflege wird in der Regel B2 verlangt, oft als Fachsprachprüfung. | Wie gut ist Ihr Deutsch im Moment?", "للتمريض يُطلب عادة B2، غالباً كامتحان لغة مهنية. | ما مستوى ألمانيتك حالياً؟"],
    ["A", "Ich habe B1, und ich lerne weiter. | Bis dahin könnte ich als Pflegehelfer arbeiten, oder?", "عندي B1، وأتابع التعلم. | حتى ذلك الحين يمكنني العمل كمساعد تمريض، أليس كذلك؟"],
    ["B", "Ja, das ist eine sehr gute Idee. | So sammeln Sie Erfahrung und Fachwörter.", "نعم، هذه فكرة جيدة جداً. | هكذا تجمع الخبرة والمصطلحات."]
  ],
  phrases: [
    ["eine Ausbildung als Krankenpfleger", "تدريب/دراسة التمريض"],
    ["ein reglementierter Beruf", "مهنة منظّمة قانونياً"],
    ["Wo stelle ich den Antrag?", "أين أقدّم الطلب؟"],
    ["ist dafür zuständig", "هو المسؤول عن ذلك"],
    ["die richtigen Unterlagen zusammenstellen", "جمع الأوراق الصحيحة"],
    ["von einem vereidigten Übersetzer", "من مترجم محلّف"],
    ["die Unterschiede ausgleichen", "تعويض الفروق"],
    ["in der Regel", "عادة / كقاعدة"]
  ],
  vocab: [
    ["die Anerkennung", "الاعتراف / المعادلة"],
    ["der Abschluss, Abschlüsse", "الشهادة / المؤهل"],
    ["reglementiert", "منظّم قانونياً"],
    ["zuständig", "مسؤول / مختص"],
    ["die Fächerliste", "قائمة المواد الدراسية"],
    ["das Arbeitszeugnis, -se", "شهادة الخبرة"],
    ["vereidigt", "محلّف"],
    ["die Kenntnisprüfung", "امتحان المعرفة"]
  ],
  tip: "موقع «Anerkennung in Deutschland» ومراكز الاستشارة المجانية تساعد في معادلة الشهادات. الجهة المسؤولة تختلف حسب المهنة والولاية.",
  quiz: [
    { q: "Was war Herr Maher in Syrien?", qa: "ماذا كان في سوريا؟", o: ["Arzt", "Krankenpfleger", "Lehrer"], a: 1, e: "«Ausbildung als Krankenpfleger»." },
    { q: "Wer ist in NRW zuständig?", qa: "من المسؤول في NRW؟", o: ["Das Jobcenter", "Die Bezirksregierung", "Die Polizei"], a: 1, e: "«In NRW ist dafür die Bezirksregierung zuständig»." },
    { q: "Welches Sprachniveau wird für die Pflege meistens verlangt?", qa: "أي مستوى لغة يُطلب؟", o: ["A2", "B1", "B2"], a: 2, e: "«in der Regel B2»." },
    { q: "Was kann er bis zur Anerkennung machen?", qa: "ماذا يعمل حتى المعادلة؟", o: ["Nichts", "Als Pflegehelfer arbeiten", "Als Arzt arbeiten"], a: 1, e: "«als Pflegehelfer arbeiten»." },
    { q: "Wie viele Jahre hat er in Syrien gearbeitet?", qa: "كم سنة عمل؟", t: 1, a: ["acht", "8", "acht jahre"], s: "Acht Jahre.", e: "«acht Jahre gearbeitet»." }
  ]
},
{
  id: "amt21", col: "amt", level: 2, topic: "familie",
  title: "Kindergeld beantragen", title_ar: "طلب Kindergeld (مخصّصات الأطفال)",
  setting_ar: "السيدة دعاء أنجبت طفلاً قبل شهر. تتصل بـ«صندوق الأسرة» (Familienkasse) لتسأل عن Kindergeld.",
  speakers: { A: { name: "Frau Doaa", role: "أم", g: "f" }, B: { name: "Herr Lorenz", role: "موظف في Familienkasse", g: "m" } },
  lines: [
    ["A", "Guten Tag, unser Sohn ist vor einem Monat geboren. | Wie beantrage ich Kindergeld?", "نهارك سعيد، ابننا وُلد قبل شهر. | كيف أطلب Kindergeld؟"],
    ["B", "Herzlichen Glückwunsch! | Sie können den Antrag online stellen oder das Formular ausdrucken und per Post schicken.", "تهانينا! | يمكنك تقديم الطلب عبر الإنترنت أو طباعة الاستمارة وإرسالها بالبريد."],
    ["A", "Welche Unterlagen brauche ich?", "ما الأوراق التي أحتاجها؟"],
    ["B", "Die Geburtsurkunde vom Standesamt, die Steuer-ID von Ihnen und von Ihrem Kind und bei Ausländern einen Nachweis über den Aufenthaltstitel.", "شهادة الميلاد من مكتب الأحوال المدنية، والرقم الضريبي لك ولطفلك، وللأجانب إثبات تصريح الإقامة."],
    ["A", "Die Steuer-ID vom Baby? | Hat es schon eine?", "الرقم الضريبي للطفل؟ | هل عنده واحد؟"],
    ["B", "Ja, die bekommt jedes Kind automatisch nach der Anmeldung der Geburt. | Sie kommt per Post vom Bundeszentralamt für Steuern.", "نعم، كل طفل يحصل عليه تلقائياً بعد تسجيل الولادة. | يصل بالبريد من المكتب الاتحادي المركزي للضرائب."],
    ["A", "Ah, ja, so einen Brief haben wir bekommen. | Und wer bekommt das Geld, ich oder mein Mann?", "آه، نعم، وصلتنا رسالة كهذه. | ومن يحصل على المال، أنا أم زوجي؟"],
    ["B", "Nur ein Elternteil bekommt das Kindergeld. | Sie entscheiden das gemeinsam und unterschreiben beide.", "واحد فقط من الوالدين يحصل على Kindergeld. | تقرران ذلك معاً وتوقّعان كلاكما."],
    ["A", "Bekommen wir das Geld auch rückwirkend?", "هل نحصل على المال بأثر رجعي أيضاً؟"],
    ["B", "Ja, für die letzten sechs Monate vor dem Antrag. | Stellen Sie ihn trotzdem bald.", "نعم، لآخر ستة أشهر قبل الطلب. | ومع ذلك قدّميه قريباً."],
    ["A", "Wir bekommen auch Grundsicherungsgeld. | Muss ich das dem Jobcenter sagen?", "نحن نحصل أيضاً على Grundsicherungsgeld. | هل يجب أن أخبر الجوب سنتر؟"],
    ["B", "Ja, bitte. | Das Kindergeld wird dort als Einkommen des Kindes berücksichtigt.", "نعم، من فضلك. | Kindergeld يُحسب هناك كدخل للطفل."]
  ],
  phrases: [
    ["Wie beantrage ich Kindergeld?", "كيف أطلب Kindergeld؟"],
    ["den Antrag online stellen", "تقديم الطلب عبر الإنترنت"],
    ["die Geburtsurkunde vom Standesamt", "شهادة الميلاد من مكتب الأحوال المدنية"],
    ["bekommt jedes Kind automatisch", "كل طفل يحصل عليه تلقائياً"],
    ["Nur ein Elternteil", "واحد فقط من الوالدين"],
    ["Sie entscheiden das gemeinsam", "تقرران ذلك معاً"],
    ["rückwirkend für sechs Monate", "بأثر رجعي لستة أشهر"],
    ["als Einkommen berücksichtigt", "يُحسب كدخل"]
  ],
  vocab: [
    ["das Kindergeld", "مخصصات الأطفال"],
    ["die Familienkasse", "صندوق الأسرة (جهة Kindergeld)"],
    ["die Geburtsurkunde, -n", "شهادة الميلاد"],
    ["das Standesamt", "مكتب الأحوال المدنية"],
    ["die Steuer-ID", "رقم التعريف الضريبي"],
    ["der Elternteil", "أحد الوالدين"],
    ["rückwirkend", "بأثر رجعي"]
  ],
  tip: "Kindergeld يُطلب من Familienkasse (التابعة لوكالة العمل). ابدأ بتسجيل الولادة في Standesamt، ثم انتظر رسالة Steuer-ID للطفل. أخبر الجوب سنتر بكل مبلغ جديد.",
  quiz: [
    { q: "Wer bekommt das Kindergeld?", qa: "من يحصل على Kindergeld؟", o: ["Beide Eltern", "Nur ein Elternteil", "Das Kind direkt"], a: 1, e: "«Nur ein Elternteil»." },
    { q: "Woher kommt die Steuer-ID vom Baby?", qa: "من أين رقم الطفل الضريبي؟", o: ["Vom Krankenhaus", "Automatisch per Post vom Bundeszentralamt für Steuern", "Vom Jobcenter"], a: 1, e: "«Sie kommt per Post vom Bundeszentralamt für Steuern»." },
    { q: "Für wie lange rückwirkend?", qa: "كم بأثر رجعي؟", o: ["Ein Jahr", "Sechs Monate", "Gar nicht"], a: 1, e: "«für die letzten sechs Monate»." },
    { q: "Was bedeutet „Elternteil“?", qa: "ما معنى Elternteil؟", o: ["أحد الوالدين", "الأقارب", "الطفل"], a: 0, e: "die Eltern = الوالدان." },
    { q: "Wo bekommt man die Geburtsurkunde? (beim …)", qa: "أين شهادة الميلاد؟", t: 1, a: ["standesamt", "beim standesamt", "vom standesamt"], s: "Beim Standesamt.", e: "das Standesamt = مكتب الأحوال المدنية." }
  ]
},
{
  id: "amt22", col: "amt", level: 3, topic: "familie",
  title: "Beratung zum Elterngeld", title_ar: "استشارة حول Elterngeld",
  setting_ar: "السيد بشار وزوجته ينتظران مولوداً. يريد أن يأخذ إجازة والدية، ويسأل في مكتب Elterngeld.",
  speakers: { A: { name: "Herr Bashar", role: "أب مستقبلي", g: "m" }, B: { name: "Frau Neubauer", role: "موظفة في مكتب Elterngeld", g: "f" } },
  lines: [
    ["A", "Meine Frau bekommt im Juni unser erstes Kind. | Ich möchte auch Elternzeit nehmen. | Wie funktioniert das mit dem Elterngeld?", "زوجتي ستلد في يونيو طفلنا الأول. | أريد أن آخذ أيضاً إجازة والدية. | كيف يعمل Elterngeld؟"],
    ["B", "Elterngeld ersetzt einen Teil Ihres Einkommens, wenn Sie nach der Geburt weniger oder gar nicht arbeiten.", "Elterngeld يعوّض جزءاً من دخلك إذا عملت بعد الولادة أقل أو لم تعمل أبداً."],
    ["A", "Wie viel ist das ungefähr?", "كم هو تقريباً؟"],
    ["B", "Das hängt von Ihrem Nettoeinkommen vor der Geburt ab. | Ich kann Ihnen keinen genauen Betrag nennen, aber es gibt einen Elterngeldrechner im Internet.", "هذا يتوقف على صافي دخلك قبل الولادة. | لا أستطيع أن أذكر لك مبلغاً دقيقاً، لكن هناك حاسبة Elterngeld على الإنترنت."],
    ["A", "Können meine Frau und ich die Monate aufteilen?", "هل يمكنني أنا وزوجتي تقسيم الأشهر؟"],
    ["B", "Ja, das ist sogar gewollt. | Wenn beide Eltern Elternzeit nehmen, gibt es zusätzliche Partnermonate.", "نعم، بل هذا مرغوب. | إذا أخذ الوالدان كلاهما إجازة والدية، توجد أشهر شراكة إضافية."],
    ["A", "Und Elternzeit beantrage ich bei meinem Arbeitgeber?", "والإجازة الوالدية أطلبها من صاحب العمل؟"],
    ["B", "Genau, Elternzeit beim Arbeitgeber, Elterngeld bei uns. | Die Elternzeit müssen Sie rechtzeitig schriftlich anmelden, meistens sieben Wochen vorher.", "بالضبط، الإجازة الوالدية من صاحب العمل، وElterngeld من عندنا. | يجب أن تطلب الإجازة كتابياً في الوقت المناسب، غالباً قبل سبعة أسابيع."],
    ["A", "Was brauche ich für den Antrag?", "ماذا أحتاج للطلب؟"],
    ["B", "Die Geburtsurkunde, Ihre Gehaltsabrechnungen der letzten zwölf Monate und eine Bescheinigung über die Elternzeit. | Den Antrag stellen Sie nach der Geburt.", "شهادة الميلاد، وكشوف راتبك لآخر اثني عشر شهراً، وشهادة بالإجازة الوالدية. | تقدّم الطلب بعد الولادة."],
    ["A", "Danke, jetzt habe ich einen Plan.", "شكراً، الآن عندي خطة."]
  ],
  phrases: [
    ["Elternzeit nehmen", "أخذ إجازة والدية"],
    ["Wie funktioniert das?", "كيف يعمل ذلك؟"],
    ["ersetzt einen Teil Ihres Einkommens", "يعوّض جزءاً من دخلك"],
    ["Das hängt von … ab", "هذا يتوقف على"],
    ["die Monate aufteilen", "تقسيم الأشهر"],
    ["Das ist sogar gewollt", "بل هذا مرغوب"],
    ["rechtzeitig schriftlich anmelden", "الطلب كتابياً في الوقت المناسب"],
    ["Jetzt habe ich einen Plan", "الآن عندي خطة"]
  ],
  vocab: [
    ["das Elterngeld", "مال الوالدين (تعويض عن الدخل)"],
    ["die Elternzeit", "الإجازة الوالدية"],
    ["ersetzen", "يعوّض / يستبدل"],
    ["das Nettoeinkommen", "صافي الدخل"],
    ["der Rechner, -", "الحاسبة"],
    ["aufteilen", "يقسّم"],
    ["der Partnermonat, -e", "شهر الشراكة"],
    ["die Gehaltsabrechnung, -en", "كشف الراتب"]
  ],
  tip: "لا تخلط: «Elternzeit» = حق في إجازة من العمل (تطلبه من صاحب العمل)، «Elterngeld» = مال (تطلبه من مكتب Elterngeld). القواعد والمبالغ تتغيّر، فاستعمل الحاسبة الرسمية واسأل المكتب.",
  quiz: [
    { q: "Was ersetzt das Elterngeld?", qa: "ماذا يعوّض Elterngeld؟", o: ["Die Miete", "Einen Teil des Einkommens", "Die Kita"], a: 1, e: "«ersetzt einen Teil Ihres Einkommens»." },
    { q: "Wo beantragt man Elternzeit?", qa: "أين تُطلب الإجازة الوالدية؟", o: ["Beim Jobcenter", "Beim Arbeitgeber", "Beim Arzt"], a: 1, e: "«Elternzeit beim Arbeitgeber»." },
    { q: "Was gibt es, wenn beide Eltern Elternzeit nehmen?", qa: "ماذا يوجد إذا أخذها الاثنان؟", o: ["Nichts", "Zusätzliche Partnermonate", "Weniger Geld"], a: 1, e: "«zusätzliche Partnermonate»." },
    { q: "Wann stellt man den Antrag auf Elterngeld?", qa: "متى يُقدَّم طلب Elterngeld؟", o: ["Vor der Schwangerschaft", "Nach der Geburt", "Nach einem Jahr"], a: 1, e: "«Den Antrag stellen Sie nach der Geburt»." },
    { q: "Gehaltsabrechnungen von wie vielen Monaten braucht er?", qa: "كشوف رواتب كم شهراً؟", t: 1, a: ["zwölf", "12", "zwölf monaten", "12 monate", "der letzten zwölf monate"], s: "Der letzten zwölf Monate.", e: "«der letzten zwölf Monate»." }
  ]
},
{
  id: "amt23", col: "amt", level: 2, topic: "sozial",
  title: "Wohngeld beantragen", title_ar: "طلب Wohngeld (دعم الإيجار)",
  setting_ar: "السيد جمال يعمل بدوام كامل لكن راتبه منخفض والإيجار مرتفع. يسأل في مكتب Wohngeld في البلدية.",
  speakers: { A: { name: "Herr Jamal", role: "مُراجع", g: "m" }, B: { name: "Frau Engel", role: "موظفة في مكتب Wohngeld", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ich arbeite Vollzeit, aber nach der Miete bleibt kaum Geld übrig. | Kann ich Wohngeld bekommen?", "نهارك سعيد. | أعمل بدوام كامل، لكن بعد الإيجار لا يبقى تقريباً مال. | هل أستطيع الحصول على Wohngeld؟"],
    ["B", "Das kann gut sein. | Wohngeld ist ein Zuschuss zur Miete für Menschen mit kleinem Einkommen.", "هذا ممكن جداً. | Wohngeld دعم للإيجار للناس ذوي الدخل المنخفض."],
    ["A", "Bekomme ich dann auch Geld vom Jobcenter?", "هل أحصل أيضاً على مال من الجوب سنتر؟"],
    ["B", "Normalerweise entweder Wohngeld oder Grundsicherungsgeld, nicht beides. | Wir prüfen, was für Sie besser passt.", "عادة إما Wohngeld أو Grundsicherungsgeld، لا الاثنان. | سنتحقق أيهما يناسبك أكثر."],
    ["A", "Wie viele Personen zählen? | Ich wohne mit meiner Frau und zwei Kindern.", "كم شخصاً يُحسب؟ | أسكن مع زوجتي وطفلين."],
    ["B", "Alle vier zählen zum Haushalt. | Ich brauche den Mietvertrag, Gehaltsnachweise der letzten Monate und Nachweise über alle Einkommen, auch Kindergeld.", "الأربعة كلهم يُحسبون في الأسرة. | أحتاج عقد الإيجار، وإثباتات الراتب للأشهر الأخيرة، وإثباتات لكل الدخل، حتى Kindergeld."],
    ["A", "Wie lange dauert die Bearbeitung?", "كم تستغرق معالجة الطلب؟"],
    ["B", "Leider oft einige Wochen. | Aber das Wohngeld gilt ab dem Monat, in dem Sie den Antrag stellen.", "للأسف غالباً بضعة أسابيع. | لكن Wohngeld يُحسب ابتداءً من الشهر الذي تقدّم فيه الطلب."],
    ["A", "Dann stelle ich den Antrag am besten heute.", "إذن الأفضل أن أقدّم الطلب اليوم."],
    ["B", "Genau. | Unterschreiben Sie hier, die fehlenden Nachweise schicken Sie nach.", "بالضبط. | وقّع هنا، والإثباتات الناقصة ترسلها لاحقاً."],
    ["A", "Und für wie lange bekomme ich es?", "ولكم من الوقت أحصل عليه؟"],
    ["B", "Meistens für zwölf Monate. | Danach müssen Sie einen neuen Antrag stellen.", "غالباً لاثني عشر شهراً. | بعد ذلك يجب أن تقدّم طلباً جديداً."]
  ],
  phrases: [
    ["Es bleibt kaum Geld übrig", "لا يبقى تقريباً مال"],
    ["Das kann gut sein", "هذا ممكن جداً"],
    ["ein Zuschuss zur Miete", "دعم للإيجار"],
    ["entweder … oder …, nicht beides", "إما … أو …، لا الاثنان"],
    ["Alle vier zählen zum Haushalt", "الأربعة يُحسبون في الأسرة"],
    ["Wie lange dauert die Bearbeitung?", "كم تستغرق المعالجة؟"],
    ["ab dem Monat, in dem Sie den Antrag stellen", "من الشهر الذي تقدّم فيه الطلب"],
    ["die fehlenden Nachweise nachschicken", "إرسال الإثباتات الناقصة لاحقاً"]
  ],
  vocab: [
    ["das Wohngeld", "دعم الإيجار"],
    ["Vollzeit", "دوام كامل"],
    ["übrig bleiben", "يتبقى"],
    ["der Haushalt, -e", "الأسرة / البيت (المعيشة المشتركة)"],
    ["der Gehaltsnachweis, -e", "إثبات الراتب"],
    ["die Bearbeitung", "المعالجة"],
    ["der Nachweis, -e", "الإثبات"]
  ],
  tip: "Wohngeld مخصص لمن يعمل أو يتقاعد بدخل قليل. تقدّمه في البلدية (Wohngeldstelle). الحساب معقد، فاسأل أو استعمل «Wohngeldrechner» الرسمي.",
  quiz: [
    { q: "Arbeitet Herr Jamal?", qa: "هل يعمل السيد جمال؟", o: ["Nein", "Ja, Vollzeit", "Nur am Wochenende"], a: 1, e: "«Ich arbeite Vollzeit»." },
    { q: "Kann man Wohngeld und Grundsicherungsgeld zusammen bekommen?", qa: "هل يمكن الاثنان معاً؟", o: ["Ja, immer", "Normalerweise nicht", "Nur im Winter"], a: 1, e: "«entweder … oder …, nicht beides»." },
    { q: "Ab wann gilt das Wohngeld?", qa: "من متى يُحسب Wohngeld؟", o: ["Ab der Bewilligung", "Ab dem Monat des Antrags", "Ab nächstem Jahr"], a: 1, e: "«ab dem Monat, in dem Sie den Antrag stellen»." },
    { q: "Für wie lange bekommt man es meistens?", qa: "لكم من الوقت؟", o: ["Sechs Monate", "Zwölf Monate", "Für immer"], a: 1, e: "«Meistens für zwölf Monate»." },
    { q: "Wie viele Personen leben im Haushalt?", qa: "كم شخصاً في الأسرة؟", t: 1, a: ["vier", "4", "vier personen"], s: "Vier.", e: "«Alle vier zählen zum Haushalt»." }
  ]
},
{
  id: "amt24", col: "amt", level: 2, topic: "wohnung",
  title: "Wohnberechtigungsschein", title_ar: "شهادة الأحقية في السكن المدعوم (WBS)",
  setting_ar: "السيدة فرح تبحث عن شقة وترى في الإعلانات «WBS erforderlich». تسأل في البلدية.",
  speakers: { A: { name: "Frau Farah", role: "مُراجعة", g: "f" }, B: { name: "Herr Koch", role: "موظف في قسم السكن", g: "m" } },
  lines: [
    ["A", "In vielen Wohnungsanzeigen steht „WBS erforderlich“. | Was ist das?", "في كثير من إعلانات الشقق مكتوب «WBS مطلوب». | ما هذا؟"],
    ["B", "Das ist der Wohnberechtigungsschein. | Damit dürfen Sie in eine geförderte Sozialwohnung ziehen, die günstiger ist.", "هذه شهادة الأحقية في السكن. | بها يُسمح لك أن تسكني في شقة اجتماعية مدعومة، وهي أرخص."],
    ["A", "Wer bekommt so einen Schein?", "من يحصل على هذه الشهادة؟"],
    ["B", "Menschen, deren Einkommen unter einer bestimmten Grenze liegt. | Die Grenze hängt von der Größe des Haushalts ab.", "الناس الذين دخلهم تحت حد معيّن. | الحد يتوقف على حجم الأسرة."],
    ["A", "Ich lebe mit meiner Tochter allein und arbeite in Teilzeit.", "أعيش مع ابنتي وحدنا وأعمل بدوام جزئي."],
    ["B", "Dann haben Sie gute Chancen. | Füllen Sie den Antrag aus und legen Sie Einkommensnachweise vom letzten Jahr bei.", "إذن فرصك جيدة. | املئي الطلب وأرفقي إثباتات الدخل من السنة الماضية."],
    ["A", "Brauche ich auch einen bestimmten Aufenthaltstitel?", "هل أحتاج أيضاً تصريح إقامة معيّناً؟"],
    ["B", "Ja, Sie brauchen einen Aufenthalt, der voraussichtlich länger dauert. | Bringen Sie bitte Ihren Aufenthaltstitel mit.", "نعم، تحتاجين إقامة من المتوقع أن تدوم طويلاً. | أحضري تصريح إقامتك من فضلك."],
    ["A", "Bekomme ich mit dem WBS automatisch eine Wohnung?", "هل أحصل مع WBS على شقة تلقائياً؟"],
    ["B", "Leider nicht. | Sie müssen weiter selbst suchen, aber Sie können sich dann auch auf Sozialwohnungen bewerben.", "للأسف لا. | يجب أن تستمري بالبحث بنفسك، لكن يمكنك عندها التقديم على الشقق الاجتماعية أيضاً."],
    ["A", "Okay, das ist trotzdem eine große Hilfe.", "حسناً، مع ذلك هذه مساعدة كبيرة."]
  ],
  phrases: [
    ["WBS erforderlich", "WBS مطلوب"],
    ["in eine geförderte Sozialwohnung ziehen", "السكن في شقة اجتماعية مدعومة"],
    ["unter einer bestimmten Grenze", "تحت حد معيّن"],
    ["Die Grenze hängt von … ab", "الحد يتوقف على"],
    ["Dann haben Sie gute Chancen", "إذن فرصك جيدة"],
    ["voraussichtlich länger", "من المتوقع أن يدوم طويلاً"],
    ["Bekomme ich automatisch eine Wohnung?", "هل أحصل على شقة تلقائياً؟"],
    ["eine große Hilfe", "مساعدة كبيرة"]
  ],
  vocab: [
    ["der Wohnberechtigungsschein (WBS)", "شهادة الأحقية في السكن المدعوم"],
    ["die Wohnungsanzeige, -n", "إعلان الشقة"],
    ["erforderlich", "مطلوب / ضروري"],
    ["gefördert", "مدعوم"],
    ["die Sozialwohnung, -en", "الشقة الاجتماعية"],
    ["die Grenze, -n", "الحد"],
    ["die Chance, -n", "الفرصة"]
  ],
  tip: "WBS لا يعطيك شقة، لكنه يفتح لك باب الشقق الأرخص. قدّمه في قسم السكن في بلديتك (في فيزل: Stadt Wesel).",
  quiz: [
    { q: "Was ist ein WBS?", qa: "ما هو WBS؟", o: ["Ein Mietvertrag", "Ein Schein für geförderte Wohnungen", "Ein Führerschein"], a: 1, e: "«Damit dürfen Sie in eine geförderte Sozialwohnung ziehen»." },
    { q: "Wovon hängt die Einkommensgrenze ab?", qa: "على ماذا يتوقف حد الدخل؟", o: ["Vom Alter", "Von der Größe des Haushalts", "Von der Nationalität"], a: 1, e: "«hängt von der Größe des Haushalts ab»." },
    { q: "Bekommt man mit WBS automatisch eine Wohnung?", qa: "هل يحصل المرء تلقائياً على شقة؟", o: ["Ja", "Nein", "Nach einer Woche"], a: 1, e: "«Leider nicht»." },
    { q: "Was bedeutet „erforderlich“?", qa: "ما معنى erforderlich؟", o: ["ممنوع", "مطلوب", "مجاني"], a: 1, e: "erforderlich = ضروري." },
    { q: "Mit wem lebt Frau Farah? (mit ihrer …)", qa: "مع من تعيش؟", t: 1, a: ["tochter", "mit ihrer tochter", "ihrer tochter"], s: "Mit ihrer Tochter.", e: "die Tochter = الابنة." }
  ]
},
{
  id: "amt25", col: "amt", level: 2, topic: "sozial",
  title: "Familienversicherung bei der Krankenkasse", title_ar: "التأمين العائلي في شركة التأمين الصحي",
  setting_ar: "زوجة السيد حمدي وصلت إلى ألمانيا عن طريق لمّ الشمل. يسأل في شركة التأمين الصحي كيف يؤمّنها.",
  speakers: { A: { name: "Herr Hamdi", role: "مؤمَّن", g: "m" }, B: { name: "Frau Seidel", role: "موظفة في شركة التأمين الصحي", g: "f" } },
  lines: [
    ["A", "Guten Tag, meine Frau ist letzte Woche über den Familiennachzug nach Deutschland gekommen. | Wie kann ich sie krankenversichern?", "نهارك سعيد، زوجتي وصلت الأسبوع الماضي إلى ألمانيا عن طريق لمّ الشمل. | كيف أستطيع أن أؤمّنها صحياً؟"],
    ["B", "Willkommen in Deutschland an Ihre Frau! | Arbeitet sie oder hat sie ein eigenes Einkommen?", "أهلاً بزوجتك في ألمانيا! | هل تعمل أو لديها دخل خاص؟"],
    ["A", "Nein, im Moment nicht. | Sie macht bald einen Integrationskurs.", "لا، حالياً لا. | ستبدأ قريباً دورة الاندماج."],
    ["B", "Dann kann sie wahrscheinlich kostenlos über Sie familienversichert werden. | Dafür füllen Sie diesen Fragebogen zur Familienversicherung aus.", "إذن يمكنها على الأرجح أن تُؤمَّن مجاناً عن طريقك بالتأمين العائلي. | لذلك املأ استبيان التأمين العائلي هذا."],
    ["A", "Brauchen Sie die Heiratsurkunde?", "هل تحتاجون شهادة الزواج؟"],
    ["B", "Ja, bitte, mit Übersetzung. | Und eine Kopie von ihrem Pass und ihrem Aufenthaltstitel.", "نعم، من فضلك، مع ترجمة. | ونسخة من جواز سفرها وتصريح إقامتها."],
    ["A", "Bekommt sie dann eine eigene Karte?", "هل تحصل على بطاقة خاصة بها؟"],
    ["B", "Ja, eine eigene Gesundheitskarte. | Dafür brauchen wir noch ein Passfoto, das kann sie auch in unserer App hochladen.", "نعم، بطاقة صحية خاصة بها. | لذلك نحتاج صورة شخصية، ويمكنها رفعها عبر تطبيقنا."],
    ["A", "Und wenn sie vorher krank wird?", "وإذا مرضت قبل ذلك؟"],
    ["B", "Dann bekommen Sie von uns eine vorläufige Bescheinigung, die gilt beim Arzt wie die Karte.", "عندها تحصل منا على شهادة مؤقتة، تُقبل عند الطبيب مثل البطاقة."],
    ["A", "Super, vielen Dank für Ihre Hilfe.", "ممتاز، شكراً جزيلاً على مساعدتك."]
  ],
  phrases: [
    ["über den Familiennachzug", "عن طريق لمّ الشمل"],
    ["Wie kann ich sie krankenversichern?", "كيف أؤمّنها صحياً؟"],
    ["ein eigenes Einkommen", "دخل خاص"],
    ["kostenlos familienversichert werden", "التأمين العائلي المجاني"],
    ["mit Übersetzung", "مع ترجمة"],
    ["eine eigene Gesundheitskarte", "بطاقة صحية خاصة"],
    ["in der App hochladen", "الرفع عبر التطبيق"],
    ["eine vorläufige Bescheinigung", "شهادة مؤقتة"]
  ],
  vocab: [
    ["der Familiennachzug", "لمّ الشمل"],
    ["krankenversichern", "يؤمّن صحياً"],
    ["die Familienversicherung", "التأمين العائلي"],
    ["die Heiratsurkunde, -n", "شهادة الزواج"],
    ["die Übersetzung, -en", "الترجمة"],
    ["das Passfoto, -s", "الصورة الشخصية (صورة جواز)"],
    ["vorläufig", "مؤقت"]
  ],
  tip: "في التأمين الصحي الحكومي يمكن تأمين الزوج/الزوجة والأطفال مجاناً إذا لم يكن لديهم دخل أو كان دخلهم قليلاً. الشروط الدقيقة تشرحها شركة التأمين.",
  quiz: [
    { q: "Wie ist die Frau nach Deutschland gekommen?", qa: "كيف جاءت الزوجة؟", o: ["Als Studentin", "Über den Familiennachzug", "Als Touristin"], a: 1, e: "«über den Familiennachzug»." },
    { q: "Was kostet die Familienversicherung wahrscheinlich?", qa: "كم يكلف التأمين العائلي على الأرجح؟", o: ["100 Euro", "Nichts", "Die Hälfte"], a: 1, e: "«kostenlos»." },
    { q: "Was braucht die Krankenkasse?", qa: "ماذا تحتاج شركة التأمين؟", o: ["Heiratsurkunde mit Übersetzung", "Den Führerschein", "Ein Zeugnis"], a: 0, e: "«Ja, bitte, mit Übersetzung»." },
    { q: "Was gilt beim Arzt, bevor die Karte kommt?", qa: "ماذا يُقبل عند الطبيب قبل البطاقة؟", o: ["Nichts", "Eine vorläufige Bescheinigung", "Der Pass"], a: 1, e: "«eine vorläufige Bescheinigung»." },
    { q: "Welchen Kurs macht die Frau bald? (einen …)", qa: "أي دورة ستحضر؟", t: 1, a: ["integrationskurs", "einen integrationskurs"], s: "Einen Integrationskurs.", e: "der Integrationskurs = دورة الاندماج." }
  ]
},
{
  id: "amt26", col: "amt", level: 1, topic: "amt",
  title: "Meldebescheinigung im Bürgerbüro", title_ar: "شهادة السكن في مكتب المواطنين",
  setting_ar: "السيد أيمن يحتاج «شهادة تسجيل السكن» لعمله الجديد. يذهب إلى مكتب المواطنين في فيزل.",
  speakers: { A: { name: "Herr Ayman", role: "مُراجع", g: "m" }, B: { name: "Frau Stein", role: "موظفة مكتب المواطنين", g: "f" } },
  lines: [
    ["A", "Guten Morgen. | Mein neuer Arbeitgeber braucht eine Meldebescheinigung. | Kann ich die hier bekommen?", "صباح الخير. | صاحب العمل الجديد يحتاج شهادة تسجيل سكن. | هل أستطيع الحصول عليها هنا؟"],
    ["B", "Ja, natürlich. | Haben Sie einen Termin?", "نعم، طبعاً. | هل عندك موعد؟"],
    ["A", "Ja, um 10:20 Uhr, über die Online-Terminbuchung.", "نعم، الساعة 10:20، عبر الحجز الإلكتروني."],
    ["B", "Gut, dann sind Sie richtig hier. | Ihren Ausweis oder Pass bitte.", "جيد، إذن أنت في المكان الصحيح. | هويتك أو جوازك من فضلك."],
    ["A", "Hier ist mein Pass, und das ist meine Aufenthaltserlaubnis.", "هذا جوازي، وهذه إقامتي."],
    ["B", "Danke. | Brauchen Sie eine einfache oder eine erweiterte Meldebescheinigung?", "شكراً. | هل تحتاج شهادة بسيطة أم موسّعة؟"],
    ["A", "Was ist der Unterschied?", "ما الفرق؟"],
    ["B", "In der einfachen stehen nur Name und Adresse. | In der erweiterten auch frühere Adressen, Familienstand und so weiter.", "في البسيطة يوجد فقط الاسم والعنوان. | وفي الموسّعة أيضاً العناوين السابقة والحالة الاجتماعية وغيرها."],
    ["A", "Mein Chef hat gesagt, nur für die Adresse. | Dann reicht die einfache, oder?", "مديري قال فقط للعنوان. | إذن تكفي البسيطة، صحيح؟"],
    ["B", "Genau. | Das kostet eine kleine Gebühr. | Zahlen Sie bitte mit Karte am Automaten.", "بالضبط. | هذا يكلف رسماً صغيراً. | ادفع من فضلك بالبطاقة عند الجهاز."],
    ["A", "Kein Problem. | Vielen Dank, das ging schnell!", "لا مشكلة. | شكراً جزيلاً، كان ذلك سريعاً!"]
  ],
  phrases: [
    ["Kann ich die hier bekommen?", "هل أستطيع الحصول عليها هنا؟"],
    ["Haben Sie einen Termin?", "هل عندك موعد؟"],
    ["Dann sind Sie richtig hier", "إذن أنت في المكان الصحيح"],
    ["Ihren Ausweis bitte", "هويتك من فضلك"],
    ["Was ist der Unterschied?", "ما الفرق؟"],
    ["Dann reicht die einfache", "إذن تكفي البسيطة"],
    ["eine kleine Gebühr", "رسم صغير"],
    ["Das ging schnell", "كان ذلك سريعاً"]
  ],
  vocab: [
    ["die Meldebescheinigung", "شهادة تسجيل السكن"],
    ["das Bürgerbüro", "مكتب المواطنين"],
    ["die Terminbuchung", "حجز الموعد"],
    ["die Aufenthaltserlaubnis", "تصريح الإقامة"],
    ["erweitert", "موسّع"],
    ["der Familienstand", "الحالة الاجتماعية"],
    ["die Gebühr, -en", "الرسم"]
  ],
  tip: "كثير من مكاتب المواطنين تعمل بمواعيد إلكترونية فقط. ابحث عن «Terminvergabe Bürgerbüro Wesel». أحضر دائماً الجواز والإقامة.",
  quiz: [
    { q: "Wer braucht die Meldebescheinigung?", qa: "من يحتاج الشهادة؟", o: ["Das Jobcenter", "Sein neuer Arbeitgeber", "Die Schule"], a: 1, e: "«Mein neuer Arbeitgeber braucht eine Meldebescheinigung»." },
    { q: "Was steht in der einfachen Meldebescheinigung?", qa: "ماذا يوجد في البسيطة؟", o: ["Name und Adresse", "Der Lohn", "Die Kinder"], a: 0, e: "«nur Name und Adresse»." },
    { q: "Wie bezahlt er?", qa: "كيف يدفع؟", o: ["Bar am Schalter", "Mit Karte am Automaten", "Gar nicht"], a: 1, e: "«mit Karte am Automaten»." },
    { q: "Was bedeutet „Das ging schnell“?", qa: "ما معنى الجملة؟", o: ["كان ذلك سريعاً", "ذهب بسرعة", "هو مستعجل"], a: 0, e: "تعبير للشكر على السرعة." },
    { q: "Um wie viel Uhr ist sein Termin?", qa: "متى موعده؟", t: 1, a: ["10:20", "10.20", "um 10:20", "10:20 uhr", "um 10:20 uhr"], s: "Um 10:20 Uhr.", e: "«um 10:20 Uhr»." }
  ]
},
{
  id: "amt27", col: "amt", level: 2, topic: "amt",
  title: "Aufenthaltstitel verlängern", title_ar: "تمديد الإقامة",
  setting_ar: "إقامة السيدة سهى تنتهي بعد شهرين. تتصل بدائرة الأجانب في مقاطعة فيزل.",
  speakers: { A: { name: "Frau Suha", role: "مُراجعة", g: "f" }, B: { name: "Herr Bauer", role: "موظف في دائرة الأجانب", g: "m" } },
  lines: [
    ["A", "Guten Tag, meine Aufenthaltserlaubnis läuft in zwei Monaten ab. | Wie kann ich sie verlängern?", "نهارك سعيد، إقامتي تنتهي بعد شهرين. | كيف أستطيع تمديدها؟"],
    ["B", "Gut, dass Sie sich früh melden. | Sie können den Antrag über unser Online-Formular stellen und bekommen dann einen Termin.", "جيد أنك تواصلتِ مبكراً. | يمكنك تقديم الطلب عبر استمارتنا الإلكترونية، ثم تحصلين على موعد."],
    ["A", "Welche Unterlagen soll ich zum Termin mitbringen?", "ما الأوراق التي أحضرها إلى الموعد؟"],
    ["B", "Ihren Pass, ein aktuelles biometrisches Foto, den Mietvertrag und einen Nachweis über Ihren Lebensunterhalt, also Arbeitsvertrag und Lohnabrechnungen oder den Bescheid vom Jobcenter.", "جوازك، وصورة بيومترية حديثة، وعقد الإيجار، وإثباتاً لمصدر معيشتك، أي عقد العمل وكشوف الراتب أو قرار الجوب سنتر."],
    ["A", "Und mein Sprachzertifikat? | Ich habe gerade B1 bestanden.", "وشهادة اللغة؟ | نجحت للتو في B1."],
    ["B", "Ja, bringen Sie das unbedingt mit. | Das kann für Ihre weitere Aufenthaltsperspektive wichtig sein.", "نعم، أحضريها بالتأكيد. | قد تكون مهمة لمستقبل إقامتك."],
    ["A", "Was passiert, wenn der Termin erst nach dem Ablauf ist?", "ماذا يحدث إذا كان الموعد بعد انتهاء الإقامة؟"],
    ["B", "Wenn Sie den Antrag rechtzeitig gestellt haben, bekommen Sie eine Fiktionsbescheinigung. | Damit bleibt Ihr Aufenthalt erst einmal gültig.", "إذا قدّمتِ الطلب في الوقت المناسب، تحصلين على شهادة «فيكتسيون». | بها تبقى إقامتك سارية مؤقتاً."],
    ["A", "Kostet die Verlängerung etwas?", "هل يكلف التمديد شيئاً؟"],
    ["B", "Ja, es gibt eine Gebühr. | Die Höhe sagen wir Ihnen beim Termin. | In manchen Fällen kann sie ermäßigt werden.", "نعم، هناك رسم. | قيمته نخبرك بها في الموعد. | في بعض الحالات يمكن تخفيضه."],
    ["A", "Vielen Dank, dann fülle ich heute das Formular aus.", "شكراً جزيلاً، إذن أملأ الاستمارة اليوم."]
  ],
  phrases: [
    ["läuft in zwei Monaten ab", "تنتهي بعد شهرين"],
    ["Gut, dass Sie sich früh melden", "جيد أنك تواصلتِ مبكراً"],
    ["ein aktuelles biometrisches Foto", "صورة بيومترية حديثة"],
    ["ein Nachweis über Ihren Lebensunterhalt", "إثبات مصدر المعيشة"],
    ["Bringen Sie das unbedingt mit", "أحضريها بالتأكيد"],
    ["nach dem Ablauf", "بعد الانتهاء"],
    ["erst einmal gültig", "سارية مؤقتاً / في الوقت الحالي"],
    ["kann ermäßigt werden", "يمكن تخفيضه"]
  ],
  vocab: [
    ["die Ausländerbehörde", "دائرة الأجانب"],
    ["ablaufen", "ينتهي (صلاحية)"],
    ["verlängern", "يمدّد"],
    ["biometrisch", "بيومتري"],
    ["der Lebensunterhalt", "مصدر المعيشة / تكاليف الحياة"],
    ["die Fiktionsbescheinigung", "شهادة مؤقتة تثبت استمرار الإقامة أثناء الطلب"],
    ["gültig", "ساري المفعول"],
    ["ermäßigt", "مخفّض"]
  ],
  tip: "قدّم طلب التمديد قبل انتهاء الإقامة دائماً. إذا قدّمته في الوقت، تحصل عادة على «Fiktionsbescheinigung». الأوراق المطلوبة قد تختلف حسب نوع الإقامة، فاتبع ما تكتبه دائرة الأجانب.",
  quiz: [
    { q: "Wann läuft die Aufenthaltserlaubnis ab?", qa: "متى تنتهي الإقامة؟", o: ["Morgen", "In zwei Monaten", "In einem Jahr"], a: 1, e: "«in zwei Monaten»." },
    { q: "Was soll sie unbedingt mitbringen?", qa: "ماذا تحضر بالتأكيد؟", o: ["Ihr Zeugnis aus der Schule", "Ihr B1-Zertifikat", "Ein Geschenk"], a: 1, e: "«Ja, bringen Sie das unbedingt mit»." },
    { q: "Was ist eine Fiktionsbescheinigung?", qa: "ما هي Fiktionsbescheinigung؟", o: ["Eine Strafe", "Ein Papier, mit dem der Aufenthalt vorläufig gültig bleibt", "Ein Führerschein"], a: 1, e: "«Damit bleibt Ihr Aufenthalt erst einmal gültig»." },
    { q: "Was bedeutet „ablaufen“ hier?", qa: "ما معنى ablaufen هنا؟", o: ["يركض", "تنتهي صلاحيته", "يتأخر"], a: 1, e: "läuft ab = تنتهي." },
    { q: "Welches Sprachniveau hat sie bestanden?", qa: "أي مستوى لغة نجحت فيه؟", t: 1, a: ["b1", "b 1"], s: "B1", e: "«Ich habe gerade B1 bestanden»." }
  ]
},
{
  id: "amt28", col: "amt", level: 3, topic: "amt",
  title: "Ärger mit der Fiktionsbescheinigung", title_ar: "مشكلة مع شهادة Fiktionsbescheinigung",
  setting_ar: "السيد نزار عنده «Fiktionsbescheinigung»، لكن صاحب العمل الجديد غير متأكد إن كان يُسمح له بالعمل. يذهب إلى دائرة الأجانب.",
  speakers: { A: { name: "Herr Nizar", role: "مُراجع", g: "m" }, B: { name: "Frau Yildiz", role: "موظفة في دائرة الأجانب", g: "f" } },
  lines: [
    ["A", "Ich habe eine Fiktionsbescheinigung, weil meine Verlängerung noch bearbeitet wird. | Mein neuer Arbeitgeber fragt, ob ich damit arbeiten darf.", "عندي Fiktionsbescheinigung لأن طلب التمديد ما زال قيد المعالجة. | صاحب العمل الجديد يسأل إن كان يُسمح لي بالعمل بها."],
    ["B", "Zeigen Sie mir bitte die Bescheinigung. | Hier auf Seite drei steht die Nebenbestimmung: „Erwerbstätigkeit erlaubt“.", "أريني الشهادة من فضلك. | هنا في الصفحة الثالثة يوجد الشرط الإضافي: «العمل مسموح»."],
    ["A", "Ah, das habe ich übersehen. | Kann mein Arbeitgeber das irgendwo prüfen?", "آه، لم أنتبه لذلك. | هل يستطيع صاحب العمل التحقق من ذلك في مكان ما؟"],
    ["B", "Er kann uns auch schriftlich anfragen, wenn Sie einverstanden sind. | Meistens reicht aber eine Kopie dieser Seite.", "يمكنه أيضاً أن يسألنا كتابياً إذا كنت موافقاً. | لكن غالباً تكفي نسخة من هذه الصفحة."],
    ["A", "Wie lange dauert die Bearbeitung meiner Verlängerung noch? | Ich warte schon vier Monate.", "كم ستستغرق معالجة طلب التمديد بعد؟ | أنا أنتظر منذ أربعة أشهر."],
    ["B", "Ich verstehe, dass das frustrierend ist. | Im Moment haben wir sehr viele Anträge. | Ich schaue in Ihre Akte.", "أفهم أن هذا محبط. | حالياً عندنا طلبات كثيرة جداً. | سأنظر في ملفك."],
    ["B", "Es fehlt noch der aktuelle Nachweis Ihrer Krankenversicherung.", "ما زال ينقص إثبات حديث لتأمينك الصحي."],
    ["A", "Das hat mir niemand gesagt! | Ich kann ihn morgen bringen.", "لم يقل لي أحد ذلك! | أستطيع إحضاره غداً."],
    ["B", "Es tut mir leid, dass die Information nicht angekommen ist. | Laden Sie ihn am besten im Portal hoch, dann geht es schneller.", "آسفة لأن المعلومة لم تصلك. | الأفضل أن ترفعه عبر البوابة الإلكترونية، فيكون ذلك أسرع."],
    ["A", "Und wenn die Fiktionsbescheinigung abläuft, bevor alles fertig ist?", "وإذا انتهت الشهادة قبل أن يكتمل كل شيء؟"],
    ["B", "Dann melden Sie sich bitte vor Ablauf, und wir verlängern sie. | Sie bleiben in dieser Zeit nicht ohne Papiere.", "عندها تواصل معنا قبل انتهائها، ونحن نمددها. | لن تبقى في هذه الفترة دون أوراق."]
  ],
  phrases: [
    ["wird noch bearbeitet", "ما زال قيد المعالجة"],
    ["ob ich damit arbeiten darf", "إن كان يُسمح لي بالعمل بها"],
    ["Erwerbstätigkeit erlaubt", "العمل مسموح"],
    ["Das habe ich übersehen", "لم أنتبه لذلك"],
    ["Ich verstehe, dass das frustrierend ist", "أفهم أن هذا محبط"],
    ["Ich schaue in Ihre Akte", "سأنظر في ملفك"],
    ["Das hat mir niemand gesagt!", "لم يقل لي أحد ذلك!"],
    ["im Portal hochladen", "الرفع عبر البوابة الإلكترونية"],
    ["vor Ablauf melden", "التواصل قبل الانتهاء"]
  ],
  vocab: [
    ["die Nebenbestimmung, -en", "الشرط الإضافي (في الإقامة)"],
    ["die Erwerbstätigkeit", "العمل المأجور"],
    ["übersehen", "لم ينتبه / أغفل"],
    ["anfragen", "يستفسر / يطلب معلومات"],
    ["frustrierend", "محبط"],
    ["die Akte, -n", "الملف"],
    ["die Krankenversicherung", "التأمين الصحي"]
  ],
  tip: "اقرأ دائماً «Nebenbestimmungen» في الإقامة أو الشهادة: هناك مكتوب إن كان العمل مسموحاً. إذا كنت غاضباً، قل ذلك بهدوء: «Ich bin etwas frustriert, weil …».",
  quiz: [
    { q: "Was fragt der Arbeitgeber?", qa: "ماذا يسأل صاحب العمل؟", o: ["Wo Herr Nizar wohnt", "Ob er mit der Bescheinigung arbeiten darf", "Wie alt er ist"], a: 1, e: "«ob ich damit arbeiten darf»." },
    { q: "Was steht auf Seite drei?", qa: "ماذا في الصفحة الثالثة؟", o: ["„Arbeit verboten“", "„Erwerbstätigkeit erlaubt“", "Nichts"], a: 1, e: "النص المذكور." },
    { q: "Was fehlt noch in der Akte?", qa: "ماذا ينقص في الملف؟", o: ["Ein Foto", "Der Nachweis der Krankenversicherung", "Der Pass"], a: 1, e: "«der aktuelle Nachweis Ihrer Krankenversicherung»." },
    { q: "Was soll er tun, bevor die Bescheinigung abläuft?", qa: "ماذا يفعل قبل انتهائها؟", o: ["Nichts", "Sich melden", "Ausreisen"], a: 1, e: "«melden Sie sich bitte vor Ablauf»." },
    { q: "Wie lange wartet er schon?", qa: "منذ متى ينتظر؟", t: 1, a: ["vier monate", "4 monate", "seit vier monaten"], s: "Vier Monate.", e: "«Ich warte schon vier Monate»." }
  ]
},
{
  id: "amt29", col: "amt", level: 3, topic: "amt",
  title: "Beratung zur Einbürgerung", title_ar: "استشارة حول التجنّس",
  setting_ar: "السيد سامر يعيش في ألمانيا منذ سنوات ويفكّر في الحصول على الجنسية. يسأل في قسم التجنّس.",
  speakers: { A: { name: "Herr Samer", role: "مُراجع", g: "m" }, B: { name: "Herr Dr. Fuchs", role: "موظف في قسم التجنّس", g: "m" } },
  lines: [
    ["A", "Guten Tag. | Ich möchte mich über die Einbürgerung informieren. | Welche Voraussetzungen gibt es?", "نهارك سعيد. | أريد أن أستعلم عن التجنّس. | ما هي الشروط؟"],
    ["B", "Gern. | Grundsätzlich müssen Sie seit einer bestimmten Zeit rechtmäßig in Deutschland leben, in der Regel fünf Jahre.", "بكل سرور. | من حيث المبدأ يجب أن تعيش في ألمانيا بشكل قانوني منذ فترة معيّنة، عادة خمس سنوات."],
    ["A", "Ich bin seit sechs Jahren hier. | Was noch?", "أنا هنا منذ ست سنوات. | وماذا أيضاً؟"],
    ["B", "Sie brauchen Deutschkenntnisse auf B1-Niveau und den bestandenen Einbürgerungstest. | Außerdem müssen Sie Ihren Lebensunterhalt grundsätzlich selbst sichern.", "تحتاج معرفة بالألمانية بمستوى B1 والنجاح في اختبار التجنّس. | إضافة إلى ذلك يجب أن تؤمّن مصدر معيشتك بنفسك من حيث المبدأ."],
    ["A", "Ich arbeite Vollzeit als Fahrer. | Den Einbürgerungstest habe ich noch nicht gemacht.", "أعمل بدوام كامل كسائق. | اختبار التجنّس لم أعمله بعد."],
    ["B", "Den können Sie bei der Volkshochschule machen. | Es sind Fragen zu Politik, Geschichte und Gesellschaft. | Im Internet gibt es einen Übungstest.", "يمكنك عمله في مدرسة تعليم الكبار (VHS). | هي أسئلة عن السياسة والتاريخ والمجتمع. | على الإنترنت يوجد اختبار للتمرّن."],
    ["A", "Muss ich meine syrische Staatsangehörigkeit abgeben?", "هل يجب أن أتخلّى عن الجنسية السورية؟"],
    ["B", "Nach dem aktuellen Recht ist eine doppelte Staatsangehörigkeit grundsätzlich möglich. | Die Details prüfen wir aber im Einzelfall.", "حسب القانون الحالي، الجنسية المزدوجة ممكنة من حيث المبدأ. | لكن التفاصيل نتحقق منها في كل حالة على حدة."],
    ["A", "Wie lange dauert das Verfahren?", "كم يستغرق الإجراء؟"],
    ["B", "Leider oft mehrere Monate oder länger. | Stellen Sie den Antrag am besten online, wenn Sie alle Unterlagen zusammenhaben.", "للأسف غالباً عدة أشهر أو أكثر. | الأفضل أن تقدّم الطلب إلكترونياً عندما تكون كل الأوراق جاهزة."],
    ["A", "Danke, dann melde ich mich zuerst für den Test an.", "شكراً، إذن أسجّل أولاً في الاختبار."]
  ],
  phrases: [
    ["sich über die Einbürgerung informieren", "الاستعلام عن التجنّس"],
    ["Welche Voraussetzungen gibt es?", "ما هي الشروط؟"],
    ["rechtmäßig in Deutschland leben", "العيش في ألمانيا بشكل قانوني"],
    ["den Lebensunterhalt selbst sichern", "تأمين المعيشة ذاتياً"],
    ["bei der Volkshochschule", "في مدرسة تعليم الكبار"],
    ["die Staatsangehörigkeit abgeben", "التخلي عن الجنسية"],
    ["im Einzelfall prüfen", "التحقق في كل حالة على حدة"],
    ["wenn Sie alle Unterlagen zusammenhaben", "عندما تكون كل الأوراق جاهزة"]
  ],
  vocab: [
    ["die Einbürgerung", "التجنّس"],
    ["die Voraussetzung, -en", "الشرط"],
    ["rechtmäßig", "قانوني / شرعي"],
    ["der Einbürgerungstest", "اختبار التجنّس"],
    ["die Volkshochschule (VHS)", "مدرسة تعليم الكبار"],
    ["die Staatsangehörigkeit", "الجنسية"],
    ["doppelt", "مزدوج"],
    ["das Verfahren, -", "الإجراء"]
  ],
  tip: "قوانين التجنّس تغيّرت في السنوات الأخيرة. ما في الحوار هو الوضع العام، لكن تحقّق دائماً من الشروط الحالية في قسم التجنّس في مقاطعتك أو على الموقع الرسمي.",
  quiz: [
    { q: "Wie lange lebt Herr Samer in Deutschland?", qa: "منذ متى يعيش في ألمانيا؟", o: ["Drei Jahre", "Sechs Jahre", "Zehn Jahre"], a: 1, e: "«seit sechs Jahren»." },
    { q: "Welches Sprachniveau braucht man?", qa: "أي مستوى لغة؟", o: ["A2", "B1", "C1"], a: 1, e: "«auf B1-Niveau»." },
    { q: "Wo kann man den Einbürgerungstest machen?", qa: "أين الاختبار؟", o: ["Im Jobcenter", "Bei der Volkshochschule", "Beim Arzt"], a: 1, e: "«bei der Volkshochschule»." },
    { q: "Ist eine doppelte Staatsangehörigkeit möglich?", qa: "هل الجنسية المزدوجة ممكنة؟", o: ["Nein, nie", "Grundsätzlich ja", "Nur für Kinder"], a: 1, e: "«grundsätzlich möglich»." },
    { q: "Als was arbeitet er? (als …)", qa: "بماذا يعمل؟", t: 1, a: ["fahrer", "als fahrer"], s: "Als Fahrer.", e: "«Ich arbeite Vollzeit als Fahrer»." }
  ]
},
{
  id: "amt30", col: "amt", level: 1, topic: "beratung",
  title: "Hilfe bei Briefen in der Migrationsberatung", title_ar: "المساعدة في الرسائل في استشارة المهاجرين",
  setting_ar: "السيدة غادة وصلتها رسائل كثيرة ولا تعرف أيها مهم. تذهب إلى استشارة المهاجرين.",
  speakers: { A: { name: "Frau Ghada", role: "مُراجعة", g: "f" }, B: { name: "Herr Ahmadi", role: "مستشار في استشارة المهاجرين", g: "m" } },
  lines: [
    ["A", "Hallo, ich habe so viele Briefe bekommen und verstehe nicht, welche wichtig sind.", "مرحباً، وصلتني رسائل كثيرة جداً ولا أفهم أيها مهم."],
    ["B", "Kein Problem, dafür sind wir da. | Legen Sie mal alle auf den Tisch.", "لا مشكلة، لهذا نحن هنا. | ضعيها كلها على الطاولة."],
    ["B", "Der hier ist nur Werbung, den können Sie wegwerfen. | Der hier ist von den Stadtwerken, eine Rechnung für Strom.", "هذه مجرد إعلان، يمكنك رميها. | وهذه من شركة المرافق، فاتورة كهرباء."],
    ["A", "Muss ich die sofort bezahlen?", "هل يجب أن أدفعها فوراً؟"],
    ["B", "Hier steht „zahlbar bis 20. November“. | Bis dahin haben Sie Zeit. | Haben Sie einen Dauerauftrag oder eine Lastschrift?", "هنا مكتوب «تُدفع حتى 20 نوفمبر». | حتى ذلك الحين عندك وقت. | هل عندك أمر دفع دائم أو خصم مباشر؟"],
    ["A", "Ich weiß es nicht genau.", "لا أعرف بالضبط."],
    ["B", "Dann schauen wir später in Ihre Kontoauszüge. | Und dieser Brief ist wichtig: von der Schule Ihres Sohnes, eine Einladung zum Elternsprechtag.", "إذن ننظر لاحقاً في كشوف حسابك. | وهذه الرسالة مهمة: من مدرسة ابنك، دعوة إلى يوم لقاء الأهل."],
    ["A", "Oh, wann ist der?", "أوه، متى هو؟"],
    ["B", "Am Donnerstag um 16 Uhr. | Sie müssen den Abschnitt unten ausfüllen und zurückgeben.", "يوم الخميس الساعة 16. | يجب أن تملئي الجزء السفلي وتعيديه."],
    ["A", "Können Sie mir zeigen, wie man so etwas ausfüllt?", "هل يمكنك أن تريني كيف يُملأ شيء كهذا؟"],
    ["B", "Natürlich. | Und ein Tipp: Machen Sie zu Hause eine Mappe für wichtige Briefe, dann finden Sie alles schneller.", "طبعاً. | ونصيحة: اعملي في البيت ملفاً للرسائل المهمة، فتجدين كل شيء أسرع."]
  ],
  phrases: [
    ["welche wichtig sind", "أيها مهم"],
    ["dafür sind wir da", "لهذا نحن هنا"],
    ["Der hier ist nur Werbung", "هذه مجرد إعلان"],
    ["zahlbar bis", "تُدفع حتى"],
    ["Bis dahin haben Sie Zeit", "حتى ذلك الحين عندك وقت"],
    ["eine Einladung zum Elternsprechtag", "دعوة إلى يوم لقاء الأهل"],
    ["den Abschnitt ausfüllen und zurückgeben", "ملء الجزء وإعادته"],
    ["eine Mappe für wichtige Briefe", "ملف للرسائل المهمة"]
  ],
  vocab: [
    ["die Migrationsberatung", "استشارة المهاجرين"],
    ["die Werbung", "الإعلانات"],
    ["die Stadtwerke (Pl.)", "شركة المرافق البلدية (كهرباء، ماء، غاز)"],
    ["der Dauerauftrag", "أمر الدفع الدائم"],
    ["die Lastschrift, -en", "الخصم المباشر"],
    ["der Elternsprechtag", "يوم لقاء الأهل بالمعلمين"],
    ["der Abschnitt, -e", "الجزء (القسيمة)"],
    ["die Mappe, -n", "الملف / الحافظة"]
  ],
  tip: "استشارة المهاجرين (MBE للكبار، JMD للشباب) مجانية. احمل كل رسائلك ولو لم تفهمها. انتبه دائماً للكلمات: «Frist», «bis zum», «zahlbar», «Widerspruch».",
  quiz: [
    { q: "Was ist der erste Brief?", qa: "ما الرسالة الأولى؟", o: ["Eine Rechnung", "Werbung", "Vom Jobcenter"], a: 1, e: "«Der hier ist nur Werbung»." },
    { q: "Bis wann muss die Stromrechnung bezahlt werden?", qa: "متى تُدفع فاتورة الكهرباء؟", o: ["Sofort", "Bis 20. November", "Nächstes Jahr"], a: 1, e: "«zahlbar bis 20. November»." },
    { q: "Von wem ist der wichtige Brief?", qa: "ممّن الرسالة المهمة؟", o: ["Vom Arzt", "Von der Schule", "Vom Vermieter"], a: 1, e: "«von der Schule Ihres Sohnes»." },
    { q: "Was rät der Berater?", qa: "بماذا ينصح المستشار؟", o: ["Alle Briefe wegwerfen", "Eine Mappe für wichtige Briefe machen", "Nie Briefe öffnen"], a: 1, e: "«Machen Sie zu Hause eine Mappe»." },
    { q: "Wann ist der Elternsprechtag? (am …)", qa: "متى يوم لقاء الأهل؟", t: 1, a: ["donnerstag", "am donnerstag", "donnerstag um 16 uhr"], s: "Am Donnerstag um 16 Uhr.", e: "«Am Donnerstag um 16 Uhr»." }
  ]
},
{
  id: "amt31", col: "amt", level: 2, topic: "amt",
  title: "Anmeldung zum Integrationskurs", title_ar: "التسجيل في دورة الاندماج",
  setting_ar: "السيد خالد وصل حديثاً ومعه «إذن المشاركة» في دورة الاندماج من دائرة الأجانب. يذهب إلى مدرسة لغة.",
  speakers: { A: { name: "Herr Khaled", role: "مشارك جديد", g: "m" }, B: { name: "Frau Maurer", role: "موظفة في مدرسة اللغة", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ich habe hier einen Berechtigungsschein für den Integrationskurs. | Kann ich mich bei Ihnen anmelden?", "نهارك سعيد. | معي هنا إذن المشاركة في دورة الاندماج. | هل أستطيع التسجيل عندكم؟"],
    ["B", "Ja, gern. | Zuerst machen wir einen Einstufungstest, damit Sie in den richtigen Kurs kommen.", "نعم، بكل سرور. | أولاً نعمل اختبار تحديد المستوى، لتدخل الدورة المناسبة."],
    ["A", "Ich habe in der Unterkunft schon ein bisschen Deutsch gelernt, mit Apps und YouTube.", "تعلّمت قليلاً من الألمانية في السكن، بالتطبيقات ويوتيوب."],
    ["B", "Sehr schön, das hilft. | Der Test dauert etwa eine Stunde. | Haben Sie heute Zeit?", "جميل جداً، هذا يساعد. | الاختبار يستغرق حوالي ساعة. | هل عندك وقت اليوم؟"],
    ["A", "Ja. | Wann fängt der nächste Kurs an und wie oft ist Unterricht?", "نعم. | متى تبدأ الدورة القادمة وكم مرة الدروس؟"],
    ["B", "Der nächste Vormittagskurs beginnt am 2. März, Montag bis Freitag von 8:30 bis 12:45 Uhr.", "الدورة الصباحية القادمة تبدأ في 2 مارس، من الإثنين إلى الجمعة من 8:30 حتى 12:45."],
    ["A", "Was kostet der Kurs?", "كم تكلّف الدورة؟"],
    ["B", "Mit Ihrer Berechtigung sind Sie verpflichtet teilzunehmen, und die Kosten übernimmt in Ihrem Fall das BAMF. | Fahrtkosten können Sie auch beantragen.", "مع إذنك أنت ملزم بالمشاركة، والتكاليف في حالتك يتحملها المكتب الاتحادي للهجرة (BAMF). | ويمكنك أيضاً طلب تكاليف المواصلات."],
    ["A", "Und am Ende gibt es eine Prüfung?", "وفي النهاية يوجد امتحان؟"],
    ["B", "Ja, den „Deutsch-Test für Zuwanderer“ und den Test „Leben in Deutschland“ im Orientierungskurs.", "نعم، «اختبار الألمانية للمهاجرين» واختبار «الحياة في ألمانيا» في دورة التوجيه."],
    ["A", "Super, ich freue mich darauf. | Wo mache ich jetzt den Test?", "ممتاز، أنا متحمس لذلك. | أين أعمل الاختبار الآن؟"],
    ["B", "Raum 4, zweiter Stock. | Bringen Sie bitte Ihren Ausweis mit.", "الغرفة 4، الطابق الثاني. | أحضر هويتك من فضلك."]
  ],
  phrases: [
    ["einen Berechtigungsschein für den Integrationskurs", "إذن مشاركة في دورة الاندماج"],
    ["Kann ich mich bei Ihnen anmelden?", "هل أستطيع التسجيل عندكم؟"],
    ["in den richtigen Kurs kommen", "دخول الدورة المناسبة"],
    ["Wann fängt der nächste Kurs an?", "متى تبدأ الدورة القادمة؟"],
    ["Wie oft ist Unterricht?", "كم مرة الدروس؟"],
    ["Sie sind verpflichtet teilzunehmen", "أنت ملزم بالمشاركة"],
    ["die Kosten übernimmt das BAMF", "التكاليف يتحملها BAMF"],
    ["Ich freue mich darauf", "أنا متحمس لذلك"]
  ],
  vocab: [
    ["der Integrationskurs, -e", "دورة الاندماج"],
    ["der Berechtigungsschein", "إذن المشاركة"],
    ["der Einstufungstest", "اختبار تحديد المستوى"],
    ["der Unterricht", "الدرس / الحصة"],
    ["verpflichtet", "ملزم"],
    ["das BAMF", "المكتب الاتحادي للهجرة واللاجئين"],
    ["der Orientierungskurs", "دورة التوجيه (عن المجتمع الألماني)"]
  ],
  tip: "هل تدفع شيئاً في دورة الاندماج يتوقف على وضعك (إلزام، مساعدات، دخل). اسأل دائماً: «Muss ich etwas bezahlen?» وأحضر قرار الجوب سنتر إن كان عندك.",
  quiz: [
    { q: "Was macht Herr Khaled zuerst?", qa: "ماذا يفعل أولاً؟", o: ["Die Prüfung", "Einen Einstufungstest", "Einen Arzttermin"], a: 1, e: "«Zuerst machen wir einen Einstufungstest»." },
    { q: "Wie hat er schon Deutsch gelernt?", qa: "كيف تعلّم الألمانية؟", o: ["In der Schule", "Mit Apps und YouTube", "Gar nicht"], a: 1, e: "«mit Apps und YouTube»." },
    { q: "Wann ist der Unterricht?", qa: "متى الدروس؟", o: ["Abends", "Montag bis Freitag vormittags", "Nur samstags"], a: 1, e: "«Montag bis Freitag von 8:30 bis 12:45 Uhr»." },
    { q: "Welche Tests gibt es am Ende?", qa: "أي اختبارات في النهاية؟", o: ["DTZ und „Leben in Deutschland“", "Führerschein", "Abitur"], a: 0, e: "هذا ما ذكرته الموظفة." },
    { q: "In welchem Raum macht er den Test?", qa: "في أي غرفة؟", t: 1, a: ["4", "raum 4", "vier", "raum vier"], s: "Raum 4.", e: "«Raum 4, zweiter Stock»." }
  ]
},
{
  id: "amt32", col: "amt", level: 3, topic: "beratung",
  title: "Schulden: Hilfe bei der Schuldnerberatung", title_ar: "الديون: المساعدة في استشارة الديون",
  setting_ar: "السيد رائد عنده ديون من عقود هاتف وطلبات عبر الإنترنت. يذهب إلى استشارة الديون المجانية.",
  speakers: { A: { name: "Herr Raed", role: "مُراجع", g: "m" }, B: { name: "Frau Lindner", role: "مستشارة ديون", g: "f" } },
  lines: [
    ["A", "Ich habe ein großes Problem. | Ich habe Schulden, und jetzt kommen Briefe vom Inkassobüro.", "عندي مشكلة كبيرة. | عندي ديون، والآن تصل رسائل من شركة تحصيل الديون."],
    ["B", "Gut, dass Sie gekommen sind. | Das ist der wichtigste Schritt. | Wie viele Gläubiger haben Sie ungefähr?", "جيد أنك جئت. | هذه أهم خطوة. | كم دائناً عندك تقريباً؟"],
    ["A", "Drei, glaube ich. | Zwei Handyverträge und ein Online-Shop, bei dem ich auf Raten gekauft habe.", "ثلاثة، على ما أظن. | عقدا هاتف ومتجر إلكتروني اشتريت منه بالتقسيط."],
    ["B", "Haben Sie alle Briefe dabei?", "هل معك كل الرسائل؟"],
    ["A", "Ja, aber ich habe viele nicht geöffnet, weil ich Angst hatte.", "نعم، لكنني لم أفتح الكثير منها لأنني كنت خائفاً."],
    ["B", "Das machen viele. | Wir öffnen sie jetzt zusammen und machen eine Liste: wer, wie viel, seit wann.", "كثيرون يفعلون ذلك. | سنفتحها الآن معاً ونعمل قائمة: من، كم، منذ متى."],
    ["A", "Muss ich alles auf einmal bezahlen? | Das kann ich nicht.", "هل يجب أن أدفع كل شيء دفعة واحدة؟ | لا أستطيع ذلك."],
    ["B", "Nein. | Wir prüfen zuerst, ob die Forderungen überhaupt richtig sind. | Inkassogebühren sind oft zu hoch. | Dann schlagen wir den Gläubigern kleine Raten vor, die Sie wirklich zahlen können.", "لا. | أولاً نتحقق إن كانت المطالبات صحيحة أصلاً. | رسوم التحصيل غالباً مرتفعة جداً. | ثم نقترح على الدائنين أقساطاً صغيرة تستطيع فعلاً دفعها."],
    ["A", "Und was ist mit meinem Konto? | Ich habe Angst, dass es gepfändet wird.", "وماذا عن حسابي؟ | أخاف أن يُحجز عليه."],
    ["B", "Wir können Ihr Konto in ein P-Konto umwandeln. | Dann ist ein Grundbetrag geschützt.", "يمكننا تحويل حسابك إلى «حساب محمي من الحجز» (P-Konto). | عندها يكون مبلغ أساسي محمياً."],
    ["A", "Danke. | Ich fühle mich schon viel leichter.", "شكراً. | أشعر الآن بارتياح كبير."],
    ["B", "Ganz wichtig: Bitte keine neuen Verträge oder Ratenkäufe, bis wir fertig sind.", "مهم جداً: من فضلك لا عقود جديدة ولا شراء بالتقسيط حتى ننتهي."]
  ],
  phrases: [
    ["Gut, dass Sie gekommen sind", "جيد أنك جئت"],
    ["Das ist der wichtigste Schritt", "هذه أهم خطوة"],
    ["auf Raten gekauft", "اشتريت بالتقسيط"],
    ["weil ich Angst hatte", "لأنني كنت خائفاً"],
    ["wer, wie viel, seit wann", "من، كم، منذ متى"],
    ["alles auf einmal bezahlen", "دفع كل شيء دفعة واحدة"],
    ["ob die Forderungen richtig sind", "إن كانت المطالبات صحيحة"],
    ["Das Konto wird gepfändet", "يُحجز على الحساب"],
    ["Ich fühle mich viel leichter", "أشعر بارتياح كبير"]
  ],
  vocab: [
    ["die Schulden (Pl.)", "الديون"],
    ["das Inkassobüro", "شركة تحصيل الديون"],
    ["der Gläubiger, -", "الدائن"],
    ["die Forderung, -en", "المطالبة"],
    ["die Rate, -n", "القسط"],
    ["pfänden", "يحجز (على مال)"],
    ["das P-Konto", "الحساب المحمي من الحجز"],
    ["der Ratenkauf", "الشراء بالتقسيط"]
  ],
  tip: "لا تتجاهل رسائل الديون. استشارة الديون (Schuldnerberatung) عند Caritas وDiakonie والبلديات مجانية. لا تدفع لشركات «مساعدة الديون» التجارية قبل أن تسأل.",
  quiz: [
    { q: "Woher kommen die Schulden?", qa: "من أين الديون؟", o: ["Miete", "Handyverträge und Online-Ratenkauf", "Auto"], a: 1, e: "«Zwei Handyverträge und ein Online-Shop»." },
    { q: "Warum hat er Briefe nicht geöffnet?", qa: "لماذا لم يفتح الرسائل؟", o: ["Keine Zeit", "Er hatte Angst", "Er kann nicht lesen"], a: 1, e: "«weil ich Angst hatte»." },
    { q: "Was ist ein P-Konto?", qa: "ما هو P-Konto؟", o: ["Ein Sparkonto", "Ein Konto mit geschütztem Grundbetrag", "Ein Konto für Kinder"], a: 1, e: "«Dann ist ein Grundbetrag geschützt»." },
    { q: "Was soll er bis zum Ende NICHT machen?", qa: "ماذا لا يفعل؟", o: ["Briefe öffnen", "Neue Verträge oder Ratenkäufe", "Zur Beratung kommen"], a: 1, e: "«keine neuen Verträge oder Ratenkäufe»." },
    { q: "Wie viele Gläubiger hat er ungefähr?", qa: "كم دائناً تقريباً؟", t: 1, a: ["drei", "3"], s: "Drei.", e: "«Drei, glaube ich»." }
  ]
},
{
  id: "amt33", col: "amt", level: 2, topic: "beratung",
  title: "Handyvertrag kündigen: Verbraucherzentrale", title_ar: "إلغاء عقد الهاتف: مركز حماية المستهلك",
  setting_ar: "السيدة هبة وقّعت في الشارع عقد هاتف لم تفهمه. تذهب إلى مركز حماية المستهلك.",
  speakers: { A: { name: "Frau Hiba", role: "مُراجعة", g: "f" }, B: { name: "Herr Vogt", role: "مستشار في مركز حماية المستهلك", g: "m" } },
  lines: [
    ["A", "Ein Mann hat mich in der Fußgängerzone angesprochen, und ich habe einen Handyvertrag unterschrieben. | Jetzt soll ich 45 Euro im Monat zahlen!", "رجل كلّمني في منطقة المشاة، ووقّعت عقد هاتف. | والآن يجب أن أدفع 45 يورو شهرياً!"],
    ["B", "Wann haben Sie unterschrieben?", "متى وقّعتِ؟"],
    ["A", "Vor neun Tagen.", "قبل تسعة أيام."],
    ["B", "Dann haben Sie wahrscheinlich Glück. | Bei Verträgen außerhalb von Geschäftsräumen gibt es meistens ein Widerrufsrecht von 14 Tagen.", "إذن أنت على الأرجح محظوظة. | في العقود الموقّعة خارج المحلات يوجد غالباً حق تراجع لمدة 14 يوماً."],
    ["A", "Was muss ich tun?", "ماذا يجب أن أفعل؟"],
    ["B", "Sie schreiben einen Widerruf an die Firma, per E-Mail und am besten auch per Einschreiben. | Ohne Begründung, ein Satz reicht.", "تكتبين تراجعاً إلى الشركة، بالبريد الإلكتروني والأفضل أيضاً برسالة مسجلة. | دون سبب، جملة واحدة تكفي."],
    ["A", "Was schreibe ich genau?", "ماذا أكتب بالضبط؟"],
    ["B", "Zum Beispiel: „Hiermit widerrufe ich den Vertrag vom 3. Oktober mit der Kundennummer … .“ | Datum und Unterschrift nicht vergessen.", "مثلاً: «بهذا أتراجع عن العقد بتاريخ 3 أكتوبر ورقم الزبون … .» | لا تنسي التاريخ والتوقيع."],
    ["A", "Und das Handy, das ich bekommen habe?", "والهاتف الذي استلمته؟"],
    ["B", "Das schicken Sie zurück, gut verpackt. | Heben Sie den Beleg von der Post auf.", "ترسلينه إليهم، مغلّفاً جيداً. | احتفظي بإيصال البريد."],
    ["A", "Danke. | Ab jetzt unterschreibe ich nichts mehr auf der Straße.", "شكراً. | من الآن لن أوقّع أي شيء في الشارع."]
  ],
  phrases: [
    ["hat mich angesprochen", "كلّمني"],
    ["Dann haben Sie wahrscheinlich Glück", "إذن أنت على الأرجح محظوظة"],
    ["außerhalb von Geschäftsräumen", "خارج المحلات"],
    ["ein Widerrufsrecht von 14 Tagen", "حق تراجع لمدة 14 يوماً"],
    ["per Einschreiben", "برسالة مسجلة"],
    ["Ohne Begründung, ein Satz reicht", "دون سبب، جملة تكفي"],
    ["Hiermit widerrufe ich den Vertrag", "بهذا أتراجع عن العقد"],
    ["Heben Sie den Beleg auf", "احتفظي بالإيصال"]
  ],
  vocab: [
    ["die Verbraucherzentrale", "مركز حماية المستهلك"],
    ["die Fußgängerzone", "منطقة المشاة"],
    ["der Handyvertrag", "عقد الهاتف المحمول"],
    ["der Widerruf", "التراجع (عن عقد)"],
    ["das Einschreiben", "الرسالة المسجلة"],
    ["die Unterschrift, -en", "التوقيع"],
    ["verpacken", "يغلّف"],
    ["der Beleg, -e", "الإيصال"]
  ],
  tip: "حق التراجع (Widerrufsrecht) لـ14 يوماً يسري غالباً على الشراء عبر الإنترنت والعقود خارج المحلات. القاعدة الذهبية: لا توقّع شيئاً لا تفهمه — قل: «Ich nehme das mit und lese es zu Hause».",
  quiz: [
    { q: "Wo hat Frau Hiba unterschrieben?", qa: "أين وقّعت؟", o: ["Im Laden", "In der Fußgängerzone", "Online"], a: 1, e: "«in der Fußgängerzone»." },
    { q: "Wie lange ist das Widerrufsrecht meistens?", qa: "كم مدة حق التراجع غالباً؟", o: ["3 Tage", "14 Tage", "1 Jahr"], a: 1, e: "«von 14 Tagen»." },
    { q: "Braucht sie eine Begründung?", qa: "هل تحتاج سبباً؟", o: ["Ja, eine lange", "Nein", "Nur vom Arzt"], a: 1, e: "«Ohne Begründung»." },
    { q: "Was soll sie mit dem Handy machen?", qa: "ماذا تفعل بالهاتف؟", o: ["Behalten", "Zurückschicken", "Verkaufen"], a: 1, e: "«Das schicken Sie zurück»." },
    { q: "Wie viel soll sie im Monat zahlen?", qa: "كم شهرياً؟", t: 1, a: ["45", "45 euro", "fünfundvierzig"], s: "45 Euro.", e: "«45 Euro im Monat»." }
  ]
},
{
  id: "amt34", col: "amt", level: 3, topic: "familie",
  title: "Unterhaltsvorschuss beim Jugendamt", title_ar: "سلفة النفقة في مكتب رعاية الشباب",
  setting_ar: "السيدة رولا انفصلت عن زوجها، وهو لا يدفع نفقة الأطفال. تسأل في مكتب رعاية الشباب (Jugendamt).",
  speakers: { A: { name: "Frau Rula", role: "أم", g: "f" }, B: { name: "Frau Haas", role: "موظفة في Jugendamt", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ich lebe seit einem halben Jahr getrennt. | Der Vater meiner Kinder zahlt keinen Unterhalt.", "نهارك سعيد. | أعيش منفصلة منذ نصف سنة. | والد أطفالي لا يدفع النفقة."],
    ["B", "Das tut mir leid. | In so einem Fall können Sie Unterhaltsvorschuss beantragen.", "آسفة لذلك. | في حالة كهذه يمكنك طلب «سلفة النفقة»."],
    ["A", "Was bedeutet das genau?", "ماذا يعني ذلك بالضبط؟"],
    ["B", "Der Staat zahlt Ihnen für die Kinder einen bestimmten Betrag. | Danach versucht das Jugendamt, das Geld vom Vater zurückzuholen.", "الدولة تدفع لك مبلغاً معيناً للأطفال. | ثم يحاول مكتب رعاية الشباب استرداد المال من الأب."],
    ["A", "Muss ich dann mit ihm sprechen? | Das möchte ich nicht.", "هل يجب أن أتكلم معه عندها؟ | لا أريد ذلك."],
    ["B", "Nein, das machen wir. | Sie müssen nur seine Daten angeben, soweit Sie sie kennen: Name, Adresse, Arbeitgeber.", "لا، نحن نفعل ذلك. | عليك فقط أن تعطي بياناته بقدر ما تعرفينها: الاسم، العنوان، صاحب العمل."],
    ["A", "Wie alt dürfen die Kinder sein? | Mein Sohn ist 13, meine Tochter 7.", "كم يجب أن يكون عمر الأطفال؟ | ابني عمره 13، وابنتي 7."],
    ["B", "Für beide ist es grundsätzlich möglich. | Bei älteren Kindern gibt es zusätzliche Bedingungen, das prüfen wir.", "لكليهما ممكن من حيث المبدأ. | للأطفال الأكبر سناً توجد شروط إضافية، نتحقق منها."],
    ["A", "Gibt es auch Beratung, wie wir das mit dem Umgang regeln? | Die Kinder möchten ihren Vater sehen.", "هل توجد أيضاً استشارة حول تنظيم الزيارات؟ | الأطفال يريدون رؤية والدهم."],
    ["B", "Ja, das Jugendamt bietet auch Beratung zu Trennung und Umgang an. | Das ist freiwillig und kostenlos.", "نعم، مكتب رعاية الشباب يقدّم أيضاً استشارة حول الانفصال والزيارات. | وهي طوعية ومجانية."],
    ["A", "Danke, das hilft mir sehr.", "شكراً، هذا يساعدني كثيراً."]
  ],
  phrases: [
    ["seit einem halben Jahr getrennt", "منفصلة منذ نصف سنة"],
    ["zahlt keinen Unterhalt", "لا يدفع النفقة"],
    ["In so einem Fall", "في حالة كهذه"],
    ["das Geld zurückholen", "استرداد المال"],
    ["Das möchte ich nicht", "لا أريد ذلك"],
    ["soweit Sie sie kennen", "بقدر ما تعرفينها"],
    ["zusätzliche Bedingungen", "شروط إضافية"],
    ["den Umgang regeln", "تنظيم الزيارات (حق الرؤية)"],
    ["freiwillig und kostenlos", "طوعية ومجانية"]
  ],
  vocab: [
    ["das Jugendamt", "مكتب رعاية الشباب والأطفال"],
    ["getrennt", "منفصل"],
    ["der Unterhalt", "النفقة"],
    ["der Unterhaltsvorschuss", "سلفة النفقة"],
    ["angeben", "يذكر / يعطي (بيانات)"],
    ["die Bedingung, -en", "الشرط"],
    ["der Umgang", "حق الرؤية / الزيارة (للأطفال)"],
    ["die Trennung", "الانفصال"]
  ],
  tip: "«Jugendamt» ليس فقط للمشاكل، بل يقدّم استشارات مجانية للعائلات. المبالغ والشروط الدقيقة لسلفة النفقة تتغير، فاسأل مكتب مقاطعتك.",
  quiz: [
    { q: "Was ist das Problem von Frau Rula?", qa: "ما مشكلتها؟", o: ["Sie hat keine Wohnung", "Der Vater zahlt keinen Unterhalt", "Die Kinder sind krank"], a: 1, e: "«Der Vater meiner Kinder zahlt keinen Unterhalt»." },
    { q: "Wer spricht mit dem Vater wegen des Geldes?", qa: "من يتكلم مع الأب بشأن المال؟", o: ["Frau Rula", "Das Jugendamt", "Die Kinder"], a: 1, e: "«Nein, das machen wir»." },
    { q: "Wie alt ist die Tochter?", qa: "كم عمر الابنة؟", o: ["13", "7", "3"], a: 1, e: "«meine Tochter 7»." },
    { q: "Was bedeutet „Umgang“ hier?", qa: "ما معنى Umgang هنا؟", o: ["السلوك", "حق رؤية الأطفال", "الحي"], a: 1, e: "في سياق الأطفال بعد الانفصال." },
    { q: "Seit wann lebt sie getrennt? (seit einem halben …)", qa: "منذ متى منفصلة؟", t: 1, a: ["jahr", "halben jahr", "seit einem halben jahr"], s: "Seit einem halben Jahr.", e: "ein halbes Jahr = ستة أشهر." }
  ]
},
{
  id: "amt35", col: "amt", level: 2, topic: "familie",
  title: "Einen Kita-Platz finden", title_ar: "إيجاد مكان في الروضة",
  setting_ar: "السيد وائل يبحث عن مكان في الروضة لابنته (سنتان). يسأل في قسم الأطفال في البلدية.",
  speakers: { A: { name: "Herr Wael", role: "أب", g: "m" }, B: { name: "Frau Brandt", role: "موظفة في قسم الروضات", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ich suche einen Kita-Platz für meine Tochter. | Sie ist zwei Jahre alt.", "نهارك سعيد. | أبحث عن مكان في الروضة لابنتي. | عمرها سنتان."],
    ["B", "Guten Tag. | Haben Sie sich schon im Kita-Portal der Stadt angemeldet?", "نهارك سعيد. | هل سجّلت في بوابة الروضات الإلكترونية للمدينة؟"],
    ["A", "Nein, was ist das?", "لا، ما هذه؟"],
    ["B", "Dort melden Sie Ihr Kind an und wählen bis zu drei Wunsch-Kitas aus. | Die Kitas sehen dann Ihre Anmeldung.", "هناك تسجّل طفلك وتختار حتى ثلاث روضات مفضلة. | والروضات ترى تسجيلك عندها."],
    ["A", "Wie lange muss man warten?", "كم يجب الانتظار؟"],
    ["B", "Das ist leider sehr unterschiedlich. | Die meisten Plätze werden zum 1. August vergeben. | Melden Sie Ihr Kind so früh wie möglich an.", "هذا للأسف مختلف جداً. | معظم الأماكن تُوزَّع في 1 أغسطس. | سجّل طفلك في أقرب وقت ممكن."],
    ["A", "Mein Kind hat doch einen Rechtsanspruch, oder?", "طفلي له حق قانوني، أليس كذلك؟"],
    ["B", "Ja, ab dem ersten Geburtstag gibt es einen Rechtsanspruch auf Betreuung. | Wenn Sie keinen Platz finden, melden Sie sich bitte schriftlich beim Jugendamt.", "نعم، ابتداءً من عيد الميلاد الأول يوجد حق قانوني في الرعاية. | إذا لم تجد مكاناً، تواصل كتابياً مع مكتب رعاية الشباب."],
    ["A", "Muss ich für die Kita bezahlen?", "هل يجب أن أدفع للروضة؟"],
    ["B", "Das hängt vom Einkommen ab, und die letzten zwei Kita-Jahre vor der Schule sind in NRW beitragsfrei. | Das Essen bezahlt man meistens extra.", "هذا يتوقف على الدخل، والسنتان الأخيرتان في الروضة قبل المدرسة مجانيتان في NRW. | الطعام يُدفع غالباً بشكل منفصل."],
    ["A", "Danke. | Gibt es bis dahin auch Tagesmütter?", "شكراً. | هل توجد حتى ذلك الحين مربيات نهاريات؟"],
    ["B", "Ja, Kindertagespflege ist eine gute Alternative, besonders für Kinder unter drei. | Die Liste bekommen Sie auch beim Jugendamt.", "نعم، الرعاية النهارية عند مربية بديل جيد، خاصة للأطفال تحت ثلاث سنوات. | القائمة تحصل عليها أيضاً من مكتب رعاية الشباب."]
  ],
  phrases: [
    ["einen Kita-Platz suchen", "البحث عن مكان في الروضة"],
    ["Haben Sie sich schon angemeldet?", "هل سجّلت؟"],
    ["bis zu drei Wunsch-Kitas", "حتى ثلاث روضات مفضلة"],
    ["Das ist sehr unterschiedlich", "هذا مختلف جداً"],
    ["werden zum 1. August vergeben", "تُوزَّع في 1 أغسطس"],
    ["einen Rechtsanspruch auf Betreuung", "حق قانوني في الرعاية"],
    ["Das hängt vom Einkommen ab", "يتوقف على الدخل"],
    ["eine gute Alternative", "بديل جيد"]
  ],
  vocab: [
    ["die Kita (Kindertagesstätte)", "الروضة / الحضانة"],
    ["der Platz, Plätze", "المكان"],
    ["vergeben", "يوزّع / يمنح"],
    ["der Rechtsanspruch", "الحق القانوني"],
    ["die Betreuung", "الرعاية"],
    ["beitragsfrei", "بلا رسوم"],
    ["die Tagesmutter, -mütter", "المربية النهارية"],
    ["die Kindertagespflege", "الرعاية النهارية عند مربية"]
  ],
  tip: "سجّل الطفل مبكراً جداً (حتى قبل سنة). اكتب إلى أكثر من روضة وزُرها شخصياً. اسأل: «Wann ist der Tag der offenen Tür?»",
  quiz: [
    { q: "Wie alt ist die Tochter?", qa: "كم عمرها؟", o: ["Ein Jahr", "Zwei Jahre", "Vier Jahre"], a: 1, e: "«Sie ist zwei Jahre alt»." },
    { q: "Wo meldet man das Kind an?", qa: "أين يُسجَّل الطفل؟", o: ["Bei der Polizei", "Im Kita-Portal der Stadt", "Beim Arzt"], a: 1, e: "«im Kita-Portal der Stadt»." },
    { q: "Ab wann gibt es einen Rechtsanspruch?", qa: "متى يبدأ الحق القانوني؟", o: ["Ab der Geburt", "Ab dem ersten Geburtstag", "Ab drei Jahren"], a: 1, e: "«ab dem ersten Geburtstag»." },
    { q: "Was ist eine Alternative für Kinder unter drei?", qa: "ما البديل للأطفال تحت ثلاث؟", o: ["Die Schule", "Die Kindertagespflege", "Der Sportverein"], a: 1, e: "«Kindertagespflege ist eine gute Alternative»." },
    { q: "Zu welchem Datum werden die meisten Plätze vergeben?", qa: "في أي تاريخ تُوزَّع معظم الأماكن؟", t: 1, a: ["1. august", "1 august", "zum 1. august", "ersten august", "01.08."], s: "Zum 1. August.", e: "بداية سنة الروضة." }
  ]
},
{
  id: "amt36", col: "amt", level: 1, topic: "familie",
  title: "Das Kind in der Schule anmelden", title_ar: "تسجيل الطفل في المدرسة",
  setting_ar: "ابن السيدة منال سيدخل الصف الأول. تذهب إلى المدرسة الابتدائية لتسجيله.",
  speakers: { A: { name: "Frau Manal", role: "أم", g: "f" }, B: { name: "Herr Weiß", role: "مدير المدرسة الابتدائية", g: "m" } },
  lines: [
    ["A", "Guten Tag. | Mein Sohn Yusuf wird im Sommer sechs. | Ich möchte ihn für die erste Klasse anmelden.", "نهارك سعيد. | ابني يوسف سيصبح عمره ست سنوات في الصيف. | أريد أن أسجّله في الصف الأول."],
    ["B", "Herzlich willkommen. | Haben Sie den Brief von der Stadt mitgebracht?", "أهلاً وسهلاً. | هل أحضرتِ الرسالة من البلدية؟"],
    ["A", "Ja, hier. | Und seine Geburtsurkunde und meinen Ausweis.", "نعم، تفضّل. | وشهادة ميلاده وهويتي."],
    ["B", "Sehr gut. | War Yusuf in einer Kita?", "ممتاز. | هل كان يوسف في روضة؟"],
    ["A", "Ja, zwei Jahre, in der Kita Sonnenschein. | Er spricht gut Deutsch und Arabisch.", "نعم، سنتين، في روضة Sonnenschein. | يتكلم الألمانية والعربية جيداً."],
    ["B", "Wunderbar. | Vor dem Schulanfang gibt es noch die Schuleingangsuntersuchung beim Gesundheitsamt. | Sie bekommen dafür eine Einladung.", "رائع. | قبل بدء المدرسة يوجد أيضاً فحص دخول المدرسة في مكتب الصحة. | ستحصلين على دعوة لذلك."],
    ["A", "Gibt es an der Schule eine Nachmittagsbetreuung? | Ich arbeite bis 15 Uhr.", "هل في المدرسة رعاية بعد الظهر؟ | أعمل حتى الساعة 15."],
    ["B", "Ja, wir haben den Offenen Ganztag bis 16 Uhr. | Dafür gibt es ein extra Formular und einen Elternbeitrag, der vom Einkommen abhängt.", "نعم، عندنا الدوام الكامل المفتوح حتى الساعة 16. | لذلك توجد استمارة إضافية ومساهمة من الأهل تتوقف على الدخل."],
    ["A", "Gibt es auch islamischen Religionsunterricht?", "هل يوجد أيضاً درس دين إسلامي؟"],
    ["B", "An unserer Schule leider noch nicht. | Die Kinder können dann am Fach „Praktische Philosophie“ oder einer anderen Betreuung teilnehmen.", "في مدرستنا للأسف ليس بعد. | يمكن للأطفال عندها المشاركة في مادة «الفلسفة العملية» أو رعاية أخرى."],
    ["A", "Gut, danke für die Informationen.", "جيد، شكراً على المعلومات."]
  ],
  phrases: [
    ["Er wird im Sommer sechs", "سيصبح عمره ست سنوات في الصيف"],
    ["für die erste Klasse anmelden", "التسجيل في الصف الأول"],
    ["Herzlich willkommen", "أهلاً وسهلاً"],
    ["vor dem Schulanfang", "قبل بدء المدرسة"],
    ["Sie bekommen dafür eine Einladung", "ستحصلين على دعوة لذلك"],
    ["eine Nachmittagsbetreuung", "رعاية بعد الظهر"],
    ["Das hängt vom Einkommen ab", "يتوقف على الدخل"],
    ["danke für die Informationen", "شكراً على المعلومات"]
  ],
  vocab: [
    ["die Grundschule, -n", "المدرسة الابتدائية"],
    ["der Schulanfang", "بداية المدرسة"],
    ["die Schuleingangsuntersuchung", "فحص دخول المدرسة"],
    ["das Gesundheitsamt", "مكتب الصحة"],
    ["der Offene Ganztag (OGS)", "الدوام الكامل المفتوح (رعاية بعد الظهر)"],
    ["der Elternbeitrag", "مساهمة الأهل"],
    ["der Religionsunterricht", "درس الدين"]
  ],
  tip: "في NRW تصل رسالة من البلدية قبل التسجيل في المدرسة. «OGS» = رعاية بعد الظهر في المدرسة الابتدائية. سجّل فيها مبكراً لأن الأماكن محدودة.",
  quiz: [
    { q: "Wie alt wird Yusuf im Sommer?", qa: "كم سيصبح عمر يوسف؟", o: ["Fünf", "Sechs", "Sieben"], a: 1, e: "«wird im Sommer sechs»." },
    { q: "Wo ist die Schuleingangsuntersuchung?", qa: "أين فحص دخول المدرسة؟", o: ["In der Schule", "Beim Gesundheitsamt", "Beim Kinderarzt"], a: 1, e: "«beim Gesundheitsamt»." },
    { q: "Bis wann ist der Offene Ganztag?", qa: "حتى متى الدوام الكامل المفتوح؟", o: ["13 Uhr", "16 Uhr", "18 Uhr"], a: 1, e: "«bis 16 Uhr»." },
    { q: "Welche Sprachen spricht Yusuf?", qa: "أي لغات يتكلم؟", o: ["Nur Arabisch", "Deutsch und Arabisch", "Englisch"], a: 1, e: "«Er spricht gut Deutsch und Arabisch»." },
    { q: "Wie heißt seine Kita?", qa: "ما اسم روضته؟", t: 1, a: ["sonnenschein", "kita sonnenschein"], s: "Kita Sonnenschein.", e: "الاسم يعني «ضوء الشمس»." }
  ]
},
{
  id: "amt37", col: "amt", level: 2, topic: "amt",
  title: "Befreiung vom Rundfunkbeitrag", title_ar: "الإعفاء من رسوم البث الإذاعي",
  setting_ar: "وصلت السيد هادي رسالة يطالب فيها «Beitragsservice» بالدفع. هو يحصل على Grundsicherungsgeld. يسأل في استشارة المهاجرين.",
  speakers: { A: { name: "Herr Hadi", role: "مُراجع", g: "m" }, B: { name: "Frau Okafor", role: "مستشارة", g: "f" } },
  lines: [
    ["A", "Ich habe einen Brief vom Beitragsservice bekommen. | Ich soll Rundfunkbeitrag bezahlen, aber ich habe nicht mal einen Fernseher!", "وصلتني رسالة من Beitragsservice. | يطلبون أن أدفع رسوم البث، لكن ليس عندي حتى تلفاز!"],
    ["B", "Das verstehen viele nicht. | Der Rundfunkbeitrag wird pro Wohnung bezahlt, egal ob man einen Fernseher hat oder nicht.", "كثيرون لا يفهمون ذلك. | رسوم البث تُدفع عن كل شقة، سواء كان عند المرء تلفاز أم لا."],
    ["A", "Aber ich bekomme Grundsicherungsgeld. | Muss ich trotzdem zahlen?", "لكنني أحصل على Grundsicherungsgeld. | هل يجب أن أدفع مع ذلك؟"],
    ["B", "Nein, mit dieser Leistung können Sie sich befreien lassen. | Dafür müssen Sie aber einen Antrag stellen, das passiert nicht automatisch.", "لا، مع هذه المساعدة يمكنك أن تُعفى. | لكن يجب أن تقدّم طلباً لذلك، فهذا لا يحدث تلقائياً."],
    ["A", "Was brauche ich für den Antrag?", "ماذا أحتاج للطلب؟"],
    ["B", "Den Antrag auf Befreiung und eine Kopie von Ihrem aktuellen Bescheid vom Jobcenter. | Das geht auch online.", "طلب الإعفاء ونسخة من قرار الجوب سنتر الحالي. | ويمكن ذلك أيضاً عبر الإنترنت."],
    ["A", "Und die Rechnung, die schon gekommen ist?", "والفاتورة التي وصلت؟"],
    ["B", "Die Befreiung gilt in der Regel ab dem Beginn des Bescheids, wenn Sie den Antrag schnell stellen. | Stellen Sie ihn deshalb sofort.", "الإعفاء يسري عادة من بداية القرار، إذا قدّمت الطلب بسرعة. | لذلك قدّمه فوراً."],
    ["A", "Und mein Mitbewohner? | Wir wohnen zu zweit.", "وشريكي في السكن؟ | نحن نسكن اثنين."],
    ["B", "Pro Wohnung zahlt nur eine Person. | Wenn Sie befreit sind, gilt das unter Umständen auch für Ihre Mitbewohner, das steht auf dem Formular.", "عن كل شقة يدفع شخص واحد فقط. | إذا أُعفيت، قد يسري ذلك أيضاً على شريكك في السكن حسب الظروف، وهذا مكتوب على الاستمارة."],
    ["A", "Gut, dann füllen wir das gleich zusammen aus.", "جيد، إذن نملؤها الآن معاً."]
  ],
  phrases: [
    ["Ich habe nicht mal einen Fernseher", "ليس عندي حتى تلفاز"],
    ["pro Wohnung bezahlt", "يُدفع عن كل شقة"],
    ["egal ob … oder nicht", "سواء … أم لا"],
    ["Muss ich trotzdem zahlen?", "هل أدفع مع ذلك؟"],
    ["sich befreien lassen", "الحصول على إعفاء"],
    ["Das passiert nicht automatisch", "هذا لا يحدث تلقائياً"],
    ["Wir wohnen zu zweit", "نسكن اثنين"],
    ["unter Umständen", "حسب الظروف / ربما"]
  ],
  vocab: [
    ["der Rundfunkbeitrag", "رسوم البث الإذاعي والتلفزيوني"],
    ["der Beitragsservice", "جهة تحصيل رسوم البث"],
    ["der Fernseher, -", "التلفاز"],
    ["die Befreiung", "الإعفاء"],
    ["der Mitbewohner, -", "شريك السكن"],
    ["befreit", "معفى"]
  ],
  tip: "رسوم البث تُدفع عن كل شقة، لا عن كل جهاز. من يحصل على Grundsicherungsgeld أو بعض المساعدات الأخرى يمكنه طلب الإعفاء — لكن عليه أن يقدّم الطلب بنفسه.",
  quiz: [
    { q: "Wofür wird der Rundfunkbeitrag bezahlt?", qa: "عن ماذا تُدفع الرسوم؟", o: ["Pro Fernseher", "Pro Wohnung", "Pro Person"], a: 1, e: "«pro Wohnung»." },
    { q: "Kann Herr Hadi befreit werden?", qa: "هل يمكن إعفاؤه؟", o: ["Nein", "Ja, mit Antrag", "Ja, automatisch"], a: 1, e: "«Dafür müssen Sie aber einen Antrag stellen»." },
    { q: "Was braucht er für den Antrag?", qa: "ماذا يحتاج؟", o: ["Seinen Führerschein", "Den Bescheid vom Jobcenter", "Eine Rechnung vom Fernseher"], a: 1, e: "«eine Kopie von Ihrem aktuellen Bescheid»." },
    { q: "Was bedeutet „egal ob“?", qa: "ما معنى egal ob؟", o: ["سواء", "لأن", "إذا فقط"], a: 0, e: "egal ob … oder nicht = سواء … أم لا." },
    { q: "Mit wie vielen Personen wohnt er? (zu …)", qa: "كم شخصاً يسكنون؟", t: 1, a: ["zweit", "zu zweit", "zwei", "2"], s: "Zu zweit.", e: "zu zweit = اثنان معاً." }
  ]
},
{
  id: "amt38", col: "amt", level: 1, topic: "sozial",
  title: "Bei der Tafel", title_ar: "في «Tafel» (بنك الطعام)",
  setting_ar: "السيدة رنا تذهب لأول مرة إلى «Tafel» حيث يُوزَّع الطعام بسعر رمزي للناس ذوي الدخل المحدود.",
  speakers: { A: { name: "Frau Rana", role: "زائرة جديدة", g: "f" }, B: { name: "Herr Ludwig", role: "متطوع", g: "m" } },
  lines: [
    ["A", "Hallo, ich bin zum ersten Mal hier. | Wie funktioniert das?", "مرحباً، أنا هنا لأول مرة. | كيف يعمل هذا؟"],
    ["B", "Herzlich willkommen! | Zuerst brauchen Sie einen Kundenausweis. | Haben Sie einen Nachweis über Ihr Einkommen dabei?", "أهلاً وسهلاً! | أولاً تحتاجين بطاقة زبون. | هل معك إثبات لدخلك؟"],
    ["A", "Ja, meinen Bescheid vom Jobcenter.", "نعم، قرار الجوب سنتر."],
    ["B", "Perfekt. | Wie viele Personen leben in Ihrem Haushalt?", "ممتاز. | كم شخصاً يعيشون في بيتك؟"],
    ["A", "Vier: mein Mann, zwei Kinder und ich.", "أربعة: زوجي، وطفلان، وأنا."],
    ["B", "Gut. | Die Ausgabe ist jeden Dienstag und Freitag ab 14 Uhr. | Sie bekommen eine Nummer und warten, bis Sie dran sind.", "جيد. | التوزيع كل ثلاثاء وجمعة ابتداءً من الساعة 14. | تحصلين على رقم وتنتظرين حتى يأتي دورك."],
    ["A", "Kostet das etwas?", "هل يكلف شيئاً؟"],
    ["B", "Nur einen kleinen Beitrag, ein bis zwei Euro pro Einkauf. | Bringen Sie bitte eigene Taschen mit.", "فقط مساهمة صغيرة، يورو أو يوروان عن كل مرة. | أحضري من فضلك أكياساً خاصة بك."],
    ["A", "Kann ich mir aussuchen, was ich nehme?", "هل أستطيع أن أختار ما آخذه؟"],
    ["B", "Teilweise. | Es gibt das, was die Supermärkte gespendet haben. | Wenn Sie kein Schweinefleisch essen, sagen Sie es einfach bei der Ausgabe.", "جزئياً. | يوجد ما تبرعت به المتاجر. | إذا كنتِ لا تأكلين لحم الخنزير، قولي ذلك ببساطة عند التوزيع."],
    ["A", "Danke, das ist sehr nett.", "شكراً، هذا لطيف جداً."]
  ],
  phrases: [
    ["Wie funktioniert das?", "كيف يعمل هذا؟"],
    ["einen Nachweis über Ihr Einkommen", "إثبات للدخل"],
    ["Wie viele Personen leben in Ihrem Haushalt?", "كم شخصاً في بيتك؟"],
    ["bis Sie dran sind", "حتى يأتي دورك"],
    ["ein bis zwei Euro pro Einkauf", "يورو أو يوروان كل مرة"],
    ["eigene Taschen mitbringen", "إحضار أكياس خاصة"],
    ["Kann ich mir aussuchen …?", "هل أستطيع أن أختار …؟"],
    ["was die Supermärkte gespendet haben", "ما تبرعت به المتاجر"]
  ],
  vocab: [
    ["die Tafel", "بنك الطعام (Tafel)"],
    ["der Kundenausweis", "بطاقة الزبون"],
    ["die Ausgabe", "التوزيع"],
    ["der Beitrag, Beiträge", "المساهمة / الرسم"],
    ["die Tasche, -n", "الكيس / الحقيبة"],
    ["spenden", "يتبرع"],
    ["das Schweinefleisch", "لحم الخنزير"],
    ["der Ehrenamtliche / der Freiwillige", "المتطوع"]
  ],
  tip: "«Ich bin dran» = جاء دوري. «Wer ist dran?» = دور من؟ عبارة تسمعها في كل طابور. الـTafel يعمل بها متطوعون، والقواعد تختلف من مدينة لأخرى.",
  quiz: [
    { q: "Was braucht Frau Rana zuerst?", qa: "ماذا تحتاج أولاً؟", o: ["Einen Termin", "Einen Kundenausweis", "Ein Rezept"], a: 1, e: "«Zuerst brauchen Sie einen Kundenausweis»." },
    { q: "Wann ist die Ausgabe?", qa: "متى التوزيع؟", o: ["Jeden Tag", "Dienstag und Freitag ab 14 Uhr", "Nur samstags"], a: 1, e: "هذا ما قاله المتطوع." },
    { q: "Was soll sie mitbringen?", qa: "ماذا تحضر؟", o: ["Eigene Taschen", "Einen Stuhl", "Essen"], a: 0, e: "«Bringen Sie bitte eigene Taschen mit»." },
    { q: "Was bedeutet „bis Sie dran sind“?", qa: "ما معنى الجملة؟", o: ["حتى يأتي دورك", "حتى تصلي", "حتى تنتهي"], a: 0, e: "dran sein = يأتي الدور." },
    { q: "Wie viele Personen leben in ihrem Haushalt?", qa: "كم شخصاً في بيتها؟", t: 1, a: ["vier", "4"], s: "Vier.", e: "«Vier: mein Mann, zwei Kinder und ich»." }
  ]
},
{
  id: "amt39", col: "amt", level: 3, topic: "sozial",
  title: "Grundsicherung im Alter für die Mutter", title_ar: "الإعانة الأساسية في الشيخوخة للأم",
  setting_ar: "والدة السيد أحمد (70 سنة) جاءت إلى ألمانيا وليس لها دخل. يسأل في مكتب الشؤون الاجتماعية (Sozialamt).",
  speakers: { A: { name: "Herr Ahmad", role: "ابن", g: "m" }, B: { name: "Frau Kraft", role: "موظفة في Sozialamt", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Meine Mutter ist 70 und lebt seit einem Jahr bei uns. | Sie hat keine Rente. | Gibt es Hilfe für sie?", "نهارك سعيد. | أمي عمرها 70 سنة وتعيش عندنا منذ سنة. | ليس لها معاش تقاعدي. | هل توجد مساعدة لها؟"],
    ["B", "Dafür gibt es die Grundsicherung im Alter, das ist hier beim Sozialamt. | Welchen Aufenthaltstitel hat Ihre Mutter?", "لذلك توجد «الإعانة الأساسية في الشيخوخة»، وهي هنا في Sozialamt. | ما نوع إقامة والدتك؟"],
    ["A", "Sie hat eine Aufenthaltserlaubnis als Flüchtling.", "عندها إقامة كلاجئة."],
    ["B", "Gut, dann kann sie grundsätzlich einen Antrag stellen. | Wir müssen aber auch prüfen, ob Sie als Sohn unterhaltspflichtig sind.", "جيد، إذن يمكنها من حيث المبدأ تقديم طلب. | لكن يجب أن نتحقق أيضاً إن كنت كابن ملزماً بالنفقة عليها."],
    ["A", "Muss ich dann für sie zahlen? | Ich verdiene nicht viel.", "هل يجب أن أدفع لها عندها؟ | أنا لا أكسب كثيراً."],
    ["B", "Kinder müssen in der Regel erst ab einem sehr hohen Einkommen zahlen. | Bei einem normalen Einkommen ist das meistens kein Thema.", "الأبناء ملزمون عادة فقط ابتداءً من دخل مرتفع جداً. | مع دخل عادي لا يُطرح هذا الموضوع غالباً."],
    ["A", "Das beruhigt mich. | Welche Unterlagen brauchen Sie?", "هذا يطمئنني. | ما الأوراق التي تحتاجونها؟"],
    ["B", "Den Pass und Aufenthaltstitel Ihrer Mutter, Kontoauszüge und Angaben zur Wohnsituation, also ob sie Miete an Sie zahlt.", "جواز ووثيقة إقامة والدتك، وكشوف الحساب، ومعلومات عن وضع السكن، أي إن كانت تدفع لك إيجاراً."],
    ["A", "Sie wohnt in unserem Gästezimmer. | Ist das ein Problem?", "هي تسكن في غرفة الضيوف عندنا. | هل هذه مشكلة؟"],
    ["B", "Nein. | Wir können eventuell einen Anteil der Miete berücksichtigen. | Können Sie mit Ihrer Mutter zusammen zum Termin kommen? | Sie muss selbst unterschreiben.", "لا. | قد نأخذ جزءاً من الإيجار بالاعتبار. | هل يمكنك المجيء مع والدتك إلى الموعد؟ | يجب أن توقّع هي بنفسها."],
    ["A", "Ja, natürlich, ich übersetze für sie.", "نعم، طبعاً، سأترجم لها."]
  ],
  phrases: [
    ["Sie hat keine Rente", "ليس لها معاش تقاعدي"],
    ["Gibt es Hilfe für sie?", "هل توجد مساعدة لها؟"],
    ["grundsätzlich einen Antrag stellen", "تقديم طلب من حيث المبدأ"],
    ["ob Sie unterhaltspflichtig sind", "إن كنت ملزماً بالنفقة"],
    ["Ich verdiene nicht viel", "لا أكسب كثيراً"],
    ["Das ist kein Thema", "هذا لا يُطرح / ليس مشكلة"],
    ["Angaben zur Wohnsituation", "معلومات عن وضع السكن"],
    ["einen Anteil der Miete berücksichtigen", "أخذ جزء من الإيجار بالاعتبار"]
  ],
  vocab: [
    ["die Grundsicherung im Alter", "الإعانة الأساسية في الشيخوخة"],
    ["das Sozialamt", "مكتب الشؤون الاجتماعية"],
    ["die Rente, -n", "المعاش التقاعدي"],
    ["unterhaltspflichtig", "ملزم بالنفقة"],
    ["verdienen", "يكسب"],
    ["die Angabe, -n", "المعلومة / البيان"],
    ["der Anteil, -e", "الحصة / الجزء"]
  ],
  tip: "الإعانة للمسنين وذوي العجز الدائم تُطلب من «Sozialamt» لا من الجوب سنتر. الأبناء لا يدفعون عادة إلا إذا كان دخلهم مرتفعاً جداً، لكن اسأل عن وضعك.",
  quiz: [
    { q: "Wie alt ist die Mutter?", qa: "كم عمر الأم؟", o: ["60", "70", "80"], a: 1, e: "«Meine Mutter ist 70»." },
    { q: "Wo beantragt man Grundsicherung im Alter?", qa: "أين تُطلب؟", o: ["Beim Jobcenter", "Beim Sozialamt", "Bei der Bank"], a: 1, e: "«beim Sozialamt»." },
    { q: "Muss Herr Ahmad wahrscheinlich zahlen?", qa: "هل سيدفع على الأرجح؟", o: ["Ja, viel", "Wahrscheinlich nicht, bei normalem Einkommen", "Ja, die Hälfte"], a: 1, e: "«meistens kein Thema»." },
    { q: "Wer muss den Antrag unterschreiben?", qa: "من يوقّع الطلب؟", o: ["Der Sohn", "Die Mutter selbst", "Die Beraterin"], a: 1, e: "«Sie muss selbst unterschreiben»." },
    { q: "Wo wohnt die Mutter? (im …)", qa: "أين تسكن الأم؟", t: 1, a: ["gästezimmer", "im gästezimmer"], s: "Im Gästezimmer.", e: "das Gästezimmer = غرفة الضيوف." }
  ]
},
{
  id: "amt40", col: "amt", level: 1, topic: "sozial",
  title: "In der Kleiderkammer", title_ar: "في مخزن الملابس الخيري",
  setting_ar: "الشتاء قادم، وأطفال السيد مازن يحتاجون معاطف. يذهب إلى مخزن الملابس الخيري التابع للصليب الأحمر.",
  speakers: { A: { name: "Herr Mazen", role: "أب", g: "m" }, B: { name: "Frau Berg", role: "متطوعة", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Meine Kinder brauchen Winterjacken und Schuhe. | Kann man hier etwas bekommen?", "نهارك سعيد. | أطفالي يحتاجون معاطف شتوية وأحذية. | هل يمكن الحصول على شيء هنا؟"],
    ["B", "Ja, gern. | Wie alt sind die Kinder und welche Größen brauchen sie ungefähr?", "نعم، بكل سرور. | كم أعمار الأطفال وما المقاسات التي يحتاجونها تقريباً؟"],
    ["A", "Meine Tochter ist acht, Größe 128. | Mein Sohn ist fünf, Größe 110, und Schuhgröße 29.", "ابنتي عمرها ثماني سنوات، مقاس 128. | وابني خمس سنوات، مقاس 110، ومقاس حذائه 29."],
    ["B", "Schauen Sie mal hier im Regal für Kinder. | Die Jacken sind nach Größe sortiert.", "انظر هنا في رف الأطفال. | المعاطف مرتبة حسب المقاس."],
    ["A", "Die blaue hier ist schön. | Darf meine Tochter sie anprobieren?", "هذا الأزرق جميل. | هل يمكن لابنتي أن تجربه؟"],
    ["B", "Natürlich, da hinten ist ein Spiegel.", "طبعاً، هناك في الخلف مرآة."],
    ["A", "Sie passt perfekt! | Was kostet das?", "إنه مناسب تماماً! | كم يكلف؟"],
    ["B", "Bei uns ist alles gespendet. | Wir nehmen nur einen kleinen symbolischen Betrag, zum Beispiel 50 Cent pro Teil.", "عندنا كل شيء متبرَّع به. | نأخذ فقط مبلغاً رمزياً صغيراً، مثلاً 50 سنتاً لكل قطعة."],
    ["A", "Das ist sehr fair. | Kann ich auch etwas spenden? | Wir haben Babykleidung, die wir nicht mehr brauchen.", "هذا عادل جداً. | هل أستطيع أن أتبرع بشيء؟ | عندنا ملابس رضّع لم نعد نحتاجها."],
    ["B", "Sehr gern! | Bitte sauber und in einer Tüte, Annahme ist montags und mittwochs.", "بكل سرور! | من فضلك نظيفة وفي كيس، والاستلام يومي الإثنين والأربعاء."],
    ["A", "Super, dann bringe ich sie nächste Woche.", "ممتاز، إذن أحضرها الأسبوع القادم."]
  ],
  phrases: [
    ["Kann man hier etwas bekommen?", "هل يمكن الحصول على شيء هنا؟"],
    ["welche Größen sie brauchen", "ما المقاسات التي يحتاجونها"],
    ["nach Größe sortiert", "مرتبة حسب المقاس"],
    ["Darf sie sie anprobieren?", "هل يمكنها أن تجربه؟"],
    ["Sie passt perfekt", "مناسب تماماً"],
    ["ein symbolischer Betrag", "مبلغ رمزي"],
    ["Kann ich auch etwas spenden?", "هل أستطيع أن أتبرع بشيء؟"],
    ["die wir nicht mehr brauchen", "لم نعد نحتاجها"]
  ],
  vocab: [
    ["die Kleiderkammer", "مخزن الملابس الخيري"],
    ["die Winterjacke, -n", "المعطف الشتوي"],
    ["die Größe, -n", "المقاس"],
    ["die Schuhgröße", "مقاس الحذاء"],
    ["anprobieren", "يجرّب (ملابس)"],
    ["der Spiegel, -", "المرآة"],
    ["die Annahme", "الاستلام (للتبرعات)"]
  ],
  tip: "«Welche Größe?» = أي مقاس؟ مقاسات ملابس الأطفال في ألمانيا تُقاس بالطول بالسنتيمتر (110، 128…). الكلمة الأساسية للتجربة: «anprobieren».",
  quiz: [
    { q: "Was brauchen die Kinder?", qa: "ماذا يحتاج الأطفال؟", o: ["Spielzeug", "Winterjacken und Schuhe", "Schulbücher"], a: 1, e: "«Winterjacken und Schuhe»." },
    { q: "Welche Größe hat die Tochter?", qa: "ما مقاس الابنة؟", o: ["110", "128", "29"], a: 1, e: "«Größe 128»." },
    { q: "Was kostet ein Teil ungefähr?", qa: "كم تكلف القطعة تقريباً؟", o: ["10 Euro", "50 Cent", "Nichts, nie"], a: 1, e: "«50 Cent pro Teil»." },
    { q: "Was möchte Herr Mazen spenden?", qa: "بماذا يريد أن يتبرع؟", o: ["Möbel", "Babykleidung", "Geld"], a: 1, e: "«Wir haben Babykleidung»." },
    { q: "Welche Schuhgröße hat der Sohn?", qa: "ما مقاس حذاء الابن؟", t: 1, a: ["29", "neunundzwanzig"], s: "29", e: "«Schuhgröße 29»." }
  ]
},
{
  id: "amt41", col: "amt", level: 3, topic: "sozial",
  title: "Mietschulden: Hilfe bei der Fachstelle Wohnen", title_ar: "ديون الإيجار: مساعدة في مكتب السكن",
  setting_ar: "السيد كريم تأخر في دفع الإيجار شهرين بعد أن فقد عمله. وصلته رسالة تحذير من المالك. يذهب إلى مكتب منع فقدان السكن في البلدية.",
  speakers: { A: { name: "Herr Karim", role: "مستأجر", g: "m" }, B: { name: "Frau Neumann", role: "موظفة في Fachstelle Wohnen", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ich habe zwei Monatsmieten nicht bezahlt und mein Vermieter droht mit der Kündigung. | Ich habe große Angst, die Wohnung zu verlieren.", "نهارك سعيد. | لم أدفع إيجار شهرين والمالك يهدّد بفسخ العقد. | أنا خائف جداً من أن أفقد الشقة."],
    ["B", "Gut, dass Sie sofort gekommen sind. | Je früher, desto besser. | Darf ich den Brief sehen?", "جيد أنك أتيت فوراً. | كلما كان أبكر كان أفضل. | هل يمكنني أن أرى الرسالة؟"],
    ["A", "Hier, das ist eine Mahnung mit einer Frist bis zum 15.", "تفضّلي، هذا إنذار بمهلة حتى يوم 15."],
    ["B", "Warum konnten Sie die Miete nicht zahlen?", "لماذا لم تستطع دفع الإيجار؟"],
    ["A", "Ich habe meinen Job verloren und das Geld vom Jobcenter ist noch nicht da. | Der Antrag läuft noch.", "فقدت عملي ومال الجوب سنتر لم يصل بعد. | الطلب ما زال قيد المعالجة."],
    ["B", "Das ist eine typische Situation. | Ich rufe heute noch beim Jobcenter an, damit Ihr Antrag schneller bearbeitet wird.", "هذا وضع نموذجي. | سأتصل اليوم بالجوب سنتر لكي يُعالَج طلبك بشكل أسرع."],
    ["A", "Und die Schulden? | Das Jobcenter zahlt doch nur die laufende Miete, oder?", "والديون؟ | الجوب سنتر يدفع فقط الإيجار الحالي، أليس كذلك؟"],
    ["B", "Mietschulden können in bestimmten Fällen als Darlehen übernommen werden, wenn sonst Wohnungslosigkeit droht. | Das muss man aber extra beantragen.", "ديون الإيجار يمكن في حالات معينة أن تُتحمَّل كقرض، إذا كان التشرّد يهدّد بغير ذلك. | لكن يجب طلب ذلك بشكل منفصل."],
    ["A", "Soll ich auch mit dem Vermieter sprechen?", "هل يجب أن أتكلم أيضاً مع المالك؟"],
    ["B", "Ja, unbedingt. | Schreiben Sie ihm, dass Sie Hilfe beantragt haben, und bieten Sie eine Ratenzahlung an. | Wir können den Brief gleich zusammen schreiben.", "نعم، بالتأكيد. | اكتب له أنك طلبت مساعدة، واعرض عليه الدفع بالتقسيط. | يمكننا أن نكتب الرسالة الآن معاً."],
    ["A", "Vielen Dank, ich fühle mich schon etwas besser.", "شكراً جزيلاً، أشعر بتحسّن قليلاً."]
  ],
  phrases: [
    ["Er droht mit der Kündigung", "يهدّد بفسخ العقد"],
    ["Je früher, desto besser", "كلما كان أبكر كان أفضل"],
    ["eine Mahnung mit einer Frist", "إنذار بمهلة"],
    ["Der Antrag läuft noch", "الطلب ما زال قيد المعالجة"],
    ["damit Ihr Antrag schneller bearbeitet wird", "لكي يُعالج طلبك أسرع"],
    ["als Darlehen übernehmen", "تحمّل كقرض"],
    ["wenn Wohnungslosigkeit droht", "إذا كان التشرّد يهدد"],
    ["eine Ratenzahlung anbieten", "عرض الدفع بالتقسيط"]
  ],
  vocab: [
    ["die Mietschulden (Pl.)", "ديون الإيجار"],
    ["die Monatsmiete, -n", "إيجار الشهر"],
    ["der Vermieter, -", "المؤجّر / المالك"],
    ["die Mahnung, -en", "الإنذار / التذكير بالدفع"],
    ["das Darlehen, -", "القرض"],
    ["die Wohnungslosigkeit", "التشرّد / فقدان السكن"],
    ["die Fachstelle", "المكتب المختص"]
  ],
  tip: "عند ديون الإيجار لا تنتظر! اذهب فوراً إلى مكتب السكن في البلدية أو إلى استشارة. «Je früher, desto besser» عبارة مفيدة جداً. القواعد الدقيقة تتوقف على حالتك.",
  quiz: [
    { q: "Wie viele Mieten hat Herr Karim nicht bezahlt?", qa: "كم إيجاراً لم يدفع؟", o: ["Eine", "Zwei", "Drei"], a: 1, e: "«zwei Monatsmieten»." },
    { q: "Warum konnte er nicht zahlen?", qa: "لماذا لم يستطع الدفع؟", o: ["Er war im Urlaub", "Er hat den Job verloren und das Geld vom Jobcenter fehlt", "Er hat es vergessen"], a: 1, e: "هذا ما شرحه." },
    { q: "Wie können Mietschulden übernommen werden?", qa: "كيف يمكن تحمّل الديون؟", o: ["Als Geschenk", "Als Darlehen", "Gar nicht"], a: 1, e: "«als Darlehen»." },
    { q: "Was soll er dem Vermieter anbieten?", qa: "ماذا يعرض على المالك؟", o: ["Eine neue Wohnung", "Eine Ratenzahlung", "Einen Anwalt"], a: 1, e: "«bieten Sie eine Ratenzahlung an»." },
    { q: "Ergänzen Sie: „Je früher, desto …“", qa: "أكمل", t: 1, a: ["besser"], s: "besser", e: "كلما كان أبكر كان أفضل." }
  ]
},
{
  id: "amt42", col: "amt", level: 2, topic: "jobcenter",
  title: "Nach der Kündigung: bei der Agentur für Arbeit", title_ar: "بعد إنهاء العقد: في وكالة العمل",
  setting_ar: "تلقّت السيدة ليلى إنهاءً لعقد عملها. ستعمل حتى نهاية الشهر القادم. تتصل بوكالة العمل.",
  speakers: { A: { name: "Frau Laila", role: "موظفة", g: "f" }, B: { name: "Herr Brandt", role: "موظف في Agentur für Arbeit", g: "m" } },
  lines: [
    ["A", "Guten Tag. | Ich habe gestern meine Kündigung bekommen. | Was muss ich jetzt machen?", "نهارك سعيد. | وصلني أمس إنهاء عقد العمل. | ماذا يجب أن أفعل الآن؟"],
    ["B", "Zuerst müssen Sie sich arbeitsuchend melden. | Wann endet Ihr Arbeitsverhältnis?", "أولاً يجب أن تسجّلي نفسك كباحثة عن عمل. | متى تنتهي علاقة العمل؟"],
    ["A", "Am Ende des nächsten Monats.", "في نهاية الشهر القادم."],
    ["B", "Dann ist es weniger als drei Monate. | In diesem Fall müssen Sie sich innerhalb von drei Tagen melden, nachdem Sie von der Kündigung erfahren haben.", "إذن هي أقل من ثلاثة أشهر. | في هذه الحالة يجب أن تسجّلي خلال ثلاثة أيام من معرفتك بالإنهاء."],
    ["A", "Zum Glück rufe ich schon heute an! | Und was passiert, wenn man zu spät ist?", "لحسن الحظ أنا أتصل اليوم! | وماذا يحدث إذا تأخر المرء؟"],
    ["B", "Dann kann es eine Sperrzeit geben, also Sie bekommen für eine Zeit kein Arbeitslosengeld.", "عندها قد تكون هناك فترة حظر، أي لا تحصلين على إعانة البطالة لفترة."],
    ["A", "Verstehe. | Muss ich mich später noch einmal melden?", "فهمت. | هل يجب أن أسجّل مرة أخرى لاحقاً؟"],
    ["B", "Ja. | Spätestens am ersten Tag ohne Arbeit müssen Sie sich zusätzlich arbeitslos melden. | Das geht online oder persönlich.", "نعم. | على الأكثر في أول يوم بلا عمل يجب أن تسجّلي نفسك أيضاً كعاطلة عن العمل. | ذلك ممكن عبر الإنترنت أو شخصياً."],
    ["A", "Welche Unterlagen brauche ich?", "ما الأوراق التي أحتاجها؟"],
    ["B", "Ihre Kündigung, den Arbeitsvertrag und später die Arbeitsbescheinigung von Ihrem Arbeitgeber. | Ich schicke Ihnen einen Termin bei Ihrer Vermittlerin.", "إنهاء العقد، وعقد العمل، ولاحقاً شهادة العمل من صاحب العمل. | سأرسل لك موعداً عند مستشارة التوظيف الخاصة بك."],
    ["A", "Danke, dann bin ich beruhigt.", "شكراً، الآن أنا مطمئنة."]
  ],
  phrases: [
    ["Ich habe meine Kündigung bekommen", "وصلني إنهاء العقد"],
    ["sich arbeitsuchend melden", "التسجيل كباحث عن عمل"],
    ["Wann endet Ihr Arbeitsverhältnis?", "متى تنتهي علاقة العمل؟"],
    ["innerhalb von drei Tagen", "خلال ثلاثة أيام"],
    ["nachdem Sie davon erfahren haben", "بعد أن عرفتِ بذلك"],
    ["wenn man zu spät ist", "إذا تأخر المرء"],
    ["sich arbeitslos melden", "التسجيل كعاطل عن العمل"],
    ["Dann bin ich beruhigt", "الآن أنا مطمئن"]
  ],
  vocab: [
    ["die Agentur für Arbeit", "وكالة العمل"],
    ["arbeitsuchend", "باحث عن عمل"],
    ["arbeitslos", "عاطل عن العمل"],
    ["das Arbeitsverhältnis", "علاقة العمل"],
    ["die Sperrzeit", "فترة الحظر (من الإعانة)"],
    ["das Arbeitslosengeld", "إعانة البطالة"],
    ["die Arbeitsbescheinigung", "شهادة العمل (من صاحب العمل)"]
  ],
  tip: "قاعدة مهمة: سجّل كباحث عن عمل قبل 3 أشهر من انتهاء العمل، أو خلال 3 أيام إذا عرفت متأخراً. وفي أول يوم بلا عمل سجّل كعاطل. «arbeitsuchend» و«arbeitslos» خطوتان مختلفتان.",
  quiz: [
    { q: "Was hat Frau Laila gestern bekommen?", qa: "ماذا وصلها أمس؟", o: ["Einen neuen Job", "Ihre Kündigung", "Einen Bescheid"], a: 1, e: "«meine Kündigung»." },
    { q: "Innerhalb von wie vielen Tagen muss sie sich melden?", qa: "خلال كم يوم يجب أن تسجّل؟", o: ["Eine Woche", "Drei Tage", "Drei Monate"], a: 1, e: "«innerhalb von drei Tagen»." },
    { q: "Was ist eine Sperrzeit?", qa: "ما هي فترة الحظر؟", o: ["Ein Urlaub", "Eine Zeit ohne Arbeitslosengeld", "Eine Probezeit"], a: 1, e: "«für eine Zeit kein Arbeitslosengeld»." },
    { q: "Wann muss sie sich arbeitslos melden?", qa: "متى تسجّل كعاطلة؟", o: ["Sofort heute", "Spätestens am ersten Tag ohne Arbeit", "Nach drei Monaten"], a: 1, e: "هذا ما قاله الموظف." },
    { q: "Welche Bescheinigung kommt vom Arbeitgeber?", qa: "أي شهادة تأتي من صاحب العمل؟", t: 1, a: ["arbeitsbescheinigung", "die arbeitsbescheinigung"], s: "Die Arbeitsbescheinigung.", e: "شهادة العمل." }
  ]
},
{
  id: "amt43", col: "amt", level: 3, topic: "familie",
  title: "Kinderzuschlag beantragen", title_ar: "طلب علاوة الأطفال",
  setting_ar: "السيد عمر يعمل بدوام كامل لكن الراتب بالكاد يكفي لعائلته المكونة من خمسة أفراد. زميله أخبره عن «Kinderzuschlag». يسأل في استشارة العائلة.",
  speakers: { A: { name: "Herr Omar", role: "أب", g: "m" }, B: { name: "Frau Schulte", role: "مستشارة عائلية", g: "f" } },
  lines: [
    ["A", "Ich arbeite Vollzeit, aber mit drei Kindern reicht das Geld kaum. | Ein Kollege hat mir vom Kinderzuschlag erzählt. | Was ist das genau?", "أعمل بدوام كامل، لكن مع ثلاثة أطفال المال بالكاد يكفي. | زميل أخبرني عن علاوة الأطفال. | ما هي بالضبط؟"],
    ["B", "Der Kinderzuschlag ist für Eltern, die genug für sich selbst verdienen, aber nicht genug für die ganze Familie. | Er wird zusätzlich zum Kindergeld gezahlt.", "علاوة الأطفال للأهل الذين يكسبون ما يكفي لأنفسهم، لكن ليس ما يكفي للعائلة كلها. | وتُدفع بالإضافة إلى مخصصات الأطفال."],
    ["A", "Wo beantragt man ihn?", "أين تُطلب؟"],
    ["B", "Bei der Familienkasse, genau wie das Kindergeld. | Am einfachsten geht es online.", "في صندوق الأسرة، تماماً مثل مخصصات الأطفال. | الأسهل عبر الإنترنت."],
    ["A", "Wie viel bekommt man?", "كم يحصل المرء؟"],
    ["B", "Das hängt vom Einkommen, von der Miete und vom Alter der Kinder ab. | Auf der Website der Familienkasse gibt es einen KiZ-Lotsen, da können Sie das vorher prüfen.", "يتوقف ذلك على الدخل والإيجار وأعمار الأطفال. | في موقع صندوق الأسرة توجد أداة «KiZ-Lotse»، يمكنك أن تتحقق بها مسبقاً."],
    ["A", "Gibt es noch andere Vorteile?", "هل توجد مزايا أخرى؟"],
    ["B", "Ja, wer Kinderzuschlag bekommt, kann auch Leistungen für Bildung und Teilhabe bekommen, zum Beispiel das Schulbedarfspaket. | Und man kann von den Kita-Gebühren befreit werden.", "نعم، من يحصل على علاوة الأطفال يمكنه أيضاً الحصول على مساعدات التعليم والمشاركة، مثل حزمة المستلزمات المدرسية. | ويمكن الإعفاء من رسوم الروضة."],
    ["A", "Und brauche ich viele Unterlagen?", "وهل أحتاج أوراقاً كثيرة؟"],
    ["B", "Vor allem Ihre Gehaltsabrechnungen der letzten sechs Monate, den Mietvertrag und Nachweise über die Nebenkosten.", "بشكل خاص كشوف رواتبك للأشهر الستة الأخيرة، وعقد الإيجار، وإثباتات التكاليف الإضافية."],
    ["A", "Super, dann probiere ich heute Abend den KiZ-Lotsen aus.", "ممتاز، إذن سأجرب أداة KiZ-Lotse هذا المساء."]
  ],
  phrases: [
    ["Das Geld reicht kaum", "المال بالكاد يكفي"],
    ["Was ist das genau?", "ما هو بالضبط؟"],
    ["genug für sich selbst verdienen", "يكسب ما يكفي لنفسه"],
    ["zusätzlich zum Kindergeld", "بالإضافة إلى مخصصات الأطفال"],
    ["Am einfachsten geht es online", "الأسهل عبر الإنترنت"],
    ["das vorher prüfen", "التحقق من ذلك مسبقاً"],
    ["Gibt es noch andere Vorteile?", "هل توجد مزايا أخرى؟"],
    ["die Gehaltsabrechnungen der letzten sechs Monate", "كشوف الراتب للأشهر الستة الأخيرة"]
  ],
  vocab: [
    ["der Kinderzuschlag (KiZ)", "علاوة الأطفال"],
    ["die Familienkasse", "صندوق الأسرة"],
    ["Vollzeit", "دوام كامل"],
    ["der Vorteil, -e", "الميزة"],
    ["die Bildung und Teilhabe", "التعليم والمشاركة"],
    ["die Kita-Gebühren (Pl.)", "رسوم الروضة"],
    ["die Gehaltsabrechnung, -en", "كشف الراتب"]
  ],
  tip: "لا نذكر مبالغ لأنها تتغير. استخدم أداة «KiZ-Lotse» على موقع Familienkasse لتعرف إن كان لك حق. الكلمة المهمة: «zusätzlich» = بالإضافة.",
  quiz: [
    { q: "Für wen ist der Kinderzuschlag?", qa: "لمن العلاوة؟", o: ["Für Studenten", "Für Eltern mit kleinem Einkommen", "Für Rentner"], a: 1, e: "هذا ما شرحته المستشارة." },
    { q: "Wo beantragt man ihn?", qa: "أين تُطلب؟", o: ["Beim Jobcenter", "Bei der Familienkasse", "Bei der Schule"], a: 1, e: "«Bei der Familienkasse»." },
    { q: "Wovon hängt die Höhe ab?", qa: "على ماذا يتوقف المبلغ؟", o: ["Nur vom Namen", "Einkommen, Miete und Alter der Kinder", "Vom Wetter"], a: 1, e: "هذا ما قالته." },
    { q: "Welche Gehaltsabrechnungen braucht man?", qa: "أي كشوف راتب؟", o: ["Vom letzten Jahr", "Der letzten sechs Monate", "Nur eine"], a: 1, e: "«der letzten sechs Monate»." },
    { q: "Wie heißt das Online-Tool? (KiZ-…)", qa: "ما اسم الأداة؟", t: 1, a: ["lotse", "kiz-lotse", "kiz lotse"], s: "KiZ-Lotse.", e: "der Lotse = المرشد." }
  ]
},
{
  id: "amt44", col: "amt", level: 1, topic: "amt",
  title: "Die Sozialversicherungsnummer", title_ar: "رقم التأمين الاجتماعي",
  setting_ar: "السيدة نادية ستبدأ عملاً جديداً. صاحب العمل يطلب رقم التأمين الاجتماعي ولا تعرف أين هو. تتصل بشركة التأمين الصحي.",
  speakers: { A: { name: "Frau Nadia", role: "عاملة جديدة", g: "f" }, B: { name: "Herr Vogel", role: "موظف في Krankenkasse", g: "m" } },
  lines: [
    ["A", "Guten Tag. | Ich fange nächste Woche einen neuen Job an. | Mein Chef braucht meine Sozialversicherungsnummer. | Wo finde ich die?", "نهارك سعيد. | سأبدأ الأسبوع القادم عملاً جديداً. | مديري يحتاج رقم التأمين الاجتماعي. | أين أجده؟"],
    ["B", "Haben Sie schon einmal in Deutschland gearbeitet?", "هل عملتِ في ألمانيا من قبل؟"],
    ["A", "Ja, einen Minijob vor zwei Jahren.", "نعم، عملاً صغيراً (Minijob) قبل سنتين."],
    ["B", "Dann haben Sie schon eine Nummer. | Sie haben damals einen Brief von der Rentenversicherung bekommen.", "إذن لديك رقم بالفعل. | وصلتك آنذاك رسالة من مؤسسة التأمين التقاعدي."],
    ["A", "Den Brief finde ich leider nicht mehr.", "للأسف لم أعد أجد الرسالة."],
    ["B", "Kein Problem. | Ich kann Ihnen die Nummer nach einer Prüfung Ihrer Daten sagen. | Ihr Geburtsdatum, bitte?", "لا مشكلة. | يمكنني أن أخبرك بالرقم بعد التحقق من بياناتك. | تاريخ ميلادك من فضلك؟"],
    ["A", "Der 3. März 1994.", "3 آذار 1994."],
    ["B", "Danke. | Ich schicke Ihnen die Nummer zur Sicherheit per Post. | Sie kommt in zwei bis drei Tagen.", "شكراً. | سأرسل لك الرقم بالبريد للأمان. | سيصل خلال يومين أو ثلاثة."],
    ["A", "Ist das schnell genug für meinen Chef?", "هل هذا سريع بما يكفي لمديري؟"],
    ["B", "Ja, das ist normal. | Sagen Sie ihm einfach, dass die Nummer unterwegs ist.", "نعم، هذا عادي. | قولي له ببساطة إن الرقم في الطريق."],
    ["A", "Danke schön!", "شكراً جزيلاً!"]
  ],
  phrases: [
    ["Ich fange einen neuen Job an", "سأبدأ عملاً جديداً"],
    ["Wo finde ich die?", "أين أجده؟"],
    ["Haben Sie schon einmal … gearbeitet?", "هل عملتِ من قبل …؟"],
    ["Den Brief finde ich nicht mehr", "لم أعد أجد الرسالة"],
    ["nach einer Prüfung Ihrer Daten", "بعد التحقق من بياناتك"],
    ["zur Sicherheit", "للأمان"],
    ["Die Nummer ist unterwegs", "الرقم في الطريق"],
    ["Ist das schnell genug?", "هل هذا سريع بما يكفي؟"]
  ],
  vocab: [
    ["die Sozialversicherungsnummer", "رقم التأمين الاجتماعي"],
    ["die Rentenversicherung", "التأمين التقاعدي"],
    ["der Minijob, -s", "عمل صغير (بدخل محدود)"],
    ["das Geburtsdatum", "تاريخ الميلاد"],
    ["die Prüfung", "التحقق / الفحص"],
    ["unterwegs", "في الطريق"]
  ],
  tip: "رقم التأمين الاجتماعي يبقى معك مدى الحياة. احفظ الرسالة جيداً! يمكن أن تسأل عنه شركة التأمين الصحي أو مؤسسة التأمين التقاعدي.",
  quiz: [
    { q: "Wann fängt Frau Nadia an?", qa: "متى تبدأ؟", o: ["Morgen", "Nächste Woche", "Nächsten Monat"], a: 1, e: "«nächste Woche»." },
    { q: "Wer hat ihr damals den Brief geschickt?", qa: "من أرسل الرسالة آنذاك؟", o: ["Das Jobcenter", "Die Rentenversicherung", "Der Chef"], a: 1, e: "«von der Rentenversicherung»." },
    { q: "Wie bekommt sie die Nummer jetzt?", qa: "كيف تحصل على الرقم الآن؟", o: ["Per SMS", "Per Post", "Persönlich"], a: 1, e: "«per Post»." },
    { q: "Was bedeutet „unterwegs“?", qa: "ما معنى unterwegs؟", o: ["في الطريق", "ضائع", "جاهز"], a: 0, e: "unterwegs = في الطريق." },
    { q: "Wann ist Frau Nadia geboren? (Jahr)", qa: "في أي سنة وُلدت؟", t: 1, a: ["1994", "neunzehnhundertvierundneunzig"], s: "1994", e: "«Der 3. März 1994»." }
  ]
},
{
  id: "amt45", col: "amt", level: 2, topic: "amt",
  title: "Steuer-ID und Steuererklärung", title_ar: "رقم الضريبة والإقرار الضريبي",
  setting_ar: "السيد باسل عمل سنة كاملة. زميله قال إنه قد يسترد مالاً من مكتب الضرائب. يذهب إلى جمعية مساعدة ضريبية (Lohnsteuerhilfeverein).",
  speakers: { A: { name: "Herr Basel", role: "عامل", g: "m" }, B: { name: "Frau Hoffmann", role: "مستشارة ضريبية", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ein Kollege hat gesagt, ich soll eine Steuererklärung machen. | Lohnt sich das für mich?", "نهارك سعيد. | قال زميل إنه يجب أن أقدم إقراراً ضريبياً. | هل يستحق ذلك بالنسبة لي؟"],
    ["B", "Oft lohnt es sich, ja. | Fahren Sie mit dem Auto zur Arbeit? | Wie weit ist das?", "غالباً يستحق، نعم. | هل تذهب بالسيارة إلى العمل؟ | كم المسافة؟"],
    ["A", "Ja, 25 Kilometer jeden Tag, von Wesel nach Duisburg.", "نعم، 25 كيلومتراً كل يوم، من فيزل إلى دويسبورغ."],
    ["B", "Das ist gut, die Fahrtkosten können Sie absetzen. | Haben Sie auch Arbeitskleidung oder Fortbildungen selbst bezahlt?", "هذا جيد، تكاليف الطريق يمكنك خصمها. | هل دفعت أيضاً بنفسك ثمن ملابس عمل أو دورات تدريبية؟"],
    ["A", "Ja, Sicherheitsschuhe. | Die Quittung habe ich noch.", "نعم، أحذية سلامة. | الإيصال ما زال عندي."],
    ["B", "Sehr gut, bringen Sie alle Quittungen mit. | Ich brauche außerdem Ihre Steuer-ID und die Lohnsteuerbescheinigung von Ihrem Arbeitgeber.", "ممتاز، أحضر كل الإيصالات. | أحتاج أيضاً رقمك الضريبي وشهادة ضريبة الأجر من صاحب العمل."],
    ["A", "Wo finde ich meine Steuer-ID?", "أين أجد رقمي الضريبي؟"],
    ["B", "Sie steht auf Ihrer Lohnabrechnung und auf der Lohnsteuerbescheinigung. | Sie können sie auch beim Bundeszentralamt für Steuern neu anfordern.", "هو مكتوب على كشف راتبك وعلى شهادة ضريبة الأجر. | ويمكنك أيضاً طلبه من جديد من المكتب الاتحادي المركزي للضرائب."],
    ["A", "Bis wann muss ich die Steuererklärung abgeben?", "حتى متى يجب أن أسلّم الإقرار؟"],
    ["B", "Wenn Sie freiwillig abgeben, haben Sie bis zu vier Jahre Zeit. | Die genauen Fristen prüfen wir für Sie, und die Mitgliedschaft im Verein kostet einen Beitrag, der vom Einkommen abhängt.", "إذا كنت تسلّمه طوعياً، فلديك حتى أربع سنوات. | المهل الدقيقة نتحقق منها لك، والعضوية في الجمعية تكلف رسماً يتوقف على الدخل."],
    ["A", "Gut, dann mache ich einen Termin.", "جيد، إذن أحجز موعداً."]
  ],
  phrases: [
    ["Lohnt sich das für mich?", "هل يستحق ذلك بالنسبة لي؟"],
    ["Wie weit ist das?", "كم المسافة؟"],
    ["die Fahrtkosten absetzen", "خصم تكاليف الطريق"],
    ["Die Quittung habe ich noch", "الإيصال ما زال عندي"],
    ["Sie steht auf Ihrer Lohnabrechnung", "مكتوب على كشف راتبك"],
    ["neu anfordern", "طلب من جديد"],
    ["Bis wann muss ich … abgeben?", "حتى متى يجب أن أسلّم …؟"],
    ["freiwillig abgeben", "تسليم طوعي"]
  ],
  vocab: [
    ["die Steuererklärung, -en", "الإقرار الضريبي"],
    ["die Steuer-ID", "الرقم الضريبي"],
    ["das Finanzamt", "مكتب الضرائب"],
    ["absetzen", "يخصم (من الضريبة)"],
    ["die Quittung, -en", "الإيصال"],
    ["die Lohnsteuerbescheinigung", "شهادة ضريبة الأجر"],
    ["der Lohnsteuerhilfeverein", "جمعية مساعدة ضريبة الأجر"]
  ],
  tip: "كثير من العمّال يستردون مالاً من الإقرار الضريبي. احتفظ بكل الإيصالات! «Lohnt sich das?» = هل يستحق؟ عبارة مفيدة في كل مكان. المهل تختلف حسب الحالة، فاسأل مستشاراً.",
  quiz: [
    { q: "Wie weit fährt Herr Basel zur Arbeit?", qa: "كم يسافر إلى العمل؟", o: ["5 km", "25 km", "50 km"], a: 1, e: "«25 Kilometer»." },
    { q: "Was hat er selbst bezahlt?", qa: "ماذا دفع بنفسه؟", o: ["Eine Uhr", "Sicherheitsschuhe", "Ein Handy"], a: 1, e: "«Sicherheitsschuhe»." },
    { q: "Wo steht die Steuer-ID?", qa: "أين يُكتب الرقم الضريبي؟", o: ["Im Pass", "Auf der Lohnabrechnung", "Auf dem Führerschein"], a: 1, e: "«auf Ihrer Lohnabrechnung»." },
    { q: "Was bedeutet „absetzen“ hier?", qa: "ما معنى absetzen هنا؟", o: ["يخصم من الضريبة", "يضع", "يلغي"], a: 0, e: "Fahrtkosten absetzen = خصم تكاليف الطريق." },
    { q: "Was soll er alles mitbringen? (alle …)", qa: "ماذا يحضر كلها؟", t: 1, a: ["quittungen", "alle quittungen"], s: "Alle Quittungen.", e: "die Quittung = الإيصال." }
  ]
},
{
  id: "amt46", col: "amt", level: 1, topic: "amt",
  title: "Ein Konto bei der Bank eröffnen", title_ar: "فتح حساب في البنك",
  setting_ar: "السيد طارق يحتاج حساباً بنكياً لكي يحصل على راتبه. يذهب إلى فرع بنك في وسط المدينة.",
  speakers: { A: { name: "Herr Tarek", role: "زبون", g: "m" }, B: { name: "Frau Kaya", role: "موظفة بنك", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ich möchte ein Girokonto eröffnen.", "نهارك سعيد. | أريد أن أفتح حساباً جارياً."],
    ["B", "Gern. | Haben Sie einen Termin?", "بكل سرور. | هل عندك موعد؟"],
    ["A", "Nein, leider nicht. | Geht es trotzdem?", "لا، للأسف. | هل يمكن مع ذلك؟"],
    ["B", "Ich habe in zehn Minuten Zeit. | Haben Sie Ihren Ausweis oder Pass und die Meldebescheinigung dabei?", "عندي وقت بعد عشر دقائق. | هل معك هويتك أو جوازك وشهادة السكن؟"],
    ["A", "Ich habe meinen Aufenthaltstitel und die Meldebescheinigung. | Mein Pass ist leider abgelaufen.", "معي وثيقة الإقامة وشهادة السكن. | جوازي للأسف منتهي الصلاحية."],
    ["B", "Das sollte reichen. | Jeder hat in Deutschland das Recht auf ein Basiskonto, auch ohne festes Einkommen.", "هذا ينبغي أن يكفي. | لكل شخص في ألمانيا الحق في حساب أساسي، حتى بدون دخل ثابت."],
    ["A", "Was kostet das Konto im Monat?", "كم يكلف الحساب في الشهر؟"],
    ["B", "Das steht in unserem Preisverzeichnis. | Ich gebe Ihnen die Übersicht mit, dann können Sie in Ruhe vergleichen.", "ذلك مكتوب في قائمة أسعارنا. | سأعطيك الملخص، فتستطيع أن تقارن بهدوء."],
    ["A", "Bekomme ich auch eine Karte?", "هل أحصل أيضاً على بطاقة؟"],
    ["B", "Ja, eine Debitkarte. | Die Karte und die PIN kommen getrennt per Post.", "نعم، بطاقة خصم مباشر. | البطاقة والرقم السري يصلان منفصلين بالبريد."],
    ["A", "Und meine IBAN? | Mein Chef braucht sie schnell.", "ورقم الآيبان؟ | مديري يحتاجه بسرعة."],
    ["B", "Die IBAN bekommen Sie heute direkt nach der Eröffnung.", "رقم الآيبان تحصل عليه اليوم مباشرة بعد الفتح."]
  ],
  phrases: [
    ["ein Girokonto eröffnen", "فتح حساب جارٍ"],
    ["Geht es trotzdem?", "هل يمكن مع ذلك؟"],
    ["Mein Pass ist abgelaufen", "جوازي منتهي الصلاحية"],
    ["Das sollte reichen", "هذا ينبغي أن يكفي"],
    ["das Recht auf ein Basiskonto", "الحق في حساب أساسي"],
    ["in Ruhe vergleichen", "المقارنة بهدوء"],
    ["getrennt per Post", "منفصلين بالبريد"],
    ["direkt nach der Eröffnung", "مباشرة بعد الفتح"]
  ],
  vocab: [
    ["das Girokonto, -konten", "الحساب الجاري"],
    ["das Basiskonto", "الحساب الأساسي"],
    ["abgelaufen", "منتهي الصلاحية"],
    ["das Preisverzeichnis", "قائمة الأسعار"],
    ["die Debitkarte", "بطاقة الخصم المباشر"],
    ["die PIN", "الرقم السري"],
    ["die IBAN", "رقم الحساب الدولي"]
  ],
  tip: "لكل شخص مقيم قانونياً في الاتحاد الأوروبي الحق في «Basiskonto». لا تعطِ رقمك السري لأحد، والبنك لا يسأل عنه أبداً بالهاتف.",
  quiz: [
    { q: "Was möchte Herr Tarek eröffnen?", qa: "ماذا يريد أن يفتح؟", o: ["Ein Sparbuch", "Ein Girokonto", "Eine Firma"], a: 1, e: "«ein Girokonto»." },
    { q: "Was ist mit seinem Pass?", qa: "ما مشكلة جوازه؟", o: ["Er ist verloren", "Er ist abgelaufen", "Er ist neu"], a: 1, e: "«abgelaufen»." },
    { q: "Wie kommen Karte und PIN?", qa: "كيف تصل البطاقة والرقم السري؟", o: ["Zusammen", "Getrennt per Post", "Per E-Mail"], a: 1, e: "«getrennt per Post»." },
    { q: "Wann bekommt er die IBAN?", qa: "متى يحصل على الآيبان؟", o: ["Nach einer Woche", "Heute direkt", "Nie"], a: 1, e: "«heute direkt»." },
    { q: "In wie vielen Minuten hat die Beraterin Zeit?", qa: "بعد كم دقيقة؟", t: 1, a: ["zehn", "10"], s: "zehn", e: "«in zehn Minuten»." }
  ]
},
{
  id: "amt47", col: "amt", level: 1, topic: "beratung",
  title: "Eine Begleitung zum Termin", title_ar: "مرافق إلى الموعد",
  setting_ar: "السيدة سهى لديها موعد صعب في مكتب الأجانب. تسأل في مركز التطوع إن كان يمكن لأحد أن يرافقها.",
  speakers: { A: { name: "Frau Suha", role: "مُراجعة", g: "f" }, B: { name: "Herr Klein", role: "منسق متطوعين", g: "m" } },
  lines: [
    ["A", "Hallo. | Ich habe nächste Woche einen Termin bei der Ausländerbehörde. | Ich habe Angst, dass ich nicht alles verstehe.", "مرحباً. | عندي موعد الأسبوع القادم في مكتب الأجانب. | أخاف ألّا أفهم كل شيء."],
    ["B", "Das verstehe ich gut. | Wir haben ehrenamtliche Begleiter, manche sprechen auch Arabisch.", "أفهم ذلك جيداً. | عندنا مرافقون متطوعون، بعضهم يتكلم العربية أيضاً."],
    ["A", "Das wäre super! | Was kostet das?", "هذا سيكون رائعاً! | كم يكلف؟"],
    ["B", "Nichts, das ist kostenlos. | Wann genau ist der Termin?", "لا شيء، مجاني. | متى بالضبط الموعد؟"],
    ["A", "Am Mittwoch um 9:30 Uhr.", "يوم الأربعاء الساعة 9:30."],
    ["B", "Ich frage Frau Haddad, sie hat mittwochs meistens Zeit. | Darf ich ihr Ihre Telefonnummer geben?", "سأسأل السيدة حداد، هي غالباً متفرغة أيام الأربعاء. | هل يمكنني أن أعطيها رقم هاتفك؟"],
    ["A", "Ja, gern. | Muss ich vorher etwas unterschreiben?", "نعم، بكل سرور. | هل يجب أن أوقّع شيئاً قبل ذلك؟"],
    ["B", "Ja, eine kurze Schweigepflichtentbindung, damit die Begleiterin mit der Behörde über Ihren Fall sprechen darf.", "نعم، تصريحاً قصيراً بالإعفاء من واجب السرية، لكي يُسمح للمرافِقة بالتكلم مع الدائرة عن حالتك."],
    ["A", "Verstehe. | Kann sie auch übersetzen?", "فهمت. | هل يمكنها أن تترجم أيضاً؟"],
    ["B", "Sie kann helfen, aber sie ist keine vereidigte Dolmetscherin. | Bei sehr wichtigen Gesprächen kann die Behörde manchmal einen Dolmetscher organisieren, fragen Sie danach.", "تستطيع أن تساعد، لكنها ليست مترجمة محلَّفة. | في المحادثات المهمة جداً قد تنظم الدائرة أحياناً مترجماً، اسألي عن ذلك."],
    ["A", "Gut, vielen Dank für Ihre Hilfe.", "جيد، شكراً جزيلاً على مساعدتك."]
  ],
  phrases: [
    ["Ich habe Angst, dass ich nicht alles verstehe", "أخاف ألّا أفهم كل شيء"],
    ["Das wäre super!", "هذا سيكون رائعاً!"],
    ["Das ist kostenlos", "هذا مجاني"],
    ["Sie hat mittwochs meistens Zeit", "هي غالباً متفرغة أيام الأربعاء"],
    ["Darf ich ihr Ihre Telefonnummer geben?", "هل يمكنني أن أعطيها رقمك؟"],
    ["über Ihren Fall sprechen", "التكلم عن حالتك"],
    ["fragen Sie danach", "اسألي عن ذلك"]
  ],
  vocab: [
    ["die Begleitung", "المرافقة"],
    ["ehrenamtlich", "تطوعي"],
    ["der Begleiter, - / die Begleiterin, -nen", "المرافق / المرافقة"],
    ["kostenlos", "مجاني"],
    ["die Schweigepflichtentbindung", "التصريح بالإعفاء من واجب السرية"],
    ["vereidigt", "محلَّف"],
    ["der Dolmetscher, -", "المترجم الشفهي"]
  ],
  tip: "لا تذهب وحدك إذا كان الموعد صعباً. اسأل في مراكز التطوع أو استشارة المهاجرين عن «Begleitung». وتستطيع دائماً أن تقول: «Können Sie das bitte langsamer sagen?»",
  quiz: [
    { q: "Wo hat Frau Suha den Termin?", qa: "أين موعدها؟", o: ["Beim Arzt", "Bei der Ausländerbehörde", "Beim Jobcenter"], a: 1, e: "«bei der Ausländerbehörde»." },
    { q: "Was kostet die Begleitung?", qa: "كم تكلف المرافقة؟", o: ["20 Euro", "Nichts", "5 Euro"], a: 1, e: "«kostenlos»." },
    { q: "Wann ist der Termin?", qa: "متى الموعد؟", o: ["Montag 9 Uhr", "Mittwoch 9:30 Uhr", "Freitag 10 Uhr"], a: 1, e: "«Am Mittwoch um 9:30 Uhr»." },
    { q: "Ist Frau Haddad eine vereidigte Dolmetscherin?", qa: "هل هي مترجمة محلّفة؟", o: ["Ja", "Nein", "Das weiß man nicht"], a: 1, e: "«sie ist keine vereidigte Dolmetscherin»." },
    { q: "Wie heißt die Begleiterin? (Frau …)", qa: "ما اسم المرافقة؟", t: 1, a: ["haddad", "frau haddad"], s: "Frau Haddad.", e: "اسم عائلة." }
  ]
},
{
  id: "amt48", col: "amt", level: 2, topic: "jobcenter",
  title: "Hotline: Das Geld ist nicht da", title_ar: "الخط الساخن: المال لم يصل",
  setting_ar: "اليوم هو أول الشهر ولم يصل مال الجوب سنتر إلى حساب السيدة عبير. تتصل بالخط الساخن.",
  speakers: { A: { name: "Frau Abeer", role: "مستفيدة", g: "f" }, B: { name: "Herr Pohl", role: "موظف الخط الساخن", g: "m" } },
  lines: [
    ["A", "Guten Morgen. | Heute ist der Erste, aber das Geld vom Jobcenter ist nicht auf meinem Konto.", "صباح الخير. | اليوم أول الشهر، لكن مال الجوب سنتر ليس في حسابي."],
    ["B", "Ich schaue nach. | Wie ist Ihre Kundennummer oder Ihre BG-Nummer?", "سأتحقق. | ما رقم الزبون أو رقم مجموعة الاحتياج؟"],
    ["A", "Die Nummer steht auf dem Bescheid: 34-B-12.", "الرقم مكتوب على القرار: 34-B-12."],
    ["B", "Danke. | Ich sehe, dass Ihr Weiterbewilligungsantrag noch nicht bearbeitet ist.", "شكراً. | أرى أن طلب التمديد لم يُعالَج بعد."],
    ["A", "Aber ich habe ihn vor drei Wochen abgegeben!", "لكنني سلمته قبل ثلاثة أسابيع!"],
    ["B", "Er ist auch angekommen. | Es fehlt aber noch ein Kontoauszug von Oktober.", "وقد وصل أيضاً. | لكن ما زال ينقص كشف حساب لشهر تشرين الأول."],
    ["A", "Das wusste ich nicht. | Ich habe keinen Brief bekommen.", "لم أكن أعرف ذلك. | لم تصلني رسالة."],
    ["B", "Das tut mir leid. | Können Sie den Auszug heute im Jobcenter-Postfach online hochladen?", "آسف لذلك. | هل يمكنك أن ترفعي الكشف اليوم عبر الإنترنت في صندوق بريد الجوب سنتر؟"],
    ["A", "Ja, sofort. | Aber ich habe kein Geld für Essen und die Kinder.", "نعم، فوراً. | لكن ليس عندي مال للطعام والأطفال."],
    ["B", "Ich verstehe. | Ich schreibe eine Notiz an Ihre Sachbearbeiterin, dass es dringend ist. | Wenn Sie heute gar nichts mehr haben, gehen Sie bitte persönlich zum Jobcenter und fragen nach einem Vorschuss.", "أفهم. | سأكتب ملاحظة لموظفتك أن الأمر عاجل. | إذا لم يكن عندك أي شيء اليوم، اذهبي من فضلك شخصياً إلى الجوب سنتر واسألي عن سلفة."],
    ["A", "Danke, ich lade den Auszug jetzt hoch und komme dann vorbei.", "شكراً، سأرفع الكشف الآن ثم أمرّ."]
  ],
  phrases: [
    ["Heute ist der Erste", "اليوم أول الشهر"],
    ["Ich schaue nach", "سأتحقق"],
    ["noch nicht bearbeitet", "لم يُعالج بعد"],
    ["Er ist auch angekommen", "وقد وصل أيضاً"],
    ["Es fehlt noch …", "ما زال ينقص …"],
    ["Das wusste ich nicht", "لم أكن أعرف ذلك"],
    ["online hochladen", "رفع عبر الإنترنت"],
    ["nach einem Vorschuss fragen", "السؤال عن سلفة"]
  ],
  vocab: [
    ["die Hotline", "الخط الساخن"],
    ["die BG-Nummer", "رقم مجموعة الاحتياج"],
    ["der Weiterbewilligungsantrag", "طلب التمديد"],
    ["der Kontoauszug, -auszüge", "كشف الحساب"],
    ["hochladen", "يرفع (ملفاً)"],
    ["dringend", "عاجل"],
    ["der Vorschuss", "السلفة"]
  ],
  tip: "إذا لم يصل المال، اتصل فوراً واسأل: «Fehlt noch etwas?» غالباً تنقص ورقة. في الحالات العاجلة جداً اسأل في الجوب سنتر عن «Vorschuss».",
  quiz: [
    { q: "Was ist das Problem?", qa: "ما المشكلة؟", o: ["Die Wohnung ist kalt", "Das Geld ist nicht auf dem Konto", "Der Bescheid ist falsch"], a: 1, e: "«das Geld … ist nicht auf meinem Konto»." },
    { q: "Was fehlt noch?", qa: "ماذا ينقص؟", o: ["Der Pass", "Ein Kontoauszug von Oktober", "Ein Foto"], a: 1, e: "«ein Kontoauszug von Oktober»." },
    { q: "Wie soll sie den Auszug schicken?", qa: "كيف ترسل الكشف؟", o: ["Per Fax", "Online hochladen", "Per Brief in einem Monat"], a: 1, e: "«online hochladen»." },
    { q: "Was kann sie in einem Notfall fragen?", qa: "ماذا تسأل في الطوارئ؟", o: ["Nach einem Kredit", "Nach einem Vorschuss", "Nach einer Wohnung"], a: 1, e: "«fragen nach einem Vorschuss»." },
    { q: "Vor wie vielen Wochen hat sie den Antrag abgegeben?", qa: "قبل كم أسبوع؟", t: 1, a: ["drei", "3"], s: "drei", e: "«vor drei Wochen»." }
  ]
},
{
  id: "amt49", col: "amt", level: 3, topic: "jobcenter",
  title: "Teilzeit wegen Kinderbetreuung", title_ar: "دوام جزئي بسبب رعاية الأطفال",
  setting_ar: "السيدة ريم أم وحيدة لطفلين صغيرين. في محادثة متابعة خطة التعاون تريد أن تشرح لماذا تبحث عن عمل بدوام جزئي فقط.",
  speakers: { A: { name: "Frau Reem", role: "مستفيدة", g: "f" }, B: { name: "Herr Lange", role: "مستشار توظيف", g: "m" } },
  lines: [
    ["A", "Herr Lange, ich möchte über meinen Kooperationsplan sprechen. | Ich kann im Moment nur Teilzeit arbeiten.", "سيد لانغه، أريد أن أتكلم عن خطة التعاون. | لا أستطيع حالياً أن أعمل إلا بدوام جزئي."],
    ["B", "Erzählen Sie mir bitte, wie Ihre Situation ist.", "أخبريني من فضلك كيف وضعك."],
    ["A", "Ich bin alleinerziehend. | Meine Tochter ist zwei und mein Sohn ist fünf. | Die Kita ist nur von acht bis vierzehn Uhr geöffnet.", "أنا أم وحيدة. | ابنتي عمرها سنتان وابني خمس سنوات. | الروضة مفتوحة فقط من الساعة الثامنة حتى الرابعة عشرة."],
    ["B", "Das verstehe ich. | Die Betreuung der Kinder ist ein wichtiger Grund, und wir berücksichtigen das natürlich.", "أفهم ذلك. | رعاية الأطفال سبب مهم، ونحن نأخذ ذلك بالاعتبار طبعاً."],
    ["A", "Ich würde gern etwa 20 Stunden pro Woche arbeiten, am liebsten vormittags.", "أود أن أعمل نحو 20 ساعة في الأسبوع، ويُفضَّل في الصباح."],
    ["B", "Das ist realistisch. | Haben Sie schon nach einer längeren Betreuung gefragt, zum Beispiel 45 Stunden in der Kita?", "هذا واقعي. | هل سألتِ عن رعاية أطول، مثلاً 45 ساعة في الروضة؟"],
    ["A", "Ja, aber im Moment gibt es keinen freien Platz. | Ich stehe auf der Warteliste.", "نعم، لكن حالياً لا يوجد مكان شاغر. | أنا على قائمة الانتظار."],
    ["B", "Gut, dann schreiben wir das in den Plan. | Ihr Ziel: eine Teilzeitstelle am Vormittag, und Sie informieren mich, sobald sich die Betreuung ändert.", "جيد، إذن نكتب ذلك في الخطة. | هدفك: وظيفة بدوام جزئي في الصباح، وتخبرينني حالما تتغير الرعاية."],
    ["A", "Und muss ich trotzdem Bewerbungen schreiben?", "وهل يجب مع ذلك أن أكتب طلبات توظيف؟"],
    ["B", "Ja, aber passend zu Ihren Zeiten. | Sagen wir vier Bewerbungen im Monat. | Ist das für Sie machbar?", "نعم، لكن مناسبة لأوقاتك. | لنقل أربعة طلبات في الشهر. | هل هذا ممكن بالنسبة لك؟"],
    ["A", "Ja, das schaffe ich. | Danke, dass Sie meine Situation verstehen.", "نعم، أستطيع ذلك. | شكراً لأنك تفهم وضعي."]
  ],
  phrases: [
    ["im Moment nur Teilzeit", "حالياً دوام جزئي فقط"],
    ["Erzählen Sie mir, wie Ihre Situation ist", "أخبريني كيف وضعك"],
    ["ein wichtiger Grund", "سبب مهم"],
    ["am liebsten vormittags", "يُفضَّل في الصباح"],
    ["Ich stehe auf der Warteliste", "أنا على قائمة الانتظار"],
    ["sobald sich … ändert", "حالما يتغير …"],
    ["passend zu Ihren Zeiten", "مناسب لأوقاتك"],
    ["Ist das für Sie machbar?", "هل هذا ممكن لك؟"]
  ],
  vocab: [
    ["die Teilzeit", "الدوام الجزئي"],
    ["alleinerziehend", "أب/أم وحيد(ة) يربي الأطفال"],
    ["die Kinderbetreuung", "رعاية الأطفال"],
    ["berücksichtigen", "يأخذ بالاعتبار"],
    ["die Warteliste", "قائمة الانتظار"],
    ["der Kooperationsplan", "خطة التعاون"],
    ["machbar", "ممكن / قابل للتنفيذ"]
  ],
  tip: "إذا كان لديك أطفال صغار، اشرح وضع الرعاية بوضوح وبأرقام (ساعات الروضة). الجوب سنتر يجب أن يأخذ رعاية الأطفال بالاعتبار، لكن يتوقع منك أيضاً أن تبحث عن حلول.",
  quiz: [
    { q: "Wie alt sind die Kinder?", qa: "كم أعمار الأطفال؟", o: ["1 und 3", "2 und 5", "4 und 8"], a: 1, e: "«zwei … fünf»." },
    { q: "Bis wann ist die Kita geöffnet?", qa: "حتى متى الروضة مفتوحة؟", o: ["12 Uhr", "14 Uhr", "17 Uhr"], a: 1, e: "«bis vierzehn Uhr»." },
    { q: "Wie viele Stunden möchte sie arbeiten?", qa: "كم ساعة تريد أن تعمل؟", o: ["10", "20", "40"], a: 1, e: "«etwa 20 Stunden»." },
    { q: "Wie viele Bewerbungen pro Monat?", qa: "كم طلب توظيف شهرياً؟", o: ["Zwei", "Vier", "Zehn"], a: 1, e: "«vier Bewerbungen im Monat»." },
    { q: "Ergänzen Sie: „Ich bin allein…“ (Mutter oder Vater ohne Partner)", qa: "أكمل: أنا أم وحيدة", t: 1, a: ["alleinerziehend", "ich bin alleinerziehend"], s: "Ich bin alleinerziehend.", e: "alleinerziehend = يربي الأطفال وحده." }
  ]
},
{
  id: "amt50", col: "amt", level: 1, topic: "amt",
  title: "Die Gesundheitskarte ist weg", title_ar: "بطاقة التأمين الصحي ضاعت",
  setting_ar: "فقد السيد سامر محفظته وفيها بطاقة التأمين الصحي. يتصل بشركة التأمين الصحي.",
  speakers: { A: { name: "Herr Samer", role: "مؤمَّن", g: "m" }, B: { name: "Frau Lorenz", role: "موظفة في Krankenkasse", g: "f" } },
  lines: [
    ["A", "Guten Tag. | Ich habe mein Portemonnaie verloren. | Meine Gesundheitskarte war auch drin.", "نهارك سعيد. | فقدت محفظتي. | وكانت بطاقة التأمين الصحي فيها أيضاً."],
    ["B", "Oh, das ist ärgerlich. | Ich sperre die alte Karte sofort. | Wie ist Ihre Versichertennummer?", "أوه، هذا مزعج. | سأوقف البطاقة القديمة فوراً. | ما رقم تأمينك؟"],
    ["A", "Die weiß ich leider nicht auswendig.", "للأسف لا أحفظه."],
    ["B", "Kein Problem. | Dann brauche ich Ihren Namen und Ihr Geburtsdatum.", "لا مشكلة. | إذن أحتاج اسمك وتاريخ ميلادك."],
    ["A", "Samer Haddad, geboren am 12. Juni 1990.", "سامر حداد، مولود في 12 حزيران 1990."],
    ["B", "Danke. | Haben Sie noch dieselbe Adresse in Wesel?", "شكراً. | هل ما زال عندك العنوان نفسه في فيزل؟"],
    ["A", "Ja, die Adresse ist gleich.", "نعم، العنوان كما هو."],
    ["B", "Gut. | Wir schicken Ihnen eine neue Karte, das dauert etwa zwei Wochen. | Wir nehmen das Foto, das wir schon haben.", "جيد. | سنرسل لك بطاقة جديدة، وهذا يستغرق نحو أسبوعين. | سنستخدم الصورة التي عندنا."],
    ["A", "Aber ich habe übermorgen einen Arzttermin. | Was mache ich da?", "لكن عندي موعد عند الطبيب بعد غد. | ماذا أفعل عندها؟"],
    ["B", "Ich schicke Ihrer Praxis eine Ersatzbescheinigung, oder Sie bekommen sie per E-Mail und zeigen sie dort vor.", "سأرسل لعيادتك شهادة بديلة، أو تحصل عليها بالبريد الإلكتروني وتعرضها هناك."],
    ["A", "Per E-Mail ist gut. | Vielen Dank!", "بالبريد الإلكتروني جيد. | شكراً جزيلاً!"]
  ],
  phrases: [
    ["Ich habe mein Portemonnaie verloren", "فقدت محفظتي"],
    ["Sie war auch drin", "كانت فيها أيضاً"],
    ["Das ist ärgerlich", "هذا مزعج"],
    ["Ich sperre die Karte", "سأوقف البطاقة"],
    ["Die weiß ich nicht auswendig", "لا أحفظه"],
    ["Die Adresse ist gleich", "العنوان كما هو"],
    ["Das dauert etwa zwei Wochen", "يستغرق نحو أسبوعين"],
    ["dort vorzeigen", "عرضه هناك"]
  ],
  vocab: [
    ["die Gesundheitskarte", "بطاقة التأمين الصحي"],
    ["das Portemonnaie, -s", "المحفظة"],
    ["sperren", "يوقف / يحظر (بطاقة)"],
    ["die Versichertennummer", "رقم التأمين"],
    ["auswendig", "عن ظهر قلب"],
    ["die Ersatzbescheinigung", "شهادة بديلة"],
    ["übermorgen", "بعد غد"]
  ],
  tip: "إذا ضاعت البطاقة، اتصل فوراً بشركة التأمين لتوقفها. حتى تصل الجديدة اطلب «Ersatzbescheinigung» لموعد الطبيب. وإذا ضاعت بطاقة البنك، اتصل برقم الطوارئ 116 116.",
  quiz: [
    { q: "Was hat Herr Samer verloren?", qa: "ماذا فقد؟", o: ["Seinen Schlüssel", "Sein Portemonnaie", "Sein Handy"], a: 1, e: "«mein Portemonnaie»." },
    { q: "Was macht die Krankenkasse sofort?", qa: "ماذا تفعل الشركة فوراً؟", o: ["Sie schickt Geld", "Sie sperrt die alte Karte", "Sie ruft die Polizei"], a: 1, e: "«Ich sperre die alte Karte»." },
    { q: "Wie lange dauert die neue Karte?", qa: "كم تستغرق البطاقة الجديدة؟", o: ["Zwei Tage", "Etwa zwei Wochen", "Zwei Monate"], a: 1, e: "«etwa zwei Wochen»." },
    { q: "Was bekommt er für den Arzttermin?", qa: "ماذا يحصل لموعد الطبيب؟", o: ["Ein Rezept", "Eine Ersatzbescheinigung", "Eine Überweisung"], a: 1, e: "«eine Ersatzbescheinigung»." },
    { q: "Wann hat er den Arzttermin?", qa: "متى موعده عند الطبيب؟", t: 1, a: ["übermorgen", "uebermorgen"], s: "übermorgen", e: "übermorgen = بعد غد." }
  ]
},
{
  id: "amt51", col: "amt", level: 3, topic: "amt",
  title: "Niederlassungserlaubnis beantragen", title_ar: "طلب الإقامة الدائمة (Niederlassungserlaubnis)",
  setting_ar: "السيد زيد يعيش ويعمل في ألمانيا منذ عدة سنوات، ويستفسر في دائرة الأجانب عن شروط وأوراق طلب الإقامة الدائمة (Niederlassungserlaubnis).",
  speakers: { A: { name: "Sachbearbeiterin", role: "موظفة دائرة الأجانب", g: "f" }, B: { name: "Zaid", role: "مقدّم الطلب", g: "m" } },
  lines: [
    ["B", "Guten Tag! | Ich habe seit einigen Jahren eine Aufenthaltserlaubnis und möchte eine Niederlassungserlaubnis beantragen.", "نهاركِ سعيد! | عندي إقامة مؤقتة منذ عدة سنوات وأريد التقديم على الإقامة الدائمة (Niederlassungserlaubnis)."],
    ["A", "Guten Tag, Herr Zaid. | Gern prüfe ich mit Ihnen, welche Voraussetzungen in Ihrem Fall gelten.", "نهارك سعيد يا سيد زيد. | سأراجع معك بكل سرور الشروط التي تنطبق على حالتك."],
    ["B", "Ich arbeite unbefristet in Vollzeit und habe das B1-Zertifikat sowie den Test „Leben in Deutschland“ bestanden.", "أعمل بعقد غير محدد المدة بدوام كامل، ونجحتُ في شهادة B1 وكذلك في اختبار «الحياة في ألمانيا»."],
    ["A", "Das sind sehr wichtige Punkte. | Außerdem schauen wir darauf, ob Ihr Lebensunterhalt gesichert ist und wie viele Monate Sie in die Rentenversicherung eingezahlt haben.", "هذه نقاط مهمة جداً. | إضافةً إلى ذلك ننظر فيما إذا كان معاشك (مصدر رزقك) مؤمَّناً، وكم شهراً دفعتَ في تأمين التقاعد."],
    ["B", "Den Rentenversicherungsverlauf habe ich mir schon zuschicken lassen. | Welche Unterlagen brauche ich noch?", "كشف تأمين التقاعد طلبتُ إرساله إليّ بالفعل. | ما الأوراق الأخرى التي أحتاجها؟"],
    ["A", "Ihren gültigen Pass, den aktuellen Arbeitsvertrag, die letzten Gehaltsabrechnungen, den Mietvertrag und eine aktuelle Arbeitgeberbestätigung.", "جواز سفرك الساري، وعقد العمل الحالي، وآخر كشوف الراتب، وعقد الإيجار، وشهادة عمل حديثة من صاحب العمل."],
    ["B", "Muss mein Mietvertrag zeigen, dass die Wohnung groß genug ist?", "هل يجب أن يبيّن عقد الإيجار أن الشقة كبيرة بما يكفي؟"],
    ["A", "Ja, ausreichender Wohnraum gehört ebenfalls zu den Voraussetzungen.", "نعم، وجود مساحة سكن كافية يُعدّ أيضاً من ضمن الشروط."],
    ["B", "Wie lange dauert die Bearbeitung ungefähr?", "كم تستغرق معالجة الطلب تقريباً؟"],
    ["A", "Das hängt von der Auslastung ab. | Sobald alle Unterlagen vollständig sind, erhalten Sie schriftlich einen Termin zur Vorsprache.", "هذا يعتمد على ضغط العمل. | حالما تكتمل كل الأوراق، ستحصل خطياً على موعد للحضور الشخصي."],
    ["B", "Vielen Dank für die klare Übersicht! | Ich reiche alles diese Woche ein.", "شكراً جزيلاً على التوضيح الواضح! | سأقدّم كل شيء هذا الأسبوع."]
  ],
  phrases: [
    ["eine Niederlassungserlaubnis beantragen", "يقدّم طلب إقامة دائمة"],
    ["unbefristet in Vollzeit arbeiten", "يعمل بعقد دائم وبدوام كامل"],
    ["der Lebensunterhalt ist gesichert", "مصدر الرزق مؤمَّن"],
    ["in die Rentenversicherung einzahlen", "يدفع اشتراكات تأمين التقاعد"],
    ["ausreichender Wohnraum", "مساحة سكن كافية"],
    ["alle Unterlagen einreichen", "يقدّم كل الأوراق"]
  ],
  vocab: [
    ["die Niederlassungserlaubnis", "الإقامة الدائمة"],
    ["die Voraussetzung, -en", "الشرط"],
    ["der Lebensunterhalt", "تكاليف المعيشة / مصدر الرزق"],
    ["der Rentenversicherungsverlauf", "كشف اشتراكات التأمين التقاعدي"],
    ["die Arbeitgeberbestätigung, -en", "شهادة من صاحب العمل"],
    ["die Bearbeitung", "المعالجة (البتّ في الطلب)"]
  ],
  tip: "شروط «Niederlassungserlaubnis» تختلف حسب نوع إقامتك الحالي (عمل، لجوء، عائلة، بطاقة زرقاء). راجع دائماً قائمة الأوراق الرسمية على موقع دائرة الأجانب في مدينتك قبل إرسال الطلب.",
  quiz: [
    { q: "Was möchte Herr Zaid beantragen?", qa: "ماذا يريد السيد زيد أن يطلب؟", o: ["Einen Führerschein", "Eine Niederlassungserlaubnis", "Kindergeld"], a: 1, e: "طلب الإقامة الدائمة." },
    { q: "Welches Dokument hat er sich schon zuschicken lassen?", qa: "ما الوثيقة التي طلب إرسالها إليه بالفعل؟", o: ["Den Mutterpass", "Den Rentenversicherungsverlauf", "Ein Rezept"], a: 1, e: "كشف اشتراكات تأمين التقاعد." },
    { q: "Wann bekommt er einen Termin zur Vorsprache?", qa: "متى يحصل على موعد للحضور الشخصي؟", o: ["Sofort ohne Unterlagen", "Sobald alle Unterlagen vollständig sind", "Erst in fünf Jahren"], a: 1, e: "بعد اكتمال الأوراق." },
    { q: "Ergänzen Sie: „Ihr … muss gesichert sein.“", qa: "أكمل", t: 1, a: ["lebensunterhalt"], s: "Lebensunterhalt", e: "«Lebensunterhalt» = تكاليف المعيشة / مصدر الرزق." }
  ]
},
{
  id: "amt52", col: "amt", level: 3, topic: "amt",
  title: "Familiennachzug: Fragen bei der Ausländerbehörde", title_ar: "لمّ شمل العائلة: أسئلة في دائرة الأجانب",
  setting_ar: "السيدة مريم تريد لمّ شمل زوجها من الخارج، وتستفسر في دائرة الأجانب عن الخطوات الأساسية والأوراق المطلوبة.",
  speakers: { A: { name: "Mitarbeiter", role: "موظف دائرة الأجانب", g: "m" }, B: { name: "Maryam", role: "مقدّمة الاستفسار", g: "f" } },
  lines: [
    ["B", "Guten Tag! | Ich möchte meinen Mann aus dem Ausland nach Deutschland holen. | Wo beginnt das Verfahren für den Familiennachzug?", "نهارك سعيد! | أريد إحضار زوجي من الخارج إلى ألمانيا. | من أين تبدأ إجراءات لمّ الشمل؟"],
    ["A", "Guten Tag, Frau Maryam. | Ihr Mann stellt den Visumantrag zuerst bei der deutschen Botschaft oder dem Konsulat im Ausland.", "نهاركِ سعيد يا سيدة مريم. | زوجكِ يقدّم طلب التأشيرة أولاً في السفارة الألمانية أو القنصلية في الخارج."],
    ["B", "Und wann kommt die Ausländerbehörde hier ins Spiel?", "ومتى تدخل دائرة الأجانب هنا في الإجراء؟"],
    ["A", "Die Botschaft leitet den Antrag an uns weiter. | Dann melden wir uns bei Ihnen und prüfen hier Ihre Unterlagen.", "السفارة تحوّل الطلب إلينا. | عندها نتواصل معكِ ونفحص أوراقكِ هنا."],
    ["B", "Welche Nachweise brauchen Sie dann von mir?", "ما الإثباتات التي تحتاجونها مني عندها؟"],
    ["A", "In der Regel eine beglaubigte Heiratsurkunde mit Übersetzung, Ihren Aufenthaltstitel, den Mietvertrag und Einkommensnachweise.", "في العادة عقد زواج مصدّقاً مع ترجمة، وبطاقة إقامتكِ، وعقد الإيجار، وإثباتات الدخل."],
    ["B", "Muss mein Mann schon vor der Einreise Deutsch können?", "هل يجب أن يعرف زوجي الألمانية قبل الدخول إلى ألمانيا؟"],
    ["A", "In vielen Fällen ist ein einfaches Sprachzertifikat auf dem Niveau A1 nötig. | Es gibt aber je nach Aufenthaltstitel auch Ausnahmen.", "في حالات كثيرة يلزم شهادة لغة بسيطة بمستوى A1. | لكن توجد أيضاً استثناءات حسب نوع الإقامة."],
    ["B", "Wie kann ich die Wartezeit gut nutzen?", "كيف أستطيع استغلال وقت الانتظار بشكل جيد؟"],
    ["A", "Sammeln Sie alle Dokumente frühzeitig und achten Sie darauf, dass Übersetzungen von vereidigten Übersetzern stammen.", "اجمعي كل الوثائق مبكراً وانتبهي إلى أن تكون الترجمات من مترجمين محلّفين."],
    ["B", "Vielen Dank! | Das hilft mir sehr weiter.", "شكراً جزيلاً! | هذا يساعدني كثيراً."]
  ],
  phrases: [
    ["jemanden aus dem Ausland holen", "يحضر شخصاً من الخارج"],
    ["den Visumantrag stellen", "يقدّم طلب التأشيرة"],
    ["den Antrag weiterleiten", "يحوّل الطلب إلى الجهة الأخرى"],
    ["eine beglaubigte Heiratsurkunde", "عقد زواج مصدّق"],
    ["ein vereidigter Übersetzer", "مترجم محلّف"],
    ["die Wartezeit gut nutzen", "يستغلّ وقت الانتظار جيداً"]
  ],
  vocab: [
    ["der Familiennachzug", "لمّ شمل العائلة"],
    ["die Botschaft, -en", "السفارة"],
    ["die Heiratsurkunde, -n", "عقد الزواج (شهادة الزواج)"],
    ["beglaubigt", "مصدّق رسمياً"],
    ["die Ausnahme, -n", "الاستثناء"],
    ["vereidigt", "محلّف (معتمد رسمياً للترجمة)"]
  ],
  tip: "في معاملات لمّ الشمل، راجع موقع السفارة الألمانية في بلد الزوج/الزوجة لقائمة الوثائق المحدّثة، واستشر مكتب «Migrationsberatung» مجاناً إذا لم تكن متأكداً من الاستثناءات التي تنطبق على نوع إقامتك.",
  quiz: [
    { q: "Wo stellt der Ehemann den Visumantrag zuerst?", qa: "أين يقدّم الزوج طلب التأشيرة أولاً؟", o: ["Beim Jobcenter", "Bei der deutschen Botschaft oder dem Konsulat im Ausland", "Im Bürgerbüro"], a: 1, e: "في السفارة أو القنصلية الألمانية في الخارج." },
    { q: "Von wem sollten die Übersetzungen stammen?", qa: "من يجب أن يقوم بالترجمات؟", o: ["Von Freunden", "Von vereidigten Übersetzern", "Mit einer App"], a: 1, e: "من مترجمين محلّفين." },
    { q: "Welches Sprachniveau ist oft für die Einreise nötig?", qa: "ما مستوى اللغة المطلوب غالباً للدخول؟", o: ["C2", "A1 (mit möglichen Ausnahmen)", "B2"], a: 1, e: "غالباً A1 مع وجود استثناءات حسب نوع الإقامة." },
    { q: "Ergänzen Sie: „Wo beginnt das Verfahren für den …?“", qa: "أكمل", t: 1, a: ["familiennachzug"], s: "Familiennachzug", e: "«Familiennachzug» = لمّ شمل العائلة." }
  ]
},
{
  id: "amt53", col: "amt", level: 2, topic: "amt",
  title: "Neuer Reisepass: Aufenthaltstitel übertragen lassen", title_ar: "جواز سفر جديد: نقل بطاقة الإقامة إليه",
  setting_ar: "السيد فادي استخرج جواز سفر جديداً، ويحجز موعداً في دائرة الأجانب لنقل بطاقة الإقامة الإلكترونية (eAT) إلى رقم الجواز الجديد.",
  speakers: { A: { name: "Sachbearbeiter", role: "موظف دائرة الأجانب", g: "m" }, B: { name: "Fadi", role: "مراجع", g: "m" } },
  lines: [
    ["B", "Guten Tag! | Ich habe einen neuen Reisepass bekommen, weil mein alter abgelaufen ist. | Jetzt muss mein Aufenthaltstitel übertragen werden.", "نهارك سعيد! | حصلتُ على جواز سفر جديد لأن جوازي القديم انتهت صلاحيته. | الآن يجب نقل بطاقة إقامتي إليه."],
    ["A", "Guten Tag, Herr Fadi. | Das ist gut, dass Sie sich gleich darum kümmern. | Haben Sie beide Pässe dabei — den alten und den neuen?", "نهارك سعيد يا سيد فادي. | جيد أنك تهتمّ بذلك فوراً. | هل معك الجوازان — القديم والجديد؟"],
    ["B", "Ja, beide liegen hier, zusammen mit meiner aktuellen Aufenthaltskarte.", "نعم، كلاهما هنا، مع بطاقة إقامتي الحالية."],
    ["A", "Brauche ich noch ein neues biometrisches Passfoto von Ihnen? | Haben Sie eins mitgebracht?", "هل أحتاج أيضاً إلى صورة شخصية بيومترية جديدة منك؟ | هل أحضرتَ واحدة؟"],
    ["B", "Ja, hier ist ein aktuelles biometrisches Foto.", "نعم، هذه صورة بيومترية حديثة."],
    ["A", "Sehr gut. | Ihr Aufenthaltstitel bleibt natürlich unverändert gültig, nur die Karte wird mit der neuen Passnummer neu bestellt.", "جيد جداً. | إقامتك تبقى بالطبع سارية دون تغيير، فقط تُطلب البطاقة مجدداً برقم الجواز الجديد."],
    ["B", "Wie lange dauert es, bis die neue Karte da ist?", "كم يستغرق الأمر حتى تصل البطاقة الجديدة؟"],
    ["A", "In der Regel einige Wochen. | Sie bekommen einen Brief mit der PIN und können die Karte dann hier abholen.", "في العادة عدة أسابيع. | ستتلقّى رسالة فيها الرقم السري (PIN)، ويمكنك بعدها استلام البطاقة من هنا."],
    ["B", "Darf ich in der Zwischenzeit ins Ausland reisen?", "هل يُسمح لي في هذه الأثناء أن أسافر إلى الخارج؟"],
    ["A", "Wenn Sie vorher reisen müssen, fragen Sie bitte nach, ob Sie den alten Pass zusammen mit der alten Karte mitnehmen können oder eine Bescheinigung brauchen.", "إذا اضطررتَ للسفر قبل ذلك، اسأل من فضلك إن كان يمكنك أخذ الجواز القديم مع البطاقة القديمة أو إن كنت تحتاج إلى شهادة."],
    ["B", "Alles klar, vielen Dank!", "مفهوم، شكراً جزيلاً!"]
  ],
  phrases: [
    ["der Pass ist abgelaufen", "انتهت صلاحية الجواز"],
    ["den Aufenthaltstitel übertragen lassen", "ينقل بطاقة الإقامة (إلى الجواز الجديد)"],
    ["sich gleich darum kümmern", "يهتمّ بالأمر فوراً"],
    ["ein biometrisches Passfoto", "صورة جواز بيومترية"],
    ["unverändert gültig bleiben", "يبقى سارياً دون تغيير"],
    ["in der Zwischenzeit", "في هذه الأثناء"]
  ],
  vocab: [
    ["der Reisepass, -¨e", "جواز السفر"],
    ["ablaufen", "تنتهي صلاحيته"],
    ["übertragen", "ينقل (إلى وثيقة جديدة)"],
    ["biometrisch", "بيومتري (وفق شروط صور الجواز)"],
    ["die Passnummer, -n", "رقم جواز السفر"],
    ["die Zwischenzeit", "الفترة الانتقالية / هذه الأثناء"]
  ],
  tip: "عند تجديد جواز سفرك لا تتخلّص من الجواز القديم أبداً؛ أحضر الجوازين (القديم والجديد) مع بطاقة الإقامة وصورة بيومترية حديثة إلى موعد «Übertrag des Aufenthaltstitels».",
  quiz: [
    { q: "Warum muss Herr Fadis Aufenthaltstitel übertragen werden?", qa: "لماذا يجب نقل بطاقة إقامة السيد فادي؟", o: ["Er hat die Wohnung gewechselt", "Er hat einen neuen Reisepass bekommen", "Er hat einen neuen Job"], a: 1, e: "لأن جوازه القديم انتهت صلاحيته واستخرج جديداً." },
    { q: "Was hat Herr Fadi mitgebracht?", qa: "ماذا أحضر السيد فادي معه؟", o: ["Nur den neuen Pass", "Den alten Pass, den neuen Pass, die Aufenthaltskarte und ein Foto", "Nur die Meldebescheinigung"], a: 1, e: "الجوازين والبطاقة وصورة بيومترية." },
    { q: "Ändert sich die Gültigkeit seines Aufenthaltstitels?", qa: "هل تتغيّر صلاحية إقامته؟", o: ["Ja, sie wird gelöscht", "Nein, nur die Karte wird mit der neuen Passnummer neu bestellt", "Sie wird sofort unbefristet"], a: 1, e: "تبقى سارية كما هي." },
    { q: "Ergänzen Sie: „Mein alter Reisepass ist … .“", qa: "أكمل", t: 1, a: ["abgelaufen"], s: "abgelaufen", e: "«abgelaufen» = منتهي الصلاحية." }
  ]
},
{
  id: "amt54", col: "amt", level: 3, topic: "jobcenter",
  title: "Bildungsgutschein für eine Weiterbildung beantragen", title_ar: "طلب قسيمة تعليم (Bildungsgutschein) لدورة تأهيل",
  setting_ar: "السيدة دينا تبحث عن عمل في مجال المحاسبة وتطلب من مستشار الجوب سنتر قسيمة تعليم (Bildungsgutschein) لدورة تأهيل مهني.",
  speakers: { A: { name: "Vermittler", role: "مستشار التوظيف في الجوب سنتر", g: "m" }, B: { name: "Dina", role: "باحثة عن عمل", g: "f" } },
  lines: [
    ["B", "Guten Tag, Herr Richter! | Ich habe mich auf zwanzig Stellen im Büro beworben, aber oft fehlt mir Erfahrung mit deutscher Buchhaltungssoftware.", "نهارك سعيد يا سيد ريختر! | قدّمتُ على عشرين وظيفة في المكاتب، لكن غالباً تنقصني الخبرة في برامج المحاسبة الألمانية."],
    ["A", "Guten Tag, Frau Dina. | Das ist eine wichtige Beobachtung. | Haben Sie schon eine bestimmte Weiterbildung im Blick?", "نهاركِ سعيد يا سيدة دينا. | هذه ملاحظة مهمة. | هل في بالكِ دورة تأهيل معيّنة بالفعل؟"],
    ["B", "Ja, ich habe zwei zertifizierte Kurse gefunden, die vier Monate dauern und genau dieses Programm unterrichten. | Hier sind die Angebote.", "نعم، وجدتُ دورتين معتمدتين تستمران أربعة أشهر وتدرّسان هذا البرنامج بالضبط. | هذه هي العروض."],
    ["A", "Super, dass Sie sich vorbereitet haben! | Und erhöhen diese Kenntnisse wirklich Ihre Chancen auf dem Arbeitsmarkt hier in der Region?", "رائع أنكِ استعددتِ! | وهل ترفع هذه المهارات فعلاً فرصكِ في سوق العمل هنا في المنطقة؟"],
    ["B", "Ja, ich habe sogar fünf aktuelle Stellenanzeigen ausgedruckt, in denen genau diese Software verlangt wird.", "نعم، بل طبعتُ خمس إعلانات وظائف حديثة يُطلَب فيها هذا البرنامج بالتحديد."],
    ["A", "Das überzeugt mich. | Ich prüfe, ob wir Ihnen dafür einen Bildungsgutschein ausstellen können.", "هذا يقنعني. | سأفحص ما إذا كنا نستطيع إصدار قسيمة تعليم (Bildungsgutschein) لكِ من أجل ذلك."],
    ["B", "Übernimmt der Bildungsgutschein auch die Fahrtkosten zum Kurs?", "هل تغطّي قسيمة التعليم أيضاً تكاليف المواصلات إلى الدورة؟"],
    ["A", "Ja, in der Regel werden die Kursgebühren und notwendige Fahrtkosten übernommen.", "نعم، في العادة تُغطّى رسوم الدورة وتكاليف المواصلات الضرورية."],
    ["B", "Muss ich mich beim Bildungsträger schon anmelden, bevor ich den Gutschein habe?", "هل يجب أن أسجّل لدى المعهد قبل أن أحصل على القسيمة؟"],
    ["A", "Nein, unterschreiben Sie erst, wenn der Bildungsgutschein bewilligt ist — sonst müssten Sie die Kosten selbst tragen.", "لا، وقّعي فقط عندما تتمّ الموافقة على قسيمة التعليم — وإلا فستضطرين لتحمّل التكاليف بنفسكِ."],
    ["B", "Gut zu wissen! | Vielen Dank für Ihre Unterstützung.", "جيد أن أعرف ذلك! | شكراً جزيلاً على دعمك."]
  ],
  phrases: [
    ["eine Weiterbildung im Blick haben", "في باله دورة تأهيل معيّنة"],
    ["Chancen auf dem Arbeitsmarkt erhöhen", "يرفع الفرص في سوق العمل"],
    ["einen Bildungsgutschein ausstellen", "يصدر قسيمة تعليم"],
    ["die Kosten selbst tragen", "يتحمّل التكاليف بنفسه"],
    ["erst unterschreiben, wenn …", "يوقّع فقط عندما …"],
    ["zertifizierte Kurse", "دورات معتمدة"]
  ],
  vocab: [
    ["der Bildungsgutschein, -e", "قسيمة التعليم (تمويل دورة من الجوب سنتر/وكالة العمل)"],
    ["die Weiterbildung, -en", "التأهيل المهني / التدريب المستمر"],
    ["die Buchhaltung", "المحاسبة"],
    ["zertifiziert", "معتمد رسمياً"],
    ["der Bildungsträger, -", "المعهد أو الجهة التعليمية"],
    ["bewilligen", "يوافق على (طلب/تمويل)"]
  ],
  tip: "عندما تطلب «Bildungsgutschein» من الجوب سنتر أو وكالة العمل، أحضر معك دائماً: 1) عرض دورة من معهد معتمد (AZAV-zertifiziert)، 2) عدة إعلانات وظائف حديثة تطلب هذه المهارة. هذا يقوّي طلبك جداً.",
  quiz: [
    { q: "Warum möchte Frau Dina eine Weiterbildung machen?", qa: "لماذا تريد السيدة دينا عمل دورة تأهيل؟", o: ["Aus Langeweile", "Weil ihr oft Erfahrung mit deutscher Buchhaltungssoftware fehlt", "Um im Urlaub zu reisen"], a: 1, e: "لتزيد فرصها في وظائف المكاتب." },
    { q: "Was hat Frau Dina als Beweis mitgebracht?", qa: "ماذا أحضرت السيدة دينا كدليل؟", o: ["Nichts", "Zwei Kursangebote und fünf aktuelle Stellenanzeigen", "Nur ihren Pass"], a: 1, e: "عروض الدورات وإعلانات الوظائف." },
    { q: "Wann darf sie beim Bildungsträger unterschreiben?", qa: "متى يُسمح لها بالتوقيع لدى المعهد؟", o: ["Sofort heute", "Erst wenn der Bildungsgutschein bewilligt ist", "Gar nicht"], a: 1, e: "فقط بعد الموافقة على القسيمة." },
    { q: "Ergänzen Sie: „Ich prüfe, ob wir Ihnen einen … ausstellen können.“", qa: "أكمل", t: 1, a: ["bildungsgutschein"], s: "Bildungsgutschein", e: "«Bildungsgutschein» = قسيمة تعليم." }
  ]
},
{
  id: "amt55", col: "amt", level: 2, topic: "sozial",
  title: "Kinderzuschlag bei der Familienkasse beantragen", title_ar: "طلب علاوة الأطفال الإضافية (Kinderzuschlag)",
  setting_ar: "السيد رامي يعمل بدوام كامل لكن راتبه بالكاد يكفي لعائلته المكونة من أربعة أشخاص، فيتصل بصندوق العائلة (Familienkasse) للاستفسار عن علاوة الأطفال الإضافية (Kinderzuschlag).",
  speakers: { A: { name: "Beraterin", role: "موظفة صندوق العائلة", g: "f" }, B: { name: "Rami", role: "أب يعمل", g: "m" } },
  lines: [
    ["B", "Guten Tag! | Ich arbeite Vollzeit und bekomme Kindergeld für meine zwei Kinder. | Aber unser Einkommen reicht am Monatsende kaum aus.", "نهاركِ سعيد! | أعمل بدوام كامل وأحصل على مخصّصات الأطفال (Kindergeld) لطفليّ. | لكن دخلنا بالكاد يكفي في نهاية الشهر."],
    ["A", "Guten Tag! | Dann könnte der Kinderzuschlag für Ihre Familie infrage kommen.", "نهارك سعيد! | عندها قد تكون علاوة الأطفال الإضافية (Kinderzuschlag) مناسبة لعائلتك."],
    ["B", "Was ist der Unterschied zwischen Kindergeld und Kinderzuschlag?", "ما الفرق بين «Kindergeld» و«Kinderzuschlag»؟"],
    ["A", "Kindergeld bekommen fast alle Familien. | Der Kinderzuschlag ist eine zusätzliche Unterstützung für Eltern, die zwar genug für sich selbst verdienen, aber nicht genug für die ganze Familie.", "«Kindergeld» تحصل عليه تقريباً كل العائلات. | أما «Kinderzuschlag» فهو دعم إضافي للوالدين اللذين يكسبان ما يكفي لأنفسهما، لكن ليس ما يكفي للعائلة كلها."],
    ["B", "Muss man dafür beim Jobcenter sein?", "هل يجب أن يكون الشخص مسجّلاً في الجوب سنتر من أجل ذلك؟"],
    ["A", "Nein, im Gegenteil! | Der Kinderzuschlag ist genau für Familien gedacht, die kein Geld vom Jobcenter bekommen.", "لا، بالعكس! | «Kinderzuschlag» مخصّص بالضبط للعائلات التي لا تحصل على مال من الجوب سنتر."],
    ["B", "Kann ich das vorher irgendwie prüfen, ob wir Anspruch haben?", "هل أستطيع أن أفحص مسبقاً بأيّ طريقة ما إذا كان لنا حق فيه؟"],
    ["A", "Ja, auf der Website der Familienkasse gibt es den KiZ-Lotsen. | Dort geben Sie Ihr Einkommen und Ihre Miete ein und sehen sofort eine Einschätzung.", "نعم، على موقع صندوق العائلة يوجد فاحص «KiZ-Lotse». | هناك تُدخل دخلك وإيجارك وترى فوراً تقييماً أولياً."],
    ["B", "Und kann man den Antrag online stellen?", "وهل يمكن تقديم الطلب عبر الإنترنت؟"],
    ["A", "Ja, komplett online. | Wenn der Kinderzuschlag bewilligt wird, können Sie zusätzlich auch Leistungen für Bildung und Teilhabe beantragen, zum Beispiel fürs Mittagessen in der Schule.", "نعم، بالكامل عبر الإنترنت. | وإذا تمت الموافقة على علاوة الأطفال الإضافية، يمكنك أيضاً طلب دعم «التعليم والمشاركة»، مثلاً للغداء في المدرسة."],
    ["B", "Das wusste ich gar nicht! | Vielen Dank für den wertvollen Hinweis.", "لم أكن أعرف ذلك أبداً! | شكراً جزيلاً على هذه المعلومة القيّمة."]
  ],
  phrases: [
    ["am Monatsende kaum ausreichen", "بالكاد يكفي في نهاية الشهر"],
    ["infrage kommen", "يكون مناسباً / مطروحاً"],
    ["Anspruch auf etwas haben", "له حق / استحقاق في شيء"],
    ["eine Einschätzung sehen", "يرى تقييماً أولياً"],
    ["komplett online", "بالكامل عبر الإنترنت"],
    ["ein wertvoller Hinweis", "معلومة قيّمة / إشارة مفيدة"]
  ],
  vocab: [
    ["der Kinderzuschlag", "علاوة الأطفال الإضافية (لذوي الدخل المحدود)"],
    ["die Familienkasse", "صندوق العائلة"],
    ["das Einkommen, -", "الدخل"],
    ["der Anspruch, -¨e", "الاستحقاق / الحق القانوني"],
    ["die Einschätzung, -en", "التقييم / التقدير"],
    ["zusätzlich", "إضافي / بالإضافة إلى ذلك"]
  ],
  tip: "كثير من العائلات العاملة ذات الدخل المتوسط أو المحدود في ألمانيا لا تعرف عن «Kinderzuschlag» و«Wohngeld». يمكنك الجمع بينهما أحياناً، وهما بديل عن الجوب سنتر ويفتحان الباب أيضاً لدعم المدرسة والروضة (Bildung und Teilhabe).",
  quiz: [
    { q: "Für wen ist der Kinderzuschlag gedacht?", qa: "لمن خُصّصت علاوة الأطفال الإضافية (Kinderzuschlag)؟", o: ["Für Studenten ohne Kinder", "Für arbeitende Eltern mit kleinem Einkommen ohne Jobcenter", "Nur für Rentner"], a: 1, e: "للوالدين العاملين ذوي الدخل المحدود." },
    { q: "Wie kann Herr Rami vorher prüfen, ob er Anspruch hat?", qa: "كيف يستطيع السيد رامي الفحص مسبقاً إن كان له حق؟", o: ["Bei der Polizei", "Mit dem KiZ-Lotsen auf der Website der Familienkasse", "In der Apotheke"], a: 1, e: "عبر أداة الفحص على موقع صندوق العائلة." },
    { q: "Welchen zusätzlichen Vorteil hat der Kinderzuschlag?", qa: "ما الميزة الإضافية لعلاوة الأطفال؟", o: ["Ein kostenloses Auto", "Man kann auch Bildung und Teilhabe beantragen", "Keine Steuern mehr"], a: 1, e: "إمكانية الاستفادة من دعم التعليم والمشاركة." },
    { q: "Ergänzen Sie: „Dann könnte der … für Ihre Familie infrage kommen.“", qa: "أكمل", t: 1, a: ["kinderzuschlag"], s: "Kinderzuschlag", e: "«Kinderzuschlag» = علاوة الأطفال الإضافية." }
  ]
},
{
  id: "amt56", col: "amt", level: 3, topic: "finanzen",
  title: "Steuerklasse nach der Heirat wechseln", title_ar: "تغيير الفئة الضريبية بعد الزواج",
  setting_ar: "السيد أنس تزوّج حديثاً ويريد معرفة كيفية تغيير الفئة الضريبية (Steuerklasse) في مكتب الضرائب (Finanzamt).",
  speakers: { A: { name: "Mitarbeiterin", role: "موظفة مكتب الضرائب", g: "f" }, B: { name: "Anas", role: "مراجع", g: "m" } },
  lines: [
    ["B", "Guten Tag! | Meine Frau und ich haben vor zwei Wochen geheiratet. | Jetzt wollten wir fragen, wie das mit den Steuerklassen funktioniert.", "نهاركِ سعيد! | أنا وزوجتي تزوّجنا قبل أسبوعين. | والآن أردنا أن نسأل كيف يعمل موضوع الفئات الضريبية."],
    ["A", "Herzlichen Glückwunsch zur Hochzeit! | Nach der Heirat werden Sie beide automatisch in die Steuerklasse vier eingestuft.", "مبروك الزواج! | بعد الزواج يتم تصنيفكما تلقائياً في الفئة الضريبية الرابعة (4/4)."],
    ["B", "Ich verdiene deutlich mehr als meine Frau, weil sie gerade noch einen Deutschkurs macht. | Lohnt sich da ein Wechsel?", "أنا أكسب أكثر بكثير من زوجتي، لأنها حالياً ما زالت في دورة لغة ألمانية. | هل يستحق الأمر التغيير عندها؟"],
    ["A", "In so einem Fall wählen viele Ehepaare die Kombination drei und fünf: Wer mehr verdient, bekommt Steuerklasse drei, und der andere fünf.", "في مثل هذه الحالة يختار كثير من الأزواج تركيبة ثلاثة وخمسة (3/5): من يكسب أكثر يحصل على الفئة الثالثة، والآخر على الخامسة."],
    ["B", "Dann bleibt uns monatlich mehr Netto übrig, richtig?", "عندها يبقى لنا شهرياً صافي راتب أكبر، أليس كذلك؟"],
    ["A", "Genau, monatlich haben Sie mehr Netto. | Wichtig zu wissen: Bei der Kombination drei und fünf müssen Sie im nächsten Jahr verpflichtend eine Steuererklärung abgeben.", "بالضبط، شهرياً يكون لديكم صافي أكبر. | ومهم أن تعرفا: مع تركيبة ثلاثة وخمسة يجب عليكما إلزامياً تقديم إقرار ضريبي في العام التالي."],
    ["B", "Kann es sein, dass man dann etwas nachzahlen muss?", "هل يمكن عندها أن يضطرّ الشخص لدفع فرق إضافي؟"],
    ["A", "Das hängt vom Gesamteinkommen ab — manchmal gibt es eine Erstattung, manchmal eine Nachzahlung. | Über die Steuererklärung wird am Ende alles genau ausgeglichen.", "هذا يعتمد على إجمالي الدخل — أحياناً يكون هناك استرداد، وأحياناً دفع إضافي. | وعبر الإقرار الضريبي يتم تسوية كل شيء بدقة في النهاية."],
    ["B", "Wie beantragen wir den Wechsel der Steuerklasse?", "كيف نطلب تغيير الفئة الضريبية؟"],
    ["A", "Ganz bequem online über ELSTER oder mit einem kurzen Formular, das Sie beide unterschreiben.", "بكل راحة عبر الإنترنت من خلال ELSTER، أو باستمارة قصيرة توقّعان عليها كلاكما."],
    ["B", "Super, vielen Dank für die verständliche Erklärung!", "رائع، شكراً جزيلاً على الشرح الواضح!"]
  ],
  phrases: [
    ["automatisch eingestuft werden", "يتم تصنيفه تلقائياً"],
    ["mehr Netto übrig bleiben", "يبقى صافي راتب أكبر"],
    ["verpflichtend eine Steuererklärung abgeben", "يقدّم إقراراً ضريبياً بشكل إلزامي"],
    ["eine Erstattung bekommen", "يحصل على استرداد ضريبي"],
    ["etwas nachzahlen müssen", "يضطرّ لدفع مبلغ إضافي"],
    ["den Wechsel beantragen", "يطلب التغيير"]
  ],
  vocab: [
    ["die Steuerklasse, -n", "الفئة الضريبية"],
    ["das Finanzamt, -¨er", "مكتب الضرائب"],
    ["das Netto", "صافي الراتب (بعد الاستقطاعات)"],
    ["verpflichtend", "إلزامي / إجباري"],
    ["die Erstattung, -en", "الاسترداد (إرجاع مبلغ)"],
    ["die Nachzahlung, -en", "الدفع الإضافي (سداد الفارق)"]
  ],
  tip: "في ألمانيا الفئة الضريبية 3/5 تزيد صافي الراتب الشهري عندما يكون الفرق بين دخل الزوجين كبيراً، لكنها تُلزم بتقديم «Steuererklärung» سنوياً. استشر «Lohnsteuerhilfeverein» أو مستشاراً ضريبياً إذا أردت حساب الأنسب لحالتك.",
  quiz: [
    { q: "In welche Steuerklasse kommt ein Ehepaar nach der Heirat automatisch?", qa: "في أيّ فئة ضريبية يُصنَّف الزوجان تلقائياً بعد الزواج؟", o: ["Eins und zwei", "Vier und vier", "Drei und fünf"], a: 1, e: "تلقائياً في الفئة 4/4." },
    { q: "Was ist bei der Kombination 3 und 5 im nächsten Jahr Pflicht?", qa: "ما الإلزامي في العام التالي عند اختيار 3 و5؟", o: ["Ein neuer Pass", "Eine Steuererklärung abgeben", "Den Job wechseln"], a: 1, e: "تقديم الإقرار الضريبي إلزامي." },
    { q: "Wie kann das Paar den Wechsel beantragen?", qa: "كيف يستطيع الزوجان طلب التغيير؟", o: ["Nur telefonisch", "Online über ELSTER oder mit einem unterschriebenen Formular", "Bei der Bank"], a: 1, e: "عبر ELSTER أو باستمارة موقّعة من كليهما." },
    { q: "Ergänzen Sie: „Bei drei und fünf müssen Sie eine … abgeben.“", qa: "أكمل", t: 1, a: ["steuererklärung"], s: "Steuererklärung", e: "«Steuererklärung» = إقرار ضريبي." }
  ]
},
{
  id: "amt57", col: "amt", level: 2, topic: "finanzen",
  title: "Eine Mahnung erhalten: Ratenzahlung vereinbaren", title_ar: "استلام إنذار بالدفع: الاتفاق على التقسيط",
  setting_ar: "السيد هشام تلقّى إنذاراً بدفع فاتورة كهرباء متأخرة (Mahnung)، فيتصل بالشركة فوراً ليتفق على خطة تقسيط بدلاً من تجاهل الرسالة.",
  speakers: { A: { name: "Kundenservice", role: "موظف خدمة العملاء", g: "m" }, B: { name: "Hisham", role: "عميل", g: "m" } },
  lines: [
    ["A", "Stadtwerke Kundenservice, mein Name ist Köhler, guten Tag!", "خدمة عملاء شركة الكهرباء، اسمي كولر، نهارك سعيد!"],
    ["B", "Guten Tag, Herr Köhler! | Ich habe eine Mahnung über 340 Euro aus der Jahresabrechnung bekommen. | Ich kann den Betrag leider nicht auf einmal bezahlen.", "نهارك سعيد يا سيد كولر! | وصلني إنذار دفع بمبلغ 340 يورو من فاتورة الحساب السنوي. | لا أستطيع للأسف دفع المبلغ دفعة واحدة."],
    ["A", "Gut, dass Sie sich sofort melden! | Nennen Sie mir bitte kurz Ihre Kundennummer.", "جيد أنك تتواصل فوراً! | اذكر لي رقم العميل الخاص بك سريعاً من فضلك."],
    ["B", "Meine Kundennummer ist 408219.", "رقم العميل الخاص بي هو 408219."],
    ["A", "Danke, ich sehe Ihr Konto. | Grundsätzlich können wir eine Ratenzahlung vereinbaren. | Wie viel können Sie monatlich sicher zahlen?", "شكراً، أرى حسابك. | من حيث المبدأ يمكننا الاتفاق على تقسيط. | كم تستطيع أن تدفع شهرياً بشكل أكيد؟"],
    ["B", "Sechzig Euro im Monat schaffe ich zuverlässig — zusätzlich zu meinem normalen Abschlag.", "ستون يورو في الشهر أستطيع دفعها بالتزام — بالإضافة إلى قسطي الشهري العادي."],
    ["A", "Das klingt realistisch. | Dann teilen wir die Summe in sechs Raten auf, jeweils zum Ersten des Monats.", "هذا يبدو واقعياً. | إذن نقسّم المبلغ على ستة أقساط، كل قسط في الأول من الشهر."],
    ["B", "Werden dann die Mahngebühren gestoppt und es kommt kein Inkasso?", "هل تتوقف عندها رسوم الإنذار ولا يتم التحويل إلى شركة تحصيل ديون (Inkasso)؟"],
    ["A", "Solange Sie jede Rate pünktlich überweisen, bleibt alles ruhig und es geht nicht ans Inkasso.", "طالما تحوّل كل قسط في موعده، يبقى كل شيء هادئاً ولا يُحال إلى شركة التحصيل."],
    ["B", "Können Sie mir die Vereinbarung bitte schriftlich schicken?", "هل يمكنك من فضلك أن ترسل لي الاتفاق خطياً؟"],
    ["A", "Sehr gern, Sie bekommen heute noch eine Bestätigung per E-Mail und per Post.", "بكل سرور، ستحصل اليوم نفسه على تأكيد عبر البريد الإلكتروني وبالبريد العادي."]
  ],
  phrases: [
    ["nicht auf einmal bezahlen können", "لا يستطيع الدفع دفعة واحدة"],
    ["eine Ratenzahlung vereinbaren", "يتفق على الدفع بالتقسيط"],
    ["zuverlässig schaffen", "يقدر عليه بالتزام وموثوقية"],
    ["zusätzlich zum normalen Abschlag", "بالإضافة إلى القسط الشهري العادي"],
    ["pünktlich überweisen", "يحوّل في الموعد المحدد"],
    ["eine Bestätigung schicken", "يرسل تأكيداً"]
  ],
  vocab: [
    ["die Mahnung, -en", "إنذار بالدفع (تذكير بفاتورة متأخرة)"],
    ["die Ratenzahlung, -en", "الدفع بالتقسيط"],
    ["die Rate, -n", "القسط"],
    ["der Abschlag, -¨e", "الدفعة الشهرية التقديرية (للكهرباء/الغاز)"],
    ["das Inkasso", "شركة تحصيل الديون"],
    ["pünktlich", "في الموعد المحدد"]
  ],
  tip: "في ألمانيا لا تتجاهل رسالة «Mahnung» أبداً؛ التواصل السريع وطلب «Ratenzahlung» يجنّبك غالباً رسوم «Inkasso» الباهظة. واطلب دائماً تأكيد الاتفاق كتابياً (schriftliche Bestätigung).",
  quiz: [
    { q: "Warum ruft Herr Hisham bei den Stadtwerken an?", qa: "لماذا يتصل السيد هشام بشركة الكهرباء؟", o: ["Er möchte umziehen", "Er hat eine Mahnung bekommen und möchte in Raten zahlen", "Sein Internet geht nicht"], a: 1, e: "لأنه لا يستطيع دفع 340 يورو دفعة واحدة." },
    { q: "Wie viel will er monatlich zusätzlich zahlen?", qa: "كم يريد أن يدفع شهرياً بالإضافة للقسط العادي؟", o: ["Zweihundert Euro", "Sechzig Euro", "Zehn Euro"], a: 1, e: "ستون يورو شهرياً." },
    { q: "Was verhindert, dass die Sache ans Inkasso geht?", qa: "ما الذي يمنع إحالة الأمر إلى شركة التحصيل؟", o: ["Die Briefe wegwerfen", "Jede Rate pünktlich überweisen", "Nichts tun"], a: 1, e: "الالتزام بدفع الأقساط في موعدها." },
    { q: "Ergänzen Sie: „Grundsätzlich können wir eine … vereinbaren.“", qa: "أكمل", t: 1, a: ["ratenzahlung"], s: "Ratenzahlung", e: "«Ratenzahlung» = الدفع بالتقسيط." }
  ]
},
{
  id: "amt58", col: "amt", level: 2, topic: "finanzen",
  title: "Schufa-Auskunft für die Wohnungssuche", title_ar: "شهادة الشوفا (Schufa) للبحث عن سكن",
  setting_ar: "السيدة نور تبحث عن شقة جديدة، وتستشير موظفة في مركز استشارات المستهلك حول كيفية الحصول على شهادة «Schufa» دون دفع مبالغ غير ضرورية.",
  speakers: { A: { name: "Beraterin", role: "مستشارة", g: "f" }, B: { name: "Nour", role: "باحثة عن سكن", g: "f" } },
  lines: [
    ["B", "Guten Tag! | Ich suche eine neue Wohnung, und fast jeder Vermieter verlangt eine Schufa-Auskunft. | Muss ich dafür unbedingt Geld bezahlen?", "نهاركِ سعيد! | أبحث عن شقة جديدة، وتقريباً كل مؤجّر يطلب شهادة شوفا (Schufa). | هل يجب بالضرورة أن أدفع مالاً من أجل ذلك؟"],
    ["A", "Guten Tag, Frau Nour! | Es gibt zwei verschiedene Dokumente: die kostenpflichtige Bonitätsauskunft für Vermieter und die kostenlose Datenkopie für Sie selbst.", "نهاركِ سعيد يا سيدة نور! | يوجد وثيقتان مختلفتان: شهادة الملاءة المالية المدفوعة للمؤجّرين، ونسخة البيانات المجانية لنفسكِ."],
    ["B", "Was ist der Unterschied zwischen den beiden?", "ما الفرق بين الاثنتين؟"],
    ["A", "Auf der kostenpflichtigen Version für Vermieter stehen keine vertraulichen Kontodetails — nur ein allgemeines Ergebnis, dass keine negativen Einträge vorliegen.", "في النسخة المدفوعة للمؤجّرين لا تظهر تفاصيل حساباتكِ السرية — فقط نتيجة عامة بأن لا توجد قيود سلبية."],
    ["B", "Und was steht in der kostenlosen Datenkopie?", "وماذا يوجد في نسخة البيانات المجانية؟"],
    ["A", "Dort stehen alle gespeicherten Daten, Verträge und Ihr Score. | Die ist eigentlich für Ihre eigene Kontrolle gedacht, damit Sie prüfen können, ob Fehler drinstehen.", "هناك توجد كل البيانات المحفوظة، والعقود، وتقييمكِ (Score). | وهي مخصّصة أصلاً لمراجعتكِ الشخصية حتى تتأكدي مما إذا كانت هناك أخطاء."],
    ["B", "Kann ich auch die kostenlose Kopie zeigen, wenn ich die persönlichen Details schwärze?", "هل أستطيع أيضاً أن أُريهم النسخة المجانية إذا أخفيتُ (سوّدتُ) التفاصيل الشخصية؟"],
    ["A", "Manche Vermieter akzeptieren das, andere bestehen auf der speziellen Vermieter-Bescheinigung. | Fragen Sie am besten vorher kurz nach.", "بعض المؤجّرين يقبلون ذلك، وآخرون يصرّون على شهادة المؤجّرين الخاصة. | الأفضل أن تسألي قبلها باختصار."],
    ["B", "Und was mache ich, wenn ein falscher negativer Eintrag in meiner Schufa steht?", "وماذا أفعل إذا كان هناك قيد سلبي خاطئ في ملف الشوفا الخاص بي؟"],
    ["A", "Dann können Sie schriftlich eine Korrektur verlangen und die Belege mitschicken, dass die Rechnung bezahlt wurde.", "عندها يمكنكِ أن تطلبي خطياً التصحيح، وترسلي مع الطلب الإثباتات بأن الفاتورة قد دُفعت."],
    ["B", "Vielen Dank! | Jetzt blicke ich endlich durch.", "شكراً جزيلاً! | الآن صرتُ أفهم الموضوع أخيراً."]
  ],
  phrases: [
    ["eine Schufa-Auskunft verlangen", "يطلب شهادة شوفا"],
    ["negative Einträge", "قيود سلبية (تأخر دفع/ديون)"],
    ["die kostenlose Datenkopie", "نسخة البيانات المجانية"],
    ["persönliche Details schwärzen", "يخفي (يسوّد) التفاصيل الشخصية"],
    ["eine Korrektur verlangen", "يطلب تصحيحاً"],
    ["jetzt blicke ich durch", "الآن فهمتُ الصورة بوضوح"]
  ],
  vocab: [
    ["die Schufa-Auskunft", "شهادة الشوفا (تقييم الملاءة المالية)"],
    ["kostenpflichtig", "مدفوع الأجر (بمقابل مالي)"],
    ["vertraulich", "سرّي / خاص"],
    ["der Eintrag, -¨e", "القيد / التسجيل في الملف"],
    ["bestehen auf", "يصرّ على"],
    ["der Beleg, -e", "الإثبات / الوثيقة المؤيدة"]
  ],
  tip: "يحق لكل شخص في ألمانيا طلب «Datenkopie nach Art. 15 DSGVO» من شوفا مجاناً لمراجعة بياناته. احذر من المواقع الإعلانية التي تبيع اشتراكات شهرية باهظة باسم شوفا؛ اطلبها دائماً من الموقع الرسمي مباشرة.",
  quiz: [
    { q: "Warum braucht Frau Nour eine Schufa-Auskunft?", qa: "لماذا تحتاج السيدة نور إلى شهادة شوفا؟", o: ["Für den Arzt", "Für die Wohnungssuche", "Für die Schule"], a: 1, e: "لأن معظم المؤجّرين يطلبونها." },
    { q: "Wofür ist die kostenlose Datenkopie eigentlich gedacht?", qa: "لماذا خُصّصت نسخة البيانات المجانية أصلاً؟", o: ["Für die Polizei", "Für die eigene Kontrolle der gespeicherten Daten", "Als Fahrkarte"], a: 1, e: "لمراجعة بياناتك والتأكد من عدم وجود أخطاء." },
    { q: "Was kann sie tun, wenn ein falscher Eintrag drinsteht?", qa: "ماذا تفعل إذا وُجد قيد خاطئ؟", o: ["Nichts", "Schriftlich eine Korrektur verlangen mit Belegen", "Eine neue Wohnung kaufen"], a: 1, e: "طلب تصحيح خطي مع إثباتات الدفع." },
    { q: "Ergänzen Sie: „Fast jeder Vermieter verlangt eine … .“", qa: "أكمل", t: 1, a: ["schufa-auskunft"], s: "Schufa-Auskunft", e: "«Schufa-Auskunft» = شهادة الشوفا." }
  ]
},
{
  id: "amt59", col: "amt", level: 2, topic: "amt",
  title: "Führungszeugnis im Bürgerbüro beantragen", title_ar: "طلب شهادة حسن سيرة وسلوك (Führungszeugnis)",
  setting_ar: "السيد حسام حصل على عرض عمل في مدرسة ويحتاج إلى شهادة حسن سيرة وسلوك موسّعة (erweitertes Führungszeugnis)، فيراجع مكتب المواطنين.",
  speakers: { A: { name: "Mitarbeiter", role: "موظف مكتب المواطنين", g: "m" }, B: { name: "Hussam", role: "مراجع", g: "m" } },
  lines: [
    ["B", "Guten Tag! | Ich fange bald als Schulbegleiter an und brauche ein erweitertes Führungszeugnis.", "نهارك سعيد! | سأبدأ قريباً العمل كمرافق مدرسي وأحتاج إلى شهادة حسن سيرة وسلوك موسّعة (erweitertes Führungszeugnis)."],
    ["A", "Guten Tag! | Für ein erweitertes Führungszeugnis brauche ich zuerst das schriftliche Schreiben von Ihrem Arbeitgeber. | Haben Sie das dabei?", "نهارك سعيد! | من أجل الشهادة الموسّعة أحتاج أولاً إلى الكتاب الخطي من صاحب العمل. | هل هو معك؟"],
    ["B", "Ja, hier ist die Aufforderung vom Arbeitgeber, und hier ist mein Ausweis.", "نعم، هذا هو الطلب الخطي من صاحب العمل، وهذه هويتي."],
    ["A", "Perfekt. | Soll das Führungszeugnis zu Ihnen nach Hause geschickt werden oder direkt an eine Behörde?", "ممتاز. | هل يُرسَل «Führungszeugnis» إلى بيتك أم مباشرةً إلى دائرة رسمية؟"],
    ["B", "Im Brief steht: privat an meine Wohnadresse, und ich gebe es dann dort ab.", "في الرسالة مكتوب: شخصياً إلى عنوان سكني، وأنا أسلّمه هناك بعدها."],
    ["A", "Gut, dann beantragen wir das für private Zwecke. | Es fällt eine kleine Bearbeitungsgebühr an — möchten Sie mit Karte oder bar zahlen?", "حسناً، إذن نطلبه لأغراض خاصة. | هناك رسم معالجة بسيط — هل تريد الدفع بالبطاقة أم نقداً؟"],
    ["B", "Mit Karte, bitte. | Wie lange dauert es, bis es per Post ankommt?", "بالبطاقة من فضلك. | كم يستغرق الأمر حتى يصل بالبريد؟"],
    ["A", "Meistens ein bis zwei Wochen, weil es vom Bundesamt für Justiz ausgestellt wird.", "غالباً أسبوع إلى أسبوعين، لأنه يُصدَر من المكتب الاتحادي للعدل."],
    ["B", "Kann ich eine Quittung für den Arbeitgeber bekommen?", "هل أستطيع الحصول على إيصال لصاحب العمل؟"],
    ["A", "Natürlich, hier ist Ihre Quittung und die Antragsbestätigung. | Viel Erfolg im neuen Job!", "بالطبع، هذا إيصالك وتأكيد الطلب. | بالتوفيق في العمل الجديد!"],
    ["B", "Vielen Dank und einen schönen Tag noch!", "شكراً جزيلاً ويوم سعيد!"]
  ],
  phrases: [
    ["ein erweitertes Führungszeugnis", "شهادة حسن سيرة وسلوك موسّعة (للعمل مع الأطفال مثلاً)"],
    ["die Aufforderung vom Arbeitgeber", "الطلب الخطي من صاحب العمل"],
    ["für private Zwecke", "لأغراض خاصة (تُرسل لعنوانك)"],
    ["es fällt eine Gebühr an", "تُفرض رسوم"],
    ["mit Karte oder bar zahlen", "يدفع بالبطاقة أم نقداً"],
    ["die Antragsbestätigung", "تأكيد تقديم الطلب"]
  ],
  vocab: [
    ["das Führungszeugnis, -se", "شهادة حسن السيرة والسلوك (السجل العدلي)"],
    ["der Schulbegleiter, -", "المرافق المدرسي"],
    ["die Aufforderung, -en", "الطلب الرسمي / الدعوة"],
    ["die Bearbeitungsgebühr, -en", "رسوم المعالجة"],
    ["ausstellen", "يُصدِر (وثيقة)"],
    ["bar", "نقداً (كاش)"]
  ],
  tip: "عند العمل مع الأطفال أو الشباب أو في الرعاية، يُطلب غالباً «erweitertes Führungszeugnis» ولا يمكن طلبه إلا بكتاب رسمي من جهة العمل. كما يمكن طلبه إلكترونياً إذا كانت بطاقة الهوية أو الإقامة مفعّلة فيها وظيفة Online-Ausweis.",
  quiz: [
    { q: "Warum braucht Herr Hussam ein erweitertes Führungszeugnis?", qa: "لماذا يحتاج السيد حسام إلى شهادة حسن سيرة وسلوك موسّعة؟", o: ["Für den Urlaub", "Weil er als Schulbegleiter anfängt", "Für eine Wohnung"], a: 1, e: "لأنه سيعمل كمرافق مدرسي." },
    { q: "Was braucht der Mitarbeiter dafür unbedingt?", qa: "ماذا يحتاج الموظف بالضرورة من أجل الشهادة الموسّعة؟", o: ["Einen Mietvertrag", "Das schriftliche Schreiben vom Arbeitgeber und den Ausweis", "Ein Foto"], a: 1, e: "كتاب صاحب العمل والهوية." },
    { q: "Wohin wird das Führungszeugnis geschickt?", qa: "إلى أين تُرسل الشهادة؟", o: ["An die Polizei", "Privat an seine Wohnadresse", "Ins Ausland"], a: 1, e: "إلى عنوان سكنه الشخصي." },
    { q: "Ergänzen Sie: „Ich brauche ein erweitertes … .“", qa: "أكمل", t: 1, a: ["führungszeugnis"], s: "Führungszeugnis", e: "«Führungszeugnis» = شهادة حسن السيرة والسلوك." }
  ]
},
{
  id: "amt60", col: "amt", level: 3, topic: "beratung",
  title: "Beratung zur beruflichen Anerkennung und Sprache", title_ar: "استشارة حول معادلة الخبرة والاندماج المهني",
  setting_ar: "السيد وسيم لديه خبرة طويلة كفني تكييف وتبريد في بلده ولكن دون شهادة رسمية كاملة، فيزور مكتب استشارة الاندماج المهني لمعرفة خياراته.",
  speakers: { A: { name: "Beraterin", role: "مستشارة اندماج مهني", g: "f" }, B: { name: "Wassim", role: "مراجع", g: "m" } },
  lines: [
    ["B", "Guten Tag! | Ich habe zwölf Jahre als Klimatechniker gearbeitet, aber meine Zeugnisse sind im Krieg verloren gegangen. | Kann ich hier trotzdem in meinem Beruf arbeiten?", "نهاركِ سعيد! | عملتُ اثنتي عشرة سنة كفني تكييف، لكن شهاداتي ضاعت في الحرب. | هل أستطيع رغم ذلك العمل في مهنتي هنا؟"],
    ["A", "Guten Tag, Herr Wassim! | Ja, es gibt durchaus Wege, auch wenn Dokumente fehlen.", "نهارك سعيد يا سيد وسيم! | نعم، توجد بالتأكيد طرق، حتى لو كانت الوثائق ناقصة."],
    ["B", "Wie funktioniert das ohne schriftliches Zeugnis?", "كيف يعمل ذلك بدون شهادة مكتوبة؟"],
    ["A", "Im Anerkennungsverfahren gibt es die sogenannte Qualifikationsanalyse. | Dabei zeigen Sie praktisch — zum Beispiel in einer Arbeitsprobe —, was Sie können.", "في إجراء المعادلة يوجد ما يُسمّى «تحليل الكفاءة» (Qualifikationsanalyse). | وفيه تُثبت عملياً — مثلاً في اختبار عمل تطبيقي — ما تجيده."],
    ["B", "Das ist toll! | Praktisch kenne ich mich sehr gut aus, nur die Fachbegriffe auf Deutsch muss ich noch lernen.", "هذا رائع! | عملياً أنا متمكّن جداً، فقط المصطلحات المهنية بالألمانية ما زلت أحتاج إلى تعلّمها."],
    ["A", "Dafür gibt es spezielle Berufssprachkurse, die gezielt auf das Handwerk vorbereiten. | Außerdem kann eine Einstiegsqualifizierung oder eine verkürzte Ausbildung sinnvoll sein.", "من أجل ذلك توجد دورات لغة مهنية خاصة تُعِدّ بشكل موجّه للحِرَف. | كما يمكن أن يكون التأهيل التمهيدي أو التدريب المهني المختصر خياراً مفيداً."],
    ["B", "Kostet diese Beratung oder die Qualifikationsanalyse viel Geld?", "هل تكلّف هذه الاستشارة أو تحليل الكفاءة مالاً كثيراً؟"],
    ["A", "Unsere Beratung hier ist komplett kostenlos. | Und für die Kosten der Anerkennung gibt es Förderprogramme oder Unterstützung über das Jobcenter und die Agentur für Arbeit.", "استشارتنا هنا مجانية بالكامل. | ولِتكاليف المعادلة توجد برامج دعم أو تمويل عبر الجوب سنتر ووكالة العمل."],
    ["B", "Was ist mein erster Schritt?", "ما هي خطوتي الأولى؟"],
    ["A", "Wir schreiben heute gemeinsam Ihren Lebenslauf mit allen Tätigkeiten auf, und ich gebe Ihnen einen Termin bei der zuständigen Handwerkskammer.", "نكتب اليوم معاً سيرتك الذاتية بكل المهام التي قمتَ بها، وأعطيك موعداً لدى غرفة الحِرَف المختصة (Handwerkskammer)."],
    ["B", "Vielen Dank! | Das gibt mir wirklich neue Hoffnung.", "شكراً جزيلاً! | هذا يعطيني أملاً جديداً حقاً."]
  ],
  phrases: [
    ["im Krieg verloren gegangen", "ضاعت في الحرب"],
    ["praktisch zeigen, was man kann", "يثبت عملياً ما يجيده"],
    ["sich gut auskennen", "متمكّن / يعرف جيداً"],
    ["gezielt vorbereiten", "يُعِدّ بشكل موجّه"],
    ["die zuständige Handwerkskammer", "غرفة الحِرَف المختصة"],
    ["das gibt mir neue Hoffnung", "هذا يعطيني أملاً جديداً"]
  ],
  vocab: [
    ["die Qualifikationsanalyse", "تحليل الكفاءة العملية (عند نقص الشهادات)"],
    ["die Arbeitsprobe, -n", "اختبار العمل التطبيقي"],
    ["der Fachbegriff, -e", "المصطلح المهني / التخصّصي"],
    ["das Handwerk", "الحِرَف اليدوية والمهنية"],
    ["das Förderprogramm, -e", "برنامج الدعم المالي"],
    ["die Handwerkskammer, -n", "غرفة الحِرَف (HWK)"]
  ],
  tip: "إذا ضاعت شهاداتك الدراسية أو المهنية، فلا تستسلم: اسأل عن «Qualifikationsanalyse» وعن شبكة الاستشارات المجانية «IQ Netzwerk» في ولايتك؛ فهي تشرح لك خطوة بخطوة كيفية إثبات خبرتك العملية.",
  quiz: [
    { q: "Welches Problem hat Herr Wassim?", qa: "ما المشكلة التي يواجهها السيد وسيم؟", o: ["Er hat keine Erfahrung", "Seine Zeugnisse sind verloren gegangen", "Er möchte nicht arbeiten"], a: 1, e: "شهاداته ضاعت رغم خبرته الطويلة." },
    { q: "Wie kann er seine Fähigkeiten ohne Zeugnis zeigen?", qa: "كيف يستطيع إثبات مهاراته بدون شهادة؟", o: ["Gar nicht", "Durch eine Qualifikationsanalyse, zum Beispiel mit einer Arbeitsprobe", "Mit einem Foto"], a: 1, e: "عبر اختبار عمل عملي (Qualifikationsanalyse)." },
    { q: "Welche Kammer ist für Handwerksberufe zuständig?", qa: "ما الجهة المختصة بالمهن الحرفية؟", o: ["Das Standesamt", "Die Handwerkskammer", "Das Finanzamt"], a: 1, e: "غرفة الحِرَف (Handwerkskammer)." },
    { q: "Ergänzen Sie: „Dabei zeigen Sie praktisch in einer … , was Sie können.“", qa: "أكمل", t: 1, a: ["arbeitsprobe"], s: "Arbeitsprobe", e: "«Arbeitsprobe» = اختبار عمل تطبيقي." }
  ]
}
]);
