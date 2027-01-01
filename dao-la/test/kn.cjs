// Từng kỹ năng có làm đúng như chữ hiện trên màn hình không: lấy con số trong CHỮ (keKN) so với trận thật. node test/kn.cjs [số lần]
// Soát mọi chiêu của mọi dạng, cả hai dáng. Trận sạch: tắt bị động, trạng thái, khiên, nộ; phần có điều kiện (nối chuỗi, "nếu...") không được kích hoạt ở đây.
const X=require('./sim.cjs'),{SP_IDS,SPECIES,KN,FX,Battle,rngFrom,knOf,keKN,knEff,phanSuc,CS,elMul}=X;const T=+process.argv[2]||300;
const loi=new Map();let dem=0;const seen=new Set();const mot=(a,b,e=1.01)=>Math.abs(a-b)<=e;
const mk=(id,evo,seed)=>{const o=SP_IDS.filter(i=>i!==id&&!SPECIES[i].mot);const b=new Battle([[id,o[0],o[1]].map((i,j)=>({id:i,lv:20,evo:j?0:evo})),[2,3,4].map(j=>({id:o[j],lv:20,evo:0}))],rngFrom(seed));
 for(const u of b.units){u.nt='khong';u.ntK='khong';u.nk={};u.fx={};u.shield=0;u.no=0;u.giam=0;u.them={hoi:0};u.set={};u.dau={};if(u.side)u.max=u.hp=200000;else u.hp=Math.round(u.max*.6)}
 b.units[1].hp=Math.round(b.units[1].max*.52);b.luotSo=1;b.dang=b.units[0];b.xep();b.log=[];b.ev=[];b.cuaU=b.units[0];return b};
