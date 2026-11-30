/* Stufen und Themen. Für B2 später einfach eine neue Stufe + data/level4.js hinzufügen. */
DA.setMeta({
  levels: [
    { id: 1, badge: "B1.1", title: "المستوى 1: الحياة اليومية والتعارف", sub: "حوارات قصيرة وودية: التعارف، الجيران، المجاملات، التسوق، المواعيد", color: "#2563eb" },
    { id: 2, badge: "B1.2", title: "المستوى 2: الدوائر الرسمية والصحة", sub: "مكتب المواطنين، دائرة الأجانب، Jobcenter، الطبيب والصيدلية", color: "#0d9488" },
    { id: 3, badge: "B1+", title: "المستوى 3: العمل والمواقف الصعبة", sub: "مقابلات العمل، مواجهة العنصرية والتمييز، حل النزاعات بلطف", color: "#7c3aed" },
    { id: 4, badge: "B2", title: "قريباً: التحضير لمستوى B2", sub: "سيُضاف لاحقاً بعد إتقان المحادثات", color: "#94a3b8", locked: true }
  ],
  topics: {
    kennenlernen: { ar: "التعارف", icon: "users", color: "#2563eb" },
    smalltalk: { ar: "أحاديث ودية", icon: "coffee", color: "#b45309" },
    komplimente: { ar: "المجاملات", icon: "heart", color: "#db2777" },
    alltag: { ar: "الحياة اليومية", icon: "shopping-bag", color: "#ea580c" },
    arzt: { ar: "عند الطبيب", icon: "stethoscope", color: "#059669" },
    apotheke: { ar: "الصيدلية", icon: "pill", color: "#16a34a" },
    verkehr: { ar: "المواصلات", icon: "train-front", color: "#0284c7" },
    amt: { ar: "الدوائر الرسمية", icon: "landmark", color: "#4f46e5" },
    termin: { ar: "المواعيد", icon: "calendar-clock", color: "#0891b2" },
    arbeit: { ar: "العمل والمقابلات", icon: "briefcase-business", color: "#7c3aed" },
    rassismus: { ar: "مواجهة العنصرية", icon: "shield-alert", color: "#dc2626" },
    wohnung: { ar: "السكن والجيران", icon: "house", color: "#a16207" },
    jobcenter: { ar: "الجوب سنتر ووكالة العمل", icon: "building-2", color: "#1d4ed8" },
    sozial: { ar: "المساعدات الاجتماعية", icon: "hand-heart", color: "#be185d" },
    familie: { ar: "العائلة والأطفال", icon: "users-round", color: "#ea580c" },
    beratung: { ar: "الاستشارات", icon: "life-buoy", color: "#0f766e" },
    bewerbung: { ar: "مقابلات العمل", icon: "award", color: "#6d28d9" },
    polizei: { ar: "الشرطة", icon: "siren", color: "#1e3a8a" },
    schule: { ar: "المدرسة والروضة", icon: "graduation-cap", color: "#0369a1" },
    fuehrerschein: { ar: "السيارة والرخصة", icon: "car", color: "#475569" }
  },
  /* Die drei großen Dialoglisten (Feld col in den Dialogen) */
  collections: [
    { id: "med", ar: "عند الطبيب", de: "Beim Arzt", icon: "stethoscope", color: "#059669", sub: "50 حواراً: ألم الظهر، طبيب الأسنان، الأطفال، الطوارئ، الصيدلية…" },
    { id: "amt", ar: "الجوب سنتر والمساعدات والدوائر", de: "Jobcenter, Sozialamt & Beratung", icon: "building-2", color: "#1d4ed8", sub: "50 حواراً: Grundsicherungsgeld، الاعتراض، بدل السكن، مكتب الأجانب، الاستشارات…" },
    { id: "int", ar: "المقابلات والمراجعات الرسمية", de: "Vorstellungsgespräche & Behörden", icon: "briefcase-business", color: "#7c3aed", sub: "50 حواراً: مقابلات عمل، عقد العمل، الشرطة، المدرسة، الأحوال المدنية…" }
  ],
  /* Wort- und Satzlisten (data/list_*.js) */
  lists: [
    { id: "fahrschule", ar: "تعليم السياقة", de: "Fahrschule", icon: "car-front", color: "#b45309", sub: "ما يقوله المدرّب والفاحص، الإشارات، الأولوية، الركن، الامتحان، الأعطال…" },
    { id: "umgang", ar: "لغة الشارع", de: "Umgangssprache", icon: "messages-square", color: "#db2777", sub: "العامية الألمانية: كلمات مختصرة، ردود فعل، لغة الشباب، لهجة الرور والنيدرراين، مزاح…" }
  ]
});
