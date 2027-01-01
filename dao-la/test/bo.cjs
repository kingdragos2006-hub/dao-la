// Chữ mô tả quà, bảo vật, duyên, sưu tập có đúng với điều xảy ra không: đọc số trong CHỮ rồi so với số thật trong trận.
// Luật: duyên chỉ cho hai con của nó; sưu tập cộng thẳng cho mọi thú của người chơi (cả ban đêm), cộng sau phần trăm. node test/bo.cjs
// Không ghi cứng con số nào của data3.js, nên chỉnh số xong chạy lại vẫn đúng.
const fs=require('fs'),vm=require('vm'),path=require('path');
const mo=()=>{const ctx={console,Math};vm.createContext(ctx);vm.runInContext(['data','data2','data3','skills','van','van_lua','van_nuoc','van_co','van_dien','van_dat','van_gio','kit','kit26','engine','progress'].map(f=>fs.readFileSync(path.join(__dirname,'../src',f+'.js'),'utf8')).join('\n')+';this.X={SP_IDS,SPECIES,KN,Battle,rngFrom,QUA,BAU,DUYEN,SUU_LOAI,suuCua,suuTong,moSuu,HK,DK,AREAS,STAGES,QUE,moHT,sucBo,sucCua,sucDoi,moCua,hoTro,newSave,addThu,statsOf,THAN_MOC,bacDuyen,FX,chupBo,moiBo,choAn,Q_IDS,B_IDS,DO_IDS,CAU_DO,teamUnits,powerOfT,powerOfU,themOf,netK,tenThu,doFoes}',ctx);return ctx.X};
const X=mo();let n=0,bad=0;const loi=new Map(),T=(t,v,ct)=>{n++;if(!v){bad++;const c=loi.get(t);if(c)c[0]++;else loi.set(t,[1,ct])}return v};
// ---------- quà quê và bảo vật: vẫn cho cả đội ----------
const ab=(ht,seed=1)=>new X.Battle([['cualo','mang','nghe'],['de','co','trau']].map(t=>t.map(id=>({id,lv:14,evo:1}))),X.rngFrom(seed),null,ht);const so=(s,re)=>{const m=re.exec(s);return m?+m[1]:null};
const tim=(v,pc)=>Math.max(1,Math.round(v.max*pc/100));const toiMinh=b=>{while(b.next()&&b.cur.side){b.auto(0);b.take()}return b.cur};
for(const k of X.Q_IDS){const s=X.moHT(X.QUA[k]),b=ab({qua:[k,k,null]});const u=toiMinh(b);b.live(0).forEach(v=>{v.hp=Math.round(v.max*.4);v.shield=0;v.no=20;v.fx={bong:2}});b.live(1).forEach(v=>{v.hp=v.max;v.shield=0;v.fx={}});const g=X.QUA[k].to==='g';if(g){const x=b.units.find(v=>!v.side&&v!==u);x.hp=0;b.q=b.q.filter(v=>v!==x)}
 const cu=new Map(b.units.map(v=>[v,{hp:v.hp,sh:v.shield,no:v.no}]));const l=b.anAi(0),dich=X.QUA[k].to==='e'?l.find(v=>b.q.indexOf(v)>0)||l[0]:l[0],cq=b.cur;T(k+' dùng được',b.an(0,dich));T(k+' không mất lượt',b.cur===cq);T(k+' một lượt một món',!!b.viAn(1)&&!b.an(1,l[0]));const ds=/^Cả đội/.test(s)?b.live(0):/^Cả đám/.test(s)?b.live(1):[dich];
 for(const v of ds){const c=cu.get(v),h=so(s,/hồi (\d+)%/),kh=so(s,/khiên (\d+)%/),no=so(s,/\+(\d+) nộ/),m=so(s,/mất (\d+)%/),d=so(s,/đứng dậy với (\d+)%/);if(h!=null)T(k+' hồi',v.hp-c.hp===Math.round(v.max*h/100));if(kh!=null)T(k+' khiên',v.shield-c.sh===Math.round(v.max*kh/100));if(no!=null)T(k+' nộ',v.no-c.no===no);if(m!=null)T(k+' mất',c.hp-v.hp===tim(v,m));if(d!=null)T(k+' dậy',v.hp===tim(v,d));if(/gỡ hết/.test(s))T(k+' gỡ',!v.fx.bong);for(const f in X.FX){const q=so(s,new RegExp(X.FX[f].ten+' (\\d+) lượt'));if(q!=null)T(k+' '+f,v.fx[f]===q)}if(/đi cuối vòng/.test(s))T(k+' cuối',b.q[b.q.length-1]===v||v.late===1)}}
