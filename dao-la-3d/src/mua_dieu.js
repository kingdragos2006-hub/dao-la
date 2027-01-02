// ===== Diều Sáo, Diều Bão, Diều Giấy Vở =====
// Bốn cảnh quetduoi, thoidat, tiengsao, baove là bản mẫu Diều Bão được duyệt ngày 1/1/2027, đưa vào nguyên như mẫu (DB là bộ hàm riêng của mẫu, nối vào lớp chuyển động chung MEM).
const GIO = { ngoc: '#7fd0c2', sang: '#e9fbf5', dam: '#2f8077', lam: '#9ffff0', do: '#ff6f52', do2: '#b8321f', vang: '#ffd36b', kem: '#fff4d6', tim: '#b9a8ff', set: '#d8f3ff' };
const DX = {
  buff: [],
  // điểm thật trên sân của một chỗ gắn với khớp (o: dời trong toạ độ khớp)
  diem(a, khop, o) { if (!a.co(khop)) return a.noi('tam'); a.g.updateMatrixWorld(true); return a.B[a.k[khop]].localToWorld(HX.V(o[0], o[1], o[2])); },
  duoi: a => DX.diem(a, 'duoi', [0, -.5, -.55]),
  canh: (a, s) => DX.diem(a, s > 0 ? 'tayT' : 'tayP', [.44 * s, .28, -.2]),
  sao: a => DX.diem(a, 'sao', [0, .04, .08]),
  len(a, y, ms, ease = 'io') { const p = a.g.position, y0 = p.y, n = a.n; return tw(ms, k => { if (a.n === n) p.y = y0 + (y - y0) * k; }, ease); },
  quay(a, d, ms, ease = 'io') { const y0 = a.yaw, n = a.n; return tw(ms, k => { if (a.n === n) a.yaw = y0 + d * k; }, ease); },
  nghieng(a, r, ms, ease = 'out') { const r0 = a.ng.slice(); return tw(ms, k => { for (let i = 0; i < 3; i++) a.ng[i] = r0[i] + (r[i] - r0[i]) * k; }, ease); },
  // khựng: cả sân gần như đứng hình trong ms thật (cú chạm có lực)
  khung(ms, k = .05) { if (!calm()) SAN.chamLai(k, ms); return wait(1); },
  // quay chậm: cả sân chậm k lần trong ms thật
  cham(ms, k = .3) { return DX.khung(ms, k); },
  bez: (p0, p1, p2, k) => p0.clone().multiplyScalar((1 - k) * (1 - k)).add(p1.clone().multiplyScalar(2 * k * (1 - k))).add(p2.clone().multiplyScalar(k * k)),
  // đi theo đường cong bậc hai tới b (y: độ cao), đuôi hướng theo đường đi
  async bay(a, b, ms, o = {}) { const n = ++a.n, p0 = a.g.position.clone(), p2 = HX.V(b.x, b.y || 0, b.z), d = p2.clone().sub(p0), s = HX.V(-d.z, 0, d.x).normalize().multiplyScalar(o.lech || 0), p1 = p0.clone().add(p2).multiplyScalar(.5).add(s); p1.y += o.cao || 0; const y0 = a.yaw;
    await tw(ms, k => { if (a.n !== n) return; const q = DX.bez(p0, p1, p2, k); if (o.huong !== false) { const t = DX.bez(p0, p1, p2, Math.min(1, k + .03)).sub(q); if (t.lengthSq() > 1e-6) { let g = Math.atan2(t.x, t.z) / RAD; while (g - a.yaw > 180) g -= 360; while (g - a.yaw < -180) g += 360; a.yaw += (g - a.yaw) * .35; } } else if (b.yaw != null) a.yaw = y0 + (b.yaw - y0) * k; a.g.position.copy(q); if (o.lac) a.ng[2] = Math.sin(k * Math.PI) * o.lac; }, o.ease || 'io'); },
  // hai dải lụa đuôi (ngọc và đỏ), sáng hơn khi đang Lộng gió
  vetDuoi(a, o = {}) { const lg = a.longGio; const vd = DX.vetDat(() => DX.duoi(a), { ms: 4000 }), vd2 = DX.vetDat(() => DX.duoi(a).add(HX.V(0, .14, 0)), { mau: [GIO.ngoc, GIO.sang], day: .055, n: 10, ms: 4000 }); const l = [HX.vet({ lay: () => DX.duoi(a), mau: GIO.lam, mau2: GIO.dam, rong: (o.rong || .17) * .6, giu: o.giu || 330 }), HX.vet({ lay: () => DX.duoi(a).add(HX.V(0, .12, 0)), mau: GIO.do, mau2: GIO.do2, rong: (o.rong || .17) * .7, giu: (o.giu || 330) * .8 })]; if (lg) l.push(HX.vet({ lay: () => DX.duoi(a).add(HX.V(0, -.1, 0)), mau: GIO.vang, mau2: '#a87d20', rong: .12, giu: 280 })); return { tat: ms => { l.forEach(v => v.tat(ms)); vd.tat(); vd2.tat(); } }; },
  vetCanh(a, o = {}) { const l = [1, -1].map(s => HX.vet({ lay: () => DX.canh(a, s), mau: o.mau || GIO.sang, mau2: o.mau2 || GIO.ngoc, rong: (o.rong || .1) * .7, giu: o.giu || 260 })); return { tat: ms => l.forEach(v => v.tat(ms)) }; },
  // hạt gió bị hút vào điểm p trong ms
  hut(p, ms, o = {}) { const c = HX.V(p.x, p.y, p.z); return HX.phat(ms, o.n || 70, () => { const g = HX.R(0, 6.28), e = HX.R(-.6, .9), r = HX.R(1.6, 2.6) * (o.r || 1), s = HX.V(c.x + Math.cos(g) * Math.cos(e) * r, c.y + Math.sin(e) * r, c.z + Math.sin(g) * Math.cos(e) * r), song = HX.R(380, 560); return { p: s, mau: o.mau || [GIO.lam, GIO.sang, GIO.ngoc], co: HX.R(.12, .26), co2: .04, song, oi: Math.random() < .5 ? 'vet' : 'dom', mo: .8, f: (h, sg, k) => { const e2 = k * k; h.p.copy(s).lerp(c, e2); h.p.x += Math.sin(k * 6 + g) * .25 * (1 - k); h.p.z += Math.cos(k * 6 + g) * .25 * (1 - k); h.goc = Math.atan2(c.y - h.p.y, Math.hypot(c.x - h.p.x, c.z - h.p.z)); } }; }); },
  // giấy rách, lụa vụn bay lả tả
  giay(p, n = 12, o = {}) { HX.no(p, { n, dac: 1, oi: Math.random() < .5 ? 'dieu' : 'la', mau: o.mau || [GIO.kem, '#f2e2b8', GIO.ngoc, GIO.do], toc: o.toc || 3, len: .6, co: .26, co2: .2, song: 1400, keo: .25, roi: 2.2, quay: 9, mo: .6, san: 1 }); },
  // ---- Lộng gió: vòng phép dưới chân, dải gió quấn quanh ----
  buffLong(c) { const t0 = Math.random() * 6, l = []; l.push(HX.phap(c.g.position, { r: .95, mau: GIO.vang, theo: () => c.g.position, quay: 1.4, a: .8 }));
    for (const s of [1, -1]) { let t = t0; const v = HX.vet({ lay: () => { t += .016; const p = c.g.position; return HX.V(p.x + Math.cos(t * 4.2 * s) * .62, p.y + .35 + Math.sin(t * 2.1) * .3 + (s > 0 ? .35 : 0), p.z + Math.sin(t * 4.2 * s) * .62); }, mau: s > 0 ? GIO.sang : GIO.vang, mau2: GIO.ngoc, rong: .06, giu: 360 }); l.push(v); }
    const id = HX.phat(1e9, 7, () => { const p = c.g.position, g = HX.R(0, 6.28); return { p: [p.x + Math.cos(g) * .5, p.y + .1, p.z + Math.sin(g) * .5], v: [0, HX.R(.8, 1.4), 0], mau: [GIO.vang, GIO.sang], co: .14, song: 800, oi: 'sao', quay: 4 }; });
    const h = { tat: () => { l.forEach(x => x.tat()); HX.bo(id); } }; DX.buff.push(h); return h; },
  boBuff() { DX.buff.forEach(h => { try { h.tat(); } catch (e) {} }); DX.buff = []; },
  // trời kéo bão: hạ nắng, ngả màu trời xanh xám (k 0 là trời thường)
  troi(k, ms = 500) { const d = SAN.den; if (!DX.den0) DX.den0 = { t: d.troi.intensity, n: d.nang.intensity, l: d.lung.intensity, c: d.troi.color.clone(), g: d.troi.groundColor.clone() }; const o = DX.den0, a = DX.troiK || 0, bao = new THREE.Color('#6f8f9a'), dat = new THREE.Color('#4a5560'); DX.troiK = k; return tw(ms, e => { const x = a + (k - a) * e; d.troi.intensity = o.t * (1 - .45 * x); d.nang.intensity = o.n * (1 - .7 * x); d.lung.intensity = o.l * (1 + .8 * x); d.troi.color.copy(o.c).lerp(bao, x); d.troi.groundColor.copy(o.g).lerp(dat, x); }, 'io'); },
  troiNgay() { const d = SAN.den, o = DX.den0; DX.troiK = 0; if (!o) return; d.troi.intensity = o.t; d.nang.intensity = o.n; d.lung.intensity = o.l; d.troi.color.copy(o.c); d.troi.groundColor.copy(o.g); },
  // ===================== DÁNG =====================
};
const DB = {
  // ---------- Quệt Đuôi: một địch, cộng chí mạng ----------
  async quetduoi(c) {
    const { a, q, cam, S } = c, lg = a.longGio; cam.nhich({ ve: q, k: .5, gan: 1.5, goc: 8, cao: -4 }, 440);
    // 1. lấy đà: vọt lên, ngửa ra sau, cuộn đuôi, đuôi tụ sáng
    const vt = DX.vetDuoi(a, { giu: 380 }); a.nhun(.78, 140); await wait(140); a.nhun(1.1, 110);
    a.dong({ than: { r: [-22, 0, 0] }, tayT: { r: [0, 26, 34] }, tayP: { r: [0, -26, -34] }, duoi: { r: [60, 0, 0] }, chanT: { r: [40, 0, 0] }, chanP: { r: [40, 0, 0] } }, 240);
    const tu = HX.phat(380, 60, () => { const d = DX.duoi(a); return { p: d.clone().add(HX.V(HX.R(-.5, .5), HX.R(-.3, .5), HX.R(-.5, .5))), mau: [GIO.lam, GIO.do, GIO.sang], co: HX.R(.1, .2), song: 260, f: (h, s, k) => { h.p.lerp(DX.duoi(a), .18); } }; });
    await Promise.all([DX.len(a, 1.0, 300, 'out'), DX.quay(a, -40, 300)]); HX.no(DX.duoi(a), { n: 6, mau: [GIO.sang, GIO.lam], toc: 1.4, co: .3, song: 300, oi: 'sao' }); DX.noPhep(DX.duoi(a), 'gio', { n: 8, luc: 1.3, len: 1.5, to: .7, sao: 0 }); HX.den(DX.duoi(a), GIO.lam, 3, 260); await wait(90); S.hieu.bui(a.noi('chan').setY(0), 5);
    // 2. lao chữ S tới cạnh mục tiêu, nghiêng cánh
    const dich = a.truoc(q, 1.05);  const vc = DX.vetCanh(a, { rong: .09 }); a.dong({ than: { r: [26, 0, 0] }, duoi: { r: [-30, 0, 0] } }, 160);
    await DX.bay(a, { x: dich.x, y: .55, z: dich.z }, 300, { lech: 1.3, cao: .2, lac: -46, ease: 'in' });
    // 3. xoay tròn quất: hai vết lưỡi liềm (ngọc rồi đỏ), khựng ở cú chạm
    const ct = q.noi('tam'), h = HX.V(ct.x - a.g.position.x, 0, ct.z - a.g.position.z).normalize(), n0 = [-h.z * .3, 1, h.x * .3], g0 = Math.atan2(h.z, h.x);
    const yaw0 = a.yaw, quay = tw(260, k => { a.yaw = yaw0 + 380 * k; a.ng[2] = -30 * Math.sin(k * Math.PI); }, 'out');
    a.dong({ duoi: { r: [10, 0, 0] }, chanT: { r: [-20, 0, 0] }, chanP: { r: [-20, 0, 0] } }, 120);
    HX.chem(a.g.position.clone().setY(.75), { r: 1.75, n: n0, tu: g0 + 2.2, quet: 4.4, ms: 300, mau: GIO.lam, day: .2, chieu: -1 });
    await wait(110); HX.chem(ct.clone().setY(.7), { r: 1.3, n: [h.z * .5, 1, -h.x * .5], tu: g0 - 1, quet: 3.4, ms: 280, mau: GIO.do, day: .14 });
    S.hieu.vet(ct, h, GIO.ngoc, { to: 1.7 }); wait(80).then(() => S.hieu.vet(ct, [-h.x, .3, -h.z], GIO.do, { to: 1.35, lat: 1 })); DX.noPhep(ct, 'gio', { n: 22, luc: 3.6, len: 3, to: 1.3 }); DX.noPhep(ct, 'manh', { n: 8, luc: 3, to: .9, mau: [GIO.kem, GIO.do, '#f2e2b8'] }); DX.nut(q.noi('chan'), { r: 1.15, n: 6 }); S.hieu.bui(q.noi('chan'), 7); HX.chop('#e9fffb', .22, 120); DX.khung(85); cam.rung(lg ? .2 : .15); HX.den(ct, GIO.lam, 7, 300); HX.no(ct, { n: 34, mau: [GIO.sang, GIO.lam, '#ffffff', GIO.do], toc: 5.5, co: .34, song: 420, oi: 'sao', huong: h, lan: .9 }); HX.vong(ct, { r: 1.5, ms: 340, mau: GIO.lam, n: h.clone().negate(), day: .12 }); DX.giay(ct, 8, { mau: [GIO.do, GIO.kem], toc: 3 });
    if (lg) { HX.no(ct, { n: 18, mau: [GIO.vang, '#fff2b0'], toc: 4, co: .3, song: 420, oi: 'vet', huong: h, lan: .4 }); S.bien.so(a, 'Gặp Gió', { kieu: 'tot' }); }
    await c.trung(); await quay;
    // 4. dư âm: vết chém thứ hai lệch nhịp (dư ảnh), lụa đỏ rơi
    await wait(90); HX.chem(ct.clone().setY(1.0), { r: 1.15, n: [h.z, .6, -h.x], tu: g0 + 1, quet: 3, ms: 240, mau: '#ffffff', day: .1, a: .7 }); HX.no(ct, { n: 10, dac: 1, oi: 'la', mau: [GIO.do, GIO.ngoc], toc: 2, len: .4, co: .2, co2: .18, song: 1200, roi: 1.5, quay: 7, keo: .3 });
    // 5. về: vòng cung cao, xoay một vòng trên không
    a.dong({ than: {}, duoi: {}, chanT: {}, chanP: {}, tayT: {}, tayP: {} }, 300); vc.tat(300);
    await DX.bay(a, { x: a.nha.x, y: 0, z: a.nha.z }, 460, { lech: -.9, cao: 1.1, lac: 30, ease: 'io' }); vt.tat(250); a.ng = [0, 0, 0]; a.nhun(.84, 70); await tw(200, k => { let d = a.nha.yaw - a.yaw; d = ((d % 360) + 540) % 360 - 180; a.yaw += d * k; }); a.yaw = a.nha.yaw; await a.nhun(1, 200, 'back');
  },
  // ---------- Thổi Dạt: một địch, đẩy xuống cuối vòng ----------
  async thoidat(c) {
    const { a, q, cam, S } = c, lg = a.longGio, tgt = q.noi('tam'); MEM.clip(a, 'huc', { rig: 'rong',  ms: 1150, k: 1.5, kc: 1 }); const lpc = MEM.clip(a, 'nghi', { rig: 'rong',  lap: 1, k: .6, kc: .8, toc: 1.2 }); wait(2000).then(() => lpc.dung()); cam.nhich({ ve: q, k: .45, gan: 1.45, goc: -8, cao: -3 }, 440);
    // 1. hít gió: gió khắp nơi xoáy vào sáo, thân phồng, cánh khép ra sau
    a.dong({ than: { r: [-16, 0, 0] }, tayT: { r: [0, -36, -20] }, tayP: { r: [0, 36, 20] }, ham: { s: [1.5, 1.6, 1] }, dau: { r: [-14, 0, 0] } }, 420); tw(300, k => { a.yaw += (a.huongToi(q) - a.yaw) * k; });
    const m = () => a.noi('mieng'); DX.len(a, .35, 400); a.dong({ goc: { s: [1.14, 1.12, 1.14] } }, 600, 'io');
    DX.hut(m(), 620, { n: 60, r: 1.1 }); { const H = S.hieu, mm = m(); for (let i = 0; i < 14; i++) { const g = Math.random() * 6.28, r = 1.6 + Math.random() * .8, y = mm.y + (Math.random() - .3) * 1.2, x = mm.x + Math.cos(g) * r, z = mm.z + Math.sin(g) * r, l = .45 + Math.random() * .15; H._h(i % 3 ? 'khoi' : 'la', x, y, z, (mm.x - x) / l, (mm.y - y) / l, (mm.z - z) / l, i % 3 ? .38 : .22, i % 3 ? GIO_DAT[i % 4] : '#8fca5c', { g: 0, l, tre: i * .025, nay: 0, can: 0 }); } } const ph = HX.phap(a.noi('chan'), { r: 1.3, mau: GIO.lam, quay: 3, theo: () => a.g.position }); await wait(560); HX.no(m(), { n: 12, mau: [GIO.sang], toc: .8, co: .3, song: 260 }); HX.den(m(), GIO.lam, 4, 300);
    // 2. thổi: ống lốc ngang từ miệng tới địch, vòng gió chạy dọc, dải xoắn
    a.dong({ than: { r: [20, 0, 0] }, dau: { r: [16, 0, 0] }, ham: { s: [.8, 1.3, 1.3] }, tayT: { r: [0, 30, 26] }, tayP: { r: [0, -30, -26] }, goc: { s: [.92, .96, .92] } }, 120);  cam.rung(.06);
    const st = m(), dir = tgt.clone().sub(st), L = dir.length(); dir.normalize(); DX.gioDat(st, tgt, 560, { la: 1 }); S.hieu.vong(st, GIO.sang, .9, { dung: true, ms: 300, day: .1 });
    const ong = HX.loc(st, { cao: L + .6, r: .85, ra: 160, a: .9, toc: 2.4, mau: GIO.lam, mau2: GIO.dam }); ong.g.quaternion.setFromUnitVectors(HX.V(0, 1, 0), dir); ong.g.scale.set(1, 1, 1);
    const thoi = HX.phat(700, 150, () => { const o = HX.V(HX.R(-1, 1), HX.R(-1, 1), HX.R(-1, 1)).multiplyScalar(.25); const p = st.clone().add(o); return { p, v: dir.clone().multiplyScalar(HX.R(7, 11)).add(o.multiplyScalar(4)), mau: [GIO.sang, GIO.lam, '#ffffff'], co: HX.R(.2, .36), song: 420, oi: 'vet', goc: 0, keo: .5, f: (h, s) => { h.p.addScaledVector(h.v, s); h.v.multiplyScalar(Math.pow(.4, s)); } }; });
    for (let i = 0; i < 4; i++) HX.them((() => { let x = 0; return dt => { x += dt / 480; if (x > i * .18) { const k = Math.min(1, (x - i * .18) / .5); } return x > 1; }; })());
    [0, 140, 280, 420].forEach(t => wait(t).then(() => { const pr = { k: 0 }; const tamv = HX.vong(st, { r: .9, r0: .5, ms: 420, mau: t % 280 ? GIO.sang : GIO.lam, n: dir, day: .1 }); tw(420, k => { tamv.m.position.copy(st.clone().addScaledVector(dir, L * k)); }, 'lin'); }));
    const xo = [0, 2.1, 4.2].map(g => { let x = 0; return HX.vet({ lay: () => { x += .016; const k = Math.min(1, x / .45), r = .45 * (1 - k * .5), ag = g + x * 18, u = HX.V(-dir.z, 0, dir.x).normalize(), w = HX.V(0, 1, 0); return st.clone().addScaledVector(dir, L * k).addScaledVector(u, Math.cos(ag) * r).addScaledVector(w, Math.sin(ag) * r); }, mau: g ? GIO.sang : GIO.vang, mau2: GIO.ngoc, rong: .07, giu: 260 }); });
    // lá và bụi cuốn trong ống gió, tới người địch thì mới trúng đòn
    HX.phat(520, 260, () => { const g = HX.R(0, 6.28), u = HX.V(-dir.z, 0, dir.x).normalize(), mau = ['#8fca5c', GIO.kem, GIO.sang, GIO.lam]; return { p: st.clone(), mau, co: HX.R(.26, .44), co2: .24, song: 320, dac: 1, f: (h, s, k) => { const r = .5 * (1 - k * .5), w = g + k * 11; h.p.copy(st).addScaledVector(dir, L * Math.min(1.08, k * 1.2)).addScaledVector(u, Math.cos(w) * r); h.p.y += Math.sin(w) * r; } }; });
    await wait(300);
    // 3. trúng: địch bị cuốn xoay văng ra
    DX.noPhep(tgt, 'gio', { n: 24, luc: 3.4, to: 1.3 }); DX.noPhep(tgt, 'manh', { n: 6, to: .8, mau: [GIO.kem, '#f2e2b8'] }); HX.chop('#e9fffb', .16, 140); DX.khung(60); cam.rung(.14); HX.den(tgt, GIO.lam, 6, 320); HX.no(tgt, { n: 26, mau: [GIO.sang, GIO.lam], toc: 4.5, co: .3, song: 420, oi: 'vet', huong: dir, lan: .7 }); HX.vong(tgt, { r: 1.6, ms: 360, mau: GIO.sang, n: dir });
    if (lg) { HX.no(tgt, { n: 16, mau: [GIO.vang], toc: 3.5, co: .3, song: 420, oi: 'sao' }); S.bien.so(a, 'Gặp Gió', { kieu: 'tot' }); }
    const dv = HX.V(dir.x, 0, dir.z).normalize(), xa = q.nha.x + dv.x * 1.6, za = q.nha.z + dv.z * 1.6; c.va = false; const tr = c.trung();
    const quayDich = q.di({ x: xa, z: za, y: .7, yaw: q.yaw + 540 }, 460, { cao: .3, ease: 'out' }); DX.giay(tgt, 6); await quayDich; ong.tat(220); xo.forEach(v => v.tat(200));
    // 4. dạt xuống cuối vòng: vòng gió ép xuống, mũi tên gió cắm đất, địch rơi bẹp rồi lảo đảo về chỗ
    const dinh = q.noi('dinh').add(HX.V(0, .6, 0)); HX.phat(360, 50, () => ({ p: dinh.clone().add(HX.V(HX.R(-.3, .3), HX.R(0, .6), HX.R(-.3, .3))), v: [0, -6, 0], mau: [GIO.vang, GIO.sang], co: .3, song: 300, oi: 'vet', goc: 1.57, keo: .8 }));
    await q.di({ x: xa, z: za, y: 0, yaw: q.yaw }, 200, { ease: 'in' }); q.nhun(.7, 70); cam.rung(.1); HX.vong(q.noi('chan').setY(.06), { r: 1.8, ms: 420, mau: GIO.vang, day: .14 }); HX.no(q.noi('chan'), { n: 16, mau: ['#efe3cb', '#d9cdb8'], dac: 1, toc: 2.4, det: 1, co: .32, song: 600 }); SAN.hieu.bui(q.noi('chan'), 6); DX.nut(q.noi('chan'), { r: 1.3, n: 7 }); DX.noPhep(q.noi('chan').setY(.2), 'dat', { n: 12, to: 1.1 });
    const sao = []; for (let i = 0; i < 3; i++) { const g0 = i * 2.1; HX.mot({ p: q.noi('dinh'), mau: GIO.kem, co: .26, co2: .26, song: 1100, oi: 'dieu', mo: .7, f: (h, s, k) => { const d = q.noi('dinh'); h.p.set(d.x + Math.cos(g0 + k * 10) * .42, d.y + .15, d.z + Math.sin(g0 + k * 10) * .42); } }, 1); }
    // 5. Diều hạ xuống, thu cánh; địch lảo đảo về chỗ
    ph.tat(); a.dong({ than: {}, dau: {}, ham: {}, tayT: {}, tayP: {}, goc: {} }, 300); q.nhun(1, 220, 'back'); await tr;
    await Promise.all([q.di({ x: q.nha.x, z: q.nha.z, y: 0, yaw: q.nha.yaw }, 520, { cao: .15, ease: 'io' }), a.veNha(420, .1)]);
  },
  // ---------- Tiếng Sáo: cả đội hồi máu, thêm nộ, Lộng gió ----------
  async tiengsao(c) {
    const { a, ds, cam, S } = c; cam.nhich({ ve: a, k: .45, gan: 1.4, cao: 2 }, 460); const lpc = MEM.clip(a, 'nghi', { rig: 'rong',  lap: 1, k: 1, kc: 1, toc: 1.1 }); wait(300).then(() => MEM.clip(a, 'gat', { rig: 'rong',  ms: 1300, k: 1.2 })); wait(2400).then(() => lpc.dung());
    // 1. bay lên, xoay ngang, đưa sáo lên, cánh dang rộng
    a.dong({ tayT: { r: [0, 30, 46] }, tayP: { r: [0, -30, -46] }, sao: { r: [0, 0, -18], s: [1.15, 1.15, 1.15] }, dau: { r: [-10, 0, 0] } }, 380); await Promise.all([DX.len(a, 1.05, 420, 'out'), DX.quay(a, 30, 420)]);
    const ph = HX.phap(a.noi('chan').setY(.06), { r: 2.3, mau: GIO.vang, quay: .8, toc: 1.5 }); const lc = HX.cot(a.noi('chan'), { r: .9, cao: 3.4, ms: 2000, mau: GIO.vang, a: .22, no: .1 });
    // 2. ba nhịp sáo: sóng âm lan trên sân, nốt nhạc xoắn ốc bay ra
    for (let i = 0; i < 3; i++) {
      const s = DX.sao(a); a.dong({ than: { r: [8 - i * 2, 0, (i % 2 ? 1 : -1) * 10] }, sao: { r: [0, 0, -24], s: [1.22, 1.22, 1.22] } }, 90).then(() => a.dong({ than: { r: [-4, 0, 0] }, sao: { r: [0, 0, -18], s: [1.15, 1.15, 1.15] } }, 220));
      HX.vong(a.noi('chan').setY(.07), { r: 4.2, ms: 900, mau: i === 2 ? GIO.vang : GIO.lam, day: .07 }); S.hieu.vong(a.noi('chan').setY(0), i === 2 ? '#f3d56a' : GIO.ngoc, 2.6 + i * .5, { ms: 620, day: .12 }); S.hieu.gong(s, i === 2 ? '#f7c52e' : GIO.ngoc); HX.vong(s, { r: 1.4, ms: 520, mau: GIO.sang, n: [0, 1, 0], day: .06 }); HX.den(s, GIO.vang, 3.5, 260);
      for (let j = 0; j < 7; j++) { const g = j / 7 * 6.28 + i, s0 = s.clone(); HX.mot({ p: s0, mau: j % 2 ? GIO.kem : GIO.vang, co: .34, co2: .3, song: 1500, oi: 'not', mo: .6, quay: 0, goc: 0, f: (h, sg, k) => { const r = .3 + k * 2.4, ag = g + k * 3.2; h.p.set(s0.x + Math.cos(ag) * r, s0.y + Math.sin(k * 3.1) * .5 + k * .4, s0.z + Math.sin(ag) * r); h.goc = Math.sin(k * 12) * .3; } }, 1); }
      HX.no(s, { n: 10, mau: [GIO.vang, GIO.sang], toc: 1.6, co: .2, song: 600, oi: 'sao' }); await wait(360);
    }
    // 3. dải lụa gió bay tới từng bạn, quấn quanh rồi bừng sáng
    const ban = ds.length ? ds : S.cons.filter(x => x.side === a.side); const s0 = DX.sao(a);
    await Promise.all(ban.map((b, i) => new Promise(res => { const p2 = b.noi('chan'), giua = s0.clone().add(p2).multiplyScalar(.5).add(HX.V(0, 1.4, 0)); let x = 0, xong = 0; const v = HX.vet({ lay: () => { x += .016; const k = Math.min(1, x / .42); if (k < 1) return DX.bez(s0, giua, p2.clone().setY(1.2), k); const t = Math.min(1, (x - .42) / .4), ag = t * 6.28 * 2.2 + i, r = .6 - t * .15; if (t >= 1 && !xong) { xong = 1; res(); } return HX.V(p2.x + Math.cos(ag) * r, 1.2 - t * 1.0 + .1, p2.z + Math.sin(ag) * r); }, mau: [GIO.sang, GIO.vang, GIO.lam][i % 3], mau2: GIO.ngoc, rong: .13, giu: 300 }); wait(1200).then(() => v.tat(250)); wait(900).then(res); })));
    await c.trung();
    for (const b of ban) { const p = b.noi('chan'); S.hieu.hoiMau(p, { beo: b.diem.beo * 1.6 }); DX.noPhep(b.noi('tam'), 'la', { n: 8, luc: 1.6, to: .8, sao: 0 }); HX.cot(p, { r: .6, cao: 2.4, ms: 800, mau: '#c9ffb8', a: .35 }); HX.phat(700, 40, () => ({ p: [p.x + HX.R(-.45, .45), HX.R(.05, .4), p.z + HX.R(-.45, .45)], v: [0, HX.R(1.2, 2.2), 0], mau: ['#c9ffb8', '#7ee08a', GIO.vang], co: HX.R(.12, .22), song: 900, oi: Math.random() < .3 ? 'la' : 'sao', quay: 3 })); HX.no(b.noi('tam'), { n: 8, mau: ['#ff9b5c', '#ffd36b'], toc: 1.4, co: .22, song: 600 }); HX.vong(p.setY(.06), { r: 1.3, ms: 500, mau: '#c9ffb8' }); if (b !== a) b.nhay(.32, 320); DX.buffLong(b); }
    a.longGio = 1; HX.den(a.noi('tam'), GIO.vang, 4, 400);
    // 4. hạ xuống, cúi chào
    ph.tat(400); a.dong({ tayT: {}, tayP: {}, sao: {}, dau: { r: [14, 0, 0] }, than: { r: [12, 0, 0] } }, 300); await Promise.all([DX.len(a, 0, 420, 'io'), DX.quay(a, -30, 420)]); a.yaw = a.nha.yaw; await a.dong({ dau: {}, than: {} }, 240);
  },
  // ---------- Bão Về: chiêu cuối, quật cả ba địch, cuốn xuống cuối vòng ----------
  async baove(c) {
    const { a, ds, cam, S } = c, lg = a.longGio, M = ds.reduce((p, q) => p.add(q.g.position), HX.V(0, 0, 0)).multiplyScalar(1 / ds.length);
      S.toi(.75, 420); const lp1 = MEM.clip(a, 'nghi', { rig: 'rong',  lap: 1, k: 1.2, kc: 1.1, toc: 1.5 });
    const len = HX.V(a.nha.x + 1.5, 1.1, a.nha.z - .35); cam.canh({ nhin: [len.x, 1.5, len.z], bo: [a], xa: 5.8, goc: 52, cao: 9 }, 440);
    // 1. gọi gió (0 tới 0.9 giây): bay lên, cánh dang, sáo giơ cao, gió hút về, lốc nhỏ quấn quanh
    a.dong({ tayT: { r: [0, 36, 56] }, tayP: { r: [0, -36, -56] }, sao: { r: [0, 0, -30], s: [1.25, 1.25, 1.25] }, dau: { r: [-20, 0, 0] }, than: { r: [-14, 0, 0] } }, 420);
    a.di({ x: len.x, z: len.z, y: len.y, yaw: a.nha.yaw }, 800, { ease: 'out' }); DX.hut(len.clone().setY(1.9), 800, { n: 110, r: 1.5, mau: [GIO.lam, GIO.sang, GIO.tim] }); const ph = HX.phap(a.noi('chan').setY(.06), { r: 2.2, mau: GIO.lam, quay: 2.4, toc: 2, theo: () => a.g.position });
    DX.troi(1, 600); const la = HX.phat(3600, 26, () => { const g = HX.R(0, 6.28), r = HX.R(2.5, 5); return { p: [Math.cos(g) * r, HX.R(.3, 2.4), Math.sin(g) * r], mau: ['#6db04c', '#c4e09a', '#e9d7ad', GIO.kem], co: HX.R(.09, .15), co2: .1, song: 1800, oi: Math.random() < .6 ? 'la' : 'dieu', quay: 6, dac: 1, xoay: { c: HX.V(0, 0, 0), w: 1.6, len: .15 }, keo: .9 }; }); const lc0 = HX.loc(a.noi('chan'), { cao: 3, r: 1.05, ra: 300, a: .35, theo: () => a.g.position.clone().setY(0) }); DX.locDat(a.noi('chan'), { cao: 2.9, r: 1.15, ms: 1300, theo: () => a.g.position.clone().setY(0) });
    const vc = DX.vetCanh(a, { rong: .14, giu: 420, mau: GIO.sang, mau2: GIO.tim }); const vt = DX.vetDuoi(a, { giu: 500 });
    await wait(420); HX.set(HX.V(a.g.position.x + 1.5, 7, a.g.position.z - 1), a.noi('dinh').add(HX.V(.6, .5, 0)), { ms: 260, mau: GIO.set, nhanh: 1 }); HX.chop('#dff6ff', .25, 120); cam.rung(.05);
    await wait(420);
    // 2. xoáy (0.9 tới 1.5 giây): quay tít, máy kéo ra toàn cảnh, rồi bổ nhào về phía địch
    lp1.dung(); const lp2 = MEM.clip(a, 'phi', { rig: 'rong',  lap: 1, k: 1.2, kc: 1.1, toc: 1.4 }); wait(2600).then(() => lp2.dung()); const yaw0 = a.yaw, quay = tw(700, k => { a.yaw = yaw0 + 900 * k * k; }, 'lin'); 
    await wait(260); cam.nhich({ ve: [M.x * .75 + a.nha.x * .25, 1.2, M.z * .75 + a.nha.z * .25], k: .6, gan: 1.12, cao: 4 }, 560);
    await quay; lc0.tat(200); a.dong({ than: { r: [34, 0, 0] }, tayT: { r: [0, -20, 10] }, tayP: { r: [0, 20, -10] }, dau: { r: [10, 0, 0] } }, 160);
    MEM.clip(a, 'huc', { rig: 'rong',  tu: .3, den: .8, ms: 420, k: 1.6 }); const diem = HX.V(a.nha.x + (M.x - a.nha.x) * .3, 1.4, a.nha.z + (M.z - a.nha.z) * .3); await DX.bay(a, diem, 300, { cao: .4, ease: 'in' }); a.nhun(.8, 80); ph.tat(250); cam.rung(.1); DX.nut(diem.clone().setY(0), { r: 1.6, n: 8 }); S.hieu.bui(diem.clone().setY(0), 9); HX.vong(diem.clone().setY(.06), { r: 3, ms: 460, mau: GIO.lam, day: .12 }); HX.chop('#ffffff', .2, 100);
    // 3. ba cột lốc lao tới, cuốn địch lên xoay tít (1.5 tới 2.3 giây)
    const locs = ds.map((q, i) => { const p0 = diem.clone().setY(0), p1 = q.g.position.clone().setY(0); return HX.loc(p0, { cao: 2.7, r: 1.05, ra: 220, a: .35, toc: 1.6, mau: i === 1 ? GIO.sang : GIO.lam, mau2: i === 1 ? GIO.tim : GIO.dam, theo: x => p0.clone().lerp(p1, Math.min(1, x / 420)).add(HX.V(Math.sin(x / 90 + i) * .15 * Math.max(0, 1 - x / 420), 0, 0)) }); });
    ds.forEach((q, i) => { const p0 = diem.clone().setY(0), p1 = q.g.position.clone().setY(0); DX.locDat(p0, { cao: 2.6, r: 1.05, ms: 1250, mau: i === 1 ? ['#e9fbf5', '#b9a8ff', '#7fd0c2', '#ffffff'] : GIO_DAT, theo: x => p0.clone().lerp(p1, Math.min(1, x / 420)) }); });
    const bui = HX.phat(700, 70, () => { const q = ds[Math.floor(Math.random() * ds.length)], p = q.g.position; return { p: [p.x + HX.R(-1, 1), .1, p.z + HX.R(-1, 1)], v: [HX.R(-1, 1), HX.R(.4, 1.6), HX.R(-1, 1)], mau: ['#efe3cb', '#d9cdb8', '#c2b5a0'], co: HX.R(.22, .4), song: 700, dac: 1, keo: .4 }; });
    await wait(420); for (const q of ds) { q.nham(1); q.di({ x: q.g.position.x, z: q.g.position.z, y: 1.5, yaw: q.yaw + 720 }, 620, { ease: 'out' }); q.dong({ goc: { s: [.9, 1.15, .9] } }, 200); } DX.giay(M.clone().setY(1), 10, { toc: 3 });
    cam.nhich({ ve: [M.x, 2.0, M.z], k: .9, gan: .92, cao: -8 }, 300); await wait(480);
    // 4. đỉnh: chậm lại, sét đánh xuống từng con, chớp trắng
    DX.cham(420, .22); ds.forEach((q, i) => wait(i * 12).then(() => { const t = q.noi('tam'); HX.set(HX.V(t.x + .25, t.y + 3.4, t.z - .2), t, { ms: 900, mau: '#ffe27a', nhanh: 1, to: 2.4 }); SAN.hieu.no(t, 'dien', { n: 10, luc: 2.4, to: 1 }); HX.den(q.noi('tam'), GIO.set, 9, 300); HX.no(q.noi('tam'), { n: 20, mau: [GIO.set, '#ffffff', GIO.vang], toc: 4, co: .3, song: 380, oi: 'sao' }); })); HX.chop('#ffffff', .3, 200); cam.rung(.18);
    await wait(70);
    // 5. quật xuống: số hiện, sóng xung kích từng con, giấy diều vỡ tung
    c.va = false; const tr = c.trung(); bui && HX.bo(bui); locs.forEach(l => l.tat(260));
    await Promise.all(ds.map(q => q.di({ x: q.g.position.x, z: q.g.position.z, y: 0, yaw: q.nha.yaw }, 180, { ease: 'in' })));
    cam.rung(.22); for (const q of ds) { const p = q.noi('chan').setY(.06); DX.nut(q.noi('chan'), { r: 1.5, n: 8 }); DX.noPhep(q.noi('chan').setY(.25), 'dat', { n: 16, luc: 3.2, to: 1.25 }); S.hieu.vong(q.noi('chan'), '#e9fbf5', 1.9, { ms: 460, day: .15 }); q.nhun(.68, 70); HX.vong(p, { r: 2.2, ms: 480, mau: GIO.lam, day: .15 }); HX.vong(p, { r: 1.3, ms: 360, mau: '#ffffff', day: .1 }); HX.cot(p, { r: .7, cao: 2.6, ms: 420, mau: GIO.sang, a: .7 }); HX.no(p, { n: 18, dac: 1, mau: ['#efe3cb', '#d9cdb8'], toc: 3, det: 1, co: .34, song: 700, roi: 3 }); DX.giay(q.noi('tam'), 8); SAN.hieu.bui(q.noi('chan'), 7); }
    if (lg) S.bien.so(a, 'Gặp Gió', { kieu: 'tot' });
    // dấu dạt xuống cuối vòng: mũi tên gió vàng cắm xuống trên đầu mỗi con
    for (const q of ds) { const d = q.noi('dinh').add(HX.V(0, .8, 0)); HX.phat(420, 40, () => ({ p: d.clone().add(HX.V(HX.R(-.25, .25), HX.R(0, .5), HX.R(-.25, .25))), v: [0, -5, 0], mau: [GIO.vang, GIO.sang], co: .28, song: 320, oi: 'vet', goc: 1.57, keo: .8 })); }
    ds.forEach(q => { q.nhun(1, 260, 'back'); q.dong({ goc: {} }, 200); q.nham(0); });
    // 6. Diều về chỗ, mây tan, màn sáng lại
    a.dong({ tayT: {}, tayP: {}, sao: {}, dau: {}, than: { r: [-10, 0, 0] } }, 300); DX.troi(0, 600); HX.bo(la); vc.tat(300);  S.toi(0, 500);
    await wait(160);  cam.ve(520); await DX.bay(a, { x: a.nha.x, y: 0, z: a.nha.z }, 520, { lech: .8, cao: 1, lac: 26, ease: 'io' }); vt.tat(250); a.ng = [0, 0, 0]; a.nhun(.84, 70); await tw(220, k => { let d = a.nha.yaw - a.yaw; d = ((d % 360) + 540) % 360 - 180; a.yaw += d * k; }); a.yaw = a.nha.yaw; a.dong({ than: {} }, 200); await a.nhun(1, 200, 'back'); await tr;
  }
};
const GIO_DAT = ['#7fd0c2', '#e9fbf5', '#4fa79b', '#bfe9df'];
DX.buocPhim = t => Math.floor(t / 83) * 83; // thời gian nhảy bậc kiểu quay từng khung
// lốc đất: các khúc đất vê cuộn xoắn ốc, cục mây đất, lá và giấy xoay quanh. o: cao, r, ms, theo(t) trả vị trí, mau
DX.locDat = (p, o = {}) => {
  const H = SAN.hieu, n = H.nhe ? 18 : 32, cao = (o.cao || 2.6) * 1.12, r = (o.r || 1) * 1.15, ms = o.ms || 1200, M = [], P = [], L = [], mau = o.mau || GIO_DAT; let at = [p.x, p.y, p.z]; HX.phat(ms * .85, 55, () => { const h = Math.random(), g = Math.random() * 6.28, R = r * (.22 + .78 * h); return { p: [at[0] + Math.cos(g) * R, at[1] + h * cao, at[2] + Math.sin(g) * R], v: [-Math.sin(g) * 2, .6, Math.cos(g) * 2], mau: ['#ffffff', '#fff3b8', '#bff3e8', '#ffd36b'], co: .16 + Math.random() * .14, co2: .04, song: 600, oi: 'sao', quay: 5 }; });
  for (let i = 0; i < n; i++) M.push(H._m('con', mau[i % mau.length], 1.05)); for (let i = 0; i < (H.nhe ? 4 : 7); i++) P.push([H._m('khoi', ['#e9f3ee', '#d6ebe4', '#f6faf6'][i % 3]), Math.random() * 6.28, Math.random()]); for (let i = 0; i < (H.nhe ? 3 : 6); i++) L.push([H._m(i % 2 ? 'la' : 'manh', i % 2 ? '#8fca5c' : '#f2e2b8', 1), Math.random() * 6.28, Math.random()]);
  return H._chay(ms, (t, k) => {
    if (o.theo) { const q = o.theo(t); if (q) at = [q.x, q.y, q.z]; } const tb = DX.buocPhim(t), mo = hiBat(Math.min(1, t / 260)), tat = k > .78 ? 1 - (k - .78) / .22 : 1, s = mo * tat;
    for (let j = 0; j < n; j++) { const jj = j >> 1, nn = n >> 1, u = jj / nn, u2 = (jj + .9) / nn, R = h => r * (.22 + .78 * h) * s, a1 = jj * .8 + tb * .011 + (j & 1) * 3.14, a2 = a1 + .72, y1 = u * cao * s, y2 = u2 * cao * s;
      H._dai(M[j], [at[0] + Math.cos(a1) * R(u), at[1] + y1, at[2] + Math.sin(a1) * R(u)], [at[0] + Math.cos(a2) * R(u2), at[1] + y2, at[2] + Math.sin(a2) * R(u2)], Math.max(.02, (.08 + .1 * u) * s)); }
    for (const [m, g, h] of P) { const a = g + tb * .008, R = r * (.5 + .6 * h) * s; m.x = at[0] + Math.cos(a) * R; m.y = at[1] + h * cao * s + .1; m.z = at[2] + Math.sin(a) * R; H._goc(m, a, .3); const z = .34 * s * (1 + .15 * Math.sin(tb * .02 + g)); m.a = z * 1.3; m.b = z; m.c = z * 1.1; }
    for (const [m, g, h] of L) { const a = g + tb * .014, R = r * (.6 + .5 * h) * s; m.x = at[0] + Math.cos(a) * R; m.y = at[1] + (h * .9 + .1) * cao * s; m.z = at[2] + Math.sin(a) * R; H._goc(m, a * 2, a, a * .5); const z = .2 * s; m.a = z; m.b = z * 1.2; m.c = z * .5; }
  }).then(() => H._bo([...M, ...P.map(x => x[0]), ...L.map(x => x[0])]));
};
// vết trên nền: vệt đất loang tối và các đường nứt đất vê toả ra, giữ một lúc rồi lún xuống
DX.nut = (p, o = {}) => {
  const H = SAN.hieu, n = o.n || 7, R = o.r || 1.2, M = [], loang = H._m('vien', o.loang || '#7a5a3c', .75); for (let i = 0; i < n; i++) { const a = i / n * 6.283 + Math.random() * .5, r1 = R * (.65 + Math.random() * .45), g = (Math.random() - .5) * .6; M.push([H._m('con', o.mau || '#6b4a30', .8), a, r1, g]); }
  return H._chay(o.ms || 1600, (t, k) => { const e = hiBat(Math.min(1, t / 180)), lun = k > .7 ? 1 - (k - .7) / .3 : 1;
    loang.x = p.x; loang.y = .01; loang.z = p.z; loang.q.set(0, 0, 0, 1); loang.a = loang.c = R * .55 * e * lun; loang.b = .012;
    for (const [m, a, r1, g] of M) { const r0 = R * .18, rm = r0 + (r1 - r0) * .55, am = a + g; H._dai(m, [p.x + Math.cos(a) * r0, .02, p.z + Math.sin(a) * r0], [p.x + Math.cos(am) * (r0 + (rm - r0) * e), .02, p.z + Math.sin(am) * (r0 + (rm - r0) * e)], .05 * lun); }
  }).then(() => H._bo([loang, ...M.map(x => x[0])]));
};
// luồng gió đất: cục mây đất ngọc trắng phun từ tu tới den, kèm khúc đất vê dài như dải gió
DX.gioDat = (tu, den, ms = 420, o = {}) => {
  const H = SAN.hieu, d = [den.x - tu.x, den.y - tu.y, den.z - tu.z], bay = .3, n = H.nhe ? 14 : 26; let da = 0;
  return H._chay(ms, t => { while (da < n && da / n * ms * .8 <= t) { const k = da++ / n, toe = .35, v = d.map(x => (x + (Math.random() - .5) * toe * 2) / bay); H._h('khoi', tu.x, tu.y, tu.z, v[0], v[1], v[2], .45 + Math.random() * .4, GIO_DAT[da % 4], { g: 0, can: 1.4, lon: 1.3, l: bay * 1.6, xoay: (Math.random() - .5) * 8, nay: 0 }); if (da % 3 === 0) H._h('con', tu.x, tu.y, tu.z, v[0] * 1.1, v[1], v[2] * 1.1, .4, da % 2 ? '#e9fbf5' : '#7fd0c2', { g: 0, keo: 1.4, d: [.22, 1, .22], l: bay * 1.2, nay: 0 }); if (o.la && da % 4 === 0) H._h('la', tu.x, tu.y, tu.z, v[0] * .9, v[1] + .5, v[2] * .9, .3, '#8fca5c', { g: 2, can: 1, l: .7 }); } });
};

