const fs=require('fs'),vm=require('vm'),path=require('path');const {createCanvas,Path2D}=require('@napi-rs/canvas');
const S=path.join(__dirname,'../src/');const ctx={console,Math,Path2D,DPR:1,RS:()=>1,mkCanvas:(w,h)=>createCanvas(w,h)};vm.createContext(ctx);
vm.runInContext(['data','data2','data3','skills','engine','art','art2','art3','icons','icons2','icons3','icons4','icons5','art4'].map(f=>fs.readFileSync(S+f+'.js','utf8')).join('\n')+';this.X={ICON,MOTIF,KN,FX,FXI,icoOf}',ctx);const X=ctx.X;
console.log('thieu tranh ky nang',Object.keys(X.KN).filter(k=>!X.MOTIF[k]),'thieu hieu ung',Object.keys(X.FX).filter(k=>!X.FXI[k]));
const all=process.argv[2]?process.argv[2].split(','):[...Object.keys(X.ICON),...Object.keys(X.MOTIF)];const z=+process.argv[3]||112,col=Math.min(12,all.length);const c=createCanvas(col*z,Math.ceil(all.length/col)*z),g=c.getContext('2d');g.fillStyle='#e6cf9c';g.fillRect(0,0,c.width,c.height);
all.forEach((n,i)=>g.drawImage(X.icoOf(n,z-16,'#4fa79b'),i%col*z+8,Math.floor(i/col)*z+8));fs.writeFileSync(process.argv[2]||'/tmp/icons.png',c.toBuffer('image/png'));
