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
    wohnung: { ar: "السكن والجيران", icon: "house", color: "#a16207" }
  }
});