for(const id of SP_IDS)for(const evo of SPECIES[id].mot?[0]:[0,1,2])knOf(id,evo).forEach((k,i)=>{for(const dang of KN[k].dang2?[1,2]:[1]){const ma=k+'/'+dang;if(seen.has(ma))continue;seen.add(ma);dem++;
 const d=knEff(k,dang),chu=keKN(k,dang),N=t=>{const s=`${ma} ${KN[k].ten}: ${t}`;loi.set(s,(loi.get(s)||0)+1)},co=(s,t)=>{if(!chu.toLowerCase().includes(String(s).toLowerCase()))N(`chữ thiếu "${s}"${t?' ('+t+')':''} trong: ${chu}`)};
 // 1) chữ phải nói đủ
 if(/undefined|NaN|\{|\}|một chút|khá |vài /.test(chu))N('chữ hỏng: '+chu);
 if(d.suc)for(const [c,p] of phanSuc(d))co(`${p}% ${CS[c].ten}`,'sát thương');
 for(const x of ['hoiT','khienT'])for(const c in d[x]||{})co(`${d[x][c]}% ${CS[c].ten}`,x);
 for(const f of ['hoi','hoiM','hoiY','hoiA','khien'])if(d[f])co(d[f]+'%',f);
 for(const [f,p,n] of d.gay||[]){co(FX[f].ten,f);if(p<100)co(p+'%',f);co(n+' lượt',f)}for(const [f,n] of [...d.cho||[],...d.tu||[]]){co(FX[f].ten,f);if(f!=='ne')co(n+' lượt',f)}
 if(d.no)co(d.no+' nộ','no');if(d.noM)co(d.noM+' nộ','noM');if(d.cuop)co(d.cuop+' nộ','cuop');if(d.che)co(d.che+'%','che');if(d.khoa&&d.khoa<100)co(d.khoa+'%','khoa');if(d.xuyen)co(d.xuyen>99?'bỏ qua toàn bộ':d.xuyen+'%','xuyen');if(d.xkhien)co('khiên không đỡ được','xuyên khiên');if(d.chi)co(d.chi+'%','chi');if(d.hut)co(d.hut+'%','hut');if(d.gia&&d.gia.mau)co(d.gia.mau+'%','giá');if(d.hen){co(FX.hen.ten);if(d.hen[1].suc)for(const [c,p] of phanSuc(Object.assign({k:d.k,theo:d.theo},d.hen[1])))co(`${p}% ${CS[c].ten}`,'hẹn')}
 // 2) trận phải làm đúng
 const G=(d.gay||[]).map(([f,p,n])=>({f,p:p/100,n,t:0,c:0,q:0}));
 for(let s=0;s<T;s++){const b=mk(id,evo,s*31+k.length*7+1),[u,a1,a2,e0,e1,e2]=b.units,E=[e0,e1,e2],ban=d.to==='a';u.dang=dang;u.no=i===3?100:0;if(d.cuop)for(const e of E)e.no=60;if(d.khoa)for(const e of E)e.oVua=0;if(d.pha||d.xkhien)for(const e of E)e.shield=500;if(d.tan)for(const e of E)e.fx.hang=3;if(d.sach)a1.fx.cay=3;
  const cs={cong:u.atk,phep:u.mag,giap:u.def,khang:u.res,toc:b.speed(u),mau:u.max,mat:u.max-u.hp,khien:0},tr=new Map(b.units.map(v=>[v,{hp:v.hp,no:v.no}]));
  const goc=d.suc?phanSuc(d).reduce((a,[c,p])=>a+cs[c]*p/100,0):0,them=o=>{let t=0;for(const c in o||{})t+=cs[c]*o[c]/100;return Math.round(t)};const giaM=d.gia&&d.gia.mau?Math.round(u.max*d.gia.mau/100):0;
  b.play(i,ban?a1:d.to==='s'||d.to==='A'?u:e0);const H=b.log.filter(e=>e.t==='hit'&&e.u===u),can=d.suc?d.lan||{e:1,E:3,2:2}[d.to]||+d.to[1]:0;
  if(H.length!==can){N(`số nhát ${H.length} ≠ ${can}`);break}
  for(const h of H){const T2=d.them||{},gocH=goc+((T2.mauD||0)*h.v.max+(T2.matD||0)*(h.v.max-h.hp0)+(T2.mat||0)*(cs.mat+giaM)+(T2.khien||0)*cs.khien)/100;if(!(d.khi&&d.khi[0]==='nhanh_hon'))if(!mot(h.goc,gocH,2+gocH*.004))N(`gốc ${h.goc} ≠ ${gocH.toFixed(0)}`);const el=d.el||u.el;if((d.n&&!d.el?1:elMul(el,h.v.el,h.v.el2))===0&&h.d)N('vô hiệu vẫn gây sát thương');if(d.pha&&h.sh)N('không phá khiên');if(d.xkhien&&(h.sh||h.v.shield!==500))N('khiên vẫn đỡ')}
  const H1=H.filter(h=>h.d>0);if(d.to==='E'&&d.suc&&new Set(H.map(h=>h.v)).size!==3)N('phải cả 3');if(d.to==='2'&&d.suc&&new Set(H.map(h=>h.v)).size!==2)N('phải 2 con khác nhau');if(d.to==='e'&&H.some(h=>h.v!==e0))N('sai mục tiêu');
  for(const g of G)for(const v of E){const l=H1.filter(h=>h.v===v).length;if(!l)continue;g.t++;g.q+=1-(1-g.p)**l;if(v.fx[g.f]){g.c++;if(v.fx[g.f]>g.n+(d.keo||0)||v.fx[g.f]<g.n)N(`${g.f} ${v.fx[g.f]} lượt ≠ ${g.n}`)}}
  // hồi và khiên: tính lại từ đúng các con số trong chữ
  const pc=(v,p)=>Math.round(v.max*(p||0)/100),nhom=d.to==='A'?[u,a1,a2]:ban?[a1]:[u],real=H.reduce((a,h)=>a+h.real,0);
  for(const v of [u,a1,a2]){let h=0,kh=0;
   if(!d.suc&&nhom.includes(v)){if(d.hoi||d.hoiT)h+=pc(v,d.hoi)+them(d.hoiT);if(d.khien||d.khienT)kh+=pc(v,d.khien)+them(d.khienT)}
   if(d.suc&&v===u){if(d.hoiM!=null)h+=pc(u,d.hoiM)+them(d.hoiT);if(d.khien||d.khienT)kh+=pc(u,d.khien)+them(d.khienT);if(d.hut)h+=real*d.hut/100}
   if(!d.suc&&v===u&&d.hoiM)h+=pc(u,d.hoiM);
   if(d.hoiY!=null&&v===a1)h+=pc(v,d.hoiY)+(d.hoiM!=null?0:them(d.hoiT));
   if(d.hoiA!=null)h+=pc(v,d.hoiA)+them(d.hoiT);
   if(v===u){h-=giaM}
   const fH=(d.tu||[]).find(f=>f[0]==='hoi')||nhom.includes(u)&&(d.cho||[]).find(f=>f[0]==='hoi');if(fH&&v===u)h+=pc(u,fH[2]||FX.hoi.muc);
   const canH=Math.max(1,Math.min(v.max,tr.get(v).hp+h)),canK=Math.min(Math.round(v.max*.5),kh);
   if(!mot(v.hp,canH,3+H.length+(d.hut?H.length:0)))N(`máu ${v===u?'mình':v===a1?'bạn yếu':'bạn'} ${v.hp-tr.get(v).hp} ≠ ${Math.round(canH-tr.get(v).hp)}`);if(!mot(v.shield,canK,2.01))N(`khiên ${v===u?'mình':'bạn'} ${v.shield} ≠ ${canK}`)}
  for(const [f,n] of d.cho||[])for(const v of nhom)if(v.fx[f]!==n)N(`${f} của bạn ${v.fx[f]} ≠ ${n}`);for(const [f,n] of d.tu||[])if(u.fx[f]!==n)N(`${f} của mình ${u.fx[f]} ≠ ${n}`);
  if(d.sach&&nhom.includes(a1)&&a1.fx.cay)N('không gỡ');if(d.nhanh&&b.q[0]!==a1)N('không cho đi ngay');if(d.day&&H1.length&&d.to==='e'&&b.q[b.q.length-1]!==e0)N('không đẩy');if(d.tan&&H1.some(h=>h.v===e0)&&e0.fx.hang)N('không xoá hiệu ứng tốt');
  if(d.che&&ban&&!a1.fx.che)N('không che bạn');if(d.hen&&H1.length&&!e0.fx.hen)N('không hẹn nổ');if(d.khoa===100&&H1.length&&!e0.fx.khoa)N('không khoá');if(d.dang&&u.dang===dang)N('không đổi dáng');if(d.bay&&!u.bay)N('không gài bẫy');
  const cuop=d.cuop?[...new Set((d.suc?H1:[{v:e0}]).map(h=>h.v))].reduce((a,v)=>a+Math.min(60,d.cuop*(d.suc?H1.filter(h=>h.v===v).length:1)),0):0,nn=(d.no&&nhom.includes(u)||d.no&&d.to!=='a'?d.no:0)+(d.noM||0)+cuop+(i===3?0:25);if(u.no!==Math.min(100,nn)&&!(d.cuop&&!d.suc&&u.no===Math.min(100,nn+d.cuop*2)))N(`nộ mình ${u.no} ≠ ${Math.min(100,nn)}`);
  if(d.cd){let n=0;while(!b.can(u,i)&&n<9){n++;b.q=[u];b.endTurn(u)}if(!d.rut&&n!==d.cd)N(`hồi ${n} lượt ≠ ${d.cd}`)}}
 for(const g of G)if(g.t&&!(g.p===1?g.c===g.t:Math.abs(g.c-g.q)<=4.5*Math.sqrt(g.q*(1-g.q/g.t))+.6)&&!(g.f==='bong'||g.f==='te'||g.f==='ngu'))N(`${g.f} ra ${(g.c/g.t*100).toFixed(1)}% (${g.t} lần) chứ không phải ${(g.q/g.t*100).toFixed(1)}%`)}});
console.log('đã thử',dem,'chiêu (tính cả hai dáng),',Object.keys(KN).length,'trong sách, mỗi chiêu',T,'lần. Lỗi:',loi.size);for(const [l,n] of [...loi].slice(0,60))console.log(' ',l.slice(0,420),'x'+n);const thua=Object.keys(KN).filter(k=>!seen.has(k+'/1'));if(thua.length)console.log('không con nào dùng:',thua.join(' '));process.exit(loi.size?1:0);
