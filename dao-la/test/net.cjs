// Từng bị động có chạy đúng như chữ không. Mỗi dòng: dựng một tình huống, đo, so với số trong chữ. node test/net.cjs
const X=require('./sim.cjs'),{SP_IDS,SPECIES,KN,NET,FX,Battle,rngFrom,knOf,netK,statsOf,r2}=X;const T=+process.argv[2]||3000;let sai=0,n=0;const ok=(k,c,t)=>{n++;if(!c){sai++;console.log('SAI',k,NET[k].ten,'|',NET[k].mo,'|',t)}};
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
 cualo:k=>he(k,b=>b.units[3].fx.bong=3,null,1+so(k)/100), cualo2:k=>hoiYeu(k,b=>danh(b)),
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
 chuoi2:k=>ti(k,s=>{const b=mk(k,s),e=b.units[3];b.hit(b.units[0],e,C);return e.fx.cham===so(k,1)},45), trau:k=>{const [id,e]=CHU[k],i=knOf(id,e).findIndex(q=>['a','A'].includes(KN[q].to)&&(KN[q].hoi||KN[q].khien)),b=mk(k,1);b.units[1].fx.cay=3;b.units[1].fx.nut=3;b.play(i,b.units[1]);ok(k,!b.units[1].fx.cay&&!b.units[1].fx.nut,JSON.stringify(b.units[1].fx))},
 trau2:k=>ti(k,s=>{const b=mk(k,s),e=b.units[3];b.hit(b.units[0],e,C);return e.fx.cay===so(k,1)},35),
 vere:k=>{const [id,e]=CHU[k],q=knOf(id,e).filter(q=>KN[q].to==='e'&&!KN[q].n)[0],b=mk(k,1);b.hit(b.units[0],b.units[3],q);const l=b.log.filter(x=>x.t==='dmg'),h=F(b);ok(k,l.length===1&&l[0].v!==b.units[3]&&l[0].d===Math.round(h.d*.25),l.length)},
 vere2:k=>ti(k,s=>vong(k,s).units.filter(u=>u.side&&u.fx.cham===2).length===1,45), de:k=>{const b=mk(k,1),u=b.units[0];ok(k,b.critOf(u,{})===20,b.critOf(u,{}));u.hp=Math.floor(u.max*.7);ok(k,b.critOf(u,{})===0,'70% vẫn còn')},
 de2:k=>{let tl=1;ti(k,s=>{const b=mk(k,s);b.hit(b.units[0],b.units[3],C);const l=b.log.filter(x=>x.t==='dmg')[0];if(l&&(l.v===b.units[3]||l.d!==Math.round(F(b).d*.5)))tl=0;return l},40);ok(k,tl,'không phải 50%')},
 loa:k=>{const b=mk(k,1,{giu:1}),c=[];for(const u of b.units.slice(0,3))c.push([u.spd,statsOf(u.id,20,u.evo,[],{toc:b.units[0].them.toc}).spd]);ok(k,b.units[0].them.toc>=8&&c.every(x=>x[0]===x[1]),JSON.stringify(c))},
 loa2:k=>{ti(k,s=>{const b=mk(k,s),e=b.units[3];e.no=50;b.hit(b.units[0],e,C);return e.no===35&&b.units[0].no===15},50)}, coc:k=>{const b=mk(k,1),e=b.units[3];b.hit(e,b.units[0],C);const h=F(b),l=b.log.find(x=>x.t==='dmg');ok(k,l&&l.v===e&&l.d===Math.round(h.real*.2),l&&l.d)},
 coc2:k=>{const b=vong(k,1);ok(k,b.units.filter(u=>u.side&&u.fx.uot===2).length===1,'')}, nghe:k=>{const b=mk(k,1);b.units[0].fx.gong=2;b.hit(b.units[3],b.units[0],C);ok(k,co(F(b),k)===.8,co(F(b),k));const c=mk(k,1);c.hit(c.units[3],c.units[0],C);ok(k,co(F(c),k)===1,'')},
 nghe2:k=>{const b=mk(k,1);b.hit(b.units[3],b.units[0],P);ok(k,co(F(b),k)===.7,co(F(b),k));b.hit(b.units[3],b.units[0],C);ok(k,co(F(b),k)===1,'')},
 rua:k=>{const b=mk(k,1,{giu:1});ok(k,b.units.slice(0,3).every(u=>u.no===b.units[0].them.nang)&&b.units[0].them.nang>=20,b.units.map(u=>u.no))}, rua2:k=>{const cham=(b,v)=>{b.units.forEach((u,i)=>u.spd=i?100+i:v);return b},b=cham(mk(k,1),50);b.endTurn(b.units[0]);ok(k,b.units.slice(0,3).every(u=>u.shield===Math.round(u.max*.05)),b.units.map(u=>u.shield));const c=cham(mk(k,1),103.5);c.endTurn(c.units[0]);ok(k,!c.units[0].shield,'không chậm nhất vẫn có')},
 heo:k=>{const b=mk(k,1);b.endTurn(b.units[0]);ok(k,b.units[0].no===10,b.units[0].no)}, heo2:k=>ti(k,s=>{const b=mk(k,s);b.hit(b.units[3],b.units[0],C);return b.units.slice(0,3).every(u=>u.no===8)},30),
 coi:k=>{const b=mk(k,1),g=[];for(let i=0;i<5;i++){b.hit(b.units[0],b.units[3],C);g.push(co(F(b),k))}b.hit(b.units[0],b.units[4],C);g.push(co(F(b),k));ok(k,g.join()==='1,1.1,1.2,1.3,1.3,1',g)}, coi2:k=>{const b=mk(k,1),u=b.units[0];for(const f of ['te','cham','cay','ngu'])b.addFx(u,f,2);ok(k,!Object.keys(u.fx).length,JSON.stringify(u.fx));b.addFx(u,'bong',2);ok(k,u.fx.bong===2,'Bỏng phải dính')},
 dieu:k=>he(k,b=>b.units[0].fx.nhanh=3,null,1.2), dieu2:k=>ti(k,s=>{const b=mk(k,s);b.hit(b.units[3],b.units[0],C);const c=co(F(b),k);if(c!==1&&c!==.5)ok(k,0,c);return c===.5},30),
 co:k=>{const b=mk(k,1,{giu:1}),u=b.units[0];ok(k,u.fx.ne===2,JSON.stringify(u.fx));const h=u.hp;b.hit(b.units[3],u,C);ok(k,u.hp===h&&!u.fx.ne,'không né');b.hit(b.units[3],u,C);ok(k,u.hp<h||u.shield>=0,'')}, co2:k=>hoiYeu(k,b=>toiLuot(b,b.units[0])),
 mocau:k=>ti(k,s=>{const b=mk(k,s),u=b.units[0];toiLuot(b,u);return u.gioThuan===1},35), mocau2:k=>{const b=mk(k,1),g=[];for(let i=0;i<2;i++){b.hit(b.units[3],b.units[0],C);g.push(co(F(b),k));b.units[0].hp=b.units[0].max}b.units[0].soLuot++;b.hit(b.units[3],b.units[0],C);g.push(co(F(b),k));ok(k,g.join()==='0.65,1,0.65',g)},
 lac:k=>{const b=mk(k,1,{giu:1});ok(k,b.units[0].them.cong>=7&&b.units.slice(0,3).every(u=>u.atk===statsOf(u.id,20,u.evo,[],{cong:u.them.cong}).atk),b.units[0].them.cong)}, lac2:k=>{const b=mk(k,1),u=b.units[0],a=u.atk,t=u.spd;u.hp=Math.round(u.max*.51);b.units[3].atk=Math.round(u.def*.6);b.hit(b.units[3],u,C);ok(k,u.atk===Math.round(a*1.25)&&u.spd===Math.round(t*1.25),u.atk/a);b.hit(b.units[3],u,C);ok(k,u.atk===Math.round(a*1.25),'2 lần')},
 gieng:k=>{const g=[];for(const r of [0,1,2,3]){const b=vong(k,1,r);g.push(b.units[1].no)}ok(k,g.join()==='0,15,0,15',g)}, phich:k=>{const b=mk(k,1),e=b.units[3];e.fx.bong=2;const h=e.hp;b.endTurn(e);ok(k,h-e.hp===Math.round(e.max*.09),(h-e.hp)/e.max);b.units[0].hp=0;const h2=e.hp;b.endTurn(e);ok(k,h2-e.hp===Math.round(e.max*.06),'gục rồi vẫn 9%')},
 rom:k=>{for(const [r,x] of [[3,1],[4,1.25],[7,1.25]]){const b=mk(k,1,{r});ok(k,co(danh(b),k)===x,r)}}, voi:k=>{const b=mk(k,1);ok(k,co(danh(b,0),k)===1.35,'ô 1');const c=mk(k,1);const [id,e]=CHU[k],i=knOf(id,e).findIndex((q,j)=>j&&KN[q].suc);c.units[0].no=100;ok(k,co(danh(c,i),k)===1,'ô khác')},
 tivi:k=>{const b=mk(k,1),e=b.units[3];e.fx.te=1;const h=e.hp;toiLuot(b,e);ok(k,h-e.hp===Math.round(e.max*.1),(h-e.hp)/e.max)}, phoi:k=>{const c=mk(k,1,{giu:1});ok(k,c.next()===c.units[0],'không mở màn');const b=mk(k,1),u=b.units[0],g=[];for(let r=0;r<6;r++){u.soLuot=r;g.push(+(b.speed(u)/100).toFixed(4)&&Math.round(1/(b.buoc(u)*Math.sqrt(b.speed(u)/100))*100)/100)}ok(k,g.join()==='1.25,1.25,1.25,1.25,1,1',g)},
};
for(const k of Object.keys(CHU)){if(!T1[k]){ok(k,0,'chưa có bài thử');continue}try{T1[k](k)}catch(e){ok(k,0,e.stack.slice(0,200))}}
const m=Object.keys(NET).filter(k=>!CHU[k]);console.log('đã thử',Object.keys(CHU).length,'bị động,',n,'phép so, sai',sai,m.length?'không ai dùng: '+m:'');process.exit(sai?1:0);
