/* Sprich einfach – Benutzeroberfläche */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ic = (n, cls = "ico") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
  const view = $("#view");
  const SPK_COLORS = { A: "#2563eb", B: "#c2410c", C: "#7c3aed", D: "#0d9488" };

  // ---------- Speicher ----------
  const KEY = "deutschApp.v1";
  const store = Object.assign({ done: {}, scores: {}, words: [], review: [], favs: [], settings: { rate: 1, showAr: false, engine: "audio", voice: "", dailyGoal: 2, car: { rep: 1, gap: 2500, ar: false, autoNext: false } }, stats: { last: "", streak: 0, bestStreak: 0, days: {} }, last: null }, JSON.parse(localStorage.getItem(KEY) || "{}"));
  (function syncPersistedPrefs() {
    if (!store.settings) store.settings = { rate: 1, showAr: false, engine: "audio", voice: "" };
    try {
      const sp = parseFloat(localStorage.getItem("da_speed"));
      if (sp === 0.75 || sp === 1 || sp === 1.25) store.settings.rate = sp;
      const dg = parseInt(localStorage.getItem("da_daily_goal"), 10);
      if (dg === 1 || dg === 2 || dg === 3 || dg === 5) store.settings.dailyGoal = dg;
      const carRaw = localStorage.getItem("da_car");
      if (carRaw) store.settings.car = Object.assign({ rep: 1, gap: 2500, ar: false, autoNext: false }, JSON.parse(carRaw));
    } catch (e) {}
    if (!store.settings.dailyGoal) store.settings.dailyGoal = 2;
    if (!store.settings.car) store.settings.car = { rep: 1, gap: 2500, ar: false, autoNext: false };
  })();
  function setSpeed(val) {
    const n = parseFloat(val);
    store.settings.rate = (n === 0.75 || n === 1 || n === 1.25 || n === 0.9 || n === 1.15) ? n : 1;
    try { localStorage.setItem("da_speed", String(store.settings.rate)); } catch (e) {}
    save();
    applyPlaybackRate(Player.audio);
    $$(".spd-pills button").forEach(function (b) { b.classList.toggle("on", parseFloat(b.getAttribute("data-rate")) === store.settings.rate); });
    const sel = $("#rate"); if (sel) { sel.value = String(store.settings.rate); }
  }
  function applyPlaybackRate(au) {
    if (!au) return;
    const r = store.settings.rate || 1;
    try { au.playbackRate = r; } catch (e) {}
    try { au.preservesPitch = true; au.mozPreservesPitch = true; au.webkitPreservesPitch = true; } catch (e) {}
  }
  function speedPillsHTML() {
    const curR = store.settings.rate || 1;
    return '<span class="spd-pills" role="group" aria-label="سرعة الصوت">' +
      [0.75, 1, 1.25].map(function (v) {
        return '<button type="button" class="spd-b' + (curR === v ? ' on' : '') + '" data-rate="' + v + '">' + v + '×</button>';
      }).join('') + '</span>';
  }
  function bindSpeedPills(root) {
    $$(".spd-pills .spd-b", root || document).forEach(function (b) {
      b.onclick = function () { setSpeed(b.getAttribute("data-rate")); };
    });
  }
  store.settings = Object.assign({ rate: 1, showAr: false, engine: "audio", voice: "", deviceVoice: "", hideDe: false }, store.settings);
  if (store.settings.engine === "browser" && store.settings.voice && !store.settings.deviceVoice) store.settings.deviceVoice = store.settings.voice;
  if (store.settings.engine !== "device") store.settings.engine = store.settings.engine === "browser" && store.settings.deviceVoice ? "device" : "audio";
  const save = () => { localStorage.setItem(KEY, JSON.stringify(store)); updateWordCount(); syncReview(); };
  // Android-Hülle: Review-Liste für die Sperrbildschirm-Karte an die native Seite spiegeln
  let lastRevSync = null, lastFavSync = null;
  function syncReview() {
    if (!window.AndroidApp || !window.AndroidApp.saveReview) return;
    const j = JSON.stringify(store.review || []), f = JSON.stringify(store.favs || []);
    if (j !== lastRevSync) try { window.AndroidApp.saveReview(j); lastRevSync = j; } catch (e) {}
    if (f !== lastFavSync && window.AndroidApp.saveFavs) try { window.AndroidApp.saveFavs(f); lastFavSync = f; } catch (e) {}
  }
  const updateWordCount = () => { const n = $("#words-cnt"); if (n) n.textContent = store.words.length; };
  const dialogs = () => (DA.allDialogues ? DA.allDialogues() : dialogs());
  const entryOf = (id) => (DA.entry ? DA.entry(id) : DA.byId[id]);

  // ---------- Toast ----------
  let toastT;
  function toast(msg, ms = 3200) {
    let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.textContent = msg; t.classList.remove("hidden"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.add("hidden"), ms);
  }

  // ---------- Sprachausgabe ----------
  const AUDIO_V = "v3"; // Cache-Bust nach Neuaufnahme aller Stimmen
  const Speech = {
    voices: [], ok: "speechSynthesis" in window,
    // nur echte deutsche Stimmen (de, de-DE, de-AT, de-CH) – niemals englische Engines
    isDe: (v) => /^de([-_](DE|AT|CH|LU|LI))?$/i.test(v.lang || ""),
    load() {
      if (!this.ok) return;
      const set = () => { this.voices = speechSynthesis.getVoices().filter((v) => this.isDe(v) && !/english|\ben[-_]/i.test(v.name)); };
      set(); speechSynthesis.onvoiceschanged = set;
    },
    // Gerätestimme nur, wenn der Nutzer sie ausdrücklich gewählt hat
    voice() { return store.settings.deviceVoice ? this.voices.find((v) => v.name === store.settings.deviceVoice) || null : null; },
    speak(text, onend, v) {
      v = v || this.voice();
      if (!this.ok || !v) { onend && onend(false); return false; }
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = v.lang || "de-DE"; u.voice = v; u.rate = store.settings.rate;
      u.onend = () => onend && onend(true); u.onerror = () => onend && onend(false);
      speechSynthesis.speak(u); return true;
    },
    stop() { if (this.ok) speechSynthesis.cancel(); },
  };
  Speech.load();

  // ---------- قراءة الترجمة العربية بالصوت (عربي فقط – لا إنجليزي أبداً) ----------
  const AR_MISSING = "صوت اللغة العربية غير مثبّت على الجهاز — فعّله من إعدادات تحويل النص إلى كلام";
  const ArSpeak = {
    btn: null, timer: null, retry: null,
    isAr: (v) => /^ar([-_]|$)/i.test((v && v.lang) || ""),
    voice() {
      if (!("speechSynthesis" in window)) return null;
      const vs = speechSynthesis.getVoices().filter((v) => ArSpeak.isAr(v));
      if (!vs.length) return null;
      const rank = (v) => (/^ar[-_]SA$/i.test(v.lang) ? 0 : /^ar[-_]EG$/i.test(v.lang) ? 1 : 2);
      return vs.slice().sort((a, b) => rank(a) - rank(b))[0];
    },
    clean(t) { return String(t || "").replace(/\s*\|\s*/g, ". ").replace(/\s*\/\s*/g, "، ").replace(/[«»"]/g, "").replace(/\s+/g, " ").trim(); },
    paint(b, on) { if (!b) return; b.classList.toggle("on", !!on); b.setAttribute("aria-pressed", on ? "true" : "false"); },
    // fromDe: ألماني بدأ للتو (Player.stopSound يوقف speechSynthesis بنفسه)
    stop(fromDe) {
      clearTimeout(this.timer); clearTimeout(this.retry); this.timer = this.retry = null;
      const was = this.btn; this.btn = null; this.paint(was, false);
      if (was) {
        try { if (window.AndroidApp && typeof window.AndroidApp.stopSpeak === "function") window.AndroidApp.stopSpeak(); } catch (e) {}
        if (!fromDe && "speechSynthesis" in window) { try { speechSynthesis.cancel(); } catch (e) {} }
      }
    },
    done(b) { if (this.btn === b) { clearTimeout(this.timer); this.timer = null; this.btn = null; this.paint(b, false); } },
    speak(text, btn) {
      const t = this.clean(text);
      if (!t) return;
      if (btn && this.btn === btn) { this.stop(); return; }      // ضغطة ثانية = إيقاف
      this.stop();
      Player.stop();                                              // لا يتكلّم الألماني والعربي معاً
      const nativeOk = window.AndroidApp && typeof window.AndroidApp.speakAr === "function";
      this.btn = btn || null; this.paint(btn, true);
      const guard = () => { clearTimeout(this.timer); this.timer = setTimeout(() => this.done(btn), Math.min(90000, 6000 + t.length * 140)); };
      if (nativeOk) {
        window.onAndroidArEnd = () => this.done(btn);
        try { window.AndroidApp.speakAr(t); guard(); return; } catch (e) { /* ← إلى الطريقة الاحتياطية */ }
      }
      const go = (v) => {
        if (!v) { this.done(btn); toast(AR_MISSING, 6500); return; }
        try { speechSynthesis.cancel(); } catch (e) {}
        const u = new SpeechSynthesisUtterance(t);
        u.voice = v; u.lang = v.lang || "ar-SA"; u.rate = Math.min(1.1, Math.max(0.6, (store.settings && store.settings.rate) || 1));
        u.onend = () => this.done(btn);
        u.onerror = (e) => {
          this.done(btn);
          if (e && e.error && !/^(canceled|interrupted)$/.test(e.error)) toast(AR_MISSING, 6500);
        };
        guard();
        try { speechSynthesis.speak(u); } catch (e) { this.done(btn); toast(AR_MISSING, 6500); }
      };
      if (!("speechSynthesis" in window)) { this.done(btn); toast(AR_MISSING, 6500); return; }
      const v = this.voice();
      if (v || speechSynthesis.getVoices().length) { go(v); return; }
      // قائمة الأصوات لم تُحمَّل بعد: انتظر لحظة ثم قرّر
      let fired = false;
      const again = () => { if (fired) return; fired = true; speechSynthesis.onvoiceschanged = null; if (this.btn === btn) go(this.voice()); };
      speechSynthesis.onvoiceschanged = again;
      this.retry = setTimeout(again, 900);
    },
  };
  function speakArabic(text, btnEl) { ArSpeak.speak(text, btnEl || null); }
  const arSayBtn = (text, cls) => (text && String(text).trim() ? `<button type="button" class="ar-say ${cls || ""}" data-ar="${esc(text)}" aria-pressed="false" title="اقرأ الترجمة بالعربية" aria-label="اقرأ الترجمة بالعربية">${ic("volume-2")}<b aria-hidden="true">ع</b></button>` : "");
  document.addEventListener("click", function (e) {
    const b = e.target && e.target.closest ? e.target.closest(".ar-say") : null;
    if (!b) return;
    e.preventDefault(); e.stopPropagation();
    speakArabic(b.getAttribute("data-ar"), b);
  }, true);

  const heardLines = {};
  const Player = {
    audio: new Audio(), queue: [], playing: false, d: null,
    loopKey: null, loopTimer: null, playTimer: null,
    hasAudio(d, i) { return (DA.audio[d.id] || 0) > i; },
    lineText(d, i) { return d.lines[i][1].replace(/ \| /g, " "); },
    playLine(d, i, onend, opts) {
      if (!(opts && opts.keepLoop)) this.stopLoop();
      this.stopSound();
      $$(".ln.playing").forEach((e) => e.classList.remove("playing"));
      const el = $(`.ln[data-i="${i}"]`); if (el) { el.classList.add("playing"); if (this.playing || (opts && opts.scroll)) el.scrollIntoView({ block: "center", behavior: "smooth" }); }
      if (d && d.id && d.lines && d.lines.length) {
        if (!heardLines[d.id]) heardLines[d.id] = {};
        heardLines[d.id][i] = true;
        if (Object.keys(heardLines[d.id]).length >= Math.ceil(d.lines.length / 2)) recordDailyProgress("listen", d.id);
      }
      const done = () => { el && el.classList.remove("playing"); onend && onend(); };
      if ((store.settings.engine !== "device" || !Speech.voice()) && this.hasAudio(d, i)) {
        this.audio.src = `assets/audio/${d.id}/${i}.mp3?${AUDIO_V}`; applyPlaybackRate(this.audio);
        this.audio.onended = done; this.audio.onerror = () => { this.speakFallback(d, i, done); };
        this.audio.play().catch(() => this.speakFallback(d, i, done));
      } else this.speakFallback(d, i, done);
    },
    speakFallback(d, i, done) {
      if (Speech.speak(this.lineText(d, i), done)) return;
      if (Speech.voices.length && Speech.speak(this.lineText(d, i), done, Speech.voices.find((v) => /de-DE/i.test(v.lang)) || Speech.voices[0])) return;
      noVoice(); done();
    },
    playFile(src, onend) { this.stopLoop(); this.stopSound(); this.audio.src = src; applyPlaybackRate(this.audio); this.audio.onended = () => onend && onend(true); this.audio.onerror = () => onend && onend(false); this.audio.play().catch(() => onend && onend(false)); },
    playAll(d, from = 0) {
      this.stopLoop(); CarMode.stop(true);
      this.playing = true; this.d = d; updatePlayBtn();
      const next = (i) => {
        if (!this.playing || i >= d.lines.length) {
          const finished = this.playing && i >= d.lines.length;
          this.playing = false; updatePlayBtn();
          if (finished && d && d.id) recordDailyProgress("listen", d.id);
          return;
        }
        this.playLine(d, i, () => { if (!this.playing) return; this.playTimer = setTimeout(() => next(i + 1), 350); });
      };
      next(from);
    },
    toggleLoop(d, i) {
      const k = d.id + ":" + i;
      if (this.loopKey === k) { this.stop(); return false; }
      CarMode.stop(true);
      this.playing = false; updatePlayBtn();
      this.stopLoop();
      this.loopKey = k;
      const el = $(`.ln[data-i="${i}"]`);
      if (el) { el.classList.add("looping"); const lb = $(".loop", el); if (lb) { lb.classList.add("on"); lb.setAttribute("aria-pressed", "true"); } }
      const run = () => {
        if (this.loopKey !== k) return;
        this.playLine(d, i, () => {
          if (this.loopKey !== k) return;
          this.loopTimer = setTimeout(run, 900);
        }, { keepLoop: true });
      };
      run();
      return true;
    },
    stopLoop() {
      if (this.loopTimer) { clearTimeout(this.loopTimer); this.loopTimer = null; }
      this.loopKey = null;
      $$(".ln.looping").forEach((e) => e.classList.remove("looping"));
      $$(".ln .loop.on").forEach((b) => { b.classList.remove("on"); b.setAttribute("aria-pressed", "false"); });
    },
    stopSound() { if (this.playTimer) { clearTimeout(this.playTimer); this.playTimer = null; } try { this.audio.pause(); } catch (e) {} ArSpeak.stop(true); Speech.stop(); },
    stop() { this.playing = false; this.stopLoop(); this.stopSound(); $$(".ln.playing").forEach((e) => e.classList.remove("playing")); updatePlayBtn(); },
  };

  // ---------- Continuous Hands-Free Listening Mode (Car / Walk) ----------
  const CarMode = {
    active: false, paused: false, d: null, idx: 0, repDone: 0, timer: null, wakeLock: null, _autoStartId: null,
    cfg() {
      if (!store.settings.car) store.settings.car = { rep: 1, gap: 2500, ar: false, autoNext: false };
      return store.settings.car;
    },
    saveCfg() {
      try { localStorage.setItem("da_car", JSON.stringify(this.cfg())); } catch (e) {}
      save();
    },
    acquireWake() {
      try {
        if (navigator.wakeLock && typeof navigator.wakeLock.request === "function") {
          navigator.wakeLock.request("screen").then((wl) => { this.wakeLock = wl; }).catch(() => {});
        }
      } catch (e) {}
    },
    releaseWake() {
      try { if (this.wakeLock && this.wakeLock.release) this.wakeLock.release().catch(() => {}); } catch (e) {}
      this.wakeLock = null;
    },
    open(d) {
      if (this.active && this.d && this.d.id === d.id) { this.stop(false); return; }
      Player.stop();
      const rb = $("#role-box"); if (rb) rb.remove();
      this.active = true; this.paused = false; this.d = d; this.idx = 0; this.repDone = 0;
      this.renderBar(d);
      const btn = $("#btn-car"); if (btn) btn.classList.add("on");
      this.acquireWake();
      this.playCurrent();
    },
    renderBar(d) {
      let bar = $("#car-bar");
      if (!bar) {
        bar = document.createElement("section");
        bar.id = "car-bar";
        bar.className = "car-bar";
        const tb = $(".toolbar");
        if (tb && tb.parentNode) tb.parentNode.insertBefore(bar, tb.nextSibling);
      }
      const c = this.cfg();
      bar.innerHTML = `
        <div class="car-top">
          <div class="car-title">${ic("headphones")} <b>استماع متواصل</b> <span class="car-prog" id="car-prog">1 / ${d.lines.length}</span></div>
          <button type="button" class="ib" id="car-exit" title="إغلاق الاستماع المتواصل">${ic("x")}</button>
        </div>
        <div class="car-ctrl">
          <button type="button" class="btn car-b" id="car-prev" title="الجملة السابقة">${ic("chevron-right")} السابق</button>
          <button type="button" class="btn primary car-b car-main" id="car-play">${ic("square")} إيقاف مؤقت</button>
          <button type="button" class="btn car-b" id="car-next" title="الجملة التالية">التالي ${ic("chevron-left")}</button>
        </div>
        <div class="car-opts">
          <label class="car-opt"><span>التكرار:</span>
            <select id="car-rep"><option value="1" ${c.rep === 1 ? "selected" : ""}>1×</option><option value="2" ${c.rep === 2 ? "selected" : ""}>2×</option></select>
          </label>
          <label class="car-opt"><span>الوقفة:</span>
            <select id="car-gap"><option value="1000" ${c.gap === 1000 ? "selected" : ""}>قصيرة (1ث)</option><option value="2500" ${c.gap === 2500 ? "selected" : ""}>متوسطة (2.5ث)</option><option value="4000" ${c.gap === 4000 ? "selected" : ""}>طويلة (4ث)</option></select>
          </label>
          <label class="car-chk"><input type="checkbox" id="car-ar" ${c.ar ? "checked" : ""}> قراءة الترجمة العربية</label>
          <label class="car-chk"><input type="checkbox" id="car-auto" ${c.autoNext ? "checked" : ""}> الحوار التالي تلقائياً</label>
        </div>`;
      $("#car-exit", bar).onclick = () => this.stop(false);
      $("#car-prev", bar).onclick = () => { if (!this.active) return; this.clearT(); this.idx = Math.max(0, this.idx - 1); this.repDone = 0; this.paused = false; this.playCurrent(); };
      $("#car-next", bar).onclick = () => { if (!this.active) return; this.clearT(); this.idx = Math.min(this.d.lines.length - 1, this.idx + 1); this.repDone = 0; this.paused = false; this.playCurrent(); };
      $("#car-play", bar).onclick = () => {
        if (!this.active) return;
        if (this.paused) { this.paused = false; this.acquireWake(); this.playCurrent(); }
        else { this.paused = true; this.clearT(); Player.stopSound(); this.releaseWake(); this.paint(); }
      };
      $("#car-rep", bar).onchange = (e) => { this.cfg().rep = parseInt(e.target.value, 10) || 1; this.saveCfg(); };
      $("#car-gap", bar).onchange = (e) => { this.cfg().gap = parseInt(e.target.value, 10) || 2500; this.saveCfg(); };
      $("#car-ar", bar).onchange = (e) => { this.cfg().ar = !!e.target.checked; this.saveCfg(); };
      $("#car-auto", bar).onchange = (e) => { this.cfg().autoNext = !!e.target.checked; this.saveCfg(); };
      this.paint();
    },
    paint() {
      const pr = $("#car-prog");
      if (pr && this.d) pr.textContent = (Math.min(this.idx + 1, this.d.lines.length)) + " / " + this.d.lines.length;
      const pb = $("#car-play");
      if (pb) pb.innerHTML = this.paused ? (ic("play") + " متابعة") : (ic("square") + " إيقاف مؤقت");
    },
    clearT() { if (this.timer) { clearTimeout(this.timer); this.timer = null; } },
    nextDialogueOf(d) {
      const list = dialogs().filter((x) => (d.col ? x.col === d.col : x.topic === d.topic));
      const pos = list.findIndex((x) => x.id === d.id);
      return pos >= 0 && pos + 1 < list.length ? list[pos + 1] : null;
    },
    playCurrent() {
      if (!this.active || this.paused || !this.d) return;
      this.clearT();
      if (this.idx >= this.d.lines.length) {
        recordDailyProgress("listen", this.d.id);
        const c = this.cfg();
        const nxt = c.autoNext ? this.nextDialogueOf(this.d) : null;
        if (nxt) {
          toast("الانتقال للحوار التالي: " + nxt.title_ar);
          this._autoStartId = nxt.id;
          location.hash = "#/d/" + nxt.id;
        } else {
          toast("انتهى الحوار! أحسنت.");
          this.paused = true; this.idx = 0; this.repDone = 0; this.releaseWake(); this.paint();
        }
        return;
      }
      this.paint();
      const d = this.d, i = this.idx, c = this.cfg();
      const afterDe = () => {
        if (!this.active || this.paused) return;
        this.repDone++;
        if (this.repDone < (c.rep || 1)) {
          this.timer = setTimeout(() => this.playCurrent(), 700);
          return;
        }
        const goNext = () => {
          if (!this.active || this.paused) return;
          this.timer = setTimeout(() => { this.idx++; this.repDone = 0; this.playCurrent(); }, c.gap || 2500);
        };
        if (c.ar) {
          const arTxt = (d.lines[i][2] || "").replace(/ \| /g, " ").trim();
          const arBtn = $(`.ln[data-i="${i}"] .ar-say`);
          if (arTxt && arBtn) {
            let called = false;
            const fin = () => { if (called) return; called = true; goNext(); };
            speakArabic(arTxt, arBtn);
            const chk = () => {
              if (!this.active || this.paused) return;
              if (!ArSpeak.btn) { fin(); return; }
              this.timer = setTimeout(chk, 250);
            };
            this.timer = setTimeout(chk, 400);
            return;
          }
        }
        goNext();
      };
      Player.playLine(d, i, afterDe, { scroll: true });
    },
    stop(silent) {
      this.clearT();
      const was = this.active;
      this.active = false; this.paused = false; this.d = null; this.idx = 0; this.repDone = 0;
      this.releaseWake();
      const bar = $("#car-bar"); if (bar) bar.remove();
      const btn = $("#btn-car"); if (btn) btn.classList.remove("on");
      if (was && !silent) Player.stop();
    }
  };
  function updatePlayBtn() { const b = $("#btn-playall"); if (b) b.innerHTML = Player.playing ? `${ic("square")}<span class="lbl">إيقاف</span>` : `${ic("play")}<span class="lbl">استمع للحوار كاملاً</span>`; }
  let warnedVoice = false;
  function noVoice() { if (warnedVoice) return; warnedVoice = true; toast("لا يوجد صوت ألماني مثبّت في هذا المتصفح. التسجيلات المدمجة للجمل تعمل دائماً، ولنطق الكلمات المفردة ثبّت صوتاً ألمانياً من إعدادات الجهاز.", 6500); }
  // Wort/Auswahl vorlesen: 1) Wortaufnahme der App (Muttersprachler-Stimme) 2) gewählte deutsche Gerätestimme 3) Satzaufnahme
  const wordKey = (t) => t.trim().toLowerCase().replace(/[.,!?;:„“"()…]/g, "");
  function speakText(text, d, lineIdx, opts) {
    Player.stopSound();
    const wk = wordKey(text), wa = DA.wordAudio && DA.wordAudio[wk];
    if (!/\s/.test(wk) && wa) return Player.playFile(`assets/audio/w/${wa}.mp3?${AUDIO_V}`, (ok) => { if (!ok) speakText2(text, d, lineIdx); });
    if (!/\s/.test(wk) && DA.ensurePack && !DA.loadedPacks.wordaudio) {
      DA.ensurePack("wordaudio", function (err) {
        if (!err && DA.wordAudio && DA.wordAudio[wk]) speakText(text, d, lineIdx, opts);
        else speakText2(text, d, lineIdx);
      });
      return;
    }
    speakText2(text, d, lineIdx);
  }
  function speakText2(text, d, lineIdx) {
    if (Speech.voice() && Speech.speak(text)) return;
    if (d && lineIdx != null && Player.hasAudio(d, lineIdx)) { Player.playLine(d, lineIdx); toast("تُشغَّل الجملة كاملة بتسجيل التطبيق (صوت ألماني أصلي). لنطق العبارة وحدها اختر صوتاً ألمانياً من إعدادات الصوت.", 3500); return; }
    if (Speech.voices.length) { Speech.speak(text, null, Speech.voices.find((v) => /de-DE/i.test(v.lang)) || Speech.voices[0]); return; }
    noVoice();
  }

  // ---------- Router ----------
  const scrollMem = {};
  let routeKey = location.hash || "#/";
  function applyTheme() {
    const t = (store.settings && store.settings.theme) || "system";
    document.documentElement.setAttribute("data-theme", t);
    document.documentElement.classList.toggle("dark", isDarkTheme());
  }
  function isDarkTheme() {
    const t = (store.settings && store.settings.theme) || "system";
    if (t === "dark") return true;
    if (t === "light") return false;
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  }
  function setGroupTheme(g) {
    const el = document.documentElement;
    if (!g) {
      el.removeAttribute("data-g");
      ["--g-bg", "--g-accent", "--g-ink", "--g-soft"].forEach(function (k) { el.style.removeProperty(k); });
      return;
    }
    const dark = isDarkTheme();
    el.setAttribute("data-g", g.id);
    el.style.setProperty("--g-accent", g.color);
    el.style.setProperty("--g-bg", dark && g.bgDark ? g.bgDark : g.bg);
    el.style.setProperty("--g-ink", dark && g.inkDark ? g.inkDark : g.ink);
    el.style.setProperty("--g-soft", g.color + "22");
  }
  function setTab(which) {
    $$("#tabbar a").forEach(function (a) { a.classList.toggle("on", a.dataset.tab === which); });
  }
  function pageKey() {
    return (location.hash || "#/").split("?")[0] || "#/";
  }
  function inAppBack(fb) {
    const before = location.hash;
    if (window.history.length > 1) {
      history.back();
      setTimeout(function () { if (location.hash === before) location.hash = fb || "#/"; }, 80);
    } else location.hash = fb || "#/";
  }
  function groupList() { return DA.groups || []; }
  function groupById(id) { return groupList().find(function (g) { return g.id === id; }); }
  function dialoguesInGroup(g) {
    if (!g || g.mine) return [];
    return dialogs().filter(function (d) {
      if (g.core && !d.col) return true;
      return !!(g.cols && g.cols.indexOf(d.col) >= 0);
    });
  }
  function groupOfDialogue(d) {
    if (!d) return groupById("everyday");
    return groupList().find(function (g) {
      if (g.mine) return false;
      if (g.core && !d.col) return true;
      return !!(g.cols && g.cols.indexOf(d.col) >= 0);
    }) || groupById("everyday");
  }
  function groupOfList(id) {
    return groupList().find(function (g) { return (g.lists || []).indexOf(id) >= 0; });
  }
  function groupHref(g) {
    if (!g) return "#/";
    if ((g.lists || []).length === 1 && !(g.cols || []).length && !g.core && !g.mine) return "#/list/" + g.lists[0];
    return "#/g/" + g.id;
  }
  function groupFallback(d) {
    const g = groupOfDialogue(d);
    return g ? groupHref(g) : "#/";
  }

  let routeSeq = 0;
  function afterRoute(tab, key) {
    setTab(tab);
    if (pageKey() !== key) return;
    const h = key.replace(/^#\/?/, "");
    const parts = h.split("/");
    if (parts[0] === "list" && parts[2]) return;
    const y = Object.prototype.hasOwnProperty.call(scrollMem, key) ? scrollMem[key] : 0;
    requestAnimationFrame(function () { window.scrollTo(0, y); });
  }
  function showLoad() {
    if (!$("#da-loading")) view.innerHTML = '<div class="empty da-load" id="da-loading">جاري التحميل…</div>';
  }
  function route() {
    Player.stop(); closePop(); closeSheet();
    const key = pageKey();
    const seq = ++routeSeq;
    const h = key.replace(/^#\/?/, "");
    const parts = h.split("/");
    const p = parts[0], id = parts[1], sub = parts[2];
    function finish(fn, tab) {
      fn();
      if (seq !== routeSeq) return;
      afterRoute(tab, key);
    }
    function need(loader, fn, tab) {
      showLoad();
      loader(function () {
        if (seq !== routeSeq) return;
        finish(fn, tab);
      });
    }
    if (p === "d") {
      if (DA.byId[id]) finish(function () { renderDialogue(DA.byId[id]); }, "home");
      else need(function (cb) { DA.ensureDialogue(id, cb); }, function () {
        if (DA.byId[id]) renderDialogue(DA.byId[id]); else renderHome();
      }, "home");
    } else if (p === "g" && groupById(id) && groupById(id).mine) {
      finish(function () { renderGroup(groupById(id)); }, "home");
    } else if (p === "g" && groupById(id) && (groupById(id).lists || []).length === 1 && !(groupById(id).cols || []).length && !groupById(id).core) {
      const g = groupById(id), lid = g.lists[0];
      if (DA.lists[lid]) finish(function () { renderList(lid, sub); }, "home");
      else need(function (cb) { DA.ensureGroupPacks(g, cb); }, function () {
        if (DA.lists[lid]) renderList(lid, sub); else renderGroup(g);
      }, "home");
    } else if (p === "g" && groupById(id)) {
      const g = groupById(id);
      need(function (cb) { DA.ensureGroupPacks(g, cb); }, function () { renderGroup(g); }, "home");
    } else if (p === "list" && colMeta(id)) {
      need(function (cb) { DA.ensurePack(id, cb); }, function () { renderCollection(colMeta(id)); }, "home");
    } else if (p === "list") {
      need(function (cb) { DA.ensureList(id, cb); }, function () {
        if (DA.lists[id]) renderList(id, sub); else renderHome();
      }, "home");
    } else if (p === "topic" && DA.topics[id]) {
      need(function (cb) {
        const ids = [], cat = (DA.catalog && DA.catalog.dialogues) || [];
        for (let i = 0; i < cat.length; i++) if (cat[i].topic === id && cat[i].pack && ids.indexOf(cat[i].pack) < 0) ids.push(cat[i].pack);
        DA.ensurePacks(ids, cb);
      }, function () { renderTopic(id); }, "home");
    } else if (p === "words") { finish(renderWords, "more"); }
    else if (p === "review") { finish(renderReview, "review"); }
    else if (p === "favs") { finish(renderFavs, "favs"); }
    else if (p === "help") { finish(renderHelp, "more"); }
    else if (p === "stats") { finish(renderStats, "more"); }
    else if (p === "backup") { finish(renderBackup, "more"); }
    else if (p === "more") { finish(renderMore, "more"); }
    else if (p === "quiz") { finish(function () { renderQuizSetup(id ? decodeURIComponent(id) : ""); }, "home"); }
    else { finish(renderHome, "home"); }
  }
  window.addEventListener("hashchange", function () {
    CarMode.stop(true);
    Player.stop();
    scrollMem[routeKey] = window.scrollY;
    routeKey = pageKey();
    route();
  });
  $("#brand").onclick = function () { location.hash = "#/"; };
  if (window.AndroidApp) {
    document.documentElement.classList.add("in-android");
    initAndroidUpdate();
  }
  applyTheme();
  if (window.matchMedia) {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", function () { applyTheme(); });
    else if (mq.addListener) mq.addListener(function () { applyTheme(); });
  }


  let updState = { kind: "idle" };
  function initAndroidUpdate() {
    if (!window.AndroidApp || !window.AndroidApp.checkUpdate) return;
    window.onAndroidUpdate = function (kind, payload) {
      if (kind === "info" && payload) {
        updState = { kind: payload.newer ? "newer" : "current", versionName: payload.versionName, versionCode: payload.versionCode, notes: payload.notes || "", currentName: payload.currentName, canInstall: payload.canInstall };
      } else if (kind === "progress" && payload) {
        updState.kind = "progress";
        updState.pct = payload.pct;
      } else if (kind === "needPerm") {
        updState.kind = "needPerm";
      } else if (kind === "error") {
        if (payload === "fail") updState.fail = true;
      }
      paintUpdate();
      if (avWaitApkTap && (kind === "info" || kind === "needPerm" || kind === "error")) {
        avWaitApkTap = false;
        clearTimeout(avApkTapTimer);
        if (updState.kind !== "needPerm") { try { window.AndroidApp.startUpdate(); } catch (e) {} }
        ccBusy = false;
        ccPaint(false);
      }
      avPaint();
    };
    try {
      const raw = window.AndroidApp.updateInfo ? window.AndroidApp.updateInfo() : "";
      if (raw) {
        const o = JSON.parse(raw);
        const code = window.AndroidApp.versionCode ? window.AndroidApp.versionCode() : 0;
        updState = o.versionCode > code
          ? { kind: "newer", versionName: o.versionName, notes: o.notes || "", currentName: window.AndroidApp.version() }
          : { kind: "current", currentName: window.AndroidApp.version() };
      }
    } catch (e) {}
    try { window.AndroidApp.checkUpdate("0"); } catch (e) {}
  }
  function updateBtnHTML() {
    if (!window.AndroidApp || !window.AndroidApp.checkUpdate) return "";
    const cur = (window.AndroidApp.version && window.AndroidApp.version()) || "";
    return `<button type="button" class="picker upd-entry" id="pk-update">${ic("download")}<span class="pv"><b>آخر التحديثات</b><small>${cur ? "النسخة " + cur : ""}</small></span></button>`;
  }
  function paintUpdate() {
    const cur = updState.currentName || ((window.AndroidApp && window.AndroidApp.version && window.AndroidApp.version()) || "");
    avPaint(); // النقطة الخضراء على تبويب «المزيد»: نسخة تطبيق أو محتوى أحدث
    const banner = $("#upd-banner");
    if (banner) {
      banner.classList.remove("hidden", "upd-new", "upd-busy");
      if (updState.kind === "newer") {
        banner.classList.add("upd-new");
        banner.innerHTML = `<span class="upd-ico">${ic("download")}</span><span class="pv"><b>تحديث جديد: ${esc(updState.versionName || "")}</b><small>${esc(updState.notes || "اضغط للتنزيل والتثبيت")}</small></span>`;
        banner.onclick = onUpdateTap;
      } else if (updState.kind === "progress") {
        banner.classList.add("upd-busy");
        banner.innerHTML = `<span class="upd-ico">${ic("download")}</span><span class="pv"><b>جاري تنزيل التحديث…</b><small>${updState.pct || 0}٪</small></span>`;
        banner.onclick = onUpdateTap;
      } else if (updState.kind === "needPerm") {
        banner.classList.add("upd-new");
        banner.innerHTML = `<span class="upd-ico">${ic("download")}</span><span class="pv"><b>يلزم إذن لتثبيت التحديث</b><small>اضغط «اسمح» ثم عُد إلى التطبيق</small></span>`;
        banner.onclick = onUpdateTap;
      } else {
        banner.classList.add("hidden");
        banner.onclick = null;
      }
    }
    const btn = $("#pk-update"); if (!btn) return;
    const title = btn.querySelector("b"), sub = btn.querySelector("small");
    if (!title || !sub) return;
    btn.classList.remove("upd-new", "upd-busy");
    if (updState.kind === "newer") {
      btn.classList.add("upd-new");
      title.textContent = "تحديث جديد: " + (updState.versionName || "");
      sub.textContent = updState.notes || "اضغط للتنزيل والتثبيت";
    } else if (updState.kind === "progress") {
      btn.classList.add("upd-busy");
      title.textContent = "جاري تنزيل التحديث…";
      sub.textContent = (updState.pct || 0) + "٪";
    } else if (updState.kind === "needPerm") {
      btn.classList.add("upd-new");
      title.textContent = "يلزم إذن لتثبيت التحديث";
      sub.textContent = "اضغط «اسمح» في الإعدادات ثم عُد هنا";
    } else if (updState.kind === "current") {
      title.textContent = "آخر التحديثات";
      sub.textContent = "عندك آخر نسخة" + (cur ? " · " + cur : "");
    } else {
      title.textContent = "آخر التحديثات";
      sub.textContent = cur ? "النسخة " + cur : "تحقق من التحديثات";
    }
    if (updState.fail && updState.kind === "newer") sub.textContent = (sub.textContent ? sub.textContent + " · " : "") + "تعذّر التنزيل، حاول مرة أخرى";
  }
  function onUpdateTap() {
    if (!window.AndroidApp) return;
    if (updState.kind === "needPerm") { try { window.AndroidApp.openUnknownSources(); } catch (e) {} return; }
    if (updState.kind === "progress") return;
    if (updState.kind === "newer") {
      updState.fail = false;
      try { window.AndroidApp.startUpdate(); } catch (e) {}
      return;
    }
    try { window.AndroidApp.checkUpdate("1"); } catch (e) {}
  }

  // ---------- Startseite ----------
  let filter = { topic: "", q: "" };
  function renderHome() {
    document.title = "Sprich einfach – محادثات ألمانية B1";
    setGroupTheme(null);
    const total = dialogs().length, done = dialogs().filter((d) => store.done[d.id]).length;
    const last = store.last && entryOf(store.last);
    const openRev = (store.review || []).filter((x) => !x.ok).length;
    const favN = (store.favs || []).length;
    const groups = groupList();
    view.innerHTML = `
    <div id="upd-banner" class="upd-banner hidden" role="button" tabindex="0"></div>
    <section class="continue">
      ${last ? `<a class="cont-card" href="#/d/${last.id}"><span class="cont-ico">${ic("play")}</span><span class="pv"><b>تابع من حيث توقفت</b><small>${esc(last.title_ar)}</small></span>${ic("chevron-left", "chev")}</a>`
        : `<a class="cont-card" href="#/d/${dialogs()[0].id}"><span class="cont-ico">${ic("play")}</span><span class="pv"><b>ابدأ بأول حوار</b><small>${esc(dialogs()[0].title_ar)}</small></span>${ic("chevron-left", "chev")}</a>`}
      <div class="today">
        <a class="today-pill" id="pk-review" href="#/review">${ic("list-checks")}<span class="pv"><b>المراجعة اليوم</b><small>${reviewSub()}</small></span><strong>${dueCount()}</strong></a>
        <a class="today-pill" id="pk-favs" href="#/favs"><span class="fav on">${STAR}</span><span class="pv"><b>المفضلة</b><small>${favN ? favN + " جملة بنجمة" : "اضغط النجمة ☆ بجانب أي جملة"}</small></span><strong>${favN}</strong></a>
      </div>
      <a class="cont-card qz-home" href="#/quiz"><span class="cont-ico">${ic("badge-check")}</span><span class="pv"><b>اختبر حالك</b><small>اختر موضوعاً أو أكثر · 10 أو 20 أو 30 سؤالاً · لمس فقط</small></span>${ic("chevron-left", "chev")}</a>
      ${renderStatsCard()}
    </section>
    <div class="home-meta"><span>${done}/${total} حواراً مكتملاً</span><div class="bar"><i style="width:${total ? (done / total) * 100 : 0}%"></i></div></div>
    <div class="filters tight">
      <label class="search">${ic("search")}<input id="q" placeholder="ابحث في كل الحوارات والقوائم…" value="${esc(filter.q)}" autocomplete="off"></label>
    </div>
    <div id="home-results" class="${filter.q.trim() ? "" : "hidden"}"></div>
    <div id="group-grid" class="ggrid ${filter.q.trim() ? "hidden" : ""}">
      ${groups.map((g) => {
        const ds = dialoguesInGroup(g);
        let count = "";
        if (g.mine) count = openRev + favN ? (openRev + " للمراجعة · " + favN + " مفضلة") : "قائمة المراجعة والمفضلة";
        else if (ds.length && (g.lists || []).length) count = ds.length + " حواراً · " + (g.lists || []).map((id) => listCount(id) + " عبارة").join(" · ");
        else if (ds.length) count = ds.length + " حواراً";
        else if ((g.lists || []).length) count = (g.lists || []).map((id) => listCount(id) + " عبارة وكلمة").join(" · ");
        const dark = isDarkTheme();
        return `<a class="gtile" href="${groupHref(g)}" style="--g-accent:${g.color};--g-bg:${dark && g.bgDark ? g.bgDark : g.bg};--g-ink:${dark && g.inkDark ? g.inkDark : g.ink}" data-g="${g.id}">
          <span class="gico" style="background:${g.color}">${ic(g.icon)}</span>
          <span class="pv"><b>${esc(g.ar)}</b><small class="de-t" lang="de">${esc(g.de)}</small><small>${esc(count)}</small></span>
        </a>`;
      }).join("")}
    </div>
    ${requestDialogButtonHTML()}`;
    $("#q").oninput = (e) => { filter.q = e.target.value; filter.topic = ""; drawHomeSearch(); };
    bindDailyGoalCard();
    bindRequestDialog();
    const upb = $("#upd-banner"); if (upb) upb.onclick = onUpdateTap;
    paintUpdate();
    if (filter.q.trim()) drawHomeSearch();
  }
  function drawHomeSearch() {
    const box = $("#home-results"), grid = $("#group-grid");
    if (!box) return;
    const q = (filter.q || "").trim();
    if (!q) { box.classList.add("hidden"); box.innerHTML = ""; if (grid) grid.classList.remove("hidden"); return; }
    if (grid) grid.classList.add("hidden");
    box.classList.remove("hidden");
    const host = document.createElement("div"); host.id = "levels";
    if (!DA._searchReady) {
      box.innerHTML = '<div class="empty da-load">جاري البحث في المحتوى…</div>';
      if (DA.ensureSearchPacks) {
        DA.ensureSearchPacks(function () {
          DA._searchReady = true;
          if ((filter.q || "").trim()) drawHomeSearch();
        });
      }
      return;
    }
    box.innerHTML = ""; box.appendChild(host);
    drawLevels();
  }

  function hayOf(d) {
    const parts = [d.title, d.title_ar, d.setting_ar || ""];
    const T = DA.topics[d.topic];
    if (T) parts.push(T.ar, T.de || "");
    if (d.lines && d.lines.length && d.lines[0] && d.lines[0][1] !== undefined) {
      for (let i = 0; i < d.lines.length; i++) parts.push(d.lines[i][1], d.lines[i][2]);
    }
    return parts.join(" ").toLowerCase();
  }
  function matches(d) {
    if (filter.topic && d.topic !== filter.topic) return false;
    if (!filter.q.trim()) return true;
    return hayOf(d).includes(filter.q.trim().toLowerCase());
  }
  function drawLevels() {
    const box = $("#levels");
    const filtering = !!(filter.q.trim() || filter.topic);
    const base = (d) => !d.col;
    let html = "";
    if (!filtering) html += sectionsHTML();
    else html += searchResultsHTML();
    html += `<h2 class="grp-h">${filtering ? "نتائج في الحوارات الأساسية" : "الحوارات الأساسية حسب المستوى"} <small>${dialogs().filter(base).length} حواراً</small></h2>`;
    const lv = DA.levels.map((L) => {
      if (L.locked) return `<section class="level"><div class="level-h"><span class="lbadge" style="background:${L.color}">${L.badge}</span><div><h2>${L.title}</h2><p>${L.sub}</p></div></div>
        <div class="grid"><div class="card locked"><div class="top"><div class="tico" style="background:${L.color}">${ic("graduation-cap")}</div><div><h3>التحضير لامتحان B2</h3><div class="de-t">Prüfungsvorbereitung B2</div></div></div><div class="meta"><span class="tag">${ic("clock")} قريباً</span></div></div></div></section>`;
      const ds = dialogs().filter((d) => base(d) && d.level === L.id && matches(d));
      if (!ds.length) return "";
      const all = dialogs().filter((d) => base(d) && d.level === L.id); const dn = all.filter((d) => store.done[d.id]).length;
      return `<section class="level"><div class="level-h"><span class="lbadge" style="background:${L.color}">${L.badge}</span><div><h2>${L.title}</h2><p>${L.sub}</p></div>
        <div class="lp">${dn}/${all.length} مكتمل<div class="bar"><i style="width:${(dn / all.length) * 100}%"></i></div></div></div>
        <div class="grid">${ds.map(cardHTML).join("")}</div></section>`;
    }).join("");
    html += lv || `<div class="empty">لا توجد نتائج في الحوارات الأساسية.</div>`;
    box.innerHTML = html;
    $$(".card[data-id]").forEach((c) => (c.onclick = () => (location.hash = "#/d/" + c.dataset.id)));
    $$(".card[data-go]").forEach((c) => (c.onclick = () => (location.hash = c.dataset.go)));
  }


  // ---------- طلب حوار عن موضوع معيّن (mailto فقط) ----------
  const WEB_APP_VERSION = "1.8.0";
  function nativeVersionCode() {
    try {
      if (window.AndroidApp && typeof window.AndroidApp.versionCode === "function") {
        return Number(window.AndroidApp.versionCode()) || 0;
      }
    } catch (e) {}
    return 0;
  }
  // زر الطلب يعتمد على ACTION_SENDTO الموجود فقط من النسخة الأصلية 10. في المتصفح يظهر دائماً.
  function requestDialogAvailable() {
    if (!window.AndroidApp) return true;
    return nativeVersionCode() >= 10;
  }
  function requestDialogButtonHTML() {
    if (!requestDialogAvailable()) return "";
    return `<button type="button" class="req-btn" data-req="1">${ic("mail")}<span>بدّك حوار عن موضوع معيّن؟</span></button>`;
  }
  function bindRequestDialog() {
    $$("[data-req]").forEach(function (b) { b.onclick = openRequestDialog; });
  }
  function appVersionLabel() {
    try {
      if (window.AndroidApp && typeof window.AndroidApp.version === "function") {
        const v = window.AndroidApp.version();
        if (v) return String(v);
      }
    } catch (e) {}
    return WEB_APP_VERSION;
  }
  function openRequestDialog() {
    closeSheet();
    const m = document.createElement("div"); m.className = "sheet-wrap"; m.id = "sheet";
    m.innerHTML = `<div class="sheet req-sheet" role="dialog" aria-modal="true" aria-label="بدّك حوار عن موضوع معيّن؟">
      <div class="sh-grab"></div>
      <div class="sh-head"><h3>${ic("mail")} بدّك حوار عن موضوع معيّن؟</h3><button type="button" class="ib sh-x" title="إغلاق">${ic("x")}</button></div>
      <div class="req-body">
        <textarea id="req-text" rows="5" placeholder="اكتب الموضوع أو الموقف اللي بدك حوار عنه، مثلاً: فتح حساب بنكي"></textarea>
        <button type="button" class="btn primary req-send" id="req-send" disabled>إرسال</button>
        <p class="req-note" id="req-note" hidden></p>
      </div>
    </div>`;
    document.body.appendChild(m); document.body.classList.add("noscroll");
    requestAnimationFrame(function () { m.classList.add("open"); });
    m.onclick = function (e) { if (e.target === m) closeSheet(); };
    $(".sh-x", m).onclick = closeSheet;
    const ta = $("#req-text", m);
    const send = $("#req-send", m);
    const note = $("#req-note", m);
    function sync() { send.disabled = !ta.value.trim(); }
    ta.oninput = sync;
    sync();
    send.onclick = function () {
      const text = ta.value.trim();
      if (!text) return;
      const subject = "طلب حوار جديد – Sprich einfach";
      const body = text + "\n\nنسخة التطبيق: " + appVersionLabel();
      const url = "mailto:abdbadwan91@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      const opened = launchMailto(url);
      if (!opened) {
        note.hidden = false;
        note.textContent = "لا يوجد تطبيق بريد على هذا الجهاز. يمكنك إرسال طلبك إلى abdbadwan91@gmail.com";
        return;
      }
      $(".req-body", m).innerHTML = `<p class="req-thanks">شكراً لك! سيُفتح تطبيق البريد لإرسال طلبك.</p>`;
    };
    const onKey = function (e) { if (e.key === "Escape") closeSheet(); };
    document.addEventListener("keydown", onKey); m._k = onKey;
    setTimeout(function () { try { ta.focus(); } catch (e) {} }, 220);
  }
  function launchMailto(url) {
    if (window.AndroidApp && typeof window.AndroidApp.openMailto === "function") {
      try { return !!window.AndroidApp.openMailto(url); } catch (e) { return false; }
    }
    try {
      const a = document.createElement("a");
      a.href = url;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      a.remove();
      return true;
    } catch (e) { return false; }
  }

  // ---------- Auswahlliste (Bottom-Sheet, senkrecht) ----------
  // groups: [{title, items:[{value, icon, color, ar, de, count, href}]}]
  function openSheet({ title, icon, groups, current, onPick, search }) {
    closeSheet();
    const total = groups.reduce((n, g) => n + g.items.length, 0);
    const m = document.createElement("div"); m.className = "sheet-wrap"; m.id = "sheet";
    m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="sh-grab"></div>
      <div class="sh-head"><h3>${icon ? ic(icon) : ""}${esc(title)}</h3><button class="ib sh-x" title="إغلاق">${ic("x")}</button></div>
      ${search || total > 8 ? `<label class="search sh-q">${ic("search")}<input placeholder="ابحث في القائمة…" autocomplete="off"></label>` : ""}
      <div class="sh-body">${groups.map((g) => `<div class="sh-grp">${g.title ? `<div class="sh-gt">${esc(g.title)}</div>` : ""}
        ${g.items.map((it) => `<button class="sh-opt ${it.value === current ? "on" : ""}" data-v="${esc(it.value)}" ${it.href ? `data-href="${esc(it.href)}"` : ""} data-s="${esc((it.ar + " " + (it.de || "")).toLowerCase())}">
          ${(it.noIcon || (!it.html && !it.icon)) ? `<span class="sh-ic sh-ic-empty" aria-hidden="true"></span>` : `<span class="sh-ic" style="${it.color ? `background:${it.color};color:#fff` : ""}">${it.html || ic(it.icon)}</span>`}
          <span class="sh-t"><b>${esc(it.ar)}</b>${it.de ? `<small lang="de" dir="ltr">${esc(it.de)}</small>` : ""}</span>
          ${it.count != null ? `<span class="sh-n">${it.count}</span>` : ""}${it.value === current ? ic("check", "sh-ok") : ic("chevron-left", "sh-go")}
        </button>`).join("")}</div>`).join("")}</div></div>`;
    document.body.appendChild(m); document.body.classList.add("noscroll");
    requestAnimationFrame(() => m.classList.add("open"));
    m.onclick = (e) => { if (e.target === m) closeSheet(); };
    $(".sh-x", m).onclick = closeSheet;
    const q = $(".sh-q input", m);
    if (q) q.oninput = () => { const v = q.value.trim().toLowerCase(); $$(".sh-opt", m).forEach((o) => (o.hidden = v && !o.dataset.s.includes(v))); $$(".sh-grp", m).forEach((g) => (g.hidden = !$$(".sh-opt", g).some((o) => !o.hidden))); };
    $$(".sh-opt", m).forEach((o) => (o.onclick = () => { const href = o.dataset.href, v = o.dataset.v; closeSheet(); if (href) location.hash = href; else onPick && onPick(v); }));
    const onKey = (e) => { if (e.key === "Escape") closeSheet(); }; document.addEventListener("keydown", onKey); m._k = onKey;
  }
  function closeSheet() { const m = $("#sheet"); if (!m) return; document.removeEventListener("keydown", m._k); m.remove(); document.body.classList.remove("noscroll"); }
  const topicCount = (t) => dialogs().filter((d) => d.topic === t).length;
  function topicsUsedSorted() { return [...new Set(dialogs().map((d) => d.topic))].filter((t) => DA.topics[t]).sort((a, b) => topicCount(b) - topicCount(a)); }
  function openTopicMenu() {
    openSheet({ title: "المواضيع والأقسام", icon: "layout-grid", groups: [
      { title: `الأقسام (${(DA.collections || []).length} أقسام · ${dialogs().filter((d) => d.col).length} حواراً)`, items: (DA.collections || []).map((c) => ({ value: "c:" + c.id, icon: c.icon, color: c.color, ar: c.ar, de: c.de, count: dialogs().filter((d) => d.col === c.id).length, href: "#/list/" + c.id })) },
      { title: "القوائم الخاصة", items: (DA.listMeta || []).map((l) => ({ value: "l:" + l.id, icon: l.icon, color: l.color, ar: l.ar, de: l.de, count: listCount(l.id), href: "#/list/" + l.id })) },
      { title: `كل المواضيع (${topicsUsedSorted().length})`, items: topicsUsedSorted().map((t) => ({ value: "t:" + t, icon: DA.topics[t].icon, color: DA.topics[t].color, ar: DA.topics[t].ar, de: DA.topics[t].de || "", count: topicCount(t), href: "#/topic/" + t })) },
    ] });
  }
  function groupHeader(g, backHref, backLbl) {
    const dark = isDarkTheme();
    const bg = dark && g.bgDark ? g.bgDark : g.bg;
    const ink = dark && g.inkDark ? g.inkDark : g.ink;
    return `<section class="ghead" style="background:${bg};color:${ink};--g-accent:${g.color}">
      <button type="button" class="back" id="g-back">${ic("arrow-right")} ${esc(backLbl || "الرئيسية")}</button>
      <div class="row"><div class="tico" style="background:${g.color};width:52px;height:52px;color:#fff">${ic(g.icon)}</div>
        <div style="flex:1"><h1>${esc(g.ar)}</h1><div class="de-t" lang="de">${esc(g.de)}</div>
        <p class="gsub">${esc(g.sub || "")}</p></div></div>
    </section>`;
  }
  function bindGBack(fb) {
    const b = $("#g-back"); if (b) b.onclick = function () { inAppBack(fb || "#/"); };
  }
  function topicRowsHTML(ds) {
    const ids = [];
    ds.forEach(function (d) { if (d.topic && ids.indexOf(d.topic) < 0) ids.push(d.topic); });
    if (!ids.length) return "";
    const rows = ids.map(function (t) {
      const T = DA.topics[t]; if (!T) return "";
      const n = ds.filter(function (d) { return d.topic === t; }).length;
      const badges = DA.levels.filter(function (L) { return !L.locked && ds.some(function (d) { return d.topic === t && d.level === L.id; }); })
        .map(function (L) { return `<span class="lbadge" style="background:${L.color}">${L.badge}</span>`; }).join("");
      return `<a class="trow" href="#/topic/${t}"><span class="gico sm" style="background:${T.color}">${ic(T.icon)}</span><span class="pv"><b>${esc(T.ar)}</b><small class="de-t" lang="de">${esc(T.de || "")}</small></span><span class="tmeta">${badges}<small>${n}</small>${ic("chevron-left", "chev")}</span></a>`;
    }).join("");
    return `<h2 class="grp-h">${ic("layout-grid")} المواضيع</h2><div class="tlist">${rows}</div>`;
  }
  function listRowsHTML(ids) {
    if (!ids || !ids.length) return "";
    return `<h2 class="grp-h">${ic("book-open")} القوائم</h2><div class="tlist">` + ids.map(function (id) {
      const m = listMeta(id); if (!m) return "";
      const n = listCount(id), cats = listCatCount(id);
      return `<a class="trow" href="#/list/${id}"><span class="gico sm" style="background:${m.color}">${ic(m.icon)}</span><span class="pv"><b>${esc(m.ar)}</b><small class="de-t" lang="de">${esc(m.de || "")}</small></span><span class="tmeta"><small>${n} · ${cats} أقسام</small>${ic("chevron-left", "chev")}</span></a>`;
    }).join("") + `</div>`;
  }
  function groupDialoguesHTML(ds) {
    if (!ds.length) return "";
    const byLv = {};
    ds.forEach(function (d) { (byLv[d.level] || (byLv[d.level] = [])).push(d); });
    return DA.levels.map(function (L) {
      const arr = byLv[L.id]; if (!arr || !arr.length) return "";
      const dn = arr.filter(function (d) { return store.done[d.id]; }).length;
      return `<section class="level"><div class="level-h"><span class="lbadge" style="background:${L.color}">${L.badge}</span><div><h2>${esc(L.title)}</h2></div>
        <div class="lp">${dn}/${arr.length} مكتمل<div class="bar"><i style="width:${(dn / arr.length) * 100}%"></i></div></div></div>
        <div class="grid">${arr.map(cardHTML).join("")}</div></section>`;
    }).join("");
  }
  function renderGroup(g) {
    setGroupTheme(g);
    document.title = g.ar + " – Sprich einfach";
    if (g.mine) {
      const openRev = (store.review || []).filter((x) => !x.ok).length;
      const favN = (store.favs || []).length;
      view.innerHTML = groupHeader(g) + `<div class="tlist mine">
        <a class="trow" id="pk-review" href="#/review">${ic("list-checks")}<span class="pv"><b>قائمة المراجعة</b><small>${reviewSub()}</small></span><strong>${dueCount()}</strong>${ic("chevron-left", "chev")}</a>
        <a class="trow" id="pk-favs" href="#/favs"><span class="fav on">${STAR}</span><span class="pv"><b>الجمل المفضلة</b><small>${favN ? favN + " جملة بنجمة" : "اضغط النجمة ☆ بجانب أي جملة"}</small></span><strong>${favN}</strong>${ic("chevron-left", "chev")}</a>
      </div>`;
      bindGBack("#/");
      return;
    }
    const ds = dialoguesInGroup(g);
    view.innerHTML = groupHeader(g) + topicRowsHTML(ds) + listRowsHTML(g.lists || []) + groupDialoguesHTML(ds);
    bindGBack("#/");
    $$(".card[data-id]").forEach((c) => (c.onclick = () => (location.hash = "#/d/" + c.dataset.id)));
  }
  // ---------- فحص تحديث المحتوى يدوياً (زر «افحص التحديثات هلق») ----------
  // التطبيق 1.8.0: AndroidApp.checkContent("1") يتجاوز مهلة الـ 6 ساعات، وAndroidApp.contentStatus() يعطي رقم المحتوى.
  // ملاحظة: قراءة contentStatus تستهلك علامة «تم تحديث المحتوى» (toast)، لذلك نقرأ الحالة مرة واحدة عند الإقلاع ونحفظها.
  const CONTENT_MANIFEST_URL = "https://abdbadwan91-blip.github.io/deutsch-im-alltag/content/manifest.json";
  const CC_WAIT_MS = 10000;   // ننتظر رد التطبيق كل هالمدة
  const CC_NET_MS = 8000;     // مهلة طلب manifest من المتصفح
  let ccNative = null;        // آخر حالة معروفة من التطبيق {v, toast}
  let ccBusy = false;
  function ccHasBridge() {
    return !!(window.AndroidApp && typeof window.AndroidApp.checkContent === "function" && typeof window.AndroidApp.contentStatus === "function");
  }
  function ccReadNative(boot) {
    if (!window.AndroidApp || typeof window.AndroidApp.contentStatus !== "function") return null;
    try {
      const s = JSON.parse(window.AndroidApp.contentStatus() || "{}");
      const n = Number(s.contentVersion) || 0;
      // علامة toast تُمسح عند القراءة: نحفظها فقط عند الإقلاع ليعرضها initContentToast
      ccNative = { v: Math.max(n, ccNative ? ccNative.v : 0), toast: !!boot && (!!s.toast || !!(ccNative && ccNative.toast)) };
      return ccNative;
    } catch (e) { return ccNative; }
  }
  function ccVersion() {
    const web = Number(DA.CONTENT_VERSION) || 0;
    // داخل التطبيق: رقم المحتوى المثبّت كما يعرفه التطبيق (مرة واحدة عند الإقلاع، ثم من الذاكرة)
    if (ccHasBridge()) { const st = ccNative || ccReadNative(); if (st && st.v) return st.v; }
    return web;
  }
  function ccRowHTML() {
    const n = ccVersion();
    return `<button type="button" class="trow cc-row" id="content-check">${ic("rotate-ccw")}<span class="pv"><b class="cc-title">افحص آخر تحديث</b><small class="cc-sub">${ccSubText(n)}</small></span>${ic("chevron-left", "chev")}</button>`;
  }
  function ccSubText(n) {
    const base = n ? "المحتوى الحالي: رقم " + n : "";
    const app = (window.AndroidApp && window.AndroidApp.version && window.AndroidApp.version()) || "";
    return base + (app ? (base ? " · " : "") + "التطبيق " + app : "");
  }
  function ccPaint(busy) {
    $$("#content-check").forEach(function (b) {
      b.classList.toggle("cc-busy", !!busy);
      b.disabled = !!busy;
      const t = b.querySelector(".cc-title"), sub = b.querySelector(".cc-sub");
      if (t) t.textContent = busy ? "عم يفحص…" : "افحص آخر تحديث";
      if (sub && !busy) { sub.textContent = ccSubText(ccVersion()); }
    });
  }
  function ccFetchRemote(cb) {
    let done = false;
    const finish = function (err, v, minN) { if (done) return; done = true; cb(err, v, minN); };
    const timer = setTimeout(function () { finish("timeout"); }, CC_NET_MS);
    if (typeof fetch !== "function") { clearTimeout(timer); finish("nofetch"); return; }
    try {
      fetch(CONTENT_MANIFEST_URL + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) {
        if (!r.ok) throw new Error("http " + r.status);
        return r.json();
      }).then(function (m) {
        clearTimeout(timer);
        finish(null, Number(m && m.contentVersion) || 0, Number(m && m.minNativeVersion) || 0);
      }).catch(function () { clearTimeout(timer); finish("net"); });
    } catch (e) { clearTimeout(timer); finish("net"); }
  }
  function ccEnd(msg) {
    ccBusy = false;
    ccPaint(false);
    avPaint();
    if (msg) toast(msg);
  }
  function ccLatestMsg() {
    const n = ccVersion();
    return n ? "عندك آخر تحديث ✓ (المحتوى رقم " + n + ")" : "عندك آخر تحديث ✓";
  }
  function onContentCheckTap() {
    if (ccBusy) return;
    if (!ccHasBridge()) {
      // متصفح عادي: إعادة تحميل من الخادم
      try {
        const u = new URL(location.href);
        u.searchParams.set("_r", String(Date.now()));
        location.replace(u.toString());
      } catch (e) { location.reload(); }
      return;
    }
    if (navigator.onLine === false) { toast("ما في نت، جرّب بعدين"); return; }
    ccBusy = true;
    ccPaint(true);
    avPaint();
    const before = ccVersion();
    try { window.AndroidApp.checkContent("1"); } catch (e) { ccEnd("ما في نت، جرّب بعدين"); return; }
    // التطبيق لا يخبر الصفحة إذا كان المحتوى حالياً أو فشل: نسأل الخادم بأنفسنا
    ccFetchRemote(function (err, remote, minNative) {
      if (!ccBusy) return;
      if (err) { ccEnd("ما في نت، جرّب بعدين"); return; }
      let nativeCode = 0;
      try { nativeCode = window.AndroidApp.versionCode ? Number(window.AndroidApp.versionCode()) || 0 : 0; } catch (e) {}
      const needsApk = minNative > 0 && nativeCode > 0 && minNative > nativeCode;
      if (remote <= before || needsApk) { avContentNewer = false; ccEnd(ccLatestMsg()); return; }
      // في تحديث أحدث: ننتظر حتى يطبّقه التطبيق ويعيد تحميل الصفحة
      const started = Date.now();
      const poll = function () {
        if (!ccBusy) return;
        const st = ccReadNative(false); // contentStatus(): ارتفع رقم المحتوى = طُبّق التحديث والصفحة ستُعاد
        if (st && st.v > before) return;
        if (Date.now() - started >= CC_WAIT_MS) { ccEnd("ما في نت، جرّب بعدين"); return; }
        setTimeout(poll, 500);
      };
      setTimeout(poll, 500);
    });
  }
  // ---------- هل يوجد تحديث؟ (توهّج أخضر حول زر «افحص آخر تحديث») ----------
  const APP_VERSION_URL = "https://abdbadwan91-blip.github.io/deutsch-im-alltag/app/version.json";
  let avContentNewer = false;   // محتوى أحدث على الخادم (يمكن للتطبيق تنزيله)
  let avApkNewer = false;       // نسخة تطبيق (APK) أحدث
  let avApkName = "";
  let avBusy = false, avAgain = false;
  function avInstalledCode() {
    try { return window.AndroidApp && window.AndroidApp.versionCode ? Number(window.AndroidApp.versionCode()) || 0 : 0; } catch (e) { return 0; }
  }
  function avFetchJson(url, cb) {
    let done = false;
    const finish = function (err, o) { if (done) return; done = true; cb(err, o); };
    const timer = setTimeout(function () { finish("timeout"); }, CC_NET_MS);
    if (typeof fetch !== "function") { clearTimeout(timer); finish("nofetch"); return; }
    try {
      fetch(url + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) {
        if (!r.ok) throw new Error("http " + r.status);
        return r.json();
      }).then(function (o) { clearTimeout(timer); finish(null, o); })
        .catch(function () { clearTimeout(timer); finish("net"); });
    } catch (e) { clearTimeout(timer); finish("net"); }
  }
  function avCheck() {
    if (avBusy) { avAgain = true; return; }
    avBusy = true;
    let pending = 2;
    const end = function () {
      pending--;
      if (pending > 0) return;
      avBusy = false;
      avPaint();
      if (avAgain) { avAgain = false; avCheck(); }
    };
    avFetchJson(CONTENT_MANIFEST_URL, function (err, m) {
      if (!err && m) {
        const remote = Number(m.contentVersion) || 0;
        const minN = Number(m.minNativeVersion) || 0;
        const code = avInstalledCode();
        const needsApk = minN > 0 && code > 0 && minN > code;
        avContentNewer = remote > ccVersion() && !needsApk;
      }
      end(); // عند فشل الشبكة نُبقي الحالة السابقة
    });
    if (window.AndroidApp && avInstalledCode() > 0) {
      avFetchJson(APP_VERSION_URL, function (err, v) {
        if (!err && v) {
          avApkNewer = (Number(v.versionCode) || 0) > avInstalledCode();
          avApkName = v.versionName || "";
        }
        end();
      });
    } else end();
  }
  function avAny() {
    const nativeApk = updState.kind === "newer" || updState.kind === "needPerm" || updState.kind === "progress";
    return avContentNewer || avApkNewer || nativeApk;
  }
  function avPaint() {
    const on = avAny();
    $$("#content-check").forEach(function (b) { b.classList.toggle("cc-avail", on && !ccBusy); });
    $$(".upd-dot").forEach(function (d) { d.classList.toggle("hidden", !on); d.classList.toggle("pulse", on); });
  }
  function bindContentCheck() {
    const b = $("#content-check");
    if (b) { b.onclick = onCombinedUpdateTap; avPaint(); }
    avCheck(); // بهدوء عند عرض صفحة «المزيد»
  }
  // زر واحد «افحص آخر تحديث»:
  // - دائماً فحص محتوى إجباري حقيقي: AndroidApp.checkContent("1") + جلب content/manifest.json طازجاً (بلا تخزين مؤقت).
  //   التوهّج مجرّد إشارة، ولا يعتمد عليه الضغط أبداً.
  // - وبالتوازي نفحص نسخة التطبيق (APK) عند الخادم طازجةً: إن وُجدت نسخة أحدث نبدأ مسار التنزيل/التثبيت الأصلي
  //   (نفس ما كان يفعله زر «آخر التحديثات»)، وإلا نكمل بنتيجة فحص المحتوى.
  let avWaitApkTap = false, avApkTapTimer = null;
  function onCombinedUpdateTap() {
    if (ccBusy) return;
    if (!ccHasBridge()) { onContentCheckTap(); return; } // متصفح عادي: إعادة تحميل من الخادم
    if (navigator.onLine === false) { toast("ما في نت، جرّب بعدين"); return; }
    const k = updState.kind;
    if (k === "needPerm" || k === "progress") { onUpdateTap(); onContentCheckTap(); return; }
    ccBusy = true;
    ccPaint(true);
    avPaint();
    const before = ccVersion();
    try { window.AndroidApp.checkContent("1"); } catch (e) {}
    // فحص نسخة التطبيق طازجاً من الخادم (لا نعتمد على حالة التوهّج)
    let apk = { done: false, newer: false, name: "", notes: "" };
    if (avInstalledCode() > 0) {
      avFetchJson(APP_VERSION_URL, function (err, v) {
        apk.done = true;
        if (!err && v) {
          apk.newer = (Number(v.versionCode) || 0) > avInstalledCode();
          apk.name = v.versionName || "";
          apk.notes = v.notes || "";
          avApkNewer = apk.newer;
        }
      });
    } else apk.done = true;
    ccFetchRemote(function (err, remote, minNative) {
      if (!ccBusy) return;
      const started = Date.now();
      const decide = function () {
        if (!ccBusy) return;
        if (!apk.done && Date.now() - started < CC_NET_MS + 500) { setTimeout(decide, 250); return; }
        const nativeNewer = updState.kind === "newer";
        if ((apk.newer || nativeNewer) && window.AndroidApp.checkUpdate) { ccStartApkFlow(apk); return; }
        if (err) { ccEnd("ما في نت، جرّب بعدين"); return; }
        let nativeCode = avInstalledCode();
        const needsApk = minNative > 0 && nativeCode > 0 && minNative > nativeCode;
        if (remote <= before || needsApk) { avContentNewer = false; ccEnd(ccLatestMsg()); return; }
        avWaitForApply(before);
      };
      decide();
    });
  }
  function avWaitForApply(before) {
    // في تحديث محتوى أحدث: ننتظر حتى يطبّقه التطبيق ويعيد تحميل الصفحة
    const started = Date.now();
    const poll = function () {
      if (!ccBusy) return;
      const st = ccReadNative(false); // contentStatus(): ارتفع رقم المحتوى = طُبّق التحديث والصفحة ستُعاد
      if (st && st.v > before) return;
      if (Date.now() - started >= CC_WAIT_MS) { ccEnd("ما في نت، جرّب بعدين"); return; }
      setTimeout(poll, 500);
    };
    setTimeout(poll, 500);
  }
  // نسخة تطبيق أحدث: نطلب من التطبيق تحديث معلوماته (checkUpdate "1") ثم نبدأ التنزيل عند وصول الرد
  function ccStartApkFlow(apk) {
    updState.kind = "newer";
    if (apk.name) updState.versionName = apk.name;
    if (apk.notes) updState.notes = apk.notes;
    avWaitApkTap = true;
    try { window.AndroidApp.checkUpdate("1"); } catch (e) {}
    avApkTapTimer = setTimeout(function () {
      if (!avWaitApkTap) return;
      avWaitApkTap = false;
      try { window.AndroidApp.startUpdate(); } catch (e) {}
      ccBusy = false;
      ccPaint(false);
      avPaint();
    }, 6000);
  }

  function renderMore() {
    document.title = "المزيد – Sprich einfach";
    setGroupTheme(null);
    const theme = (store.settings && store.settings.theme) || "system";
    view.innerHTML = `<section class="page more-page">
      <h1>${ic("settings")} المزيد</h1>
      <div class="tlist">
        <a class="trow" href="#/help">${ic("info")}<span class="pv"><b>طريقة الاستخدام وأرقام مهمة</b><small>النقر على الكلمات، المراجعة، الصوت والطباعة</small></span>${ic("chevron-left", "chev")}</a>
        <a class="trow" href="#/stats">${ic("chart-column")}<span class="pv"><b>إحصاءاتي</b><small>الأيام المتتالية، الدقائق والكلمات</small></span>${ic("chevron-left", "chev")}</a>
        <a class="trow" href="#/backup">${ic("share")}<span class="pv"><b>نسخ احتياطي / نقل</b><small>يدوي، بين الموقع والهاتف بلا حساب</small></span>${ic("chevron-left", "chev")}</a>
        <a class="trow" href="#/words">${ic("bookmark")}<span class="pv"><b>كلماتي المحفوظة</b><small>${store.words.length ? store.words.length + " كلمة" : "احفظ كلمات من الحوارات"}</small></span>${ic("chevron-left", "chev")}</a>
        <button type="button" class="trow" id="more-voice">${ic("volume-2")}<span class="pv"><b>إعدادات الصوت</b><small>الصوت المدمج وسرعة القراءة</small></span>${ic("chevron-left", "chev")}</button>
        ${window.AndroidApp ? `<button type="button" class="trow" id="more-phone">${ic("smartphone")}<span class="pv"><b>إعدادات الهاتف</b><small>بطاقة القفل ومنبّه الدراسة</small></span>${ic("chevron-left", "chev")}</button>` : `<a class="trow app-dl-row" href="app/deutsch-im-alltag.apk" download="deutsch-im-alltag.apk">${ic("download")}<span class="pv"><b>حمّل تطبيق الهاتف (أندرويد)</b><small>APK، يعمل دون إنترنت، ثم اسمح بالتثبيت من مصادر غير معروفة</small></span>${ic("chevron-left", "chev")}</a>`}
        ${ccRowHTML()}
      </div>
      ${requestDialogButtonHTML()}
      <h2 class="grp-h">${ic("moon")} المظهر</h2>
      <div class="seg theme-seg" role="radiogroup">
        <button type="button" data-th="system" class="${theme === "system" ? "on" : ""}">تلقائي</button>
        <button type="button" data-th="light" class="${theme === "light" ? "on" : ""}">فاتح</button>
        <button type="button" data-th="dark" class="${theme === "dark" ? "on" : ""}">داكن</button>
      </div>
      <h2 class="grp-h">${ic("rotate-ccw")} التقدّم</h2>
      <button type="button" class="btn" id="reset">${ic("rotate-ccw")} مسح كل التقدّم والكلمات</button>
    </section>`;
    const vo = $("#more-voice"); if (vo) vo.onclick = openVoiceDialog;
    const ph = $("#more-phone"); if (ph) ph.onclick = function () { window.AndroidApp.openSettings(); };
    bindContentCheck();
    $$(".theme-seg button").forEach(function (b) {
      b.onclick = function () {
        store.settings.theme = b.dataset.th; save(); applyTheme(); renderMore();
      };
    });
    bindDailyGoalCard();
    bindRequestDialog();
    const rst = $("#reset"); if (rst) rst.onclick = function () { if (confirm("هل تريد فعلاً مسح كل التقدّم؟")) { store.done = {}; store.scores = {}; store.words = []; store.review = []; store.favs = []; store.stats = { last: "", streak: 0, days: {} }; save(); toast("تم المسح."); } };
  }

  // ---------- اختبر حالك: اختبار تفاعلي باللمس فقط (بدون كتابة) ----------
  // كل النصوص (الألمانية والعربية) تُؤخذ حرفياً من الحوارات والقوائم الموجودة؛ لا ترجمات جديدة.
  const QZ_LEVELS = [{ id: "s", ar: "بسيط", n: 10 }, { id: "m", ar: "متوسط", n: 20 }, { id: "x", ar: "مكثّف", n: 30 }];
  const QZ_T = {
    gap: ["أكمل الفراغ", "text-select"],
    sent: ["اختر الجملة الصحيحة", "list-checks"],
    reply: ["اختر الرد المناسب", "messages-square"],
    mde: ["ما معنى الكلمة؟", "languages"],
    mar: ["اختر الكلمة الألمانية", "languages"],
    order: ["رتّب الكلمات", "layout-grid"],
    listen: ["استمع واختر", "headphones"],
  };
  const QZ_STOP = new Set(("aber alle allem allen aller alles also auch auf aus bei beim bin bis bist bitte dann dass dazu dein deine deinem deinen deiner dem den denn der des dich die dies diese diesem diesen dieser dir doch dort du durch ein eine einem einen einer eines er es etwas euch euer eure für gegen gibt gut habe haben hast hat hatte hier ich ihm ihn ihnen ihr ihre ihrem ihren ihrer im in ins ist ja jetzt kann kein keine keinen können könnte mal man mein meine meinem meinen meiner mich mir mit muss müssen nach nein nicht noch nur ob oder ohne schon sehr sein seine seinem seinen sich sie sind so soll sollte um und uns unser unsere von vor war wäre was weil wenn wer werde werden wie wir wird wo zu zum zur über danke dass gerne genau also okay klar").split(" "));
  const QZ_GENERIC = /^(ja|nein|okay|ok|gut|danke|genau|alles klar|natürlich|klar|gerne|gern|super|prima|stimmt|richtig|einverstanden|kein problem|sehr gut|das ist gut|in ordnung|bitte|tschüss|auf wiedersehen|hallo|guten tag)\b/i;
  const QZ_PUNCT = /[.,!?;:„“"()…«»]/g;
  const qzNorm = (s) => String(s || "").toLowerCase().replace(/[.,!?;:„“"()…«»–\-]/g, " ").replace(/\s+/g, " ").trim();
  const qzArNorm = (s) => String(s || "").replace(/[\u064B-\u0652\u0640]/g, "").replace(/[()«»"،.؟!:]/g, " ").replace(/\s+/g, " ").trim();
  const qzCore = (tok) => tok.replace(QZ_PUNCT, "");
  const QZ_AR_STOP = ["في", "من", "على", "إلى", "الى", "عن", "مع", "أو", "او", "أن", "ان", "ما", "لا", "هل", "هذا", "هذه", "ذلك", "التي", "الذي", "كل", "عند", "بعد", "قبل", "شيء"];
  const qzArWords = (s) => s.split(/[\s\/،,]+/).map(function (w) { return w.replace(/^(و|ف|ب|ل)?ال/, "").replace(/[ةه]$/, ""); }).filter(function (w) { return w.length >= 3 && QZ_AR_STOP.indexOf(w) < 0; });
  function qzShuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function qzLemma(v) { return String(v).replace(/^(der|die|das)\s+/i, "").split(/[,(\/]/)[0].trim(); }
  function qzHead(v) { return String(v).split(",")[0].replace(/\s*\([^)]*\)\s*/g, " ").split(" / ")[0].trim(); }
  let qzSel = { ids: [], multi: false, level: "s" };
  let qz = null;
  function qzSources() {
    const cat = (DA.catalog && DA.catalog.dialogues) || [];
    const cnt = {};
    cat.forEach(function (c) { cnt[c.topic] = (cnt[c.topic] || 0) + 1; });
    const out = [];
    Object.keys(DA.topics || {}).forEach(function (t) {
      if (!cnt[t]) return;
      const T = DA.topics[t];
      out.push({ id: t, ar: T.ar, de: T.de, icon: T.icon, color: T.color, sub: cnt[t] + " حواراً" });
    });
    (DA.listMeta || []).forEach(function (m) {
      out.push({ id: "list-" + m.id, ar: m.ar, de: m.de, icon: m.icon, color: m.color, sub: listCount(m.id) + " عبارة وكلمة" });
    });
    return out;
  }
  function qzKey(ids) { return ids.slice().sort().join("+"); }
  function qzBest(ids) { const b = store.quizBest && store.quizBest[qzKey(ids)]; return b ? b.b : null; }
  function qzEnsure(ids, cb) {
    const cat = (DA.catalog && DA.catalog.dialogues) || [];
    const packs = [];
    ids.forEach(function (id) {
      if (id.indexOf("list-") === 0) { const lm = DA.listInfo(id.slice(5)); packs.push(lm && lm.pack ? lm.pack : id.slice(5)); return; }
      cat.forEach(function (c) { if (c.topic === id && c.pack && packs.indexOf(c.pack) < 0) packs.push(c.pack); });
    });
    DA.ensurePacks(packs, cb);
  }
  function qzFindLine(d, lemma) {
    const lw = lemma.toLowerCase();
    if (!lw || lw.length < 3) return { li: -1, si: 0 };
    for (let li = 0; li < d.lines.length; li++) {
      const des = d.lines[li][1].split(" | ");
      for (let si = 0; si < des.length; si++) if (des[si].toLowerCase().indexOf(lw) >= 0) return { li: li, si: si };
    }
    return { li: -1, si: 0 };
  }
  // جمع المادة من المواضيع المختارة
  function qzPool(ids) {
    const P = { sent: [], line: [], vocab: [], reply: [] };
    ids.forEach(function (id) {
      if (id.indexOf("list-") === 0) {
        const lid = id.slice(5);
        if (!DA.lists[lid]) return;
        const d = listPseudo(lid);
        d.items.forEach(function (it) {
          if (it.o || it.x) return; // «للفهم فقط» و«خشن» لا تدخل الاختبار
          const de = String(it.de).replace(/ \| /g, " "), ar = String(it.ar).replace(/ \| /g, " ");
          if (!de || !ar) return;
          const x = { d: d, li: it.i, de: de, ar: ar, src: id, did: lid, list: true };
          P.line.push(x); P.sent.push(x);
          if (de.split(" ").length <= 4) P.vocab.push({ d: d, li: it.i, de: de, ar: ar, head: de, src: id, did: lid, list: true });
        });
        return;
      }
      DA.dialogues.forEach(function (d) {
        if (d.topic !== id || !d.lines) return;
        d.lines.forEach(function (l, li) {
          if (l[3] && l[3].off) return; // جمل مسيئة للفهم فقط: لا تدخل الاختبار
          const des = l[1].split(" | "), ars = l[2].split(" | ");
          P.line.push({ d: d, li: li, de: des.join(" "), ar: ars.join(" "), src: id, did: d.id });
          des.forEach(function (s, si) { if (ars[si]) P.sent.push({ d: d, li: li, si: si, de: s.trim(), ar: ars[si].trim(), src: id, did: d.id }); });
          const nx = d.lines[li + 1];
          if (nx && nx[0] !== l[0] && !(nx[3] && nx[3].off)) {
            P.reply.push({ d: d, li: li, ri: li + 1, q: des.join(" "), qar: ars.join(" "), de: nx[1].replace(/ \| /g, " "), ar: nx[2].replace(/ \| /g, " "), src: id, did: d.id });
          }
        });
        (d.vocab || []).forEach(function (v) {
          if (!v[0] || !v[1]) return;
          const f = qzFindLine(d, qzLemma(v[0]));
          P.vocab.push({ d: d, li: f.li, si: f.si, de: v[0], ar: v[1], head: qzHead(v[0]), src: id, did: d.id, word: true });
        });
      });
    });
    return P;
  }
  const qzWords = (s) => s.split(/\s+/).filter(Boolean);
  // خيارات خاطئة من نفس الموضوع: معقولة لكنها ليست صحيحة أبداً
  function qzDistract(cands, n, target, okFn, getText) {
    const seen = [qzNorm(getText(target))];
    const out = [];
    const sh = qzShuffle(cands.slice());
    for (let i = 0; i < sh.length && out.length < n; i++) {
      const c = sh[i], t = qzNorm(getText(c));
      if (!t || seen.indexOf(t) >= 0 || !okFn(c)) continue;
      seen.push(t); out.push(c);
    }
    return out.length === n ? out : null;
  }
  function qzSameFirst(c, x) { return c.src === x.src; }
  function qzBuild(type, x, P, ctx) {
    // النصوص الدينية تُعرض كما هي حرفياً: لا فراغات ولا ترتيب كلمات فيها
    if ((type === "gap" || type === "order") && (x.src === "list-islam" || x.src === "religion")) return null;
    if (type === "gap") {
      const toks = qzWords(x.de);
      if (toks.length < 4 || toks.length > 16) return null;
      const vocabLem = P.vocab.filter(function (v) { return v.did === x.did; }).map(function (v) { return qzLemma(v.de).toLowerCase(); });
      const cand = [];
      toks.forEach(function (t, j) {
        const c = qzCore(t);
        if (j === 0 || c.length < 4 || !/^[A-Za-zÄÖÜäöüß]+$/.test(c) || QZ_STOP.has(c.toLowerCase())) return;
        cand.push({ j: j, c: c, v: vocabLem.indexOf(c.toLowerCase()) >= 0 });
      });
      if (!cand.length) return null;
      const pref = cand.filter(function (c) { return c.v; });
      const pick = qzShuffle(pref.length ? pref : cand)[0];
      const noun = /^[A-ZÄÖÜ]/.test(pick.c);
      const bank = ctx.bank;
      const lower = pick.c.toLowerCase();
      const opts = qzDistract(bank, 3, { w: pick.c }, function (w) {
        const wl = w.w.toLowerCase();
        if (/^[A-ZÄÖÜ]/.test(w.w) !== noun) return false;
        if (Math.abs(w.w.length - pick.c.length) > 4) return false;
        if (wl.slice(0, 4) === lower.slice(0, 4) || lower.indexOf(wl) >= 0 || wl.indexOf(lower) >= 0) return false;
        if (w.src !== x.src) return false;
        // الجملة بعد التعبئة يجب ألا تكون جملة صحيحة موجودة في التطبيق
        const filled = toks.map(function (t, j) { return j === pick.j ? t.replace(pick.c, w.w) : t; }).join(" ");
        return !ctx.sentSet[qzNorm(filled)];
      }, function (w) { return w.w; });
      if (!opts) return null;
      const shown = toks.map(function (t, j) { return j === pick.j ? t.replace(pick.c, "\u2009_____\u2009") : t; }).join(" ");
      return { type: type, item: x, shown: shown, hint: x.ar, opts: qzShuffle([{ t: pick.c, ok: true }].concat(opts.map(function (w) { return { t: w.w, ok: false }; }))), de: true };
    }
    if (type === "sent" || type === "listen") {
      const n = qzWords(x.de).length;
      if (n < 4 || n > (type === "listen" ? 16 : 18)) return null;
      const tol = type === "listen" ? 4 : 5;
      if (type === "listen" && !((DA.audio[x.did] || 0) > x.li)) return null;
      const pool = type === "listen" ? P.line : P.sent;
      const xa = qzArNorm(x.ar);
      const opts = qzDistract(pool, 3, x, function (c) {
        const m = qzWords(c.de).length;
        return qzSameFirst(c, x) && m >= 4 && Math.abs(m - n) <= tol && qzArNorm(c.ar) !== xa;
      }, function (c) { return c.de; });
      if (!opts) return null;
      return { type: type, item: x, hint: type === "sent" ? x.ar : "", opts: qzShuffle([{ t: x.de, ok: true }].concat(opts.map(function (c) { return { t: c.de, ok: false }; }))), de: true };
    }
    if (type === "reply") {
      const n = qzWords(x.de).length, qn = qzWords(x.q).length;
      if (n < 3 || n > 22 || qn > 26) return null;
      const opts = qzDistract(P.reply, 3, x, function (c) {
        const m = qzWords(c.de).length;
        // ردود عامة مثل «Ja, gerne.» قد تصلح لأي سؤال: لا نستعملها كخيار خاطئ
        if (m < 5 || QZ_GENERIC.test(c.de)) return false;
        return qzSameFirst(c, x) && c.did !== x.did && m <= 22 && Math.abs(m - n) <= 8 && qzArNorm(c.ar) !== qzArNorm(x.ar);
      }, function (c) { return c.de; });
      if (!opts) return null;
      return { type: type, item: { d: x.d, li: x.ri, de: x.de, ar: x.ar, src: x.src, did: x.did }, pli: x.li, shown: x.q, hint: x.qar, opts: qzShuffle([{ t: x.de, ok: true }].concat(opts.map(function (c) { return { t: c.de, ok: false }; }))), de: true };
    }
    if (type === "mde" || type === "mar") {
      const xa = qzArNorm(x.ar), xl = qzLemma(x.de).toLowerCase();
      const parts = xa.split(/\s*\/\s*/);
      const opts = qzDistract(P.vocab, 3, x, function (c) {
        const ca = qzArNorm(c.ar);
        if (c.src !== x.src || ca === xa || qzLemma(c.de).toLowerCase() === xl) return false;
        const cp = ca.split(/\s*\/\s*/);
        if (cp.some(function (p) { return parts.indexOf(p) >= 0; })) return false;
        if (ca.indexOf(xa) >= 0 || xa.indexOf(ca) >= 0) return false;
        // لا خيار خاطئ يشارك الجواب كلمة عربية أساسية (تفادياً لمرادف صحيح بالصدفة)
        const cw = qzArWords(ca);
        if (qzArWords(xa).some(function (w) { return cw.indexOf(w) >= 0; })) return false;
        return true;
      }, function (c) { return type === "mde" ? c.ar : c.de; });
      if (!opts) return null;
      const ok = { t: type === "mde" ? x.ar : x.de, ok: true };
      return { type: type, item: x, shown: type === "mde" ? x.de : x.ar, opts: qzShuffle([ok].concat(opts.map(function (c) { return { t: type === "mde" ? c.ar : c.de, ok: false }; }))), de: type === "mar" };
    }
    if (type === "order") {
      const toks = qzWords(x.de);
      if (toks.length < 3 || toks.length > 8 || toks.some(function (t) { return t.length > 22; })) return null;
      let sh = toks.slice(), tries = 0;
      do { qzShuffle(sh); tries++; } while (sh.join(" ") === toks.join(" ") && tries < 8);
      if (sh.join(" ") === toks.join(" ")) return null;
      return { type: type, item: x, hint: x.ar, toks: toks, chips: sh.map(function (t, i) { return { t: t, i: i }; }) };
    }
    return null;
  }
  function qzItemKey(type, x) { return (type === "mde" || type === "mar" ? "v:" : "s:") + x.did + "/" + x.li + "/" + (x.si || 0) + "/" + qzNorm(x.de).slice(0, 30); }
  function qzMake(ids, n) {
    const P = qzPool(ids);
    // كل الجمل المحمّلة في التطبيق (لا فقط المختارة): الخيار الخاطئ في «أكمل الفراغ» يجب ألا يكوّن جملة موجودة
    const sentSet = {};
    DA.dialogues.forEach(function (d) { (d.lines || []).forEach(function (l) { sentSet[qzNorm(l[1])] = 1; l[1].split(" | ").forEach(function (t) { sentSet[qzNorm(t)] = 1; }); }); });
    Object.keys(DA.lists || {}).forEach(function (id) { DA.lists[id].forEach(function (c) { c.items.forEach(function (it) { sentSet[qzNorm(it.de)] = 1; String(it.de).split(" | ").forEach(function (t) { sentSet[qzNorm(t)] = 1; }); }); }); });
    const bankMap = {};
    P.sent.forEach(function (s) {
      qzWords(s.de).forEach(function (t, j) {
        const c = qzCore(t);
        if (j === 0 || c.length < 4 || !/^[A-Za-zÄÖÜäöüß]+$/.test(c) || QZ_STOP.has(c.toLowerCase())) return;
        const k = s.src + "|" + c;
        if (!bankMap[k]) bankMap[k] = { w: c, src: s.src };
      });
    });
    const ctx = { sentSet: sentSet, bank: Object.keys(bankMap).map(function (k) { return bankMap[k]; }) };
    const src = { gap: P.sent, sent: P.sent, listen: P.line, reply: P.reply, mde: P.vocab, mar: P.vocab, order: P.sent };
    const types = Object.keys(src).filter(function (t) { return src[t].length; });
    const used = {}, qs = [];
    let seq = [];
    let guard = 0;
    while (qs.length < n && guard < n * 12) {
      guard++;
      if (!seq.length) seq = qzShuffle(types.slice());
      const type = seq.shift();
      const pool = qzShuffle(src[type].slice());
      let made = null;
      for (let k = 0; k < pool.length && k < 60 && !made; k++) {
        const x = pool[k], key = qzItemKey(type, x);
        if (used[key] && guard < n * 8) continue;
        const q = qzBuild(type, x, P, ctx);
        if (q) { made = q; used[key] = 1; }
      }
      if (made) qs.push(made);
    }
    // لا نضع نوعين متطابقين متتاليين إن أمكن
    for (let i = 1; i < qs.length; i++) {
      if (qs[i].type === qs[i - 1].type) {
        for (let j = i + 1; j < qs.length; j++) if (qs[j].type !== qs[i - 1].type) { const t = qs[i]; qs[i] = qs[j]; qs[j] = t; break; }
      }
    }
    return qs;
  }
  // للاختبارات الآلية فقط
  DA._quiz = { make: function (ids, n) { return qzMake(ids, n); }, state: function () { return qz; } };

  // ----- شاشة الإعداد -----
  function renderQuizSetup(pre) {
    Player.stop();
    document.title = "اختبر حالك – Sprich einfach";
    setGroupTheme(null);
    if (!store.quizPrefs) store.quizPrefs = { level: "s" };
    qzSel.level = store.quizPrefs.level || "s";
    const srcs = qzSources();
    const valid = function (id) { return srcs.some(function (s) { return s.id === id; }); };
    if (pre) {
      const ids = pre.split(",").filter(valid);
      if (ids.length) { qzSel.ids = ids; qzSel.multi = ids.length > 1; }
    }
    qzSel.ids = qzSel.ids.filter(valid);
    qz = null;
    const L = function () { return QZ_LEVELS.find(function (l) { return l.id === qzSel.level; }) || QZ_LEVELS[0]; };
    view.innerHTML = `<section class="page qz-page qz-setup">
      <h1>${ic("badge-check")} اختبر حالك</h1>
      <p class="tsub">اختر موضوعاً، أو اضغط «تحديد» لتختار عدة مواضيع، ثم اختر المستوى. لا كتابة أبداً — فقط لمس.</p>
      <h2 class="grp-h">المستوى</h2>
      <div class="seg qz-lv" role="radiogroup">${QZ_LEVELS.map(function (l) { return `<button type="button" data-lv="${l.id}" class="${qzSel.level === l.id ? "on" : ""}" role="radio" aria-checked="${qzSel.level === l.id}">${l.ar}<small>${l.n} سؤالاً</small></button>`; }).join("")}</div>
      <div class="qz-bar-h"><h2 class="grp-h">الموضوع</h2>
        <div class="qz-selbtns"><button type="button" class="btn sm ${qzSel.multi ? "on" : ""}" id="qz-multi">${ic("list-checks")} تحديد</button>
        <button type="button" class="btn sm ${qzSel.multi ? "" : "hidden"}" id="qz-all">الكل</button>
        <button type="button" class="btn sm ${qzSel.multi ? "" : "hidden"}" id="qz-none">مسح</button></div></div>
      <div class="qz-topics ${qzSel.multi ? "multi" : ""}">${srcs.map(function (s) {
        const b = qzBest([s.id]);
        return `<button type="button" class="qz-tp" data-id="${s.id}" aria-pressed="false" style="--tc:${s.color}">
          <span class="qz-ck">${ic("check")}</span><span class="tico" style="background:${s.color}">${ic(s.icon)}</span>
          <span class="pv"><b>${esc(s.ar)}</b><small>${esc(s.sub)}${b != null ? ` · <span class="qz-best">أفضل ${b}%</span>` : ""}</small></span></button>`;
      }).join("")}</div>
      <div class="qz-start-bar"><button type="button" class="btn primary qz-start" id="qz-start" disabled>${ic("play")} <span id="qz-start-l"></span></button></div>
    </section>`;
    const paint = function () {
      $$(".qz-tp").forEach(function (b) { const on = qzSel.ids.indexOf(b.dataset.id) >= 0; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      $(".qz-topics").classList.toggle("multi", qzSel.multi);
      $("#qz-multi").classList.toggle("on", qzSel.multi);
      $("#qz-all").classList.toggle("hidden", !qzSel.multi);
      $("#qz-none").classList.toggle("hidden", !qzSel.multi);
      const st = $("#qz-start"), n = qzSel.ids.length;
      st.disabled = !n;
      const one = n === 1 ? srcs.find(function (s) { return s.id === qzSel.ids[0]; }) : null;
      $("#qz-start-l").textContent = !n ? "اختر موضوعاً أولاً" : "ابدأ: " + L().n + " سؤالاً · " + (one ? one.ar : n + " مواضيع");
    };
    $$(".qz-lv button").forEach(function (b) { b.onclick = function () {
      qzSel.level = b.dataset.lv; store.quizPrefs.level = qzSel.level; save();
      $$(".qz-lv button").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); });
      paint();
    }; });
    $$(".qz-tp").forEach(function (b) { b.onclick = function () {
      const id = b.dataset.id, i = qzSel.ids.indexOf(id);
      if (qzSel.multi) { if (i >= 0) qzSel.ids.splice(i, 1); else qzSel.ids.push(id); }
      else qzSel.ids = [id];
      paint();
    }; });
    $("#qz-multi").onclick = function () {
      qzSel.multi = !qzSel.multi;
      if (!qzSel.multi && qzSel.ids.length > 1) qzSel.ids = qzSel.ids.slice(0, 1);
      paint();
    };
    $("#qz-all").onclick = function () { qzSel.ids = srcs.map(function (s) { return s.id; }); paint(); };
    $("#qz-none").onclick = function () { qzSel.ids = []; paint(); };
    $("#qz-start").onclick = function () { qzStart(qzSel.ids.slice(), L().n); };
    paint();
  }
  function qzStart(ids, n) {
    if (!ids.length) return;
    view.innerHTML = '<div class="empty da-load">جاري تحضير الاختبار…</div>';
    qzEnsure(ids, function () {
      const qs = qzMake(ids, n);
      if (!qs.length) { toast("لا توجد مادة كافية لهذا الاختيار."); renderQuizSetup(); return; }
      qz = { ids: ids, n: n, qs: qs, i: 0, res: [], retry: false };
      qzDraw();
    });
  }
  // ----- السؤال -----
  function qzOptHTML(o, k, de) {
    return `<button type="button" class="opt qz-opt ${de ? "de-o" : ""}" data-k="${k}" ${de ? 'lang="de" dir="ltr"' : 'dir="rtl"'}><span class="l">${"أبجد"[k] || k + 1}</span><span class="qz-ot">${esc(o.t)}</span></button>`;
  }
  function qzDraw() {
    if (!qz) return;
    const q = qz.qs[qz.i];
    if (!q) { qzResults(); return; }
    Player.stop();
    const T = QZ_T[q.type];
    const pct = Math.round((qz.i / qz.qs.length) * 100);
    let body = "";
    if (q.type === "gap") body = `<p class="qz-de" lang="de" dir="ltr">${esc(q.shown).replace(/_____/, '<span class="qz-blank">_____</span>')}</p><p class="qz-ar">${esc(q.hint)}</p>`;
    else if (q.type === "sent") body = `<p class="qz-ar big">${esc(q.hint)}</p>`;
    else if (q.type === "reply") body = `<div class="qz-say"><button type="button" class="ib qz-pplay" title="استمع">${ic("volume-2")}</button><div><p class="qz-de" lang="de" dir="ltr">${esc(q.shown)}</p><p class="qz-ar">${esc(q.hint)}</p></div></div><p class="qz-ask">ما الرد المناسب؟</p>`;
    else if (q.type === "mde") body = `<p class="qz-de word" lang="de" dir="ltr">${esc(q.shown)}</p>`;
    else if (q.type === "mar") body = `<p class="qz-ar big">${esc(q.shown)}</p>`;
    else if (q.type === "listen") body = `<div class="qz-listen"><button type="button" class="btn primary qz-lplay">${ic("volume-2")} استمع</button><span class="tsub">اضغط للاستماع مرة أخرى</span></div>`;
    else if (q.type === "order") body = `<p class="qz-ar big">${esc(q.hint)}</p><div class="qz-ans" lang="de" dir="ltr" aria-label="جملتك"></div><div class="qz-chips" lang="de" dir="ltr"></div>`;
    const opts = q.opts ? `<div class="opts qz-opts">${q.opts.map(function (o, k) { return qzOptHTML(o, k, q.de); }).join("")}</div>` : `<div class="qz-ord-acts"><button type="button" class="btn primary" id="qz-check" disabled>${ic("check")} تحقّق</button></div>`;
    view.innerHTML = `<section class="page qz-page qz-run">
      <div class="qz-top"><button type="button" class="ib qz-x" id="qz-x" title="إنهاء الاختبار">${ic("x")}</button>
        <div class="qz-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${qz.qs.length}" aria-valuenow="${qz.i}"><i style="width:${pct}%"></i></div>
        <span class="qz-n">${qz.i + 1} / ${qz.qs.length}</span></div>
      <div class="qz-type">${ic(T[1])} ${T[0]}</div>
      <div class="qz-body">${body}</div>
      ${opts}
      <div class="qz-fb hidden" id="qz-fb" aria-live="polite"></div>
      <div class="qz-next-bar hidden" id="qz-next-bar"><button type="button" class="btn primary qz-next" id="qz-next">${qz.i + 1 >= qz.qs.length ? "النتيجة" : "التالي"} ${ic("chevron-left")}</button></div>
    </section>`;
    window.scrollTo(0, 0);
    $("#qz-x").onclick = function () { if (confirm("هل تريد إنهاء الاختبار؟")) { Player.stop(); renderQuizSetup(); } };
    const pp = $(".qz-pplay"); if (pp) pp.onclick = function () { Player.playLine(q.item.d, q.pli); };
    const lp = $(".qz-lplay"); if (lp) { lp.onclick = function () { Player.playLine(q.item.d, q.item.li); }; setTimeout(function () { if (qz && qz.qs[qz.i] === q) Player.playLine(q.item.d, q.item.li); }, 250); }
    if (q.opts) {
      $$(".qz-opt").forEach(function (b) { b.onclick = function () { qzAnswer(+b.dataset.k); }; });
    } else qzOrderBind(q);
    $("#qz-next").onclick = function () { qz.i++; qzDraw(); };
  }
  function qzOrderBind(q) {
    const placed = [];
    const draw = function () {
      $(".qz-ans").innerHTML = placed.length ? placed.map(function (c, k) { return `<button type="button" class="qz-chip in" data-p="${k}">${esc(c.t)}</button>`; }).join("") : '<span class="qz-ph">اضغط الكلمات بالترتيب الصحيح</span>';
      $(".qz-chips").innerHTML = q.chips.map(function (c) { const used = placed.indexOf(c) >= 0; return `<button type="button" class="qz-chip ${used ? "used" : ""}" data-c="${c.i}" ${used ? "disabled aria-hidden=\"true\"" : ""}>${esc(c.t)}</button>`; }).join("");
      $$(".qz-ans .qz-chip").forEach(function (b) { b.onclick = function () { placed.splice(+b.dataset.p, 1); draw(); }; });
      $$(".qz-chips .qz-chip").forEach(function (b) { b.onclick = function () { const c = q.chips.find(function (x) { return x.i === +b.dataset.c; }); if (placed.indexOf(c) < 0) placed.push(c); draw(); }; });
      $("#qz-check").disabled = placed.length !== q.chips.length;
    };
    draw();
    $("#qz-check").onclick = function () {
      const got = placed.map(function (c) { return c.t; }).join(" ");
      const ok = got === q.toks.join(" ");
      $$(".qz-ans .qz-chip, .qz-chips .qz-chip").forEach(function (b) { b.disabled = true; });
      $(".qz-ans").classList.add(ok ? "right" : "wrong");
      $(".qz-chips").classList.add("hidden");
      $("#qz-check").remove();
      qzFeedback(q, ok, got);
    };
  }
  function qzAnswer(k) {
    const q = qz.qs[qz.i];
    if (q.answered) return;
    const ok = !!q.opts[k].ok;
    $$(".qz-opt").forEach(function (b, j) {
      b.disabled = true;
      if (q.opts[j].ok) b.classList.add("right");
      else if (j === k) b.classList.add("wrong");
    });
    qzFeedback(q, ok, q.opts[k].t);
  }
  function qzStarOn(q) {
    const x = q.item;
    if (q.type === "mde" || q.type === "mar") {
      if (x.list) return isFav(x.d.id, x.li);
      const k = wordKey(x.head || x.de);
      return (store.review || []).some(function (r) { return r.k === k; });
    }
    return isFav(x.d.id, x.li);
  }
  // النجمة: جملة ← «الجمل المفضلة»، كلمة من مفردات حوار ← «قائمة المراجعة» (نفس التخزين الموجود)
  function qzToggleStar(q) {
    const x = q.item;
    if ((q.type === "mde" || q.type === "mar") && !x.list) {
      const head = x.head || x.de, k = wordKey(head);
      if (!store.review) store.review = [];
      const j = store.review.findIndex(function (r) { return r.k === k; });
      if (j >= 0) { store.review.splice(j, 1); save(); toast("أُزيلت من «قائمة المراجعة»."); return false; }
      const now = Date.now();
      let sde = "", sar = "", li = x.li >= 0 ? x.li : 0;
      if (x.li >= 0 && x.d.lines[x.li]) { sde = x.d.lines[x.li][1].split(" | ")[x.si || 0] || ""; sar = x.d.lines[x.li][2].split(" | ")[x.si || 0] || ""; }
      const wa = !/\s/.test(k) && DA.wordAudio && DA.wordAudio[k] ? DA.wordAudio[k] : "";
      store.review.unshift({ k: k, de: head, ar: x.ar, sde: sde, sar: sar, src: x.d.id, li: li, title: x.d.title_ar || x.d.title || "", tp: x.d.topic || "", wa: wa, ap: false, n: 1, t: now, lt: now, ok: false, due: now, iv: 0, rep: 0, ef: 2.5 });
      save(); toast("★ أُضيفت إلى «قائمة المراجعة»"); return true;
    }
    const on = toggleFav(x.d, x.li);
    toast(on ? "★ أُضيفت إلى «الجمل المفضلة»" : "أُزيلت من المفضلة.");
    return on;
  }
  function qzSay(q) {
    const x = q.item;
    if ((q.type === "mde" || q.type === "mar") && !x.list) speakText(qzLemma(x.head || x.de), x.d, x.li >= 0 ? x.li : null);
    else Player.playLine(x.d, x.li);
  }
  function qzToolsHTML(q) {
    const on = qzStarOn(q), word = (q.type === "mde" || q.type === "mar") && !q.item.list;
    return `<span class="qz-tools"><button type="button" class="ib qz-say" title="استمع">${ic("volume-2")}</button>${word ? "" : `<button type="button" class="ib qz-shd" title="قلّد هذه الجملة">${ic("headphones")}</button>`}<button type="button" class="ib fav qz-star ${on ? "on" : ""}" aria-pressed="${on}" title="${word ? "أضف إلى قائمة المراجعة" : "أضف إلى الجمل المفضلة"}">${STAR}</button></span>`;
  }
  function qzBindTools(root, q) {
    const s = $(".qz-say", root); if (s) s.onclick = function () { qzSay(q); };
    const st = $(".qz-star", root); if (st) st.onclick = function () { const on = qzToggleStar(q); st.classList.toggle("on", on); st.setAttribute("aria-pressed", on); };
    const sh = $(".qz-shd", root); if (sh) sh.onclick = function () {
      $$("#shadow-box").forEach(function (e) { e.remove(); });
      const host = document.createElement("div"); host.id = "shadow-box"; host.className = "practice shadow-box";
      root.appendChild(host);
      openShadow(q.item.d, q.item.li);
    };
  }
  function qzAnswerHTML(q) {
    const x = q.item;
    return `<div class="qz-model"><p class="qz-de" lang="de" dir="ltr">${esc(x.de)}</p><p class="qz-ar">${arSayBtn(x.ar)}${esc(x.ar)}</p>${qzToolsHTML(q)}</div>`;
  }
  function qzFeedback(q, ok, given) {
    q.answered = true;
    qz.res[qz.i] = { ok: ok, given: given };
    const fb = $("#qz-fb");
    fb.className = "qz-fb " + (ok ? "ok" : "no");
    fb.innerHTML = `<div class="qz-verdict">${ic(ok ? "circle-check-big" : "circle-x")} ${ok ? "صح! أحسنت" : "غلط — الجواب الصحيح:"}</div>${qzAnswerHTML(q)}`;
    qzBindTools(fb, q);
    $("#qz-next-bar").classList.remove("hidden");
    const nb = $("#qz-next"); if (nb && nb.focus) try { nb.focus({ preventScroll: true }); } catch (e) {}
    // أظهر زر «التالي» فوق شريط التبويبات السفلي
    const tb = $(".tabbar"), r = $("#qz-next-bar").getBoundingClientRect();
    const limit = window.innerHeight - (tb ? tb.getBoundingClientRect().height : 64) - 12;
    if (r.bottom > limit) window.scrollBy(0, Math.max(0, Math.min(r.bottom - limit, fb.getBoundingClientRect().top - 70)));
  }
  // ----- النتيجة -----
  function qzResults() {
    Player.stop();
    const total = qz.qs.length;
    const right = qz.res.filter(function (r) { return r && r.ok; }).length;
    const pct = total ? Math.round((right / total) * 100) : 0;
    const key = qzKey(qz.ids);
    let isNew = false, best = null;
    if (!qz.retry) {
      if (!store.quizBest) store.quizBest = {};
      const prev = store.quizBest[key];
      if (!prev || pct > prev.b) { store.quizBest[key] = { b: pct, n: total, t: Date.now() }; isNew = !!prev && pct > 0; }
      noteStudy("quiz", pct);
      recordDailyProgress("quiz", key);
      save();
    }
    best = store.quizBest && store.quizBest[key] ? store.quizBest[key].b : null;
    const wrong = [];
    qz.qs.forEach(function (q, i) { if (!(qz.res[i] && qz.res[i].ok)) wrong.push({ q: q, r: qz.res[i] }); });
    const srcs = qzSources();
    const names = qz.ids.map(function (id) { const s = srcs.find(function (x) { return x.id === id; }); return s ? s.ar : id; });
    const msg = pct >= 90 ? "ممتاز!" : pct >= 70 ? "جيد جداً!" : pct >= 50 ? "جيد، تابع التدرّب" : "لا بأس — أعد الأخطاء وستتحسّن";
    view.innerHTML = `<section class="page qz-page qz-res">
      <h1>${ic("trophy")} نتيجتك</h1>
      <p class="tsub">${esc(names.length > 3 ? names.slice(0, 3).join("، ") + " و" + (names.length - 3) + " غيرها" : names.join("، "))}${qz.retry ? " · إعادة الأخطاء" : ""}</p>
      <div class="qz-score ${pct >= 70 ? "good" : pct >= 50 ? "mid" : "low"}"><b dir="ltr">${right} / ${total}</b><span dir="ltr">${pct}%</span><small>${msg}</small></div>
      ${!qz.retry && best != null ? `<p class="qz-bestline">${ic("award")} أفضل نتيجة لهذا الاختيار: <b dir="ltr">${best}%</b>${isNew ? ' <span class="tag ok">رقم قياسي</span>' : ""}</p>` : ""}
      <div class="qz-res-acts">
        ${wrong.length ? `<button type="button" class="btn primary" id="qz-retry">${ic("repeat")} أعد الأخطاء (${wrong.length})</button>` : ""}
        <button type="button" class="btn ${wrong.length ? "" : "primary"}" id="qz-new">${ic("rotate-ccw")} اختبار جديد</button>
      </div>
      ${wrong.length ? `<h2 class="grp-h">${ic("circle-x")} أخطاؤك</h2><div class="qz-mist">${wrong.map(function (w, k) {
        return `<div class="qz-mi" data-k="${k}"><div class="qz-mt">${ic(QZ_T[w.q.type][1])} ${QZ_T[w.q.type][0]}</div>${qzAnswerHTML(w.q)}${w.r && w.r.given ? `<p class="qz-given">إجابتك: <span ${w.q.de || w.q.type === "order" ? 'lang="de" dir="ltr"' : ""}>${esc(w.r.given)}</span></p>` : ""}</div>`;
      }).join("")}</div>` : `<div class="empty">${ic("party-popper")}<br>ولا خطأ! أحسنت.</div>`}
    </section>`;
    window.scrollTo(0, 0);
    $$(".qz-mi").forEach(function (el) { qzBindTools(el, wrong[+el.dataset.k].q); });
    const rt = $("#qz-retry"); if (rt) rt.onclick = function () {
      const qs = wrong.map(function (w) {
        const c = Object.assign({}, w.q); c.answered = false;
        if (c.opts) c.opts = qzShuffle(c.opts.slice());
        if (c.chips) c.chips = qzShuffle(c.chips.slice());
        return c;
      });
      qz = { ids: qz.ids, n: qs.length, qs: qs, i: 0, res: [], retry: true };
      qzDraw();
    };
    $("#qz-new").onclick = function () { const ids = qz.ids.slice(); qzSel.ids = ids; qzSel.multi = ids.length > 1; renderQuizSetup(); };
  }
  function quizBtnHTML(ids, label) {
    return `<a class="btn qz-entry" href="#/quiz/${ids.map(encodeURIComponent).join(",")}">${ic("badge-check")} ${esc(label || "اختبر حالك في هذا الموضوع")}</a>`;
  }

  function renderTopic(t) {
    const T = DA.topics[t]; document.title = (T.de || T.ar) + " – Sprich einfach";
    const gT = groupList().find(function (g) { return dialoguesInGroup(g).some(function (d) { return d.topic === t; }); }) || groupOfDialogue(dialogs().filter(function (d) { return d.topic === t; })[0]);
    setGroupTheme(gT);
    const all = dialogs().filter((d) => d.topic === t), dn = all.filter((d) => store.done[d.id]).length;
    const st = { q: "", lv: 0 };
    const groups = [{ id: "", ar: "الحوارات الأساسية", icon: "", color: "#0f172a" }, ...(DA.collections || [])];
    view.innerHTML = `<section class="dhead">
      <button type="button" class="back" id="t-back">${ic("arrow-right")} ${gT ? esc(gT.ar) : "رجوع"}</button>
      <div class="row"><div class="tico" style="background:${T.color || "var(--blue)"};width:52px;height:52px">${ic(T.icon)}</div>
      <div style="flex:1"><h1>${esc(T.ar)}</h1>${T.de ? `<div class="de-t" lang="de">${esc(T.de)}</div>` : ""}<p class="tsub">${all.length} حواراً في هذا الموضوع</p></div></div>
      <div class="lp">${dn}/${all.length} مكتمل<div class="bar"><i style="width:${all.length ? (dn / all.length) * 100 : 0}%"></i></div></div>
      <div class="qz-entry-row">${quizBtnHTML([t])}${qzBest([t]) != null ? `<span class="qz-best">أفضل نتيجة: ${qzBest([t])}%</span>` : ""}</div>
    </section>
    <div class="filters"><label class="search">${ic("search")}<input id="tq" placeholder="ابحث في هذا الموضوع…"></label></div>
    <div class="pickrow"><button class="picker" id="pk-topic2">${ic(T.icon)}<span class="pv"><b>${esc(T.ar)}</b><small>غيّر الموضوع</small></span>${ic("chevron-down", "chev")}</button>
      <button class="picker sm" id="pk-lv"><span class="pv"><b id="lv-lbl">كل المستويات</b></span>${ic("chevron-down", "chev")}</button></div>
    <div id="tbody"></div>`;
    const draw = () => {
      const q = st.q.trim().toLowerCase();
      const ok = (d) => (!st.lv || d.level === st.lv) && (!q || [d.title, d.title_ar, d.setting_ar, ...d.lines.map((l) => l[1] + " " + l[2])].join(" ").toLowerCase().includes(q));
      const html = groups.map((g) => { const ds = all.filter((d) => (d.col || "") === g.id && ok(d)); if (!ds.length) return "";
        return `<section class="level"><div class="level-h">${g.icon ? `<div class="tico" style="background:${g.color}">${ic(g.icon)}</div>` : ""}<div><h2>${esc(g.ar)}</h2><p>${ds.length} حواراً</p></div></div><div class="grid">${ds.map(cardHTML).join("")}</div></section>`; }).join("");
      $("#tbody").innerHTML = html || `<div class="empty">لا توجد نتائج.</div>`;
      $$("#tbody .card[data-id]").forEach((x) => (x.onclick = () => (location.hash = "#/d/" + x.dataset.id)));
    };
    $("#tq").oninput = (e) => { st.q = e.target.value; draw(); };
    $("#pk-topic2").onclick = openTopicMenu;
    $("#pk-lv").onclick = () => levelMenu(st.lv, (v) => { st.lv = +v; $("#lv-lbl").textContent = st.lv ? DA.levels.find((L) => L.id === st.lv).badge : "كل المستويات"; draw(); });
    const tb = $("#t-back"); if (tb) tb.onclick = function () { inAppBack(gT ? groupHref(gT) : "#/"); };
    draw();
  }
  function levelMenu(cur, pick) {
    openSheet({ title: "المستوى", icon: "", current: String(cur || 0), onPick: pick, groups: [{ items: [{ value: "0", icon: "", ar: "كل المستويات" },
      ...DA.levels.filter((L) => !L.locked).map((L) => ({ value: String(L.id), html: `<b style="font-size:11px">${esc(L.badge)}</b>`, color: L.color, ar: L.title, de: L.badge }))] }] });
  }

  // ---------- Sammlungen & Listen ----------
  const colMeta = (id) => (DA.collections || []).find((c) => c.id === id);
  const listMeta = (id) => (DA.listMeta || []).find((c) => c.id === id);
  const listItems = (id) => (DA.lists[id] || []).flatMap((c) => c.items.map((it) => Object.assign({ cat: c }, it)));
  const listCount = (id) => {
    if (DA.lists[id]) return listItems(id).length;
    const info = DA.listInfo && DA.listInfo(id);
    return info ? info.n : 0;
  };
  const listCatCount = (id) => (DA.lists[id] ? DA.lists[id].length : ((DA.listInfo && DA.listInfo(id) && DA.listInfo(id).cats) || 0));
  function sectionsHTML() {
    const tiles = (DA.collections || []).map((c) => {
      const all = dialogs().filter((d) => d.col === c.id), dn = all.filter((d) => store.done[d.id]).length;
      return `<article class="card tile" data-go="#/list/${c.id}" tabindex="0" style="--tc:${c.color}">
        <div class="top"><div class="tico" style="background:${c.color}">${ic(c.icon)}</div><div><h3>${esc(c.ar)}</h3><div class="de-t" lang="de">${esc(c.de)}</div></div></div>
        <p class="tsub">${esc(c.sub)}</p>
        <div class="meta"><span class="tag">${ic("message-circle")} ${all.length} حواراً</span><span class="tag">B1.1 · B1.2 · B1+</span>${dn ? `<span class="tag ok">${ic("circle-check-big")} ${dn}/${all.length}</span>` : ""}</div>
        <div class="bar"><i style="width:${all.length ? (dn / all.length) * 100 : 0}%"></i></div></article>`;
    }).join("");
    const lists = (DA.listMeta || []).map((l) => `<article class="card tile list" data-go="#/list/${l.id}" tabindex="0" style="--tc:${l.color}">
        <div class="top"><div class="tico" style="background:${l.color}">${ic(l.icon)}</div><div><h3>${esc(l.ar)}</h3><div class="de-t" lang="de">${esc(l.de)}</div></div></div>
        <p class="tsub">${esc(l.sub)}</p>
        <div class="meta"><span class="tag">${ic("book-open")} ${listCount(l.id)} عبارة وكلمة</span><span class="tag">${DA.lists[l.id].length} قسماً</span></div></article>`).join("");
    return `<h2 class="grp-h">${ic("layout-grid")} الأقسام <small>${dialogs().filter((d) => d.col).length} حواراً في ${(DA.collections || []).length} أقسام + ${(DA.listMeta || []).length} قوائم</small></h2>
      <div class="grid tiles">${tiles}</div><div class="grid tiles two">${lists}</div>`;
  }
  function searchResultsHTML() {
    let out = "";
    (DA.collections || []).forEach((c) => {
      const ds = dialogs().filter((d) => d.col === c.id && matches(d));
      if (ds.length) out += `<section class="level"><div class="level-h"><div class="tico" style="background:${c.color}">${ic(c.icon)}</div><div><h2>${esc(c.ar)}</h2><p>${ds.length} نتيجة</p></div></div><div class="grid">${ds.slice(0, 24).map(cardHTML).join("")}</div>${ds.length > 24 ? `<p class="more">… و${ds.length - 24} نتائج أخرى — <a href="#/list/${c.id}">افتح القسم</a></p>` : ""}</section>`;
    });
    const q = filter.q.trim().toLowerCase();
    if (q && !filter.topic) {
      (DA.listMeta || []).forEach((l) => {
        const hits = listItems(l.id).filter((it) => [it.ab || "", it.de, it.std || "", it.ar, it.note || "", it.lit || "", it.ex || "", it.exar || "", it.use || ""].join(" ").toLowerCase().includes(q));
        if (hits.length) out += `<section class="level"><div class="level-h"><div class="tico" style="background:${l.color}">${ic(l.icon)}</div><div><h2>${esc(l.ar)}</h2><p>${hits.length} نتيجة</p></div></div>
          <div class="plist">${hits.slice(0, 12).map((it) => `<a class="pitem hit" href="#/list/${l.id}/${it.i}"><span class="ib">${ic(it.cat.icon || l.icon)}</span><div class="txt"><div class="g" lang="de">${esc(it.de)}</div>${it.std && it.std !== it.de ? `<div class="std" lang="de">= ${esc(it.std)}</div>` : ""}<div class="a">${esc(it.ar)}</div></div></a>`).join("")}</div>
          ${hits.length > 12 ? `<p class="more">… و${hits.length - 12} نتائج أخرى — <a href="#/list/${l.id}?q=${encodeURIComponent(filter.q.trim())}">اعرضها كلها في القائمة</a></p>` : ""}</section>`;
      });
    }
    return out;
  }
  function renderCollection(c) {
    document.title = c.de + " – Sprich einfach";
    const gC = groupList().find(function (g) { return (g.cols || []).indexOf(c.id) >= 0; });
    setGroupTheme(gC);
    const all = dialogs().filter((d) => d.col === c.id), dn = all.filter((d) => store.done[d.id]).length;
    const st = { lv: 0, q: "" };
    view.innerHTML = `<section class="dhead">
      <button type="button" class="back" id="c-back">${ic("arrow-right")} ${gC ? esc(gC.ar) : "الرئيسية"}</button>
      <div class="row"><div class="tico" style="background:${c.color};width:52px;height:52px">${ic(c.icon)}</div>
      <div style="flex:1"><h1>${esc(c.ar)}</h1><div class="de-t" lang="de">${esc(c.de)}</div><p class="tsub">${esc(c.sub)}</p></div></div>
      <div class="lp">${dn}/${all.length} مكتمل<div class="bar"><i style="width:${(dn / all.length) * 100}%"></i></div></div>
      ${c.id === "med" ? `<div class="alert soft">${ic("info")}<div>هذه حوارات لتعلّم اللغة فقط، وليست نصيحة طبية. عند أي مشكلة صحية استشر طبيبك أو اتصل بـ 116117، وفي الطوارئ 112.</div></div>` : ""}
      ${c.id === "amt" ? `<div class="alert soft">${ic("info")}<div>تدريب لغوي: القوانين والمبالغ تتغير (مثلاً Grundsicherungsgeld منذ 1 تموز 2026). تحقق دائماً من الجهة المختصة أو من استشارة مجانية.</div></div>` : ""}
    </section>
    <div class="filters"><label class="search">${ic("search")}<input id="cq" placeholder="ابحث في هذا القسم…"></label></div>
    <div class="chips" id="lvchips"><button class="chip on" data-l="0">كل المستويات</button>${DA.levels.filter((L) => !L.locked).map((L) => `<button class="chip" data-l="${L.id}"><span class="dot" style="background:${L.color}"></span> ${L.badge}</button>`).join("")}</div>
    <div class="grid" id="cgrid"></div>`;
    const draw = () => {
      const q = st.q.trim().toLowerCase();
      const ds = all.filter((d) => (!st.lv || d.level === st.lv) && (!q || [d.title, d.title_ar, d.setting_ar, ...d.lines.map((l) => l[1] + " " + l[2])].join(" ").toLowerCase().includes(q)));
      $("#cgrid").innerHTML = ds.map(cardHTML).join("") || `<div class="empty">لا توجد نتائج.</div>`;
      $$("#cgrid .card[data-id]").forEach((x) => (x.onclick = () => (location.hash = "#/d/" + x.dataset.id)));
    };
    $("#cq").oninput = (e) => { st.q = e.target.value; draw(); };
    $$("#lvchips .chip").forEach((b) => (b.onclick = () => { st.lv = +b.dataset.l; $$("#lvchips .chip").forEach((x) => x.classList.toggle("on", x === b)); draw(); }));
    const cb = $("#c-back"); if (cb) cb.onclick = function () { inAppBack(gC ? groupHref(gC) : "#/"); };
    draw();
  }

  // ---------- Wortlisten (Fahrschule / Umgangssprache) ----------
  const FLAGS = { r: ["إقليمي (NRW/الرور/الراين)", "reg"], j: ["لغة الشباب", "yth"], x: ["خشن", "rgh"], o: ["للفهم فقط", "off"] };
  const FM = { i: ["غير رسمي", "fmi"], n: ["عادي", "fmn"], f: ["رسمي", "fmf"] };
  const WHO = { L: ["المدرّب", "#b45309"], S: ["المتعلّم", "#2563eb"], P: ["الفاحص", "#7c3aed"] };
  function listPseudo(id) {
    const items = listItems(id);
    const m = listMeta(id);
    if (!DA._pseudo) DA._pseudo = {};
    if (!DA._pseudo[id]) DA._pseudo[id] = { id, isList: true, title: m.de, title_ar: m.ar, speakers: { A: { name: m.de, role: m.ar } },
      lines: items.map((it) => ["A", it.de.replace(/ \| /g, " "), it.ar.replace(/ \| /g, " ")]),
      phrases: items.map((it) => [it.de, it.ar]), vocab: [], items };
    return DA._pseudo[id];
  }
  function itemHTML(id, it) {
    const tk = DA.tokenizeLine(["A", it.de, it.ar]); let wi = 0;
    const de = tk.parts.map((p) => (p.t === "w" ? `<span class="w" data-l="${it.i}" data-w="${wi++}">${esc(p.text)}</span>` : esc(p.text))).join("");
    const flags = Object.keys(FLAGS).filter((f) => it[f]).map((f) => `<span class="flag ${FLAGS[f][1]}">${FLAGS[f][0]}</span>`).join("");
    const who = it.who ? `<span class="who-b" style="background:${WHO[it.who][1]}">${WHO[it.who][0]}</span>` : "";
    const ab = it.ab ? `<div class="abrow"><span class="abtag" lang="de" dir="ltr">${esc(it.ab)}</span>${it.fm ? `<span class="fmchip ${FM[it.fm][1]}">${FM[it.fm][0]}</span>` : ""}</div>` : "";
    return `<div class="ln litem ${it.o ? "off" : ""} ${it.ab ? "abk" : ""}" data-i="${it.i}" id="it-${it.i}">
      <div class="bub">${ab}
        <div class="lrow"><p class="de" lang="de" dir="ltr">${who}${de}</p>
          <span class="tools"><button class="ib play" title="استمع">${ic("volume-2")}</button><button class="ib sv" title="احفظ في كلماتي">${ic(isSaved(it.de) ? "bookmark-check" : "bookmark")}</button>${starBtn(id, it.i)}</span></div>
        ${it.std && it.std !== it.de ? `<div class="std" lang="de" dir="ltr"><small>Standard:</small> ${esc(it.std)}</div>` : ""}
        ${it.lit ? `<div class="lit"><b>حرفياً:</b> ${esc(it.lit)}</div>` : ""}
        <div class="ar-m">${it.lit ? "<b>المعنى الحقيقي:</b> " : ""}${arSayBtn(it.ar)}${esc(it.ar)}</div>
        ${it.use ? `<div class="abuse"><b>أين تُستعمل:</b> ${esc(it.use)}</div>` : ""}
        ${it.ex ? `<div class="exrow"><button class="ib playx" title="استمع إلى المثال">${ic("volume-2")}</button><div class="exb"><p class="exde" lang="de" dir="ltr">${esc(it.ex)}</p><p class="exar">${arSayBtn(it.exar)}${esc(it.exar || "")}</p></div></div>` : ""}
        ${it.note || flags ? `<div class="note">${flags}${it.note ? `<span>${esc(it.note)}</span>` : ""}</div>` : ""}
      </div></div>`;
  }
  function renderList(id, sub) {
    const m = listMeta(id); const cats = DA.lists[id]; const d = listPseudo(id);
    cur = d; selMode = false; anchor = null;
    document.title = m.de + " – Sprich einfach";
    const gL = groupOfList(id); setGroupTheme(gL);
    const qs = new URLSearchParams((location.hash.split("?")[1]) || "");
    const st = { cat: "", flag: "", q: qs.get("q") || "" };
    const isU = id === "umgang", isI = id === "islam", isA = id === "abk";
    const okF = (it) => !st.flag || (isA ? it.fm === st.flag : st.flag === "-" ? !Object.keys(FLAGS).some((f) => it[f]) : it[st.flag]);
    view.innerHTML = `<section class="dhead">
      <button type="button" class="back" id="l-back">${ic("arrow-right")} ${gL && gL.cols && gL.cols.length && gL.lists && gL.lists.length ? esc(gL.ar) : "الرئيسية"}</button>
      <div class="row"><div class="tico" style="background:${m.color};width:52px;height:52px">${ic(m.icon)}</div>
      <div style="flex:1"><h1>${esc(m.ar)}</h1><div class="de-t" lang="de">${esc(m.de)}</div><p class="tsub">${esc(m.sub)}</p>
      <div class="meta" style="display:flex;gap:6px;flex-wrap:wrap"><span class="tag">${ic("book-open")} ${d.items.length} ${isA ? "اختصاراً" : "عبارة وكلمة"}</span><span class="tag">${cats.length} قسماً</span></div></div></div>
      <div class="qz-entry-row">${quizBtnHTML(["list-" + id], "اختبر حالك في هذه القائمة")}${qzBest(["list-" + id]) != null ? `<span class="qz-best">أفضل نتيجة: ${qzBest(["list-" + id])}%</span>` : ""}</div>
      ${isU ? `<div class="alert soft">${ic("triangle-alert")}<div>هذه القائمة لكي <b>تفهم</b> ما يقوله الناس في الشارع. العبارات المعلَّمة <span class="flag rgh">خشن</span> لا تستخدمها في الدوائر أو المقابلات أو مع المدير، والمعلَّمة <span class="flag off">للفهم فقط</span> إهانات أو تهديدات — لا تقلها أبداً. <span class="flag reg">إقليمي</span> = لهجة الرور/النيدرراين/الراين (فيزل وما حولها).</div></div>`
        : isA ? `<div class="alert soft">${ic("info")}<div>كل بطاقة تبدأ بـ<b>الاختصار</b> كما يُكتب، ثم <b>الصيغة الكاملة بالألمانية</b> (هذه التي يقرؤها الصوت) ومعناها بالعربية وأين تُستعمل ومثال مع ترجمته. الدرجة: <span class="fmchip fmi">غير رسمي</span> للأصدقاء والشات، <span class="fmchip fmn">عادي</span> لكل الناس، <span class="fmchip fmf">رسمي</span> للإيميل والدوائر والعقود. اكتب الاختصارات بنقاطها ومسافاتها كما هي. المصادر: Duden وWiktionary وويكيبيديا — مذكورة في docs/abkuerzungen-quellen.md.</div></div>`
        : isI ? `<div class="alert soft">${ic("book-open")}<div><b>المصادر:</b> القرآن الكريم (السورة:الآية) وصحيحا البخاري ومسلم برقم الحديث، وأركان الإسلام والإيمان المتفق عليها. الآيات بالألمانية <b>«Sinngemäß»</b> = ترجمة للمعنى وليست حرفية. هذه القائمة لتعلّم اللغة فقط: ليست فتوى، ومسائل الخلاف الفقهي تُذكر بحياد أو تُترك. عبارات العمل للتدرّب على اللغة وليست استشارة قانونية.</div></div>`
        : id === "fahrschule" ? `<div class="alert soft">${ic("info")}<div><span class="who-b" style="background:${WHO.L[1]}">المدرّب</span> ما يقوله معلم القيادة، <span class="who-b" style="background:${WHO.S[1]}">المتعلّم</span> ما تقوله أنت، <span class="who-b" style="background:${WHO.P[1]}">الفاحص</span> ما يقوله الفاحص في الامتحان. القواعد قد تتغير — المرجع النهائي هو مدرسة القيادة.</div></div>`
        : id === "kinder" ? `<div class="alert soft">${ic("baby")}<div>كل بطاقة تحتوي على <b>الاسم مع أداة التعريف</b> (<b lang="de">der / die / das</b>) والجمع والمعنى بالعربية مع <b>مثال يومي عملي بالصوت</b>. القواعد التفصيلية للروضة والمدرسة قد تختلف حسب الولاية والمدينة — راجع دائماً إدارة الروضة أو المدرسة.</div></div>`
        : ""}
    </section>
    <div class="toolbar" role="toolbar">
      ${speedPillsHTML()}
      <select id="rate" class="sr-sel" title="سرعة القراءة"><option value="0.75">بطيء 0.75×</option><option value="0.9">0.9×</option><option value="1">عادي 1×</option><option value="1.15">1.15×</option><option value="1.25">سريع 1.25×</option></select>
      <button class="btn sm ${selMode ? "on" : ""}" id="btn-sel" title="انقر على كلمة البداية ثم كلمة النهاية">${ic("text-select")}<span class="lbl">تحديد عبارة</span></button>
      <button class="btn sm" id="btn-print">${ic("printer")}<span class="lbl">طباعة</span></button>
      <button class="btn sm" id="btn-voice" title="إعدادات الصوت">${ic("settings")}</button>
    </div>
    <div class="filters"><label class="search">${ic("search")}<input id="lq" placeholder="ابحث بالألمانية أو العربية…" value="${esc(st.q)}"></label></div>
    <div class="pickrow">
      <button class="picker" id="pk-cat" aria-haspopup="dialog"><span class="pv"><b id="cat-lbl">كل الأقسام</b><small id="cat-sub">${cats.length} قسماً · اضغط لاختيار قسم</small></span>${ic("chevron-down", "chev")}</button>
      ${isA ? `<button class="picker sm" id="pk-flag" aria-haspopup="dialog">${ic("list-filter")}<span class="pv"><b id="flag-lbl">كل الدرجات</b><small>درجة الرسمية</small></span>${ic("chevron-down", "chev")}</button>` : ""}
      ${isU ? `<button class="picker sm" id="pk-flag" aria-haspopup="dialog">${ic("list-filter")}<span class="pv"><b id="flag-lbl">كل العبارات</b><small>نوع العبارة</small></span>${ic("chevron-down", "chev")}</button>` : ""}
    </div>
    <div class="hint">${ic("mouse-pointer-click")} انقر على أي كلمة لترجمتها • ${ic("hand")} اضغط مطوّلاً على كلمة ثم اسحب إصبعك على الكلمات التالية لترجمة العبارة • ${ic("volume-2")} للاستماع</div>
    <div id="lbody" class="selzone"></div>`;
    const draw = () => {
      const q = st.q.trim().toLowerCase();
      const ok = (it) => (!q || [it.ab || "", it.de, it.std || "", it.ar, it.note || "", it.use || ""].join(" ").toLowerCase().includes(q)) && okF(it);
      let n = 0;
      const html = cats.filter((c) => !st.cat || c.id === st.cat).map((c) => {
        const its = c.items.filter(ok); n += its.length; if (!its.length) return "";
        return `<section class="sec lcat" id="cat-${c.id}"><h2>${ic(c.icon)} ${esc(c.title_ar)} <small class="de" lang="de" dir="ltr">${esc(c.title)}</small><span class="cnt">${its.length}</span></h2>${c.intro_ar ? `<p class="intro">${esc(c.intro_ar)}</p>` : ""}<div class="litems">${its.map((it) => itemHTML(id, it)).join("")}</div></section>`;
      }).join("");
      $("#lbody").innerHTML = html || `<div class="empty">لا توجد نتائج.</div>`;
      $$("#lbody .litem").forEach((el) => {
        const i = +el.dataset.i; const it = d.items[i];
        $(".play", el).onclick = (e) => { e.stopPropagation(); Player.playing = false; Player.playLine(d, i); };
        bindStar(el, d, i);
        const px = $(".playx", el); if (px) px.onclick = (e) => { e.stopPropagation(); Speech.stop(); Player.playing = false; Player.playFile(`assets/audio/${d.id}/e${i}.mp3?${AUDIO_V}`, (ok) => { if (!ok) speakText2(it.ex, d, i); }); };
        $(".sv", el).onclick = (e) => { e.stopPropagation(); toggleSave({ de: it.de, key: it.de, ar: it.ar, info: it.ab ? "اختصار: " + it.ab : it.std && it.std !== it.de ? "= " + it.std : "" }); $(".sv", el).innerHTML = ic(isSaved(it.de) ? "bookmark-check" : "bookmark"); };
      });
      $$("#lbody .w").forEach((w) => w.addEventListener("click", onWordClick));
      return n;
    };
    bindSpeedPills(view);
    const r = $("#rate"); r.value = String(store.settings.rate); if (!r.value) r.value = "1";
    r.onchange = () => { setSpeed(r.value); };
    $("#btn-sel").onclick = () => { selMode = !selMode; anchor = null; $$(".w.anchor").forEach((e) => e.classList.remove("anchor")); $("#btn-sel").classList.toggle("on", selMode); toast(selMode ? "وضع تحديد العبارة: انقر على أول كلمة ثم على آخر كلمة." : "تم إيقاف وضع تحديد العبارة."); };
    $("#btn-voice").onclick = openVoiceDialog;
    $("#btn-print").onclick = () => openListPrint(id, st);
    $("#lq").oninput = (e) => { st.q = e.target.value; draw(); };
    $("#pk-cat").onclick = () => openSheet({ title: "أقسام القائمة", icon: "", current: st.cat, search: true, onPick: (v) => {
        st.cat = v; const c = cats.find((x) => x.id === v);
        $("#cat-lbl").textContent = c ? c.title_ar : "كل الأقسام"; $("#cat-sub").textContent = c ? c.title + " · " + c.items.length : cats.length + " قسماً · اضغط لاختيار قسم";
        draw(); const top = $("#lbody").getBoundingClientRect().top + window.scrollY - 140; window.scrollTo({ top: Math.max(0, top), behavior: "smooth" }); },
      groups: [{ items: [{ value: "", icon: "", noIcon: true, ar: "كل الأقسام", de: m.de, count: d.items.filter(okF).length }, ...cats.map((c) => ({ value: c.id, icon: c.icon, ar: c.title_ar, de: c.title, count: c.items.filter(okF).length }))] }] });
    const fp = $("#pk-flag");
    if (fp && isA) fp.onclick = () => openSheet({ title: "درجة الرسمية", icon: "list-filter", current: st.flag, onPick: (v) => {
        st.flag = v; $("#flag-lbl").textContent = v === "" ? "كل الدرجات" : FM[v][0]; draw(); },
      groups: [{ items: [{ value: "", icon: "list-filter", ar: "كل الدرجات", count: d.items.length },
        ...Object.entries(FM).map(([f, v]) => ({ value: f, html: `<span class="fmchip ${v[1]}" style="font-size:10px;padding:0 5px">${f.toUpperCase()}</span>`, ar: v[0], count: d.items.filter((it) => it.fm === f).length }))] }] });
    else if (fp) fp.onclick = () => openSheet({ title: "نوع العبارة", icon: "list-filter", current: st.flag, onPick: (v) => {
        st.flag = v; $("#flag-lbl").textContent = v === "" ? "كل العبارات" : v === "-" ? "عادية (بدون علامة)" : FLAGS[v][0]; draw(); },
      groups: [{ items: [{ value: "", icon: "list-filter", ar: "كل العبارات", count: d.items.length },
        ...Object.entries(FLAGS).map(([f, v]) => ({ value: f, html: `<span class="flag ${v[1]}" style="font-size:10px;padding:0 5px">${f.toUpperCase()}</span>`, ar: v[0], count: d.items.filter((it) => it[f]).length })),
        { value: "-", icon: "circle", ar: "عادية (بدون علامة)", count: d.items.filter((it) => !Object.keys(FLAGS).some((f) => it[f])).length }] }] });
    const lb = $("#l-back"); if (lb) lb.onclick = function () { inAppBack(gL && gL.cols && gL.cols.length ? groupHref(gL) : "#/"); };
    draw();
    if (sub != null && sub !== "" && d.items[+sub]) {
      const el = $("#it-" + (+sub));
      if (el) setTimeout(() => { el.scrollIntoView({ block: "center" }); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 2200); }, 60);
    } else window.scrollTo(0, 0);
  }
  function openListPrint(id, st) {
    const m = listMeta(id), cats = DA.lists[id];
    const box = document.createElement("div"); box.className = "modal";
    box.innerHTML = `<div class="box"><h3>${ic("printer")} طباعة القائمة</h3>
      <label>القسم: <select id="lp-cat" style="width:100%;padding:8px;border-radius:10px;border:1px solid #e2e8f0;font:inherit"><option value="">كل الأقسام (${listCount(id)})</option>${cats.map((c) => `<option value="${c.id}" ${st.cat === c.id ? "selected" : ""}>${esc(c.title_ar)} (${c.items.length})</option>`).join("")}</select></label>
      <label><input type="checkbox" id="lp-ar" checked> الترجمة العربية</label>
      <label><input type="checkbox" id="lp-n" checked> الملاحظات</label>
      <div class="acts"><button class="btn" id="lp-x">إلغاء</button><button class="btn primary" id="lp-go">${ic("printer")} طباعة / حفظ PDF</button></div></div>`;
    document.body.appendChild(box);
    box.onclick = (e) => { if (e.target === box) box.remove(); };
    $("#lp-x", box).onclick = () => box.remove();
    $("#lp-go", box).onclick = () => {
      const c = $("#lp-cat", box).value, ar = $("#lp-ar", box).checked, nt = $("#lp-n", box).checked; box.remove();
      $("#print-root").innerHTML = `<div class="brand"><span>Sprich einfach · ${esc(m.de)}</span><span>${esc(m.ar)}</span></div><h1>${esc(m.ar)}</h1><div class="sub">${esc(m.de)}</div>` +
        cats.filter((x) => !c || x.id === c).map((x) => `<h2>${esc(x.title)} – ${esc(x.title_ar)}</h2><table>${x.items.map((it) => `<tr><td class="g">${it.ab ? "<b>" + esc(it.ab) + "</b> = " : ""}${it.who ? "[" + WHO[it.who][0] + "] " : ""}${esc(it.de)}${it.std && it.std !== it.de ? `<br><small>= ${esc(it.std)}</small>` : ""}</td>${ar ? `<td>${esc(it.ar)}</td>` : ""}${nt ? `<td><small>${esc([Object.keys(FLAGS).filter((f) => it[f]).map((f) => FLAGS[f][0]).join("، "), it.note || ""].filter(Boolean).join(" — "))}</small></td>` : ""}</tr>`).join("")}</table>`).join("");
      setTimeout(() => window.print(), 60);
    };
  }
  function cardHTML(d) {
    const T = DA.topics[d.topic]; const s = store.scores[d.id];
    return `<article class="card" data-id="${d.id}" tabindex="0">
      <div class="top"><div class="tico" style="background:${T.color}">${ic(T.icon)}</div>
      <div><h3>${esc(d.title_ar)}</h3><div class="de-t" lang="de">${esc(d.title)}</div></div></div>
      <div class="meta"><span class="tag">${ic("message-circle")} ${DA.lineCount(d)} جملة</span><span class="tag">${ic("list-checks")} ${DA.quizCount(d)} أسئلة</span>
      ${d.warning ? `<span class="tag warn">${ic("triangle-alert")} موضوع حساس</span>` : ""}
      ${store.done[d.id] ? `<span class="tag ok">${ic("circle-check-big")} ${s ? s.best + "%" : "مكتمل"}</span>` : ""}</div>
    </article>`;
  }

  // ---------- Dialog ----------
  let cur = null, selMode = false, anchor = null;
  function renderDialogue(d) {
    cur = d; store.last = d.id; save();
    document.title = d.title + " – Sprich einfach";
    const G = groupOfDialogue(d);
    setGroupTheme(G);
    const T = DA.topics[d.topic], L = DA.levels.find((l) => l.id === d.level);
    const spk = d.speakers;
    const backLbl = G ? G.ar : (d.col && colMeta(d.col) ? colMeta(d.col).ar : "الرئيسية");
    const backFb = groupFallback(d);
    view.innerHTML = `
    <section class="dhead">
      <button type="button" class="back" id="d-back">${ic("arrow-right")} ${esc(backLbl)}</button>
      <div class="row"><div class="tico" style="background:${T.color};width:52px;height:52px">${ic(T.icon)}</div>
        <div style="flex:1"><h1>${esc(d.title_ar)}</h1><div class="de-t" lang="de">${esc(d.title)}</div>
        <div class="meta" style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap"><span class="lbadge" style="background:${L.color};font-size:12px">${L.badge}</span><span class="tag">${ic(T.icon)} ${T.ar}</span>${store.done[d.id] ? `<span class="tag ok">${ic("circle-check-big")} مكتمل</span>` : ""}</div></div></div>
      <div class="setting">${ic("map-pin")}<div>${esc(d.setting_ar)}</div></div>
      <div class="speakers">${Object.entries(spk).map(([k, s]) => `<span class="spk"><span class="av" style="background:${SPK_COLORS[k]}">${esc(s.name[0])}</span><b lang="de" class="de">${esc(s.name)}</b> · ${esc(s.role)}</span>`).join("")}</div>
      ${d.warning ? `<div class="alert">${ic("triangle-alert")}<div><b>تنبيه:</b> يحتوي هذا الحوار على عبارات عدائية يقولها شخص آخر (مُعلَّمة باللون الأحمر). هي هنا <b>للفهم فقط</b> حتى تتعرّف عليها وتعرف كيف ترد بهدوء وتطلب المساعدة — لا تُستخدم أبداً.</div></div>` : ""}
    </section>
    <div class="toolbar" role="toolbar">
      <button class="btn sm primary" id="btn-playall"></button>
      <button class="btn sm" id="btn-car" title="استماع متواصل للسيارة والمشي">${ic("headphones")}<span class="lbl">استماع متواصل</span></button>
      <button class="btn sm" id="btn-role" title="تمثيل الدور التفاعلي">${ic("mic")}<span class="lbl">تمثيل الدور</span></button>
      ${speedPillsHTML()}
      <button class="btn sm ${store.settings.showAr ? "on" : ""}" id="btn-ar">${ic(store.settings.showAr ? "eye-off" : "eye")}<span class="lbl">${store.settings.showAr ? "إخفاء الترجمة" : "الترجمة الكاملة"}</span></button>
      <button class="btn sm ${store.settings.hideDe ? "on" : ""}" id="btn-hidede" title="خبّي الألماني">${ic(store.settings.hideDe ? "eye" : "eye-off")}<span class="lbl">خبّي الألماني</span></button>
      <span class="toolbar-extras" id="tb-extras">
        <select id="rate" class="sr-sel" title="سرعة القراءة"><option value="0.75">بطيء 0.75×</option><option value="0.9">0.9×</option><option value="1">عادي 1×</option><option value="1.15">1.15×</option><option value="1.25">سريع 1.25×</option></select>
        <button class="btn sm ${selMode ? "on" : ""}" id="btn-sel" title="انقر على كلمة البداية ثم كلمة النهاية">${ic("text-select")}<span class="lbl">تحديد عبارة</span></button>
        <button class="btn sm" id="btn-print">${ic("printer")}<span class="lbl">طباعة / PDF</span></button>
        <button class="btn sm" id="btn-voice" title="إعدادات الصوت">${ic("settings")}</button>
      </span>
      <button class="btn sm toolbar-more" id="btn-tools" title="المزيد" aria-expanded="false">${ic("list-filter")}</button>
    </div>
    <div class="hint">${ic("mouse-pointer-click")} انقر على أي كلمة لترجمتها • ${ic("hand")} اضغط مطوّلاً ثم اسحب لترجمة عبارة • ${ic("volume-2")} لسماع الجملة</div>
    <div class="secnav"><a class="chip" href="javascript:void 0" data-go="sec-dlg">${ic("message-circle")} الحوار</a><a class="chip" data-go="sec-ph" href="javascript:void 0">${ic("star")} عبارات مفيدة</a><a class="chip" data-go="sec-vo" href="javascript:void 0">${ic("book-open")} المفردات</a><a class="chip" data-go="sec-q" href="javascript:void 0">${ic("list-checks")} الأسئلة</a></div>
    <section class="dlg selzone" id="sec-dlg">${d.lines.map((l, i) => lineHTML(d, l, i)).join("")}</section>
    <section class="sec" id="sec-tip"><h2>${ic("lightbulb")} نصيحة</h2><div class="tip">${ic("info")}<div>${esc(d.tip)}</div></div></section>
    <section class="sec" id="sec-ph"><h2>${ic("star")} عبارات مفيدة من الحوار</h2><div class="plist">${d.phrases.map(([g, a], i) => `<div class="pitem"><button class="ib" data-say="${esc(g)}" title="استمع">${ic("volume-2")}</button><div class="txt"><div class="g" lang="de">${esc(g)}</div><div class="a">${arSayBtn(a)}${esc(a)}</div></div></div>`).join("")}</div></section>
    <section class="sec" id="sec-vo"><h2>${ic("book-open")} المفردات</h2><table class="vocab">${d.vocab.map(([g, a]) => `<tr><td class="g" lang="de">${artColor(g)}</td><td>${esc(a)}</td><td style="width:1%"><button class="ib" data-save-v="${esc(g)}|${esc(a)}" title="احفظ في كلماتي">${ic(isSaved(g) ? "bookmark-check" : "bookmark")}</button></td></tr>`).join("")}</table></section>
    <section class="sec" id="sec-q"><h2>${ic("list-checks")} الأسئلة والتمارين</h2><div id="quiz"></div></section>`;
    const dBack = $("#d-back"); if (dBack) dBack.onclick = function () { inAppBack(backFb); };
    const tools = $("#btn-tools"), extras = $("#tb-extras");
    if (tools && extras) tools.onclick = function () { const on = extras.classList.toggle("open"); tools.classList.toggle("on", on); tools.setAttribute("aria-expanded", on ? "true" : "false"); };
    // toolbar
    updatePlayBtn();
    $("#btn-playall").onclick = () => (Player.playing ? Player.stop() : Player.playAll(d));
    const carBtn = $("#btn-car"); if (carBtn) carBtn.onclick = () => CarMode.open(d);
    bindSpeedPills(view);
    const r = $("#rate"); r.value = String(store.settings.rate); if (!r.value) r.value = "1";
    r.onchange = () => { setSpeed(r.value); };
    $("#btn-ar").onclick = () => { store.settings.showAr = !store.settings.showAr; save(); $$(".ar").forEach((e) => e.classList.toggle("hidden", !store.settings.showAr)); const b = $("#btn-ar"); b.classList.toggle("on", store.settings.showAr); b.innerHTML = `${ic(store.settings.showAr ? "eye-off" : "eye")}<span class="lbl">${store.settings.showAr ? "إخفاء الترجمة" : "الترجمة الكاملة"}</span>`; };
    $("#btn-sel").onclick = () => { selMode = !selMode; anchor = null; $$(".w.anchor").forEach((e) => e.classList.remove("anchor")); $("#btn-sel").classList.toggle("on", selMode); toast(selMode ? "وضع تحديد العبارة: انقر على أول كلمة ثم على آخر كلمة في الجملة." : "تم إيقاف وضع تحديد العبارة."); };
    $("#btn-print").onclick = () => openPrintDialog(d);
    $("#btn-voice").onclick = openVoiceDialog;
    $$("[data-go]").forEach((a) => (a.onclick = () => $("#" + a.dataset.go).scrollIntoView({ behavior: "smooth", block: "start" })));
    $$("[data-say]").forEach((b) => (b.onclick = () => speakText(b.dataset.say)));
    $$("[data-save-v]").forEach((b) => (b.onclick = () => { const [g, a] = b.dataset.saveV.split("|"); toggleSave({ de: g, ar: a }); b.innerHTML = ic(isSaved(g) ? "bookmark-check" : "bookmark"); }));
    $$(".ln").forEach((el) => {
      const i = +el.dataset.i;
      $(".play", el).onclick = (e) => { e.stopPropagation(); CarMode.stop(true); Player.playing = false; updatePlayBtn(); Player.playLine(d, i); };
      const lp = $(".loop", el);
      if (lp) lp.onclick = (e) => { e.stopPropagation(); Player.toggleLoop(d, i); };
      $(".tr", el).onclick = (e) => { e.stopPropagation(); $(".ar", el).classList.toggle("hidden"); };
      bindStar(el, d, i);
    });
    $$("#sec-dlg .w").forEach((w) => w.addEventListener("click", onWordClick));
    bindDialoguePractice(d);
    renderQuiz(d);
    buildPrint(d, { ar: true, ph: true, q: false, k: false });
    if (CarMode._autoStartId && CarMode._autoStartId === d.id) {
      CarMode._autoStartId = null;
      setTimeout(() => CarMode.open(d), 250);
    }
  }
  function artColor(g) {
    const m = g.match(/^(der|die|das)\s+(.*)$/);
    return m ? `<span class="art ${m[1]}">${m[1]}</span> ${esc(m[2])}` : esc(g);
  }
  function lineHTML(d, l, i) {
    const s = d.speakers[l[0]]; const tk = DA.tokenizeLine(l); const off = l[3] && l[3].off;
    let wi = 0;
    const de = tk.parts.map((p) => (p.t === "w" ? `<span class="w" data-l="${i}" data-w="${wi++}">${esc(p.text)}</span>` : esc(p.text))).join("");
    return `<div class="ln ${l[0] === "A" || l[0] === "C" ? "A" : "B"} ${off ? "off" : ""}" data-i="${i}">
      <span class="av" style="background:${SPK_COLORS[l[0]]}">${esc(s.name[0])}</span>
      <div class="bub">
        <div class="who"><b>${esc(s.name)}</b><span>${esc(s.role)}</span><span class="tools">
          <button class="ib play" title="استمع لهذه الجملة">${ic("volume-2")}</button>
          <button class="ib loop" title="تكرار هذه الجملة" aria-pressed="false">${ic("repeat")}</button>
          <button class="ib shd" title="قلّد هذه الجملة">${ic("headphones")}</button>
          <button class="ib tr" title="أظهر/أخفِ الترجمة">${ic("languages")}</button>${starBtn(d.id, i)}</span></div>
        ${off ? `<div class="offnote">${ic("triangle-alert")} عبارة عدائية يقولها المعتدي — للفهم فقط، لا تُستخدم</div>` : ""}
        <p class="de" lang="de">${de}</p>
        <div class="ar ${store.settings.showAr ? "" : "hidden"}">${arSayBtn(l[2].replace(/ \| /g, " "))}${esc(l[2].replace(/ \| /g, " "))}</div>
      </div></div>`;
  }

  // ---------- Wort-Popover ----------
  let popEl = null, bdEl = null;
  function closePop() { popEl && popEl.remove(); bdEl && bdEl.remove(); popEl = bdEl = null; $$(".w.act,.w.sel").forEach((e) => e.classList.remove("act", "sel")); }
  function showPop(html, rect) {
    closePop(); const t = $(".toast"); if (t) t.classList.add("hidden");
    if (window.innerWidth <= 640) { bdEl = document.createElement("div"); bdEl.className = "backdrop"; bdEl.onclick = closePop; document.body.appendChild(bdEl); }
    popEl = document.createElement("div"); popEl.className = "pop"; popEl.setAttribute("role", "dialog");
    popEl.innerHTML = `<button class="ib x" title="إغلاق">${ic("x")}</button>` + html; document.body.appendChild(popEl);
    $(".x", popEl).onclick = closePop;
    if (window.innerWidth > 640 && rect) {
      const pw = popEl.offsetWidth, ph = popEl.offsetHeight;
      let left = Math.min(Math.max(8, rect.left + rect.width / 2 - pw / 2), window.innerWidth - pw - 8);
      let top = rect.bottom + 10; if (top + ph > window.innerHeight - 8) top = Math.max(8, rect.top - ph - 10);
      popEl.style.left = left + "px"; popEl.style.top = top + "px";
    }
    return popEl;
  }
  function onWordClick(e) {
    const w = e.currentTarget; const li = +w.dataset.l, wi = +w.dataset.w;
    const s = window.getSelection(); if (s && !s.isCollapsed && s.toString().trim().split(/\s+/).length > 1) return; // Auswahl hat Vorrang
    if (selMode) {
      if (!anchor || anchor.l !== li) { $$(".w.anchor").forEach((x) => x.classList.remove("anchor")); anchor = { l: li, w: wi }; w.classList.add("anchor"); toast("الآن انقر على آخر كلمة في العبارة."); return; }
      const a = Math.min(anchor.w, wi), b = Math.max(anchor.w, wi); $$(".w.anchor").forEach((x) => x.classList.remove("anchor")); anchor = null;
      if (a === b) return wordPop(w, li, wi);
      return spanPop(li, a, b);
    }
    wordPop(w, li, wi);
  }
  function wordPop(w, li, wi) {
    const word = w.textContent; const g = DA.lookup(word); const d = cur;
    const tk = DA.tokenizeLine(d.lines[li]); const sIdx = tk.parts.filter((p) => p.t === "w")[wi].s;
    const art = g && DA.ARTICLE[g.type] && g.type !== "pl" ? `<span class="art ${DA.ARTICLE[g.type]}">${DA.ARTICLE[g.type]}</span>` : g && g.type === "pl" ? `<span class="art die">die (Pl.)</span>` : "";
    const p = showPop(`
      <div class="gw" lang="de">${art}<span>${esc(word)}</span></div>
      <div class="type">${g ? DA.TYPE_AR[g.type] || "" : ""}</div>
      <div class="mean">${g ? esc(g.ar) : "لا توجد ترجمة لهذه الكلمة في القاموس بعد"}</div>
      ${g && g.info ? `<div class="info">${esc(g.info)}</div>` : ""}
      ${g && g.guess ? `<div class="info">${ic("info")} ${g.part ? "معنى جزء من الكلمة المركّبة" : "معنى تقريبي من الأصل"}: <b lang="de" dir="ltr">${esc(g.base)}</b></div>` : ""}
      <div class="ctx"><small>معنى الجملة كاملة:</small>${esc(tk.arSents[sIdx])}</div>
      <div class="acts"><button class="btn sm" id="p-say">${ic("volume-2")} انطق الكلمة</button><button class="btn sm" id="p-line">${ic("play")} الجملة</button>${g ? `<button class="btn sm" id="p-save">${ic(isSaved(word) ? "bookmark-check" : "bookmark")} ${isSaved(word) ? "محفوظة" : "احفظ"}</button>` : ""}</div>`, w.getBoundingClientRect());
    w.classList.add("act");
    $("#p-say", p).onclick = () => speakText(word, d, li);
    $("#p-line", p).onclick = () => Player.playLine(d, li);
    addReview(d, li, wi, wi, (g && DA.ARTICLE[g.type] && g.type !== "pl" ? DA.ARTICLE[g.type] + " " : "") + word, g ? g.ar : "", word);
    const sv = $("#p-save", p); if (sv) sv.onclick = () => { toggleSave({ de: (DA.ARTICLE[g.type] && g.type !== "pl" ? DA.ARTICLE[g.type] + " " : "") + word, key: word, ar: g.ar, info: g.info }); sv.innerHTML = `${ic(isSaved(word) ? "bookmark-check" : "bookmark")} ${isSaved(word) ? "محفوظة" : "احفظ"}`; };
  }
  function spanPop(li, a, b, extra) {
    const d = cur; const r = DA.translateSpan(d, li, a, b);
    const spans = $$(`.w[data-l="${li}"]`).filter((x) => +x.dataset.w >= a && +x.dataset.w <= b);
    const rect = spans.length ? (() => { const r1 = spans[0].getBoundingClientRect(), r2 = spans[spans.length - 1].getBoundingClientRect(); return { left: Math.min(r1.left, r2.left), right: Math.max(r1.right, r2.right), width: Math.abs(r2.right - r1.left), top: Math.min(r1.top, r2.top), bottom: Math.max(r1.bottom, r2.bottom) }; })() : null;
    const p = showPop(`
      <div class="type">${ic("text-select")} ترجمة العبارة المحدّدة ${r.exact ? `<span class="qual ex">${ic("check")} ترجمة دقيقة (${r.kind})</span>` : `<span class="qual ap">${ic("info")} ترجمة تقريبية</span>`}</div>
      <div class="gw" lang="de" style="font-size:18px">${esc(r.de)}</div>
      ${r.exact ? `<div class="mean">${esc(r.ar)}</div>` :
        `<div class="pieces">${r.pieces.map((x) => `<span class="piece ${x.phrase ? "ph" : ""}"><span class="g" lang="de">${esc(x.de)}</span>${esc(x.ar)}</span>`).join("")}</div>
         ${r.related ? `<div class="mt">${ic("lightbulb")} جزء من العبارة: <b lang="de" class="de" dir="ltr">${esc(r.related.de)}</b> = ${esc(r.related.ar)}</div>` : ""}
         <div class="ctx"><small>المعنى الصحيح ضمن الجملة:</small><b>${esc(r.context)}</b></div>`}
      ${r.exact && r.kind.startsWith("عبارة") ? `<div class="ctx"><small>في سياق الجملة:</small>${esc(r.context)}</div>` : ""}
      <div class="acts"><button class="btn sm" id="p-say">${ic("volume-2")} استمع</button>${!r.exact ? `<button class="btn sm" id="p-mt" title="اختياري – يحتاج اتصالاً بالإنترنت">${ic("globe")} ترجمة آلية (إنترنت)</button>` : ""}<button class="btn sm" id="p-save">${ic("bookmark")} احفظ العبارة</button></div>
      <div id="mt-out"></div>`, rect);
    spans.forEach((x) => x.classList.add("sel"));
    addReview(d, li, a, b, r.de, r.exact ? r.ar : r.pieces.map((x) => x.ar).filter((x) => x && x !== "—").join(" · "), r.de, !r.exact);
    $("#p-say", p).onclick = () => speakText(r.deFull || r.de, d, li);
    $("#p-save", p).onclick = () => { toggleSave({ de: r.de, key: r.de, ar: r.exact ? r.ar : r.context }); $("#p-save", p).innerHTML = `${ic("bookmark-check")} محفوظة`; };
    const mt = $("#p-mt", p); if (mt) mt.onclick = () => machineTranslate(r.de, $("#mt-out", p), mt);
  }
  // Optionale Online-Übersetzung (MyMemory, ohne Schlüssel). Nur auf Knopfdruck.
  async function machineTranslate(text, out, btn) {
    if (!navigator.onLine) { out.innerHTML = `<div class="mt">لا يوجد اتصال بالإنترنت.</div>`; return; }
    btn.disabled = true; out.innerHTML = `<div class="mt">جارٍ الترجمة…</div>`;
    try {
      const res = await fetch("https://api.mymemory.translated.net/get?langpair=de|ar&q=" + encodeURIComponent(text));
      const j = await res.json(); const t = j && j.responseData && j.responseData.translatedText;
      out.innerHTML = t ? `<div class="mt">${ic("globe")} <b>ترجمة آلية:</b> ${esc(t)}<br><small style="color:#64748b">مصدر خارجي (MyMemory) – قد لا تكون دقيقة دائماً.</small></div>` : `<div class="mt">تعذّرت الترجمة الآلية.</div>`;
    } catch (e) { out.innerHTML = `<div class="mt">تعذّر الاتصال بخدمة الترجمة.</div>`; }
  }
  // Native Textauswahl → Phrasenübersetzung
  let selT;
  function handleSelection() {
    const zone = $(".selzone"); if (!cur || !zone || Drag.on || Date.now() - Drag.swallow < 600) return;
    const s = window.getSelection(); if (!s || s.isCollapsed || !s.rangeCount) return;
    const range = s.getRangeAt(0);
    const ws = $$(".selzone .w").filter((w) => range.intersectsNode(w) && w.textContent.trim());
    if (ws.length < 2) return;
    const li = +ws[0].dataset.l; const same = ws.filter((w) => +w.dataset.l === li);
    if (ws.some((w) => +w.dataset.l !== li)) { // mehrere Zeilen: ganze Zeilen übersetzen
      const lines = [...new Set(ws.map((w) => +w.dataset.l))];
      const html = lines.map((l) => `<div class="ctx"><small lang="de" class="de" dir="ltr">${esc(cur.lines[l][1].replace(/ \| /g, " "))}</small>${esc(cur.lines[l][2].replace(/ \| /g, " "))}</div>`).join("");
      const p = showPop(`<div class="type">${ic("text-select")} ترجمة المقطع المحدّد <span class="qual ex">${ic("check")} ${lines.length} أسطر</span></div>${html}`, range.getBoundingClientRect());
      return;
    }
    spanPop(li, +same[0].dataset.w, +same[same.length - 1].dataset.w);
  }
  document.addEventListener("mouseup", (e) => { if (popEl && popEl.contains(e.target)) return; clearTimeout(selT); selT = setTimeout(handleSelection, 30); });
  document.addEventListener("touchend", (e) => { if (popEl && popEl.contains(e.target)) return; clearTimeout(selT); selT = setTimeout(handleSelection, 450); });
  // ---------- Gedrückt halten & ziehen: Wörter markieren (Touch + Maus) ----------
  const Drag = { t: null, on: false, li: null, a: null, b: null, x: 0, y: 0, w: null, swallow: 0, type: "" };
  const HOLD_MS = 260;
  function dragPaint() {
    $$(".w.dsel").forEach((e) => e.classList.remove("dsel"));
    if (!Drag.on) return;
    const lo = Math.min(Drag.a, Drag.b), hi = Math.max(Drag.a, Drag.b);
    $$(`.selzone .w[data-l="${Drag.li}"]`).forEach((e) => { const k = +e.dataset.w; if (k >= lo && k <= hi) e.classList.add("dsel"); });
  }
  function dragStart(w, x, y, type) {
    dragCancel();
    Drag.w = w; Drag.x = x; Drag.y = y; Drag.type = type;
    Drag.t = setTimeout(() => {
      Drag.t = null; Drag.on = true; Drag.li = +w.dataset.l; Drag.a = Drag.b = +w.dataset.w;
      closePop(); const s = window.getSelection(); if (s) s.removeAllRanges();
      document.body.classList.add("dragging"); dragPaint();
      if (navigator.vibrate) try { navigator.vibrate(12); } catch (e) {}
    }, HOLD_MS);
  }
  function dragMove(x, y) {
    if (Drag.t && Math.hypot(x - Drag.x, y - Drag.y) > 10) { clearTimeout(Drag.t); Drag.t = null; Drag.w = null; return false; } // normales Scrollen
    if (!Drag.on) return false;
    let el = document.elementFromPoint(x, y);
    let w = el && el.closest && el.closest(".selzone .w");
    if (!w) { // zwischen Wörtern: nächstes Wort derselben Zeile über Position suchen
      const ws = $$(`.selzone .w[data-l="${Drag.li}"]`); let best = null, bd = 1e9;
      ws.forEach((e) => { const r = e.getBoundingClientRect(); const dy = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0; const dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0; const dd = dy * 4 + dx; if (dd < bd) { bd = dd; best = e; } });
      if (best && bd < 120) w = best;
    }
    if (w && +w.dataset.l === Drag.li && +w.dataset.w !== Drag.b) { Drag.b = +w.dataset.w; dragPaint(); }
    return true;
  }
  function dragEnd() {
    if (Drag.t) { clearTimeout(Drag.t); Drag.t = null; Drag.w = null; return false; }
    if (!Drag.on) return false;
    const li = Drag.li, a = Math.min(Drag.a, Drag.b), b = Math.max(Drag.a, Drag.b);
    Drag.on = false; document.body.classList.remove("dragging"); Drag.swallow = Date.now();
    const s = window.getSelection(); if (s) s.removeAllRanges();
    clearTimeout(selT);
    const wEl = $(`.selzone .w[data-l="${li}"][data-w="${a}"]`);
    $$(".w.dsel").forEach((e) => e.classList.remove("dsel"));
    if (a === b) { if (wEl) wordPop(wEl, li, a); }
    else spanPop(li, a, b);
    return true;
  }
  function dragCancel() { if (Drag.t) clearTimeout(Drag.t); Drag.t = null; if (Drag.on) { Drag.on = false; document.body.classList.remove("dragging"); dragPaint(); } }
  // Touch
  document.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return dragCancel();
    const w = e.target.closest && e.target.closest(".selzone .w"); if (!w) return;
    const t = e.touches[0]; dragStart(w, t.clientX, t.clientY, "touch");
  }, { passive: true });
  document.addEventListener("touchmove", (e) => {
    if (!Drag.t && !Drag.on) return; const t = e.touches[0];
    if (dragMove(t.clientX, t.clientY) && e.cancelable) e.preventDefault(); // kein Scrollen während des Markierens
  }, { passive: false });
  document.addEventListener("touchend", (e) => { if (dragEnd() && e.cancelable) e.preventDefault(); }, { passive: false });
  document.addEventListener("touchcancel", dragCancel);
  // Maus (gedrückt halten, dann ziehen)
  document.addEventListener("mousedown", (e) => {
    if (e.button !== 0 || Date.now() - (Drag.lastTouch || 0) < 800) return;
    const w = e.target.closest && e.target.closest(".selzone .w"); if (w) dragStart(w, e.clientX, e.clientY, "mouse");
  });
  document.addEventListener("mousemove", (e) => { if (Drag.type === "mouse" && (Drag.t || Drag.on)) { if (dragMove(e.clientX, e.clientY)) { e.preventDefault(); const s = window.getSelection(); if (s) s.removeAllRanges(); } } });
  document.addEventListener("mouseup", (e) => { if (Drag.type === "mouse") dragEnd(); }, true);
  document.addEventListener("touchstart", () => (Drag.lastTouch = Date.now()), { passive: true, capture: true });
  // Nach dem Ziehen keinen zusätzlichen Klick/Kontextmenü auslösen
  document.addEventListener("click", (e) => { if (Date.now() - Drag.swallow < 450) { e.stopPropagation(); e.preventDefault(); } }, true);
  document.addEventListener("contextmenu", (e) => { if (Drag.on || Drag.t || (e.target.closest && e.target.closest(".selzone .w") && Drag.type === "touch")) e.preventDefault(); });
  document.addEventListener("selectstart", (e) => { if (Drag.on) e.preventDefault(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closePop(); });
  document.addEventListener("mousedown", (e) => { if (popEl && !popEl.contains(e.target) && !e.target.classList.contains("w") && !(bdEl && e.target === bdEl)) closePop(); });

  // ---------- Gespeicherte Wörter ----------
  const isSaved = (k) => store.words.some((w) => (w.key || w.de) === k || w.de === k);
  function toggleSave(item) {
    const k = item.key || item.de; const i = store.words.findIndex((w) => (w.key || w.de) === k || w.de === k);
    if (i >= 0) { store.words.splice(i, 1); toast("أُزيلت من «كلماتي»."); } else { store.words.unshift({ ...item, from: cur && cur.id, t: Date.now() }); toast("حُفظت في «كلماتي» ✓"); }
    save();
  }
  // ---------- Review-Liste (automatisch: jedes angetippte Wort / jede übersetzte Auswahl) ----------
  const DAY = 86400000;
  function endOfToday() { const d = new Date(); d.setHours(23, 59, 59, 999); return d.getTime(); }
  function isDueItem(x) {
    if (!x) return false;
    if (x.ok) return false;
    return x.due == null || x.due <= endOfToday();
  }
  function dueCount() {
    let n = 0;
    (store.review || []).forEach(function (x) { if (isDueItem(x)) n++; });
    (store.favs || []).forEach(function (x) { if (isDueItem(x)) n++; });
    return n;
  }
  function migrateSrs() {
    const now = Date.now();
    function one(x, known) {
      if (!x || x.due != null) return;
      if (known || x.ok) { x.ok = true; x.due = now + 180 * DAY; x.iv = 180; x.rep = Math.max(x.rep || 0, 5); x.ef = x.ef || 2.5; }
      else { x.due = now; x.iv = 0; x.rep = 0; x.ef = 2.5; }
    }
    (store.review || []).forEach(function (x) { one(x, false); });
    (store.favs || []).forEach(function (x) { one(x, false); });
  }
  function gradeItem(x, q) {
    const now = Date.now();
    noteStudy("card", 1);
    if (window.AndroidApp && window.AndroidApp.refreshWidget) try { window.AndroidApp.refreshWidget(); } catch (e) {}
    if (!x.ef) x.ef = 2.5;
    if (x.iv == null) x.iv = 0;
    if (x.rep == null) x.rep = 0;
    if (q === "done") {
      x.ok = true; x.iv = 180; x.rep = Math.max(x.rep, 6); x.ef = Math.max(x.ef, 2.5); x.due = now + 180 * DAY; x.lt = now;
      return "حفظتها ✓ — سنراجعها بعد مدة طويلة";
    }
    if (q === "again") {
      x.ok = false; x.rep = 0; x.iv = 0; x.ef = Math.max(1.3, x.ef - 0.2); x.due = now; x.lt = now;
      return "لا بأس — سنعيدها اليوم";
    }
    if (q === "hard") {
      x.ok = false;
      x.ef = Math.max(1.3, x.ef - 0.15);
      x.iv = x.iv > 0 ? Math.max(1, Math.round(x.iv * 1.2)) : 1;
      x.rep = (x.rep || 0) + 1;
      x.due = now + x.iv * DAY; x.lt = now;
      return "صعب — الموعد التالي بعد " + x.iv + (x.iv === 1 ? " يوم" : " أيام");
    }
    // easy
    x.ok = false;
    if (x.rep === 0) x.iv = 1;
    else if (x.rep === 1) x.iv = 3;
    else x.iv = Math.max(4, Math.round(x.iv * x.ef));
    x.ef = Math.min(2.8, x.ef + 0.1);
    x.rep = (x.rep || 0) + 1;
    x.due = now + x.iv * DAY; x.lt = now;
    return "سهل — الموعد التالي بعد " + x.iv + (x.iv === 1 ? " يوم" : " أيام");
  }
  function dueLabel(x) {
    if (x.ok) return "محفوظة";
    if (x.due == null || x.due <= endOfToday()) return "اليوم";
    const days = Math.max(1, Math.round((x.due - Date.now()) / DAY));
    if (days === 1) return "غداً";
    return "بعد " + days + " أيام";
  }
  function sortDueFirst(arr) {
    return arr.slice().sort(function (a, b) {
      const ad = isDueItem(a) ? 0 : 1, bd = isDueItem(b) ? 0 : 1;
      if (ad !== bd) return ad - bd;
      const at = a.due == null ? 0 : a.due, bt = b.due == null ? 0 : b.due;
      if (at !== bt) return at - bt;
      return (b.lt || b.t || 0) - (a.lt || a.t || 0);
    });
  }
  function srsButtons() {
    return `<div class="srs" role="group" aria-label="تقييم البطاقة">
      <button type="button" class="btn sm srs-again" id="rc-again">نسيت</button>
      <button type="button" class="btn sm srs-hard" id="rc-hard">صعب</button>
      <button type="button" class="btn sm srs-easy" id="rc-easy">سهل</button>
      <button type="button" class="btn sm" id="rc-ok">${ic("check")} حفظتها</button>
    </div>`;
  }
  function bindSrs(box, x, onDone) {
    function go(q) { const msg = gradeItem(x, q); save(); toast(msg); onDone(); }
    $("#rc-again", box).onclick = function () { go("again"); };
    $("#rc-hard", box).onclick = function () { go("hard"); };
    $("#rc-easy", box).onclick = function () { go("easy"); };
    $("#rc-ok", box).onclick = function () { go("done"); };
  }
  function reviewSub() {
    const r = store.review || []; const open = r.filter(function (x) { return !x.ok; }).length;
    const due = dueCount();
    if (!r.length && !(store.favs || []).length) return "تُحفظ هنا كل كلمة تترجمها تلقائياً";
    if (due) return (r.length ? (r.length + " كلمة وعبارة · ") : "") + due + " مستحقة اليوم";
    return r.length ? (r.length + " كلمة وعبارة · " + open + " للمراجعة") : "لا بطاقات مستحقة اليوم";
  }
  function addReview(d, li, a, b, de, ar, plain, approx) {
    if (!d || !de || !de.trim()) return;
    const tk = DA.tokenizeLine(d.lines[li]); const ws = tk.parts.filter((p) => p.t === "w");
    const sIdx = [...new Set(ws.slice(a, b + 1).map((w) => w.s))];
    const sde = sIdx.map((k) => tk.deSents[k]).join(" "), sar = sIdx.map((k) => tk.arSents[k]).join(" ");
    const k = wordKey(plain || de); const now = Date.now();
    const wa = !/\s/.test(k) && DA.wordAudio && DA.wordAudio[k] ? DA.wordAudio[k] : "";
    const src = d.id, title = d.title_ar || d.title || "", tp = d.topic || "";
    if (!store.review) store.review = [];
    const i = store.review.findIndex((x) => x.k === k);
    if (i >= 0) {
      const x = store.review[i]; x.n = (x.n || 1) + 1; x.lt = now;
      Object.assign(x, { de, ar: ar || x.ar, sde, sar, src, li, title, tp, wa: wa || x.wa || "", ap: !!approx });
      if (x.ok || (x.due != null && x.due > now)) { x.ok = false; x.due = now; }
      store.review.splice(i, 1); store.review.unshift(x);
    } else store.review.unshift({ k, de, ar: ar || "", sde, sar, src, li, title, tp, wa, ap: !!approx, n: 1, t: now, lt: now, ok: false, due: now, iv: 0, rep: 0, ef: 2.5 });
    if (store.review.length > 2000) store.review.length = 2000;
    save();
  }
  function revDoc(x) { return DA.byId[x.src] || (DA.lists[x.src] ? listPseudo(x.src) : null); }
  function revHref(x) { return DA.byId[x.src] ? `#/d/${x.src}` : DA.lists[x.src] ? `#/list/${x.src}?q=${encodeURIComponent((x.sde || x.de || "").slice(0, 40))}` : "#/"; }
  function markIn(sent, part) {
    const words = part.split(/\s+/).filter(Boolean); const esr = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    let m = null;
    for (const ws of [words, words.slice(1)]) {
      if (!ws.length) continue;
      try { m = new RegExp(ws.map(esr).join("[^\\p{L}\\p{N}]+"), "iu").exec(sent); } catch (e) { m = null; }
      if (m) break;
    }
    return !m ? esc(sent) : esc(sent.slice(0, m.index)) + "<mark>" + esc(m[0]) + "</mark>" + esc(sent.slice(m.index + m[0].length));
  }
  const fmtDate = (t) => { const d = new Date(t); return `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}`; };
  function applyNativeReviewOps() {
    if (!window.AndroidApp || !window.AndroidApp.takeReviewOps) return false;
    let ops = []; try { ops = JSON.parse(window.AndroidApp.takeReviewOps() || "[]"); } catch (e) {}
    if (!ops.length) return false;
    ops.forEach((o) => {
      if (o.op === "fav" || o.op === "unfav") {
        if (!store.favs) store.favs = [];
        const j = store.favs.findIndex((f) => f.k === o.k); if (j >= 0) store.favs.splice(j, 1);
        if (o.op === "fav") { const [src, li] = [o.k.slice(0, o.k.lastIndexOf("/")), +o.k.slice(o.k.lastIndexOf("/") + 1)]; const d = DA.byId[src] || (DA.lists[src] ? listPseudo(src) : null);
          if (d && d.lines[li]) store.favs.unshift(favEntry(d, li)); }
        return;
      }
      const i = (store.review || []).findIndex((x) => x.k === o.k); if (i < 0) return;
      if (o.op === "del") store.review.splice(i, 1);
      else if (o.op === "ok") {
        const x = store.review[i];
        if (o.due != null) { x.ok = true; x.due = o.due; if (o.iv != null) x.iv = o.iv; if (o.ef != null) x.ef = o.ef; if (o.rep != null) x.rep = o.rep; x.lt = Date.now(); }
        else gradeItem(x, "done");
      }
    });
    save(); return true;
  }
  migrateSrs(); applyNativeReviewOps(); save();

  document.addEventListener("visibilitychange", () => { if (!document.hidden && applyNativeReviewOps()) { if (/^#\/review/.test(location.hash)) renderReview(); else if (/^#\/favs/.test(location.hash)) renderFavs(); } });
  let revFilter = "due";
  function renderReview() {
    document.title = "قائمة المراجعة – Sprich einfach";
    const all = sortDueFirst(store.review || []);
    const open = all.filter((x) => !x.ok), done = all.filter((x) => x.ok), due = all.filter(isDueItem);
    const list = revFilter === "due" ? due : revFilter === "open" ? open : revFilter === "ok" ? done : all;
    setGroupTheme(groupById("mine"));
    view.innerHTML = `<section class="page rev rev-page"><button type="button" class="back" id="r-back">${ic("arrow-right")} الرئيسية</button>
      <h1>${ic("list-checks")} قائمة المراجعة</h1>
      <p class="tsub">كل كلمة تنقر عليها وكل عبارة تترجمها تُحفظ هنا تلقائياً. بعد إظهار المعنى اختر «نسيت» أو «صعب» أو «سهل» — والمراجعة الذكية تحدد موعد البطاقة التالي. «حفظتها» يبعد البطاقة لفترة طويلة${window.AndroidApp ? "، ويمكن عرضها على شاشة القفل" : ""}.</p>
      <div class="rev-bar">
        <div class="seg" role="tablist">
          <button class="${revFilter === "due" ? "on" : ""}" data-f="due">اليوم <b>${due.length}</b></button>
          <button class="${revFilter === "open" ? "on" : ""}" data-f="open">لم أحفظها بعد <b>${open.length}</b></button>
          <button class="${revFilter === "all" ? "on" : ""}" data-f="all">الكل <b>${all.length}</b></button>
          <button class="${revFilter === "ok" ? "on" : ""}" data-f="ok">حفظتها <b>${done.length}</b></button>
        </div>
        ${list.length ? `<button class="btn primary sm" id="rev-start">${ic("play")} مراجعة سريعة</button>` : ""}
        <button type="button" class="btn sm ${store.settings.hideDe ? "on" : ""}" id="btn-hidede">${ic(store.settings.hideDe ? "eye" : "eye-off")}<span class="lbl">خبّي الألماني</span></button>
      </div>
      <div id="rev-card"></div>
      ${list.length ? `<div class="rlist">${list.map((x) => `<div class="ritem ${x.ok ? "ok" : ""} ${isDueItem(x) ? "due" : ""}" data-k="${esc(x.k)}" data-de="${esc(x.de)}">
        <button class="ib r-say" title="استمع">${ic("volume-2")}</button>
        <button class="ib r-speak" title="تحقّق من نطقي">${ic("mic")}</button>
        <div class="txt">
          <div class="g" lang="de">${artColor(x.de)}${x.n > 1 ? `<span class="rn">×${x.n}</span>` : ""}</div>
          <div class="a">${arSayBtn(x.ar)}${x.ar ? esc(x.ar) : "<i>—</i>"}${x.ap ? ` <small class="apx">تقريبية</small>` : ""}</div>
          <div class="s" lang="de">${markIn(x.sde, x.de)}</div>
          <div class="sa">${arSayBtn(x.sar)}${esc(x.sar)}</div>
          <div class="m"><a href="${revHref(x)}">${ic("arrow-right")} ${esc(x.title)}</a> · ${fmtDate(x.lt)} · <span class="due-tag">${esc(dueLabel(x))}</span></div>
        </div>
        <div class="racts"><button class="ib r-ok ${x.ok ? "on" : ""}" title="${x.ok ? "أعدها للمراجعة" : "حفظتها"}">${ic("check")}</button><button class="ib r-del" title="حذف">${ic("x")}</button></div>
      </div>`).join("")}</div>`
      : `<div class="empty">${ic("list-checks")}<br>${all.length ? (revFilter === "due" ? "لا بطاقات مستحقة اليوم. أحسنت!" : "لا شيء هنا.") : "القائمة فارغة. افتح أي حوار وانقر على كلمة أو اسحب على عبارة لترجمتها — ستُحفظ هنا تلقائياً."}</div>`}
    </section>`;
    const rb = $("#r-back"); if (rb) rb.onclick = function () { inAppBack("#/"); };
    $$(".rev-bar .seg button").forEach((b) => (b.onclick = () => { revFilter = b.dataset.f; renderReview(); }));
    const find = (el) => store.review.find((x) => x.k === el.closest(".ritem").dataset.k);
    $$(".ritem .r-say").forEach((b) => (b.onclick = () => revSay(find(b))));
    $$(".ritem .r-ok").forEach((b) => (b.onclick = () => { const x = find(b); if (x.ok) { x.ok = false; x.due = Date.now(); x.iv = 0; x.rep = 0; save(); toast("أُعيدت إلى المراجعة."); } else { gradeItem(x, "done"); save(); toast("رائع! نُقلت إلى «حفظتها» ✓"); } renderReview(); }));
    $$(".ritem .r-del").forEach((b) => (b.onclick = () => { const x = find(b); store.review.splice(store.review.indexOf(x), 1); save(); renderReview(); }));
    const st = $("#rev-start"); if (st) st.onclick = () => reviewMode(list.length ? list : due.length ? due : open);
    const hd = $("#btn-hidede"); if (hd) hd.onclick = function () { setHideDe(!hideDeOn()); };
    bindReviewPractice();
  }
  function revSay(x) { const d = revDoc(x); speakText(x.de.replace(/^(der|die|das)\s+/i, ""), d, d ? x.li : null); }
  
  function speakCheck(expected, box) {
    askMicThen(function () {
      if (!canRecognize()) { toast("التعرّف غير متاح. قل الجملة ثم اكشف الألماني."); return; }
      toast("تكلم الآن…");
      startListen(function (kind, text) {
        if (kind === "partial") return;
        if (kind === "result") {
          const m = matchWords(expected, text || "");
          toast("النتيجة: " + m.pct + "%");
          const g = box && (box.querySelector("#rc-de") || box.querySelector(".g"));
          if (g) { g.classList.remove("hidden"); g.innerHTML = marksHTML(m); }
          const ans = box && box.querySelector(".rc-ans"); if (ans) ans.classList.remove("hidden");
          noteStudy("card", 1); save();
        } else toast("لم نتعرّف على الكلام.");
      });
    });
  }
  function reviewMode(list) {
    let i = 0; const box = $("#rev-card"); const pending = list.slice();
    const draw = () => {
      if (!pending.length) { renderReview(); return; }
      i = i % pending.length;
      const x = pending[i];
      const hide = hideDeOn();
      box.innerHTML = `<div class="rcard ${hide ? "" : ""}"><div class="rc-top"><span>${i + 1} / ${pending.length}</span><button class="ib" id="rc-x" title="إغلاق">${ic("x")}</button></div>
        <div class="a ${hide ? "" : "hidden"}" id="rc-ar">${esc(x.ar || "—")}</div>
        <div class="g ${hide ? "hidden" : ""}" lang="de" id="rc-de">${artColor(x.de)}</div><div class="s ${hide ? "hidden" : ""}" lang="de" id="rc-s">${markIn(x.sde, x.de)}</div>
        <button class="btn" id="rc-show">${ic("eye")} ${hide ? "أظهر الألماني" : "أظهر المعنى"}</button>
        <div class="rc-ans hidden"><div class="a">${arSayBtn(x.ar)}${esc(x.ar || "—")}</div><div class="sa">${arSayBtn(x.sar)}${esc(x.sar)}</div>
        ${srsButtons()}</div>
        <div class="rc-acts"><button class="ib" id="rc-say" title="استمع">${ic("volume-2")}</button><button class="ib" id="rc-mic" title="تحقّق من نطقي">${ic("mic")}</button></div></div>`;
      $("#rc-show").onclick = () => {
        if (hide) { const de = $("#rc-de"), s = $("#rc-s"); if (de) de.classList.remove("hidden"); if (s) s.classList.remove("hidden"); }
        const ans = $(".rc-ans", box); if (ans) ans.classList.remove("hidden");
        $("#rc-show").remove();
      };
      $("#rc-say").onclick = () => revSay(x);
      const mic = $("#rc-mic"); if (mic) mic.onclick = function () { speakCheck(x.de, box); };
      bindSrs(box, x, function () { pending.splice(i, 1); if (!pending.length) { renderReview(); return; } if (i >= pending.length) i = 0; draw(); });
      $("#rc-x").onclick = () => renderReview();
      box.scrollIntoView({ block: "start", behavior: "smooth" });
    };
    draw();
  }
  // ---------- Favoriten (Stern an jeder Zeile) ----------
  const favKey = (src, i) => src + "/" + i;
  const STAR = `<svg class="ico star" viewBox="0 0 24 24" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" stroke-width="2" stroke-linejoin="round"/></svg>`;
  const isFav = (src, i) => (store.favs || []).some((f) => f.k === favKey(src, i));
  function starBtn(src, i) { const on = isFav(src, i); return `<button class="ib fav ${on ? "on" : ""}" title="${on ? "أزل من المفضلة" : "أضف إلى الجمل المفضلة"}" aria-pressed="${on}">${STAR}</button>`; }
  function favEntry(d, i) {
    const l = d.lines[i];
    return { k: favKey(d.id, i), src: d.id, li: i, de: l[1].replace(/ \| /g, " "), ar: l[2].replace(/ \| /g, " "), title: d.title_ar || d.title || "", tp: d.topic || "", t: Date.now(), due: Date.now(), iv: 0, rep: 0, ef: 2.5, ok: false };
  }
  function toggleFav(d, i) {
    if (!store.favs) store.favs = [];
    const k = favKey(d.id, i), j = store.favs.findIndex((f) => f.k === k);
    if (j >= 0) store.favs.splice(j, 1); else store.favs.unshift(favEntry(d, i));
    save(); return j < 0;
  }
  function bindStar(el, d, i) {
    const b = $(".fav", el); if (!b) return;
    b.onclick = (e) => { e.stopPropagation(); const on = toggleFav(d, i); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); b.title = on ? "أزل من المفضلة" : "أضف إلى الجمل المفضلة"; toast(on ? "★ أُضيفت إلى «الجمل المفضلة»" : "أُزيلت من المفضلة."); };
  }
  function renderFavs() {
    document.title = "الجمل المفضلة – Sprich einfach";
    const all = sortDueFirst(store.favs || []);
    const due = all.filter(isDueItem);
    setGroupTheme(groupById("mine"));
    view.innerHTML = `<section class="page rev rev-page"><button type="button" class="back" id="f-back">${ic("arrow-right")} الرئيسية</button>
      <h1>${ic("star")} الجمل المفضلة</h1>
      <p class="tsub">اضغط النجمة ☆ بجانب أي جملة في الحوارات أو القوائم لتظهر هنا. المراجعة السريعة تستخدم نفس أزرار «نسيت / صعب / سهل»${window.AndroidApp ? "، ويمكن عرضها على شاشة القفل" : ""}.</p>
      ${all.length ? `<div class="rev-bar"><button class="btn primary sm" id="fav-start">${ic("play")} مراجعة سريعة</button><button type="button" class="btn sm ${store.settings.hideDe ? "on" : ""}" id="btn-hidede">${ic(store.settings.hideDe ? "eye" : "eye-off")}<span class="lbl">خبّي الألماني</span></button><span class="tag">${due.length} مستحقة اليوم</span><span class="tag">${all.length} جملة</span></div>` : ""}
      <div id="rev-card"></div>
      ${all.length ? `<div class="rlist">${all.map((x) => `<div class="ritem ${isDueItem(x) ? "due" : ""}" data-k="${esc(x.k)}" data-de="${esc(x.de)}">
        <button class="ib r-say" title="استمع">${ic("volume-2")}</button>
        <button class="ib r-speak" title="تحقّق من نطقي">${ic("mic")}</button>
        <div class="txt"><div class="s fs" lang="de">${esc(x.de)}</div><div class="a">${arSayBtn(x.ar)}${esc(x.ar)}</div>
          <div class="m"><a href="${revHref({ src: x.src, sde: x.de })}">${ic("arrow-right")} ${esc(x.title)}</a> · ${fmtDate(x.t)} · <span class="due-tag">${esc(dueLabel(x))}</span></div></div>
        <div class="racts"><button class="ib fav on" title="أزل من المفضلة">${STAR}</button></div></div>`).join("")}</div>`
      : `<div class="empty">${ic("star")}<br>لا توجد جمل مفضلة بعد. افتح أي حوار أو قائمة واضغط النجمة ☆ في زاوية الجملة.</div>`}</section>`;
    const fb = $("#f-back"); if (fb) fb.onclick = function () { inAppBack("#/"); };
    const find = (el) => store.favs.find((x) => x.k === el.closest(".ritem").dataset.k);
    $$(".ritem .r-say").forEach((b) => (b.onclick = () => favSay(find(b))));
    $$(".ritem .fav").forEach((b) => (b.onclick = () => { const x = find(b); store.favs.splice(store.favs.indexOf(x), 1); save(); toast("أُزيلت من المفضلة."); renderFavs(); }));
    const st = $("#fav-start"); if (st) st.onclick = () => favMode(due.length ? due : all);
    const hd = $("#btn-hidede"); if (hd) hd.onclick = function () { setHideDe(!hideDeOn()); };
    bindReviewPractice();
  }
  function favSay(x) { const d = revDoc(x); if (d && d.lines && d.lines[x.li]) Player.playLine(d, x.li); else speakText(x.de); }
  function favMode(list) {
    let i = 0; const box = $("#rev-card"); const pending = list.slice();
    const draw = () => {
      if (!pending.length) { renderFavs(); return; }
      i = i % pending.length;
      const x = pending[i];
      const hide = hideDeOn();
      box.innerHTML = `<div class="rcard"><div class="rc-top"><span>${ic("star")} ${i + 1} / ${pending.length}</span><button class="ib" id="rc-x" title="إغلاق">${ic("x")}</button></div>
        <div class="a ${hide ? "" : "hidden"}">${esc(x.ar)}</div>
        <div class="g ${hide ? "hidden" : ""}" lang="de" id="rc-de">${esc(x.de)}</div>
        <button class="btn" id="rc-show">${ic("eye")} ${hide ? "أظهر الألماني" : "أظهر المعنى"}</button>
        <div class="rc-ans hidden"><div class="a">${arSayBtn(x.ar)}${esc(x.ar)}</div><div class="sa">${esc(x.title)}</div>
        ${srsButtons()}</div>
        <div class="rc-acts"><button class="ib" id="rc-say" title="استمع">${ic("volume-2")}</button><button class="ib" id="rc-mic" title="تحقّق من نطقي">${ic("mic")}</button></div></div>`;
      $("#rc-show").onclick = () => {
        if (hide) { const de = $("#rc-de"); if (de) de.classList.remove("hidden"); }
        const ans = $(".rc-ans", box); if (ans) ans.classList.remove("hidden");
        $("#rc-show").remove();
      };
      $("#rc-say").onclick = () => favSay(x);
      const mic = $("#rc-mic"); if (mic) mic.onclick = function () { speakCheck(x.de, box); };
      bindSrs(box, x, function () { pending.splice(i, 1); if (!pending.length) { renderFavs(); return; } if (i >= pending.length) i = 0; draw(); });
      $("#rc-x").onclick = () => renderFavs();
      box.scrollIntoView({ block: "start", behavior: "smooth" });
    };
    draw();
  }
  function renderWords() {
    document.title = "كلماتي – Sprich einfach";
    setGroupTheme(null);
    view.innerHTML = `<section class="page"><button type="button" class="back" id="w-back">${ic("arrow-right")} المزيد</button><h1>${ic("bookmark")} كلماتي المحفوظة</h1>
      ${store.words.length ? `<div class="plist">${store.words.map((w, i) => `<div class="pitem"><button class="ib" data-say="${esc(w.key || w.de)}">${ic("volume-2")}</button><div class="txt"><div class="g" lang="de">${artColor(w.de)}</div><div class="a">${arSayBtn(w.ar)}${esc(w.ar)}</div>${w.from && DA.byId[w.from] ? `<a href="#/d/${w.from}" style="font-size:12px;color:#64748b">من: ${esc(DA.byId[w.from].title_ar)}</a>` : "" + (w.from && DA.lists[w.from] && (DA.listMeta || []).find((x) => x.id === w.from) ? `<a href="#/list/${w.from}" style="font-size:12px;color:#64748b">من: ${esc((DA.listMeta || []).find((x) => x.id === w.from).ar)}</a>` : "")}</div><button class="ib" data-del="${i}" title="حذف">${ic("x")}</button></div>`).join("")}</div>
      <div style="margin-top:14px"><button class="btn" id="print-words">${ic("printer")} طباعة القائمة</button></div>` : `<div class="empty">${ic("bookmark")}<br>لم تحفظ أي كلمة بعد. انقر على كلمة في أي حوار ثم اضغط «احفظ».</div>`}</section>`;
    const wb = $("#w-back"); if (wb) wb.onclick = function () { inAppBack("#/more"); };
    $$("[data-say]").forEach((b) => (b.onclick = () => speakText(b.dataset.say)));
    $$("[data-del]").forEach((b) => (b.onclick = () => { store.words.splice(+b.dataset.del, 1); save(); renderWords(); }));
    const pw = $("#print-words"); if (pw) pw.onclick = () => { $("#print-root").innerHTML = `<div class="brand"><span>Sprich einfach</span><span>كلماتي</span></div><h1>كلماتي المحفوظة</h1><table>${store.words.map((w) => `<tr><td class="g">${esc(w.de)}</td><td>${esc(w.ar)}</td></tr>`).join("")}</table>`; window.print(); };
  }

  // ---------- Hilfe ----------
  function renderHelp() {
    document.title = "مساعدة – Sprich einfach";
    setGroupTheme(null);
    view.innerHTML = `<section class="page"><button type="button" class="back" id="h-back">${ic("arrow-right")} المزيد</button>
      <h1>${ic("info")} طريقة الاستخدام</h1>
      <div class="plist">
        <div class="pitem">${ic("mouse-pointer-click")}<div class="txt"><b>انقر على أي كلمة ألمانية</b><div class="a">تظهر ترجمتها، وأداة التعريف (der/die/das) ونوع الكلمة وملاحظة قصيرة، ومعنى الجملة كاملة.</div></div></div>
        <div class="pitem">${ic("list-checks")}<div class="txt"><b>قائمة المراجعة</b><div class="a">كل كلمة تنقر عليها وكل عبارة تترجمها تُحفظ تلقائياً في «قائمة المراجعة» مع جملتها. بعد إظهار المعنى اختر «نسيت» أو «صعب» أو «سهل» (مراجعة متباعدة)، و«حفظتها» يبعد البطاقة لفترة طويلة. الصفحة الرئيسية تعرض عدد البطاقات المستحقة اليوم. في تطبيق الهاتف يمكن عرضها على شاشة القفل.</div></div></div>
        <div class="pitem">${ic("mic")}<div class="txt"><b>احكي الدور وقلّد</b><div class="a">في الحوار اختر «احكي الدور» لتقف مكان أ أو ب: نُشغّل جمل الآخرين، وعند دورك تقول الجملة (يمكن إخفاء الألماني). نلوّن الكلمات الصحيحة بالأخضر والناقصة بالبرتقالي إن توفّر التعرّف على الكلام، وإلا يمكنك التسجيل والاستماع. «قلّد» بجانب كل جملة يشغّل الأصل ثم تسجيلك ثم الأصل. التسجيلات تبقى على الجهاز وتُحذف تلقائياً ولا تُرفع.</div></div></div>
        <div class="pitem">${ic("eye-off")}<div class="txt"><b>خبّي الألماني</b><div class="a">زر في صفحة الحوار والمراجعة السريعة يخفي النص الألماني ويُظهر العربي. حاول أن تقول الجملة ثم انقر لكشف الألماني، ويمكنك استخدام تحقّق النطق.</div></div></div>
        <div class="pitem">${ic("chart-column")}<div class="txt"><b>إحصاءات ونسخ احتياطي</b><div class="a">من «المزيد»: إحصاءات بسيطة (أيام متتالية، دقائق أو بطاقات اليوم، كلمات تعلّمتها، حوارات مكتملة ومتوسط الاختبارات). و«نسخ احتياطي / نقل» يصدّر تقدّمك كملف أو رمز نسخ — النقل يدوي وليس تلقائياً، بلا حساب أو خادم. عند الاستيراد نُبقي العنصر الأحدث. رمز QR يظهر فقط إذا كانت البيانات قصيرة.</div></div></div>
        <div class="pitem">${ic("star")}<div class="txt"><b>الجمل المفضلة</b><div class="a">اضغط النجمة ☆ في زاوية أي جملة لتصبح ★ صفراء وتُحفظ في «الجمل المفضلة» (من الصفحة الرئيسية)، واضغطها مرة أخرى لإزالتها.${window.AndroidApp ? " يمكن عرضها أيضاً على شاشة القفل، وإضافة جملة البطاقة بنجمة البطاقة." : ""}</div></div></div>
        <div class="pitem">${ic("text-select")}<div class="txt"><b>ترجمة عبارة</b><div class="a">ظلّل كلمتين أو أكثر بالفأرة أو بالضغط المطوّل. على الهاتف يمكنك أيضاً استخدام زر «تحديد عبارة»: انقر أول كلمة ثم آخر كلمة.</div></div></div>
        <div class="pitem">${ic("volume-2")}<div class="txt"><b>الاستماع</b><div class="a">كل جملة مسجّلة بصوت ألماني مدمج (يعمل دون إنترنت). يمكنك تغيير السرعة. نطق الكلمات المفردة يستخدم صوت المتصفح الألماني إن وُجد.</div></div></div>
        <div class="pitem">${ic("eye")}<div class="txt"><b>الترجمة الكاملة</b><div class="a">زر «الترجمة الكاملة» يُظهر الترجمة العربية لكل الجمل. حاول أولاً أن تفهم دون ترجمة!</div></div></div>
        <div class="pitem">${ic("printer")}<div class="txt"><b>الطباعة</b><div class="a">اطبع أي حوار مع المفردات والأسئلة (ومفتاح الإجابات اختيارياً)، أو احفظه PDF.</div></div></div>
        <div class="pitem">${ic("layout-grid")}<div class="txt"><b>تنظيم التطبيق</b><div class="a">الصفحة الرئيسية تعرض مجموعات ملوّنة: اليوميات، الدوائر والجوب سنتر، العمل، الصحة، تعليم السياقة، لغة الشارع، الإسلام، وقوائمك. كل مجموعة بلون ثابت، وفي داخلها المواضيع والحوارات أو القوائم. أسفل الشاشة أربعة تبويبات: الرئيسية، المراجعة، المفضلة، والمزيد (المساعدة، الكلمات، الصوت، المظهر، وتطبيق الهاتف). البحث في الرئيسية يشمل كل الحوارات والقوائم. الروابط القديمة مثل #/list/islam و#/d/… لا تزال تعمل.</div></div></div>
        <div class="pitem">${ic("smartphone")}<div class="txt"><b>تطبيق الهاتف (أندرويد)</b><div class="a">${window.AndroidApp ? "أنت تستخدم تطبيق الهاتف الآن. إذا ظهر شريط «تحديث جديد» في الرئيسية أو نقطة على «المزيد»، اضغط عليه لتحميل النسخة بعد التحقق من البصمة؛ بياناتك تبقى كما هي. ثبّت 1.4.0 أو أحدث مرة من الموقع، ثم تأتي التحديثات من هذا الزر." : `<a href="app/deutsch-im-alltag.apk" download>حمّل تطبيق الهاتف</a> (APK، نحو 1.5 ميغابايت، ثم اسمح بالتثبيت من مصادر غير معروفة).`} يعمل دون إنترنت، وفيه منبّه دراسة يومي وبطاقة اختيارية فوق شاشة القفل: جملة ألمانية والمعنى العربي عند اللمس، زر أخضر يخفيها فقط (رمز القفل يبقى كما هو)، وزر «التالي»، وزر إعدادات صغير لاختيار الجمل أو الأسئلة والقوائم والمواضيع.</div></div></div>
        <div class="pitem">${ic("list-checks")}<div class="txt"><b>الأسئلة</b><div class="a">بعد كل حوار أسئلة اختيار من متعدد وإجابات قصيرة مع شرح. تقدّمك يُحفظ على هذا الجهاز.</div></div></div>
      </div>
      <h1 style="margin-top:24px">${ic("phone")} أرقام مهمة في ألمانيا</h1>
      <div class="nums">
        <div class="num"><b>110</b>الشرطة – عند التهديد أو الاعتداء</div>
        <div class="num"><b>112</b>الإسعاف والإطفاء</div>
        <div class="num"><b>116 117</b>الطبيب المناوب (خارج أوقات العيادات)</div>
        <div class="num"><b>115</b>رقم الاستعلامات الموحّد للدوائر الحكومية</div>
        <div class="num"><b>0800 546 546 5</b>هيئة مكافحة التمييز الاتحادية – استشارة مجانية (الإثنين–الخميس 9–15)</div>
        <div class="num"><b>02842 928014</b>مكتب AWO لمكافحة التمييز في مقاطعة فيزل (Vinnstraße 40، كامب-لينتفورت)</div>
      </div>
      <p style="color:#64748b;font-size:13px;margin-top:12px">تحقّق دائماً من أوقات العمل والأرقام على المواقع الرسمية، فقد تتغيّر.</p>
      <h1 style="margin-top:24px">${ic("rotate-ccw")} التقدّم</h1>
      <button class="btn" id="reset">${ic("rotate-ccw")} مسح كل التقدّم والكلمات</button>
    </section>`;
    const hb = $("#h-back"); if (hb) hb.onclick = function () { inAppBack("#/more"); };
    $("#reset").onclick = () => { if (confirm("هل تريد فعلاً مسح كل التقدّم؟")) { store.done = {}; store.scores = {}; store.words = []; store.review = []; store.favs = []; store.stats = { last: "", streak: 0, days: {} }; save(); toast("تم المسح."); } };
  }

  // ---------- Quiz ----------
  const N1 = (s) => s.toLowerCase().replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss").replace(/[^a-z0-9:\s]/g, " ").replace(/\s+/g, " ").trim();
  const N2 = (s) => s.toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss").replace(/[^a-z0-9:\s]/g, " ").replace(/\s+/g, " ").trim();
  function checkText(input, accepted) {
    const u1 = N1(input), u2 = N2(input); if (!u1) return false;
    return accepted.some((a) => { const a1 = N1(a), a2 = N2(a); return u1 === a1 || u2 === a2 || (` ${u1} `).includes(` ${a1} `) || (` ${u2} `).includes(` ${a2} `); });
  }
  function renderQuiz(d) {
    const box = $("#quiz"); const ans = {};
    const isDe = (s) => /[a-zäöüß]/i.test(s) && !/[\u0600-\u06FF]/.test(s);
    box.innerHTML = `<div class="qhead"><span id="qprog">0/${d.quiz.length}</span><div class="bar"><i id="qbar" style="width:0"></i></div></div>` +
      d.quiz.map((q, i) => `<div class="q" data-q="${i}"><div class="qn">السؤال ${i + 1} ${q.t ? "· إجابة قصيرة" : "· اختيار من متعدد"}</div>
        <div class="qt" lang="de">${esc(q.q)}</div><div class="qa">${esc(q.qa || "")}</div>
        ${q.t ? `<div class="tin"><input type="text" placeholder="اكتب الإجابة بالألمانية…" autocomplete="off" autocapitalize="off" spellcheck="false"><button class="btn primary sm chk">${ic("check")} تحقّق</button><button class="btn sm show">${ic("eye")} الإجابة</button></div>`
        : `<div class="opts">${q.o.map((o, k) => `<button class="opt ${isDe(o) ? "de-o" : ""}" data-k="${k}"><span class="l">${"أبجد"[k] || k + 1}</span><span>${esc(o)}</span></button>`).join("")}</div>`}
        <div class="fbx"></div></div>`).join("") + `<div id="qres"></div>`;
    const prog = () => {
      const n = Object.keys(ans).length, c = Object.values(ans).filter(Boolean).length;
      $("#qprog").textContent = `${n}/${d.quiz.length}`; $("#qbar").style.width = (n / d.quiz.length) * 100 + "%";
      if (n === d.quiz.length) {
        const pct = Math.round((c / n) * 100); const prev = store.scores[d.id];
        store.scores[d.id] = { best: Math.max(pct, prev ? prev.best : 0), last: pct, t: Date.now() }; store.done[d.id] = true; noteStudy("quiz", pct); save();
        $("#qres").innerHTML = `<div class="result">${ic(pct >= 80 ? "trophy" : pct >= 50 ? "award" : "repeat", "ico")}<div class="big">${pct}%</div><div>${c} من ${n} إجابات صحيحة. ${pct >= 80 ? "ممتاز! 👏" : pct >= 50 ? "جيد، استمر!" : "اقرأ الحوار مرة أخرى وحاول من جديد."}</div>
          <div style="display:flex;gap:8px;justify-content:center;margin-top:10px;flex-wrap:wrap"><button class="btn" id="qagain">${ic("rotate-ccw")} أعد المحاولة</button>${nextLink(d)}</div></div>`;
        $("#qagain").onclick = () => renderQuiz(d);
      }
    };
    const fb = (qel, ok, q, given) => {
      $(".fbx", qel).innerHTML = `<div class="fb ${ok ? "ok" : "no"}">${ic(ok ? "circle-check-big" : "circle-x")}<div><b>${ok ? "صحيح!" : "ليس تماماً."}</b> ${q.t && !ok ? `الإجابة الصحيحة: <span class="model" lang="de">${esc(q.s)}</span><br>` : q.t && ok ? `<span class="model" lang="de">${esc(q.s)}</span><br>` : ""}${esc(q.e || "")}</div></div>`;
    };
    $$(".q", box).forEach((qel) => {
      const i = +qel.dataset.q, q = d.quiz[i];
      if (q.t) {
        const inp = $("input", qel);
        const go = (reveal) => { if (i in ans) return; const ok = !reveal && checkText(inp.value, q.a); ans[i] = ok; inp.classList.add(ok ? "right" : "wrong"); inp.disabled = true; $$("button", qel).forEach((b) => (b.disabled = true)); fb(qel, ok, q); prog(); };
        $(".chk", qel).onclick = () => { if (!inp.value.trim()) { inp.focus(); return toast("اكتب إجابتك أولاً."); } go(false); };
        $(".show", qel).onclick = () => go(true);
        inp.onkeydown = (e) => { if (e.key === "Enter") $(".chk", qel).click(); };
      } else {
        $$(".opt", qel).forEach((b) => (b.onclick = () => {
          if (i in ans) return; const k = +b.dataset.k, ok = k === q.a; ans[i] = ok;
          $$(".opt", qel).forEach((x) => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add("right"); });
          if (!ok) b.classList.add("wrong"); fb(qel, ok, q); prog();
        }));
      }
    });
  }
  function nextLink(d) { const arr = dialogs().filter((x) => (x.col || "") === (d.col || "")); const i = arr.indexOf(d); const n = arr[i + 1]; return n ? `<a class="btn primary" href="#/d/${n.id}">${ic("chevron-left")} الحوار التالي: ${esc(n.title_ar)}</a>` : ""; }

  // ---------- Drucken ----------
  function openPrintDialog(d) {
    const m = document.createElement("div"); m.className = "modal";
    m.innerHTML = `<div class="box"><h3>${ic("printer")} طباعة الحوار</h3>
      <label><input type="checkbox" id="pr-ar" checked> الترجمة العربية بجانب كل جملة</label>
      <label><input type="checkbox" id="pr-ph" checked> العبارات المفيدة والمفردات</label>
      <label><input type="checkbox" id="pr-q" checked> الأسئلة (مع أسطر للإجابة)</label>
      <label><input type="checkbox" id="pr-k"> مفتاح الإجابات في النهاية</label>
      <div class="acts"><button class="btn" id="pr-cancel">إلغاء</button><button class="btn primary" id="pr-go">${ic("printer")} طباعة / حفظ PDF</button></div></div>`;
    document.body.appendChild(m);
    m.onclick = (e) => { if (e.target === m) m.remove(); };
    $("#pr-cancel", m).onclick = () => m.remove();
    $("#pr-go", m).onclick = () => {
      const o = { ar: $("#pr-ar", m).checked, ph: $("#pr-ph", m).checked, q: $("#pr-q", m).checked, k: $("#pr-k", m).checked };
      m.remove();
      buildPrint(d, o);
      triggerPrint(d.title + " – Sprich einfach");
    };
  }
  function buildPrint(d, o) {
    const L = DA.levels.find((l) => l.id === d.level), T = DA.topics[d.topic];
    const letters = "abcd";
    $("#print-root").innerHTML = `
      <div class="brand"><span>Sprich einfach · ${L.badge}</span><span>${esc(T.ar)}</span></div>
      <h1>${esc(d.title_ar)}</h1><div class="sub">${esc(d.title)}</div>
      <div class="set">${esc(d.setting_ar)}<br><span class="g">${Object.values(d.speakers).map((s) => esc(s.name)).join(" · ")}</span></div>
      ${d.warning ? `<div class="set">تنبيه: العبارات العدائية في هذا الحوار للفهم فقط ولا تُستخدم.</div>` : ""}
      <h2>Dialog – الحوار</h2>
      <table>${d.lines.map((l) => `<tr><td class="g pspk">${esc(d.speakers[l[0]].name)}:</td><td class="g">${esc(l[1].replace(/ \| /g, " "))}</td>${o.ar ? `<td>${esc(l[2].replace(/ \| /g, " "))}</td>` : ""}</tr>`).join("")}</table>
      ${o.ph ? `<h2>Redemittel – عبارات مفيدة</h2><table>${d.phrases.map(([g, a]) => `<tr><td class="g">${esc(g)}</td><td>${esc(a)}</td></tr>`).join("")}</table>
      <h2>Wortschatz – المفردات</h2><table>${d.vocab.map(([g, a]) => `<tr><td class="g">${esc(g)}</td><td>${esc(a)}</td></tr>`).join("")}</table>
      <h2>Tipp – نصيحة</h2><p>${esc(d.tip)}</p>` : ""}
      ${o.q ? `<h2>Aufgaben – الأسئلة</h2>${d.quiz.map((q, i) => `<div class="pq"><div class="g"><b>${i + 1}.</b> ${esc(q.q)}</div><div>${esc(q.qa || "")}</div>${q.t ? `<div class="line"></div>` : `<div class="${/[\u0600-\u06FF]/.test(q.o.join("")) ? "" : "g"}">${q.o.map((x, k) => `☐ ${letters[k]}) ${esc(x)}`).join("&nbsp;&nbsp;&nbsp; ")}</div>`}</div>`).join("")}` : ""}
      ${o.k ? `<h2>Lösungen – مفتاح الإجابات</h2><table>${d.quiz.map((q, i) => `<tr><td>${i + 1}</td><td class="g">${q.t ? esc(q.s) : letters[q.a] + ") " + esc(q.o[q.a])}</td></tr>`).join("")}</table>` : ""}`;
  }
  let _prevPrintTitle = null;
  function triggerPrint(docTitle) {
    _prevPrintTitle = document.title;
    if (docTitle) document.title = docTitle;
    setTimeout(function () {
      if (window.AndroidApp && typeof window.AndroidApp.printPage === "function") {
        try { window.AndroidApp.printPage(docTitle || document.title); } catch (e) { window.print(); }
      } else {
        window.print();
      }
      setTimeout(function () {
        if (_prevPrintTitle != null) { document.title = _prevPrintTitle; _prevPrintTitle = null; }
      }, 400);
    }, 60);
  }
  window.addEventListener("afterprint", function () {
    if (_prevPrintTitle != null) { document.title = _prevPrintTitle; _prevPrintTitle = null; }
  });

  // ---------- Stimmen-Einstellungen ----------
  function openVoiceDialog() {
    const m = document.createElement("div"); m.className = "modal voice-modal";
    const SAMPLE = "Guten Tag! Ich habe seit drei Tagen starke Rückenschmerzen. Können Sie mir bitte helfen?";
    const appV = DA.appVoices || [];
    const dv = Speech.voices;
    const engDev = store.settings.engine === "device" && Speech.voice();
    m.innerHTML = `<div class="box vbox"><h3>${ic("settings")} إعدادات الصوت</h3>
      <div class="vsec"><div class="vsec-h">${ic("badge-check")} تسجيلات التطبيق – لغة أم <span class="tag ok">موصى به</span></div>
        <p class="vnote">كل الجمل مسجّلة مسبقاً بأصوات ألمانية طبيعية (ألمانيا)، تعمل دون إنترنت. الرجال والنساء في الحوار لهم أصوات مختلفة.</p>
        <label class="vopt"><input type="radio" name="vsrc" value="app" ${engDev ? "" : "checked"}><span class="vt"><b>تسجيلات التطبيق</b><small>للجمل الكاملة، وللكلمات المفردة تسجيل لكل كلمة</small></span></label>
        <div class="vlist">${appV.map((v) => `<div class="vrow"><span class="sh-ic" style="background:${v.g === "f" ? "#db2777" : "#2563eb"};color:#fff">${ic("user-round")}</span><span class="vt"><b lang="de" dir="ltr">${esc(v.name)}</b><small>${esc(v.ar)}</small></span><button class="btn sm v-try" data-src="${esc(v.preview)}">${ic("play")} تجربة</button></div>`).join("")}</div>
      </div>
      <div class="vsec"><div class="vsec-h">${ic("smartphone")} أصوات الجهاز الألمانية</div>
        <p class="vnote">تُعرض فقط الأصوات الألمانية (de-DE / de-AT / de-CH). جودتها تختلف حسب الجهاز — إذا بدا الصوت بلكنة أجنبية فاختر تسجيلات التطبيق.</p>
        ${dv.length ? `<div class="vlist">${dv.map((v, k) => `<label class="vrow vopt"><input type="radio" name="vsrc" value="dev:${k}" ${engDev && v.name === store.settings.deviceVoice ? "checked" : ""}><span class="vt"><b dir="ltr">${esc(v.name)}</b><small dir="ltr">${esc(v.lang)}${v.localService ? " · offline" : " · online"}</small></span><button class="btn sm v-dev" data-k="${k}" type="button">${ic("play")} تجربة</button></label>`).join("")}</div>`
          : `<div class="mt">${ic("info")} لا يوجد صوت ألماني على هذا الجهاز/المتصفح — لا مشكلة، تسجيلات التطبيق تعمل دائماً. (أندرويد: الإعدادات ← تحويل النص إلى كلام ← اللغة الألمانية. آيفون: تسهيلات الاستخدام ← المحتوى المنطوق ← الأصوات ← Deutsch.)</div>`}
      </div>
      <div class="acts"><button class="btn primary" id="v-ok">${ic("check")} تم</button></div></div>`;
    document.body.appendChild(m);
    m.onclick = (e) => { if (e.target === m) close(); };
    const close = () => { apply(); Player.stopSound(); m.remove(); };
    const apply = () => {
      const r = $("input[name=vsrc]:checked", m); const v = r ? r.value : "app";
      if (v.startsWith("dev:")) { store.settings.engine = "device"; store.settings.deviceVoice = dv[+v.slice(4)].name; }
      else { store.settings.engine = "audio"; store.settings.deviceVoice = ""; }
      save();
    };
    $$(".v-try", m).forEach((b) => (b.onclick = () => { Speech.stop(); Player.playFile(b.dataset.src); }));
    $$(".v-dev", m).forEach((b) => (b.onclick = (e) => { e.preventDefault(); Player.stopSound(); Speech.speak(SAMPLE, null, dv[+b.dataset.k]); }));
    $("#v-ok", m).onclick = close;
  }


  // ---------- دراسة: إحصاءات، إخفاء الألماني، احكي الدور، قلّد، نسخ احتياطي ----------
  function todayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function shiftDay(key, delta) {
    const p = key.split("-");
    const d = new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
    d.setDate(d.getDate() + delta);
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function ensureStats() {
    if (!store.stats) store.stats = { last: "", streak: 0, days: {} };
    if (!store.stats.days) store.stats.days = {};
  }
  function touchStreak() {
    ensureStats();
    const k = todayKey();
    if (store.stats.last !== k) {
      const y = shiftDay(k, -1);
      store.stats.streak = store.stats.last === y ? (store.stats.streak || 0) + 1 : 1;
      store.stats.last = k;
    }
    if ((store.stats.streak || 0) > (store.stats.bestStreak || 0)) store.stats.bestStreak = store.stats.streak;
  }
  function getDailyGoal() {
    const g = store.settings && store.settings.dailyGoal;
    return (g === 1 || g === 2 || g === 3 || g === 5) ? g : 2;
  }
  function setDailyGoal(n) {
    const v = parseInt(n, 10);
    store.settings.dailyGoal = (v === 1 || v === 2 || v === 3 || v === 5) ? v : 2;
    try { localStorage.setItem("da_daily_goal", String(store.settings.dailyGoal)); } catch (e) {}
    save();
  }
  function todayGoalCount() {
    const t = todayStats();
    return (t.items && t.items.length) ? t.items.length : 0;
  }
  function recordDailyProgress(kind, refId) {
    ensureStats();
    touchStreak();
    const k = todayKey();
    if (!store.stats.days[k]) store.stats.days[k] = { min: 0, cards: 0, quiz: 0, quizSum: 0, items: [] };
    const day = store.stats.days[k];
    if (!Array.isArray(day.items)) day.items = [];
    const key = (kind === "listen" || kind === "roleplay" ? "dlg" : kind) + ":" + String(refId || "item");
    if (day.items.indexOf(key) === -1) {
      day.items.push(key);
      if (day.items.length === getDailyGoal()) toast("🎉 حقّقت هدف اليوم! أحسنت!");
      save();
    }
  }
  function noteStudy(kind, n) {
    ensureStats();
    touchStreak();
    const k = todayKey();
    if (!store.stats.days[k]) store.stats.days[k] = { min: 0, cards: 0, quiz: 0, quizSum: 0 };
    const d = store.stats.days[k];
    if (kind === "min") d.min += n || 0;
    else if (kind === "card") d.cards += n || 1;
    else if (kind === "quiz") { d.quiz += 1; d.quizSum += n || 0; }
    const keys = Object.keys(store.stats.days);
    if (keys.length > 90) {
      keys.sort();
      let i;
      for (i = 0; i < keys.length - 90; i++) delete store.stats.days[keys[i]];
    }
  }
  function todayStats() {
    ensureStats();
    return store.stats.days[todayKey()] || { min: 0, cards: 0, quiz: 0, quizSum: 0 };
  }
  function wordsLearned() {
    let ok = 0, mature = 0;
    function one(x) {
      if (!x) return;
      if (x.ok) ok++;
      else if ((x.rep || 0) >= 3 || (x.iv || 0) >= 7) mature++;
    }
    (store.review || []).forEach(one);
    (store.favs || []).forEach(one);
    return { ok: ok, mature: mature, total: ok + mature };
  }
  function quizAvg() {
    const ids = Object.keys(store.scores || {});
    if (!ids.length) return null;
    let s = 0;
    ids.forEach(function (id) { s += (store.scores[id] && store.scores[id].last) || 0; });
    return Math.round(s / ids.length);
  }
  function startStudyClock() {
    setInterval(function () {
      if (document.visibilityState === "hidden") return;
      noteStudy("min", 0.5);
      save();
    }, 30000);
  }
  function statsSummary() {
    const t = todayStats();
    const w = wordsLearned();
    const doneN = Object.keys(store.done || {}).length;
    return {
      streak: store.stats && store.stats.streak ? store.stats.streak : (t.min || t.cards ? 1 : 0),
      min: Math.round(t.min || 0),
      cards: t.cards || 0,
      learned: w.total,
      ok: w.ok,
      mature: w.mature,
      done: doneN,
      quiz: quizAvg()
    };
  }
  function renderStatsCard() {
    const s = statsSummary();
    const goal = getDailyGoal();
    const doneToday = todayGoalCount();
    const pct = Math.min(100, Math.round((doneToday / goal) * 100));
    const best = Math.max(store.stats && store.stats.bestStreak ? store.stats.bestStreak : 0, s.streak || 0);
    const reached = doneToday >= goal;
    return `<div class="goal-wrap" id="daily-goal-card">
      <div class="goal-top">
        <div class="goal-head">
          <span class="goal-fire">${ic("flame")} <b>${s.streak}</b> ${s.streak === 1 ? "يوم متتالي" : "أيام متتالية"}</span>
          <span class="goal-best">أفضل سلسلة: ${best} ${best === 1 ? "يوم" : "أيام"}</span>
        </div>
        <button type="button" class="btn sm goal-edit-btn" id="goal-edit" title="تغيير الهدف اليومي">${ic("settings")} الهدف: ${goal}</button>
      </div>
      <div class="goal-row">
        <span class="goal-lbl"><b>${doneToday} / ${goal}</b> محادثات اليوم</span>
        ${reached ? '<span class="goal-done">🎉 حقّقت هدف اليوم!</span>' : ''}
      </div>
      <div class="bar goal-bar"><i style="width:${pct}%"></i></div>
      <div class="goal-picker hidden" id="goal-picker">
        <span>اختر هدفك اليومي:</span>
        ${[1, 2, 3, 5].map(function (n) { return '<button type="button" class="gp-b' + (goal === n ? ' on' : '') + '" data-goal="' + n + '">' + n + ' يومياً</button>'; }).join('')}
      </div>
    </div>
    <a class="stats-card" href="#/stats" id="pk-stats">
      <span class="st"><b>${s.streak}</b><small>أيام متتالية</small></span>
      <span class="st"><b>${s.min || s.cards}</b><small>${s.min ? "دقيقة اليوم" : "بطاقات اليوم"}</small></span>
      <span class="st"><b>${s.learned}</b><small>كلمات محفوظة</small></span>
      <span class="st-go">${ic("chevron-left")}</span>
    </a>`;
  }
  function bindDailyGoalCard() {
    const eb = $("#goal-edit"), pk = $("#goal-picker");
    if (eb && pk) {
      eb.onclick = function () { pk.classList.toggle("hidden"); };
      $$(".gp-b", pk).forEach(function (b) {
        b.onclick = function () {
          setDailyGoal(b.getAttribute("data-goal"));
          renderHome();
          toast("تم تحديث الهدف اليومي إلى " + getDailyGoal() + " يومياً.");
        };
      });
    }
  }
  function renderStats() {
    document.title = "إحصاءاتي – Sprich einfach";
    setGroupTheme(null);
    const s = statsSummary();
    const t = todayStats();
    view.innerHTML = `<section class="page">
      <h1>${ic("chart-column")} إحصاءاتي</h1>
      <p class="tsub">أرقام بسيطة من جهازك فقط، بلا حساب أو خادم.</p>
      <div class="st-grid">
        <div class="st-box">${ic("flame")}<b>${s.streak}</b><small>أيام الدراسة المتتالية</small></div>
        <div class="st-box">${ic("clock")}<b>${s.min}</b><small>دقائق اليوم</small></div>
        <div class="st-box">${ic("list-checks")}<b>${s.cards}</b><small>بطاقات راجعتها اليوم</small></div>
        <div class="st-box">${ic("badge-check")}<b>${s.ok}</b><small>حفظتها</small></div>
        <div class="st-box">${ic("sparkles")}<b>${s.mature}</b><small>بطاقات ناضجة في المراجعة الذكية</small></div>
        <div class="st-box">${ic("book-open")}<b>${s.learned}</b><small>كلمات وعبارات تعلّمتها</small></div>
        <div class="st-box">${ic("circle-check-big")}<b>${s.done}</b><small>حوارات مكتملة</small></div>
        <div class="st-box">${ic("trophy")}<b>${s.quiz == null ? "—" : s.quiz + "%"}</b><small>متوسط الاختبارات</small></div>
      </div>
      <p class="bak-note">اليوم: ${t.quiz ? t.quiz + " اختباراً" : "لم تُكمل اختباراً بعد"}.</p>
    </section>`;
  }

  function hideDeOn() { return !!(store.settings && store.settings.hideDe); }
  function setHideDe(on) {
    store.settings.hideDe = !!on;
    save();
    applyHideDe();
  }
  function applyHideDe() {
    const on = hideDeOn();
    const root = $("#sec-dlg"); if (root) root.classList.toggle("hide-de", on);
    const rev = $(".rev-page"); if (rev) rev.classList.toggle("hide-de", on);
    const b = $("#btn-hidede");
    if (b) {
      b.classList.toggle("on", on);
      b.innerHTML = ic(on ? "eye" : "eye-off") + "<span class=\"lbl\">خبّي الألماني</span>";
    }
    if (on) {
      $$(".ln.shown").forEach(function (el) { el.classList.remove("shown"); });
      $$(".ritem.shown").forEach(function (el) { el.classList.remove("shown"); });
    }
  }
  function bindHideReveal() {
    $$("#sec-dlg .ln").forEach(function (el) {
      el.addEventListener("click", function (e) {
        if (!hideDeOn()) return;
        if (e.target.closest && (e.target.closest("button") || e.target.closest(".w"))) return;
        el.classList.toggle("shown");
      });
    });
  }

  function deWords(text) {
    return String(text || "").replace(/\|/g, " ").toLowerCase().replace(/ß/g, "ss")
      .replace(/[.,!?;:„“"«»()…،]/g, " ").trim().split(/\s+/).filter(Boolean);
  }
  function wordClose(a, b) {
    if (a === b) return true;
    if (a.length >= 4 && b.length >= 4 && (a.indexOf(b) === 0 || b.indexOf(a) === 0)) return true;
    if (Math.abs(a.length - b.length) > 2) return false;
    let i = 0, j = 0, miss = 0;
    while (i < a.length && j < b.length) {
      if (a.charAt(i) === b.charAt(j)) { i++; j++; }
      else { miss++; if (miss > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } }
    }
    miss += (a.length - i) + (b.length - j);
    return miss <= 1;
  }
  function matchWords(expected, heard) {
    const exp = deWords(expected), hyp = deWords(heard);
    const used = [];
    let i;
    for (i = 0; i < hyp.length; i++) used[i] = false;
    const marks = [];
    let hit = 0;
    exp.forEach(function (w) {
      let found = -1, k;
      for (k = 0; k < hyp.length; k++) {
        if (!used[k] && wordClose(w, hyp[k])) { found = k; break; }
      }
      if (found >= 0) { used[found] = true; marks.push({ w: w, ok: true }); hit++; }
      else marks.push({ w: w, ok: false });
    });
    const pct = exp.length ? Math.round((hit / exp.length) * 100) : 0;
    return { marks: marks, pct: pct, hit: hit, n: exp.length };
  }
  function marksHTML(m) {
    return m.marks.map(function (x) {
      return "<span class=\"" + (x.ok ? "ok" : "miss") + "\">" + esc(x.w) + "</span>";
    }).join(" ");
  }

  function hasNativeSpeech() {
    return !!(window.AndroidApp && window.AndroidApp.canListen && window.AndroidApp.startListen);
  }
  function nativeCanListen() {
    try { return hasNativeSpeech() && window.AndroidApp.canListen(); } catch (e) { return false; }
  }
  function hasWebSpeech() {
    return typeof window.SpeechRecognition === "function" || typeof window.webkitSpeechRecognition === "function";
  }
  function micState() {
    if (window.AndroidApp && window.AndroidApp.micState) {
      try { return window.AndroidApp.micState() || "unknown"; } catch (e) { return "unknown"; }
    }
    return "unknown";
  }
  function canRecognize() { return nativeCanListen() || hasWebSpeech(); }

  let recUrl = null, recMr = null, recStream = null, recChunks = [];
  let listenRec = null, speechWait = null;

  function bindSpeechHook() {
    window.onAndroidSpeech = function (kind, payload) {
      if (speechWait) speechWait(kind, payload || {});
    };
  }
  bindSpeechHook();

  function askMicThen(okFn) {
    const st = micState();
    if (!window.AndroidApp) { okFn(); return; }
    if (st === "granted") { okFn(); return; }
    const box = document.createElement("div");
    box.className = "perm-box";
    box.innerHTML = "<b>اسمح بالميكروفون</b><p>نحتاج الميكروفون لنسمع نطقك على الجهاز فقط — لا يُرفع التسجيل إلى أي خادم. اضغط «اسمح» ثم وافق في نافذة النظام.</p><button type=\"button\" class=\"btn primary\" id=\"perm-ok\">" + ic("mic") + " اسمح</button>";
    const host = $(".practice") || view;
    host.insertBefore(box, host.firstChild);
    window.onAndroidSpeech = function (kind, payload) {
      if (kind === "perm") {
        bindSpeechHook();
        if (box.parentNode) box.parentNode.removeChild(box);
        if (payload && payload.granted) okFn();
        else toast("لم يتم منح الإذن. يمكنك التسجيل لاحقاً أو الاكتفاء بإعادة الاستماع.");
      } else if (speechWait) speechWait(kind, payload || {});
    };
    $("#perm-ok", box).onclick = function () {
      try { window.AndroidApp.requestMic(); } catch (e) { toast("تعذّر طلب الإذن."); }
    };
  }

  function startListen(cb) {
    speechWait = function (kind, payload) {
      if (kind === "partial" && payload && payload.text) cb("partial", payload.text);
      else if (kind === "result") { speechWait = null; cb("result", (payload && payload.text) || ""); }
      else if (kind === "error") { speechWait = null; cb("error", (typeof payload === "string" ? payload : "") || "error"); }
      else if (kind === "end") { /* wait for result */ }
      else if (kind === "needPerm") { speechWait = null; cb("error", "permission"); }
    };
    if (nativeCanListen()) {
      try { window.AndroidApp.startListen(); return; } catch (e) {}
    }
    if (hasWebSpeech()) {
      const Ctor = window.SpeechRecognition || window.webkitSpeechRecognition;
      const r = new Ctor();
      r.lang = "de-DE"; r.interimResults = true; r.maxAlternatives = 3; r.continuous = false;
      r.onresult = function (ev) {
        let t = "", fin = false, i;
        for (i = ev.resultIndex; i < ev.results.length; i++) {
          t += ev.results[i][0].transcript;
          if (ev.results[i].isFinal) fin = true;
        }
        if (fin) { speechWait = null; try { r.stop(); } catch (e) {} cb("result", t); }
        else cb("partial", t);
      };
      r.onerror = function (ev) { speechWait = null; cb("error", (ev && ev.error) || "error"); };
      r.onend = function () { if (speechWait) { speechWait = null; cb("error", "end"); } };
      listenRec = r;
      try { r.start(); } catch (e) { speechWait = null; cb("error", "start"); }
      return;
    }
    speechWait = null;
    cb("error", "unavailable");
  }
  function stopListen() {
    if (window.AndroidApp && window.AndroidApp.stopListen) try { window.AndroidApp.stopListen(); } catch (e) {}
    if (listenRec) { try { listenRec.stop(); } catch (e) {} listenRec = null; }
  }

  function startRecord(cb) {
    if (window.AndroidApp && window.AndroidApp.startRec) {
      speechWait = function (kind) {
        if (kind === "recStart") cb("start");
        else if (kind === "error" || kind === "needPerm") { speechWait = null; cb("error"); }
      };
      try { window.AndroidApp.startRec(); return; } catch (e) {}
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
      cb("error"); return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      recStream = stream; recChunks = [];
      recMr = new MediaRecorder(stream);
      recMr.ondataavailable = function (e) { if (e.data && e.data.size) recChunks.push(e.data); };
      recMr.onstop = function () {
        try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
        recStream = null;
        if (recUrl) { try { URL.revokeObjectURL(recUrl); } catch (e) {} }
        recUrl = URL.createObjectURL(new Blob(recChunks, { type: recMr.mimeType || "audio/webm" }));
      };
      recMr.start();
      cb("start");
    }).catch(function () { cb("error"); });
  }
  function stopRecord(cb) {
    if (window.AndroidApp && window.AndroidApp.stopRec && !recMr) {
      speechWait = function (kind) {
        if (kind === "recStop") { speechWait = null; if (cb) cb(true); }
        else if (kind === "error") { speechWait = null; if (cb) cb(false); }
      };
      try { window.AndroidApp.stopRec(); return; } catch (e) { if (cb) cb(false); }
      return;
    }
    if (recMr && recMr.state !== "inactive") {
      recMr.onstop = (function (prev) {
        return function () {
          if (prev) prev();
          if (cb) cb(!!recUrl);
        };
      })(recMr.onstop);
      try { recMr.stop(); } catch (e) { if (cb) cb(false); }
    } else if (cb) cb(!!recUrl);
  }
  function playRecording(cb) {
    if (window.AndroidApp && window.AndroidApp.playRec && !recUrl) {
      speechWait = function (kind) {
        if (kind === "playEnd" || kind === "error") { speechWait = null; if (cb) cb(); }
      };
      try { window.AndroidApp.playRec(); return; } catch (e) { if (cb) cb(); }
      return;
    }
    if (!recUrl) { if (cb) cb(); return; }
    const a = new Audio(recUrl);
    a.onended = function () { if (cb) cb(); };
    a.onerror = function () { if (cb) cb(); };
    a.play().catch(function () { if (cb) cb(); });
  }

  function expectedLine(d, i) { return d.lines[i][1].replace(/ \| /g, " "); }

  function openRolePlay(d) {
    CarMode.stop(true);
    Player.stop();
    let host = $("#role-box");
    if (!host) {
      host = document.createElement("div");
      host.id = "role-box";
      host.className = "practice role-studio";
      const tb = $(".toolbar");
      if (tb && tb.parentNode) tb.parentNode.insertBefore(host, tb.nextSibling);
      else $("#sec-dlg").parentNode.insertBefore(host, $("#sec-dlg"));
    }
    const keys = Object.keys(d.speakers);
    const defRole = keys.indexOf("B") >= 0 ? "B" : keys[0];
    host.innerHTML =
      '<div class="rp-head">' +
        '<h3>' + ic("mic") + ' تمثيل الدور التفاعلي</h3>' +
        '<button type="button" class="ib" id="role-x" title="إغلاق">' + ic("x") + '</button>' +
      '</div>' +
      '<p class="tsub">اختر دورك في الحوار. نُشغّل دور الطرف الآخر تلقائياً، وعند دورك نُخفي الألماني ونعرض المعنى العربي لتجرّب قوله بنفسك.</p>' +
      '<div class="spk-pick" id="role-spks"></div>' +
      '<div id="role-body"></div>';
    $("#role-x", host).onclick = function () { Player.stop(); host.remove(); };
    const wrap = $("#role-spks", host);
    keys.forEach(function (k) {
      const sp = d.speakers[k];
      const b = document.createElement("button");
      b.type = "button";
      b.className = "btn sm" + (k === defRole ? " primary" : "");
      b.setAttribute("data-role", k);
      b.innerHTML = '<span class="av" style="background:' + (SPK_COLORS[k] || "#2563eb") + ';width:22px;height:22px;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;color:#fff;font-size:12px">' + esc(sp.name.charAt(0)) + '</span> ' + esc(sp.name) + (k === defRole ? ' <small>(مقترح)</small>' : '');
      b.onclick = function () {
        $$(".btn", wrap).forEach(function (x) { x.classList.remove("primary"); });
        b.classList.add("primary");
        runRole(d, k, host);
      };
      wrap.appendChild(b);
    });
    runRole(d, defRole, host);
  }
  function runRole(d, me, host) {
    let i = 0;
    let active = true;
    const body = $("#role-body", host) || host;
    const keys = Object.keys(d.speakers);
    const otherRole = keys.find(function (k) { return k !== me; }) || me;

    function progHTML() {
      const curN = Math.min(i + 1, d.lines.length);
      const pct = Math.round((curN / d.lines.length) * 100);
      return '<div class="rp-prog"><span>السطر ' + curN + ' / ' + d.lines.length + '</span><div class="bar"><i style="width:' + pct + '%"></i></div></div>';
    }

    function doMyTurn() {
      if (!active || !document.body.contains(host)) return;
      const line = d.lines[i];
      const exp = expectedLine(d, i);
      const ar = (line[2] || "").replace(/ \| /g, " ");
      const sp = d.speakers[line[0]];
      $$(".ln.playing").forEach(function (e) { e.classList.remove("playing"); });
      const row = $('.ln[data-i="' + i + '"]');
      if (row) row.classList.add("playing");
      body.innerHTML = progHTML() +
        '<div class="role-line rp-mine">' +
          '<div class="who">دورك (' + esc(sp.name) + ') — حاول تقولها بالألماني:</div>' +
          '<p class="rp-cue">' + arSayBtn(ar) + esc(ar) + '</p>' +
          '<p class="de rp-hidden hidden" id="role-de" lang="de" dir="ltr">' + esc(exp) + '</p>' +
          '<div class="rp-acts">' +
            '<button type="button" class="btn sm" id="role-show">' + ic("eye") + ' أظهر الجملة</button>' +
            '<button type="button" class="btn sm" id="role-listen">' + ic("volume-2") + ' اسمع النطق</button>' +
            '<button type="button" class="btn sm" id="role-shadow">' + ic("headphones") + ' قلّد</button>' +
            '<button type="button" class="btn sm primary" id="role-next">التالي ' + ic("chevron-left") + '</button>' +
          '</div>' +
        '</div>';
      $("#role-show", body).onclick = function () {
        const deEl = $("#role-de", body);
        if (deEl) deEl.classList.remove("hidden");
        this.classList.add("on");
      };
      $("#role-listen", body).onclick = function () {
        const deEl = $("#role-de", body);
        if (deEl) deEl.classList.remove("hidden");
        Player.playLine(d, i);
      };
      $("#role-shadow", body).onclick = function () {
        openShadow(d, i);
      };
      $("#role-next", body).onclick = function () {
        noteStudy("card", 1); save();
        i++;
        step();
      };
    }

    function step() {
      if (!active || !document.body.contains(host)) return;
      Player.stop();
      if (i >= d.lines.length) {
        recordDailyProgress("roleplay", d.id);
        body.innerHTML =
          '<div class="role-line rp-done">' +
            '<div class="rp-done-ico">' + ic("trophy") + '</div>' +
            '<h4>أحسنت! أنهيت تمثيل الحوار</h4>' +
            '<p class="tsub">تدرّبت على دور <b>' + esc(d.speakers[me].name) + '</b> بنجاح وتم احتسابه في هدفك اليومي.</p>' +
            '<div class="rp-acts">' +
              (otherRole !== me ? '<button type="button" class="btn primary sm" id="role-swap">' + ic("repeat") + ' اعكس الأدوار وأعد</button>' : '') +
              '<button type="button" class="btn sm" id="role-close">خروج</button>' +
            '</div>' +
          '</div>';
        const sw = $("#role-swap", body);
        if (sw) sw.onclick = function () {
          $$("#role-spks .btn", host).forEach(function (b) { b.classList.toggle("primary", b.getAttribute("data-role") === otherRole); });
          runRole(d, otherRole, host);
        };
        $("#role-close", body).onclick = function () { active = false; Player.stop(); host.remove(); };
        return;
      }
      const line = d.lines[i];
      const off = line[3] && line[3].off;
      const mine = line[0] === me && !off;
      if (!mine) {
        const sp = d.speakers[line[0]];
        const ar = (line[2] || "").replace(/ \| /g, " ");
        body.innerHTML = progHTML() +
          '<div class="role-line rp-partner">' +
            '<div class="who">' + esc(sp.name) + ' · ' + esc(sp.role) + ' (استمع…)</div>' +
            '<p class="de" lang="de" dir="ltr">' + esc(expectedLine(d, i)) + '</p>' +
            '<p class="ar-sm">' + esc(ar) + '</p>' +
            '<div class="rp-acts">' +
              '<button type="button" class="btn sm" id="role-replay">' + ic("volume-2") + ' أعد الاستماع</button>' +
              '<button type="button" class="btn sm primary" id="role-skip">التالي ' + ic("chevron-left") + '</button>' +
            '</div>' +
          '</div>';
        let moved = false;
        const advance = function () {
          if (moved || !active || !document.body.contains(host)) return;
          moved = true; i++; step();
        };
        $("#role-replay", body).onclick = function () { Player.playLine(d, i); };
        $("#role-skip", body).onclick = advance;
        Player.playLine(d, i, function () { setTimeout(advance, 450); }, { scroll: true });
      } else {
        doMyTurn();
      }
    }
    step();
  }

  function openShadow(d, i) {
    Player.stop();
    let host = $("#shadow-box");
    if (!host) {
      host = document.createElement("div");
      host.id = "shadow-box";
      host.className = "practice shadow-box";
      const ln = $(".ln[data-i=\"" + i + "\"]");
      if (ln) ln.parentNode.insertBefore(host, ln.nextSibling);
      else $("#sec-dlg").appendChild(host);
    }
    const exp = expectedLine(d, i);
    host.innerHTML = "<h3>" + ic("headphones") + " قلّد</h3><p class=\"tsub\">استمع للجملة الأصلية، سجّل نطقك، ثم نُشغّل تسجيلك والأصل واحداً بعد الآخر. التسجيل يبقى على الجهاز ويُحذف تلقائياً.</p><p class=\"de\" lang=\"de\">" + esc(exp) + "</p><div class=\"steps\"><span id=\"sh-s1\">1. استمع</span><span id=\"sh-s2\">2. سجّل</span><span id=\"sh-s3\">3. قارن</span></div><div class=\"srs\" id=\"sh-acts\"></div>";
    const acts = $("#sh-acts", host);
    function mark(n) {
      [1, 2, 3].forEach(function (k) { const el = $("#sh-s" + k, host); if (el) el.classList.toggle("on", k === n); });
    }
    function actsPlay() {
      mark(1);
      acts.innerHTML = "<button type=\"button\" class=\"btn primary\" id=\"sh-play\">" + ic("play") + " استمع للأصل</button>";
      $("#sh-play").onclick = function () { Player.playLine(d, i, function () { actsRec(); }); };
    }
    function actsRec() {
      mark(2);
      acts.innerHTML = "<button type=\"button\" class=\"btn primary\" id=\"sh-rec\">" + ic("mic") + " سجّل</button>";
      let on = false;
      $("#sh-rec").onclick = function () {
        if (!on) {
          on = true; this.innerHTML = "<span class=\"rec-dot\"></span>إيقاف";
          startRecord(function (st) { if (st === "error") { on = false; toast("تعذّر التسجيل. اسمح بالميكروفون إن طُلب منك."); } });
        } else {
          on = false;
          const b = this; b.disabled = true;
          stopRecord(function () { actsCompare(); });
        }
      };
    }
    function actsCompare() {
      mark(3);
      acts.innerHTML = "<button type=\"button\" class=\"btn primary\" id=\"sh-cmp\">" + ic("repeat") + " تسجيلي ثم الأصل</button><button type=\"button\" class=\"btn sm\" id=\"sh-again\">" + ic("rotate-ccw") + " أعد</button>";
      $("#sh-cmp").onclick = function () {
        const b = this; b.disabled = true;
        playRecording(function () { Player.playLine(d, i, function () { b.disabled = false; }); });
      };
      $("#sh-again").onclick = function () { actsPlay(); };
    }
    askMicThen(function () { actsPlay(); });
  }

  function backupPayload() {
    return {
      v: 1,
      app: "deutsch-im-alltag",
      at: Date.now(),
      data: {
        done: store.done || {},
        scores: store.scores || {},
        words: store.words || [],
        review: store.review || [],
        favs: store.favs || [],
        settings: store.settings || {},
        stats: store.stats || {},
        last: store.last || null
      }
    };
  }
  function encodeBackup(obj) {
    const j = JSON.stringify(obj);
    try { return "DA1." + btoa(unescape(encodeURIComponent(j))); } catch (e) { return "DA1." + btoa(j); }
  }
  function decodeBackup(raw) {
    let s = String(raw || "").trim();
    if (s.indexOf("DA1.") === 0) {
      s = s.slice(4);
      try { s = decodeURIComponent(escape(atob(s))); } catch (e) { s = atob(s); }
    }
    const o = JSON.parse(s);
    if (!o || (o.v !== 1 && !o.data) || (o.app && o.app !== "deutsch-im-alltag")) throw new Error("bad");
    return o.data ? o : { v: 1, at: 0, data: o };
  }
  function newerItem(a, b) {
    const at = (a && (a.lt || a.t)) || 0;
    const bt = (b && (b.lt || b.t)) || 0;
    return bt >= at ? b : a;
  }
  function mergeList(cur, inc, keyFn) {
    const map = {};
    (cur || []).forEach(function (x) { map[keyFn(x)] = x; });
    (inc || []).forEach(function (x) {
      const k = keyFn(x);
      map[k] = map[k] ? newerItem(map[k], x) : x;
    });
    const out = [];
    Object.keys(map).forEach(function (k) { out.push(map[k]); });
    return out;
  }
  function applyBackup(pack, mode) {
    const inc = pack.data || {};
    const at = pack.at || 0;
    if (mode !== "merge") {
      store.done = inc.done || {};
      store.scores = inc.scores || {};
      store.words = inc.words || [];
      store.review = inc.review || [];
      store.favs = inc.favs || [];
      if (inc.settings) store.settings = Object.assign({}, store.settings, inc.settings);
      if (inc.stats) store.stats = inc.stats;
      if (inc.last) store.last = inc.last;
    } else {
      store.done = Object.assign({}, store.done || {}, inc.done || {});
      const scores = Object.assign({}, store.scores || {});
      Object.keys(inc.scores || {}).forEach(function (id) {
        const a = scores[id], b = inc.scores[id];
        if (!a) scores[id] = b;
        else if (b && ((b.t || 0) >= (a.t || 0))) scores[id] = { best: Math.max(a.best || 0, b.best || 0), last: b.last, t: b.t };
        else if (b) scores[id] = { best: Math.max(a.best || 0, b.best || 0), last: a.last, t: a.t };
      });
      store.scores = scores;
      store.words = mergeList(store.words, inc.words, function (x) { return x.key || x.de; });
      store.review = mergeList(store.review, inc.review, function (x) { return x.k; });
      store.favs = mergeList(store.favs, inc.favs, function (x) { return x.k; });
      if (inc.settings && at) store.settings = Object.assign({}, store.settings, inc.settings);
      ensureStats();
      if (inc.stats && inc.stats.days) {
        Object.keys(inc.stats.days).forEach(function (k) {
          const a = store.stats.days[k] || { min: 0, cards: 0, quiz: 0, quizSum: 0 };
          const b = inc.stats.days[k] || {};
          store.stats.days[k] = {
            min: Math.max(a.min || 0, b.min || 0),
            cards: Math.max(a.cards || 0, b.cards || 0),
            quiz: Math.max(a.quiz || 0, b.quiz || 0),
            quizSum: Math.max(a.quizSum || 0, b.quizSum || 0)
          };
        });
        if ((inc.stats.streak || 0) > (store.stats.streak || 0) && inc.stats.last === store.stats.last) store.stats.streak = inc.stats.streak;
      }
      if (inc.last && !store.last) store.last = inc.last;
    }
    migrateSrs();
    save();
    if (window.AndroidApp && window.AndroidApp.refreshWidget) try { window.AndroidApp.refreshWidget(); } catch (e) {}
  }
  function renderBackup() {
    document.title = "نسخ احتياطي / نقل – Sprich einfach";
    setGroupTheme(null);
    const payload = backupPayload();
    const code = encodeBackup(payload);
    const json = JSON.stringify(payload);
    view.innerHTML = `<section class="page">
      <h1>${ic("share")} نسخ احتياطي / نقل</h1>
      <p class="bak-note">هذا النقل <b>يدوي وليس تلقائياً</b>. لا يوجد حساب ولا خادم: تصدّر تقدّمك (المراجعة، المفضلة، المراجعة الذكية، الإعدادات والإحصاءات) كملف أو كنص، ثم تستورده في الموقع أو الهاتف. عند الدمج نُبقي العنصر الأحدث.</p>
      <div class="srs">
        <button type="button" class="btn primary" id="bak-dl">${ic("download")} تنزيل ملف</button>
        ${window.AndroidApp && window.AndroidApp.shareBackup ? `<button type="button" class="btn" id="bak-share">${ic("share")} مشاركة</button>` : ""}
        <button type="button" class="btn" id="bak-copy">${ic("copy")} نسخ الرمز</button>
      </div>
      <h2 class="grp-h">رمز للنسخ واللصق</h2>
      <textarea class="bak-code" id="bak-code" readonly></textarea>
      <h2 class="grp-h">${ic("qr-code")} رمز QR</h2>
      <div id="qr-box"></div>
      <p class="bak-note" id="qr-note"></p>
      <h2 class="grp-h">${ic("upload")} استيراد</h2>
      <div class="srs">
        <label class="btn sm">${ic("upload")} اختر ملفاً<input type="file" id="bak-file" accept="application/json,text/plain,.json" hidden></label>
        ${window.AndroidApp && window.AndroidApp.openBackup ? `<button type="button" class="btn sm" id="bak-open">من الملفات</button>` : ""}
      </div>
      <textarea class="bak-code" id="bak-in" placeholder="الصق الرمز هنا ثم اضغط استورد"></textarea>
      <div class="srs"><button type="button" class="btn primary" id="bak-go">${ic("upload")} استورد وادمج (الأحدث يبقى)</button></div>
    </section>`;
    const ta = $("#bak-code"); ta.value = code;
    $("#bak-copy").onclick = function () {
      ta.select();
      try { document.execCommand("copy"); toast("تم نسخ الرمز."); } catch (e) { toast("انسخ الرمز يدوياً."); }
    };
    $("#bak-dl").onclick = function () {
      const blob = new Blob([json], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "deutsch-backup.json";
      document.body.appendChild(a); a.click(); a.remove();
    };
    const sh = $("#bak-share");
    if (sh) sh.onclick = function () { try { window.AndroidApp.shareBackup(json); } catch (e) { toast("تعذّرت المشاركة."); } };
    const qrBox = $("#qr-box"), qrNote = $("#qr-note");
    if (typeof qrcode === "function" && code.length <= 800) {
      try {
        const q = qrcode(0, "M");
        q.addData(code);
        q.make();
        qrBox.innerHTML = q.createImgTag(3, 4);
        qrNote.textContent = "امسح الرمز على الجهاز الآخر إذا كانت البيانات قصيرة.";
      } catch (e) {
        qrNote.textContent = "تعذّر إنشاء الرمز. استخدم الملف أو النسخ.";
      }
    } else {
      qrNote.textContent = "البيانات أكبر من أن تُنقل برمز QR بشكل موثوق. استخدم الملف أو نسخ الرمز.";
    }
    function ingest(raw) {
      try {
        const pack = decodeBackup(raw);
        applyBackup(pack, "merge");
        toast("تم الاستيراد ودمج الأحدث.");
        renderBackup();
      } catch (e) { toast("ملف أو رمز غير صالح."); }
    }
    window.onAndroidBackup = function (kind, payload) { if (kind === "import") ingest(payload); };
    $("#bak-file").onchange = function () {
      const f = this.files && this.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = function () { ingest(String(r.result || "")); };
      r.readAsText(f);
    };
    const op = $("#bak-open"); if (op) op.onclick = function () { try { window.AndroidApp.openBackup(); } catch (e) {} };
    $("#bak-go").onclick = function () { ingest($("#bak-in").value); };
  }

  function bindDialoguePractice(d) {
    const hid = $("#btn-hidede");
    if (hid) hid.onclick = function () { setHideDe(!hideDeOn()); };
    const role = $("#btn-role");
    if (role) role.onclick = function () { openRolePlay(d); };
    $$(".ln .shd").forEach(function (b) {
      b.onclick = function (e) { e.stopPropagation(); openShadow(d, +b.closest(".ln").dataset.i); };
    });
    applyHideDe();
    bindHideReveal();
  }
  function bindReviewPractice() {
    applyHideDe();
    $$(".ritem").forEach(function (el) {
      el.addEventListener("click", function (e) {
        if (!hideDeOn()) return;
        if (e.target.closest && e.target.closest("button")) return;
        el.classList.add("shown");
      });
    });
    $$(".ritem .r-speak").forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        const item = b.closest(".ritem");
        const de = (item && item.getAttribute("data-de")) || "";
        askMicThen(function () {
          if (!canRecognize()) { toast("التعرّف غير متاح على هذا الجهاز. قل الجملة ثم اكشف الألماني."); return; }
          toast("تكلم الآن…");
          startListen(function (kind, text) {
            if (kind === "partial") return;
            if (kind === "result") {
              const m = matchWords(de, text || "");
              toast("النتيجة: " + m.pct + "%");
              const g = item && item.querySelector(".g");
              if (g) { g.classList.add("exp"); g.innerHTML = marksHTML(m); item.classList.add("shown"); }
              noteStudy("card", 1); save();
            } else toast("لم نتعرّف على الكلام. حاول مرة أخرى أو اكشف الجملة.");
          });
        });
      };
    });
  }


  function initContentToast() {
    window.onAndroidContent = function (kind) { if (kind === "updated") toast("تم تحديث المحتوى"); };
    if (!window.AndroidApp || !window.AndroidApp.contentStatus) return;
    const st = ccReadNative(true);
    if (st && st.toast) { st.toast = false; toast("تم تحديث المحتوى"); }
  }
  function boot() {
    migrateSrs();
    ensureStats();
    initContentToast(); // قبل route حتى لا تستهلك صفحة «المزيد» علامة «تم تحديث المحتوى»
    route();
    if (DA.prefetchIdle) DA.prefetchIdle();
    startStudyClock();
    avCheck(); // فحص هادئ عند فتح التطبيق: هل يوجد محتوى أو تطبيق أحدث؟
  }
  updateWordCount();
  document.addEventListener("DOMContentLoaded", boot);
  if (document.readyState !== "loading") boot();
})();
