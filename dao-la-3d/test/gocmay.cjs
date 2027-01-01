// Mọi chiêu phải nằm yên trong sân dù người chơi xoay, phóng máy kiểu gì: diễn cùng một cảnh (cùng hạt giống) ở bốn kiểu máy rồi so toạ độ, hướng, cỡ của mọi thứ trong sân theo từng khung. node gocmay.cjs <phần> <số phần> [con,con]
// Được phép khác: số sát thương, biển máu (lớp vẽ riêng), khói và đốm sáng mềm xoay mặt theo máy nhưng TÂM thì vẫn phải đứng yên.
const M = require('module'), L0 = M._load; M._load = function (r, ...a) { return r === 'gl' ? require('./gl_dem.cjs') : L0.call(this, r, ...a); };
const R = process.env.GOC || require('path').resolve(__dirname, '../..'), [, , p = 0, m = 1, loc] = process.argv; process.chdir(R + '/dao-la-3d'); const { moGame } = require(R + '/dao-la-3d/test/ghep_gia.cjs');
(async () => {
  let doi = 0; const ce = console.error; console.error = (...a) => { if (/^dien|Error/.test(a.map(x => String(x && x.stack || x)).join(' '))) { doi++; if (doi < 6) console.log('ĐỔ CẢNH', a.map(x => String(x && x.stack || x)).join(' ').slice(0, 300)); } else ce(...a); };
  const t = await moGame({ w: 926, h: 418, seed: 5 }); await t.nhip(600); const J = s => JSON.parse(t.lay('JSON.stringify(' + s + ')')); const ids = loc ? loc.split(',') : J('SP_IDS').filter((_, i) => i % m == p);
  t.lay("{S=newSave();for(const id of SP_IDS){addThu(S,id,26,0);S.own[id].tm=400}S.team=['cualo','mang','nghe'];S.clear=12;S.tang=24;S.dem=STAGES.map(()=>7);S.opt.snd=0;S.opt.spd=1;S.tut={kn:1,x3:1};S=cleanSave(packSave(S));commit();go(new MapScr(1))}"); await t.nhip(500);
  t.lay(`window.__gieo=()=>{Math.random=()=>.37};
  window.__chup=()=>{const r=[],S=SAN_,f=x=>Math.round(x*100)/100;const q=(ten,o)=>{o.updateMatrixWorld(true);const e=o.matrixWorld.elements;r.push([ten,...[12,13,14,0,1,2,4,5,6,8,9,10].map(i=>f(e[i]))])};
   S.cons.forEach((c,i)=>q('con '+(c.u?c.u.id:'')+'#'+i+'_',c.lat));let i=0;for(const m of S.vatTam||[])if(m.visible!==false&&!m.isLight)q('vat '+(m.name||m.userData&&m.userData.ten||m.type)+i++,m);
   const H=S.hieu;for(const k in H.kho){const im=H.kho[k];for(let j=0;j<im.n&&j<60;j++)r.push(['hieu '+k+j,...[12,13,14,0,1,2,4,5,6].map(x=>f(im.instanceMatrix.array[j*16+x]))])}
   if(typeof HX!=='undefined')HX.diem.forEach((h,i)=>r.push(['hat '+(h.oi||0)+'.'+i,f(h.p.x),f(h.p.y),f(h.p.z)]));return r}`);
  const DUNG = [0, 0, 1, 0], XOAY = [[75, 18, 1, 0], [130, -18, 1.9, 0], [30, 0, 1.3, 1]], MOT = process.env.MOT; // MOT=i: chỉ diễn riêng kiểu máy thứ i
  const KIEU = process.env.NEN ? Array(6).fill(DUNG) : [DUNG, DUNG, DUNG, ...(MOT ? [XOAY[MOT]] : XOAY)]; let hong = 0, so = 0; const bao = [];
  for (const id of ids) for (const evo of (t.lay(`!!SPECIES['${id}'].mot`) ? [0] : [0, 1, 2])) {
    t.lay(`S.own['${id}'].evo=${evo};S.team=['${id}',${id === 'mang' ? "'cualo'" : "'mang'"},${id === 'nieu' ? "'heo'" : "'nieu'"}];vaoTran(1)`); await t.doi('scr instanceof Fight&&!trans', 30000); await t.doi('scr.mine||scr.het3', 40000); await t.nhip(500);
    for (const k of J(`scr.b.units.find(u=>u.side===0&&u.id==='${id}').kn`)) {
      const G = [], nen = new Set(J('__chup()').map(r => r[0].replace(/[\d.]+$/, '')).filter(n => n.startsWith('hieu'))); for (const [dg, dc, gan, lia] of KIEU) {
        await t.nhip(900); t.lay(`{const C=SAN_.cam;C.toanCanh=true;C.emVe=0;C.tay=0;C.nc={goc:${dg},cao:${dc},gan:${gan},x:0,z:0};SAN_.cons.forEach(c=>{c.yaw=c.nha.yaw;c.t=0});SAN_.t=1000;C.t=0;C.rg=0;__gieo();for(const a of window.__al||[]);}`); await t.khung(16.7);
        t.lay(`{__gieo();const b=scr.b,u=b.units.find(u=>u.side===0&&u.id==='${id}'),k='${k}',d=KN[k],E=b.units.filter(x=>x.side===1),M=b.units.filter(x=>x.side===0);const v=d.to==='s'?[u]:d.to==='A'?M:d.to==='a'?[M[1]]:d.to==='e'?[E[0]]:d.to==='2'?E.slice(0,2):E;window.__x=0;SAN_.dienKN({t:'card',u,c:k,v},[]).then(()=>__x=1,()=>{__x=1})}`);
        const F = []; let q = 0; while (!t.lay('__x') && q++ < 1200) { if (lia) t.lay(`SAN_.cam.xoay(${Math.sin(q / 25) * 3},${Math.cos(q / 31)})`); await t.khung(16.7); if (q % 2 === 0) F.push(J('__chup()')); } G.push(F);
      }
      // mỗi món ở góc máy khác phải có một món cùng loại nằm gần như y chỗ đó, cùng hướng, quanh cùng thời điểm (lệch vài khung là chuyện đồng hồ) trong hai lần diễn mẫu
      const ten = n => n.replace(/[\d.]+$/, ''), loi = new Map(), C = [0, 1].map(g => G[g].map(f => { const o = new Map(); for (const r of f) { const n = ten(r[0]); o.has(n) || o.set(n, []); o.get(n).push(r); } return o; }));
      const tuKhac = new Set(); for (let g = 1; g < G.length; g++) { G[g].forEach((f, i) => { const daBao = new Set(); for (const r of f) { const n = ten(r[0]); if (nen.has(n) || tuKhac.has(n)) continue; let tot = 9, th = 0; tim: for (const c of g === 1 ? [C[0]] : C) for (let j = Math.max(0, i - 5); j <= Math.min(c.length - 1, i + 5); j++) for (const a of c[j].get(n) || []) {
            // đồ bay nhanh thì hai lần chụp cách nhau cả gang: so với đoạn đường giữa hai lần chụp liền nhau chứ không so với từng điểm
            const b = ((c[j + 1] && c[j + 1].get(n)) || []).find(z => z[0] === a[0]) || a; let tu = 0, mau = 0; for (let x = 1; x < 4; x++) { tu += (r[x] - a[x]) * (b[x] - a[x]); mau += (b[x] - a[x]) ** 2; } if (mau < 1e-4) { tu = mau = 0; for (let x = 4; x < r.length; x++) { tu += (r[x] - a[x]) * (b[x] - a[x]); mau += (b[x] - a[x]) ** 2; } } const u = mau ? Math.max(0, Math.min(1, tu / mau)) : 0;
            let d = 0, h = 0; for (let x = 1; x < r.length; x++) { const e = Math.abs(r[x] - a[x] - (b[x] - a[x]) * u); if (x < 4) d = Math.max(d, e); else h = Math.max(h, e); } const v = Math.max(d / .2, h / .35); if (v < tot) { tot = v; th = d / .2 > h / .35 ? 'chỗ ' + d.toFixed(2) : 'hướng ' + h.toFixed(2); } if (tot <= 1) break tim; } if (tot > 1 && process.env.SOI) console.log(k, 'kiểu', g, 'khung', i, r.slice(0, 4).join(' '), th);
          if (tot > 1) { const o = loi.get(n) || { k: 0, v: 0 }; if (!daBao.has(n)) o.k++; daBao.add(n); if (tot > o.v) { o.v = tot; o.th = th; } loi.set(n, o); } } });
        if (!process.env.NEN && g <= 2) { for (const [n, o] of loi) if (o.k >= 9) tuKhac.add(n); loi.clear(); } } // món nào tự nó đã khác khi máy đứng yên (bùn bắn, hạt rơi) thì không tính là theo máy
      const L = [...loi].filter(([, o]) => o.k >= 9).sort((a, b) => b[1].k - a[1].k); so++; if (L.length) { hong++; bao.push({ id, evo, k, ten: L.map(x => x[0]) }); console.log('THEO MÁY', id + evo, k, L.map(([n, o]) => `${n} ${o.k} khung ${o.th || 'không có'}`).join(' | ')); }
    }
    t.lay('scr.quit&&scr.quit()'); await t.nhip(700);
  }
  // xác nhận: con bị báo thì diễn lại, một lượt máy đứng yên cả sáu lần và ba lượt mỗi lượt riêng một kiểu máy. Lỗi theo máy thật thì diễn riêng kiểu đó vẫn lộ; món nào đứng yên cũng lệch, hoặc chỉ lệch khi diễn nhiều lần nối nhau (dây mềm, đá rơi trôi pha) thì không phải do máy
  if (hong && !process.env.NEN && !MOT) { const cp = require('child_process'), ai = [...new Set(bao.map(b => b.id))].join(','), chay = e => new Promise(r => cp.execFile(process.execPath, [__filename, 0, 1, ai], { env: { ...process.env, ...e }, maxBuffer: 1e8 }, (_, o) => r(String(o)))), KQ = [];
    for (const e of [[{ NEN: '1' }, { MOT: '0' }], [{ MOT: '1' }, { MOT: '2' }]]) KQ.push(...await Promise.all(e.map(chay))); if (KQ.some(o => !/^xong \d+ cảnh/m.test(o))) { console.log('xác nhận không chạy hết'); process.exit(1); }
    const co = (o, b) => { const dau = `THEO MÁY ${b.id}${b.evo} ${b.k} `, d = o.split('\n').find(x => x.startsWith(dau)); return d ? d.slice(dau.length).split(' | ').map(x => x.split(' ').slice(0, 2).join(' ')) : []; };
    for (const b of bao) { const yen = co(KQ[0], b), con = [...new Set(KQ.slice(1).flatMap(o => co(o, b)))].filter(n => !yen.includes(n)); if (!con.length) hong--; console.log(con.length ? 'HỎNG THẬT' : 'không do máy:', b.id + b.evo, b.k, con.join(', ')); } }
  console.log('xong', so, 'cảnh, lệch theo máy', hong); process.exit(hong || doi ? 1 : 0);
})().catch(e => { console.log('ĐỔ', e.stack.slice(0, 900)); process.exit(1); });
