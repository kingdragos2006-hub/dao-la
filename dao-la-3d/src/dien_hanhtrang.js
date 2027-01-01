// ===== 13 cảnh dùng vật phẩm Hành trang trên sân: 8 quà quê + 5 bảo vật làng =====
// Luật của file này: đồ giống đồ thật (lưới: models/hanhtrang_that.mjs, ảnh tham khảo ghi trong TRANG-THAI.md), dùng đúng như ngoài đời:
// quà thì bày lên chõng rồi đưa tới miệng mà ăn; bảo vật thì có người làng cầm, gõ, rót, quay, khiêng. Không cột sáng, không vòng sáng, không sao bay.
// Mọi vật đứng yên tại chỗ của nó, hướng theo sân và theo người dùng, KHÔNG hướng theo máy quay.
const dienHanhTrang = (() => {
  const { sin, cos, PI, atan2, hypot, min, max, floor } = Math, kep = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
  const mem = k => { k = kep(k); return k * k * (3 - 2 * k); }, doan = (k, a, b) => kep((k - a) / (b - a)); // doan: phần a..b của cả nhịp, đổi về 0..1
  const ngau = (a, b) => a + Math.random() * (b - a), A3 = v => v.isVector3 ? [v.x, v.y, v.z] : v, tron = (a, b, k) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * k);
  const cung = (a, b, k, cao = .6) => { const p = tron(a, b, k); p[1] += 4 * cao * k * (1 - k); return p; }; // đường vòng cung từ a tới b

  // ---- bày đồ ----
  const dat = (id, p, s = 1, yaw = 0) => { const m = vatDat(id); m.position.set(...p); m.rotation.y = yaw * RAD; m.cS = s; m.scale.setScalar(.001); return SAN.themVat(m); };
  const mKinh = {}; // thuỷ tinh: chỉ lọ và cốc dùng, thấy được đồ bên trong
  const kinh = (id, p, s, yaw) => { const mau = id === 'dc_cockinh' ? '#7fa8a0' : '#35524c', M = mKinh[mau] = mKinh[mau] || new THREE.MeshStandardMaterial({ color: mau, roughness: .05, metalness: 0, transparent: true, opacity: .2, depthWrite: false }); const m = dat(id, p, s, yaw); m.material = M; m.castShadow = m.receiveShadow = false; m.renderOrder = 3; return m; };
  const ray = (ms, ...ds) => tw(ms, k => { const e = max(.001, EASE.back(k)); for (const m of ds) m.scale.setScalar(m.cS * e); }, 'lin'); // mọc lên tại chỗ
  const cat = async (ms, ...ds) => { ds = ds.flat(); const s = ds.map(m => m.scale.clone()); await tw(ms, k => ds.forEach((m, i) => m.scale.copy(s[i]).multiplyScalar(max(.001, 1 - k))), 'in'); for (const m of ds) SAN.boVat(m); };
  const cum = (ms, O, ds, ra) => { const c = ds.map(m => [m, m.position.clone(), m.laTay || ra ? m.scale.clone() : v3(m.cS, m.cS, m.cS)]); return tw(ms, k => { const e = max(.001, ra ? 1 - k : EASE.back(k)); for (const [m, q, z] of c) { m.position.set(O[0] + (q.x - O[0]) * e, q.y * e, O[2] + (q.z - O[2]) * e); m.scale.copy(z).multiplyScalar(e); } }, ra ? 'in' : 'lin'); };
  const moc = (ms, O, ...ds) => cum(ms, O, ds), gom = async (ms, O, ...ds) => { ds = ds.flat(); await cum(ms, O, ds, 1); for (const m of ds) SAN.boVat(m); }; // cả cụm đồ dựng lên rồi thu về một gốc
  const de = (m, p) => m.position.set(p[0], p[1], p[2]);

  // ---- chỗ quanh một con thú ----
  const mat = c => [sin(c.yaw * RAD), cos(c.yaw * RAD)], beo = c => c.diem.beo * c.to;
  const truoc = (c, d, l = 0, y = 0) => { const [x, z] = mat(c), p = c.g.position, r = beo(c) + d; return [p.x + x * r + z * l, y, p.z + z * r - x * l]; }; // trước mặt con c, cách mép thân d, lệch ngang l
  const mieng = (c, d = .1, h = 0) => { const p = c.noi('mieng'), [x, z] = mat(c); return [p.x + x * d, p.y + h, p.z + z * d]; };
  const coTay = c => { try { return !['bon', 'ech', 'bay', 'chim'].includes(MEM.gan(c).dang); } catch (e) { return false; } }; // có hai tay thì bưng lên, bốn chân hay có cánh thì cúi xuống
  const phiaXa = c => c.side ? -1 : 1, buong = (c, h, ban) => coTay(c) && c.noi('mieng').y - h > ban + .04; // phiaXa: bên không che máy quay; buong: miệng đủ cao thì bưng đồ lên, thấp quá thì cúi xuống đồ đang đặt trên chõng
  const the = (c, ten, k, ms) => c.dong(tuThe(c, ten, k), ms), nghi = c => c.ve(260);
  const nhai = async (c, n = 2, mau) => { for (let i = 0; i < n; i++) { if (mau) vun(mieng(c, .08), mau, 3); await c.nhun(.93, 80); await c.nhun(1.03, 90); } c.nhun(1, 120); };
  const vun = (p, mau, n = 4, k = 'vien', o = {}) => { const H = SAN.hieu; for (let i = 0; i < n; i++) H._h(k, p[0] + ngau(-.06, .06), p[1], p[2] + ngau(-.06, .06), ngau(-.8, .8), ngau(.6, 1.9), ngau(-.8, .8), ngau(.05, .09) * (o.to || 1), mau[i % mau.length], { g: 8, l: .55, ...o }); };
  const hoi = (p, n = 2, to = .3, o = {}) => SAN.hieu.khoi2(p, n, { mau: '#f3eee4', mau2: '#ffffff', r: .1, to, len: .7, l: .9, ...o }); // hơi nóng
  // máy quay tới chỗ nhìn rõ cả mặt người dùng lẫn món đồ, tránh bạn đứng chắn; hết cảnh tự về đúng góc người chơi đang chọn
  // một con dùng đồ: thử vài chỗ đặt khung, lấy chỗ mà các con khác đứng gần máy choán ít bề ngang nhất, để món đồ với mặt người dùng là thứ nổi nhất
  const may = (nhin, c, xa = 5, o = {}) => {
    const cam = SAN.cam, k = { nhin, xa, goc: 0, cao: 17, bo: c ? [c] : [], ...o }; if (!c) return cam.canh(k, 380);
    const tl = cam.c.aspect || 1.5, q = v3(...nhin), xa0 = xa * kep(1.5 / tl, 1, 2), g0 = cam.gocTrong(q, xa0, c.side ? (c.i === 0 ? -30 : -40) : c.i === 2 ? 24 : 40, k.cao, [c]), F = Math.atan(Math.tan((cam.c.fov || 40) / 2 * RAD) * tl);
    let hay = [1e9, g0, 0]; for (const dg of [0, -12, 12]) for (const l of [0, .3, -.3, .55, -.55]) {
      const g = g0 + dg, sg = sin(g * RAD), cg = cos(g * RAD); let gia = Math.abs(l) * .12 + Math.abs(dg) * .002;
      for (const b of SAN.cons) { if (b === c || !b.song) continue; const dx = b.g.position.x - q.x, dz = b.g.position.z - q.z, d = xa0 - (dx * sg + dz * cg), n = dx * cg - dz * sg - l, r = beo(b) * 1.15; if (d < -r || d > xa0 + 2.2) continue; const t = atan2(n, max(d, .2)), h = atan2(r, max(d, .2)); gia += max(0, min(F, t + h) - max(-F, t - h)) / (2 * F); }
      if (gia < hay[0] - 1e-4) hay = [gia, g, l]; }
    const [, g, l] = hay; return cam.canh({ ...k, nhin: [q.x + cos(g * RAD) * l, q.y, q.z - sin(g * RAD) * l], goc: g, tranh: 0 }, 380);
  };
  // mép thân phía trước của con c, đo trên lưới thật (con có mõm dài thì beo không đủ), để người và đồ không đứng lẫn vào thân
  const mepTruoc = c => { const [x, z] = mat(c), p = c.g.position, P = than26(c).P; let m = beo(c); for (let i = 0; i < P.length; i += 3) { const a = P[i] - p.x, b = P[i + 2] - p.z; if (P[i + 1] < 2 && Math.abs(a * z - b * x) < .55) m = max(m, a * x + b * z); } return m; };
  const giuaDoi = ds => { const p = v3(); for (const c of ds) p.add(c.g.position); return p.multiplyScalar(1 / max(1, ds.length)); };

  // ---- người làng ----
  // tay rời quay quanh vai: lúc nào cũng vươn đúng tới điểm q đang cầm
  const TAY_DAI = .47, vV = v3(), voiTay = (ng, tay, q) => { ng.updateMatrixWorld(); vV.set(-.17, .84, 0); ng.localToWorld(vV); tay.position.copy(vV); tay.lookAt(q[0], q[1], q[2]); const s = ng.scale.x, d = hypot(q[0] - vV.x, q[1] - vV.y, q[2] - vV.z) / (TAY_DAI * s); tay.scale.set(s, s, s * kep(d, .75, 1.6)); };
  const quay = (p, q) => atan2(q[0] - p[0], q[2] - p[2]) / RAD; // góc để đứng ở p nhìn về q
  const nguoi = (id, tayId, p, q, s = 1) => { const n = dat(id, p, s, quay(p, q)), t = dat(tayId, [p[0], .8 * s, p[2]], s); t.laTay = 1; n.scale.setScalar(s); return [n, t]; };
  // đồ cán dài cầm ở tay h, đầu đồ chĩa về q (lưới có đầu ở +Z)
  const chiaVe = (m, h, q) => { de(m, h); m.lookAt(q[0], q[1], q[2]); };
  // người đi bộ: hai dáng bước thay nhau
  const diBo = ([id1, id2], p, s, yaw) => { const a = dat(id1, p, s, yaw), b = dat(id2, p, s, yaw); b.visible = false; return { a, b, ds: [a, b], toi(q, t) { const d = floor(t / 150) % 2, y = .035 * Math.abs(sin(t / 150 * PI)); a.visible = !d; b.visible = !!d; de(a, [q[0], y, q[2]]); de(b, [q[0], y, q[2]]); } }; };
  const nhipDi = (ms, f) => { let t0 = 0; return tw(ms, k => { t0 = k * ms; f(k, t0); }, 'lin'); };

  // =========================================================================
  // 8 QUÀ QUÊ
  // =========================================================================

  // 1. Khoai lùi tro: bới đống tro còn hồng, củ khoai lăn ra, bẻ đôi bốc hơi, thổi phù phù rồi ăn
  async function q_khoai(S, H, ds) {
    const t = ds[0]; if (!t) return; const pB = truoc(t, .95, .1), pK = truoc(t, .42), yaw = t.yaw + 90;
    const tro = dat('dc_dongtro', pB, .78, t.yaw), cu = dat('dc_khoai', [pB[0], .05, pB[2]], .62, yaw), n1 = dat('dc_khoainua', pK, .62, yaw), n2 = dat('dc_khoainua', pK, .62, yaw + 180);
    may([pK[0], .55, pK[2]], t, 3.9); await ray(260, tro); H.khoi2([pB[0], .4, pB[2]], 2, { to: .5, r: .2, len: .8 }); cu.scale.setScalar(cu.cS);
    the(t, 'cui', 1, 170); await wait(150);
    for (let i = 0; i < 2; i++) { vun([pB[0], .3, pB[2]], ['#a9a29b', '#8a837d', '#ff7a2c'], 6); H.khoi2([pB[0], .25, pB[2]], 2, { mau: '#8f8882', mau2: '#c9c3bc', r: .25, to: .5, len: .5 }); t.nhun(.95, 70); await wait(90); t.nhun(1, 90); await wait(80); }
    S.am('card'); const a = [pB[0], .12, pB[2]], b = [pK[0], .02, pK[2]]; await tw(300, k => { de(cu, cung(a, b, k, .32)); cu.rotation.x = -k * 2 * PI; }, 'out'); vun([b[0], .1, b[2]], ['#8a837d', '#a9a29b'], 5); // lăn khỏi tro
    nghi(t); await wait(90); S.boVat(cu); n1.scale.setScalar(.62); n2.scale.setScalar(.62); const [fx, fz] = [sin((yaw + 90) * RAD), cos((yaw + 90) * RAD)], h = .18; vun([b[0], .3, b[2]], ['#f4ad2e', '#ffcf5c', '#6b3a2a'], 7); S.am('hit');
    await tw(240, k => { for (const [m, s] of [[n1, -1], [n2, 1]]) { de(m, [b[0] + fx * s * (.05 + k * .2), b[1] + h * k, b[2] + fz * s * (.05 + k * .2)]); m.rotation.z = k * .35; } }, 'out'); hoi([b[0], .5, b[2]], 5, .45);
    the(t, 'phun', .7, 120); const m0 = mieng(t, .15), [mx, mz] = mat(t); for (let i = 0; i < 2; i++) { for (let j = 0; j < 3; j++) HX.mot({ p: m0, v: [mx * ngau(1, 1.7), ngau(-.7, -.2), mz * ngau(1, 1.7)], keo: .25, roi: -.2, mau: '#ffffff', co: .12, co2: .42, song: 380, oi: 'may', mo: .35 }); hoi([b[0] + mx * .2, .5, b[2] + mz * .2], 1, .3); await wait(150); } // thổi cho nguội
    the(t, 'cui', .5, 150); const p1 = A3(n1.position.clone()), q1 = mieng(t, .2, -.14), r0 = n1.rotation.y; let r1 = atan2(mz, -mx); r1 = r0 + Math.atan2(sin(r1 - r0), cos(r1 - r0)); // mặt ruột vàng quay vào miệng
    await tw(260, k => { de(n1, cung(p1, q1, k, .1)); n1.rotation.y = r0 + (r1 - r0) * k; }); for (let i = 0; i < 2; i++) { vun(mieng(t, .14), ['#f4ad2e', '#ffcf5c'], 4); S.am('hit'); const s0 = n1.scale.x; await Promise.all([t.nhun(.93, 90), tw(90, k => n1.scale.setScalar(s0 * (1 - .34 * k)))]); await t.nhun(1.03, 90); }
    S.am('heal'); hoi(mieng(t, .15, .1), 2, .28); t.nhun(1, 160); nghi(t); await cat(200, [tro, n1, n2]);
  }

  // 2. Chè đậu ván: bát chè đặc trên chõng, cắm thìa đứng thẳng không đổ, rồi múc ăn
  async function q_che(S, H, ds) {
    const t = ds[0]; if (!t) return; const pC = truoc(t, .48), co = .4, yB = .535 * .42, tay = buong(t, .3, yB);
    const chong = dat('dc_chongtre', pC, .42, t.yaw), bat = dat('dc_che', [pC[0], yB, pC[2]], co), thia = dat('dc_thiasu', [pC[0], 1.3, pC[2]], .5, t.yaw + 180);
    may([pC[0], .5, pC[2]], t, 3.7); await ray(260, chong, bat); const day = [pC[0], yB + .1, pC[2]]; thia.scale.setScalar(.5);
    await tw(200, k => de(thia, [day[0], 1.15 + (day[1] - 1.15) * k, day[2]]), 'in'); S.am('card'); vun([day[0], yB + .22, day[2]], ['#a9742f', '#c98d3e'], 3, 'giot'); bat.scale.set(co * 1.05, co * .93, co * 1.05); // cắm phập xuống
    await tw(460, k => { const e = (1 - k); thia.rotation.z = sin(k * 22) * .13 * e; bat.scale.set(co * (1 + .05 * e), co * (1 - .07 * e), co * (1 + .05 * e)); }, 'lin'); await wait(160); // rung rồi đứng im: chè sánh giữ thìa
    const len = tay ? .0 : -.02, q = tay ? mieng(t, .36, -.34) : [pC[0], yB, pC[2]]; the(t, tay ? 'bo' : 'cui', tay ? .8 : .5, 180); const b0 = [pC[0], yB, pC[2]]; await tw(240, k => { const p = cung(b0, q, k, .06); de(bat, p); de(thia, [p[0], p[1] + .1, p[2]]); });
    const sh = H._m('con', '#a9742f'); for (let i = 0; i < 2; i++) { const m = mieng(t, .1), goc = [q[0], q[1] + .1, q[2]]; await tw(190, k => { const p = cung(goc, [m[0], m[1] - .05, m[2]], k, .05); de(thia, p); thia.rotation.x = -.9 * k; H._dai(sh, [p[0], p[1] + .02, p[2]], [q[0], q[1] + .2, q[2]], .025 * (1 - k * .7)); }); S.am('hit'); await t.nhun(.94, 80); t.nhun(1.02, 100); if (i < 1) await tw(150, k => { de(thia, cung([m[0], m[1] - .05, m[2]], goc, k, .05)); thia.rotation.x = -.9 * (1 - k); H._dai(sh, goc, goc, .001); }); }
    H._bo(sh); S.am('shield'); t.nhun(1, 200); nghi(t); await wait(80); await cat(200, [chong, bat, thia]);
  }

  // 3. Ô mai gừng: mở nắp lọ thuỷ tinh, nhón một quả, ngậm, cay nhăn mũi rồi bừng lên
  async function q_omai(S, H, ds) {
    const t = ds[0]; if (!t) return; const bx = phiaXa(t), pC = truoc(t, .42, .3 * bx), y = .535 * .42, co = .56, [mx, mz] = mat(t);
    const chong = dat('dc_chongtre', pC, .46, t.yaw), L = [pC[0] + mz * .16 * bx, y, pC[2] - mx * .16 * bx], lo = dat('dc_omai', L, co, 12), vo = kinh('dc_lokinh', L, co), nap = kinh('dc_napkinh', [L[0], y + .92 * co, L[2]], co), qua = dat('dc_omaivien', [L[0], y + .74 * co, L[2]], .62, 30);
    may([pC[0], .5, pC[2]], t, 3.7); await ray(260, chong, lo, vo, nap); the(t, 'day', .35, 180);
    const n0 = A3(nap.position.clone()), n1 = [pC[0] - mz * .24 * bx, y + .01, pC[2] + mx * .24 * bx]; S.am('card'); await tw(300, k => { de(nap, cung(n0, n1, k, .22)); nap.rotation.z = -.5 * sin(k * PI); }); // nắp đặt xuống chõng, bên cạnh lọ
    qua.scale.setScalar(.62); const q0 = A3(qua.position.clone()), q1 = mieng(t, .08); await tw(320, k => { de(qua, cung(q0, q1, k, .28)); if (k > .85) qua.scale.setScalar(.62 * max(.001, (1 - k) / .15)); }, 'io'); vun(q1, ['#ecd9ae', '#e8b648'], 5); S.am('hit'); S.boVat(qua);
    t.nham(1); await nhai(t, 2); the(t, 'thup', .7, 110); t.nhuom('#d8402a', .26, 260); for (let i = 0; i < 4; i++) { await t.nhun(i % 2 ? 1.03 : .96, 55); } // cay dồn lên mũi, rúm người
    t.nham(0); the(t, 'hu', 1, 130); S.am('up'); const m = mieng(t, .12, .05); for (const s of [1, -1]) for (let i = 0; i < 3; i++) HX.mot({ p: [m[0] + mz * .06 * s, m[1], m[2] - mx * .06 * s], v: [mx * 1.1 + mz * s * ngau(.5, .9), ngau(.2, .6), mz * 1.1 - mx * s * ngau(.5, .9)], keo: .2, roi: -.3, mau: '#fff3e2', co: .1, co2: .44, song: 520, oi: 'may', mo: .4 }); // phì hơi ra hai bên mũi
    t.nhuom(null, 0, 420); await t.nhun(1.08, 110); t.nhun(1, 200); await wait(150); nghi(t); await cat(200, [chong, lo, vo, nap]);
  }

  // 4. Bánh đa ớt: nướng trên bếp than, lật mặt cho phồng giòn, cắn rắc một miếng
  async function q_ot(S, H, ds) {
    const t = ds[0]; if (!t) return; const pB = truoc(t, .5, .62 * phiaXa(t)), [mx, mz] = mat(t), y = .62, co = .62;
    const bep = dat('dc_bepthan', pB, .78, t.yaw), banh = dat('dc_banhda', [pB[0], y, pB[2]], co), can = dat('dc_banhdacan', [pB[0], y, pB[2]], co); banh.rotation.set(-PI / 2, 0, 0);
    may([pB[0], .65, pB[2]], t, 4.1); await ray(260, bep, banh); H.khoi2([pB[0], y, pB[2]], 2, { to: .35, r: .25, len: .8 }); vun([pB[0], .5, pB[2]], ['#ff8a2c', '#ffb54a'], 4, 'vien', { g: 1.5, to: .6, sang: .8 });
    await tw(260, k => { banh.position.y = y + sin(k * 26) * .01; }, 'lin'); S.am('card'); await tw(280, k => { banh.position.y = y + .42 * sin(k * PI); banh.rotation.x = -PI / 2 + PI * mem(k); }, 'lin'); // lật mặt
    vun([pB[0], .5, pB[2]], ['#ff8a2c', '#8a837d'], 4, 'vien', { g: 1.5, to: .6 }); H.khoi2([pB[0], y, pB[2]], 2, { to: .35, r: .25, len: .8 }); await wait(160);
    the(t, coTay(t) ? 'bo' : 'cui', .35, 160); const r1 = atan2(mz, -mx), q1 = mieng(t, .62 * co * .9); q1[1] = max(q1[1], .64 * co); const p0 = [pB[0], y, pB[2]], Q0 = banh.quaternion.clone(), Q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, r1, -36 * RAD)); // cầm dựng bánh, mép quay vào miệng
    await tw(260, k => { de(banh, cung(p0, q1, k, .08)); banh.quaternion.slerpQuaternions(Q0, Q1, k); }); can.quaternion.copy(Q1); de(can, q1); can.scale.setScalar(co); S.boVat(banh); S.am('big'); S.cam.rung(.07); vun(mieng(t, .1), ['#d9a557', '#a8682e', '#f3e3bb'], 9, 'manh', { to: 1.3 }); vun(mieng(t, .1), ['#c9281c', '#2a2124'], 6, 'vien', { to: .6 }); // rắc!
    const V = [0, 1, 2, 3, 4].map(i => { const m = dat('dc_banhdavun', mieng(t, .1), ngau(.5, .8)); m.scale.setScalar(m.cS); m.vt = [mx * ngau(.2, 1.3) + mz * ngau(-1, 1), ngau(1.2, 2.5), mz * ngau(.2, 1.3) - mx * ngau(-1, 1)]; m.p0 = A3(m.position.clone()); return m; });
    const bay = tw(520, k => { const s = k * .52; for (const m of V) { de(m, [m.p0[0] + m.vt[0] * s, max(.03, m.p0[1] + m.vt[1] * s - 5 * s * s), m.p0[2] + m.vt[2] * s]); if (m.position.y > .04) m.rotation.set(m.vt[0] * s * 6, 0, m.vt[1] * s * 6); } }, 'lin');
    await nhai(t, 1); t.nhuom('#d8402a', .24, 200); the(t, 'hu', 1, 130); S.am('up'); for (let i = 0; i < 5; i++) HX.mot({ p: mieng(t, .15), v: [mx * ngau(1.4, 2.4), ngau(.1, .7), mz * ngau(1.4, 2.4)], keo: .18, roi: -.3, mau: i % 2 ? '#ffe4cf' : '#fffaf2', co: .12, co2: .55, song: 560, oi: 'may', mo: .45 }); // hà hơi cay
    await Promise.all([bay, t.nhun(1.08, 120)]); t.nhun(1, 200); t.nhuom(null, 0, 380); nghi(t); await cat(200, [bep, can, ...V]);
  }

  // 5. Nước vối đá: một ca to, chuyền tay nhau uống, mỗi bạn một ngụm, nước vơi dần
  async function q_voi(S, H, ds) {
    ds = ds.filter(c => c.song); if (!ds.length) return; ds = [...ds].sort((a, b) => a.g.position.z - b.g.position.z); const co = .6, g = giuaDoi(ds);
    const pC = [g.x + .95, 0, ds[0].g.position.z + .2], y = .535 * .56, chong = dat('dc_chongtre', pC, .56, 90), ca = new THREE.Group(), nuoc = vatDat('dc_nuocvoi'), coc = kinh('dc_cockinh', [0, 0, 0], 1); coc.scale.setScalar(1); ca.add(nuoc); ca.cS = co; ca.scale.setScalar(.001); SAN.themVat(ca); S.vatTam && S.vatTam.delete(coc); ca.add(coc); de(ca, [pC[0], y, pC[2]]);
    may([g.x + .5 * ds[0].s, .6, g.z], null, 7, { goc: 24 * ds[0].s }); await ray(260, chong, ca); let p = [pC[0], y, pC[2]], muc = 1;
    for (let i = 0; i < ds.length; i++) {
      const c = ds[i], [mx, mz] = mat(c), tay = coTay(c); the(c, tay ? 'bo' : 'cui', .4, 170); await wait(i ? 60 : 120); const r = co * .42, q = mieng(c, r + .06, -.62 * co); q[1] = max(.02, q[1]); // mép ca kề miệng
      await tw(230, k => { de(ca, cung(p, q, k, .2)); }); S.am('card'); const truc = v3(-mz, 0, mx), Q = new THREE.Quaternion(), n0 = muc, n1 = muc - .68 / ds.length, c0 = v3(...q);
      await tw(260, k => { const a = sin(min(1, k * 1.6) * PI / 2) * (k > .8 ? (1 - k) / .2 : 1) * .62; Q.setFromAxisAngle(truc, -a); ca.quaternion.copy(Q); de(ca, [c0.x, c0.y + a * .1, c0.z]); muc = n0 + (n1 - n0) * k; nuoc.scale.set(1 - (1 - muc) * .12, muc, 1 - (1 - muc) * .12); }, 'lin');
      c.nhun(.95, 80).then(() => c.nhun(1.05, 110)).then(() => c.nhun(1, 160)); vun(mieng(c, .1, -.05), ['#c9bd4c', '#eaf7f7'], 4, 'giot'); S.am('heal'); vun([c.g.position.x, c.diem.cao * c.to * .8, c.g.position.z], ['#8fd0e6', '#dff6ff'], 5, 'giot', { l: .7 }); nghi(c); p = q; // mát: mồ hôi, bụi bẩn rơi xuống
    }
    ca.quaternion.identity(); const e = [p[0] + .5, .0, p[2] + .25]; await tw(190, k => de(ca, cung(p, e, k, .15)), 'in'); await cat(180, [chong, ca]);
  }

  // 6. Kẹo mạch nha: bạn gần nhất ném cục kẹo que dính vào địch, kẹo chảy xuống chân, giằng mãi không ra
  async function q_nha(S, H, ds) {
    const t = ds[0]; if (!t) return; const a = S.cons.filter(c => c.side !== t.side && c.song).sort((x, y) => x.g.position.distanceTo(t.g.position) - y.g.position.distanceTo(t.g.position))[0];
    const p0 = a ? truoc(a, .12, 0, a.diem.cao * a.to * .5 + .2) : [t.g.position.x - t.s * 3, .8, t.g.position.z], keo = dat('dc_machnha', p0, .62, t.yaw + 180); may([t.g.position.x + t.s * 1.3, .75, t.g.position.z - .1], null, 7.6, { goc: 20 * t.s });
    if (a) the(a, 'ngua', .8, 200); await ray(240, keo); const so1 = H._m('con', '#f6b93c'); await tw(260, k => { H._dai(so1, [p0[0], p0[1] - .1, p0[2]], [p0[0], p0[1] - .1 - .3 * k, p0[2]], .03 * (1 - k * .5)); }, 'lin'); H._bo(so1); // kẹo kéo sợi
    if (a) the(a, 'nem', 1, 120); S.am('card'); const r = beo(t), [mx, mz] = mat(t), tc = A3(t.noi('tam')), q = [tc[0] + mx * r * .9, tc[1], tc[2] + mz * r * .9]; await tw(330, k => { de(keo, cung(p0, q, k, .9)); keo.rotation.x = -k * 2 * PI; }, 'lin'); keo.rotation.x = -PI / 2; keo.rotation.order = 'YXZ'; // que chĩa ra ngoài
    S.am('hit'); S.cam.rung(.05); vun(q, ['#d98a1c', '#f6b93c'], 7, 'giot', { to: 1.2 }); t.nhun(.88, 90).then(() => t.nhun(1, 200)); if (a) nghi(a);
    const pC = A3(t.noi('chan')), vung = dat('dc_keodinh', [pC[0], .01, pC[2]], max(.9, r * 1.45)); vung.scale.setScalar(.001); await tw(300, k => { const e = EASE.out(k) * vung.cS; vung.scale.set(e, e * max(.05, k), e); });
    const so = [0, 1, 2, 3].map(() => H._m('con', '#f0a832')), nut = [-1, -.35, .35, 1].map(l => [pC[0] + mx * r * 1.05 + mz * l * r * .75, .07, pC[2] + mz * r * 1.05 - mx * l * r * .75]), noiSo = () => { const u = t.noi([0, 0, 0]), lx = u.x - pC[0], lz = u.z - pC[2]; so.forEach((m, i) => { const l = [-1, -.35, .35, 1][i]; H._dai(m, nut[i], [q[0] + lx + mz * l * r * .45, t.noi('tam').y * (.75 + .2 * (i % 2)), q[2] + lz - mx * l * r * .45], .032); }); de(keo, [q[0] + lx, q[1], q[2] + lz]); };
    for (let i = 0; i < 2; i++) { const L = t.lat.position, x0 = L.x, z0 = L.z; the(t, 'ngua', .9, 200); await tw(220, k => { L.z = z0 - .24 * k; noiSo(); }, 'out'); S.am('hit'); await tw(190, k => { L.z = z0 - .24 * (1 - k) + .07 * sin(k * PI); noiSo(); }, 'in'); t.nhun(.92, 70).then(() => t.nhun(1, 150)); L.x = x0; L.z = z0; } // giằng ra, kẹo kéo về
    nghi(t); H._bo(so); await cat(220, [keo, vung]);
  }

  // 7. Bỏng gạo nổ: quay lò trên lửa, bạn bè bịt tai, mở nắp vào miệng bao, bỏng phun trắng sân địch
  async function q_bong(S, H, ds) {
    ds = ds.filter(c => c.song); const ta = S.cons.filter(c => c.song && ds.length && c.side !== ds[0].side), [tx, tz] = tamSan(), d = ds.length && !ds[0].side ? 1 : -1; // -1: đội bên trái bắn sang phải, 1: ngược lại
    const s = .84, x = v => tx - d * v, z0 = tz + .15, y = .86 * s, yaw = d < 0 ? 90 : -90; // v dương là về phía địch
    const gia = dat('dc_gialo', [x(-.35), 0, z0], s, yaw), lo = dat('dc_ongbong', [x(-.35), y, z0], s, yaw), nap = dat('dc_naplo', [x(-.35 + .63 * s), y, z0], s, yaw), pN = [x(-1.3), 0, z0 + .62], [ong, tay] = nguoi('dc_ongtu', 'dc_taytu', pN, [x(-1.0), 0, z0], .95), bao = dat('dc_baobong', [x(1.5), y, z0], .6, yaw);
    lo.rotation.order = nap.rotation.order = 'YXZ'; const tq = a => [x(-.35 - .98 * s), y + sin(a) * .25 * s, z0 + cos(a) * .25 * s * -d]; // chỗ tay quay
    may([x(.25), .6, z0], null, 7.6, { goc: 0, cao: 20 }); voiTay(ong, tay, tq(0)); await moc(280, [x(-.35), 0, z0], gia, lo, nap, ong, tay);
    for (const c of ta) the(c, 'thup', .9, 300); let lua = 0; const VQ = 2.5; await tw(950, k => { const a = mem(k) * VQ * 2 * PI; lo.rotation.z = a; voiTay(ong, tay, tq(a)); if (k * 9 > lua) { lua++; H.luaLen([x(-.35), .2 * s, z0], 2, { r: .12, to: .42, len: .55 }); } }, 'lin'); // quay đều trên lửa
    bao.rotation.order = 'YXZ'; bao.rotation.x = .16; bao.scale.set(.6, .25, .6); const b0 = [x(1.3), y, z0], b1 = [x(-.35 + .6 * s), y, z0]; S.am('card'); await tw(240, k => de(bao, tron(b0, b1, k))); S.boVat(nap); for (const c of ta) { c.nham(1); } await wait(170); // chụp bao vào miệng lò, nín thở
    S.am('big'); S.cam.rung(.2); const duoi = [x(-.35 + .6 * s + 1.2), y - .2, z0], huong = -d, so = 72, im = new THREE.InstancedMesh(hinhLuoi('dc_hatbong'), vatDat.m, so); im.frustumCulled = false; im.castShadow = false; SAN.themVat(im);
    H.khoi2(duoi, 6, { mau: '#ffffff', mau2: '#e9e4da', r: .4, to: .95, len: 1.2, l: 1 }); H.khoi2([b1[0], y + .2, z0], 4, { mau: '#ffffff', mau2: '#ded8cc', r: .2, to: .7, len: 1 }); ong.rotation.x = -.16;
    const hat = Array.from({ length: so }, (_, i) => { const e = ds[i % max(1, ds.length)], q = e ? e.g.position : v3(x(2.4), 0, z0), T = ngau(.42, .72), X = q.x + ngau(-.75, .55) * huong, Z = q.z + ngau(-.75, .75), G = 9; return { t0: ngau(0, .16), v: [(X - duoi[0]) / T, G * T / 2 - duoi[1] / T * .9, (Z - duoi[2]) / T], T, G, r: [ngau(-9, 9), ngau(-9, 9)], s: ngau(.55, 1), nay: ngau(.7, 1.5) }; }), M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), E4 = new THREE.Euler(), P4 = v3(), S4 = v3();
    let trung = 0; const DAI = 1.25; await tw(DAI * 1000, k => {
      const t = k * DAI, e = EASE.back(min(1, t / .14)), xep = 1 - mem(doan(t, .45, .9)) * .6; bao.scale.set(.6 * (.8 + .2 * e), .6 * (.35 + .65 * e) * xep, .6); // bao phồng căng rồi xẹp
      hat.forEach((h, i) => { let u = t - h.t0, kk = h.s; if (u < 0) { kk = .0001; u = 0; } const a = min(u, h.T * 1.04), y0 = duoi[1] + h.v[1] * a - h.G * a * a / 2; P4.set(duoi[0] + h.v[0] * a, max(.05, y0), duoi[2] + h.v[2] * a); if (u > a) { const w = min(u - a, 2 * h.nay / h.G); P4.y = .05 + h.nay * w - h.G * w * w / 2; P4.x += h.v[0] * .16 * w; P4.z += h.v[2] * .16 * w; } const l = min(u, h.T + .25); E4.set(h.r[0] * l, h.r[1] * l, 0); M4.compose(P4, Q4.setFromEuler(E4), S4.setScalar(kk * (1 - doan(t, DAI - .2, DAI)) + .0001)); im.setMatrixAt(i, M4); }); im.instanceMatrix.needsUpdate = true;
      if (!trung && t > .5) { trung = 1; S.am('hit'); for (const c of ds) { c.nham(1); c.nhun(.86, 90).then(() => c.nhun(1, 220)); the(c, 'thup', .6, 120); } }
    }, 'lin');
    for (const c of [...ta, ...ds]) { c.nham(0); nghi(c); } S.boVat(im); await gom(200, [x(-.35), 0, z0], gia, lo, ong, tay, bao);
  }

  // 8. Cháo hành: bà cụ ngồi cạnh, múc từng thìa cháo nóng đút cho bạn đang gục
  async function q_chao(S, H, ds) {
    const t = ds[0]; if (!t) return; const m0 = mieng(t, .05), pT = A3(t.noi('chan')), vx = m0[0] - pT[0], vz = m0[2] - pT[2], l = hypot(vx, vz) || 1, [ux, uz] = l > .25 ? [vx / l, vz / l] : mat(t); // ngồi phía đầu bạn
    const ngang = t.s * .62, pB = [m0[0] + ux * .25 + ngang * .45, 0, m0[2] - .62], pC = [pB[0] + ngang, 0, pB[2] + .42], yB = .535 * .5, chong = dat('dc_chongtre', pC, .5, 90), bat = dat('dc_chaohanh', [pC[0], yB, pC[2]], .46), thia = dat('dc_thiasu', [pC[0], yB + .1, pC[2]], .46), [ba, tay] = nguoi('dc_bacu', 'dc_taybacu', pB, m0, .95); ba.rotation.order = 'YXZ'; ba.rotation.x = .2; 
    may([m0[0] + t.s * .2, .6, m0[2]], t, 4, { cao: 32 }); const g = [pC[0], yB + .1, pC[2]], canTay = () => { const c = v3(0, .58, 0).applyEuler(thia.rotation).multiplyScalar(.46).add(thia.position); voiTay(ba, tay, A3(c)); }; canTay(); await moc(280, pB, chong, bat, ba, thia, tay); hoi([pC[0], yB + .3, pC[2]], 3, .32);
    for (let i = 0; i < 2; i++) {
      const m = mieng(t, .1); await tw(150, k => { thia.rotation.x = .5 * sin(k * PI); canTay(); }); hoi([pC[0], yB + .3, pC[2]], 1, .28); const nc = H._m('vien', '#f4ecd6'); // múc
      await tw(360, k => { const p = cung(g, [m[0], m[1] + .02, m[2]], k, .22); de(thia, p); thia.rotation.set(-.9 * k * .6, quay(p, [pB[0], 0, pB[2]]) * RAD * k, 0); nc.x = p[0]; nc.y = p[1] + .06; nc.z = p[2]; nc.a = nc.c = .05; nc.b = .035; canTay(); }); S.am('card'); H._bo(nc);
      hoi(m, 1, .2); t.un.toi.value = .55 * (1 - (i + 1) * .3); if (t.lat) { const L = t.lat.position, y0 = L.y; tw(200, k => { L.y = y0 + .05 * sin(k * PI); }); } await wait(100); if (i < 1) await tw(260, k => { const p = cung([m[0], m[1] + .02, m[2]], g, k, .18); de(thia, p); thia.rotation.set(-.54 * (1 - k), thia.rotation.y * (1 - k), 0); canTay(); });
    }
    t.nham(0); S.am('heal'); hoi(mieng(t, .1, .1), 2, .28); await wait(140); await gom(200, pB, chong, bat, thia, ba, tay); // mở mắt; đứng dậy là việc của sự kiện hồi sinh ngay sau
  }

  // =========================================================================
  // 5 BẢO VẬT LÀNG
  // =========================================================================
  const reo = (ds, k = 1.07) => ds.forEach((c, i) => wait(i * 45).then(() => c.song && c.nhun(.93, 70).then(() => c.nhun(k, 90)).then(() => c.nhun(1, 170))));

  // 9. Mõ cá gỗ: treo dưới mái hiên đình, ông từ cầm dùi gõ ba tiếng vào bụng cá
  async function b_mo(S, H, ds) {
    const [tx, tz] = tamSan(), s = .86, O = [tx - .15, 0, tz - 1.9], hT = 1.98 * s, gia = dat('dc_giatreo', O, s, 14), ca = dat('dc_moca', [O[0], hT, O[2]], s, 14); ca.rotation.order = 'YXZ'; const goc = (x, y, z) => { const c = cos(14 * RAD), n = sin(14 * RAD); return [O[0] + (x * c + z * n) * s, hT + y * s, O[2] + (-x * n + z * c) * s]; };
    const dich = goc(-.25, -1.05, .24), pN = goc(-1.1, 0, .92); pN[1] = 0; const [ong, tay] = nguoi('dc_ongtu', 'dc_taytu', pN, [dich[0] + .5, 0, dich[2]], 1.0), dui = dat('dc_duigo', dich, .72);
    const vg = k => { const h = [dich[0] - .38 - .1 * k, dich[1] + .05 + .22 * k, dich[2] + .26 + .14 * k], q = [dich[0] - .04 * k, dich[1] + .34 * k, dich[2] + .16 * k]; chiaVe(dui, h, q); voiTay(ong, tay, h); }; // k: vung lên 1, chạm 0
    may([O[0] - .3, 1, O[2] + .7], null, 7.6, { goc: 12, cao: 15 }); vg(1); await moc(300, O, gia, ca, ong, dui, tay);
    let lac = 0, van = 0, chay = 1; const du = (async () => { while (chay) await tw(400, (k => { let c = 0; return e => { const dt = (e - c) * .4; c = e; van += (-lac * 60 - van * 2.2) * dt; lac += van * dt; ca.rotation.x = lac; }; })(), 'lin'); })(); // mõ đu đưa trên dây như quả lắc
    for (let i = 0; i < 3; i++) { await tw(i ? 130 : 200, k => vg(i ? k : 1), 'out'); await tw(85, k => vg(1 - k), 'in'); S.am('hit'); van -= .9; S.cam.rung(.03); vun([dich[0], dich[1], dich[2] + .05], ['#c9a45c', '#8a4a26'], 2, 'vien', { to: .5 }); reo(ds, 1.05 + i * .02); await wait(i < 2 ? 70 : 260); }
    S.am('up'); chay = 0; await du; await gom(200, O, gia, ca, ong, tay, dui);
  }

  // 10. Ấm chè đầu đình: chõng tre, bà cụ nhấc ấm đất rót ra chén hạt mít, mỗi bạn một chén
  async function b_am(S, H, ds) {
    ds = ds.filter(c => c.song); if (!ds.length) return; const g = giuaDoi(ds), h = ds[0].s, O = [g.x + h * 1.75, 0, g.z + .1], sC = .8, y = .535 * sC, chong = dat('dc_chongtre', O, sC, 90), n = ds.length;
    const cx = O[0] - h * .12, cho = ds.map((_, i) => [cx, y, O[2] + (i - (n - 1) / 2) * .36]), chen = cho.map(p => dat('dc_chenhat', p, .82)), tra = cho.map(p => dat('dc_nuoctra', [p[0], y + .05, p[2]], .82)), a0 = [O[0] + h * .1, y, O[2] - .72 * sC], am = dat('dc_amche', a0, .62, h > 0 ? 180 : 0);
    const pN = [O[0] + h * .82, 0, O[2] - .05], [ba, tay] = nguoi('dc_bacu', 'dc_taybacu', pN, [O[0], 0, O[2]], 1), D = -h, voi = r => { const c = cos(r), s = sin(r); return [(.715 * c + .535 * s * 1) * .62, (-.715 * s + .535 * c) * .62]; }; // vòi ấm chĩa về phía D; r: độ nghiêng
    const nam = () => { const q = v3(0, .94, 0).applyQuaternion(am.quaternion).multiplyScalar(.62).add(am.position); voiTay(ba, tay, A3(q)); };
    may([O[0] - h * .6, .6, O[2]], null, 6.6, { goc: 24 * h }); nam(); await moc(300, O, chong, am, ba, tay, ...chen);
    const dong = H._m('con', '#b9822c'); let p = a0; for (let i = 0; i < n; i++) {
      const c = cho[i], R = .62, [vx, vy] = voi(R), q = [c[0] - D * vx, c[1] + .36 - vy, c[2]]; await tw(i ? 150 : 260, k => { de(am, cung(p, q, k, i ? .03 : .16)); am.rotation.z = -R * (i ? .55 + .45 * k : k); nam(); }); S.am('card'); tra[i].scale.setScalar(.001);
      await tw(260, k => { const a = [c[0], c[1] + .36, c[2]], m = y + .05 + .075 * k; H._dai(dong, [a[0], a[1] + (m - a[1]) * doan(k, .78, 1), a[2]], [c[0], a[1] + (m - a[1]) * doan(k, 0, .2), c[2]], .018); tra[i].position.y = m; tra[i].scale.set(.82 * (.55 + .45 * k), .82, .82 * (.55 + .45 * k)); nam(); }, 'lin'); H._dai(dong, [0, -2, 0], [0, -2, 0], .001); hoi([c[0], y + .25, c[2]], 1, .2); am.rotation.z = -R * .55; p = q; // tia chè chảy từ vòi xuống chén
    }
    H._bo(dong); tw(240, k => { de(am, cung(p, a0, k, .08)); am.rotation.z = -.34 * (1 - k); nam(); }); for (const c of ds) the(c, coTay(c) ? 'bo' : 'cui', .8, 200); const q = ds.map(c => mieng(c, .16, -.15)); await tw(360, k => ds.forEach((c, i) => { const r = cung(cho[i], q[i], k, .3); de(chen[i], r); de(tra[i], [r[0], r[1] + .125, r[2]]); })); // mỗi bạn nâng một chén
    await tw(230, k => ds.forEach((c, i) => { const [mx, mz] = mat(c), a = .7 * sin(k * PI / 2); const Q = new THREE.Quaternion().setFromAxisAngle(v3(-mz, 0, mx), -a); chen[i].quaternion.copy(Q); tra[i].scale.multiplyScalar(k > .7 ? .8 : 1); })); S.am('heal'); ds.forEach(c => { hoi(mieng(c, .12, .08), 2, .24); c.nhun(.95, 90).then(() => c.nhun(1.05, 130)).then(() => c.nhun(1, 200)); nghi(c); }); await wait(200); await cat(200, [chong, am, ba, tay, ...chen, ...tra]);
  }

  // 11. Bó đuốc rước đêm: ba người rước đuốc đi hàng một tới trước mặt địch, khói lửa hắt vào mắt
  async function b_duoc(S, H, ds) {
    ds = ds.filter(c => c.song); if (!ds.length) return; const h = ds[0].s, s = .92, T = ds.map(c => { const q = truoc(c, mepTruoc(c) - beo(c) + 1.2); return { c, den: q, tu: [q[0] + h * 1.9, 0, q[2] - .1] }; }); S.toi(.38, 320); may([giuaDoi(ds).x + h * 1.3, .8, giuaDoi(ds).z], null, 8, { goc: h * 8, cao: 16 }); // địch quay mặt về phía h
    for (const o of T) { o.n = diBo(['dc_ruocduoc1', 'dc_ruocduoc2'], o.tu, s, quay(o.tu, o.den)); for (const m of o.n.ds) m.rotation.order = 'YXZ'; o.lua = [0, 1].map(() => H._m('lua', '#ffffff', .6)); }
    let tk = 0; const chay = (t, to = 1) => { const th = t > tk; if (th) tk = t + 130; for (const o of T) { const m = o.n.ds[0]; m.updateMatrixWorld(); const q = m.localToWorld(v3(0, 1.8, .32)); o.ngon = A3(q); o.lua.forEach((l, i) => { const e = to * (1 - i * .24) * (1 + .16 * sin(t / 47 + i * 2.1 + q.z)); l.x = q.x + sin(t / 90 + i * 2) * .03; l.y = q.y + .16 * e; l.z = q.z + cos(t / 80 + i) * .03; l.a = l.c = .3 * e; l.b = .46 * e; l.q.setFromEuler(new THREE.Euler(0, i * 1.1, sin(t / 110 + i) * .14)); }); if (th) H.khoi2([q.x, q.y + .5, q.z], 1, { mau: '#4a4040', mau2: '#8a7f78', r: .05, to: .34, len: 1 }); } }; // lửa liếm ở đầu bó, khói bay lên
    tw(240, k => chay(k * 240, max(.01, k)), 'lin'); await ray(240, ...T.flatMap(o => o.n.ds)); S.am('up'); tk = 0;
    const MS = 1050; await nhipDi(MS, (k, t) => { T.forEach((o, i) => { const e = mem(doan(k, i * .07, .86 + i * .07)); o.n.toi(tron(o.tu, o.den, e), e > 0 && e < 1 ? t : 0); }); chay(t); }); tk = 0; S.am('big');
    await tw(520, k => { const a = .4 * sin(min(1, k * 1.5) * PI / 2); for (const o of T) for (const m of o.n.ds) m.rotation.x = a; chay(k * 520, 1 + .5 * k); }, 'lin'); // chúc đuốc về phía địch
    for (const o of T) { const m = A3(o.c.noi('dinh')); H.khoi2([m[0] + h * .25, m[1] * .8, m[2]], 5, { mau: '#5a4f4b', mau2: '#a49a92', r: .35, to: .75, len: .35, l: 1.1 }); vun([m[0] + h * .4, m[1] * .8, m[2]], ['#ff8a2c', '#ffb54a'], 5, 'vien', { g: 1.2, to: .6, sang: .8 }); o.c.nham(1); the(o.c, 'ngua', .8, 130); o.c.nhun(.92, 90).then(() => o.c.nhun(1, 200)); } S.am('hit'); S.cam.rung(.06); // cay mắt, ngửa mặt tránh khói
    await tw(330, k => chay(k * 330, 1.5), 'lin'); for (const c of ds) { c.nham(0); nghi(c); } for (const o of T) H._bo(o.lua); await cat(220, T.flatMap(o => o.n.ds)); S.toi(0, 260);
  }

  // 12. Khánh đá: phiến đá treo trên giá sơn son, gõ nhẹ một tiếng vào núm giữa
  async function b_khanh(S, H, ds) {
    const [tx, tz] = tamSan(), s = .95, O = [tx - .1, 0, tz - 1.75], yaw = 10, hT = 1.64 * s, gia = dat('dc_giakhanh', O, s, yaw), kh = dat('dc_khanhda', [O[0], hT, O[2]], s, yaw); kh.rotation.order = 'YXZ'; const c = cos(yaw * RAD), n = sin(yaw * RAD), W = (x, y, z) => [O[0] + (x * c + z * n) * s, hT + y * s, O[2] + (-x * n + z * c) * s];
    const dich = W(0, -.84, .11), pN = W(-.78, 0, .8); pN[1] = 0; const [ong, tay] = nguoi('dc_ongtu', 'dc_taytu', pN, [dich[0], 0, dich[2] + .1], 1), dui = dat('dc_duigo', dich, .62), vg = k => { const h = [dich[0] - .3 - .08 * k, dich[1] + .02 + .12 * k, dich[2] + .3 + .16 * k], q = [dich[0], dich[1] + .12 * k, dich[2] + .1 * k]; chiaVe(dui, h, q); voiTay(ong, tay, h); };
    may([O[0] - .3, .9, O[2] + .7], null, 7.2, { goc: 10, cao: 15 }); vg(1); await moc(300, O, gia, kh, ong, dui, tay); await wait(120);
    await tw(170, k => vg(1 - k), 'in'); S.am('shield'); vun([dich[0], dich[1], dich[2] + .04], ['#b2bcab', '#8f9a8c'], 3, 'vien', { to: .45 }); reo(ds, 1.04); tw(260, k => vg(k * .8), 'out'); // một tiếng thôi, đá ngân rung nhè nhẹ
    await tw(880, k => { const e = (1 - k) * (1 - k); kh.rotation.x = -sin(k * 15) * .085 * e; kh.position.x = O[0] + sin(k * 150) * .006 * e; }, 'lin'); await gom(200, O, gia, kh, ong, tay, dui);
  }

  // 13. Kiệu rước làng: tám trai làng khiêng trên vai, cờ hội đi trước, lọng che sau, cả đội reo theo
  async function b_kieu(S, H, ds) {
    const [tx, tz] = tamSan(), s = .8, G = new THREE.Group(), kieu = vatDat('dc_kieuruoc'); G.add(kieu); G.cS = s; G.rotation.y = 14 * RAD; G.scale.setScalar(.001); SAN.themVat(G);
    const M4 = new THREE.Matrix4(), Z = [1.68, 1.02, -1.02, -1.68], hang = [1, -1].map(b => { const g = new THREE.Group(); g.scale.x = b; G.add(g); return ['dc_traikieu1', 'dc_traikieu2'].map(id => { const m = new THREE.InstancedMesh(hinhLuoi(id), vatDat.m, 2); m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; g.add(m); return m; }); }); // mỗi bên 4 người, vai trong đỡ đòn
    const buoc = d => hang.forEach((h, b) => h.forEach((m, i) => { Z.filter((_, j) => (j + d + b) % 2 === i).forEach((z, j) => m.setMatrixAt(j, M4.makeTranslation(.6, 0, z))); m.instanceMatrix.needsUpdate = true; })); buoc(0);
    const phu = [['dc_cohoi', -.75, 2.9], ['dc_cohoi', .75, 2.9], ['dc_long', 0, -2.55]].map(([id, x, z]) => { const a = vatDat('dc_camcan1'), b = vatDat('dc_camcan2'), v = vatDat(id); for (const m of [a, b]) { m.position.set(x, 0, z); G.add(m); } v.position.set(x, id === 'dc_long' ? .22 : .16, z + .3); G.add(v); if (id === 'dc_long') v.rotation.x = .1; else v.rotation.y = 90 * RAD; return [a, b, v, x]; });
    const A = [tx - .55, 0, tz - 3.3], B = [tx + .1, 0, tz - .55], MS = 1900; de(G, A); may([tx - .4, .8, tz - 1], null, 9.4, { goc: -12, cao: 18 }); await ray(260, G); S.am('big'); let cu = -1, reoL = 0;
    await nhipDi(MS, (k, t) => { const d = floor(t / 190), n = Math.abs(sin(t / 190 * PI)); de(G, tron(A, B, k)); if (d !== cu) { cu = d; buoc(d); phu.forEach(([a, b], i) => { a.visible = (d + i) % 2 === 0; b.visible = !a.visible; }); if (d % 2) H.bui([G.position.x, 0, G.position.z], 2); } kieu.position.y = .025 * n; kieu.rotation.z = sin(t / 380 * PI) * .012; phu.forEach(([, , v, x], i) => { v.rotation.z = sin(t / 380 * PI + i) * .05; }); if (k * 3 > reoL) { reoL++; S.am(reoL === 3 ? 'up' : 'card'); reo(ds, 1.1); ds.forEach(c => c.song && the(c, reoL % 2 ? 'gio' : 'dang', .8, 200)); } }); // dô ta: mỗi nhịp hò cả đội giơ tay
    ds.forEach(c => c.song && nghi(c)); await wait(160); await cat(240, [G]); hang.flat().forEach(m => m.dispose());
  }


  const BAN_DO = {
    q_khoai, q_che, q_omai, q_ot, q_voi, q_nha, q_bong, q_chao,
    b_mo, b_am, b_duoc, b_khanh, b_kieu,
  };

  return async function dienHanhTrang(e, fight) {
    const fn = BAN_DO[e.k];
    if (!fn || !SAN.mo_ || SAN.dong_) return false;
    const S = SAN, H = S.hieu, lon = !!BAU[e.k];
    const d = BAU[e.k] || QUA[e.k];
    let ds = [];
    if (e.v) {
      const c = S.con(e.v); if (c) ds = [c];
    } else if (d) {
      const ben = e.side ? 1 : 0, phe = d.to === 'E' || d.to === 'e' ? 1 - ben : ben; // đối thủ dùng đồ thì diễn đúng phe của nó
      ds = fight && fight.b ? fight.b.live(phe).map(u => S.con(u)).filter(Boolean) : S.cons.filter(c => c.side === phe && c.song);
    }
    if (fight) {
      fight.hien = { k: e.k, ten: e.ten, e: 0, x: W / 2, y: 74, z: lon ? 56 : 50, a: 1, tren3d: 1 };
      if (e.n != null) fight.bn = e.n;
      if (typeof H3 === 'object') H3.ban = 1;
      tw(180, k => { if (fight.hien) fight.hien.e = k; }, 'back');
    }
    try {
      await fn(S, H, ds, e, fight);
    } catch (err) {
      console.error('dienHanhTrang', e.k, err);
    } finally {
      S.donVat();
      if (H && H.D) H.D.roi(null);
      if (S.toi_ > .01) S.toi(0, 260);
      if (!S.cam.toanCanh) S.cam.ve(260);
      const n = fight && fight.hien;
      if (n) tw(160, k => { n.a = 1 - k; }, 'out').then(() => { if (fight.hien === n) fight.hien = null; if (typeof H3 === 'object') H3.ban = 1; });
    }
    return true;
  };
})();
