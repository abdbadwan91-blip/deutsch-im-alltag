// Review-Liste + Favoriten (Web). BASE=… für die Live-Seite.
const { chromium } = require('playwright');
(async () => {
  const base = process.env.BASE || 'http://localhost:8765/'; const shots = process.env.SHOTS || '/workspace/deutsch-app/screenshots/';
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const errors = []; p.on('pageerror', (e) => errors.push(e.message)); p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  const out = {};
  await p.goto(base + '#/'); await p.evaluate(() => localStorage.clear()); await p.goto(base + '#/d/top01'); await p.reload();
  await p.waitForSelector('#sec-dlg .w');
  const w = p.locator('#sec-dlg .ln[data-i="2"] .w').nth(1); out.word = await w.textContent(); await w.click(); await p.waitForSelector('.pop');
  await p.locator('.pop .x').click();
  await p.locator('#sec-dlg .ln[data-i="2"] .w').nth(1).click(); await p.locator('.pop .x').click(); // zweites Mal → Zähler
  // Mehrwort-Auswahl über Auswahl-Modus
  const tools = p.locator('#btn-tools'); if (await tools.isVisible()) await tools.click(); await p.locator('#btn-sel').click(); await p.locator('#sec-dlg .ln[data-i="4"] .w').nth(0).click(); await p.locator('#sec-dlg .ln[data-i="4"] .w').nth(2).click();
  await p.waitForSelector('.pop'); out.phrase = await p.locator('.pop .gw').textContent(); await p.locator('.pop .x').click();
  // Stern
  await p.locator('#sec-dlg .ln[data-i="3"] .fav').click(); out.starOn = await p.locator('#sec-dlg .ln[data-i="3"] .fav').evaluate((e) => e.classList.contains('on'));
  await p.screenshot({ path: shots + 'web_star_on_line.png' });
  const st = await p.evaluate(() => JSON.parse(localStorage.getItem('deutschApp.v1')));
  out.review = st.review.map((x) => [x.de, x.ar, x.n, x.src, x.li, x.sde.slice(0, 40)]); out.favs = st.favs.map((f) => [f.k, f.de.slice(0, 40)]);
  await p.goto(base + '#/'); await p.waitForSelector('#pk-review'); out.homeRev = await p.locator('#pk-review small').textContent(); out.homeFav = await p.locator('#pk-favs small').textContent();
  await p.locator('#pk-review').click(); await p.waitForSelector('.ritem'); out.revItems = await p.locator('.ritem').count(); out.mark = await p.locator('.ritem mark').first().textContent();
  await p.screenshot({ path: shots + 'web_review_list.png', fullPage: true });
  await p.locator('#rev-start').click(); await p.locator('#rc-show').click(); await p.screenshot({ path: shots + 'web_review_mode.png' });
  await p.locator('#rc-x').click();
  await p.locator('.ritem .r-ok').first().click(); out.openAfterOk = await p.locator('.ritem').count();
  await p.goto(base + '#/favs'); await p.waitForSelector('.ritem'); out.favItems = await p.locator('.ritem').count(); await p.screenshot({ path: shots + 'web_favs.png', fullPage: true });
  // Liste: Stern auf Fahrschule-Eintrag
  await p.goto(base + '#/list/fahrschule'); await p.waitForSelector('#lbody .litem .fav'); await p.locator('#lbody .litem .fav').first().click();
  out.listStar = await p.locator('#lbody .litem .fav').first().evaluate((e) => e.classList.contains('on'));
  await p.locator('#lbody .litem .w').first().click(); await p.locator('.pop .x').click();
  const st2 = await p.evaluate(() => JSON.parse(localStorage.getItem('deutschApp.v1')));
  out.favs2 = st2.favs.map((f) => f.k); out.review2 = st2.review.map((x) => x.src + ':' + x.de);
  out.errors = errors; console.log(JSON.stringify(out, null, 1)); await b.close();
})();
