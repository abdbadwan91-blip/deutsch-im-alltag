# Datenformat eines Dialogs
```js
{
  id: "d01", level: 1, topic: "kennenlernen",          // topic = Schlüssel aus meta.js
  title: "Im Sprachcafé", title_ar: "…", setting_ar: "…", warning: false,
  speakers: { A: { name: "Lena", role: "…", g: "f" }, B: { … } },   // g: m/f → Stimme
  lines: [ ["A", "Satz 1 | Satz 2", "جملة 1 | جملة 2", { off: true }?] ],  // " | " trennt Sätze (gleiche Anzahl DE/AR!)
  phrases: [["Redemittel", "ترجمة"]],   vocab: [["der Termin, -e", "الموعد"]],   tip: "…",
  quiz: [ { q: "Frage", qa: "سؤال", o: ["A","B","C"], a: 0, e: "شرح" },
          { q: "…", qa: "…", t: 1, a: ["akzeptierte antwort"], s: "Musterantwort", e: "…" } ]
}
```
`{ off: true }` markiert eine beleidigende Aussage einer anderen Person (nur zum Verstehen, rot markiert).
