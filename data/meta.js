/* Stufen und Themen. Für B2 später einfach eine neue Stufe + data/level4.js hinzufügen. */
DA.setMeta({
  levels: [
    { id: 1, badge: "B1.1", title: "المستوى 1: الحياة اليومية والتعارف", sub: "حوارات قصيرة وودية: التعارف، الجيران، المجاملات، التسوق، المواعيد", color: "#2563eb" },
    { id: 2, badge: "B1.2", title: "المستوى 2: الدوائر الرسمية والصحة", sub: "مكتب المواطنين، دائرة الأجانب، Jobcenter، الطبيب والصيدلية", color: "#0d9488" },
    { id: 3, badge: "B1+", title: "المستوى 3: العمل والمواقف الصعبة", sub: "مقابلات العمل، مواجهة العنصرية والتمييز، حل النزاعات بلطف", color: "#7c3aed" },
    { id: 4, badge: "B2", title: "قريباً: التحضير لمستوى B2", sub: "سيُضاف لاحقاً بعد إتقان المحادثات", color: "#94a3b8", locked: true }
  ],
  topics: {
    kennenlernen: { ar: "التعارف", de: "Kennenlernen", icon: "users", color: "#2563eb" },
    smalltalk: { ar: "أحاديث ودية", de: "Smalltalk", icon: "coffee", color: "#b45309" },
    komplimente: { ar: "المجاملات", de: "Komplimente", icon: "heart", color: "#db2777" },
    alltag: { ar: "الحياة اليومية", de: "Alltag", icon: "shopping-bag", color: "#ea580c" },
    arzt: { ar: "عند الطبيب", de: "Beim Arzt", icon: "stethoscope", color: "#059669" },
    apotheke: { ar: "الصيدلية", de: "Apotheke", icon: "pill", color: "#16a34a" },
    verkehr: { ar: "المواصلات", de: "Verkehr", icon: "train-front", color: "#0284c7" },
    amt: { ar: "الدوائر الرسمية", de: "Ämter & Behörden", icon: "landmark", color: "#4f46e5" },
    termin: { ar: "المواعيد", de: "Termine", icon: "calendar-clock", color: "#0891b2" },
    arbeit: { ar: "العمل والمقابلات", de: "Arbeit", icon: "briefcase-business", color: "#7c3aed" },
    rassismus: { ar: "مواجهة العنصرية", de: "Gegen Rassismus", icon: "shield-alert", color: "#dc2626" },
    wohnung: { ar: "السكن والجيران", de: "Wohnen & Nachbarn", icon: "house", color: "#a16207" },
    jobcenter: { ar: "الجوب سنتر ووكالة العمل", de: "Jobcenter & Agentur", icon: "building-2", color: "#1d4ed8" },
    sozial: { ar: "المساعدات الاجتماعية", de: "Sozialleistungen", icon: "hand-heart", color: "#be185d" },
    familie: { ar: "العائلة والأطفال", de: "Familie & Kinder", icon: "users-round", color: "#ea580c" },
    beratung: { ar: "الاستشارات", de: "Beratung", icon: "life-buoy", color: "#0f766e" },
    bewerbung: { ar: "مقابلات العمل", de: "Bewerbung", icon: "award", color: "#6d28d9" },
    polizei: { ar: "الشرطة", de: "Polizei", icon: "siren", color: "#1e3a8a" },
    schule: { ar: "الروضة والمدرسة والأطفال", de: "Kita, Schule & Kinder", icon: "graduation-cap", color: "#0369a1" },
    fuehrerschein: { ar: "السيارة والرخصة", de: "Auto & Führerschein", icon: "car", color: "#475569" },
    essen: { ar: "المطعم والمقهى", de: "Essen & Trinken", icon: "utensils", color: "#c2410c" },
    einkaufen: { ar: "التسوّق", de: "Einkaufen", icon: "shopping-cart", color: "#15803d" },
    reise: { ar: "السفر والفندق", de: "Reisen & Hotel", icon: "luggage", color: "#0e7490" },
    service: { ar: "البريد والبنك والخدمات", de: "Post, Bank & Service", icon: "mail", color: "#9333ea" },
    telefon: { ar: "المكالمات الهاتفية", de: "Telefonieren", icon: "phone-call", color: "#0369a1" },
    freizeit: { ar: "الدعوات ووقت الفراغ", de: "Freizeit & Einladungen", icon: "party-popper", color: "#e11d48" },
    vertraege: { ar: "العقود والتأمينات", de: "Verträge & Versicherungen", icon: "list-checks", color: "#4d7c0f" },
    pruefung: { ar: "الامتحان", de: "Prüfung", icon: "badge-check", color: "#a21caf" },
    religion: { ar: "الإسلام في الحياة اليومية", de: "Islam im Alltag", icon: "moon-star", color: "#0f766e" },
    ausbildung: { ar: "التدريب المهني والجامعة", de: "Ausbildung & Studium", icon: "book-open", color: "#0284c7" },
    finanzen: { ar: "البنك والضرائب والمال", de: "Bank, Steuern & Geld", icon: "chart-column", color: "#15803d" },
    digital: { ar: "الإنترنت والخدمات الرقمية", de: "Internet & Digitales", icon: "smartphone", color: "#7c3aed" }
  },
  /* Die großen Dialoglisten (Feld col in den Dialogen) */
  collections: [
    { id: "med", ar: "عند الطبيب", de: "Beim Arzt", icon: "stethoscope", color: "#059669", sub: "ألم الظهر، طبيب الأسنان، الأطفال، الحمل، الطوارئ، الصيدلية، إعادة التأهيل والرعاية…" },
    { id: "amt", ar: "الجوب سنتر والمساعدات والدوائر", de: "Jobcenter, Sozialamt & Beratung", icon: "building-2", color: "#1d4ed8", sub: "Grundsicherungsgeld، الاعتراض، الإقامة الدائمة، لمّ الشمل، الضرائب، الشوفا والاستشارات…" },
    { id: "int", ar: "المقابلات والمراجعات الرسمية", de: "Vorstellungsgespräche & Behörden", icon: "briefcase-business", color: "#7c3aed", sub: "مقابلات عمل، عقد العمل، التدريب المهني والجامعة، الشرطة، المدرسة، السيارة وامتحانات B1 الشفهية…" },
    { id: "top", ar: "أكثر المحادثات طلباً", de: "Die gefragtesten Alltagsgespräche", icon: "star", color: "#d97706", sub: "المطعم، التسوّق، المواصلات، السكن، البنك والمال، الإنترنت والخدمات الرقمية، التعارف والعقود…" },
    { id: "isl", ar: "أسئلة عن الإسلام", de: "Fragen zum Islam im Alltag", icon: "moon-star", color: "#0f766e", sub: "19 حواراً: رمضان، تهنئة العيد (عيد مبارك)، الطعام الحلال، الصلاة والجمعة، العيد، الحجاب، المسجد، التعزية، معنى الجهاد، التوكّل، دعوة عيد الميلاد، الحج، عيسى ومريم، الكعبة والقبلة… (للتدرّب على اللغة فقط)" },
    { id: "req", ar: "المحادثات التي تم طلبها", de: "Gewünschte Dialoge", icon: "sparkles", color: "#0284c7", sub: "محادثات أُضيفت بناءً على طلبات المستخدمين: الروضة، المدرسة، لوازم الطفل، المناسبات وحقوق الأطفال…" }
  ],
  /* Wort- und Satzlisten (data/list_*.js) */
  lists: [
    { id: "fahrschule", ar: "تعليم السياقة", de: "Fahrschule", icon: "car-front", color: "#b45309", sub: "ما يقوله المدرّب والفاحص، الإشارات، الأولوية، الركن، الامتحان، الأعطال…" },
    { id: "umgang", ar: "لغة الشارع", de: "Umgangssprache", icon: "messages-square", color: "#db2777", sub: "العامية الألمانية: كلمات مختصرة، ردود فعل، لغة الشباب، لهجة الرور والنيدرراين، مزاح…" },
    { id: "islam", ar: "الإسلام بالألماني", de: "Der Islam auf Deutsch", icon: "moon", color: "#0f766e", sub: "المصطلحات الإسلامية بالألمانية، الأركان، الصلاة ورمضان والأعياد، أهم العبارات، معنى الجهاد، الحج والعمرة، عيسى ومريم، التوكّل، أسئلة الألمان — بمصادر موثّقة" },
    { id: "abk", ar: "اختصارات الكتابة", de: "Abkürzungen im Chat, in E-Mails und Briefen", icon: "mail", color: "#4d7c0f", sub: "276 اختصاراً حقيقياً: الشات والواتساب، الإيميل والرسائل الرسمية، الفواتير والدوائر، إعلانات السكن والوظائف — مع المعنى والمثال والصوت" },
    { id: "kinder", ar: "لوازم الروضة والمدرسة", de: "Kita- & Schulbedarf", icon: "baby", color: "#0284c7", sub: "أسماء لوازم الطفل في الروضة والمدرسة، القرطاسية، الرياضة والفن، ومصطلحات وحقوق الأهل — مع الأداة والجمع والمثال والصوت" },
  ],
  /* Hauptgruppen der Startseite (Farbwelt + Informationsarchitektur 1.5) */
  groups: [
    { id: "everyday", ar: "اليوميات والأساسيات", de: "Alltag & Grundlagen", icon: "house", color: "#c45c26", bg: "#fdf0e6", ink: "#7a3410", bgDark: "#2a1a12", inkDark: "#fed7aa", core: true, cols: ["top"], sub: "الحوارات الأساسية وأكثر المحادثات طلباً في الحياة اليومية" },
    { id: "amt", ar: "الدوائر والجوب سنتر", de: "Amt & Jobcenter", icon: "landmark", color: "#4338ca", bg: "#eef0f8", ink: "#1e1b4b", bgDark: "#1a1830", inkDark: "#c7d2fe", cols: ["amt"], sub: "الجوب سنتر، المساعدات الاجتماعية، مكتب الأجانب والاستشارات" },
    { id: "work", ar: "العمل والمقابلات", de: "Arbeit & Bewerbung", icon: "briefcase-business", color: "#d97706", bg: "#fff7e6", ink: "#7c2d12", bgDark: "#2a1c0a", inkDark: "#fde68a", cols: ["int"], sub: "مقابلات العمل، مشاكل العمل، الشرطة، المدرسة، السيارة وامتحان telc B1 الشفهي" },
    { id: "health", ar: "الصحة والطبيب", de: "Gesundheit & Arzt", icon: "stethoscope", color: "#0369a1", bg: "#e8f2fb", ink: "#0c4a6e", bgDark: "#0b1c28", inkDark: "#bae6fd", cols: ["med"], sub: "العيادة، الصيدلية، الأطفال، الأسنان والطوارئ" },
    { id: "req", ar: "المحادثات التي تم طلبها", de: "Gewünschte Dialoge", icon: "sparkles", color: "#0284c7", bg: "#e8f4fd", ink: "#0c4a6e", bgDark: "#0b1e2e", inkDark: "#bae6fd", cols: ["req"], lists: ["kinder"], sub: "الروضة والمدرسة ولوازم الطفل وحقوق الأطفال — بناءً على طلبات المستخدمين" },
    { id: "fahrschule", ar: "تعليم السياقة", de: "Fahrschule", icon: "car-front", color: "#dc4a1d", bg: "#fff0eb", ink: "#7f1d1d", bgDark: "#2a120c", inkDark: "#fed7aa", lists: ["fahrschule"], sub: "ما يقوله المدرّب والفاحص، الإشارات، الأولوية والامتحان" },
    { id: "umgang", ar: "لغة الشارع", de: "Umgangssprache", icon: "messages-square", color: "#7e22ce", bg: "#f5eef9", ink: "#581c87", bgDark: "#1e1230", inkDark: "#e9d5ff", lists: ["umgang"], sub: "العامية الألمانية: ردود فعل، لغة الشباب ولهجة الرور" },
    { id: "islam", ar: "الإسلام بالألماني", de: "Islam auf Deutsch", icon: "moon-star", color: "#0f766e", bg: "#e8f5f1", ink: "#134e4a", bgDark: "#0c2422", inkDark: "#99f6e4", cols: ["isl"], lists: ["islam"], sub: "قائمة المصطلحات وحوارات الأسئلة اليومية (للتدرّب على اللغة فقط)" },
    { id: "abk", ar: "اختصارات الكتابة", de: "Abkürzungen", icon: "mail", color: "#4d7c0f", bg: "#f2f7e4", ink: "#365314", bgDark: "#18220d", inkDark: "#d9f99d", lists: ["abk"], sub: "اختصارات الشات والإيميل والرسائل الرسمية والفواتير وإعلانات السكن والوظائف" },
    { id: "mine", ar: "قوائمي", de: "Meine Listen", icon: "bookmark", color: "#0f2a5f", bg: "#eef2ff", ink: "#0f2a5f", bgDark: "#121826", inkDark: "#c7d2fe", mine: true, sub: "قائمة المراجعة والجمل المفضلة" }
  ]
});
