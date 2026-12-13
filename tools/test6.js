// «اقرأ الترجمة بالعربية»: زر السماعة العربي. Arabic voice only – never English; German audio untouched.
const { chromium } = require("playwright");
(async () => {
  const base = process.env.BASE || "http://localhost:8765/";
  const shots = process.env.SHOTS || "/workspace/deutsch-app/screenshots/ui27/";
  require("fs").mkdirSync(shots, { recursive: true });
  const b = await chromium.launch();
  const out = { fail: [] };
  const check = (c, m) => { if (!c) out.fail.push(m); };
  const mk = async (voices, native) => {
    const ctx = await b.newContext({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 2 });
    await ctx.addInitScript(({ voices, native }) => {
      window.__spoken = []; window.__cancels = 0; window.__nat = [];
      const vs = voices.map((l) => ({ lang: l, name: "V " + l, localService: true, default: false, voiceURI: l }));
      const ss = { speaking: false, getVoices: () => vs, cancel() { window.__cancels++; }, onvoiceschanged: null,
        speak(u) { window.__spoken.push({ text: u.text, lang: u.lang, voice: u.voice && u.voice.lang }); } };
      Object.defineProperty(window, "speechSynthesis", { value: ss, configurable: true });
      window.SpeechSynthesisUtterance = function (t) { this.text = t; };
      if (native) window.AndroidApp = { speakAr(t) { window.__nat.push(["speakAr", t]); }, stopSpeak() { window.__nat.push(["stop"]); }, version() { return "1.9.1"; }, versionCode() { return 11; }, contentStatus() { return "{}"; }, checkContent() {}, canListen() { return false; }, micState() { return "denied"; }, updateInfo() { return ""; }, saveReview() {}, saveFavs() {}, takeReviewOps() { return ""; } };
    }, { voices, native });
    const p = await ctx.newPage();
    p.__errs = []; p.on("pageerror", (e) => p.__errs.push(e.message));
    return p;
  };
  // ---- 1. plain browser, Arabic voice present (plus an English one that must never be used) ----
  let p = await mk(["en-US", "ar-EG", "ar-SA", "de-DE"], false);
  await p.goto(base + "#/d/d01"); await p.waitForSelector("#sec-dlg .ln");
  const n = await p.locator("#sec-dlg .ln .ar .ar-say").count();
  check(n === await p.locator("#sec-dlg .ln").count(), "ar-say on every dialogue line: " + n);
  await p.evaluate(() => { document.querySelectorAll(".ar.hidden").forEach((e) => e.classList.remove("hidden")); });
  const txt = await p.evaluate(() => document.querySelector("#sec-dlg .ln .ar").lastChild.textContent);
  await p.screenshot({ path: shots + "01_dialogue_light.png" });
  await p.click("#sec-dlg .ln .ar .ar-say >> nth=0");
  let sp = await p.evaluate(() => window.__spoken);
  check(sp.length === 1 && sp[0].voice === "ar-SA" && sp[0].lang === "ar-SA", "speaks with ar-SA voice " + JSON.stringify(sp));
  check(sp[0] && sp[0].text.replace(/[.،]/g, "").replace(/\s+/g, " ") === txt.replace(/[.،]/g, "").replace(/\s+/g, " ").trim(), "spoken text = Arabic translation: " + (sp[0] && sp[0].text) + " vs " + txt);
  check(await p.locator("#sec-dlg .ln .ar .ar-say.on").count() === 1, "active state");
  await p.screenshot({ path: shots + "02_dialogue_speaking.png" });
  await p.click("#sec-dlg .ln .ar .ar-say >> nth=0");
  check(await p.locator(".ar-say.on").count() === 0, "tap again stops");
  check((await p.evaluate(() => window.__spoken.length)) === 1, "no new speech on stop-tap");
  // german button untouched: it still exists and starting it clears Arabic state
  await p.click("#sec-dlg .ln .ar .ar-say >> nth=1");
  check(await p.locator(".ar-say.on").count() === 1, "second button active");
  await p.click("#sec-dlg .ln .play >> nth=0");
  check(await p.locator(".ar-say.on").count() === 0, "German play stops Arabic state");
  // arabic after german: German audio paused
  await p.click("#sec-dlg .ln .play >> nth=0");
  await p.click("#sec-dlg .ln .ar .ar-say >> nth=2");
  check(!p.__errs.length, "errors1 " + p.__errs.join("|"));
  // dark
  await p.evaluate(() => document.documentElement.classList.add("dark"));
  await p.screenshot({ path: shots + "03_dialogue_dark.png" });
  await p.evaluate(() => document.documentElement.classList.remove("dark"));
  // list item
  await p.goto(base + "#/list/umgang"); await p.waitForSelector(".litem");
  check(await p.locator(".litem .ar-m .ar-say").count() > 100, "list items have ar-say");
  await p.screenshot({ path: shots + "04_list_light.png" });
  await p.goto(base + "#/list/abk"); await p.waitForSelector(".litem");
  check(await p.locator(".litem .exar .ar-say").count() > 50, "abk examples have ar-say");
  await p.screenshot({ path: shots + "05_abk.png" });
  // phrases section of a dialogue
  await p.goto(base + "#/d/d01"); await p.waitForSelector("#sec-dlg .ln");
  check(await p.locator("#sec-ph .a .ar-say").count() > 0, "phrases have ar-say");
  // words / favs / review
  await p.evaluate(() => { const s = JSON.parse(localStorage.getItem("deutschApp.v1") || "{}"); s.words = [{ de: "der Arzt", key: "arzt", ar: "الطبيب" }]; s.favs = [{ src: "d01", i: 0, de: "Guten Tag.", ar: "نهارك سعيد.", title: "x", t: Date.now() }]; s.review = [{ k: "arzt", de: "der Arzt", ar: "الطبيب", sde: "Der Arzt ist da.", sar: "الطبيب هنا.", src: "d01", li: 0, title: "t", tp: "", wa: "", ap: false, n: 1, t: Date.now(), lt: Date.now(), ok: false, due: 0, iv: 0, rep: 0, ef: 2.5 }]; localStorage.setItem("deutschApp.v1", JSON.stringify(s)); });
  await p.goto(base + "#/words"); await p.reload(); await p.waitForSelector(".plist .pitem");
  check(await p.locator(".plist .a .ar-say").count() === 1, "words ar-say");
  await p.goto(base + "#/favs"); await p.reload(); await p.waitForSelector(".ritem");
  check(await p.locator(".ritem .a .ar-say").count() === 1, "favs ar-say");
  await p.goto(base + "#/review"); await p.reload(); await p.waitForSelector(".ritem");
  check(await p.locator(".ritem .a .ar-say").count() === 1 && await p.locator(".ritem .sa .ar-say").count() === 1, "review ar-say");
  await p.screenshot({ path: shots + "06_review.png" });
  // quiz feedback
  let okk = -1;
  for (let tries = 0; tries < 8 && okk < 0; tries++) {
    await p.goto(base + "#/quiz/arzt"); await p.waitForSelector("#qz-start");
    await p.click("#qz-start"); await p.waitForSelector(".qz-run");
    okk = await p.evaluate(() => { const s = DA._quiz.state(); const q = s.qs[s.i]; return q.opts ? q.opts.findIndex((o) => o.ok) : -1; });
  }
  check(okk >= 0, "multiple-choice question reached");
  await p.click('.qz-opt[data-k="' + okk + '"]');
  await p.waitForSelector("#qz-fb:not(.hidden)");
  check(await p.locator("#qz-fb .qz-ar .ar-say").count() === 1, "quiz feedback ar-say");
  const sz = await p.evaluate(() => { const e = document.querySelector("#qz-fb .ar-say").getBoundingClientRect(); return [e.width, e.height]; });
  check(sz[0] >= 44 && sz[1] >= 40, "tap size " + sz);
  await p.screenshot({ path: shots + "07_quiz_feedback.png", fullPage: true });
  await p.context().close();

  // ---- 2. English-only voices: must NEVER speak, must toast ----
  p = await mk(["en-US", "en-GB", "de-DE"], false);
  await p.goto(base + "#/d/d01"); await p.waitForSelector("#sec-dlg .ln");
  await p.evaluate(() => { document.querySelectorAll(".ar.hidden").forEach((e) => e.classList.remove("hidden")); });
  await p.click("#sec-dlg .ln .ar .ar-say >> nth=0");
  check((await p.evaluate(() => window.__spoken.length)) === 0, "never speaks with non-Arabic voice");
  await p.waitForSelector(".toast");
  const tt = await p.textContent(".toast");
  check(tt.indexOf("صوت اللغة العربية غير مثبّت على الجهاز") >= 0, "missing-voice toast: " + tt);
  check(await p.locator(".ar-say.on").count() === 0, "state reset after missing voice");
  await p.screenshot({ path: shots + "08_toast_no_arabic.png" });
  await p.context().close();

  // ---- 3. native bridge (AndroidApp.speakAr) used when available ----
  p = await mk(["en-US"], true);
  await p.goto(base + "#/d/d01"); await p.waitForSelector("#sec-dlg .ln");
  await p.evaluate(() => { document.querySelectorAll(".ar.hidden").forEach((e) => e.classList.remove("hidden")); });
  await p.click("#sec-dlg .ln .ar .ar-say >> nth=0");
  let nat = await p.evaluate(() => window.__nat.filter((x) => x[0] === "speakAr"));
  check(nat.length === 1 && /[\u0600-\u06FF]/.test(nat[0][1]), "native speakAr called with Arabic: " + JSON.stringify(nat));
  check((await p.evaluate(() => window.__spoken.length)) === 0, "web TTS not used when native exists");
  check(await p.locator(".ar-say.on").count() === 1, "native active state");
  await p.evaluate(() => window.onAndroidArEnd && window.onAndroidArEnd("end", null));
  check(await p.locator(".ar-say.on").count() === 0, "native end resets state");
  await p.click("#sec-dlg .ln .ar .ar-say >> nth=0");
  await p.click("#sec-dlg .ln .ar .ar-say >> nth=0");
  check((await p.evaluate(() => window.__nat.filter((x) => x[0] === "stop").length)) >= 1, "native stopSpeak on 2nd tap");
  check(!p.__errs.length, "errors3 " + p.__errs.join("|"));
  await b.close();
  console.log(JSON.stringify(out, null, 1));
  process.exit(out.fail.length ? 1 : 0);
})();
