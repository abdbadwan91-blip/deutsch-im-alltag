// Builds data/catalog.js (lightweight index) so the app can start without every dialogue/list file.
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const PACKS = [
  { id: "level1", src: "data/level1.js", kind: "dlg" },
  { id: "level2", src: "data/level2.js", kind: "dlg" },
  { id: "level3", src: "data/level3.js", kind: "dlg" },
  { id: "med", src: "data/med.js", kind: "dlg" },
  { id: "amt", src: "data/amt.js", kind: "dlg" },
  { id: "int", src: "data/int.js", kind: "dlg" },
  { id: "top", src: "data/top.js", kind: "dlg" },
  { id: "isl", src: "data/isl.js", kind: "dlg" },
  { id: "req", src: "data/req.js", kind: "dlg" },
  { id: "chunks", src: "data/chunks.js", kind: "chunks" },
  { id: "fahrschule", src: "data/list_fahrschule.js", kind: "list" },
  { id: "umgang", src: "data/list_umgang.js", kind: "list" },
  { id: "islam", src: "data/list_islam.js", kind: "list" },
  { id: "abk", src: "data/list_abk.js", kind: "list" },
  { id: "kinder", src: "data/list_kinder.js", kind: "list" },
  { id: "lexicon2", src: "data/lexicon2.js", kind: "lex" },
  { id: "wordaudio", src: "data/wordaudio.js", kind: "wordaudio" },
];
const out = { dialogues: [], lists: {}, packs: PACKS };
const DA = {
  addDialogues(arr) { this._cur.dialogs.push(...arr); },
  addList(id, cats) { this._cur.list = { id, cats }; },
  addChunks() {}, addLexiconText() {}, addPhrases() {}, setAudio() {}, setMeta() {},
  _cur: { dialogs: [], list: null },
};
const ctx = { DA, window: {} };
vm.createContext(ctx);
for (const p of PACKS) {
  DA._cur = { dialogs: [], list: null };
  vm.runInContext(fs.readFileSync(path.join(ROOT, p.src), "utf8"), ctx, { filename: p.src });
  for (const d of DA._cur.dialogs) {
    const row = {
      id: d.id, level: d.level, topic: d.topic, title: d.title, title_ar: d.title_ar,
      setting_ar: d.setting_ar || "", nL: (d.lines || []).length, nQ: (d.quiz || []).length, pack: p.id,
    };
    if (d.col) row.col = d.col;
    if (d.warning) row.warning = d.warning;
    out.dialogues.push(row);
  }
  if (DA._cur.list) {
    const cats = DA._cur.list.cats || [];
    let n = 0;
    for (const c of cats) n += (c.items || []).length;
    out.lists[DA._cur.list.id] = { n, cats: cats.length, pack: p.id };
  }
}
const body = "/* automatically erzeugt: tools/gen_catalog.py / tools/gen_catalog.js – nicht von Hand editieren */\n"
  + "DA.setCatalog(" + JSON.stringify(out) + ");\n";
const dest = path.join(ROOT, "data", "catalog.js");
fs.writeFileSync(dest, body);
console.log("catalog", out.dialogues.length, "dialogues", Object.keys(out.lists).join(","),
  (Buffer.byteLength(body) / 1024).toFixed(1) + " KB");