// dải lụa đất: khúc đất vê nối theo vệt đi của một điểm (đuôi, mép cánh), có độ dày, thon dần
DX.vetDat = (lay, o = {}) => {
  const H = SAN.hieu, n = H.nhe ? 8 : (o.n || 14), mau = o.mau || [GIO.do, '#f7bb35', GIO.do2], M = []; for (let i = 0; i < n; i++) M.push(H._m('con', mau[i % mau.length], 1.05)); const P = []; let song = 1;
  H._chay(o.ms || 2500, () => { if (song) { const p = lay(); if (p) { P.unshift([p.x, p.y, p.z]); if (Math.random() < .35 * HX.CL.k) HX.mot({ p: [p.x + (Math.random() - .5) * .3, p.y, p.z + (Math.random() - .5) * .3], v: [0, .4, 0], mau: ['#ffffff', '#fff3b8'], co: .16, co2: .03, song: 500, oi: 'sao', quay: 4 }); if (P.length > n + 1) P.pop(); } } else P.pop(); for (let j = 0; j < n; j++) { if (P[j + 1]) H._dai(M[j], P[j], P[j + 1], Math.max(.015, (o.day || .075) * (1 - j / n * .8)), .9); else M[j].a = 0; } }).then(() => H._bo(M));
  return { tat() { song = 0; } };
};

