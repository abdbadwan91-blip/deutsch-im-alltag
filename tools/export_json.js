// Lädt alle Datendateien in einer VM und gibt sie als JSON aus (für Audio-Generator & Validator)
const fs=require('fs'),vm=require('vm'),path=require('path');
const ROOT=path.join(__dirname,'..');
const out={dialogues:[],lists:{},lex:{},phrases:[],chunks:{},audio:{},meta:null,catalog:null,files:[]};
const DA={addDialogues:a=>out.dialogues.push(...a),addLexiconText:t=>t.split('\n').forEach(l=>{if(!l.trim()||l.trim().startsWith('#'))return;const p=l.split('|').map(s=>(s||'').trim());if(p[0]&&p[1])out.lex[p[0]]=p;}),
 addPhrases:a=>out.phrases.push(...a),addChunks:o=>Object.assign(out.chunks,o),setAudio:m=>out.audio=m,setMeta:m=>out.meta=m,addList:(id,cats)=>out.lists[id]=cats,
 setCatalog:c=>out.catalog=c, CACHE:'v14', loadedPacks:{}, loadingPacks:{}, catById:{}};
const ctx={DA,window:{DA}};vm.createContext(ctx);
const core=['js/core.js','data/meta.js','data/catalog.js','data/lexicon.js','data/lexicon2.js','data/phrases.js','data/audio.js','data/wordaudio.js'];
const files=[...core];
for(const f of core){try{vm.runInContext(fs.readFileSync(ROOT+'/'+f,'utf8'),ctx,{filename:f});}catch(e){console.error('SYNTAX/RUNTIME ERROR in',f,e.message);process.exitCode=2;}}
const packs=(out.catalog&&out.catalog.packs)||[];
for(const p of packs){ if(files.includes(p.src)) continue; files.push(p.src);
  try{vm.runInContext(fs.readFileSync(ROOT+'/'+p.src,'utf8'),ctx,{filename:p.src});}catch(e){console.error('SYNTAX/RUNTIME ERROR in',p.src,e.message);process.exitCode=2;}}
out.files=files;
if(require.main===module)process.stdout.write(JSON.stringify(out));
module.exports=out;
