// Headless-Test der Sammlungen/Listen: node tools/test2.js  (Server: python3 -m http.server 8765 im Projektordner)
// Benötigt playwright (z. B. NODE_PATH=/workspace/deutsch-tools/node_modules). Screenshots → screenshots/ (gitignored)
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs');
const SS = path.join(__dirname, '..', 'screenshots') + '/'; fs.mkdirSync(SS, { recursive: true });
const BASE = process.env.BASE || 'http://localhost:8765/index.html';
(async () => {
  const b = await chromium.launch();
  const errs = []; const r = {};
  const mk = async (vp) => { const ctx = await b.newContext({ viewport: vp, locale: 'ar' }); const p = await ctx.newPage();
    p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push(e.message));
    p.on('requestfailed', (q) => errs.push('reqfail ' + q.url())); p.on('response', (s) => { if (s.status() >= 400) errs.push(s.status() + ' ' + s.url()); }); return p; };
  const p = await mk({ width: 1280, height: 900 });
  await p.goto(BASE); await p.waitForSelector('.card.tile');
  r.homeTiles = await p.locator('.card.tile').count();
  r.homeBaseCards = await p.locator('.card[data-id]').count();
  await p.screenshot({ path: SS + 'n01-home.png', fullPage: true });
  // Suche
  await p.fill('#q', 'Rücken'); await p.waitForTimeout(300);
  r.searchHits = await p.locator('.card[data-id]').count(); r.searchListHits = await p.locator('.pitem.hit').count();
  await p.screenshot({ path: SS + 'n02-search.png', fullPage: false });
  await p.fill('#q', 'Hömma'); await p.waitForTimeout(300); r.searchHomma = await p.locator('.pitem.hit').count();
  await p.fill('#q', '');
  // Sammlungen
  for (const c of ['med', 'amt', 'int']) {
    await p.goto(BASE + '#/list/' + c); await p.waitForSelector('#cgrid .card');
    r['col_' + c] = await p.locator('#cgrid .card[data-id]').count();
    await p.screenshot({ path: SS + `n03-col-${c}.png`, fullPage: false });
  }
  // Dialoge aus jeder Sammlung: Wort, Auswahl, Quiz
  const sel = async (line, a, bw) => p.evaluate(([line, a, bw]) => { const s = document.querySelector(`.w[data-l="${line}"][data-w="${a}"]`), e = document.querySelector(`.w[data-l="${line}"][data-w="${bw}"]`); const rg = document.createRange(); rg.setStart(s.firstChild, 0); rg.setEnd(e.firstChild, e.textContent.length); const se = getSelection(); se.removeAllRanges(); se.addRange(rg); document.dispatchEvent(new MouseEvent('mouseup', { bubbles: true })); }, [line, a, bw]);
  for (const id of ['med01', 'amt01', 'int01']) {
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
    r['list_' + l] = await p.locator('#lbody .litem').count(); r['cats_' + l] = await p.locator('#catchips .chip').count();
    await p.screenshot({ path: SS + `n05-list-${l}.png` });
    // Wort antippen in Listeneintrag
    await p.locator('#lbody .litem .w').first().click(); await p.waitForSelector('.pop'); await p.waitForTimeout(150);
    r['list_' + l + '_word'] = (await p.locator('.pop .gw').innerText()) + ' = ' + (await p.locator('.pop .mean').innerText());
    await p.screenshot({ path: SS + `n06-list-${l}-word.png` }); await p.keyboard.press('Escape');
    // Auswahl im Listeneintrag
    const li = await p.locator('#lbody .litem').nth(3).getAttribute('data-i');
    const nw = await p.locator(`.w[data-l="${li}"]`).count();
    if (nw >= 2) { await sel(li, 0, 1); await p.waitForSelector('.pop'); r['list_' + l + '_sel'] = (await p.locator('.pop').innerText()).replace(/\s+/g, ' ').slice(0, 100); await p.keyboard.press('Escape'); }
    // Kategorie-Filter + Suche
    await p.locator('#catchips .chip').nth(2).click(); await p.waitForTimeout(150); r['list_' + l + '_cat'] = await p.locator('#lbody .litem:visible').count();
    await p.locator('#catchips .chip').first().click(); await p.waitForTimeout(100);
    await p.fill('#lq', l === 'umgang' ? 'Bock' : 'Blinker'); await p.waitForTimeout(250); r['list_' + l + '_q'] = await p.locator('#lbody .litem:visible').count();
    // Audio-Datei erreichbar
    r['list_' + l + '_mp3'] = await p.evaluate(async (l) => (await fetch(`assets/audio/${l}/0.mp3`, { method: 'HEAD' })).status, l);
  }
  // Deep-Link
  await p.goto(BASE + '#/list/umgang/5'); await p.waitForSelector('#it-5'); r.deeplink = await p.locator('#it-5').isVisible();
  // Druckansicht
  await p.goto(BASE + '#/list/fahrschule'); await p.waitForSelector('#lbody .litem');
  // Umgang flags
  await p.goto(BASE + '#/list/umgang'); await p.waitForSelector('#lbody .litem');
  r.flags = await p.locator('#flagchips .chip').count(); r.offItems = await p.locator('.litem.off').count();
  await p.locator('#lbody .lcat').nth(8).scrollIntoViewIfNeeded(); await p.screenshot({ path: SS + 'n07-umgang-ruhr.png' });
  // Mobil 390px
  const m = await mk({ width: 390, height: 844 });
  for (const [n, h] of [['home', ''], ['umgang', '#/list/umgang'], ['fahrschule', '#/list/fahrschule'], ['med', '#/list/med'], ['med02', '#/d/med02']]) {
    await m.goto(BASE + h); await m.waitForTimeout(500);
    r['m_' + n + '_overflow'] = await m.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    await m.screenshot({ path: SS + `n08-mobile-${n}.png` });
  }
  await m.goto(BASE + '#/list/umgang'); await m.waitForSelector('#lbody .litem'); await m.locator('#lbody .litem .w').nth(3).click(); await m.waitForSelector('.pop'); await m.waitForTimeout(600);
  await m.screenshot({ path: SS + 'n09-mobile-umgang-word.png' });
  r.errors = errs;
  console.log(JSON.stringify(r, null, 1));
  await b.close();
  process.exit(errs.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
