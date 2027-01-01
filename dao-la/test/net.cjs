// Từng bị động có chạy đúng như chữ không. Mỗi dòng: dựng một tình huống, đo, so với số trong chữ. node test/net.cjs
const X=require('./sim.cjs'),{SP_IDS,SPECIES,KN,NET,FX,Battle,rngFrom,knOf,netK,statsOf,r2}=X;const T=+process.argv[2]||3000;let sai=0,n=0;const ok=(k,c,t)=>{n++;if(!c){sai++;console.log('SAI',k,NET[k]?NET[k].ten+' | '+NET[k].mo:'','|',t)}};
const CHU={};for(const id of SP_IDS)for(const e of SPECIES[id].mot?[0]:[1,2])CHU[netK(id,e)]=[id,e];
const so=(k,i=0)=>+NET[k].mo.match(/\d+/g)[i];
// trận sạch: con giữ bị động là U (phe 0, ô 0). giu: giữ nguyên trạng thái vào trận
const mk=(k,seed,o={})=>{const [id,e]=CHU[k],ds=SP_IDS.filter(i=>i!==id&&!SPECIES[i].mot&&SPECIES[i].el===(o.el||SPECIES[i].el)),dd=SP_IDS.filter(i=>i!==id&&!SPECIES[i].mot);const b=new Battle([[id,dd[0],dd[1]].map((i,j)=>({id:i,lv:20,evo:j?0:e})),[dd[2],dd[3],dd[4]].map(i=>({id:i,lv:20,evo:0}))],rngFrom(seed));
 if(!o.giu)for(const u of b.units){if(u!==b.units[0]){u.nt='khong';u.nk={}}u.fx={};u.shield=0;u.no=0;u.giam=0;u.them={hoi:0};u.set={};u.crit=0;if(u.side)u.max=u.hp=200000;}
 const U=b.units;if(!o.giu){U.forEach(u=>u.soLuot=o.r||1);b.luotSo=1;b.dang=U[0];b.xep();b.cuaU=U[0];b.log=[];b.ev=[]}return b};
