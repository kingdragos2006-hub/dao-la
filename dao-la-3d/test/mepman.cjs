// Vật chính của chiêu không được lọt khỏi mép trên màn điện thoại: diễn mọi cảnh ở cỡ 926 x 418, mỗi khung chiếu đầu con đang đánh và mọi vật to lên màn, tính xem ở ngoài mép trên bao lâu. node mepman i n [con,con]
const M = require('module'), L0 = M._load; M._load = function (r, ...a) { return r === 'gl' ? require('./gl_dem.cjs') : L0.call(this, r, ...a); };
const R = require('path').resolve(__dirname, '../..'), [, , p = 0, m = 1, loc] = process.argv, HAN = +process.env.HAN || 230; process.chdir(R + '/dao-la-3d'); const { moGame } = require(R + '/dao-la-3d/test/ghep_gia.cjs');
// cố ý rơi từ trên trời xuống nên lúc đầu phải ở ngoài khung
const MIEN = { nieu_cuoi: /vung/, dungneu: /^con$|neudai/ };
(async () => {
  let doi = 0; const ce = console.error; console.error = (...a) => { const x = a.map(y => String(y && y.stack || y)).join(' '); if (/^dien|Error/.test(x)) { if (doi++ < 4) console.log('ĐỔ CẢNH', x.slice(0, 300)); } else ce(...a); };
  const t = await moGame({ w: 926, h: 418, seed: +process.env.GIONG || 5 }); await t.nhip(600); const J = s => JSON.parse(t.lay('JSON.stringify(' + s + ')')); const ids = loc ? loc.split(',') : J('SP_IDS').filter((_, i) => i % m == p); let hong = 0, so = 0;
  t.lay("{S=newSave();for(const id of SP_IDS){addThu(S,id,26,0);S.own[id].tm=400}S.team=['cualo','mang','nghe'];S.clear=12;S.tang=24;S.dem=STAGES.map(()=>7);S.opt.snd=0;S.opt.spd=1;S.tut={kn:1,x3:1};S=cleanSave(packSave(S));commit();go(new MapScr(1))}"); await t.nhip(400);
  t.lay(`window.__ngoai=()=>{const S=SAN_,B=S.bien,r=[],v=new (S.cam.c.position.constructor)();const hop=(ten,P)=>{let y0=1e9,y1=-1e9,x0=1e9,x1=-1e9;for(const q of P){const o=B.chieu(q.x,q.y,q.z);if(o.sau)return;y0=Math.min(y0,o.y);y1=Math.max(y1,o.y);x0=Math.min(x0,o.x);x1=Math.max(x1,o.x)}if(x1<20||x0>906||y1<-420)return;const h=Math.max(1,y1-y0);if(h<46)return;const ra=Math.max(0,-y0)/h;if(ra>.3)r.push([ten,+ra.toFixed(2),Math.round(h)])};
    const a=S.conDanh;if(a&&a.g.visible!==false&&a.song)hop('con',[a.noi('dinh'),a.noi('chan'),a.noi([.5,.6,0]),a.noi([-.5,.6,0])]);
    for(const m of S.vatTam||[]){if(!m.geometry||m.visible===false||!m.parent||m.isInstancedMesh||m.scale.x<.05||/^dc_(may|trang|mattroi)|canh|voinuoc/.test(m.name||''))continue;const G=m.geometry;if(!G.boundingBox)G.computeBoundingBox();const b=G.boundingBox;m.updateMatrixWorld(true);const P=[];for(let i=0;i<8;i++)P.push(v.clone().set(i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z).applyMatrix4(m.matrixWorld));hop('vat '+(m.name||m.type),P)}return r}`);
  for (const id of ids) for (const evo of (t.lay(`!!SPECIES['${id}'].mot`) ? [0] : [0, 1, 2])) {
    t.lay(`S.own['${id}'].evo=${evo};S.team=['${id}',${id === 'mang' ? "'cualo'" : "'mang'"},${id === 'nieu' ? "'heo'" : "'nieu'"}];vaoTran(1)`); await t.doi('scr instanceof Fight&&!trans', 30000); await t.doi('scr.mine||scr.het3', 40000); await t.nhip(500);
    for (const k of J(`scr.b.units.find(u=>u.side===0&&u.id==='${id}').kn`)) {
      await t.nhip(700); t.lay(`{const b=scr.b,u=b.units.find(u=>u.side===0&&u.id==='${id}'),k='${k}',d=KN[k],E=b.units.filter(x=>x.side===1),M=b.units.filter(x=>x.side===0);const v=d.to==='s'?[u]:d.to==='A'?M:d.to==='a'?[M[1]]:d.to==='e'?[E[0]]:d.to==='2'?E.slice(0,2):E;window.__x=0;SAN_.dienKN({t:'card',u,c:k,v},[]).then(()=>__x=1,()=>{__x=1})}`);
      const T = new Map(); let q = 0; while (!t.lay('__x') && q++ < 1200) { await t.khung(16.7); if (q % 2) continue; for (const [n, r, h] of J('__ngoai()')) { const o = T.get(n) || { ms: 0, r: 0, h: 0, tu: q * 16.7 }; o.ms += 33; if (r > o.r) { o.r = r; o.h = h; o.luc = Math.round(q * 16.7); } T.set(n, o); } }
      so++; const L = [...T].filter(([n, o]) => o.ms > HAN && !(MIEN[k] && MIEN[k].test(n))).sort((a, b) => b[1].ms - a[1].ms); if (L.length) { hong++; console.log('LỌT MÉP', id + evo, k, L.map(([n, o]) => `${n} ${Math.round(o.ms)} ms, lọt nhất ${Math.round(o.r * 100)}% lúc ${o.luc}`).join(' | ')); }
    }
    t.lay('scr.quit&&scr.quit()'); await t.nhip(700);
  }
  console.log('xong', so, 'cảnh, lọt mép trên', hong); process.exit(hong || doi || so < 4 ? 1 : 0);
})().catch(e => { console.log('ĐỔ', e.stack.slice(0, 900)); process.exit(1); });