// Hăng 2 lượt: có tác dụng đúng 2 lượt của con được cho
{const b=ab({qua:['q_ot']}),u=toiMinh(b);b.an(0,u);let c=0;for(let i=0;i<40&&!b.over;i++){if(b.cur===u){if(u.fx.hang)c++;else break}b.live(0).concat(b.live(1)).forEach(v=>{v.hp=v.max});b.play(0,b.live(1-b.cur.side)[0]);b.take();b.next()}T('Hăng đúng 2 lượt, thấy '+c,c===2)}
// bảo vật: đủ số lần thì nổi, tác dụng đúng chữ
for(const k of X.B_IDS){const B=X.BAU[k],s=X.moHT(B),b=ab({bau:k});b.next();b.bau.n=0;b.live(0).forEach(v=>{v.hp=Math.round(v.max*.5);v.no=10;v.shield=0;v.fx={bong:2}});b.live(1).forEach(v=>{v.hp=v.max;v.shield=0});for(let i=0;i<B.du-1;i++)b.nap(B.nap);b.bauNo();T(k+' chưa đủ thì chưa nổi',b.bau.n===B.du-1&&!b.bau.lan);const cu=new Map(b.units.map(v=>[v,{hp:v.hp,sh:v.shield,no:v.no}]));b.nap(B.nap);b.bauNo();T(k+' đủ thì nổi rồi về 0',b.bau.lan===1&&b.bau.n===0);const ds=/^Cả đội/.test(s)?b.live(0):b.live(1);T(k+' đúng phe',ds.length===3);
 for(const v of ds){const c=cu.get(v),h=so(s,/hồi (\d+)%/),kh=so(s,/khiên (\d+)%/),no=so(s,/\+(\d+) nộ/),m=so(s,/mất (\d+)%/);if(h!=null)T(k+' hồi',v.hp-c.hp===Math.round(v.max*h/100));if(kh!=null)T(k+' khiên',v.shield-c.sh===Math.round(v.max*kh/100));if(no!=null)T(k+' nộ',v.no-c.no===no);if(m!=null)T(k+' mất',c.hp-v.hp===tim(v,m));for(const f in X.FX){const q=so(s,new RegExp(X.FX[f].ten+' (\\d+) lượt'));if(q!=null)T(k+' '+f,v.fx[f]===q)}}}
