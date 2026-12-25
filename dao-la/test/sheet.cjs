const fs=require('fs'),vm=require('vm'),path=require('path');const {createCanvas,Path2D,GlobalFonts}=require('@napi-rs/canvas');
const S=path.join(__dirname,'../src/');
const ctx={console,Math,Path2D,DPR:1,RS:()=>1,mkCanvas:(w,h)=>createCanvas(w,h)};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(S+'data.js','utf8')+fs.readFileSync(S+'data2.js','utf8')+fs.readFileSync(S+'data3.js','utf8')+fs.readFileSync(S+'engine.js','utf8')+fs.readFileSync(S+'art.js','utf8')+fs.readFileSync(S+'art2.js','utf8')+fs.readFileSync(S+'art3.js','utf8')+';var MOTIF={};'+fs.readFileSync(S+'art4.js','utf8')+';this.X={SP_IDS,drawArt,SPECIES,DRAWB,artOf}',ctx);
// node test/sheet.cjs <ids|b> <cỡ> <dạng: 0,1,2> <file>
const all=ctx.X.SP_IDS,ids=process.argv[2]&&process.argv[2]!=='-'?process.argv[2].split(','):all,sz=+process.argv[3]||230,forms=(process.argv[4]||'0,1,2').split(',').map(Number),out=process.argv[5]||'/tmp/sheet.png';
const n=ids.length,col=Math.min(n,6),rows=Math.ceil(n/col),k=forms.length;const c=createCanvas(col*sz,rows*k*sz),g=c.getContext('2d');g.fillStyle='#e9d9b6';g.fillRect(0,0,c.width,c.height);
ids.forEach((id,i)=>{const x=i%col*sz,y=Math.floor(i/col)*k*sz;forms.forEach((f,j)=>ctx.X.drawArt(g,id,f,x+15,y+j*sz+15,sz-30))});
fs.writeFileSync(out,c.toBuffer('image/png'));
