// Lädt alle Datendateien in einer VM und gibt sie als JSON aus (für Audio-Generator & Validator)
const fs=require('fs'),vm=require('vm'),path=require('path');
const ROOT=path.join(__dirname,'..');
const html=fs.readFileSync(ROOT+'/index.html','utf8');
const files=[...html.matchAll(/<script src="(data\/[^"]+)"/g)].map(m=>m[1]);
const out={dialogues:[],lists:{},lex:{},phrases:[],chunks:{},audio:{},meta:null,files};
const DA={addDialogues:a=>out.dialogues.push(...a),addLexiconText:t=>t.split('\n').forEach(l=>{if(!l.trim()||l.trim().startsWith('#'))return;const p=l.split('|').map(s=>(s||'').trim());if(p[0]&&p[1])out.lex[p[0]]=p;}),
 addPhrases:a=>out.phrases.push(...a),addChunks:o=>Object.assign(out.chunks,o),setAudio:m=>out.audio=m,setMeta:m=>out.meta=m,addList:(id,cats)=>out.lists[id]=cats};
const ctx={DA,window:{}};vm.createContext(ctx);
for(const f of files){try{vm.runInContext(fs.readFileSync(ROOT+'/'+f,'utf8'),ctx,{filename:f});}catch(e){console.error('SYNTAX/RUNTIME ERROR in',f,e.message);process.exitCode=2;}}
if(require.main===module)process.stdout.write(JSON.stringify(out));
module.exports=out;
