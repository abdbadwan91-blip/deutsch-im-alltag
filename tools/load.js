const fs=require('fs'),vm=require('vm');
const D=[];const ctx={DA:{addDialogues:a=>D.push(...a),addLexicon:()=>{},addPhrases:()=>{}},window:{}};
vm.createContext(ctx);
for(const f of ['level1','level2','level3']) vm.runInContext(fs.readFileSync('/workspace/deutsch-app/data/'+f+'.js','utf8'),ctx);
module.exports=D;
