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
    schule: { ar: "المدرسة والروضة", de: "Schule & Kita", icon: "graduation-cap", color: "#0369a1" },
    fuehrerschein: { ar: "السيارة والرخصة", de: "Auto & Führerschein", icon: "car", color: "#475569" },
    essen: { ar: "المطعم والمقهى", de: "Essen & Trinken", icon: "utensils", color: "#c2410c" },
    einkaufen: { ar: "التسوّق", de: "Einkaufen", icon: "shopping-cart", color: "#15803d" },
    reise: { ar: "السفر والفندق", de: "Reisen & Hotel", icon: "luggage", color: "#0e7490" },
    service: { ar: "البريد والبنك والخدمات", de: "Post, Bank & Service", icon: "mail", color: "#9333ea" },
    telefon: { ar: "المكالمات الهاتفية", de: "Telefonieren", icon: "phone-call", color: "#0369a1" },
    freizeit: { ar: "الدعوات ووقت الفراغ", de: "Freizeit & Einladungen", icon: "party-popper", color: "#e11d48" },
    religion: { ar: "الإسلام في الحياة اليومية", de: "Islam im Alltag", icon: "moon-star", color: "#047857" }
  },
  /* Die großen Dialoglisten (Feld col in den Dialogen) */
  collections: [
    { id: "med", ar: "عند الطبيب", de: "Beim Arzt", icon: "stethoscope", color: "#059669", sub: "50 حواراً: ألم الظهر، طبيب الأسنان، الأطفال، الطوارئ، الصيدلية…" },
    { id: "amt", ar: "الجوب سنتر والمساعدات والدوائر", de: "Jobcenter, Sozialamt & Beratung", icon: "building-2", color: "#1d4ed8", sub: "50 حواراً: Grundsicherungsgeld، الاعتراض، بدل السكن، مكتب الأجانب، الاستشارات…" },
    { id: "int", ar: "المقابلات والمراجعات الرسمية", de: "Vorstellungsgespräche & Behörden", icon: "briefcase-business", color: "#7c3aed", sub: "50 حواراً: مقابلات عمل، عقد العمل، الشرطة، المدرسة، الأحوال المدنية…" },
    { id: "top", ar: "أكثر المحادثات طلباً", de: "Die gefragtesten Alltagsgespräche", icon: "star", color: "#d97706", sub: "50 حواراً: المطعم والمخبز، السوبرماركت والملابس، السؤال عن الطريق، التذاكر والفندق، البريد والبنك، المكالمات، الدعوات، الحياة في العمل…" },
    { id: "isl", ar: "أسئلة عن الإسلام", de: "Fragen zum Islam im Alltag", icon: "moon-star", color: "#047857", sub: "18 حواراً: رمضان، الطعام الحلال، الصلاة والجمعة، العيد، الحجاب، المسجد، التعزية، معنى الجهاد، التوكّل، دعوة عيد الميلاد، الحج، عيسى ومريم، الكعبة والقبلة… (للتدرّب على اللغة فقط)" }
  ],
  /* Wort- und Satzlisten (data/list_*.js) */
  lists: [
    { id: "fahrschule", ar: "تعليم السياقة", de: "Fahrschule", icon: "car-front", color: "#b45309", sub: "ما يقوله المدرّب والفاحص، الإشارات، الأولوية، الركن، الامتحان، الأعطال…" },
    { id: "umgang", ar: "لغة الشارع", de: "Umgangssprache", icon: "messages-square", color: "#db2777", sub: "العامية الألمانية: كلمات مختصرة، ردود فعل، لغة الشباب، لهجة الرور والنيدرراين، مزاح…" },
    { id: "islam", ar: "الإسلام بالألماني", de: "Der Islam auf Deutsch", icon: "moon", color: "#047857", sub: "المصطلحات الإسلامية بالألمانية، الأركان، الصلاة ورمضان والأعياد، أهم العبارات، معنى الجهاد، الحج والعمرة، عيسى ومريم، التوكّل، أسئلة الألمان — بمصادر موثّقة" }
  ]
});