// ---------- duyên đôi và sưu tập ----------
// Chỉ số thú trong bản này nhân 1000 để việc làm tròn không che mất 1%: đo được đúng từng phần trăm
const Y=mo();for(const id of Y.SP_IDS){const s=Y.SPECIES[id];s.st=s.st.map(v=>v*1000);if(s.st2)s.st2=s.st2.map(v=>v*1000)}
const LOAI=['mau','thu','toc','cong','chi','khien','nang','hoi','giam'],D1=s=>+s.replace(',','.');
const DOC={khien:/có khiên ([\d,]+)% máu/i,nang:/có sẵn ([\d,]+) nộ/i,hoi:/đầu lượt của nó hồi ([\d,]+)% máu/i,giam:/ăn đòn nhẹ hơn ([\d,]+)%/i,thu:/giáp và kháng \+([\d,]+)%/i,toc:/tốc \+([\d,]+)%/i,cong:/công và phép \+([\d,]+)%/i,chi:/chí mạng \+([\d,]+)%/i,mau:/máu \+([\d,]+)%/i};
const docMo=s=>{const o={};for(const k of LOAI){const m=DOC[k].exec(s);if(m)o[k]=D1(m[1])}return o},cong=(...l)=>{const o=Object.fromEntries(LOAI.map(k=>[k,0]));for(const x of l)for(const k in x)o[k]=Math.round((o[k]+x[k])*100)/100;return o};
const hong=s=>/undefined|NaN|null|Infinity|\[object|\d\.\d/.test(s);
// tự tính lại từ bảng, không nhờ sucCua: con này phải được những duyên nào
const muc=(S,id,t)=>{const o=S.own[id];return t==='cap'?o.lv:t==='than'?Y.THAN_MOC.filter(m=>o.tm>=m).length:o.evo||Y.SPECIES[id].mot?1:0};
const dem1=(l,v)=>l.filter(m=>v>=m).length;
function phai(S,id,hs){const l=[],nua=(k,h)=>k==='nang'?Math.ceil(h*hs):Math.round(h*hs*100)/100;
 for(const k in Y.DUYEN){const D=Y.DUYEN[k];if(!D.c.includes(id)||!D.c.every(i=>S.own[i]))continue;const b=dem1(Y.DK[D.t].moc,Math.min(...D.c.map(i=>muc(S,i,D.t))));if(b)l.push({l:'duyen',k,b,n:D.k,v:nua(D.k,D.h[b-1]),ai:Y.tenThu(D.c.find(i=>i!==id),S.own[D.c.find(i=>i!==id)].evo)})}
 return{l}}
const DICH=['cualo','culi','nieu'].map(id=>({id,lv:20,evo:1})),K1='kepthan',gan=(a,b,e=.02)=>Math.abs(a-b)<=e;
const sach=b=>{for(const u of b.units){u.nt='khong';u.nk={};u.fx={}}b.live(1).forEach((u,i)=>{u.hp=u.max-i*7})};
// đo trong trận thật: hai trận y hệt nhau, chỉ khác có phần cộng hay không
function thu(S,ht,dich){const us=Y.teamUnits(S),A=new Y.Battle([us,dich],Y.rngFrom(5),null,ht),B=new Y.Battle([Y.teamUnits(S),dich],Y.rngFrom(5),null,{});return{A,B,us,chu:A.log.slice()}}
function doCon(A,B,j,u0){const a=A.units[j],b=B.units[j],hp0=u0.hpm||1,g=Y.statsOf(u0.id,u0.lv,u0.evo,u0.gears||[],null),pc=(x,y,z)=>(x-y)/z*100,o={},mh=u0.manh||1;
 o.mau=pc(a.max,b.max,g.hp*hp0);o.thu=pc(a.def,b.def,g.def);o.thu2=pc(a.res,b.res,g.res);o.toc=pc(a.spd,b.spd,g.spd);o.cong=pc(a.atk,b.atk,g.atk*mh);o.cong2=pc(a.mag,b.mag,g.mag*mh);o.chi=a.crit-b.crit;const ch=a.nt==='chung'?1.6:1,goc=v=>v.max/(v.boss||1);o.khien=(a.shield/goc(a)-b.shield/goc(b))/ch*100;o.nang=a.no-b.no;o.tran=[a.shield>=Math.round(a.max*.5)-1,a.no>=100];return o}
// ăn một đòn ở vòng r: tích các hệ số trừ giáp, chí mạng và dao động
const dongDon=(b,ke,u,r)=>{ke.soLuot=u.soLuot=r;b.luotSo=1;u.hp=u.max;u.shield=0;u.fx={};const at=b.log.length;b.hit(ke,u,K1);const e=b.log.slice(at).find(q=>q.t==='hit');return{x:e.F.slice(1).filter(f=>!['chí mạng','dao động'].includes(f[0])).reduce((a,f)=>a*f[1],1),e}};
const dauVong=(b,r)=>{sach(b);for(const u of b.units)if(!u.side&&u.hp>0)u.hp=Math.round(u.max*.4);b.log.length=0;b.over=0;b.dang=null;b.units.forEach(u=>u.con=u.side?9:.001);b.luotSo=1;const h=b.units.map(u=>u.hp);for(const v of b.units)if(!v.side){v.con=-1;v.soLuot=r-1;const u=b.next();if(u!==v)throw new Error('sai con');b.dang=null;v.con=9}return b.units.map((u,i)=>u.hp-h[i])};
let lan=0,conN=0,chuN=0;
function soat(S,at,t){lan++;const hs=at&&at.dem!=null?.5:1,ht=Y.hoTro(S,at),R={};
 T(t+': hoTro đúng khuôn',!('them' in ht)&&!('ds' in ht)&&!('vung' in ht)&&Object.keys(ht.rieng).join()===S.team.join()&&ht.hs===hs&&ht.suu.n===Object.keys(S.own).length,Object.keys(ht).join());
 // đo phần trăm duyên (chưa tính sưu tập) và kiểm riêng phần cộng thẳng sưu tập ở trận A2
 const {A,B,us,chu}=thu(S,{rieng:ht.rieng,hs:ht.hs},DICH),ph=S.team.map(id=>phai(S,id,hs)),dem=hs!==1?' (đêm)':'',coTau=!!A.noChung(0),nangChung=coTau?S.team.reduce((a,id)=>a+cong(...ht.rieng[id].ds.map(d=>docMo(d.mo))).nang,0):0;
 const A2=new Y.Battle([Y.teamUnits(S),DICH],Y.rngFrom(5),null,{rieng:ht.rieng,suu:ht.suu,hs:ht.hs});
 S.team.forEach((id,j)=>{conN++;const s=ht.rieng[id],p=ph[j],K=l=>l.map(d=>d.l+d.k+d.b).sort().join(),ten=t+', '+id+dem;
  T(t+': đúng duyên, đúng bậc',K(s.ds)===K(p.l),id+' có '+K(s.ds)+' phải '+K(p.l));
  for(const d of s.ds){const q=p.l.find(x=>x.k===d.k&&x.l===d.l)||{},m=docMo(d.mo);chuN++;T(t+': chữ của duyên đúng số',Object.keys(m).join()===q.n&&m[q.n]===q.v,d.mo+' phải '+q.n+' '+q.v);T(t+': ghi đúng bạn cùng duyên',d.ai===q.ai,d.ai+' / '+q.ai);T('chữ hỏng',!hong(d.mo+d.ai+d.ten),d.mo)}
  const tong=cong(...s.ds.map(d=>docMo(d.mo))),cau=Y.moCua(s);T('chữ hỏng',!hong(cau),cau);const gop=cong(docMo(cau));T(t+': câu gộp bằng tổng các duyên',LOAI.every(k=>gop[k]===tong[k]),cau+' '+JSON.stringify(tong));T(t+': không có duyên thì nói chưa có gì',(cau==='chưa có gì')===!s.ds.length,cau);
  const u=A.units[j],v=B.units[j],u2=A2.units[j],dau=chu.filter(e=>e.u===u&&/được cộng riêng/.test(e.s));T(t+': nhật ký ghi đúng một dòng',dau.length===(s.ds.length?1:0),ten+' '+dau.length);if(dau.length){const g=cong(docMo(dau[0].s));T(t+': nhật ký đúng số',LOAI.every(k=>g[k]===tong[k]),dau[0].s)}
  // sưu tập cộng thẳng SAU phần trăm, cả ban đêm vẫn đủ 100%
  T(t+': sưu tập cộng thẳng đúng số sau phần trăm',u2.max-u.max===ht.suu.mau&&u2.atk-u.atk===ht.suu.cong&&u2.mag-u.mag===ht.suu.cong&&u2.def-u.def===ht.suu.thu&&u2.res-u.res===ht.suu.thu&&u2.spd-u.spd===ht.suu.toc,ten+' lệch '+JSON.stringify([u2.max-u.max,u2.atk-u.atk,u2.def-u.def,u2.spd-u.spd,ht.suu]));
  // chỉ số thật trong trận (duyên %)
  const o=doCon(A,B,j,us[j]);for(const k of LOAI)if(!['hoi','giam'].includes(k)){const c=k==='khien'&&o.tran[0]||k==='nang'&&(o.tran[1]||coTau&&A.units[j].no>=A.noMaxOf(A.units[j])),muc=k==='nang'&&coTau?nangChung:tong[k];T(t+': '+k+' vào trận đúng số',c?o[k]<=muc+.02:gan(o[k],muc),ten+' chữ '+muc+' thật '+o[k])}T(t+': Giáp và Kháng, Công và Phép cùng được',gan(o.thu2,tong.thu)&&gan(o.cong2,tong.cong),ten+JSON.stringify(o));
  sach(A);sach(B);for(const r of [1,4]){const a=dongDon(A,A.units[3],u,r),b=dongDon(B,B.units[3],v,r),x=a.x/b.x,ng=1-tong.giam/100;T(t+': ăn đòn nhẹ đúng số',gan(x,ng,1e-6),ten+' vòng '+r+' thật ×'+x+' chữ ×'+ng)}
  R[id]=Object.assign({ds:s.ds.map(d=>d.k),giam:tong.giam},o)});
 // từng vòng: hồi đầu vòng nhờ duyên
 for(const r of [1,2,3]){const h=dauVong(A,r);S.team.forEach((id,j)=>{const s=ht.rieng[id],u=A.units[j],hoi=cong(...s.ds.map(d=>docMo(d.mo))).hoi;T(t+': hồi đầu vòng đúng số',gan(h[j]/u.max*100,hoi),id+dem+' vòng '+r+' thật '+h[j]/u.max*100+' chữ '+hoi)});T('địch không được gì',A.units.slice(3).every(u=>!u.them.hoi&&!u.giam),'')}
 return R}
const moiS=()=>{const S=Y.newSave();S.qua={};return S},CON=(S,id,lv=12,tm=20,evo=0)=>{Y.addThu(S,id,lv,Y.SPECIES[id].mot?0:evo);S.own[id].tm=tm};
T('con nào cũng có quê',Y.SP_IDS.length>=30&&Y.SP_IDS.every(id=>[0,1,2].includes(Y.QUE[id])),'');
// Sưu tập: quay vòng theo thứ tự SP_IDS (Máu +5, Công/Phép +1, Giáp/Kháng +1, Tốc +1), đêm giữ nguyên
{const thuTu=[['mau',5],['cong',1],['thu',1],['toc',1]];
 Y.SP_IDS.forEach((id,i)=>{const s=Y.suuCua(id),p=thuTu[i%4];T('sưu tập quay vòng đúng thứ tự SP_IDS',s.k===p[0]&&s.v===p[1],id+' '+JSON.stringify(s))});
 const S=moiS();Y.SP_IDS.forEach(id=>CON(S,id,10));S.team=Y.SP_IDS.slice(0,3);
 const st=Y.suuTong(S);T('đủ 36 loài: tổng sưu tập đúng',st.n===36&&st.mau===45&&st.cong===9&&st.thu===9&&st.toc===9,JSON.stringify(st));
 T('sưu tập ban đêm giữ nguyên 100%',JSON.stringify(Y.hoTro(S,1).suu)===JSON.stringify(Y.hoTro(S,{dem:0}).suu),'');
 T('ô chọn vùng cũ không ảnh hưởng',[-1,0,1,2].every(v=>{S.ht.v=v;return JSON.stringify(Y.hoTro(S,1).rieng)===JSON.stringify(Y.hoTro(Object.assign({},S,{ht:{q:S.ht.q,b:S.ht.b,v:-1}}),1).rieng)}),'')}
// 18 duyên, mọi bậc, con nào thấp hơn cũng thử, một con ở nhà cũng thử
let bacN=0;for(const k in Y.DUYEN){const D=Y.DUYEN[k],[a,b]=D.c,dk=Y.DK[D.t],kh=Y.SP_IDS.filter(i=>!D.c.includes(i)&&!Object.values(Y.DUYEN).some(q=>q.c.includes(i)&&(q.c.includes(a)||q.c.includes(b)))),dat=(S,id,m)=>{const o=S.own[id];if(D.t==='cap')o.lv=Math.max(1,m);else if(D.t==='than')o.tm=m?Y.THAN_MOC[m-1]:0;else o.evo=m},dinh=dk.moc[dk.moc.length-1];
 T('duyên có đủ số bậc, bậc sau mạnh hơn',D.h.length===dk.moc.length&&D.h.every((v,i)=>v>0&&(!i||v>D.h[i-1])),k+' '+D.h);T('hai con khác nhau và có thật',a!==b&&Y.SPECIES[a]&&Y.SPECIES[b],k);
 for(const at of [1,{dem:0}])[[a,b,0],[a,0,1],[0,b,2]].forEach(([p,q],kieu)=>{for(const thap of [a,b]){const cao=thap===a?b:a,o=(kieu*7+(thap===a?0:3))%(kh.length-3),C=kh.slice(o,o+3);let cu=null;
  dk.moc.forEach((m,j)=>{bacN++;const S=moiS();for(const i of [a,b,...C])CON(S,i);dat(S,thap,m);dat(S,cao,dinh);S.team=[p||C[1],C[0],q||C[2]];const R=soat(S,at,'duyên '+D.ten+(kieu?', một con ở nhà':''));const hai=S.team.filter(i=>D.c.includes(i)),la=S.team.filter(i=>!D.c.includes(i));T('duyên: bậc theo con thấp hơn',Y.bacDuyen(S,k)===j+1,k+' '+m);T('duyên: cả hai con đều được',hai.length&&hai.every(i=>R[i].ds.includes(k)),k);T('duyên: con thứ ba không được gì',la.every(i=>!R[i].ds.includes(k)),k);
   if(cu)for(const i of la){const boN=o=>S.team.includes('taudien')&&D.k==='nang'?Object.assign({},o,{nang:0}):o;T('duyên lên bậc, con thứ ba y nguyên',JSON.stringify(boN(R[i]))===JSON.stringify(boN(cu[i])),k+' '+i)}cu=R});
  // dưới mốc đúng một nấc thì vẫn bậc cũ
  if(D.t!=='lon')dk.moc.forEach((m,j)=>{if(!j)return;const S=moiS();for(const i of [a,b])CON(S,i);dat(S,thap,m-1);dat(S,cao,dinh);T('duyên: thiếu một nấc thì chưa lên bậc',Y.bacDuyen(S,k)===(dk.moc[j-1]<=m-1?j:j-1),k+' '+m)})}});
 // thiếu bạn thì không có gì
 for(const [co,thieu] of [[a,b],[b,a]]){const S=moiS();for(const i of [co,...kh.slice(0,3)])CON(S,i,30,85,1);S.team=[co,kh[0],kh[1]];const R=soat(S,1,'thiếu bạn');T('thiếu bạn thì duyên không chạy',!Y.bacDuyen(S,k)&&!R[co].ds.includes(k)&&!Y.sucBo(S).ds.some(d=>d.k===k),k);
  const cu=Y.chupBo(S);CON(S,thieu,1,0,0);const l=Y.moiBo(S,cu).filter(x=>x.k===k&&x.l==='duyen');T('báo duyên mới: đủ tên hai con, đúng số',l.length===1&&D.c.every(i=>l[0].s.includes(Y.tenThu(i,S.own[i].evo)))&&docMo(l[0].s)[D.k]===D.h[Y.bacDuyen(S,k)-1]&&!hong(l[0].s),k+' '+(l[0]||{}).s);T('không báo lên bậc ảo',!Y.moiBo(S,Y.chupBo(S)).length,k)}}
// bộ sưu tập bất kỳ, mọi kiểu trận; câu đố: nó được bằng trung bình duyên ba con + sưu tập
{const r=Y.rngFrom(77);for(let i=0;i<260;i++){const S=moiS(),p=r();for(const id of Y.SP_IDS)if(r()<p)CON(S,id,1+Math.floor(r()*30),Math.floor(r()*86),Math.floor(r()*3));const l=Y.SP_IDS.slice();while(Object.keys(S.own).length<3)CON(S,l[Math.floor(r()*30)],5);const ow=Object.keys(S.own);S.team=[];while(S.team.length<3){const id=ow[Math.floor(r()*ow.length)];if(!S.team.includes(id))S.team.push(id)}const at=[1,{dem:0},{canh:7}][i%3];soat(S,at,'bộ bất kỳ');
  const B=Y.sucBo(S),dl=Object.keys(Y.DUYEN).filter(k=>Y.DUYEN[k].c.every(j=>S.own[j]));T('sucBo đếm đủ duyên và sưu tập',B.ds.filter(d=>d.l==='duyen').map(d=>d.k).sort().join()===dl.sort().join()&&B.suu.n===Object.keys(S.own).length&&!('them' in B),'');for(const d of B.ds)T('sucBo ghi đúng chữ',!hong(d.mo+d.ai)&&Object.values(docMo(d.mo))[0]===Y.DUYEN[d.k].h[d.b-1],d.mo);
  // lực đội: mỗi con tính phần duyên riêng + sưu tập chung
  const us=Y.teamUnits(S),ks=us.map(u=>Y.netK(u.id,u.evo)),R=Y.sucDoi(S),su=Y.suuTong(S);T('lực đội cộng riêng duyên và sưu tập',Y.powerOfT(us,R)===us.reduce((q,u)=>q+Y.powerOfU(u,Y.themOf(ks,R[u.id].them),su),0)&&Y.powerOfT(us,R)>=Y.powerOfT(us),'');
  const id=Y.DO_IDS[i%Y.DO_IDS.length],ht=Y.hoTro(S,{do:id}),foe=Y.doFoes(S,id),ba=S.team.map(q=>cong(...ht.rieng[q].ds.map(d=>docMo(d.mo)))),tb=Object.fromEntries(LOAI.map(k=>{const v=ba.reduce((q,x)=>q+x[k],0)/3;return[k,k==='nang'?Math.round(v):Math.round(v*10)/10]})),{A,B:B2}=thu(S,{rieng:ht.rieng,hs:ht.hs,dich:ht.dich},foe),A3=new Y.Battle([Y.teamUnits(S),foe],Y.rngFrom(5),null,ht),dg=A3.log.find(e=>/soi được/.test(e.s));T('câu đố: nhật ký có ghi',!!dg&&!hong(dg.s),dg&&dg.s);const g=cong(docMo(dg?dg.s:''));T('câu đố: nhật ký ghi đúng trung bình ba con',LOAI.every(k=>gan(g[k],tb[k],.011)),(dg&&dg.s)+' '+JSON.stringify(tb));
  const o=doCon(A,B2,3,foe[0]);for(const k of LOAI)if(!['hoi','giam'].includes(k))T('câu đố: '+k+' đúng trung bình',gan(o[k],tb[k],.03),id+' chữ '+tb[k]+' thật '+o[k]);
  // kiểm dichSuu cộng phẳng cho trùm câu đố
  {const f0=A.units[3],f3=A3.units[3],hpm=foe[0].hpm||1,mh=foe[0].manh||1;T('câu đố: dichSuu cộng đúng',Math.abs(f3.max-f0.max-Math.round(ht.dichSuu.mau*hpm))<=1&&Math.abs(f3.atk-f0.atk-Math.round(ht.dichSuu.cong*mh))<=1&&f3.def-f0.def===ht.dichSuu.thu&&f3.spd-f0.spd===ht.dichSuu.toc,id)}
  sach(A);sach(B2);const f=A.units[3];const x=dongDon(A,A.units[0],f,4).x/dongDon(B2,B2.units[0],B2.units[3],4).x;T('câu đố: ăn đòn nhẹ đúng',gan(x,1-tb.giam/100,.0051),x+' '+tb.giam);sach(A);f.hp=Math.round(f.max*.4);const h=f.hp;A.dang=null;A.units.forEach(u=>u.con=1);f.con=-1;A.luotSo=1;A.next();T('câu đố: hồi đầu lượt đúng',gan((f.hp-h)/(f.max/f.boss)*100,tb.hoi,.03),id+' '+(f.hp-h)/(f.max/f.boss)*100+' '+tb.hoi)}}
// ban đêm: duyên đúng một nửa, sưu tập giữ nguyên, túi quà một ô
{const S=X.newSave();for(const i of X.SP_IDS){X.addThu(S,i,30,1);S.own[i].tm=85}S.team=X.SP_IDS.slice(0,3);let m={},ai={};for(const i of X.SP_IDS){const h=X.sucCua(S,i),d=X.sucCua(S,i,.5);T('ban đêm duyên còn một nửa',LOAI.every(k=>k==='nang'?d.them[k]>=h.them[k]/2&&d.them[k]<h.them[k]/2+h.ds.length:Math.abs(h.them[k]/2-d.them[k])<.02),i);for(const k of LOAI)if(h.them[k]>(m[k]||0)){m[k]=h.them[k];ai[k]=i}}T('đêm chỉ một ô quà',X.hoTro(S,{dem:3}).qua.length<=1,'');console.log('đủ bộ, một con được nhiều nhất:',LOAI.map(k=>k+' '+m[k]+' ('+ai[k]+')').join(', '))}

// cho ăn
{const S=X.newSave();X.addThu(S,'cualo',1);S.qua={q_khoai:2,q_ot:1};const a=X.choAn(S,'cualo','q_khoai'),b=X.choAn(S,'cualo','q_ot');T('món mê thân nhanh hơn',a.me&&!b.me&&a.n>b.n&&S.qua.q_khoai===1&&S.own.cualo.tm===a.n+b.n);T('hết thì không cho được',X.choAn(S,'cualo','q_ot')===null)}
for(const [t,[c,ct]] of loi)console.log('SAI',t,'x'+c,'|',ct);
console.log('đã soát',lan,'đội,',conN,'lượt con,',chuN,'dòng chữ nguồn;',bacN,'lượt bậc duyên');
console.log('bộ sưu tập và hành trang:',n,'phép thử,',bad,'sai');process.exit(bad?1:0);
