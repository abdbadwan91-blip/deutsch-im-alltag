const { chromium } = require('playwright');
const assert = require('assert');

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });

  // 1. Home: Daily Goal & Streak card renders, target picker works & persists
  await p.goto('http://localhost:8765/#/', { waitUntil: 'networkidle' });
  await p.waitForSelector('#daily-goal-card');
  const goalInit = await p.textContent('#daily-goal-card');
  assert(goalInit.includes('0 / 2'), 'Expected initial 0 / 2 goal, got: ' + goalInit);
  await p.click('#goal-edit');
  await p.waitForSelector('#goal-picker:not(.hidden)');
  await p.click('#goal-picker .gp-b[data-goal="1"]');
  await p.waitForSelector('#daily-goal-card');
  assert((await p.textContent('#daily-goal-card')).includes('0 / 1'), 'Goal target should update to 1');
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForSelector('#daily-goal-card');
  assert((await p.textContent('#daily-goal-card')).includes('0 / 1'), 'Goal target 1 should persist across reload');

  // 2. Speed selector (0.75x / 1x / 1.25x) persists & sets playbackRate; per-line loop toggles
  await p.goto('http://localhost:8765/#/d/d01', { waitUntil: 'networkidle' });
  await p.waitForSelector('.spd-pills');
  await p.click('.spd-pills .spd-b[data-rate="0.75"]');
  assert.strictEqual(await p.evaluate(() => localStorage.getItem('da_speed')), '0.75', 'da_speed should be 0.75');
  await p.reload({ waitUntil: 'networkidle' });
  await p.waitForSelector('.spd-pills .spd-b[data-rate="0.75"].on');
  await p.click('.spd-pills .spd-b[data-rate="1.25"]');
  assert.strictEqual(await p.evaluate(() => localStorage.getItem('da_speed')), '1.25', 'da_speed should be 1.25');

  // Also check speed pills on special list page
  await p.goto('http://localhost:8765/#/list/kinder', { waitUntil: 'networkidle' });
  await p.waitForSelector('.spd-pills .spd-b[data-rate="1.25"].on');

  // Back to dialogue d01: test per-line loop toggle
  await p.goto('http://localhost:8765/#/d/d01', { waitUntil: 'networkidle' });
  await p.waitForSelector('.ln[data-i="0"] .loop');
  await p.click('.ln[data-i="0"] .loop');
  assert(await p.locator('.ln[data-i="0"].looping').count() === 1, 'Line 0 should have .looping');
  assert(await p.locator('.ln[data-i="0"] .loop.on').count() === 1, 'Loop button should be .on');
  await p.click('.ln[data-i="0"] .loop');
  assert(await p.locator('.ln[data-i="0"].looping').count() === 0, 'Loop should toggle off cleanly');

  // 3. Continuous Hands-Free Listening Mode (Car / Walk)
  await p.click('#btn-car');
  await p.waitForSelector('#car-bar');
  assert((await p.textContent('#car-prog')).trim().startsWith('1 /'), 'Car mode should start at line 1');
  await p.click('#car-next');
  assert((await p.textContent('#car-prog')).trim().startsWith('2 /'), 'Car mode Next should advance to line 2');
  await p.click('#car-prev');
  assert((await p.textContent('#car-prog')).trim().startsWith('1 /'), 'Car mode Prev should go back to line 1');
  await p.selectOption('#car-rep', '2');
  await p.selectOption('#car-gap', '4000');
  await p.check('#car-ar');
  await p.check('#car-auto');
  const carCfg = await p.evaluate(() => JSON.parse(localStorage.getItem('da_car') || '{}'));
  assert.strictEqual(carCfg.rep, 2);
  assert.strictEqual(carCfg.gap, 4000);
  assert.strictEqual(carCfg.ar, true);
  assert.strictEqual(carCfg.autoNext, true);
  await p.click('#car-play'); // pause
  assert((await p.textContent('#car-play')).includes('متابعة'), 'Pause should switch button to متابعة');
  // Navigate away -> CarMode must clean up
  await p.goto('http://localhost:8765/#/', { waitUntil: 'networkidle' });
  assert.strictEqual(await p.locator('#car-bar').count(), 0, 'Car bar should clean up on navigation');

  // 4. Interactive Role-Play Mode + Daily Goal credit
  await p.goto('http://localhost:8765/#/d/d01', { waitUntil: 'networkidle' });
  await p.click('#btn-role');
  await p.waitForSelector('#role-box');
  // Switch roles check
  const spkCount = await p.locator('#role-spks .btn').count();
  assert(spkCount >= 2, 'Should list at least 2 speaker roles');
  // Step through entire dialogue verifying user turn hides German and shows Arabic cue
  let sawHiddenDe = false, sawReveal = false;
  for (let step = 0; step < 30; step++) {
    if (await p.locator('.rp-done').count() > 0) break;
    if (await p.locator('#role-next').count() > 0) {
      if (!sawHiddenDe) {
        const isHidden = await p.locator('#role-de.hidden').count();
        const cueText = (await p.textContent('.rp-cue')).trim();
        assert(isHidden === 1, 'German text must be hidden on user turn');
        assert(cueText.length > 2, 'Arabic cue must be visible on user turn');
        sawHiddenDe = true;
        await p.click('#role-show');
        assert.strictEqual(await p.locator('#role-de.hidden').count(), 0, 'German text must reveal on tap');
        sawReveal = true;
      }
      await p.click('#role-next');
    } else if (await p.locator('#role-skip').count() > 0) {
      await p.click('#role-skip');
    } else {
      await p.waitForTimeout(100);
    }
  }
  assert(sawHiddenDe && sawReveal, 'Must verify hidden German & reveal on user turn');
  await p.waitForSelector('.rp-done');
  assert((await p.textContent('.rp-done')).includes('أحسنت'), 'Completion card should appear');
  // Test swap roles
  await p.click('#role-swap');
  await p.waitForSelector('.rp-prog');
  assert((await p.textContent('.rp-prog')).includes('السطر 1 /'), 'Swap roles should restart at line 1');
  await p.click('#role-x');

  // Verify Daily Goal incremented & reached celebratory badge on Home
  await p.goto('http://localhost:8765/#/', { waitUntil: 'networkidle' });
  await p.waitForSelector('#daily-goal-card');
  const goalAfter = await p.textContent('#daily-goal-card');
  assert(goalAfter.includes('1 / 1'), 'Daily goal should increment to 1 / 1, got: ' + goalAfter);
  assert(goalAfter.includes('حقّقت هدف اليوم'), 'Celebratory badge should appear when goal reached');

  // 5. Print / PDF export + @media print + AndroidApp.printPage bridge
  await p.goto('http://localhost:8765/#/d/d01', { waitUntil: 'networkidle' });
  await p.evaluate(() => {
    window._printedTitle = null;
    window.AndroidApp = { printPage: (t) => { window._printedTitle = t; } };
  });
  await p.click('#btn-tools');
  await p.click('#btn-print');
  await p.waitForSelector('#pr-go');
  await p.click('#pr-go');
  await p.waitForTimeout(200);
  const printedTitle = await p.evaluate(() => window._printedTitle);
  assert(printedTitle && printedTitle.includes('Sprich einfach'), 'AndroidApp.printPage should be called with dialogue title, got: ' + printedTitle);

  // Verify @media print hides app chrome & displays #print-root
  await p.emulateMedia({ media: 'print' });
  const printVis = await p.evaluate(() => ({
    root: getComputedStyle(document.querySelector('#print-root')).display,
    app: getComputedStyle(document.querySelector('#app')).display,
    topbar: getComputedStyle(document.querySelector('.topbar')).display,
    rows: document.querySelectorAll('#print-root table tr').length
  }));
  assert.strictEqual(printVis.root, 'block', '#print-root must be block in print media');
  assert.strictEqual(printVis.app, 'none', '#app must be hidden in print media');
  assert.strictEqual(printVis.topbar, 'none', '.topbar must be hidden in print media');
  assert(printVis.rows >= 6, '#print-root must have dialogue rows');

  assert.strictEqual(errs.length, 0, 'Console/page errors: ' + errs.join('; '));
  console.log('TEST7 PASS:', JSON.stringify({
    goalAfter: '1 / 1 + badge',
    speedPersisted: '0.75 & 1.25',
    loopToggle: true,
    carMode: carCfg,
    rolePlay: { sawHiddenDe, sawReveal, swapped: true },
    printBridge: printedTitle,
    printMedia: printVis,
    errors: errs.length
  }));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
