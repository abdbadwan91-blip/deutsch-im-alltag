const { chromium } = require('playwright');
const SS='/workspace/deutsch-app/screenshots/';
const BASE='http://localhost:8765/index.html';
(async()=>{
 const b=await chromium.launch();
 const errs=[];
 const ctx=await b.newContext({viewport:{width:1280,height:900},deviceScaleFactor:1,locale:'ar'});
 const p=await ctx.newPage();
 p.on('console',m=>{if(m.type()==='error')errs.push(m.text())}); p.on('pageerror',e=>errs.push(e.message));
 await p.goto(BASE); await p.waitForSelector('.gtile');
 const r={};
 r.groups=await p.locator('.gtile').count();
 r.cards=0;
 r.dir=await p.evaluate(()=>document.documentElement.dir);
 await p.screenshot({path:SS+'01-home.png',fullPage:false});
 await p.screenshot({path:SS+'01-home-full.png',fullPage:true});
 // dialogue
 await p.goto(BASE+'#/d/d05'); await p.waitForSelector('#sec-dlg .w');
 r.deDir=await p.evaluate(()=>getComputedStyle(document.querySelector('p.de')).direction);
 r.playAll=await p.locator('#btn-playall').isVisible(); r.linePlay=await p.locator('.ln .play').count();
 // word click
 const w=p.locator('.ln[data-i="1"] .w',{hasText:/^Termin$/}).first();
 await w.click(); await p.waitForSelector('.pop'); await p.waitForTimeout(400);
 await p.waitForTimeout(400); r.gloss=(await p.locator('.pop').innerText()).replace(/\s+/g,' ');
 await p.screenshot({path:SS+'02-dialogue-word-gloss.png'});
 await p.keyboard.press('Escape');
 // selection exact
 const sel=async(line,a,bw)=>p.evaluate(([line,a,bw])=>{const s=document.querySelector(`.w[data-l="${line}"][data-w="${a}"]`),e=document.querySelector(`.w[data-l="${line}"][data-w="${bw}"]`);const rg=document.createRange();rg.setStart(s.firstChild,0);rg.setEnd(e.firstChild,e.textContent.length);const se=getSelection();se.removeAllRanges();se.addRange(rg);document.dispatchEvent(new MouseEvent('mouseup',{bubbles:true}));},[line,a,bw]);
 // line1: "Guten Tag, hier ist Samir Haddad. Ich hätte gern einen Termin bei Dr. Becker." words: Guten0 Tag1 hier2 ist3 Samir4 Haddad5 Ich6 hätte7 gern8 einen9 Termin10
 await sel(1,6,10); await p.waitForSelector('.pop'); await p.waitForTimeout(200);
 r.selExact=(await p.locator('.pop').innerText()).replace(/\s+/g,' ');
 await p.screenshot({path:SS+'03-selection-translation.png'});
 await p.keyboard.press('Escape');
 // approximate selection: line 5 "Ich habe seit einer Woche starke Rückenschmerzen. Ich kann kaum noch sitzen." select "starke Rückenschmerzen. Ich kann" (5..8)
 await sel(5,5,8); await p.waitForSelector('.pop'); await p.waitForTimeout(200);
 r.selApprox=(await p.locator('.pop').innerText()).replace(/\s+/g,' ');
 await p.screenshot({path:SS+'03b-selection-approx.png'});
 await p.keyboard.press('Escape'); await p.evaluate(()=>getSelection().removeAllRanges());
 // line play
 await p.locator('.ln[data-i="0"] .play').click(); await p.waitForTimeout(400);
 r.playingClass=await p.locator('.ln.playing').count();
 r.audioSrc=await p.evaluate(()=>[...document.querySelectorAll('audio')].length);
 // full translation toggle
 await p.click('#btn-ar'); r.arVisible=await p.locator('.ar:not(.hidden)').count();
 await p.click('#btn-ar');
 // quiz
 await p.locator('#sec-q').scrollIntoViewIfNeeded();
 await p.locator('.q[data-q="0"] .opt[data-k="1"]').click();
 await p.locator('.q[data-q="1"] .opt[data-k="1"]').click();
 await p.locator('.q[data-q="2"] input').fill('Am Donnerstag'); await p.locator('.q[data-q="2"] .chk').click();
 await p.locator('.q[data-q="3"] .opt[data-k="0"]').click();
 r.fb=await p.locator('.fb').count(); r.fbWrong=await p.locator('.fb.no').count();
 await p.locator('.q[data-q="1"]').scrollIntoViewIfNeeded(); await p.evaluate(()=>window.scrollBy(0,-120));
 await p.screenshot({path:SS+'04-quiz-feedback.png'});
 await p.locator('.q[data-q="4"] .opt[data-k="0"]').click();
 r.result=(await p.locator('.result').innerText()).replace(/\s+/g,' ');
 await p.locator('.result').scrollIntoViewIfNeeded();
 await p.screenshot({path:SS+'04b-quiz-result.png'});
 // print
 await p.evaluate(()=>{window.print=()=>{window.__printed=true}});
 await p.click('#btn-print'); await p.screenshot({path:SS+'05a-print-dialog.png'});
 await p.check('#pr-k'); await p.click('#pr-go'); await p.waitForTimeout(200);
 r.printed=await p.evaluate(()=>window.__printed===true);
 await p.emulateMedia({media:'print'});
 await p.screenshot({path:SS+'05-print-view.png',fullPage:true});
 await p.pdf({path:SS+'05-print-d05.pdf',format:'A4'});
 await p.emulateMedia({media:'screen'});
 // racism dialogue
 await p.goto(BASE+'#/d/d15'); await p.waitForSelector('.ln.off');
 r.offLines=await p.locator('.ln.off').count();
 await p.screenshot({path:SS+'06-racism-dialogue.png'});
 // help
 await p.goto(BASE+'#/help'); await p.waitForSelector('.nums'); await p.screenshot({path:SS+'07-help.png',fullPage:true});
 // mobile
 const m=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true});
 const mp=await m.newPage(); mp.on('pageerror',e=>errs.push('m:'+e.message));
 await mp.goto(BASE); await mp.waitForSelector('.gtile'); await mp.screenshot({path:SS+'08-mobile-home.png'});
 await mp.goto(BASE+'#/d/d07'); await mp.waitForSelector('.w');
 await mp.locator('.ln[data-i="1"] .w',{hasText:/^Adresse$/}).first().tap(); await mp.waitForSelector('.pop'); await mp.waitForTimeout(300);
 await mp.screenshot({path:SS+'09-mobile-word-sheet.png'});
 await mp.locator('.pop .x').tap(); 
 const tools=mp.locator('#btn-tools');
 if (await tools.isVisible()) await tools.tap();
 await mp.locator('#btn-sel').tap(); await mp.waitForTimeout(100);
 // line 1 of d07: "Guten Tag. Ich bin vor einer Woche umgezogen und möchte meine neue Adresse anmelden."
 await mp.locator('.w[data-l="1"][data-w="2"]').tap(); await mp.locator('.w[data-l="1"][data-w="7"]').tap(); await mp.waitForSelector('.pop'); await mp.waitForTimeout(300);
 r.mobileSel=(await mp.locator('.pop').innerText()).replace(/\s+/g,' ');
 await mp.screenshot({path:SS+'10-mobile-phrase-select.png'});
 // file://
 const fp=await ctx.newPage(); fp.on('pageerror',e=>errs.push('file:'+e.message));
 await fp.goto('file:///workspace/deutsch-app/index.html#/d/d01'); await fp.waitForSelector('.w'); r.fileWorks=await fp.locator('.w').count();
 r.errs=errs;
 console.log(JSON.stringify(r,null,1));
 await b.close();
})();
