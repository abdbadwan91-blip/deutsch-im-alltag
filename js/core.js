/* Deutsch im Alltag – Datenkern (wird vor den Datendateien geladen) */
(function () {
  const DA = (window.DA = {
    dialogues: [], byId: {}, lex: new Map(), phrases: [], audio: {}, levels: [], topics: {},
    addDialogues(arr) { arr.forEach((d) => { this.dialogues.push(d); this.byId[d.id] = d; }); },
    addLexiconText(txt) {
      txt.split("\n").forEach((l) => {
        if (!l.trim() || l.trim().startsWith("#")) return;
        const [w, ar, type, info] = l.split("|").map((s) => (s || "").trim());
        if (w && ar) this.lex.set(w, { w, ar, type: type || "", info: info || "" });
      });
    },
    addPhrases(arr) { arr.forEach(([de, ar]) => this.phrases.push({ de, ar, src: "global" })); },
    chunks: {},
    addChunks(o) { Object.assign(this.chunks, o); },
    lists: {},
    addList(id, cats) { this.lists[id] = cats; },
    setAudio(m) { this.audio = m; },
    setMeta(m) { this.levels = m.levels; this.topics = m.topics; this.collections = m.collections || []; this.listMeta = m.lists || []; this.groups = m.groups || []; },
  });

  // ---------- Text-Hilfen ----------
  const WORD_RE = /[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu;
  DA.WORD_RE = WORD_RE;
  DA.norm = (s) => s.toLowerCase().replace(/[„“"”'’.,!?;:()…–—]/g, " ").replace(/\s+/g, " ").trim();
  DA.words = (s) => (s.match(WORD_RE) || []).map((w) => w.toLowerCase());

  /** Zerlegt eine Dialogzeile in Sätze und Tokens */
  DA.tokenizeLine = (line) => {
    const deSents = line[1].split(" | ");
    const arSents = line[2].split(" | ");
    const parts = []; // {t:'w'|'p', text, s}
    deSents.forEach((sent, si) => {
      if (si > 0) parts.push({ t: "p", text: " ", s: si });
      let last = 0;
      for (const m of sent.matchAll(WORD_RE)) {
        if (m.index > last) parts.push({ t: "p", text: sent.slice(last, m.index), s: si });
        parts.push({ t: "w", text: m[0], s: si });
        last = m.index + m[0].length;
      }
      if (last < sent.length) parts.push({ t: "p", text: sent.slice(last), s: si });
    });
    return { parts, deSents, arSents };
  };

  const lookExact = (word) => {
    const L = DA.lex;
    const cap = word.charAt(0).toUpperCase() + word.slice(1);
    return L.get(word) || L.get(word.toLowerCase()) || L.get(cap) || null;
  };
  /* Wörterbuchsuche mit einfacher Grundform-Erkennung (Endungen, Partizip, zu-Infinitiv, Komposita) */
  DA.lookup = (word) => {
    const hit = lookExact(word); if (hit) return hit;
    if (word.length < 4) return null;
    const lw = word.toLowerCase();
    const cand = [];
    const SUF = ["est", "ten", "tet", "te", "st", "es", "en", "er", "em", "et", "e", "n", "s", "t"];
    for (const s of SUF) if (lw.endsWith(s) && lw.length - s.length >= 3) { const b = lw.slice(0, -s.length); cand.push(b, b + "en", b + "n", b + "e"); }
    const ge = lw.match(/^(ab|an|auf|aus|bei|ein|mit|nach|vor|zu|zurück|weg|los|fest|her|hin|um|durch)?ge(.{3,})(t|en)$/);
    if (ge) { cand.push((ge[1] || "") + ge[2] + "en", (ge[1] || "") + ge[2] + "n", (ge[1] || "") + ge[2] + (ge[3] === "en" ? "en" : "en")); }
    const zu = lw.match(/^(ab|an|auf|aus|bei|ein|mit|nach|vor|zurück|weg|los|fest|her|hin|um|durch|teil|kennen|statt)zu(.{3,}en)$/);
    if (zu) cand.push(zu[1] + zu[2]);
    for (const [a, b] of [["ä", "a"], ["ö", "o"], ["ü", "u"]]) if (lw.includes(a)) { const u = lw.replace(a, b); cand.push(u, u.replace(/e$/, ""), u.replace(/er$/, ""), u.replace(/e?n$/, "")); }
    for (const c of cand) { const g = lookExact(c); if (g) return Object.assign({}, g, { base: g.w, guess: true }); }
    // Kompositum: längstes bekanntes Endstück (mind. 4 Buchstaben)
    if (word[0] !== word[0].toUpperCase() || word.length < 9) return null;
    for (let i = 3; i <= word.length - 5; i++) {
      const tail = word.slice(i); const g = lookExact(tail) || (tail.length > 5 ? DA._lookTail(tail) : null);
      if (g && g.w.length >= 5 && /^[A-ZÄÖÜ]/.test(g.w)) return Object.assign({}, g, { base: g.w, part: true, guess: true });
    }
    return null;
  };
  DA._lookTail = (t) => { const lw = t.toLowerCase(); for (const s of ["en", "n", "s", "e", "es"]) if (lw.endsWith(s)) { const g = lookExact(lw.slice(0, -s.length)); if (g) return g; } return null; };

  DA.TYPE_AR = { m: "اسم مذكر", f: "اسم مؤنث", n: "اسم محايد", pl: "اسم جمع", v: "فعل", adj: "صفة", adv: "ظرف", prep: "حرف جر", pron: "ضمير", konj: "أداة ربط", art: "أداة تعريف/تنكير", part: "أداة / كلمة مساعدة", num: "عدد", name: "اسم علم", int: "تعجّب", abbr: "اختصار" };
  DA.ARTICLE = { m: "der", f: "die", n: "das", pl: "die" };

  /** Phrasenindex für einen Dialog (Dialog-Phrasen + Vokabeln + globale Phrasen) */
  DA.phraseIndex = (d) => {
    if (d._pidx) return d._pidx;
    const list = [];
    const push = (de, ar, src) => {
      if (de.includes("…")) return;
      const clean = de.replace(/\(.*?\)/g, "").replace(/,\s*-\w*$/, "");
      const w = DA.words(clean);
      if (w.length) list.push({ de, ar, w, src });
    };
    (d.phrases || []).forEach(([de, ar]) => push(de, ar, "dialog"));
    (DA.chunks[d.id] || []).forEach(([de, ar]) => push(de, ar, "chunk"));
    (d.vocab || []).forEach(([de, ar]) => { if (!de.includes("/")) push(de.replace(/^(der|die|das)\s+/, ""), ar, "vocab"); });
    DA.phrases.forEach((p) => push(p.de, p.ar, "global"));
    list.sort((a, b) => b.w.length - a.w.length);
    return (d._pidx = list);
  };

  const eqSeq = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

  /**
   * Übersetzt eine Auswahl innerhalb einer Zeile.
   * toks: [{text, s}] nur Wörter der Zeile; a..b Indizes (inklusive)
   */
  DA.translateSpan = (d, lineIdx, a, b) => {
    const line = d.lines[lineIdx];
    const tk = (d._tok = d._tok || {})[lineIdx] || (d._tok[lineIdx] = DA.tokenizeLine(line));
    const toks = tk.parts.filter((p) => p.t === "w");
    const sel = toks.slice(a, b + 1);
    const selW = sel.map((t) => t.text.toLowerCase());
    const sents = [...new Set(sel.map((t) => t.s))];
    const res = { de: sel.map((t) => t.text).join(" "), exact: false, ar: "", pieces: [], context: sents.map((s) => tk.arSents[s]).join(" "), related: null };

    // 1) ganze Sätze ausgewählt
    const full = sents.every((s) => {
      const idx = toks.map((t, i) => (t.s === s ? i : -1)).filter((i) => i >= 0);
      return idx[0] >= a && idx[idx.length - 1] <= b;
    });
    if (full) { res.exact = true; res.kind = sents.length > 1 ? "جمل كاملة" : "جملة كاملة"; res.ar = res.context; res.deFull = sents.map((s) => tk.deSents[s]).join(" "); return res; }

    const pidx = DA.phraseIndex(d);
    // 2) exakte Phrase
    const hit = pidx.find((p) => eqSeq(p.w, selW));
    if (hit) { res.exact = true; res.kind = "عبارة"; res.ar = hit.ar; return res; }

    // 3) Teil einer bekannten Phrase in dieser Zeile
    const lineW = toks.map((t) => t.text.toLowerCase());
    for (const p of pidx) {
      if (p.w.length <= selW.length) continue;
      for (let i = Math.max(0, b - p.w.length + 1); i <= a; i++) {
        if (i + p.w.length > lineW.length) continue;
        if (eqSeq(lineW.slice(i, i + p.w.length), p.w)) { res.related = p; break; }
      }
      if (res.related) break;
    }

    // 4) Zusammensetzen aus Phrasen + Wortbedeutungen
    let i = 0;
    while (i < selW.length) {
      let found = null;
      for (const p of pidx) {
        if (p.w.length > 1 && i + p.w.length <= selW.length && eqSeq(selW.slice(i, i + p.w.length), p.w)) { found = p; break; }
      }
      if (found) { res.pieces.push({ de: sel.slice(i, i + found.w.length).map((t) => t.text).join(" "), ar: found.ar, phrase: true }); i += found.w.length; }
      else { const g = DA.lookup(sel[i].text); res.pieces.push({ de: sel[i].text, ar: g ? g.ar : "—" }); i++; }
    }
    if (res.pieces.length === 1 && res.pieces[0].phrase) { res.exact = true; res.kind = "عبارة"; res.ar = res.pieces[0].ar; return res; }
    res.kind = "تقريبية";
    res.ar = res.pieces.map((p) => p.ar.split(" / ")[0]).join(" … ");
    return res;
  };
})();