// miếng đất nổ kèm lớp phép: chùm sao bắn ra, viền sáng mềm, đốm lấp lánh đọng lại
DX.noPhep = (p, loai, o = {}) => { const to = o.to || 1, n = o.n || 16; SAN.hieu.no(p, loai, Object.assign({}, o, { n: Math.round(n * 1.35), to: to * 1.15 }));
  const mau = { gio: ['#ffffff', '#bff3e8', '#7fd0c2', '#fff3b8'], dat: ['#fff3b8', '#ffd36b', '#ffffff'], la: ['#fff3b8', '#c9ffb8', '#ffffff'], manh: ['#ffffff', '#fff3b8'], dien: ['#fff3b8', '#ffffff', '#ffd36b'] }[loai] || ['#ffffff', '#fff3b8'];
  HX.no(p, { n: Math.round(n * 1.2), mau, toc: 3.2 * to, co: .26, song: 520, oi: 'sao', quay: 6 }); HX.no(p, { n: 4, mau: [mau[1]], toc: .3, co: .9 * to, co2: .2, song: 260 }); HX.lapLanh(p, { n: Math.round(n * .7), r: .7 * to, mau }); };

// ===== Bay theo đà (không đi theo đường vẽ sẵn): có vận tốc, gia tốc giới hạn và hướng quay giới hạn =====
// Mỗi điểm mốc kéo con diều tới; nó ôm cua rộng khi đang nhanh, lố qua một chút rồi bẻ lái. Điểm cuối dùng lò xo ít hãm nên dừng có vượt quá rồi lùi về.
// d: [{x,y,z, toc, ban(bán kính coi như tới)}]; o: { v0 (vận tốc đầu), gia (gia tốc), quay (độ/giây tối đa), cuoi: {x,y,z} điểm dừng, ms tối đa }
DX.lai = (a, d, o = {}) => { const n = ++a.n, p = a.g.position, v = o.v0 ? HX.V(o.v0.x, o.v0.y || 0, o.v0.z) : HX.V(0, 0, 0); let i = 0, t0 = 0, dung = 0; const gia = o.gia || 22, ms = o.ms || 3000;
  let xong; const P = new Promise(r => xong = r); tw(ms, k => { if (a.n !== n || dung) return; const t = k * ms, dt = Math.min(.04, (t - t0) / 1000); t0 = t; if (dt <= 0) return;
    if (i < d.length) { const m = d[i], to = HX.V(m.x - p.x, (m.y || 0) - p.y, m.z - p.z), L = to.length(), mx = m.toc || 7; if (L < (m.ban || .55) || (i < d.length - 1 && L < 2.2 && to.x * v.x + to.z * v.z < 0)) { i++; return; }
      const cuoiMoc = i === d.length - 1, vm = cuoiMoc ? Math.min(mx, Math.max(1.5, L * 5)) : mx, muon = to.multiplyScalar(vm / Math.max(L, .001)), da = muon.sub(v), l = da.length(), g = gia * dt; if (l > g) da.multiplyScalar(g / l); v.add(da); }
    else if (o.cuoi) { const c = o.cuoi; v.x += ((c.x - p.x) * 34 - v.x * 5.2) * dt; v.y += (((c.y || 0) - p.y) * 40 - v.y * 6) * dt; v.z += ((c.z - p.z) * 34 - v.z * 5.2) * dt; if (Math.hypot(c.x - p.x, (c.y || 0) - p.y, c.z - p.z) < .03 && v.length() < .12) dung = 1; }
    else dung = 1;
    if (dung) { if (o.cuoi) p.set(o.cuoi.x, o.cuoi.y || 0, o.cuoi.z); xong(); return; } p.addScaledVector(v, dt); if (p.y < 0) { p.y = 0; v.y = Math.max(0, v.y); }
    const sp = Math.hypot(v.x, v.z); if (sp > .4 && o.huong !== false) { let g = Math.atan2(v.x, v.z) / RAD; while (g - a.yaw > 180) g -= 360; while (g - a.yaw < -180) g += 360; const qmax = (o.quay || 520) * dt; a.yaw += Math.max(-qmax, Math.min(qmax, (g - a.yaw) * Math.min(1, dt * 9))); }
    if (o.moi) o.moi(p, v, dt);
  }, 'lin').then(() => { if (a.n === n && o.cuoi && !dung) { const a0 = p.clone(), c = o.cuoi; tw(320, k => { if (a.n === n) p.set(a0.x + (c.x - a0.x) * k, a0.y + ((c.y || 0) - a0.y) * k, a0.z + (c.z - a0.z) * k); }, 'io').then(xong); } else xong(); }); return P; };
