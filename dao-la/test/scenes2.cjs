const fs=require('fs'),vm=require('vm'),path=require('path');const {createCanvas,Path2D}=require('@napi-rs/canvas');
const S=path.join(__dirname,'../src/');const ctx={console,Math,Path2D,DPR:1,U:1,mkCanvas:(w,h)=>createCanvas(w,h)};vm.createContext(ctx);
vm.runInContext(['data','engine','art','scenes'].map(f=>fs.readFileSync(S+f+'.js','utf8')).join('\n')+';this.X={drawScene}',ctx);
const c=createCanvas(1200,1160),g=c.getContext('2d');['da0','da1','da2'].forEach((k,i)=>{ctx.X.drawScene(g,k,i*400+5,0,390,740);ctx.X.drawScene(g,k,i*400+5,750,390,250)});
fs.writeFileSync('/tmp/scenes.png',c.toBuffer('image/png'));
