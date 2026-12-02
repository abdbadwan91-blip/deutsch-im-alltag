// Prüft alle Datendateien: JS-Syntax, |-Zählung DE/AR, Quiz-Indizes, Themen, Sprecher, Audio-Zahlen, doppelte IDs, Lexikon-Abdeckung.
// Aufruf: node tools/validate.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const errs = [], warn = [];
const files = fs.readdirSync(ROOT + '/data').filter((f) => f.endsWith('.js'));
for (const f of [...files.map((f) => 'data/' + f), ...fs.readdirSync(ROOT + '/js').map((f) => 'js/' + f)]) {
  try { new vm.Script(fs.readFileSync(ROOT + '/' + f, 'utf8'), { filename: f }); } catch (e) { errs.push(`parse ${f}: ${e.message}`); }
}
const ctx = { window: {}, console, document: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(ROOT + '/js/core.js', 'utf8'), ctx); const DA = ctx.window.DA; ctx.DA = DA;
const boot = ['data/meta.js', 'data/catalog.js', 'data/lexicon.js', 'data/lexicon2.js', 'data/phrases.js', 'data/audio.js', 'data/wordaudio.js'];
for (const f of boot) vm.runInContext(fs.readFileSync(ROOT + '/' + f, 'utf8'), ctx, { filename: f });
for (const p of (DA.catalog && DA.catalog.packs) || []) {
  if (boot.includes(p.src)) continue;
  vm.runInContext(fs.readFileSync(ROOT + '/' + p.src, 'utf8'), ctx, { filename: p.src });
}
const ids = new Set(); const cnt = {};
for (const d of DA.dialogues) {
  if (ids.has(d.id)) errs.push('duplicate id ' + d.id); ids.add(d.id);
  const c = d.col || 'base'; cnt[c] = (cnt[c] || 0) + 1;
  if (!DA.topics[d.topic]) errs.push(`${d.id}: topic ${d.topic} missing in meta`);
  if (!DA.levels.some((l) => (l.id || l) === d.level)) errs.push(`${d.id}: level ${d.level}`);
  const used = new Set();
  d.lines.forEach((l, i) => {
    used.add(l[0]);
    if (!d.speakers[l[0]]) errs.push(`${d.id} line ${i}: speaker ${l[0]} not defined`);
    const a = l[1].split('|').length, b = l[2].split('|').length;
    if (a !== b) errs.push(`${d.id} line ${i}: | count DE ${a} != AR ${b}`);
    if (!l[1].trim() || !l[2].trim()) errs.push(`${d.id} line ${i}: empty text`);
  });
  for (const s of Object.keys(d.speakers)) if (!used.has(s)) errs.push(`${d.id}: speaker ${s} unused`);
  const full = d.lines.map((l) => l[1]).join(' ').toLowerCase();
  for (const [qi, q] of (d.quiz || []).entries()) {
    if (q.t === 1) { // Eingabe-Frage: Liste akzeptierter Antworten
      if (!Array.isArray(q.a) || !q.a.length || q.a.some((x) => typeof x !== 'string' || !x.trim())) errs.push(`${d.id} quiz ${qi}: bad typed answers`);
      else if (!q.s) errs.push(`${d.id} quiz ${qi}: typed answer without solution text`);
      else if (!q.a.some((x) => full.includes(x.toLowerCase()))) warn.push(`${d.id} quiz ${qi}: no accepted answer literally in dialogue (${q.a[0]})`);
    } else if (!(Array.isArray(q.o) && Number.isInteger(q.a) && q.a >= 0 && q.a < q.o.length)) errs.push(`${d.id} quiz ${qi}: bad index ${q.a}`);
  }
  if (d.col && !(d.quiz || []).length) warn.push(`${d.id}: no quiz`);
  const au = DA.audio[d.id] || 0;
  if (au !== d.lines.length) errs.push(`${d.id}: audio ${au} != lines ${d.lines.length}`);
  for (let i = 0; i < d.lines.length; i++) if (!fs.existsSync(`${ROOT}/assets/audio/${d.id}/${i}.mp3`)) { errs.push(`${d.id}: missing mp3 ${i}`); break; }
  if (d.col && !(DA.collections || []).some((c) => c.id === d.col)) errs.push(`${d.id}: collection ${d.col} missing in meta`);
}
const listCnt = {};
for (const [id, cats] of Object.entries(DA.lists)) {
  if (!(DA.listMeta || []).some((l) => l.id === id)) errs.push(`list ${id} missing in meta.lists`);
  const cids = new Set(); let n = 0;
  for (const c of cats) {
    if (cids.has(c.id)) errs.push(`list ${id}: duplicate category ${c.id}`); cids.add(c.id);
    if (!c.items.length) errs.push(`list ${id}/${c.id}: empty`);
    for (const it of c.items) { if (!it.de || !it.ar) errs.push(`list ${id}/${c.id}: empty item`); n++; }
  }
  listCnt[id] = n;
  if ((DA.audio[id] || 0) !== n) errs.push(`list ${id}: audio ${DA.audio[id]} != items ${n}`);
  for (let i = 0; i < n; i++) if (!fs.existsSync(`${ROOT}/assets/audio/${id}/${i}.mp3`)) { errs.push(`list ${id}: missing mp3 ${i}`); break; }
}
// Wortaufnahmen + App-Stimmen
const wa = DA.wordAudio || {}; let wMiss = 0; for (const h of Object.values(wa)) if (!fs.existsSync(`${ROOT}/assets/audio/w/${h}.mp3`)) wMiss++;
if (wMiss) errs.push(`word audio: ${wMiss} files missing`);
const wkey = (t) => t.trim().toLowerCase().replace(/[.,!?;:„“"()…]/g, ''); const noW = new Set();
for (const d of DA.dialogues) for (const l of d.lines) for (const m of l[1].matchAll(/[^\P{L}]+(?:[-'’]\p{L}+)*/gu)) if (!wa[wkey(m[0])]) noW.add(m[0]);
if (noW.size) warn.push(`word audio missing for ${noW.size} word forms, e.g. ${[...noW].slice(0, 8).join(', ')}`);
for (const v of DA.appVoices || []) if (!fs.existsSync(ROOT + '/' + v.preview)) errs.push('voice preview missing ' + v.preview);
if (!(DA.appVoices || []).length) errs.push('no app voices (DA.appVoices)');
for (const id of Object.keys(DA.audio)) if (!ids.has(id) && !DA.lists[id]) warn.push('audio entry without content: ' + id);
// Original-Dialoge d01–d18 vorhanden
for (let i = 1; i <= 18; i++) { const id = 'd' + String(i).padStart(2, '0'); if (!ids.has(id)) errs.push('base dialogue missing ' + id); }
// Lexikon-Abdeckung (exakt) für neue Inhalte
const RE = /[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu; const miss = new Set();
const ex = (w) => DA.lex.get(w) || DA.lex.get(w.toLowerCase()) || DA.lex.get(w[0].toUpperCase() + w.slice(1));
const texts = []; for (const d of DA.dialogues) if (d.col) d.lines.forEach((l) => texts.push(l[1]));
for (const cats of Object.values(DA.lists)) for (const c of cats) for (const it of c.items) texts.push(it.de);
for (const t of texts) for (const m of t.matchAll(RE)) if (!/^\d+$/.test(m[0]) && !ex(m[0])) miss.add(m[0]);
if (miss.size) errs.push(`lexicon: ${miss.size} word forms without entry, e.g. ${[...miss].slice(0, 10).join(', ')}`);
console.log(JSON.stringify({ dialogues: cnt, lists: listCnt, lexicon: DA.lex.size, audioGroups: Object.keys(DA.audio).length, audioFiles: Object.values(DA.audio).reduce((a, b) => a + b, 0), wordAudio: Object.keys(DA.wordAudio || {}).length, appVoices: (DA.appVoices || []).map((v) => v.id).join(',') }));
warn.forEach((w) => console.log('WARN', w));
errs.forEach((e) => console.log('ERROR', e));
console.log(errs.length ? `FAILED (${errs.length})` : 'ALL OK');
process.exit(errs.length ? 1 : 0);
