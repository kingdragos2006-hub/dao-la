// Cân bằng phần cộng riêng (duyên, hội, sức vùng) của từng con. Địch ở đây cũng được cộng như mình để hai bên ngang nhau.
//   node test/bocan.cjs loai [số trận]   +10% mỗi loại và từng sức vùng đáng bao nhiêu điểm thắng cho MỘT con trong ba
//   node test/bocan.cjs du [số trận]     đấu vòng tròn cấp 24, đủ bộ sưu tập, mọi bậc cao nhất: tỉ lệ thắng từng dạng, phần cộng riêng giúp mỗi con bao nhiêu
//   node test/bocan.cjs giua [số trận]   như trên với bộ sưu tập giữa chừng: 15 con, cấp 12, 2 tim
//   node test/bocan.cjs cu [số trận]     đội có đủ bộ sưu tập đánh đội không có gì (sức cả đội)
// SEED=<số>, LV=<cấp>, DO=1: hai bên đeo đồ bậc 3 cấp 6
const fs=require('fs'),vm=require('vm'),path=require('path');const S0=(process.env.SRC||path.join(__dirname,'../src'))+'/';const ctx={console,Math,process};vm.createContext(ctx);
const thay=(s,a,b)=>{if(!s.includes(a))throw new Error('engine.js đã đổi, sửa lại chỗ thay trong bocan.cjs: '+a);return s.replace(a,b)};
let ma=Object.fromEntries(['data','data2','data3','skills','van','van_lua','van_nuoc','van_co','van_dien','van_dat','van_gio','kit','kit26','engine','progress'].map(f=>[f,fs.readFileSync(S0+f+'.js','utf8')]));
// bên phải cũng có phần cộng riêng (ht.rieng2); bỏ nhật ký cho nhanh
ma.engine=thay(ma.engine,'const bo = side ? Object.assign({}, co0, { them: ht.dich || co0.them }) : rg[u.id] || co0','const bo = (side ? ht.rieng2 || {} : rg)[u.id] || co0');
ma.engine=thay(ma.engine,'ghi(t, u, s, o) {','ghi(t, u, s, o) { return null;');
if(process.env.SUA)ma.data3+='\n'+fs.readFileSync(process.env.SUA,'utf8'); // thử số khác mà chưa sửa nguồn
vm.runInContext(Object.values(ma).join('\n')+`;
// sức vùng chạy cho cả hai bên
Battle.prototype.sucVung=function(){const r=this.round;if(r>9)return;for(const s of [0,1]){const cua=i=>this.live(s).filter(u=>u.vung&&u.vung.i===i);if(r%3===0)for(const u of cua(1))if(u.hp<u.max)this.healU(u,u.vung.v);if(r%3===2)for(const u of cua(2)){const t=this.live(1-s).sort((p,q)=>q.hp-p.hp)[0];if(t)this.raw(t,ptMau(t,u.vung.v),'dien','')}}};
this.X={SP_IDS,SPECIES,Battle,rngFrom,newSave,addThu,sucCua,THEM0,VUNG,QUE,rollGear,nangGear,DUYEN,HOI,HK,duyenCua,hoiCua,THAN_MOC}`,ctx);const X=ctx.X;
const r=X.rngFrom(+process.env.SEED||77),ngau=a=>a[Math.floor(r()*a.length)];
const F=[];for(const id of X.SP_IDS)if(X.SPECIES[id].mot)F.push([id,0]);else F.push([id,1],[id,2]);
const doi=()=>{const o=[];while(o.length<3){const f=ngau(F);if(!o.some(x=>x[0]===f[0]))o.push(f)}return o};
const doDeo=()=>{if(!process.env.DO)return[];const T={gid:1,xu:1e9,mai:1e9,bag:[]},o=[];while(o.length<3){const g=X.rollGear(T,r,3,2);if(o.some(k=>k.o===g.o))continue;while(g.lv<6)X.nangGear(T,g,r);o.push(g)}return o};
const dau=(A,B,lv,ra,rb,seed)=>{const mk=t=>t.map(([id,evo])=>({id,lv,evo,gears:doDeo()})),b=new X.Battle([mk(A),mk(B)],X.rngFrom(seed),null,{rieng:ra,rieng2:rb});let n=0;while(b.next()){b.auto(0);b.take();if(++n>600)return{w:0,r:b.luotSo}}return{w:b.over,r:b.luotSo}};
const rong=()=>({them:null,ds:[],vung:null}),dem=()=>{const o={};return{o,cho(k,w){const x=o[k]||(o[k]=[0,0]);x[0]++;x[1]+=w}}},ti=x=>x[1]/x[0]*100,f1=v=>(v>0?'+':'')+v.toFixed(1);
const cach=process.argv[2]||'du',T=+process.argv[3]||20000,med=a=>a.slice().sort((x,y)=>x-y)[a.length>>1];
// bộ sưu tập: đủ 30 con ở mức cao nhất, hoặc 15 con cấp 12 hai tim (tính cả ba con trong đội)
const SF=X.newSave();for(const id of X.SP_IDS){X.addThu(SF,id,24,X.SPECIES[id].mot?0:1);SF.own[id].tm=X.THAN_MOC[4]}const GF=Object.fromEntries(X.SP_IDS.map(id=>[id,X.sucCua(SF,id)]));
const goiGiua=t=>{const S=X.newSave(),l=X.SP_IDS.filter(id=>!t.some(u=>u[0]===id));for(const [id,e] of t)X.addThu(S,id,12,e);while(Object.keys(S.own).length<15){const id=l.splice(Math.floor(r()*l.length),1)[0];X.addThu(S,id,12,X.SPECIES[id].mot?0:1)}for(const id in S.own)S.own[id].tm=X.THAN_MOC[1];return Object.fromEntries(t.map(([id])=>[id,X.sucCua(S,id)]))};
if(cach==='loai'){
  const lv=+process.env.LV||24,L=[...Object.keys(X.HK).map(k=>[k,k==='hoi'?3:k==='nang'?20:10]),...X.VUNG.map((v,i)=>['vung'+i,v.h[2]])],D=dem();
  const goi=([k,v])=>k.startsWith('vung')?{them:null,ds:[],vung:{i:+k[4],m:3,v}}:{them:Object.assign(X.THEM0(),{[k]:v}),ds:[],vung:null};
  for(let i=0;i<T;i++){const a=doi(),b=doi(),c=[0,1].map(()=>[0,1,2].map(()=>Math.floor(r()*(L.length+1))-1)),R=[a,b].map((t,s)=>Object.fromEntries(t.map(([id],j)=>[id,c[s][j]<0?rong():goi(L[c[s][j]])]))),o=dau(a,b,lv,R[0],R[1],i*13+5);
    for(const s of [0,1])for(const x of c[s])D.cho(x<0?'khong':L[x][0],o.w===s+1?1:0)}
  const g=ti(D.o.khong);console.log('cấp',lv,'số trận',T,'sai số ±',(50/Math.sqrt(D.o.khong[0])*1.4).toFixed(1));for(const [k,v] of L){const d=ti(D.o[k])-g;console.log(k.padEnd(6),'+'+v,'→',f1(d),'điểm',k.startsWith('vung')?'':`| +10 ≈ ${f1(d/v*10)} | 1 điểm ≈ ${(v/d).toFixed(1)}`)}
}
if(cach==='du'||cach==='giua'){
  const giua=cach==='giua',lv=+process.env.LV||(giua?12:24),goiT=t=>giua?goiGiua(t):Object.fromEntries(t.map(([id])=>[id,GF[id]])),A=dem(),B0=dem(),C=dem(),V=[];
  for(let i=0;i<T;i++){const a=doi(),b=doi(),ga=goiT(a),gb=goiT(b);let o=dau(a,b,lv,ga,gb,i*13+5);V.push(o.r);for(const [t,w] of [[a,1],[b,2]])for(const [id,e] of t)A.cho(id+e,o.w===w?1:0);
    o=dau(a,b,lv,{},{},i*13+5);for(const [t,w] of [[a,1],[b,2]])for(const [id,e] of t)B0.cho(id+e,o.w===w?1:0);
    // mỗi con bật hoặc tắt phần của nó một cách ngẫu nhiên: chênh lệch là phần nó được nhờ chính nó. Hai lượt với bật tắt ngược nhau cho đỡ sai số
    const h=[...a,...b].map(()=>r()<.5);for(const dao of [0,1]){const tat=(t,g,k)=>Object.fromEntries(t.map(([id],j)=>[id,h[k+j]!==!!dao?g[id]:rong()]));o=dau(a,b,lv,tat(a,ga,0),tat(b,gb,3),i*13+6);[...a,...b].forEach(([id],j)=>C.cho(id+(h[j]!==!!dao?'|1':'|0'),o.w===(j<3?1:2)?1:0))}}
  V.sort((x,y)=>x-y);const ten=k=>X.SPECIES[k.slice(0,-1)].ten[+k.slice(-1)],K=F.map(f=>f[0]+f[1]),ld=X.SP_IDS.map(id=>[id,ti(C.o[id+'|1'])-ti(C.o[id+'|0'])]).sort((x,y)=>y[1]-x[1]),m=med(ld.map(x=>x[1]));
  console.log(giua?'GIỮA CHỪNG':'ĐỦ BỘ','cấp',lv,'số trận',T,'vòng',V[T*.1|0],V[T>>1],V[T*.9|0],'| sai số tỉ lệ ±'+(50/Math.sqrt(A.o[K[0]][0])).toFixed(1),'lợi ±'+(70/Math.sqrt(C.o[ld[0][0]+'|1'][0])).toFixed(1));
  const xem=(t,D)=>{const l=K.map(k=>[k,ti(D.o[k])]).sort((x,y)=>y[1]-x[1]),sd=Math.sqrt(l.reduce((a,x)=>a+(x[1]-50)**2,0)/l.length);console.log(t,'cao',l.slice(0,6).map(x=>ten(x[0])+' '+x[1].toFixed(0)).join(', '),'| thấp',l.slice(-6).map(x=>ten(x[0])+' '+x[1].toFixed(0)).join(', '),'| độ lệch',sd.toFixed(1),'| ngoài 40..60:',l.filter(x=>x[1]>60||x[1]<40).length)};
  xem('có phần cộng:   ',A);xem('không phần cộng:',B0);console.log('từng dạng (có / không):',X.SP_IDS.map(id=>id+' '+F.filter(f=>f[0]===id).map(f=>ti(A.o[id+f[1]]).toFixed(0)+'/'+ti(B0.o[id+f[1]]).toFixed(0)).join(' ')).join(', '));
  console.log('lợi của từng con nhờ phần riêng (điểm thắng): giữa',m.toFixed(1),'cao/giữa',(ld[0][1]/m).toFixed(2),'thấp/giữa',(ld[29][1]/m).toFixed(2));console.log(ld.map(x=>x[0]+' '+x[1].toFixed(1)+` (${X.duyenCua(x[0]).length}d${X.hoiCua(x[0]).length}h v${X.QUE[x[0]]})`).join(', '));
}
if(cach==='cu'){for(const lv of [12,24]){let w=0;for(let i=0;i<T;i++){const a=doi(),b=doi();w+=dau(a,b,lv,lv===12?goiGiua(a):Object.fromEntries(a.map(([id])=>[id,GF[id]])),{},i*13+5).w===1}console.log(lv===24?'đủ bộ sưu tập, cấp 24':'giữa chừng, cấp 12',': đội có bộ sưu tập thắng đội trần',(w/T*100).toFixed(1)+'%')}}
