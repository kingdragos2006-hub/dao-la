// (tut.bt, tức số lần đã thấy tên từng nút, thì đổi theo lúc xem: không tính là đổi bản lưu)
// Trang thú: node test/trang.cjs anh <cỡ> | vong <cỡ> <bản lưu...>
process.env.OUT=process.env.OUT||require('path').join(__dirname,'../out');
const fs=require('fs'),path=require('path'),env=require('./env.cjs');const SZ={phone:[800,360,2.5],thap:[794,285,2.5],x7:[926,340,2.5],pad:[1357,870,1.4]};
const [,,viec,co,...f]=process.argv;const doc=p=>p==='moi'?null:JSON.parse(fs.readFileSync(path.join(__dirname,'v4/save_'+p+'.json')));
const mk=async(sv,dpr)=>{const [w,h,d]=SZ[co],e=env({w,h,dpr:dpr||d,nhe:dpr?1:0,save:sv,seed:7});await e.tick(500);if(!sv)e.X._ev('S=newSave()');return e};
const dat=async(e,js)=>{e.X._ev('modals=[];trans=null;scr='+js+';nudge(300)');await e.tick(48)};
(async()=>{
 if(viec==='anh'){const [sv,...ds]=f,e=await mk(doc(sv));let i=0;for(const s of ds){const [id,fm,lv,k,y]=s.split(',');await dat(e,k==='nhanh'?`new Nhanh('${id}',new Detail('${id}',null,{lv:${lv||0}}))`:`new Detail('${id}',null,{f:${fm===''||fm==null?'null':fm},lv:${lv||0}})`);if(k&&k!=='nhanh'&&k!=='cuon'){await e.tap(k);await e.tick(400)}if(k==='cuon'){e.X.scr.sr.y=+y||999;e.X._ev('nudge(300)');await e.tick(48)}e.shot(`/tmp/t_${co}_${i++}.png`)}console.log(co,'lỗi',e.errs.length,e.errs[0]||'');return}
 let bad=new Set(),n=0,chu=0;for(const p of f){const e=await mk(doc(p),.34),X=e.X;const luu=()=>JSON.stringify(X.S,(k,v)=>k==='bt'?undefined:v),goc=luu();let T=[];X.audit((s,z,x,w,al,y)=>T.push([s,z,al==='center'?x-w/2:al==='right'?x-w:x,w,y]));
  const xet=(id,fm,lv,k)=>{chu+=T.length;if(!T.length)bad.add('KHÔNG VẼ '+k);const W=X.W,H=X.H;for(const [s,z,x,w,y] of T){const o=`${p} ${id} f${fm} lv${lv} ${k}: `;if(/undefined|NaN|null|\[object|Infinity/.test(s))bad.add(o+s);if(z<11.95)bad.add('nhỏ '+z.toFixed(2)+' '+k+' '+co+' «'+s+'»');if(x<-1||x+w>W+1)bad.add(o+'tràn ngang «'+s+'»');if(y>H+400)0}
   // chồng chữ trong cột trái và giữa (không cuộn; khung giữa có thú, khung trái có dạng và kỹ năng)
   if(k==='trang'){const Cw=Math.min(244,Math.max(206,W*.255)),Sw=(W-Cw-32)/2,Rx=W-8-Sw,A=T.filter(t=>t[2]<Rx-4&&(H<480||t[4]<H*.62||t[2]>8+Sw));for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++){const a=A[i],b=A[j];if(a[2]+a[3]>b[2]+1&&b[2]+b[3]>a[2]+1&&Math.abs(a[4]-b[4])<(a[1]+b[1])*.36&&!(a[0]===b[0]))bad.add('chồng '+co+' '+id+' f'+fm+' «'+a[0]+'» với «'+b[0]+'»')}for(const t of A)if(t[4]>H-3)bad.add('dưới đáy '+t[0])}};
  for(const id of X.SP_IDS){const mot=X.SPECIES[id].mot;for(const fm of mot?[0]:[0,1,2])for(const lv of [1,10,30]){if(X.S.own[id]&&lv>1&&f.length>1&&0)continue;T.length=0;await dat(e,`new Detail('${id}',null,{f:${fm},lv:${lv}})`);xet(id,fm,lv,'trang');n++;const r=X.scr;if(r.sr&&r.sr.max>0){T.length=0;r.sr.y=r.sr.max;X._ev('nudge(300)');await e.tick(32);xet(id,fm,lv,'cuộn')}
    if(!mot&&fm===1){T.length=0;await dat(e,`new Nhanh('${id}',new Detail('${id}',null,{lv:${lv}}))`);xet(id,fm,lv,'nhánh');n++}}}
  if(luu()!==goc)bad.add(p+': BẢN LƯU BỊ ĐỔI');if(e.errs.length)bad.add(p+' lỗi '+e.errs.length+' '+e.errs[0].slice(0,400))}
 console.log(co,f.join(),'màn',n,'dòng chữ',chu,'vấn đề',bad.size);[...bad].slice(0,40).forEach(b=>console.log(' -',b))
})().catch(x=>{console.log('HONG',x.stack.slice(0,900));process.exit(1)});
