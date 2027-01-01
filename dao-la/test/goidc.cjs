// Phép thử gói đạo cụ: mỗi con chỉ được có đúng gói của nó (bỏ hết đạo cụ của con khác ra khỏi kho) rồi diễn đủ mọi chiêu; món nào cảnh hỏi tới mà kho không có thì hỏng.
// Món Hành trang cũng vậy. node test/goidc.cjs [phần] [số phần]
const fs = require('fs'), path = require('path'), [, , ph = 0, sp = 1] = process.argv, R = path.join(__dirname, '../../dao-la-3d/'), CO = new Set(fs.readdirSync(R + 'luoi').filter(f => f.startsWith('dc_')).map(f => f.slice(0, -3)));
// kho lưới ghi lại mọi tên được hỏi lúc đang diễn
const doc = fs.readFileSync; fs.readFileSync = function (f, ...a) { let s = doc.call(this, f, ...a); if (typeof f === 'string' && /3d[\\/]ma\.js$/.test(f) && typeof s === 'string') s = s.replace(/const LUOI ?= ?\{\};/, `const LUOI=new Proxy({},{get(o,k){const w=globalThis;if(w.__ghi&&typeof k==='string'&&k.startsWith('dc_')&&!o[k])(w.__thieu=w.__thieu||{})[w.__ghi+' '+k]=1;return o[k]}});`).replace(/const DC_CUA ?= ?\{/, 'const DC_CUA={},DC_CUA_0={'); return s; };
const { moGame } = require('../../dao-la-3d/test/ghep_gia.cjs'); let hong = 0, ok = 0; const T = (t, d, c = '') => { if (d) ok++; else { hong++; console.log('HỎNG:', t, c); } };
(async () => {
  const t = await moGame({ w: 780, h: 360, seed: +process.env.GIONG || 5, ve: 'khong' }); await t.nhip(600); const L = s => t.lay(s), J = s => JSON.parse(L('JSON.stringify(' + s + ')'));
  const D = J('SP_IDS').flatMap(i => [0, 1, 2].map(e => [i, e])).filter((_, i) => i % sp === +ph), xong = new Set();
  // kho chỉ còn gói của chủ này. Lưới đã mở thì cất đi, lần sau cần lại lấy ra, khỏi đọc lại file
  L(`window.KHO_={};window.CHI_=async chu=>{const Z=Tran3D.M.LUOI,can=Tran3D.goiDC(chu),G=window.GOI_||(window.GOI_={});for(const k of can)if(!G[k]){for(const q of Object.keys(Z))if(q.startsWith('dc_')){KHO_[q]=Z[q];delete Z[q]}Tran3D.da.delete(k);await Tran3D.tep(k);G[k]=Object.keys(Z).filter(q=>q.startsWith('dc_'))}for(const q of Object.keys(Z))if(q.startsWith('dc_')){KHO_[q]=KHO_[q]||Z[q];delete Z[q]}for(const k of can)for(const q of G[k])Z[q]=KHO_[q];window.__c=1}`);
  const chi = async c => { L(`window.__c=0;CHI_(${JSON.stringify(c)})`); await t.doi('__c', 20000); };
  const vao = async (id, evo) => { const phu = ['mang', 'nghe', 'cualo'].filter(x => x !== id).slice(0, 2); L(`{S=newSave();for(const i of SP_IDS){addThu(S,i,26,0);S.own[i].tm=400}S.own['${id}'].evo=${evo};S.team=['${phu[0]}','${id}','${phu[1]}'];S.clear=12;S.tang=24;S.dem=STAGES.map(()=>7);S.opt.snd=0;S.opt.spd=1;S.tut={kn:1,x3:1};S=cleanSave(packSave(S));commit();go(new MapScr(1))}`); await t.nhip(300); L('vaoTran(2)'); await t.doi('scr instanceof Fight&&!trans', 30000); await t.doi('scr.mine||scr.het3', 40000); await t.nhip(1500); };
  for (const [id, evo] of D) {
    await vao(id, evo); await chi([id]);
    for (const k of J(`scr.b.units.find(u=>u.side===0&&u.id==='${id}').kn`)) {
      if (xong.has(id + k)) continue; xong.add(id + k);
      L(`for(const u of scr.b.units){u.hp=u.max;u.fx={};u.shield=0;u.no=60}scr.b.over=0;for(const c of SAN_.cons){c.song=true;c.nghiK=1;c.nhamGiu=0;SAN_.bien.dongBo(c)}`); await t.nhip(100);
      L(`{const b=scr.b,u=b.units.find(u=>u.side===0&&u.id==='${id}'),k='${k}';u.kn[0]=k;b.q=[u,...b.units.filter(x=>x!==u)];b.cuaU=u;u.cd=[0,0,0,0];u.no=100;b.over=0;let ev;try{const ts=b.targets(u,k);b.play(0,ts[ts[0]&&ts[0].side===0?0:Math.min(1,ts.length-1)]);ev=b.take()}catch(e){ev=[]}ev=ev.filter(e=>!['turn','round','end','ko','ht'].includes(e.t));for(const e of ev)if(e.t==='hit')e.d=Math.min(e.d,50);window.__x=0;globalThis.__ghi='${id}.${k}';SAN_.dien(ev).then(()=>__x=1,e=>{__x=1;console.error('CẢNH '+e)})}`);
      for (let q = 0; q < 14000 && !L('__x'); q += 33) await t.khung(33); L('globalThis.__ghi=0'); ok++;
    }
    L('go(new MapScr(1))'); await t.nhip(200);
  }
  if (+ph === 0) { // món Hành trang và các phép tính danh sách tải
    await vao('cualo', 0); const co = J('[...Object.keys(QUA),...Object.keys(BAU)]');
    for (const k of co) for (const side of [0, 1]) { await chi([k]); L(`(()=>{const b=scr.b,d=QUA['${k}']||BAU['${k}'],U=b.units.filter(x=>x.side===(/e/i.test(d.to||'')?${1 - side}:${side}));for(const u of b.units)u.hp=u.max*.6|0;window.__x=0;globalThis.__ghi='${k}';scr.htAnim({t:'ht',k:'${k}',ten:d.ten,v:QUA['${k}']&&!/[AE]/.test(d.to)?U[1]:null,side:${side}}).then(()=>{window.__x=1},e=>{window.__x=2;console.error('CẢNH '+e)})})()`); let bang = 0; for (let q = 0; q < 14000 && !L('__x'); q += 33) { await t.khung(33); if (L('!!scr.hien')) bang = 1; } L('globalThis.__ghi=0'); T(k + ': không hiện bảng tên giữa màn', !bang); await t.nhip(200); }
    const c = J(`Tran3D.can('suong',[{id:'trau',evo:0}],{ten:'Gió giật'})`); T('trận chỉ tải gói của con có mặt', c.includes('dc/trau') && !c.includes('dc/le_') && c.filter(x => x.startsWith('dc/')).length <= 6 && !c.includes('dao'), c.join()); T('mọi tên trong sổ kèm đều có file', J(`Object.values(Tran3D.KEM).flat().filter(k=>!Tran3D.TEP['dc/'+k])`).length === 0); T('mọi con, mọi món đều có gói riêng hoặc không cần', co.every(k => L(`!!Tran3D.TEP['dc/${k}']`)));
  }
  const l = Object.keys(J('globalThis.__thieu||{}')).filter(x => CO.has(x.split(' ')[1]) && !x.endsWith(' dc_trang')); for (const x of l) T('thiếu đạo cụ', 0, x);
  const loi = t.D.loi.filter(x => !/getShaderPrecision/.test(x)); T('lỗi chạy', !loi.length, (loi[0] || '').slice(0, 300));
  console.log(`gói đạo cụ: ${ok} đạt, ${hong} hỏng`); process.exit(hong ? 1 : 0);
})().catch(e => { console.error(String(e.stack).slice(0, 800)); process.exit(1); });
