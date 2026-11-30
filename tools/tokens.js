const D=require('./load.js');const fs=require('fs');
const RE=/[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu;
let lex={};try{const vm=require('vm');const c={DA:{addLexiconText:t=>t.split("\n").forEach(l=>{const p=l.split("|");if(p.length>1)lex[p[0].trim()]=1})}};vm.createContext(c);vm.runInContext(fs.readFileSync('/workspace/deutsch-app/data/lexicon.js','utf8'),c);}catch(e){if(!/ENOENT/.test(e.message))console.error(e.message)}
const seen=new Map();
for(const d of D)for(const l of d.lines){for(const m of l[1].matchAll(RE)){const t=m[0];if(/^\d+$/.test(t))continue;
 if(lex[t]||lex[t.toLowerCase()])continue; if(!seen.has(t))seen.set(t,d.id);}}
console.error('dialogues',D.length,'missing',seen.size);
console.log([...seen.keys()].join(' '));
const low=new Map();for(const t of seen.keys()){const k=t.toLowerCase();if(!low.has(k))low.set(k,t);else if(t[0]===t[0].toLowerCase())low.set(k,t);}
fs.writeFileSync('/workspace/deutsch-tools/missing.txt',[...low.values()].sort((a,b)=>a.toLowerCase().localeCompare(b.toLowerCase(),'de')).join('\n'));
console.error('dedup',low.size);
