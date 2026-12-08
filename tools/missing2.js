// Listet alle Wortformen aus neuen Dialogen + Listen, die DA.lookup (lexicon.js + lexicon2.js, inkl. Grundform-Erkennung) nicht findet.
// Aufruf: node tools/missing2.js [ausgabe.txt] [--exact]   (--exact = ohne Grundform-Erkennung)
const fs=require('fs');const vm=require('vm');const path=require('path');
const ROOT=path.join(__dirname,'..');
const ctx={window:{},console};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(ROOT+'/js/core.js','utf8'),ctx);
const DA=ctx.window.DA;ctx.DA=DA;
for(const f of ['data/lexicon.js','data/lexicon2.js','data/med.js','data/amt.js','data/int.js','data/top.js','data/isl.js','data/list_fahrschule.js','data/list_umgang.js','data/list_islam.js','data/list_abk.js']) if(fs.existsSync(ROOT+'/'+f)) vm.runInContext(fs.readFileSync(ROOT+'/'+f,'utf8'),ctx);
const exact=process.argv.includes('--exact');
const look=w=>exact?(DA.lex.get(w)||DA.lex.get(w.toLowerCase())||DA.lex.get(w[0].toUpperCase()+w.slice(1))):DA.lookup(w);
const RE=/[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu;
const texts=[];
for(const d of DA.dialogues){ if(!d.col) continue; for(const l of d.lines) texts.push(l[1]); }
for(const cats of Object.values(DA.lists)) for(const c of cats) for(const it of c.items){ texts.push(it.de); }
const seen=new Map();
for(const t of texts) for(const m of t.matchAll(RE)){const w=m[0]; if(/^\d+$/.test(w)||look(w)) continue; const k=w.toLowerCase(); if(!seen.has(k)||w[0]===w[0].toLowerCase()) seen.set(k,w);}
const out=[...seen.values()].sort((a,b)=>a.toLowerCase().localeCompare(b.toLowerCase(),'de'));
const args=process.argv.slice(2).filter(a=>!a.startsWith('--'));
fs.writeFileSync(args[0]||'/workspace/deutsch-tools/missing2.txt',out.join('\n')+'\n');
console.log('missing',out.length);
