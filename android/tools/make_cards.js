// Erzeugt android/app/assets/cards.json aus den Web-App-Daten (Sätze + Quizfragen) für die Sperrbildschirm-Karten.
const fs = require('fs'), path = require('path');
const data = require('../../tools/export_json.js');
const OUT = path.join(__dirname, '..', 'app', 'assets', 'cards.json');
const meta = data.meta;
const sources = [
  { id: 'd', ar: 'الحوارات الأساسية (d01–d18)', de: 'Grunddialoge' },
  ...meta.collections.map((c) => ({ id: c.id, ar: c.ar, de: c.de })),
  ...meta.lists.map((l) => ({ id: l.id, ar: l.ar, de: l.de })),
];
const topics = {}; for (const [k, t] of Object.entries(meta.topics)) topics[k] = [t.ar, t.de || ''];
const S = [], Q = [];
const clean = (t) => t.replace(/\s+/g, ' ').trim();
for (const d of data.dialogues) {
  const src = d.col || 'd';
  d.lines.forEach((l, i) => {
    if (l[3] && l[3].off) return;
    const de = l[1].split(' | '), ar = l[2].split(' | ');
    if (de.length !== ar.length) return;
    de.forEach((s, k) => {
      s = clean(s); const a = clean(ar[k]);
      if (s.length < 12 || s.length > 150 || s.split(' ').length < 3) return; // sehr kurze Sätze („Danke.“) auslassen
      S.push([src, d.topic, s, a, `${d.id}/${i}`, d.title]);
    });
  });
  for (const q of d.quiz || []) {
    if (q.t) Q.push([src, d.topic, q.q, q.qa, null, q.s, q.e, d.title]);
    else Q.push([src, d.topic, q.q, q.qa, q.o, q.a, q.e, d.title]);
  }
}
for (const [lid, cats] of Object.entries(data.lists)) {
  for (const c of cats) for (const it of c.items) {
    if (it.o || it.x) continue; // nur-zum-Verstehen / derbe Ausdrücke nicht auf dem Sperrbildschirm
    let ar = it.ar; if (it.std && it.std !== it.de) ar += '\n= ' + it.std; if (lid === 'islam' && it.note) ar += '\n' + it.note; // Quelle mit anzeigen
    S.push([lid, '', clean(it.de), ar, `${lid}/${it.i}`, c.title]);
  }
}
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify({ v: 1, sources, topics, s: S, q: Q }));
console.log('cards', S.length, 'questions', Q.length, (fs.statSync(OUT).size / 1024).toFixed(0) + ' KB');
