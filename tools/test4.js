// 1.7 features: hide-German, role play UI, stats, backup merge. No mic required.
const { chromium } = require("playwright");
(async () => {
  const base = process.env.BASE || "http://localhost:8765/";
  const shots = process.env.SHOTS || "/workspace/deutsch-app/screenshots/web17/";
  const fs = require("fs");
  fs.mkdirSync(shots, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  const out = {};

  await p.goto(base + "#/");
  await p.evaluate(() => localStorage.clear());
  await p.reload();
  await p.waitForSelector(".gtile");
  out.statsCard = await p.locator("#pk-stats").count();
  await p.screenshot({ path: shots + "home_stats.png" });

  await p.goto(base + "#/d/d01");
  await p.waitForSelector("#sec-dlg .ln");
  out.roleBtn = await p.locator("#btn-role").count();
  out.hideBtn = await p.locator("#btn-hidede").count();
  out.shadowBtns = await p.locator(".ln .shd").count();
  const deBefore = await p.locator("#sec-dlg .ln p.de").first().isVisible();
  await p.click("#btn-hidede");
  out.deHidden = !(await p.locator("#sec-dlg .ln p.de").first().isVisible());
  out.arShown = await p.locator("#sec-dlg .ln .ar").first().isVisible();
  await p.screenshot({ path: shots + "hide_de.png" });
  await p.locator("#sec-dlg .ln").first().locator(".bub").click({ position: { x: 20, y: 40 } });
  out.revealed = await p.locator("#sec-dlg .ln.shown").count();
  await p.click("#btn-hidede"); // off
  out.deBack = await p.locator("#sec-dlg .ln p.de").first().isVisible();

  await p.click("#btn-role");
  await p.waitForSelector("#role-box");
  out.roleSpeakers = await p.locator("#role-spks button").count();
  await p.screenshot({ path: shots + "role_pick.png" });

  await p.goto(base + "#/stats");
  await p.waitForSelector(".st-grid");
  out.statsBoxes = await p.locator(".st-box").count();
  await p.screenshot({ path: shots + "stats.png" });

  await p.goto(base + "#/backup");
  await p.waitForSelector("#bak-code");
  const code = await p.locator("#bak-code").inputValue();
  out.bakPrefix = code.slice(0, 4);
  out.bakLen = code.length;
  await p.screenshot({ path: shots + "backup.png" });

  // merge import: seed then import a review item
  await p.evaluate(() => {
    const k = "deutschApp.v1";
    const s = JSON.parse(localStorage.getItem(k) || "{}");
    s.review = [{ k: "old", de: "alt", ar: "قديم", lt: 1, due: 1, iv: 0, rep: 0, ef: 2.5 }];
    localStorage.setItem(k, JSON.stringify(s));
  });
  const pack = {
    v: 1,
    app: "deutsch-im-alltag",
    at: Date.now(),
    data: {
      review: [
        { k: "old", de: "neu", ar: "جديد", lt: Date.now(), due: Date.now(), iv: 1, rep: 1, ef: 2.5 },
        { k: "new", de: "Hallo", ar: "مرحبا", lt: Date.now(), due: Date.now(), iv: 0, rep: 0, ef: 2.5 }
      ],
      done: {},
      scores: {},
      words: [],
      favs: [],
      settings: {},
      stats: { last: "", streak: 0, days: {} }
    }
  };
  const b64 = Buffer.from(JSON.stringify(pack), "utf8").toString("base64");
  // browser btoa of utf8 via DA1. — use JSON directly (decodeBackup accepts raw JSON too)
  await p.fill("#bak-in", JSON.stringify(pack));
  await p.click("#bak-go");
  const merged = await p.evaluate(() => {
    const s = JSON.parse(localStorage.getItem("deutschApp.v1") || "{}");
    const r = s.review || [];
    const old = r.find((x) => x.k === "old");
    return { n: r.length, oldDe: old && old.de, hasNew: r.some((x) => x.k === "new") };
  });
  out.mergeN = merged.n;
  out.mergeNewest = merged.oldDe === "neu";
  out.mergeAdded = merged.hasNew;

  // B2 stays locked
  await p.goto(base + "#/");
  await p.waitForSelector(".gtile");
  out.b2Locked = await p.evaluate(() => {
    const lv = (DA.levels || []).find((x) => x.id === 4 || x.badge === "B2" || /B2/.test(x.badge || x.name || ""));
    if (!lv) {
      const locked = (DA.levels || []).filter((x) => x.locked);
      return locked.length > 0 || JSON.stringify(DA.levels || []).indexOf("locked") >= 0;
    }
    return !!lv.locked;
  });

  await b.close();
  const bad = errors.filter((e) => !/favicon|net::/.test(e));
  console.log(JSON.stringify({ out, errors: bad }, null, 2));
  if (bad.length) { console.error("PAGE ERRORS"); process.exit(1); }
  const need = ["statsCard", "roleBtn", "hideBtn", "shadowBtns", "deHidden", "arShown", "roleSpeakers", "statsBoxes", "bakPrefix", "mergeNewest", "mergeAdded", "b2Locked"];
  for (const k of need) {
    if (!out[k]) { console.error("FAIL", k, out[k]); process.exit(1); }
  }
  if (out.bakPrefix !== "DA1.") { console.error("FAIL bakPrefix", out.bakPrefix); process.exit(1); }
  if (out.roleSpeakers < 2) { console.error("FAIL speakers", out.roleSpeakers); process.exit(1); }
  console.log("ALL OK");
})().catch((e) => { console.error(e); process.exit(1); });
