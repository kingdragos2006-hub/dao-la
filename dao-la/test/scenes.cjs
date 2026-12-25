const fs=require('fs'),vm=require('vm'),path=require('path');const {createCanvas,Path2D}=require('@napi-rs/canvas');
const S=path.join(__dirname,'../src/');const ctx={console,Math,Path2D,DPR:1,U:1,mkCanvas:(w,h)=>createCanvas(w,h)};vm.createContext(ctx);
vm.runInContext(['data','engine','art','scenes'].map(f=>fs.readFileSync(S+f+'.js','utf8')).join('\n')+';this.X={drawScene}',ctx);
const c=createCanvas(1640,1160),g=c.getContext('2d');['dao','suong','nom','sam'].forEach((k,i)=>{ctx.X.drawScene(g,k,i*400+5,0,390,740);ctx.X.drawScene(g,k,i*400+5,750,390,260*1.5>400?400:390)});
fs.writeFileSync('/tmp/scenes.png',c.toBuffer('image/png'));
const d=createCanvas(1840,1220),h=d.getContext('2d');['dao','suong','nom','sam'].forEach((k,i)=>ctx.X.drawScene(h,k,(i%2)*920,Math.floor(i/2)*610,910,600));fs.writeFileSync('/tmp/scenes2.png',d.toBuffer('image/png'));