// quay mặt về hướng nhà (đường ngắn nhất) có nảy
DX.veHuong = (a, ms = 380) => { let d = a.nha.yaw - a.yaw; d = ((d % 360) + 540) % 360 - 180; const y0 = a.yaw; return tw(ms, k => { a.yaw = y0 + d * k; }, 'back').then(() => { a.yaw = a.nha.yaw; }); };

// ---------- Lướt gió bản quán tính ----------
DB.quetduoi = async function (c) {
  const { a, q, cam, S } = c, lg = a.longGio; cam.nhich({ ve: q, k: .5, gan: 1.5, goc: 8, cao: -4 }, 440);
  // 1. lấy đà hai nhịp: thụp xuống, rồi vọt lên ngửa người, đuôi cuộn cao và tụ sáng; giữ hình một chút trước khi lao
  MEM.clip(a, 'dam', { rig: 'rong',  tu: 0, den: .55, ms: 760, k: 1.5, kc: .9 }); const vt = DX.vetDuoi(a, { giu: 420 }); a.dong({ than: { r: [-10, 0, 0] }, tayT: { r: [0, -26, -20] }, tayP: { r: [0, 26, 20] } }, 200, 'io'); await a.nhun(.7, 170, 'io');
  a.nhun(1.15, 120, 'out'); a.dong({ than: { r: [-26, 0, 0] }, tayT: { r: [0, 30, 40] }, tayP: { r: [0, -30, -40] }, duoi: { r: [70, 0, 0] }, chanT: { r: [46, 0, 0] }, chanP: { r: [46, 0, 0] } }, 260, 'back');
  const tu = HX.phat(420, 70, () => { const d = DX.duoi(a); return { p: d.clone().add(HX.V(HX.R(-.6, .6), HX.R(-.3, .6), HX.R(-.6, .6))), mau: [GIO.lam, GIO.do, GIO.sang, '#fff3b8'], co: HX.R(.12, .22), song: 280, oi: Math.random() < .5 ? 'sao' : 'dom', f: (h, s, k) => { h.p.lerp(DX.duoi(a), .2); } }; });
  await DX.lai(a, [{ x: a.g.position.x, y: 1.05, z: a.g.position.z, toc: 5, ban: .1 }], { ms: 250, quay: 0, huong: false }); a.nhun(1, 200, 'back');
  DX.noPhep(DX.duoi(a), 'gio', { n: 8, luc: 1.3, len: 1.5, to: .7, sao: 0 }); HX.den(DX.duoi(a), GIO.lam, 3, 260); SAN.hieu.bui(a.noi('chan').setY(0), 5); await DX.quay(a, -35, 140, 'io'); await wait(70);
  // 2. lao theo đà: phóng chéo ra một bên rồi bẻ cua vào mục tiêu (cua rộng vì đang nhanh), giãn người
  const dich = a.truoc(q, 1.05), tp = q.g.position, ra = HX.V(tp.x - a.g.position.x, 0, tp.z - a.g.position.z), lc = HX.V(-ra.z, 0, ra.x).normalize().multiplyScalar(.6), giA = a.g.position.clone().lerp(HX.V(dich.x, 0, dich.z), .4); if (giA.clone().add(lc).project(matCD()).y < giA.clone().sub(lc).project(matCD()).y) lc.negate(); const gi = giA.add(lc);
   const vc = DX.vetCanh(a, { rong: .09 }), lt = HX.lapLanhTheo(() => DX.duoi(a), 900, 50); a.nhun(1.18, 90); a.dong({ than: { r: [30, 0, 0] }, duoi: { r: [-34, 0, 0] }, tayT: { r: [0, 18, 26] }, tayP: { r: [0, -18, -26] } }, 140);
  const ff = MEM.clip(a, 'phi', { rig: 'rong',  lap: 1, k: 1, kc: 1.1, toc: 1.3 }); const v0 = HX.V(gi.x - a.g.position.x, 0, gi.z - a.g.position.z).normalize().multiplyScalar(3);
  await DX.lai(a, [{ x: gi.x, y: .9, z: gi.z, toc: 8.5, ban: 1.1 }, { x: dich.x, y: .55, z: dich.z, toc: 11, ban: .35 }], { v0, gia: 60, quay: 1000, ms: 800 });
  // 3. hãm gấp (đuôi văng tới trước theo quán tính) rồi xoay tròn quất: hai vết lưỡi liềm, khựng ở cú chạm
  ff.dung(); MEM.clip(a, 'dam', { rig: 'rong',  tu: .55, den: 1, ms: 520, k: 1.6, kc: 1 }); a.nhun(.8, 70); const ct = q.noi('tam'), h = HX.V(ct.x - a.g.position.x, 0, ct.z - a.g.position.z).normalize(), n0 = [-h.z * .3, 1, h.x * .3], g0 = Math.atan2(h.z, h.x);
  const yaw0 = a.yaw, quay = tw(320, k => { a.yaw = yaw0 + 400 * k; a.ng[2] = -34 * Math.sin(k * Math.PI); }, 'out'); a.nhun(1.1, 120, 'out');
  a.dong({ duoi: { r: [10, 0, 0] }, chanT: { r: [-20, 0, 0] }, chanP: { r: [-20, 0, 0] } }, 120);
  HX.chem(a.g.position.clone().setY(.75), { r: 1.9, n: n0, tu: g0 + 2.2, quet: 4.4, ms: 320, mau: GIO.lam, day: .2, chieu: -1 });
  await wait(120); S.hieu.vet(ct, h, GIO.ngoc, { to: 1.9 }); wait(80).then(() => S.hieu.vet(ct, [-h.x, .3, -h.z], GIO.do, { to: 1.5, lat: 1 })); { HX.chem(ct.clone().setY(.7), { r: 1.4, n: [h.z * .5, 1, -h.x * .5], tu: g0 - 1, quet: 3.4, ms: 280, mau: GIO.do, day: .14 }); }
  DX.noPhep(ct, 'gio', { n: 24, luc: 3.8, len: 3, to: 1.4 }); DX.noPhep(ct, 'manh', { n: 8, luc: 3, to: .9, mau: [GIO.kem, GIO.do, '#f2e2b8'] }); DX.nut(q.noi('chan'), { r: 1.3, n: 7 }); S.hieu.bui(q.noi('chan'), 8);
  HX.chop('#e9fffb', .26, 120); DX.khung(95); cam.rung(lg ? .2 : .16); HX.den(ct, GIO.lam, 7, 300); HX.no(ct, { n: 40, mau: [GIO.sang, GIO.lam, '#ffffff', GIO.do, '#fff3b8'], toc: 6, co: .34, song: 460, oi: 'sao', huong: h, lan: .9, quay: 8 }); HX.vong(ct, { r: 1.7, ms: 360, mau: GIO.lam, n: h.clone().negate(), day: .12 }); DX.giay(ct, 10, { mau: [GIO.do, GIO.kem], toc: 3.2 });
  if (lg) { HX.no(ct, { n: 22, mau: [GIO.vang, '#fff2b0'], toc: 4.5, co: .32, song: 460, oi: 'vet', huong: h, lan: .4 }); S.bien.so(a, 'Gặp Gió', { kieu: 'tot' }); }
  await c.trung(); await quay; HX.bo(lt);
  // 4. dư âm và bật lùi: vết chém dư ảnh, lụa đỏ rơi, đà dội làm diều lùi lại một quãng
  HX.chem(ct.clone().setY(1.0), { r: 1.25, n: [h.z, .6, -h.x], tu: g0 + 1, quet: 3, ms: 260, mau: '#ffffff', day: .1, a: .7 }); HX.no(ct, { n: 12, dac: 1, oi: 'la', mau: [GIO.do, GIO.ngoc], toc: 2, len: .4, co: .2, co2: .18, song: 1300, roi: 1.5, quay: 7, keo: .3 });
  a.dong({ than: { r: [-16, 0, 0] }, duoi: { r: [40, 0, 0] }, chanT: {}, chanP: {}, tayT: { r: [0, 26, 34] }, tayP: { r: [0, -26, -34] } }, 160);
  const lui = HX.V(-h.x * 4.2, 3.2, -h.z * 4.2); await DX.lai(a, [], { v0: lui, ms: 200, huong: false });
  // 5. về: bay vòng cung theo đà, chạm đất có bẹp, nảy, quay mặt
  vc.tat(300); const ff2 = MEM.clip(a, 'phi', { rig: 'rong',  lap: 1, k: .9, kc: 1, toc: 1 }); a.dong({ than: {}, duoi: {}, tayT: {}, tayP: {} }, 360, 'io');
  const mv = a.g.position.clone().lerp(HX.V(a.nha.x, 0, a.nha.z), .5).add(lc.clone().multiplyScalar(-.6)); await DX.lai(a, [{ x: mv.x, y: 1.0, z: mv.z, toc: 8.5, ban: .8 }], { v0: lui.clone().multiplyScalar(.6), gia: 26, quay: 520, ms: 950, cuoi: { x: a.nha.x, y: 0, z: a.nha.z } });
  ff2.dung(); vt.tat(260); SAN.hieu.bui(a.noi('chan'), 5); a.ng = [0, 0, 0]; await a.nhun(.78, 90); a.nhun(1, 260, 'back'); await DX.veHuong(a, 280);
};

