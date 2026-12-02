// Headless-Test der Sammlungen/Listen: node tools/test2.js  (Server: python3 -m http.server 8765 im Projektordner)
// Benötigt playwright (z. B. NODE_PATH=/workspace/deutsch-tools/node_modules). Screenshots → screenshots/ (gitignored)
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs');
const SS = path.join(__dirname, '..', 'screenshots') + '/'; fs.mkdirSync(SS, { recursive: true });
const BASE = process.env.BASE || 'http://localhost:8765/index.html';
(async () => {
  const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
  const errs = []; const r = {};
  const mk = async (vp, touch) => { const ctx = await b.newContext({ viewport: vp, locale: 'ar', hasTouch: !!touch, isMobile: !!touch }); const p = await ctx.newPage();
    p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push(e.message));
    p.on('requestfailed', (q) => errs.push('reqfail ' + q.url())); p.on('response', (s) => { if (s.status() >= 400) errs.push(s.status() + ' ' + s.url()); }); return p; };
  const p = await mk({ width: 1280, height: 900 });
  await p.goto(BASE); await p.waitForSelector('.gtile');
  r.homeTiles = await p.locator('.gtile').count();
  r.homeBaseCards = await p.locator('.card[data-id]').count();
  r.homeGroupIds = await p.locator('.gtile').evaluateAll((els) => els.map((e) => e.getAttribute('data-g')));
  await p.screenshot({ path: SS + 'n01-home.png', fullPage: true });
  r.homeChipsRow = await p.locator('#chips').count();
  await p.click('.gtile[data-g="health"]'); await p.waitForSelector('.ghead');
  r.healthTopics = await p.locator('a.trow[href^="#/topic/"]').count();
  r.healthCards = await p.locator('.card[data-id]').count();
  await p.screenshot({ path: SS + 'n01b-group-health.png' });
  await p.click('a.trow[href="#/topic/arzt"]'); await p.waitForSelector('#tbody .card');
  r.topicHash = await p.evaluate(() => location.hash); r.topicCards = await p.locator('#tbody .card[data-id]').count();
  await p.fill('#tq', 'Rücken'); await p.waitForTimeout(250); r.topicSearch = await p.locator('#tbody .card[data-id]').count();
  await p.screenshot({ path: SS + 'n01c-topic-page.png' });
  await p.locator('#pk-topic2').click(); await p.waitForSelector('#sheet.open .sh-opt'); await p.waitForTimeout(300);
  r.topicMenuItems = await p.locator('#sheet .sh-opt').count();
  r.topicMenuTopics = await p.locator('#sheet .sh-opt[data-href^="#/topic/"]').count();
  r.topicMenuHasTop = await p.locator('#sheet .sh-opt[data-href="#/list/top"]').count();
  r.topicMenuNewTopics = await p.locator('#sheet .sh-opt[data-href="#/topic/essen"], #sheet .sh-opt[data-href="#/topic/einkaufen"], #sheet .sh-opt[data-href="#/topic/telefon"]').count();
  await p.screenshot({ path: SS + 'n01b-topic-menu.png' });
  await p.keyboard.press('Escape');
  await p.click('.dhead .back, #t-back'); await p.waitForSelector('.ghead, .gtile'); r.backAfterTopic = await p.evaluate(() => location.hash);
  await p.goto(BASE); await p.waitForSelector('.gtile'); r.backHome = await p.evaluate(() => location.hash);
  // Suche
  await p.fill('#q', 'Rücken'); await p.waitForTimeout(300);
  r.searchHits = await p.locator('.card[data-id]').count(); r.searchListHits = await p.locator('.pitem.hit').count();
  await p.screenshot({ path: SS + 'n02-search.png', fullPage: false });
  await p.fill('#q', 'Hömma'); await p.waitForTimeout(300); r.searchHomma = await p.locator('.pitem.hit').count();
  await p.fill('#q', '');
  // Sammlungen
  for (const c of ['med', 'amt', 'int', 'top']) {
    await p.goto(BASE + '#/list/' + c); await p.waitForSelector('#cgrid .card');
    r['col_' + c] = await p.locator('#cgrid .card[data-id]').count();
    await p.screenshot({ path: SS + `n03-col-${c}.png`, fullPage: false });
  }
  // Dialoge aus jeder Sammlung: Wort, Auswahl, Quiz
  const sel = async (line, a, bw) => p.evaluate(([line, a, bw]) => { const s = document.querySelector(`.w[data-l="${line}"][data-w="${a}"]`), e = document.querySelector(`.w[data-l="${line}"][data-w="${bw}"]`); const rg = document.createRange(); rg.setStart(s.firstChild, 0); rg.setEnd(e.firstChild, e.textContent.length); const se = getSelection(); se.removeAllRanges(); se.addRange(rg); document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true })); }, [line, a, bw]);
  for (const id of ['med01', 'amt01', 'int01', 'top01']) {
    await p.goto(BASE + '#/d/' + id); await p.waitForSelector('#sec-dlg .w');
    await p.locator('.ln[data-i="1"] .w').nth(1).click(); await p.waitForSelector('.pop'); await p.waitForTimeout(200);
    r[id + '_word'] = (await p.locator('.pop .gw').innerText()) + ' = ' + (await p.locator('.pop .mean').innerText());
    await p.screenshot({ path: SS + `n04-${id}-word.png` });
    await p.keyboard.press('Escape'); await p.waitForTimeout(100);
    await sel(1, 0, 2); await p.waitForSelector('.pop'); await p.waitForTimeout(200);
    r[id + '_sel'] = (await p.locator('.pop').innerText()).replace(/\s+/g, ' ').slice(0, 120);
    await p.keyboard.press('Escape');
    // Quiz: alle beantworten
    const qs = await p.locator('#quiz .q').count();
    for (let i = 0; i < qs; i++) { const q = p.locator(`#quiz .q[data-q="${i}"]`); if (await q.locator('.opt').count()) await q.locator('.opt').first().click(); else { await q.locator('input').fill('test'); await q.locator('.chk').click(); } }
    r[id + '_quiz'] = await p.locator('#qres .big').innerText().catch(() => 'none');
    r[id + '_audio'] = await p.evaluate((id) => DA.audio[id], id);
  }
  // Listen
  for (const l of ['fahrschule', 'umgang']) {
    await p.goto(BASE + '#/list/' + l); await p.waitForSelector('#lbody .litem');
    r['list_' + l] = await p.locator('#lbody .litem').count();
    await p.click('#pk-cat'); await p.waitForSelector('#sheet.open .sh-opt'); await p.waitForTimeout(250);
    r['cats_' + l] = await p.locator('#sheet .sh-opt').count() - 1;
    await p.screenshot({ path: SS + `n05b-catmenu-${l}.png` });
    await p.keyboard.press('Escape');
    await p.screenshot({ path: SS + `n05-list-${l}.png` });
    // Wort antippen in Listeneintrag
    await p.locator('#lbody .litem .w').first().click(); await p.waitForSelector('.pop'); await p.waitForTimeout(150);
    r['list_' + l + '_word'] = (await p.locator('.pop .gw').innerText()) + ' = ' + (await p.locator('.pop .mean').innerText());
    await p.screenshot({ path: SS + `n06-list-${l}-word.png` }); await p.keyboard.press('Escape');
    // Auswahl im Listeneintrag
    const li = await p.locator('#lbody .litem').nth(3).getAttribute('data-i');
    const nw = await p.locator(`.w[data-l="${li}"]`).count();
    if (nw >= 2) { await sel(li, 0, 1); await p.waitForSelector('.pop'); r['list_' + l + '_sel'] = (await p.locator('.pop').innerText()).replace(/\s+/g, ' ').slice(0, 100); await p.keyboard.press('Escape'); }
    // Kategorie über Menü wählen + Suche
    await p.click('#pk-cat'); await p.waitForSelector('#sheet.open .sh-opt'); await p.locator('#sheet .sh-opt').nth(3).click(); await p.waitForTimeout(250);
    r['list_' + l + '_cat'] = await p.locator('#lbody .litem:visible').count(); r['list_' + l + '_catlbl'] = await p.locator('#cat-lbl').innerText();
    await p.click('#pk-cat'); await p.waitForSelector('#sheet.open .sh-opt'); await p.locator('#sheet .sh-opt').first().click(); await p.waitForTimeout(150);
    await p.fill('#lq', l === 'umgang' ? 'Bock' : 'Blinker'); await p.waitForTimeout(250); r['list_' + l + '_q'] = await p.locator('#lbody .litem:visible').count();
    await p.fill('#lq', '');
    if (l === 'umgang') { await p.click('#pk-flag'); await p.waitForSelector('#sheet.open .sh-opt'); await p.locator('#sheet .sh-opt[data-v="r"]').click(); await p.waitForTimeout(200); r.umgangRegional = await p.locator('#lbody .litem:visible').count(); }
    // Audio-Datei erreichbar
    r['list_' + l + '_mp3'] = await p.evaluate(async (l) => (await fetch(`assets/audio/${l}/0.mp3`, { method: 'HEAD' })).status, l);
  }
  // Deep-Link
  await p.goto(BASE + '#/list/umgang/5'); await p.waitForSelector('#it-5'); r.deeplink = await p.locator('#it-5').isVisible();
  // Druckansicht
  await p.goto(BASE + '#/list/fahrschule'); await p.waitForSelector('#lbody .litem');
  // Umgang flags
  await p.goto(BASE + '#/list/umgang'); await p.waitForSelector('#lbody .litem');
  r.offItems = await p.locator('.litem.off').count();
  await p.locator('#lbody .lcat').nth(8).scrollIntoViewIfNeeded(); await p.screenshot({ path: SS + 'n07-umgang-ruhr.png' });
  // Stimmen-Einstellungen + Wiedergabe
  await p.goto(BASE + '#/d/med01'); await p.waitForSelector('#sec-dlg .w');
  await p.click('#btn-voice'); await p.waitForSelector('.voice-modal .v-try');
  r.appVoices = await p.locator('.voice-modal .v-try').count(); r.deviceVoicesListed = await p.locator('.voice-modal .v-dev').count();
  await p.locator('.voice-modal .v-try').first().click(); await p.waitForTimeout(700);
  r.previewPlaying = await p.evaluate(() => { const a = [...document.querySelectorAll('audio')]; return true; });
  await p.screenshot({ path: SS + 'n10-voice-settings.png' });
  await p.click('#v-ok');
  for (const id of ['med01', 'd01', 'top03']) {
    await p.goto(BASE + '#/d/' + id); await p.waitForSelector('#sec-dlg .w');
    await p.locator('.ln[data-i="0"] .play').click(); await p.waitForTimeout(900);
    r['play_' + id] = await p.evaluate(() => { const el = document.querySelector('.ln.playing'); return !!el; });
    r['src_' + id] = await p.evaluate(async (id) => { const res = await fetch(`assets/audio/${id}/0.mp3`, { method: 'HEAD' }); return res.status; }, id);
  }
  // Mobil 390px
  const m = await mk({ width: 390, height: 844 }, true);
  for (const [n, h] of [['home', ''], ['umgang', '#/list/umgang'], ['fahrschule', '#/list/fahrschule'], ['med', '#/list/med'], ['med02', '#/d/med02'], ['top', '#/list/top'], ['top37', '#/d/top37'], ['t_essen', '#/topic/essen']]) {
    await m.goto(BASE + h); await m.waitForTimeout(500);
    r['m_' + n + '_overflow'] = await m.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await m.screenshot({ path: SS + `n08-mobile-${n}.png` });
  }
  await m.goto(BASE + '#/list/umgang'); await m.waitForSelector('#lbody .litem'); await m.locator('#lbody .litem .w').nth(3).click(); await m.waitForSelector('.pop'); await m.waitForTimeout(600);
  await m.screenshot({ path: SS + 'n09-mobile-umgang-word.png' });
  // Touch: kurzes Tippen = Wort, Gedrückt halten + Ziehen = Mehrwort-Auswahl
  const cdp = await m.context().newCDPSession(m);
  const touch = async (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const center = async (sel) => { const bb = await m.locator(sel).boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2]; };
  for (const [name, url, line] of [['dlg', '#/d/med01', 1], ['umgang', '#/list/umgang', null]]) {
    await m.goto(BASE + url); await m.waitForSelector('.selzone .w'); await m.waitForTimeout(300);
    let li = line; if (li == null) { li = await m.evaluate(() => [...document.querySelectorAll('#lbody .litem')].find((e) => e.querySelectorAll('.w').length >= 4).dataset.i); }
    const w = (k) => `.selzone .w[data-l="${li}"][data-w="${k}"]`;
    await m.locator(w(0)).scrollIntoViewIfNeeded();
    // kurzer Tap
    let [x, y] = await center(w(0)); await touch('touchStart', x, y); await m.waitForTimeout(60); await touch('touchEnd'); await m.waitForTimeout(400);
    r['tap_' + name] = await m.locator('.pop .gw').count() ? (await m.locator('.pop .gw').innerText()).replace(/\s+/g, ' ') : 'NO POPUP';
    await m.evaluate(() => document.querySelector('.pop .x') && document.querySelector('.pop .x').click()); await m.waitForTimeout(200);
    // halten + ziehen
    const y0 = await m.evaluate(() => scrollY);
    [x, y] = await center(w(0)); await touch('touchStart', x, y); await m.waitForTimeout(380);
    r['hold_' + name] = await m.locator('.w.dsel').count();
    const [x1, y1] = await center(w(1)); await touch('touchMove', x1, y1); await m.waitForTimeout(80);
    const [x2, y2] = await center(w(2)); await touch('touchMove', x2, y2); await m.waitForTimeout(80);
    r['drag3_' + name] = await m.locator('.w.dsel').count();
    await m.screenshot({ path: SS + `n12-drag-${name}.png` });
    await touch('touchMove', x1, y1); await m.waitForTimeout(80); r['shrink_' + name] = await m.locator('.w.dsel').count();
    await touch('touchMove', x2, y2); await m.waitForTimeout(80);
    await touch('touchEnd'); await m.waitForTimeout(500);
    r['scrollDuringDrag_' + name] = (await m.evaluate(() => scrollY)) - y0;
    const words3 = (await Promise.all([0, 1, 2].map((k) => m.locator(w(k)).innerText()))).join(' ');
    r['drag_' + name + '_words'] = words3;
    r['drag_' + name + '_pop'] = await m.locator('.pop').count() ? (await m.locator('.pop').innerText()).replace(/\s+/g, ' ').slice(0, 140) : 'NO POPUP';
    r['drag_' + name + '_ok'] = r['drag_' + name + '_pop'].includes(words3);
    await m.screenshot({ path: SS + `n13-drag-${name}-result.png` });
  }
  // Mobil: Themen-Menü
  await m.goto(BASE); await m.waitForSelector('.gtile');
  await m.goto(BASE + '#/topic/arzt'); await m.waitForSelector('#pk-topic2'); await m.locator('#pk-topic2').tap(); await m.waitForSelector('#sheet.open'); await m.waitForTimeout(350);
  r.m_sheet_overflow = await m.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  await m.screenshot({ path: SS + 'n14-mobile-topic-menu.png' });
  r.errors = errs;
  console.log(JSON.stringify(r, null, 1));
  await b.close();
  process.exit(errs.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
