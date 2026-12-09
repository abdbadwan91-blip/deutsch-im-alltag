// Quiz «اختبر حالك»: generator invariants for every topic/list + tap-only UI flow, best score, star, dark mode.
const { chromium } = require("playwright");
(async () => {
  const base = process.env.BASE || "http://localhost:8765/";
  const shots = process.env.SHOTS || "/workspace/deutsch-app/screenshots/ui26/";
  const fs = require("fs");
  fs.mkdirSync(shots, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 2 });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => m.type() === "error" && !/Failed to load resource/.test(m.text()) && errors.push(m.text()));
  const out = { fail: [] };
  const check = (c, msg) => { if (!c) out.fail.push(msg); };

  await p.goto(base + "#/");
  await p.evaluate(() => localStorage.clear());
  await p.reload();
  await p.waitForSelector(".qz-home");
  await p.screenshot({ path: shots + "01_home_tile.png" });

  // ---- generator invariants over all sources ----
  const inv = await p.evaluate(() => new Promise((res) => {
    const cat = DA.catalog.dialogues, packs = [];
    cat.forEach((c) => { if (c.pack && packs.indexOf(c.pack) < 0) packs.push(c.pack); });
    Object.keys(DA.catalog.lists).forEach((l) => packs.push(DA.catalog.lists[l].pack));
    DA.ensurePacks(packs, () => {
      const AR = new Set(), DE = new Set();
      DA.dialogues.forEach((d) => {
        d.lines.forEach((l) => { AR.add(l[2].replace(/ \| /g, " ")); l[2].split(" | ").forEach((s) => AR.add(s.trim())); DE.add(l[1].replace(/ \| /g, " ")); l[1].split(" | ").forEach((s) => DE.add(s.trim())); });
        (d.vocab || []).forEach((v) => { AR.add(v[1]); DE.add(v[0]); });
      });
      Object.keys(DA.lists).forEach((id) => DA.lists[id].forEach((c) => c.items.forEach((it) => { AR.add(it.ar.replace(/ \| /g, " ")); DE.add(it.de.replace(/ \| /g, " ")); })));
      const norm = (s) => s.toLowerCase().replace(/[.,!?;:„“"()…«»–\-]/g, " ").replace(/\s+/g, " ").trim();
      const srcs = Object.keys(DA.topics).filter((t) => cat.some((c) => c.topic === t)).concat(Object.keys(DA.lists).map((l) => "list-" + l));
      const r = { sources: srcs.length, qs: 0, types: {}, bad: [], short: [] };
      srcs.forEach((id) => {
        for (let rep = 0; rep < 4; rep++) {
          const qs = DA._quiz.make([id], 30);
          if (qs.length < 30) r.short.push(id + ":" + qs.length);
          qs.forEach((q) => {
            r.qs++; r.types[q.type] = (r.types[q.type] || 0) + 1;
            const it = q.item;
            if (!AR.has(it.ar)) r.bad.push(id + " " + q.type + " AR not verbatim: " + it.ar);
            if (!DE.has(it.de)) r.bad.push(id + " " + q.type + " DE not verbatim: " + it.de);
            if (q.hint && !AR.has(q.hint)) r.bad.push(id + " hint not verbatim");
            if (q.opts) {
              const oks = q.opts.filter((o) => o.ok);
              if (q.opts.length !== 4 || oks.length !== 1) r.bad.push(id + " " + q.type + " opts/ok count");
              const ns = q.opts.map((o) => norm(o.t));
              if (new Set(ns).size !== 4) r.bad.push(id + " " + q.type + " duplicate opts");
              if (q.type === "mde" && oks[0].t !== it.ar) r.bad.push(id + " mde answer mismatch");
              if ((q.type === "sent" || q.type === "listen" || q.type === "reply" || q.type === "mar") && oks[0].t !== it.de) r.bad.push(id + " " + q.type + " answer mismatch");
              if (q.type === "mde") q.opts.forEach((o) => { if (!AR.has(o.t)) r.bad.push(id + " mde opt not verbatim"); });
              if (q.type === "gap") { const toks = it.de.split(/\s+/); q.opts.filter((o) => !o.ok).forEach((o) => { const f = q.shown.replace("\u2009_____\u2009", o.t); if (DE.has(f)) r.bad.push(id + " gap distractor makes valid sentence: " + f); }); if (q.shown.replace("\u2009_____\u2009", oks[0].t) !== it.de) r.bad.push(id + " gap fill mismatch"); }
            }
            if (q.type === "order" && q.toks.join(" ") !== it.de) r.bad.push(id + " order mismatch");
            if ((id === "list-islam" || id === "religion") && (q.type === "gap" || q.type === "order")) r.bad.push(id + " religious text altered");
          });
        }
      });
      r.multi = DA._quiz.make(["arzt", "amt", "list-abk"], 20).length;
      res(r);
    });
  }));
  out.inv = { sources: inv.sources, qs: inv.qs, types: inv.types, short: inv.short, multi: inv.multi, bad: inv.bad.length };
  inv.bad.slice(0, 15).forEach((x) => out.fail.push(x));
  check(inv.multi === 20, "multi-topic quiz length");
  ["gap", "sent", "reply", "mde", "mar", "order", "listen"].forEach((t) => check(inv.types[t] > 20, "type missing " + t));

  // ---- setup screen ----
  await p.goto(base + "#/quiz");
  await p.waitForSelector(".qz-tp");
  check(await p.locator("#qz-start").isDisabled(), "start disabled with no topic");
  await p.click('.qz-tp[data-id="arzt"]');
  await p.screenshot({ path: shots + "02_setup_single.png" });
  await p.click("#qz-multi");
  await p.click('.qz-tp[data-id="amt"]');
  check(await p.locator(".qz-tp.on").count() === 2, "multi select 2");
  await p.click("#qz-all");
  check(await p.locator(".qz-tp.on").count() === await p.locator(".qz-tp").count(), "select all");
  await p.click("#qz-none");
  check(await p.locator(".qz-tp.on").count() === 0, "clear");
  await p.click('.qz-tp[data-id="arzt"]'); await p.click('.qz-tp[data-id="apotheke"]');
  await p.click('.qz-lv [data-lv="m"]');
  await p.screenshot({ path: shots + "03_setup_multi.png" });
  check((await p.textContent("#qz-start-l")).indexOf("20") >= 0, "level 20 label");
  // tap targets ≥44px
  const small = await p.evaluate(() => [].slice.call(document.querySelectorAll(".qz-page button, .qz-page a")).filter((e) => { const r = e.getBoundingClientRect(); return r.width && (r.height < 43.5 || r.width < 43.5); }).map((e) => e.className + ":" + e.textContent.trim().slice(0, 15)));
  check(!small.length, "small targets setup: " + small.join("|"));

  // ---- run: single topic, level 10, one screenshot per type ----
  await p.click("#qz-multi"); // back to single mode keeps first
  await p.click('.qz-tp[data-id="arzt"]');
  await p.click('.qz-lv [data-lv="s"]');
  const seen = {};
  const runOne = async (wantWrong) => {
    await p.click("#qz-start");
    await p.waitForSelector(".qz-run");
    for (let i = 0; i < 10; i++) {
      const q = await p.evaluate(() => { const s = DA._quiz.state(); const q = s.qs[s.i]; return { type: q.type, ok: q.opts ? q.opts.findIndex((o) => o.ok) : -1, toks: q.toks || null, chips: q.chips ? q.chips.map((c) => c.t) : null, ci: q.chips ? q.chips.map((c) => c.i) : null }; });
      const ov = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      check(!ov, "horizontal overflow on " + q.type);
      const first = !seen[q.type];
      if (first) await p.screenshot({ path: shots + "q_" + q.type + ".png" });
      const wrong = wantWrong(i);
      if (q.type === "order") {
        const order = wrong ? q.chips.slice().reverse() : q.toks;
        if (first) { await p.click('.qz-chips .qz-chip[data-c="0"]'); check(await p.locator(".qz-ans .qz-chip").count() === 1, "chip add"); await p.click(".qz-ans .qz-chip >> nth=0"); check(await p.locator(".qz-ans .qz-chip").count() === 0, "chip remove"); }
        const used = [];
        for (const t of order) {
          const idx = q.chips.findIndex((c, k) => c === t && used.indexOf(k) < 0); used.push(idx);
          await p.click('.qz-chips .qz-chip[data-c="' + q.ci[idx] + '"]');
        }
        await p.click("#qz-check");
      } else {
        const k = wrong ? (q.ok + 1) % 4 : q.ok;
        await p.click('.qz-opt[data-k="' + k + '"]');
      }
      await p.waitForSelector("#qz-fb:not(.hidden)");
      if (first) { seen[q.type] = 1; await p.screenshot({ path: shots + "fb_" + q.type + (wrong ? "_wrong" : "_right") + ".png", fullPage: true }); }
      await p.click("#qz-next");
    }
    await p.waitForSelector(".qz-res");
  };
  await runOne((i) => i % 3 === 0);
  await p.screenshot({ path: shots + "04_results.png", fullPage: true });
  const best = await p.evaluate(() => JSON.parse(localStorage.getItem("deutschApp.v1")).quizBest);
  check(best && best.arzt && best.arzt.b === 60, "best saved 60%: " + JSON.stringify(best));
  // star on a mistake
  const favsBefore = await p.evaluate(() => (JSON.parse(localStorage.getItem("deutschApp.v1")).favs || []).length);
  const revBefore = await p.evaluate(() => (JSON.parse(localStorage.getItem("deutschApp.v1")).review || []).length);
  await p.click(".qz-mi .qz-star >> nth=0");
  const after = await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("deutschApp.v1")); return (s.favs || []).length + (s.review || []).length; });
  check(after === favsBefore + revBefore + 1, "star added one item");
  check(revBefore === 0 && favsBefore === 0, "no auto-add of wrong answers");
  // retry mistakes (doesn't change best)
  await p.click("#qz-retry");
  await p.waitForSelector(".qz-run");
  check((await p.textContent(".qz-n")).trim() === "1 / 4", "retry has 4 questions");
  for (let i = 0; i < 4; i++) {
    const q = await p.evaluate(() => { const s = DA._quiz.state(); const q = s.qs[s.i]; return { type: q.type, ok: q.opts ? q.opts.findIndex((o) => o.ok) : -1, toks: q.toks || null, chips: q.chips ? q.chips.map((c) => c.t) : null, ci: q.chips ? q.chips.map((c) => c.i) : null }; });
    if (q.type === "order") { const used = []; for (const t of q.toks) { const idx = q.chips.findIndex((c, k) => c === t && used.indexOf(k) < 0); used.push(idx); await p.click('.qz-chips .qz-chip[data-c="' + q.ci[idx] + '"]'); } await p.click("#qz-check"); }
    else await p.click('.qz-opt[data-k="' + q.ok + '"]');
    await p.click("#qz-next");
  }
  try { await p.waitForSelector(".qz-res", { timeout: 5000 }); } catch (e) { console.log("DBG", await p.evaluate(() => { const s = DA._quiz.state(); return JSON.stringify({ i: s.i, n: s.qs.length, retry: s.retry, res: s.res }); }), (await p.innerHTML("#view")).slice(0, 400)); throw e; }
  const best2 = await p.evaluate(() => JSON.parse(localStorage.getItem("deutschApp.v1")).quizBest.arzt.b);
  check(best2 === 60, "retry doesn't change best");
  // dark mode run until all types seen
  await p.evaluate(() => document.documentElement.classList.add("dark"));
  await p.click("#qz-new");
  await p.waitForSelector(".qz-setup");
  await p.screenshot({ path: shots + "05_setup_dark.png" });
  let guard = 0;
  while (Object.keys(seen).length < 7 && guard++ < 6) await (async () => { await p.click('.qz-tp[data-id="arzt"]'); await runOne(() => false); await p.click("#qz-new"); await p.waitForSelector(".qz-setup"); })();
  out.typesShot = Object.keys(seen);
  await p.click('.qz-tp[data-id="arzt"]'); await p.click("#qz-start"); await p.waitForSelector(".qz-run");
  await p.screenshot({ path: shots + "06_question_dark.png" });
  const q = await p.evaluate(() => { const s = DA._quiz.state(); const q = s.qs[s.i]; return { ok: q.opts ? q.opts.findIndex((o) => o.ok) : -1 }; });
  if (q.ok >= 0) { await p.click('.qz-opt[data-k="' + ((q.ok + 1) % 4) + '"]'); await p.screenshot({ path: shots + "07_feedback_dark.png", fullPage: true }); }
  p.on("dialog", (d) => d.accept());
  await p.click("#qz-x");
  await p.waitForSelector(".qz-setup");
  // topic page entry
  await p.goto(base + "#/topic/arzt"); await p.waitForSelector(".qz-entry");
  check((await p.textContent(".qz-entry-row")).indexOf("60%") >= 0, "topic best badge");
  await p.screenshot({ path: shots + "08_topic_entry_dark.png" });
  await p.click(".qz-entry"); await p.waitForSelector('.qz-tp.on[data-id="arzt"]');
  await p.goto(base + "#/list/abk"); await p.waitForSelector(".qz-entry");
  await p.evaluate(() => document.documentElement.classList.remove("dark"));
  await p.goto(base + "#/topic/arzt"); await p.waitForSelector(".qz-entry");
  await p.screenshot({ path: shots + "09_topic_entry.png" });
  out.errors = errors;
  check(!errors.length, "page errors");
  console.log(JSON.stringify(out, null, 1));
  await b.close();
  process.exit(out.fail.length ? 1 : 0);
})();