MUA.dieu = {
  quetduoi: m => DB.quetduoi(m.c), thoidat: m => DB.thoidat(m.c), tiengsao: m => DB.tiengsao(m.c), baove: m => DB.baove(m.c),
  // No Gió Lên Cao: hút gió căng phồng, vút thẳng lên trời khuất khung, rồi hoá mũi tên bổ nhào kéo theo đuôi sao
  async dieu_cuoi(m) {
    const { a, q } = m; m.may('minh'); m.tu('hit', 380); m.tich(() => a.noi('tam'), 620, { to: 1.1 }); m.loc(a, { cao: 1.5, r: 1, ms: 820, vun: 'la', mauVun: '#8fca5c' }); await a.nhun(1.16, 520, 'io'); await a.nhun(.7, 140, 'io');
    const v = m.vet('tam', { rong: .26, giu: 520, dai: 5 }); m.tu('bayToi', 90); m.no(m.dat(a).setY(.2), 1, { vong: 0, khung: 0 }); m.H.bui(m.dat(a), 12); m.cam.nhich({ ve: [a.nha.x, 4.2, a.nha.z], k: .6, gan: .95, cao: -12 }, 360); a.ng[0] = -40; await m.len(6.2, 420, { ease: 'in' }); a.ng[0] = 0;
    HX.chop('#eafff9', .22); HX.no(a.noi('tam'), { n: 26, mau: m.C, toc: 5, co: .34, song: 620, oi: 'sao' }); const d = a.truoc(q, .5); a.di({ x: d.x - .2, z: d.z, y: 6 }, 1); m.may('thap', q, 260); HX.vong(q.noi('dinh').setY(5.4), { r: 2, ms: 420, mau: m.C[0], n: [0, 1, 0] }); await m.w(210);
    for (let i = 0; i < 3; i++) wait(i * 70).then(() => HX.vong(q.noi('tam').setY(4.4 - i * 1.3), { r: 1.1 - i * .2, ms: 260, mau: m.C[i % 2], n: [0, 1, 0] })); await m.bonhao(q, { ms: 260, cach: .55 }); m.no(q, 3); m.chay(q, q, 6, 420, (p, k, i) => m.H.no([p.x + Math.cos(i) * k * 1.9, .2, p.z + Math.sin(i) * k * 1.9], 'gio', { n: 8, to: .7 })); m.hat(q, { cao: 1.3, lui: .7 }); await m.trung(); v.tat(300);
    m.du(q, 'giay', { n: 22, r: 1.5 }); m.du(q, 'la', { n: 16, r: 1.6 }); await m.w(220); await m.ve('bay'); },
  // Thổi Dạt Trơ Cành: quạt một cái bằng cả sải cánh, áo giáp phép của địch bong từng mảnh bay ngược ra sau
  async thoidat_1(m) {
    const { a, q } = m; m.may('gan'); const d = a.truoc(q, 2.5); await m.lao(d, { y: .7, cao: 1, cong: 1 }); m.huong(q, 120); m.tu('gio', 260, 1.25); m.hut(() => a.noi('tam'), 320, { n: 90, r: 1.5 }); await a.nhun(1.14, 300, 'io'); await m.w(70); m.tu('bo', 90, 1.3); a.nhun(.84, 80); const t = q.noi('tam'), s = a.noi('tam'), h = t.clone().sub(s).setY(0).normalize();
    for (const k of [-.5, 0, .5]) m.ban('khoi', s.clone().add(v3(-h.z * k * 2, 0, h.x * k * 2)), t.clone().add(v3(-h.z * k, k * .3, h.x * k)), { n: 10, ms: 260, bay: 260, mau: GIO_DAT, co: .42 }); m.songAm(s, t, { n: 3, r: 1.5, nhip: 70, ms: 300 }); await m.w(250); m.no(q, 2, { huong: h, lan: .5 }); m.vun('manh', q, 16, { v: 3, huong: h, mau: ['#ffe9a3', '#9ffff0', '#ffd0c0'], co: .24 }); m.vun('la', q, 16, { v: 3.4, huong: h, co: .22 }); q.dong({ than: { r: [-22, 0, 0] } }, 90).then(() => wait(360)).then(() => q.dong({ than: {} }, 260)); m.trung(); m.chay(t, t.clone().addScaledVector(h, 2.6), 5, 300, p => HX.no(p, { n: 7, mau: m.C, toc: 2, co: .3, song: 420, oi: 'vet', huong: h, lan: .3 }));
    await m.w(300); m.tu('dang', 200); await m.trung(); m.du(q, 'la', { n: 20, r: 1.4, mau: ['#c9b48a', '#8fca5c'] }); await m.ve('vong'); },
  // Gió Xoáy Trời: Diều xoay tít giữa phe địch thành mắt bão, kéo cả ba dồn vào rồi hất tung
  async dieu_gioxoay(m) {
    const { a, ds } = m, M = m.giua(); m.may('rong'); m.tu('thup', 200); await a.nhun(.74, 220, 'io'); await m.lao(M, { y: 1.1, cao: 1.6, cong: 1, tu: 'bayToi' }); m.tu('dang', 120, 1.3); const v = [1, -1].map(s => m.vet(() => DX.canh(a, s), { rong: .2, giu: 420 })), x = m.xoay(5, 1150, 'io'); m.loc(M, { cao: 3, r: 1.5, ms: 1200, vun: 'la', mauVun: '#8fca5c' }); m.chay(M, M, 8, 900, (p, k, i) => m.cam.rung(.04 + k * .05));
    ds.forEach((q, i) => { const p = m.p(q); HX.phat(900, 40, () => ({ p: [p.x + R26(-.5, .5), R26(.1, 1.4), p.z + R26(-.5, .5)], mau: m.C, co: .28, song: 420, oi: 'vet', xoay: { c: M, w: 5, len: .4 } })); const L = q.lat.position, h = v3(M.x - q.g.position.x, 0, M.z - q.g.position.z).multiplyScalar(.34).applyAxisAngle(v3(0, 1, 0), -q.yaw * RAD), n = q.tdN = (q.tdN || 0) + 1; q.nhamT = 900; tw(820, k => { if (q.tdN === n) L.set(h.x * k, .12 * Math.sin(k * 9 + i) + .1, h.z * k); }, 'io'); }); await m.w(860);
    m.no(M.clone().setY(.8), 2, { vong: 0 }); ds.forEach(q => { m.no(q, 1, { khung: 0 }); m.hat(q, { cao: 1.5, lui: .3, xoay: 1 }); }); m.trung(); m.songAm(M.clone().setY(.4), M.clone().setY(3.6), { n: 4, r: 1.9, nhip: 60, ms: 380 }); await x; v.forEach(z => z.tat(200)); await m.trung(); m.du(M, 'la', { n: 34, r: 2.4 }); await m.ve('bay'); },
  // Quệt Đuôi Lượn: chao nghiêng như tờ giấy, lướt qua lại hai lần; cú quất đến từ bên kia khi bóng giấy còn đứng bên này
  async quetduoi_2(m) {
    const { a, q } = m, t = m.dat(q), T = m.H._truc(); m.may('gan'); m.huong(q); m.tu('nghiengT', 200, 1.6); await m.len(.7, 240); const h = t.clone().sub(m.dat(a)).normalize(), n = v3(-h.z, 0, h.x), phia = n.clone().dot(v3(...T.g)) > 0 ? 1 : -1, C = t.clone().addScaledVector(h, -1.05).addScaledVector(n, 1.0 * phia), L = 2.5; let goc = 0, tru = 0, lich = [], on = 1; const g0 = Math.atan2(-h.z, -h.x);
    // dải đuôi lụa dài, nơ giấy buộc dọc dải, lúc bay thì thả theo đường bay
    const gocD = () => m.o('duoi2', [0, 0, 0]), huong = u => { const i = Math.min(lich.length - 1, u * 15 | 0); return lich[i] || [goc, 0]; }; let D0 = gocD(); const D = u => { const [g, k] = huong(u), p = D0; const r = L * u; return v3(p.x + Math.cos(g) * r, Math.max(.12, p.y + .15 + (.25 * Math.sin(u * 9 - tru * 10) * (1 - k) + .25 * k) * u), p.z + Math.sin(g) * r); }; goc = g0; HX.them(dt => { if (!on || !m.con) return 1; tru += dt / 1000; D0 = gocD(); lich.unshift([goc, dap]); if (lich.length > 16) lich.pop(); }); let dap = 0; const R1 = m.net(D, { n: 30, r: .11, mau: ['#e2402f', '#ff7a5a'] }), R2 = m.net(u => D(u).add(v3(0, .13, .05)), { n: 24, r: .06, mau: ['#fff4d6', '#ffd36b'] }); R1.den(1); R2.den(1); const No = [.3, .5, .7, .88].map(u => { const x = m.vat('togiay', .34); HX.them(() => { if (!x.parent) return 1; x.position.copy(D(u)); x.rotation.set(1.2, goc * 2 + u * 5, .4); }); return x; });
    m.tu('nghiengP', 180, 1.8); await a.di({ x: C.x, z: C.z, y: .55, yaw: a.huongToi(q) }, 360, { ease: 'io', cao: .35 }); m.tu('nghiengT', 90, 2.1); const kq = Math.atan2(t.z - C.z, t.x - C.x), cg = phia; const A = kq - cg * 2.2, d0 = Math.atan2(Math.sin(A - goc), Math.cos(A - goc)), s0 = goc; await tw(150, k => { goc = s0 + d0 * k; }, 'io');
    // quất: cả người vặn một vòng, dải đuôi vụt ngang mặt địch
    const y0 = a.yaw, s1 = goc; let trung = 0; m.S.am('ko'); await tw(300, k => { dap = Math.sin(k * 3.14); goc = s1 + cg * 4.6 * k; a.yaw = y0 - cg * 360 * k; if (!trung && k > .6) { trung = 1; m.no(q, 2, { huong: n.clone().multiplyScalar(-phia), lan: .5 }); m.chem(q, { m1: '#ff7a5a', r: 1.5, h: [1, .1, 0] }); m.du(q, 'giay', { n: 18 }); m.trung(); q.dong({ dau: { r: [0, 46 * cg, 12] }, goc: { r: [0, 24 * cg, 0] } }, 70).then(() => q.dong({ dau: {}, goc: {} }, 380, 'back')); } }, 'lin'); dap = 0;
    // thân gập lại như tờ giấy, lách vụt ra sau lưng địch rồi mới vòng về
    m.tu('bayToi', 90, .8); const B = t.clone().addScaledVector(h, 1.3).addScaledVector(n, -1.1 * phia), ch = duongCong([a.g.position.clone(), t.clone().addScaledVector(n, 1.35 * phia).addScaledVector(h, .1).setY(.9), B.clone().setY(1.5)]); m.lon(1, 420, 2); const tr = m.vet('tam', { rong: .16, giu: 360, m1: '#ffffff', m2: '#ffd9c0' }); await tw(430, k => { const p = ch(k), w = ch(Math.max(0, k - .08)); a.g.position.copy(p); goc = Math.atan2(w.z - p.z, w.x - p.x); }, 'out'); m.hien('tengiay', a.noi('tam'), { to: .8, yaw: a.yaw, giu: 260 }); tr.tat(200); await m.trung(); R1.tat(280); R2.tat(280); No.forEach(x => m.co(x, 0, 200, 'in').then(() => m.bo(x))); await m.ve('vong'); on = 0; },
  // Lượn Nối Nhịp: bút chì khổng lồ phác nét đường bay trong không khí, diều lao theo đúng nét đó, nét vẽ bén lửa sáng
  async dieu_noinhip(m) {
    const { a, q } = m, P = a.noi('tam'), t = q.noi('tam'), n = v3(-(t.z - P.z), 0, t.x - P.x).normalize(), D = k => P.clone().lerp(t, k).add(v3(n.x * Math.sin(k * 6.28) * .9, Math.sin(k * 3.14) * 1.1, n.z * Math.sin(k * 6.28) * .9)); m.may('rong'); m.tu('gio', 220); const but = m.hien('butchi', D(0), { to: 2.6, ms: 140 }); let k0 = 0; const net = m.net(D, { n: 34, r: .1, mau: ['#5a5470', '#6e6888'] });
    await tw(520, k => { k0 = k; net.den(k); if (but) { but.rotation.set(.35, 0, -.45 + Math.sin(k * 46) * .16); but.position.copy(D(k)); } }, 'io'); if (but) but.tat(140); m.du(t, 'sao', { n: 8, r: .5 }); await a.nhun(.8, 90); const v = m.vet('tam', { rong: .28, giu: 360 }); m.tu('bayToi', 100); const i0 = ++a.n; let cu = a.yaw; await tw(360, k => { if (a.n !== i0) return; const p = D(k * .93), p2 = D(Math.min(1, k * .93 + .03)); a.g.position.set(p.x, Math.max(0, p.y - .7), p.z); cu += leGoc(Math.atan2(p2.x - p.x, p2.z - p.z) / RAD - cu); a.yaw = cu; }, 'in');
    m.no(q, 2); m.chem(q, { r: 1.5 }); wait(90).then(() => m.chem(q, { r: 1.1, chieu: -1, m1: '#ffffff' })); net.tat(300); await m.trung(); v.tat(260); m.du(q, 'giay', { n: 12 }); m.tu('ngua', 120); await m.ve('lon'); },
  // Tiếng Sáo Giờ Ra Chơi: trống trường điểm ba hồi, trang vở bay thành vòng quanh cả đội rồi gấp thành chong chóng
  async tiengsao_2(m) {
    const { a, ds } = m, T = m.H._truc(), p = v3(...T.p).setY(0).normalize(), g = v3(...T.g).setY(0).normalize(), M = m.giua(ds), E = m.S.cons.filter(c => c.side !== a.side), X = E.length ? m.giua(E) : M.clone().add(v3(a.s * 6, 0, 0)), O = M.clone().lerp(X, .28).addScaledVector(g, -2.1), e = p.clone().multiplyScalar(-.94).addScaledVector(g, .5).normalize(); m.may('rong', a);
    // trống trường thật: tang đỏ treo trên giá gỗ giữa khoảng sân trống bên phe mình, không đè vào địch
    const yaw = Math.atan2(-e.z, e.x) / RAD, H = 2.55, TR = m.hien('trongtruong', O, { to: H, chan: 1, yaw, ms: 320 }), k0 = TR ? TR.k26 : 1, mat = O.clone().addScaledVector(e, .9 * k0).setY(1.15 * k0), N = mat.clone().addScaledVector(e, 1.2); m.H.bui(O, 8); m.mayCao(O.clone().lerp(M, .3), 1.5, 1.15, 460); const qy = Math.atan2(-e.x, -e.z) / RAD; await a.di({ x: N.x, z: N.z, y: .35, yaw: a.yaw + leGoc(qy - a.yaw) }, 480, { cao: 1, ease: 'io' });
    // dùi cầm ở chóp cánh: giơ cao quá vai rồi bổ thẳng vào giữa mặt trống
    const D = m.vat('duitrong', 1.15), tay = () => a.noi([-.72, .86, .28]); let s = 0; const W = v3(), datD = () => { if (!D || !D.parent) return 1; const h = tay(), den = mat.clone().addScaledVector(e, .02), cao = h.clone().addScaledVector(e, .35).add(v3(0, 1, 0)); W.lerpVectors(cao, den, s).sub(h); const l = .98 * D.k26; if (s > .96) { D.position.copy(den).addScaledVector(W.normalize(), -l * .78); } else D.position.copy(h); D.quaternion.setFromUnitVectors(v3(0, 0, 1), W.normalize()); }; HX.them(datD); const gio_ = (k, ms) => m.dong({ tayP: { r: [-30 * k, 0, -70 * k] }, tayT: { r: [0, 0, 24 * k] }, than: { r: [-12 * k, 26 * k, 0] } }, ms), bo_ = () => m.dong({ tayP: { r: [20, -46, 26] }, tayT: { r: [0, 0, 30] }, than: { r: [14, -22, 0] } }, 75); const giay = [];
    for (let i = 0; i < 3; i++) { gio_(1, 210); a.nhun(1.08, 200); await tw(230, k => { s = (i ? 1 : 0) * (1 - k); }, 'out'); await m.w(70); bo_(); await tw(85, k => { s = k; }, 'in'); m.S.am('ko'); m.rung(.13); if (TR) tw(260, k => { TR.rotation.z = .045 * Math.sin(k * 22) * (1 - k); TR.scale.set(k0 * (1 + .06 * Math.sin(k * 20) * (1 - k)), k0, k0); }, 'lin'); HX.no(mat, { n: 18, mau: ['#fff0c8', '#ffd36b', '#e23a2a'], toc: 5, co: .36, song: 380, oi: 'vet' }); for (const z of [1, -1]) for (let j = 0; j < 2; j++) wait(j * 90).then(() => { if (!m.con) return; const o = O.clone().addScaledVector(e, z * .95 * k0).setY(mat.y); m.vongDat(o, o.clone().addScaledVector(e, z * 1.5), { r0: .55, r: 1.5 + j * .5, ms: 420, n: 20, day: .14, mau: j ? ['#ffd36b', '#fff3d0'] : ['#e23a2a', '#ff9a7a'] }); }); m.du(mat, 'not', { n: 7, r: .9 });
      // cả đội nhún nhảy theo từng tiếng trống, mỗi tiếng thêm một lớp vở bay
      ds.forEach((b, j) => { if (b !== a) wait(60 + j * 40).then(() => { b.nhun(.78, 70).then(() => b.nhun(1.06, 110)).then(() => b.nhun(1, 120)); m.cho(b, 300, k => [0, .5 * Math.sin(k * 3.14), 0], 'lin'); m.H.bui(m.dat(b), 2); }); giay.push(m.vanh(['togiay', 'tengiay'], 2, () => b.noi('tam'), { r: 1.0 + i * .12, toc: 3.4 + i, to: .44, cao: -.3 + i * .35, song: .2, goc: i * 1.1 })); }); await m.w(i < 2 ? 250 : 120); }
    ds.forEach(b => { m.vongOm(b, ['#7fe0d0', '#ffffff', '#ffd36b'], { n: 2 }); m.du(b, 'giay', { n: 9 }); }); gio_(.6, 200); tw(200, k => { s = 1 - k; }, 'out'); await m.trung(); await m.w(420); giay.forEach(x => x.tat()); if (D) D.tat ? D.tat() : m.co(D, 0, 200, 'in').then(() => m.bo(D)); if (TR) TR.tat(260); await m.ve('bay'); },
  // Gấp Rồi Phóng: giấy vở quấn quanh người, gấp nếp rồi bật ra thành máy bay giấy khổng lồ xuyên thủng hàng địch
  async phonggiay(m) {
    const { a, q } = m; m.cam.nhich({ ve: a, k: .5, gan: 1.12, cao: 2 }, 420); const g = m.vanh('togiay', 7, a, { r: 1.5, toc: 9, to: .6, hep: 1 }); m.hut(() => a.noi('tam'), 700, { n: 80, r: 1.4 }); await m.len(1.1, 420); for (let i = 0; i < 3; i++) { a.nhun(.6, 70).then(() => a.nhun(1.1, 80)); m.tu(i % 2 ? 'om' : 'dang', 70, 1.3); m.S.am('card'); g.r(1.2 - i * .4); await m.w(150); } g.tat();
    const mb = m.hien('maybaygiay', a.noi('tam'), { to: 3.2, ms: 160 }), d = m.p(q); HX.chop('#ffffff', .25); m.no(a, 1, { khung: 0, mau: ['#fff4d6', '#ffffff', '#f2e2b8'] }); tw(140, k => a.lat.scale.setScalar(a.to * (1 - .98 * k)), 'in'); m.huong(q, 120); if (mb) mb.rotation.y = a.huongToi(q) * RAD; await m.w(260); m.cam.nhich({ ve: q, k: .55, gan: 1.2, cao: -14, goc: -14 }, 260); await a.nhun(.86, 100);
    const h = v3(d.x - a.g.position.x, 0, d.z - a.g.position.z).normalize(), xa = v3(q.g.position.x, 0, q.g.position.z).addScaledVector(h, 2.6), v = [1, -1].map(s => m.vet(() => a.noi('tam').add(v3(-h.z * s * .9, .1, h.x * s * .9)), { rong: .16, giu: 520, dai: 5, m1: '#ffffff', m2: '#66dec8' })); HX.them(() => { if (!mb || !mb.parent) return 1; mb.position.copy(a.noi('tam')); mb.position.y += .15; mb.rotation.y = a.yaw * RAD; }); wait(215).then(() => { m.no(q, 3, { huong: h, lan: .4 }); m.hat(q, { cao: 1.2, lui: 1 }); m.trung(); m.du(q, 'giay', { n: 40, r: 1.6 }); });
    await m.lao(xa, { y: .5, toc: 17, gia: 260, xuyen: 1, tu: 'bayToi', ms: 480 }); v.forEach(z => z.tat(420)); if (mb) { m.vun('manh', mb.position, 16, { v: 3, mau: ['#fff4d6', '#ffffff'], co: .24 }); m.bo(mb); } tw(160, k => a.lat.scale.setScalar(a.to * (.55 + .45 * k)), 'back'); m.du(a, 'giay', { n: 18 }); await m.trung(); m.lon(1, 420, 2); await m.ve('vong'); }
};