const F=(b)=>b.log.filter(e=>e.t==='hit').pop();const co=(h,k)=>{const f=h&&h.F.find(f=>f[0]===NET[k].ten);return f?f[1]:1};
const ti=(k,f,p)=>{let c=0;for(let s=1;s<=T;s++)c+=!!f(s);const q=p/100;ok(k,Math.abs(c/T-q)<=4.2*Math.sqrt(q*(1-q)/T),`đo ${(c/T*100).toFixed(1)}% thay vì ${p}%`)};
const danh=(b,i=0,v)=>{b.play(i,v||b.units[3]);return F(b)};const biDanh=(b,sk,u=b.units[3])=>{b.dang=u;b.xep();b.cuaU=u;if(sk!=null){b.hit(u,b.units[0],sk)}else b.play(0,b.units[0]);return F(b)};
const C='kepthan',P='bemang'; // đòn mẫu dùng Công và Phép
const he=(k,cho,khong,x)=>{let b=mk(k,3);cho(b);let g=co(danh(b),k);ok(k,Math.abs(g-x)<.001,'có điều kiện: ×'+g);b=mk(k,4);khong&&khong(b);g=co(danh(b),k);ok(k,g===1,'không điều kiện: ×'+g)};
const hoiYeu=(k,chay)=>{const b=mk(k,5);for(const u of b.units.slice(0,3))u.hp=Math.round(u.max*.6);const y=b.units[2];y.hp=Math.round(y.max*.3);const h=y.hp;chay(b);ok(k,Math.abs(y.hp-h-Math.round(y.max*so(k)/100))<=1,'hồi '+(y.hp-h)+'/'+y.max)};
// ép con u đi lượt thứ k của nó ngay bây giờ
const toiLuot=(b,u,k=1)=>{b.dang=null;for(const x of b.units){x.con=1;x.themLuot=0}u.con=-1;u.soLuot=k-1;if(b.luotSo%6===0)b.luotSo++;return b.next()};
const vong=(k,s,r=0,f)=>{const b=mk(k,s);f&&f(b);toiLuot(b,b.units[0],r+1);return b};
const T1={
 cualo:k=>he(k,b=>b.units[3].fx.bong=3,null,1+so(k)/100), cualo2:k=>hoiYeu(k,b=>danh(b,knOf(...CHU[k]).findIndex(q=>KN[q].suc&&KN[q].hoiY==null))),
 culi:k=>he(k,b=>b.vuaDi[1]=b.units[3],b=>b.vuaDi[1]=b.units[4],1+so(k)/100), culi2:k=>ti(k,s=>{const b=mk(k,s);danh(b);return b.units[0].fx.ne===so(k,2)},30),
 nieu:k=>hoiYeu(k,b=>toiLuot(b,b.units[0])), nieu2:k=>ti(k,s=>{const b=mk(k,s);const e=b.units[3];b.hit(e,b.units[0],C);return e.fx.bong===so(k,1)},45),
 den:k=>ti(k,s=>vong(k,s).units.filter(u=>u.side&&u.fx.bong===so(k,1)).length===1,50),
 den2:k=>{const [id,e]=CHU[k];const i=knOf(id,e).findIndex(q=>['a','A'].includes(KN[q].to)),b=mk(k,1);b.units[0].no=0;const d=KN[knOf(id,e)[i]];b.play(i,b.units[1]);ok(k,b.units[2].no===so(k)+(d.to==='A'?d.no||0:0),'nộ bạn '+b.units[2].no)},
 thoiloi:k=>{const b=mk(k,1),u=b.units[0];u.hp=Math.round(u.max*.41);b.raw;u.crit=0;const e=b.units[3];e.atk=Math.round(u.def*.6);b.hit(e,u,C);ok(k,u.hp<u.max*.4&&u.fx.ne===so(k,2),'né '+u.fx.ne+' máu '+u.hp/u.max);delete u.fx.ne;b.hit(e,u,C);ok(k,!u.fx.ne,'chỉ một lần')},
 thoiloi2:k=>he(k,b=>b.units[3].fx.cham=3,null,1+so(k)/100), ngheo:k=>{const b=mk(k,1),u=b.units[0];u.hp=100;b.endTurn(u);ok(k,u.hp===100+Math.round(u.max*.04),u.hp)},
 ngheo2:k=>he(k,b=>b.units[0].hp=Math.floor(b.units[0].max*.49),null,1+so(k,1)/100),
 thung:k=>{const b=mk(k,1,{giu:1});ok(k,b.units.slice(0,3).every(u=>Math.abs(u.shield-Math.round(u.max*.08))<=1||b.units[0].them.khien>8),b.units.map(u=>u.shield/u.max))},
 thung2:k=>{const D={};for(let s=1;s<900;s++){const b=mk(k,s,{giu:1});for(const u of b.units.slice(0,3)){const f=Object.keys(u.fx);if(f.length!==1||u.fx[f[0]]!==2)ok(k,0,JSON.stringify(u.fx));D[f[0]]=(D[f[0]]||0)+1}}ok(k,Object.keys(D).sort().join()==='hang,hoi,nhanh'&&Object.values(D).every(v=>v>780),JSON.stringify(D))},
 muc:k=>ti(k,s=>{const b=mk(k,s),e=b.units[3];b.hit(e,b.units[0],C);return e.fx.cay===1},35), muc2:k=>{const b=mk(k,1),u=b.units[0];u.no=74;ok(k,!b.can(u,3),'74 mà dùng được');u.no=75;ok(k,b.can(u,3),'75 chưa dùng được')},
 mang:k=>{const b=mk(k,1),u=b.units[0],m=u.mag;const g=[];for(let r=1;r<9;r++){toiLuot(b,u,r);g.push(Math.round((u.mag/m-1)*100))}ok(k,g.join()==='0,6,12,18,24,30,30,30',g)},
 mang2:k=>{he(k,b=>Object.assign(b.units[3].fx,{cham:3,cay:3}),null,1.32)},
 chung:k=>{const b=mk(k,1),u=b.units[0];b.shieldU(u,10);ok(k,u.shield===Math.round(u.max*.1*1.6),u.shield/u.max)},
 chung2:k=>{const b=mk(k,1),u=b.units[0],[e0,e1]=b.units.slice(3);e0.hp=e1.hp=1;b.play(0,e0);ok(k,b.q[0]===u,'không được đi thêm');b.next();ok(k,b.cur===u,'không đi ngay');b.play(0,e1);ok(k,b.q[0]!==u,'lượt đi thêm lại cho thêm lượt')},
 chuoi:k=>{const b=mk(k,1),u=b.units[0];u.fx.cay=3;u.hp=1;b.hit(b.units[3],u,C);ok(k,u.hp===Math.round(u.max*.2)&&!Object.keys(u.fx).length,u.hp/u.max);u.hp=1;b.hit(b.units[3],u,C);ok(k,u.hp===0,'sống lại lần 2')},
 chuoi2:k=>ti(k,s=>{const b=mk(k,s),e=b.units[3];b.hit(b.units[0],e,C);return e.fx.cham===so(k,1)},45)||(()=>{const b=mk(k,1),e=b.units[3],f=b.units[4];for(const x of [e,f])x.hp=100;b.addFx(e,'cham',2);b.healV(e,100,'');b.healV(f,100,'');ok(k,e.hp===150&&f.hp===200,'địch Chậm hồi một nửa: '+e.hp+' '+f.hp);b.units[0].hp=0;b.healV(e,100,'');ok(k,e.hp===250,'Kem Chuối gục thì hết cản: '+e.hp)})(), trau:k=>{const [id,e]=CHU[k],i=knOf(id,e).findIndex(q=>['a','A'].includes(KN[q].to)&&(KN[q].hoi||KN[q].khien||KN[q].hoiT||KN[q].khienT)),b=mk(k,1);b.units[1].fx.cay=3;b.units[1].fx.nut=3;b.play(i,b.units[1]);ok(k,!b.units[1].fx.cay&&!b.units[1].fx.nut,JSON.stringify(b.units[1].fx))},
 trau2:k=>ti(k,s=>{const b=mk(k,s),e=b.units[3];b.hit(b.units[0],e,C);return e.fx.cay===so(k,1)},30),
 vere:k=>{const [id,e]=CHU[k],q=knOf(id,e).filter(q=>KN[q].to==='e'&&!KN[q].n)[0],b=mk(k,1);b.hit(b.units[0],b.units[3],q);const l=b.log.filter(x=>x.t==='dmg'),h=F(b);ok(k,l.length===1&&l[0].v!==b.units[3]&&l[0].d===Math.round(h.d*.25),l.length)},
 vere2:k=>ti(k,s=>vong(k,s).units.filter(u=>u.side&&u.fx.cham===2).length===1,35), de:k=>{const b=mk(k,1),u=b.units[0];ok(k,b.critOf(u,{})===20,b.critOf(u,{}));u.hp=Math.floor(u.max*.7);ok(k,b.critOf(u,{})===0,'70% vẫn còn')},
 de2:k=>{let tl=1;ti(k,s=>{const b=mk(k,s);b.hit(b.units[0],b.units[3],C);const l=b.log.filter(x=>x.t==='dmg')[0];if(l&&(l.v===b.units[3]||l.d!==Math.round(F(b).d*.5)))tl=0;return l},55);ok(k,tl,'không phải 50%')},
 loa:k=>{const b=mk(k,1,{giu:1}),c=[];for(const u of b.units.slice(0,3))c.push([u.spd,statsOf(u.id,20,u.evo,[],{toc:b.units[0].them.toc}).spd]);ok(k,b.units[0].them.toc>=8&&c.every(x=>x[0]===x[1]),JSON.stringify(c))},
 loa2:k=>{ti(k,s=>{const b=mk(k,s),e=b.units[3];e.no=50;b.hit(b.units[0],e,C);return e.no===35&&b.units[0].no===15},50)}, coc:k=>{const b=mk(k,1),e=b.units[3];b.hit(e,b.units[0],C);const h=F(b),l=b.log.find(x=>x.t==='dmg');ok(k,l&&l.v===e&&l.d===Math.round(h.real*.2),l&&l.d)},
 coc2:k=>{const b=vong(k,1);ok(k,b.units.filter(u=>u.side&&u.fx.uot===2).length===1,'')}, nghe:k=>{const b=mk(k,1);b.units[0].fx.gong=2;b.hit(b.units[3],b.units[0],C);ok(k,co(F(b),k)===.8,co(F(b),k));const c=mk(k,1);c.hit(c.units[3],c.units[0],C);ok(k,co(F(c),k)===1,'')},
 nghe2:k=>{const b=mk(k,1);b.hit(b.units[3],b.units[0],P);ok(k,co(F(b),k)===.7,co(F(b),k));b.hit(b.units[3],b.units[0],C);ok(k,co(F(b),k)===1,'')},
 rua:k=>{const b=mk(k,1,{giu:1});ok(k,b.units.slice(0,3).every(u=>u.no===b.units[0].them.nang)&&b.units[0].them.nang>=20,b.units.map(u=>u.no))}, rua2:k=>{const cham=(b,v)=>{b.units.forEach((u,i)=>u.spd=i?100+i:v);return b},b=cham(mk(k,1),50);b.endTurn(b.units[0]);ok(k,b.units.slice(0,3).every(u=>u.shield===Math.round(u.max*.05)),b.units.map(u=>u.shield));const c=cham(mk(k,1),103.5);c.endTurn(c.units[0]);ok(k,!c.units[0].shield,'không chậm nhất vẫn có');ok(k,!c.dayCuoi(c.units[0])&&!c.units[0].daDay,'bị đẩy lượt')},
 heo:k=>{const b=mk(k,1);b.endTurn(b.units[0]);ok(k,b.units[0].no===10,b.units[0].no)}, heo2:k=>ti(k,s=>{const b=mk(k,s);b.hit(b.units[3],b.units[0],C);return b.units.slice(0,3).every(u=>u.no===4)},25),
 coi:k=>{const b=mk(k,1),g=[];for(let i=0;i<5;i++){b.hit(b.units[0],b.units[3],C);g.push(co(F(b),k))}b.hit(b.units[0],b.units[4],C);g.push(co(F(b),k));ok(k,g.join()==='1,1.1,1.2,1.3,1.3,1',g)}, coi2:k=>{const b=mk(k,1),u=b.units[0];for(const f of ['te','cay','ngu'])b.addFx(u,f,2);ok(k,!Object.keys(u.fx).length,JSON.stringify(u.fx));b.addFx(u,'cham',2,undefined,40);ok(k,u.tang.cham[0].m===20,'Chậm phải còn một nửa: '+u.tang.cham[0].m);b.addFx(u,'bong',2);ok(k,u.fx.bong===2,'Bỏng phải dính')},
 dieu:k=>he(k,b=>b.units[0].fx.nhanh=3,null,1.2), dieu2:k=>ti(k,s=>{const b=mk(k,s);b.hit(b.units[3],b.units[0],C);const c=co(F(b),k);if(c!==1&&c!==.5)ok(k,0,c);return c===.5},30),
 co:k=>{const b=mk(k,1,{giu:1}),u=b.units[0];ok(k,u.fx.ne===2,JSON.stringify(u.fx));const h=u.hp;b.hit(b.units[3],u,C);ok(k,u.hp===h&&!u.fx.ne,'không né');b.hit(b.units[3],u,C);ok(k,u.hp<h||u.shield>=0,'')}, co2:k=>hoiYeu(k,b=>toiLuot(b,b.units[0])),
 mocau:k=>ti(k,s=>{const b=mk(k,s),u=b.units[0];toiLuot(b,u);return u.gioThuan===1},35), mocau2:k=>{const b=mk(k,1),g=[];for(let i=0;i<2;i++){b.hit(b.units[3],b.units[0],C);g.push(co(F(b),k));b.units[0].hp=b.units[0].max}b.units[0].soLuot++;b.hit(b.units[3],b.units[0],C);g.push(co(F(b),k));ok(k,g.join()==='0.65,1,0.65',g)},
 lac:k=>{const b=mk(k,1,{giu:1});ok(k,b.units[0].them.cong>=7&&b.units.slice(0,3).every(u=>u.atk===statsOf(u.id,20,u.evo,[],{cong:u.them.cong}).atk),b.units[0].them.cong)}, lac2:k=>{const b=mk(k,1),u=b.units[0],a=u.atk,t=u.spd;u.hp=Math.round(u.max*.51);b.units[3].atk=Math.round(u.def*.6);b.hit(b.units[3],u,C);ok(k,u.atk===Math.round(a*1.25)&&u.spd===Math.round(t*1.25),u.atk/a);b.hit(b.units[3],u,C);ok(k,u.atk===Math.round(a*1.25),'2 lần')},
 gieng:k=>{const g=[];for(const r of [0,1,2,3]){const b=vong(k,1,r);g.push(b.units[1].no)}ok(k,g.join()==='0,13,0,13',g)}, phich:k=>{const b=mk(k,1),e=b.units[3];e.fx.bong=2;const h=e.hp;b.endTurn(e);ok(k,h-e.hp===Math.round(e.max*.09),(h-e.hp)/e.max);b.units[0].hp=0;const h2=e.hp;b.endTurn(e);ok(k,h2-e.hp===Math.round(e.max*.06),'gục rồi vẫn 9%')},
 rom:k=>{for(const [r,x] of [[3,1],[4,1.25],[7,1.25]]){const b=mk(k,1,{r});ok(k,co(danh(b),k)===x,r)}}, voi:k=>{const b=mk(k,1);ok(k,co(danh(b,0),k)===1.35,'ô 1');const c=mk(k,1);const [id,e]=CHU[k],i=knOf(id,e).findIndex((q,j)=>j&&KN[q].suc);c.units[0].no=100;ok(k,co(danh(c,i),k)===1,'ô khác')},
 tivi:k=>{const b=mk(k,1),e=b.units[3];e.fx.te=1;const h=e.hp;toiLuot(b,e);ok(k,h-e.hp===Math.round(e.max*.1),(h-e.hp)/e.max)}, phoi:k=>{const c=mk(k,1,{giu:1});ok(k,c.next()===c.units[0],'không mở màn');const b=mk(k,1),u=b.units[0],g=[];for(let r=0;r<6;r++){u.soLuot=r;g.push(+(b.speed(u)/100).toFixed(4)&&Math.round(1/(b.buoc(u)*(b.speed(u)/100))*100)/100)}ok(k,g.join()==='1.25,1.25,1.25,1.25,1,1',g)},
 taudien:k=>{const b=mk(k,1),[u,a1,a2]=b.units;b.noDoi(0,15);ok(k,u.no===15&&a1.no===15&&a2.no===15,'nộ đội chỉ cộng 1 lần: '+[u.no,a1.no,a2.no]);b.addNo(a1,20);ok(k,u.no===35&&a2.no===35,'đồng bộ cả đội: '+u.no);b.syncNo(0,100);b.play(3,b.units[3]);const con=KN.taudien_chayngang.no||0;ok(k,u.no===con&&a1.no===con&&a2.no===con,'xài chiêu cuối trừ 100 rồi hồi chung: '+[u.no,a1.no,a2.no])},
 taudien2:k=>{const b=mk(k,1),[u,a1]=b.units;b.addNo(u,140);ok(k,u.no===140&&a1.no===140,'trần 150: '+u.no);ok(k,co(danh(b),k)===1.12,'trên 80 nộ +12%');b.dang=u;b.xep();b.cuaU=u;b.syncNo(0,120);b.play(3,b.units[3]);ok(k,u.no===20&&a1.no===20,'còn dư 20 sau chiêu cuối: '+u.no);b.dang=u;b.xep();b.cuaU=u;ok(k,co(danh(b),k)===1,'dưới 80 không +12%')},
 phongdat:k=>{const b=mk(k,1),[u,a1,a2,e]=b.units;const h0=[u.hp,a1.hp,a2.hp];e.atk=1200;b.hit(e,a1,C);ok(k,u.hp<h0[0]&&a1.hp<h0[1]&&a2.hp<h0[2],'phải chia cho cả 3 con');a2.hp=1;a2.shield=0;b.hit(e,a1,C);ok(k,a2.hp===1,'luật bên mình không được tự làm gục đồng đội')},
 phongdat2:k=>{const b=mk(k,1),[u,a1,a2,e]=b.units;e.atk=1200;b.hit(e,a1,C);const h=F(b);ok(k,co(h,k)===.91,'phải giảm 9%: '+co(h,k));ok(k,u.hp<u.max&&a2.hp<a2.max,'phải chia đều cho đồng đội')},
 roinuoc:k=>{ti(k,s=>{const b=mk(k,s),[u,a1,a2,e0,e1,e2]=b.units;u.soLuot=1;b.dang=e0;b.xep();b.cuaU=e0;b.play(0,a1);return e1.hp<e1.max||e2.hp<e2.max},20);const b2=mk(k,7);b2.units[0].soLuot=1;b2.units[0].giatLuot=1;let dem=0;for(let t=0;t<40;t++){const b3=mk(k,t+100);b3.units[0].soLuot=1;b3.units[0].giatLuot=1;b3.dang=b3.units[3];b3.xep();b3.cuaU=b3.units[3];b3.play(0,b3.units[1]);if(b3.units[4].hp<b3.units[4].max||b3.units[5].hp<b3.units[5].max)dem++}ok(k,dem===0,'tối đa 1 lần sau mỗi lượt Rối: '+dem)},
 roinuoc2:k=>{let coUot=0;for(let s=1;s<80;s++){const b=mk(k,s),[u,a1,,e0,e1,e2]=b.units;u.soLuot=1;b.dang=e0;b.xep();b.cuaU=e0;b.play(0,a1);if(e1.hp<e1.max||e2.hp<e2.max){if(e0.fx.uot===2)coUot++;break}}ok(k,coUot===1,'kẻ bị giật dây phải bị Ướt 2 lượt')},
 sieuthuoc:k=>{const b=mk(k,1),[u,a1,,e0,e1,e2]=b.units;u.hp=u.max;a1.hp=a1.max;b.play(1,a1);const coD=[e0,e1,e2].filter(e=>e.fx.doc===2).length;ok(k,coD===1,'hồi dư hoá 1 lớp Độc: '+coD);b.play(2,a1);const tongLop=[e0,e1,e2].reduce((a,e)=>a+(e.docLop||0),0);ok(k,tongLop===1,'mỗi lượt tối đa 1 lớp: '+tongLop);const b2=mk(k,2);b2.units[0].fx.hoi=2;b2.units[0].hp=b2.units[0].max;b2.endTurn(b2.units[0]);ok(k,[b2.units[3],b2.units[4],b2.units[5]].every(e=>!e.fx.doc),'Hồi cuối lượt không tính')},
 sieuthuoc2:k=>{const b=mk(k,1),[u,a1,,e0,e1,e2]=b.units;a1.hp=a1.max;b.cuaU=a1;b.healU(a1,20,'kn',1);ok(k,[e0,e1,e2].some(e=>e.fx.doc===2),'đồng đội hồi dư cũng hoá Độc');e0.fx.doc=2;e0.docLop=3;ok(k,co(danh(b,0,e0),k)===1.15,'3 lớp Độc tăng 15% sát thương')},
 kemdao:k=>{const b=mk(k,1),[u,,,e]=b.units;e.cd[1]=3;e.suat[0]={co:0,max:2,nap:3,dem:0};e.fx.cham=2;b.endTurn(e);ok(k,e.cd[1]===3&&e.suat[0].dem===0,'địch Chậm phải đóng băng cd & suất: '+e.cd[1]+'/'+e.suat[0].dem);delete e.fx.cham;b.endTurn(e);ok(k,e.cd[1]===2&&e.suat[0].dem===1,'hết Chậm thì giảm lại bình thường')},
 kemdao2:k=>{const b=mk(k,1),[u,,,e]=b.units;e.fx.cham=2;const h0=e.hp;b.endTurn(e);ok(k,h0-e.hp===Math.round(e.max*.05),'địch Chậm mất 5% máu cuối lượt: '+(h0-e.hp)+'/'+Math.round(e.max*.05))},
 matna:k=>{const b=mk(k,1),[u,a1,,e0]=b.units;u.soLuot=1;const b1=b.buoc(a1);u.soLuot=2;const b2=b.buoc(a1);ok(k,Math.abs(b1/b2-1.15)<.001,'lượt chẵn nhanh hơn 15%: '+(b1/b2));e0.nt='matna';e0.soLuot=2;ok(k,Math.abs(b.buoc(a1)-b1)<1e-6,'hai bên cùng có Mặt Nạ thì triệt tiêu')},
 matna2:k=>{const b=mk(k,1),u=b.units[0];u.soLuot=1;ok(k,co(danh(b),k)===1,'lượt lẻ không +25%');b.dang=u;b.xep();b.cuaU=u;u.soLuot=2;ok(k,co(danh(b),k)===1.25,'lượt chẵn +25%')},
};
// ---- bị động nhánh 1 (v2.6) ---- pcm: đúng p% máu tối đa của v, sai số làm tròn 1
const pcm=(v,p)=>Math.round(v.max*p/100),sat1=(a,b)=>Math.abs(a-b)<=1,luotDau=(b,u)=>{b.dang=u;b.xep();b.cuaU=u};
Object.assign(T1,{
 cualo1:k=>{he(k,b=>b.units[3].fx.bong=3,null,1.25);const b=mk(k,1),[u,,,e]=b.units;e.fx.bong=3;b.hit(u,e,C);const n=u.no;b.hit(u,e,C);ok(k,n===10&&u.no===10,'nộ '+n+' rồi '+u.no)},
 thoiloi1:k=>{const b=mk(k,1),[u,,,e]=b.units;u.hp=Math.round(u.max*.51);e.atk=Math.round(u.def*.6);b.hit(e,u,C);ok(k,u.hp<u.max*.5&&u.fx.ne===2,'né '+u.fx.ne);b.hit(e,u,C);ok(k,b.units.slice(3).every(x=>x.fx.uot===2),'né xong địch phải Ướt');delete u.fx.ne;b.hit(e,u,C);ok(k,!u.fx.ne,'chỉ một lần')},
 mang1:k=>{const b=mk(k,1),u=b.units[0],m=u.mag,g=[];for(let r=1;r<9;r++){toiLuot(b,u,r);g.push(Math.round((u.mag/m-1)*100))}ok(k,g.join()==='0,6,12,18,24,30,30,30',g);u.shield=0;b.shieldU(u,10);ok(k,sat1(u.shield,u.max*.14),u.shield/u.max)},
 vere1:k=>{const [id,e]=CHU[k],q=knOf(id,e).find(q=>KN[q].to==='e'&&KN[q].el==='dien'&&KN[q].suc),b=mk(k,1);b.hit(b.units[0],b.units[3],q);const l=b.log.filter(x=>x.t==='dmg'),h=F(b);ok(k,l.length===1&&l[0].v!==b.units[3]&&sat1(l[0].d,h.d*.3),l.length)},
 nghe1:k=>{const b=mk(k,1),[u,a,,e]=b.units;u.fx.gong=2;a.hp=100;b.hit(e,u,C);ok(k,co(F(b),k)===.75,co(F(b),k));ok(k,sat1(a.shield,pcm(a,5)),a.shield/a.max);const x=a.shield;b.hit(e,u,C);ok(k,a.shield===x,'mỗi lượt một lần')},
 dieu1:k=>{he(k,b=>b.units[0].fx.nhanh=3,null,1.2);const [id,e]=CHU[k],i=knOf(id,e).findIndex(q=>KN[q].day),b=mk(k,1),t=b.units[3];t.no=50;if(i===3)b.units[0].no=100;b.play(i,t);ok(k,t.no===50+10-12-(KN[knOf(id,e)[i]].cuop||0),t.no)},
 culi1:k=>{he(k,b=>b.vuaDi[1]=b.units[3],b=>b.vuaDi[1]=b.units[4],1.25);const b=mk(k,1),[u,,,e]=b.units;u.hp=100;e.fx.bong=3;b.hit(u,e,P);ok(k,sat1(u.hp,100+pcm(u,5)),u.hp)},
 ngheo1:k=>{const b=mk(k,1),u=b.units[0];u.hp=100;b.endTurn(u);ok(k,sat1(u.hp,100+pcm(u,7))&&!u.shield,u.hp);u.hp=u.max;b.dang=u;b.endTurn(u);ok(k,sat1(u.shield,pcm(u,7)),'dư hoá khiên '+u.shield)},
 de1:k=>{const b=mk(k,1),u=b.units[0];ok(k,b.critOf(u,{})===25,b.critOf(u,{}));u.hp=Math.floor(u.max*.59);ok(k,b.critOf(u,{})===0,'dưới 60% vẫn còn');u.crit=100;b.hit(u,b.units[3],C);ok(k,u.dau.dien===1,JSON.stringify(u.dau))},
 co1:k=>{const b=mk(k,1,{giu:1}),u=b.units[0];ok(k,u.fx.ne===2,JSON.stringify(u.fx));const c=mk(k,1),v=c.units[0],a=v.spd;v.crit=100;for(let i=0;i<5;i++)c.hit(v,c.units[3],C);ok(k,Math.abs(v.spd/a-1.09**3)<.02,v.spd/a)},
 chung1:k=>{const b=mk(k,1),[u,a,c,e]=b.units;b.shieldU(u,5);ok(k,sat1(u.shield,u.max*.05*1.95),u.shield/u.max);u.shield=1;b.hit(e,u,C);ok(k,sat1(a.shield,pcm(a,8))&&sat1(c.shield,pcm(c,8)),[a.shield,c.shield])},
 rua1:k=>{const b=mk(k,1,{giu:1});ok(k,b.units.slice(0,3).every(u=>u.no===b.units[0].them.nang)&&b.units[0].them.nang>=20,b.units.map(u=>u.no));const c=mk(k,2),[u,a]=c.units;u.cd=[0,3,2,0];luotDau(c,a);a.no=100;c.play(3,c.units[3]);ok(k,u.cd[1]===2&&u.cd[2]===1,u.cd)},
 nieu1:k=>{const b=mk(k,1),[u,,y]=b.units;y.hp=Math.round(y.max*.3);const h=y.hp;toiLuot(b,u);ok(k,sat1(y.hp-h,pcm(y,6))&&sat1(y.shield,pcm(y,4)),[y.hp-h,y.shield])},
 den1:k=>ti(k,s=>vong(k,s).units.filter(u=>u.side&&u.fx.bong===2).length===1,60),
 thung1:k=>{const b=mk(k,1,{giu:1});ok(k,b.units.slice(0,3).every(u=>sat1(u.shield,pcm(u,8))||b.units[0].them.khien>8),b.units.map(u=>u.shield/u.max));he(k,b=>b.units[0].shield=50,null,1.2)},
 muc1:k=>{ti(k,s=>{const b=mk(k,s),e=b.units[3];b.hit(e,b.units[0],C);return e.fx.cay===2},40);he(k,b=>b.units[3].fx.cay=3,null,1.2)},
 chuoi1:k=>{const b=mk(k,1),u=b.units[0];u.fx.cay=3;u.hp=1;b.hit(b.units[3],u,C);ok(k,sat1(u.hp,pcm(u,35))&&Object.keys(u.fx).join()==='hang'&&u.fx.hang===2,u.hp/u.max+' '+JSON.stringify(u.fx));u.hp=1;b.hit(b.units[3],u,C);ok(k,u.hp===0,'sống lại lần 2')},
 trau1:k=>{const [id,e]=CHU[k],i=knOf(id,e).findIndex((q,j)=>j<3&&['a','A'].includes(KN[q].to)&&(KN[q].hoi||KN[q].khien||KN[q].hoiT||KN[q].khienT)),b=mk(k,1),a=b.units[1];a.fx.cay=3;a.fx.nut=3;b.play(i,a);ok(k,!a.fx.cay&&!a.fx.nut,JSON.stringify(a.fx))},
 loa1:k=>{const b=mk(k,1,{giu:1});ok(k,b.units[0].them.toc>=5&&b.units.slice(0,3).every(u=>u.spd===statsOf(u.id,20,u.evo,[],{toc:b.units[0].them.toc}).spd),b.units[0].them.toc);const c=mk(k,1);c.units[0].spd=200;c.units[3].spd=100;c.hit(c.units[0],c.units[3],P);ok(k,co(F(c),k)===1.1,co(F(c),k));c.units[3].spd=300;c.hit(c.units[0],c.units[3],P);ok(k,co(F(c),k)===1,'chậm hơn vẫn được')},
 coc1:k=>{const b=mk(k,1),[u,,,e]=b.units;b.hit(e,u,C);const h=F(b),l=b.log.find(x=>x.t==='dmg');ok(k,l&&l.v===e&&sat1(l.d,h.real*.25),l&&l.d);const [id,ev]=CHU[k],i=knOf(id,ev).findIndex((q,j)=>j&&j<3&&KN[q].gia&&KN[q].gia.mau&&!KN[q].suc);if(i>0){const c=mk(k,2),n=Math.round(c.units[0].max*KN[knOf(id,ev)[i]].gia.mau/100);c.play(i,c.units[0]);const z=c.log.filter(x=>x.t==='dmg'&&x.v.side);ok(k,z.length===1&&sat1(z[0].d,n*.25),'trả máu giật '+(z[0]&&z[0].d)+'/'+n)}},
 heo1:k=>{const b=mk(k,1);b.endTurn(b.units[0]);ok(k,b.units[0].no===18,b.units[0].no);const c=mk(k,1);c.units[0].dau.xu=3;c.hit(c.units[3],c.units[0],C);ok(k,co(F(c),k)===.82,co(F(c),k))},
 coi1:k=>{const b=mk(k,1),g=[];for(let i=0;i<5;i++){b.hit(b.units[0],b.units[3],C);g.push(co(F(b),k))}b.hit(b.units[0],b.units[4],C);g.push(co(F(b),k));ok(k,g.join()==='1,1.11,1.22,1.33,1.33,1',g)},
 mocau1:k=>{ti(k,s=>{const b=mk(k,s),u=b.units[0];toiLuot(b,u);if(u.gioThuan&&b.units.slice(0,3).some(x=>x.no!==6))ok(k,0,'nộ');return u.gioThuan===1},30)},
 lac1:k=>{const b=mk(k,1,{giu:1});ok(k,b.units[0].them.cong>=7,b.units[0].them.cong);const c=mk(k,1),[u,a]=c.units,x=c.critOf(a,{});a.fx.hang=2;ok(k,c.critOf(a,{})===x+15,c.critOf(a,{})-x)},
 taudien1:k=>{const b=mk(k,1),[u,a1,a2]=b.units;b.noDoi(0,15);ok(k,[u,a1,a2].every(x=>x.no===15),'nộ đội cộng một lần');b.syncNo(0,100);const d=KN[knOf(...CHU[k])[3]];b.play(3,b.units[3]);ok(k,u.no===20+(d.no||0)&&a1.no===u.no,'hoàn 20: '+u.no)},
 phongdat1:k=>{const b=mk(k,1),[u,a1,a2,e]=b.units,h0=[u,a1,a2].map(x=>x.hp);e.atk=1200;b.hit(e,a1,C);ok(k,[u,a1,a2].every((x,i)=>x.hp<h0[i]),'phải chia cho cả 3')},
 roinuoc1:k=>ti(k,s=>{const b=mk(k,s),[u,a1,,e0,e1,e2]=b.units;u.soLuot=1;e0.no=50;luotDau(b,e0);b.play(0,a1);const g=e1.hp<e1.max||e2.hp<e2.max;if(g&&u.no<15)ok(k,0,'không cướp nộ '+u.no);return g},25),
 sieuthuoc1:k=>{const b=mk(k,1),[u,a1,,...E]=b.units;u.hp=u.max;a1.hp=a1.max;const i=knOf(...CHU[k]).findIndex((q,j)=>j<3&&['a','A'].includes(KN[q].to)&&(KN[q].hoi||KN[q].hoiT));b.play(i,a1);ok(k,E.filter(e=>e.fx.doc===2).length===1,'hồi dư hoá 1 lớp Độc');ok(k,a1.shield>0,'hồi dư phải có khiên')},
 kemdao1:k=>{const b=mk(k,1),[u,,,e]=b.units;e.cd[1]=3;e.fx.cham=2;b.endTurn(e);ok(k,e.cd[1]===3,'địch Chậm vẫn giảm chờ');luotDau(b,u);e.fx.cham=2;b.hit(u,e,P);b.hit(u,e,P);ok(k,u.no===10,'nộ '+u.no)},
 matna1:k=>{const b=mk(k,1),[u,a1]=b.units;u.soLuot=1;const b1=b.buoc(a1);u.soLuot=2;ok(k,Math.abs(b1/b.buoc(a1)-1.15)<.001,'nhanh 15%');const c=mk(k,1),[v,w]=c.units;w.hp=Math.round(w.max*.5);const h=w.hp;toiLuot(c,v,2);ok(k,sat1(w.hp-h,pcm(w,3))&&w.no===5,[w.hp-h,w.no])},
});
for(const k of Object.keys(CHU)){if(!T1[k]){ok(k,0,'chưa có bài thử');continue}try{T1[k](k)}catch(e){ok(k,0,e.stack.slice(0,200))}}
// Kiểm tra cơ chế lượt và tốc độ tuyến tính: Tốc gấp đôi => số lượt gấp đôi, Gió ngược đối xứng, thanh dự báo hang() khớp 100% next(), kéo lượt luôn đi ngay!
{
  const demLuot=(sA,sB,nLuot,luat=null)=>{
    const b=new Battle([[{id:'cualo',lv:20,evo:1}],[{id:'nghe',lv:20,evo:1}]],rngFrom(7),luat);
    const [A,B]=b.units;A.nt=B.nt='khong';A.nk=B.nk={};A.fx={};B.fx={};A.spd=sA;B.spd=sB;A.max=A.hp=B.max=B.hp=1e7;
    const h0=b.hang(nLuot),thuc=[];
    for(let i=0;i<nLuot;i++){const u=b.next();thuc.push(u);b.endTurn(u)}
    const cA=thuc.filter(x=>x===A).length,cB=thuc.filter(x=>x===B).length;
    return{cA,cB,khop:h0.every((x,i)=>x===thuc[i]),b,A,B};
  };
  const r2=demLuot(200,100,60);ok('toc_x2',r2.cA===40&&r2.cB===20&&r2.khop,`200 vs 100 -> ${r2.cA}:${r2.cB}, khop=${r2.khop}`);
  const r2b=demLuot(210,105,60);ok('toc_x2_le',r2b.cA===40&&r2b.cB===20&&r2b.khop,`210 vs 105 -> ${r2b.cA}:${r2b.cB}, khop=${r2b.khop}`);
  const r3=demLuot(300,100,40);ok('toc_x3',r3.cA===30&&r3.cB===10&&r3.khop,`300 vs 100 -> ${r3.cA}:${r3.cB}, khop=${r3.khop}`);
  const r15=demLuot(150,100,50);ok('toc_x15',r15.cA===30&&r15.cB===20&&r15.khop,`150 vs 100 -> ${r15.cA}:${r15.cB}, khop=${r15.khop}`);
  const rn=demLuot(100,200,60,{ten:'Gió ngược',nguoc:1});ok('toc_nguoc',rn.cA===40&&rn.cB===20&&rn.khop,`Gió ngược 100 vs 200 -> ${rn.cA}:${rn.cB}, khop=${rn.khop}`);
  const bFx=new Battle([[{id:'cualo',lv:20,evo:1}],[{id:'nghe',lv:20,evo:1}]],rngFrom(9));
  const uFx=bFx.units[0];uFx.spd=100;const b0=bFx.buoc(uFx);
  uFx.fx.nhanh=2;const bNh=bFx.buoc(uFx);delete uFx.fx.nhanh;uFx.fx.cham=2;const bCh=bFx.buoc(uFx);
  ok('toc_fx',Math.abs(b0/bNh-1.3)<1e-9&&Math.abs(b0/bCh-0.65)<1e-9,`nhanh=${b0/bNh}, cham=${b0/bCh}`);
  // Kéo lượt (dv.nhanh) luôn đi ngay kể cả khi địch nhanh hơn đang con === 0
  const bK=new Battle([[{id:'mocau',lv:20,evo:1},{id:'rua',lv:20,evo:1}],[{id:'dieu',lv:20,evo:1}]],rngFrom(11));
  const [mc,ru,di]=bK.units;mc.spd=180;ru.spd=90;di.spd=300;di.con=0;ru.con=0.9;bK.dang=mc;bK.xep();bK.cuaU=mc;
  const idxK=mc.kn.findIndex(q=>KN[q].nhanh);bK.play(idxK,ru);
  ok('keo_ngay',bK.next()===ru,'đồng đội được kéo phải đi ngay cả khi địch nhanh hơn đang con=0');
}
const m=Object.keys(NET).filter(k=>!CHU[k]);console.log('đã thử',Object.keys(CHU).length,'bị động,',n,'phép so, sai',sai,m.length?'không ai dùng: '+m:'');process.exit(sai?1:0);
