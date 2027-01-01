// Phép đo số bay và chuyện địch bị dời chỗ, trên màn hình thật: 1) lúc số bật ra và sáu khung sau đó, số phải nằm trên người con trúng đòn ở chỗ nó đang hiện (không phải chỗ đứng), biển máu phải ở ngay trên đầu nó;
// 2) địch bị nhấc, kéo đi thì lúc bắt đầu rời chỗ phải có đồ, tay chân, dây hay hạt bay chạm tới nó. Đo ở góc máy của cảnh và góc đã xoay. node test/solech.cjs [con,con|het] [phần] [số phần] [góc xoay]
const { moGame } = require('../../dao-la-3d/test/ghep_gia.cjs'), [, , loc = 'het', ph, sp, GOC = '0'] = process.argv;
let hong = 0, so = 0, doi = 0;
(async () => {
  const t = await moGame({ w: 844, h: 390, dpr: 1, seed: +process.env.GIONG || 5, ve: 'khong' }); await t.nhip(600); const L = s => t.lay(s), J = s => JSON.parse(L('JSON.stringify(' + s + ')'));
  let D = J('SP_IDS').flatMap(i => [0, 1, 2].map(e => [i, e])); if (loc !== 'het') D = D.filter(d => loc.split(',').some(x => x === d[0] || x === d[0] + d[1])); if (sp) D = D.filter((_, i) => i % sp === +ph);
  const roi = new Set();
  for (const [id, evo] of D) {
    const phu = ['mang', 'nghe', 'cualo'].filter(x => x !== id).slice(0, 2);
    L(`{S=newSave();for(const i of SP_IDS){addThu(S,i,26,0);S.own[i].tm=400}S.own['${id}'].evo=${evo};S.team=['${phu[0]}','${id}','${phu[1]}'];S.clear=12;S.tang=24;S.dem=STAGES.map(()=>7);S.opt.snd=0;S.opt.spd=1;S.tut={kn:1,x3:1};S=cleanSave(packSave(S));commit();go(new MapScr(1))}`); await t.nhip(400);
    L('vaoTran(2)'); await t.doi('scr instanceof Fight&&!trans', 30000); await t.doi('scr.mine||scr.het3', 40000);
    L(`if(!window.SL_){window.SL_={};const S=SAN_,v=new (S.cam.c.position.constructor)(),B=S.bien;
      const luoi=(m,n)=>{const R=[],A=m.geometry.attributes.position,b=Math.max(1,Math.ceil(A.count/n));m.updateMatrixWorld(true);for(let i=0;i<A.count;i+=b){if(m.isSkinnedMesh)m.getVertexPosition(i,v);else v.fromBufferAttribute(A,i);R.push(v.clone().applyMatrix4(m.matrixWorld))}return R};
      SL_.nguoi=c=>{c.g.updateMatrixWorld(true);return luoi(c.mesh,220)};
      SL_.hop=P=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const p of P){const o=B.chieu(p.x,p.y,p.z);if(o.sau)continue;a=Math.min(a,o.x);b=Math.min(b,o.y);c=Math.max(c,o.x);d=Math.max(d,o.y)}return [a,b,c,d]};
      SL_.quanh=(a,q)=>{const F=SL_.nguoi(q),T=[];if(a)T.push(...luoi(a.mesh,260));const ho=new Set(S.cons.map(c=>c.mesh));for(const m of SL_.dong){if(!m.parent||m.visible===false||!m.geometry||!m.geometry.attributes.position||ho.has(m))continue;if(m.isInstancedMesh)continue;T.push(...luoi(m,160))}for(const h of S.hieu.hat)T.push(h);for(const h of S.HX.diem)T.push(h.p);let d=9;for(const p of T)for(const f of F){const k=Math.hypot(p.x-f.x,p.y-f.y,p.z-f.z);if(k<d)d=k}return d};
    }`);
    const kn = J(`scr.b.units.find(u=>u.side===0&&u.id==='${id}').kn`);
    for (const k of kn) {
      if (roi.has(id + k)) continue; roi.add(id + k);
      L(`for(const u of scr.b.units){u.hp=u.max;u.fx={};u.shield=0;u.no=60}scr.b.over=0;for(const c of SAN_.cons){c.song=true;c.nghiK=1;c.nhamGiu=0;SAN_.bien.dongBo(c)}`); await t.nhip(900);
      L(`{const b=scr.b,u=b.units.find(u=>u.side===0&&u.id==='${id}'),k='${k}';u.kn[0]=k;b.q=[u,...b.units.filter(x=>x!==u)];b.cuaU=u;u.cd=[0,0,0,0];u.no=100;b.over=0;let ev;try{const ts=b.targets(u,k);b.play(0,ts[ts[0]&&ts[0].side===0?0:Math.min(1,ts.length-1)]);ev=b.take()}catch(e){ev=[]}ev=ev.filter(e=>!['turn','round','end','ko'].includes(e.t));window.__x=0;SL_.doi=new Map();SL_.de=[];SL_.ra=[];SL_.thay=new Map();let g=SAN_.cons[0].g;while(g.parent)g=g.parent;SL_.goc=g;SL_.nen=new Set();g.traverse(m=>{if(m.isMesh)SL_.nen.add(m)});SAN_.dien(ev).then(()=>__x=1,()=>{__x=1})}`);
      for (let T = 0; T < 14000 && !L('__x'); T += 16.7) { await t.khung(16.7); if (+GOC) L(`SAN_.cam.nhich({goc:${+GOC},gan:1,ve:SAN_.conDanh?SAN_.conDanh.g.position:[0,1,0],k:.5},1)`);
        L(`{const S=SAN_,B=S.bien,f=B.f;for(const b of B.bay){const n=(SL_.thay.get(b)||0)+1;SL_.thay.set(b,n);if(n<2||n>7)continue;const P=SL_.nguoi(b.c),h=SL_.hop(P),pv=b.w*.75+14*f,ph=b.h/2+24*f;const dx=Math.max(h[0]-pv-b.x,b.x-h[2]-pv,0),dy=Math.max(h[1]-ph-b.y,b.y-h[3]-ph,0);const trong=h[0]>8&&h[2]<844-8&&h[1]>30&&h[3]<360;if(trong)SL_.ra.push([b.c.id,+Math.hypot(dx,dy).toFixed(0),n]);const de=(x,y,w,h,m)=>Math.min(Math.min(b.x+b.w*.42,x+w)-Math.max(b.x-b.w*.42,x),Math.min(b.y+b.h*.3,y+h)-Math.max(b.y-b.h*.3,y))>m;if(b.t0<b.song*.7)for(const p of B.ds)if(p.co&&p.hien&&p.c===b.c&&p.o&&de(p.o.x-p.o.w/2,p.o.y+p.o.h*.35,p.o.w,p.o.h*.65,2.5*f))SL_.de.push([b.c.id,'biển',+(b.y-p.o.y).toFixed(0)]);for(const a of B.bay)if(a!==b&&a.c===b.c&&de(a.x-a.w*.42,a.y-a.h*.3,a.w*.84,a.h*.6,3*f))SL_.de.push([b.c.id,'số',b.ben+' '+b.x.toFixed(0)+','+b.y.toFixed(0)+','+b.w.toFixed(0)+','+b.h.toFixed(0),a.ben+' '+a.x.toFixed(0)+','+a.y.toFixed(0)+','+a.w.toFixed(0)+','+a.h.toFixed(0),+(a.t0/a.song).toFixed(2)])}
          for(const c of S.cons){if(!S.conDanh||c.side===S.conDanh.side||!c.song)continue;const th=c.lat.position,l=Math.hypot(th.x,th.z);const o=SL_.doi.get(c);if(l<.05)SL_.doi.delete(c);else if(!o){SL_.doi.set(c,{d:9,x:0,n:0});}const w=SL_.doi.get(c);if(w&&w.n<12){w.n++;w.x=Math.max(w.x,l);const D=[];SL_.goc.traverseVisible(m=>{if(m.isMesh&&!SL_.nen.has(m))D.push(m)});SL_.dong=D;w.d=Math.min(w.d,SL_.quanh(S.conDanh,c));if(w.n===12||w.x>.5){SL_.lo=SL_.lo||[];if(w.x>.3)SL_.lo.push([c.id,+w.d.toFixed(2),+w.x.toFixed(2)]);w.n=12}}}}`); }
      const ra = J('SL_.ra'), lo = J('SL_.lo||[]'); L('SL_.lo=[]'); so += ra.length; doi += lo.length;
      const x = ra.filter(r => r[1] > 6); if (x.length) { hong++; console.log('HỎNG:', id + evo + '.' + k, 'số lệch khỏi người', JSON.stringify(x.sort((a, b) => b[1] - a[1]).slice(0, 2)), x.length + '/' + ra.length); }
      const z = J('SL_.de'); if (z.length > 3) { hong++; console.log('HỎNG:', id + evo + '.' + k, 'số đè lên', JSON.stringify(z.slice(0, 2)), z.length); }
      const y = lo.filter(r => r[1] > .35); if (y.length) { hong++; console.log('HỎNG:', id + evo + '.' + k, 'địch tự dời chỗ, không thấy gì chạm', JSON.stringify(y.slice(0, 2))); }
    }
    L('go(new MapScr(1))'); await t.nhip(300);
  }
  const loi = t.D.loi.filter(x => !/getShaderPrecision/.test(x)); if (loi.length) { hong++; console.log('HỎNG: lỗi chạy', loi[0].slice(0, 300)); }
  console.log(`${so} lần đo số, ${doi} lần địch bị dời, ${hong} hỏng`); process.exit(hong ? 1 : 0);
})().catch(e => { console.error(String(e.stack).slice(0, 800)); process.exit(1); });
