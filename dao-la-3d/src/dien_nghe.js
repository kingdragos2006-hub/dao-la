// ===== Nghê Con: chó sư tử đất nung gác cổng đình. Chạy kiểu chó con phi nước đại, ngoạm, trừng mắt, giậm sân, dựng cổng =====
// Chiều xoay: tay X âm là giơ ra trước, chân X dương là duỗi ra sau, ham X dương là há, dau X âm là ngửa, than X âm là chồm lên hai chân sau
(() => {
  const kep = (v, a, b) => v < a ? a : v > b ? b : v, mem = k => { k = kep(k, 0, 1); return k * k * (3 - 2 * k); };

  // ---- lúc đứng chờ ---- chuông và bờm là con lắc thật: đu theo mọi cử động, kể cả lúc đánh
  NGHI.nghe = (c, t, q) => {
    const A = n => c.A[c.k[n]].r, p = c.g.position, m = c.nLac || (c.nLac = { t, p: p.clone(), v: [0, 0, 0], x: 0, z: 0, vx: 0, vz: 0, b: 0, vb: 0 }), dt = kep(t - m.t, 0, .05); m.t = t;
    const yen = 1 - kep((Math.abs(A('dau')[0]) + Math.abs(A('than')[0]) + Math.abs(A('goc')[0])) / 8, 0, 1); // đang diễn thì thôi nghiêng đầu ngó nghiêng
    const vong = t / 4.6, so = Math.floor(vong), f = vong - so, ben = Math.sin(so * 12.9 + 1.3) > 0 ? 1 : -1, le = so % 2, ngo = le ? 0 : mem(f / .07) * (1 - mem((f - .34) / .09)) * yen * q; // lượt chẵn: nghiêng đầu tò mò, vẫy đuôi rối rít
    const ru = le ? mem(f / .04) * (1 - mem((f - .13) / .09)) * yen * q : 0, lac = Math.sin(t * 27) * ru; // lượt lẻ: rũ bờm từ đầu tới mông như chó vừa tắm xong, nhìn từ sau lưng cũng thấy
    const th = Math.sin(t * 2.3), nd = -2.5 * ngo;
    if (dt > 0) { // con lắc: gia tốc của cả con (theo hướng nó nhìn) cộng độ ngả của ngực
      const g = c.yaw * Math.PI / 180, v = [(p.x - m.p.x) / dt, (p.y - m.p.y) / dt, (p.z - m.p.z) / dt], a = v.map((x, i) => kep((x - m.v[i]) / dt, -60, 60)); m.v = v; m.p.copy(p); const tr = a[0] * Math.sin(g) + a[2] * Math.cos(g), ng = a[0] * Math.cos(g) - a[2] * Math.sin(g), doc = A('than')[0] + A('goc')[0] + c.ng[0], nghieng = A('than')[2] + A('goc')[2] + c.ng[2];
      m.vx += (-190 * (m.x + kep(doc, -30, 40) * .8) - 7 * m.vx + tr * 26) * dt; m.vz += (-190 * (m.z + nghieng * .8) - 7 * m.vz - ng * 26 + ngo * ben * 300 * (f < .05 ? 1 : 0)) * dt; m.x += m.vx * dt; m.z += m.vz * dt; if (m.x > 5) { m.x = 5; m.vx *= -.45; } if (m.x < -55) { m.x = -55; m.vx *= -.3; } m.z = kep(m.z, -42, 42);
      m.vb += (-260 * m.b - 15 * m.vb - a[1] * 5) * dt; m.b = kep(m.b + m.vb * dt, -9, 9);
    }
    const v = Math.sin(t * 7.5); const dv = 17 + 17 * ngo, nho = Math.abs(Math.sin(t * 7.5)) * ngo * .035; // nhìn từ sau thì thấy bờm, mông và đuôi: đuôi vẫy, mông đưa theo
    c.set('goc', [0, 0, -lac * 2.2], null, [1 - th * .018 * q - nho * .5, 1 + th * .034 * q + nho, 1 - th * .018 * q - nho * .5]); c.set('than', [Math.sin(t * 1.15) * .8 * q, v * (1.4 + 3 * ngo) * q, Math.sin(t * 1.15 + 1) * 2.2 * q + lac * 3.5]);
    c.set('dau', [(Math.sin(t * 2.3 - .6) * 1.8 + nd) * q + 5 * ru, (Math.sin(t * .8) * 12 * (1 - ngo) + 9 * ben * ngo) * q + lac * 5, 15 * ben * ngo + lac * 9]);
    c.set('duoi', [(Math.sin(t * 7.5 + .8) * 3 - 6 - 8 * ngo) * q, -v * dv * q - lac * 14, (-5 - v * 5) * q]);
    const k = 1 + (Math.sin(t * 2.3 - .9) * .022 + ngo * .02) * q + ru * .06; c.set('bom', [m.b * .55, lac * 3, Math.sin(t * 2.3 - 1.2) * 1.2 * q - Math.sin(t * 27 - 1.1) * ru * 11], null, [k, k, 1 + (k - 1) * .6]);
    c.set('ham', [(1.5 + 1.5 * Math.sin(t * 4.6)) * q + 5 * ngo, 0, 0]); c.set('chuong', [m.x + Math.sin(t * 2.3 - 1.4) * 1.5 * q, 0, m.z + Math.sin(t * 1.7) * 4 * q + lac * 20]); c.set('tayT', [0, 0, th * .8]); c.set('tayP', [0, 0, -th * .8]);
  };

  // ---- dụng cụ ----
  const DUOI = { r: [22, 0, 0] };
  const THU = { goc: { r: [5, 0, 0], s: [1.09, .84, 1.09] }, than: { r: [7, 0, 0] }, dau: { r: [-9, 0, 0] }, tayT: { r: [-10, 0, 0] }, tayP: { r: [-10, 0, 0] }, chanT: { r: [-8, 0, 0] }, chanP: { r: [-8, 0, 0] }, duoi: { r: [12, 0, 0] }, ham: {}, bom: { s: .98 } }; // thu mình lấy đà
  const DUOI_NGUOI = (l = 0) => ({ goc: { r: [-13, 0, 0], s: [.95, .97, 1.12] }, than: { r: [-4, 0, 0] }, dau: { r: [6, 0, 0] }, tayT: { r: [-58 + l, 0, 4] }, tayP: { r: [-48 - l, 0, -4] }, chanT: { r: [46 - l, 0, 0] }, chanP: { r: [38 + l, 0, 0] }, duoi: { r: [30, 0, 0] }, ham: { r: [9, 0, 0] }, bom: { s: [.99, .99, 1.03] } }); // bung ra, hai tay với tới, hai chân đạp duỗi
  const CHAM_TRUOC = (l = 0) => ({ goc: { r: [13, 0, 0], s: [1.02, 1, .97] }, than: { r: [3, 0, 0] }, dau: { r: [-12, 0, 0] }, tayT: { r: [-14 + l, 0, 0] }, tayP: { r: [-4 - l, 0, 0] }, chanT: { r: [-44, 0, 0] }, chanP: { r: [-36, 0, 0] }, duoi: { r: [4, 0, 0] }, ham: { r: [4, 0, 0] }, bom: { s: 1.02 } }); // hai tay chạm đất trước, chân sau thu lên
  const DUNG = { goc: {}, than: {}, dau: {}, tayT: {}, tayP: {}, chanT: {}, chanP: {}, duoi: {}, ham: {}, bom: {} };
  // một nhịp phi: bung người, bay, tay chạm đất trước rồi chân sau dồn tới. cuoi: hạ xuống đứng luôn
  async function nhip(a, H, den, ms, cao, { cuoi, bui = 4, l = 0 } = {}) {
    const di = a.di(den, ms, { cao, ease: 'lin' }); a.dong(DUOI_NGUOI(l), ms * .42); await wait(ms * .52); a.dong(CHAM_TRUOC(l), ms * .4, 'io'); await di; if (bui) H.bui(a.noi([0, 0, .3]), bui);
    if (cuoi) a.dong({ ...DUNG, goc: { s: [1.09, .86, 1.09] }, than: { r: [5, 0, 0] }, dau: { r: [6, 0, 0] } }, 60).then(() => a.dong({ goc: {}, than: {}, dau: {} }, 145, 'back')); else a.dong({ goc: { r: [2, 0, 0], s: [1.06, .88, 1.05] }, chanT: { r: [-14, 0, 0] }, chanP: { r: [-10, 0, 0] } }, 55);
  }
  const goc = (A, B) => Math.atan2(B.x - A.x, B.z - A.z) / RAD, le180 = d => { d %= 360; return d > 180 ? d - 360 : d < -180 ? d + 360 : d; }, gan = (y, ve) => ve + le180(y - ve); // gan: quay đường ngắn
  const cho = c => ({ x: c.g.position.x, z: c.g.position.z }), CHAN = c => c.diem.beo * .85 + .52; // khoảng cách để người không cạ vào con c
  // đường phi cong từ chỗ đang đứng tới T, lượn qua khe trống, không cắt qua con nào. Trả về các chỗ chạm đất
  function duong(a, T, q) {
    const A = cho(a), dx = T.x - A.x, dz = T.z - A.z, l = Math.hypot(dx, dz) || .01, L = SAN.cons.filter(c => c !== a); let tot = null;
    for (const u of [.5, .35, .65]) for (let w = -3; w <= 3; w += .3) {
      const M = { x: A.x + dx * u - dz / l * w, z: A.z + dz * u + dx / l * w }; let d = Math.abs(w) * .35 + Math.abs(u - .5) * .3 + Math.max(0, Math.abs(M.x) - 3.4) + Math.max(0, Math.abs(M.z) - 3.8);
      for (let i = 1; i < 12; i++) { const k = i / 12, x = (1 - k) ** 2 * A.x + 2 * k * (1 - k) * M.x + k * k * T.x, z = (1 - k) ** 2 * A.z + 2 * k * (1 - k) * M.z + k * k * T.z; for (const c of L) { if (c === q && k > .7) continue; const h = CHAN(c) - Math.hypot(c.nha.x - x, c.nha.z - z); if (h > 0) d += h * (c.song ? 4 : 2); } }
      if (!tot || d < tot.d) tot = { d, M };
    }
    const n = l > 7.4 ? 3 : l > 1.9 ? 2 : 1, M = tot.M, P = []; for (let i = 1; i <= n; i++) { const k = i / n; P.push({ x: (1 - k) ** 2 * A.x + 2 * k * (1 - k) * M.x + k * k * T.x, z: (1 - k) ** 2 * A.z + 2 * k * (1 - k) * M.z + k * k * T.z }); } P.ms = kep(140 + l / n * 21, 165, 225); return P;
  }
  // con c che chỗ (x, z) mất bao nhiêu phần khi nhìn từ góc máy m (them: tính cả biển tên). Máy ngước càng cao thì bóng che càng ngắn
  const khuat = (c, x, z, m, them = 0) => { const g = m.goc * RAD, ux = Math.sin(g), uz = Math.cos(g), dx = c.g.position.x - x, dz = c.g.position.z - z, t = dx * ux + dz * uz, xa = (them ? 2.7 : 1.75) / Math.tan(m.cao * RAD); return t < .2 || t > xa ? 0 : Math.max(0, 1 - Math.abs(dx * uz - dz * ux) / (CHAN(c) + .1 + them)) * Math.sqrt(1 - t / xa); };
  // chỗ đứng cắn q: quanh q, chọn phía không dính con nào, không quay lưng về máy (góc máy m) và không phải chạy vòng ra sau lưng địch
  function choCan(a, q, r, m) {
    const p = q.nha, b = goc(a.nha, p); let tot = null; for (let e = -80; e <= 80; e += 5) { const y = b + e, x = p.x - Math.sin(y * RAD) * r, z = p.z - Math.cos(y * RAD) * r; let d = (e / 80) ** 2 * .5 - Math.cos((y - m.goc) * RAD) * .9 + Math.max(0, Math.abs(x) - 3.6) + Math.max(0, Math.abs(z) - 4); for (const c of SAN.cons) if (c !== a && c !== q) d += Math.max(0, CHAN(c) + .1 - Math.hypot(c.nha.x - x, c.nha.z - z)) * 4 + khuat(c, x, z, m) * 1.8; d += khuat(q, x, z, m) * 1.7; if (!tot || d < tot.d) tot = { d, x, z, y }; } return tot;
  }
  // chỗ giậm sân: khoảng trống giữa hai phe, không bị ai che mà cũng không che ai. Người quay về đám địch, chếch về phía máy cho thấy mặt
  function choGiam(a, m) {
    const s = a.s, D = SAN.cons.filter(c => c.side !== a.side), t = { x: 0, z: 0 }; for (const c of D) { t.x += c.nha.x / D.length; t.z += c.nha.z / D.length; } let tot = null;
    for (let x = -1.2; x <= .7; x += .2) for (let z = -2.2; z <= 2.2; z += .2) { const X = x * s, Z = z * s, ta = { g: { position: { x: X, z: Z } }, diem: a.diem }; let d = Math.hypot(x + .1, z * .8) * .2; for (const c of SAN.cons) if (c !== a) { d += Math.max(0, CHAN(c) + .75 - Math.hypot(c.nha.x - X, c.nha.z - Z)) * 3 + khuat(c, X, Z, m, .3) * 2; if (c.side !== a.side) d += khuat(ta, c.nha.x, c.nha.z, m) * 1.4; } if (!tot || d < tot.d) tot = { d, x: X, z: Z }; }
    const y = goc(tot, t), e = le180(m.goc - y); tot.y = y + Math.sign(e) * kep(Math.abs(e) - 35, 0, 32); return tot;
  }
  // phi theo các chặng P, chặng chót hạ xuống nhìn hướng y
  async function phi(a, H, P, y, o = {}) { for (let i = 0; i < P.length; i++) { const cuoi = i === P.length - 1; await nhip(a, H, { ...P[i], yaw: gan(cuoi ? y : goc(cho(a), P[i]), a.yaw) }, P.ms, .3 + P.ms * .0007, { bui: 3, l: i % 2 ? 8 : 0, cuoi: cuoi && o.cuoi, ...(cuoi ? o : {}) }); } }
  // phi về nhà, nhịp chót xoay về hướng đứng
  async function veChuong(a, H) { const n = a.nha; const P = duong(a, n); P.ms *= .9; await phi(a, H, P, n.yaw, { cuoi: 1 }); await wait(155); a.yaw = n.yaw; }
  // mảnh gốm ngậm trong miệng, theo miệng tới khi nhả
  function mieng(H, a, mau) { const m = H._m('manh', mau, 1.05), d = H.doi, o = { m, giu: 1 }, q = new THREE.Quaternion(), z = new THREE.Quaternion().setFromEuler(new THREE.Euler(.5, .3, .6)); H._chay(1500, () => { if (!o.giu || m.chet) return; const p = a.noi('ham'); const w = a.B[a.k.dau]; w.getWorldQuaternion(q); const v = new THREE.Vector3(0, .02, .42).applyQuaternion(q); m.x = p.x + v.x; m.y = p.y + v.y; m.z = p.z + v.z; m.q.copy(q).multiply(z); m.a = m.b = m.c = o.to || .001; }); o.nha = () => { if (!o.giu) return; o.giu = 0; if (d !== H.doi) return; H._bo(m); H._h('manh', m.x, m.y, m.z, a.s * -.6, 2.6, .8, .4, mau, { l: .7 }); }; return o; }

  DIEN.nghe = {
    // Cắn Gốm: phi tới hông địch, há to ngoạm một miếng, giằng ra, tha về
    async cangom(c) {
      const { a, q, H, cam } = c, r = q.diem.beo * .55 + .86, T = choCan(a, q, r, cam.vua(gocCD(), cam.xem ? GOC_XEM.cao : GOC_MAY.cao)), P = duong(a, T, q), cuoi = P.pop(), ms = P.ms = P.ms || 200, sg = le180(gocCD() - T.y) > 0 ? 1 : -1; // sg: bên nào của nó là phía máy
      a.chop = 2200; a.dong(THU, 90); cam.nhich({ ve: q, k: .4, gan: 1.25, cao: -3 }, 420); await wait(92); await phi(a, H, P, P[0] ? goc(P[P.length - 1], cuoi) : 0);
      // nhịp chót: vươn tới, há hết cỡ ngay trên không
      const di = a.di({ ...cuoi, yaw: gan(T.y, a.yaw) }, ms + 10, { cao: .5, ease: 'lin' }); a.dong({ ...DUOI_NGUOI(6), dau: { r: [-15, 10 * sg, 0] }, ham: { r: [30, 0, 0] }, bom: { s: 1.08 } }, 120); await wait(ms * .72);
      const m = mieng(H, a, '#c9683c'); a.dong({ goc: { r: [8, 0, 0], p: [0, 0, .06] }, than: { r: [7, 0, 0], p: [0, 0, .06] }, dau: { r: [-9, 14 * sg, -6 * sg], p: [0, -.02, .1] }, tayT: { r: [-26, 0, 8] }, tayP: { r: [-16, 0, -8] }, chanT: { r: [8, 0, 0] }, chanP: { r: [16, 0, 0] }, ham: { r: [32, 0, 0] } }, 60, 'lin'); await di; await wait(30);
      // ngoạm: hàm sập nhanh, gốm vỡ
      a.dong({ ham: { r: [2, 0, 0] }, dau: { r: [3, 10 * sg, -4 * sg], p: [0, -.03, .12] } }, 40, 'in'); await wait(35); c.va = false; const p = a.noi('mieng'); p.lerp(q.noi('tam'), .3); H.no(p, 'manh', { n: 20, luc: 2.9, len: 3.2, to: 1.35 }); H.bui(a.noi('chan'), 4); cam.rung(.06); m.to = .5; const xong = c.trung(); await wait(50);
      // giằng: chân ghì, người ngả ra sau, đầu lắc hai cái
      a.dong({ goc: { s: [1.04, .92, 1.04] }, than: { r: [-12, 0, 0], p: [0, -.03, -.08] }, tayT: { r: [-30, 0, 6] }, tayP: { r: [-30, 0, -6] }, chanT: { r: [-16, 0, 0] }, chanP: { r: [-16, 0, 0] }, duoi: { r: [34, 0, 0] } }, 90);
      await a.dong({ dau: { r: [2, 26 * sg, 14] } }, 56); await a.dong({ dau: { r: [0, -8 * sg, -15] } }, 66, 'io'); a.dong({ dau: { r: [-18, 20 * sg, 0] }, ham: { r: [22, 0, 0] } }, 60); await wait(42); m.nha(); await wait(14);
      a.dong(THU, 46); await wait(42); cam.ve(460); await Promise.all([xong, veChuong(a, H)]); await a.ve(30);
    },

    // Trừng Mắt: nhảy xoay người về phía người xem, bờm xù, mắt trợn, rồi vừa gừ vừa lia mắt một vòng về phía địch, cánh sen khiên khép quanh
    async trungmat(c) {
      const { a, H, cam } = c, y = a.nha.yaw, k = a.k, A = a.A, g = gocCD(), xa = le180(g - y), toi = y + Math.sign(xa || 1) * kep(Math.abs(xa) - 34, 8, 104); a.chop = 2600; // đang trừng thì không chớp
      cam.nhich({ ve: a, k: .42, gan: 1.3, cao: -5 }, 380);
      a.dong({ ...DUNG, goc: { s: [1.1, .82, 1.1] }, than: { r: [8, 0, 0] }, dau: { r: [13, 0, 0] }, bom: { s: .94 }, mat: { s: [1, .5, 1] } }, 110); await wait(118);
      // bật lên xoay mặt lại, chạm đất là trợn mắt, xù bờm
      a.dong({ goc: { s: [.94, 1.12, .94] }, than: { r: [-8, 0, 0] }, dau: { r: [6, 0, 0] }, tayT: { r: [-24, 0, 8] }, tayP: { r: [-24, 0, -8] }, chanT: { r: [14, 0, 0] }, chanP: { r: [14, 0, 0] }, duoi: { r: [24, 0, 0] } }, 90); await a.di({ yaw: toi }, 210, { cao: .42, ease: 'lin' });
      H.vong(a.noi('chan'), '#ecb485', 1.6, { ms: 380, day: .14 }); H.bui(a.noi('chan'), 7); cam.rung(.06); a.dong({ goc: { s: [1.1, .86, 1.1] }, tayT: { r: [-8, 0, 8] }, tayP: { r: [-8, 0, -8] }, chanT: {}, chanP: {} }, 50); await wait(55);
      a.dong({ goc: { s: [.96, 1.1, .96] }, than: { r: [-6, 0, 0] }, dau: { r: [3, 0, 0], p: [0, .03, .02] }, bom: { s: 1.2 }, mat: { s: [1.34, 1.34, 1.26] }, ham: {}, tayT: { r: [4, 0, 8], p: [0, -.08, 0] }, tayP: { r: [4, 0, -8], p: [0, -.08, 0] }, duoi: { r: [18, 0, 0] } }, 130, 'back'); await wait(115);
      // chúi mặt gừ, lia mắt về phía địch
      a.dong({ goc: { s: [1, 1.05, 1] }, dau: { r: [9, 0, 0], p: [0, 0, .06] }, than: { r: [4, 0, 0] }, ham: { r: [11, 0, 0] }, tayT: { r: [-3, 0, 6], p: [0, .01, 0] }, tayP: { r: [-3, 0, -6], p: [0, .01, 0] } }, 120, 'io');
      const gu = tw(590, e => { const b = mem(e * 8) * mem((1 - e) * 6), r = Math.sin(e * 108) * 2.6 * b; A[k.than].r[2] = r; A[k.dau].r[2] = -r * .9; A[k.dau].r[1] = Math.sign(-xa) * 24 * mem((e - .2) / .25) * mem((1 - e) * 4); A[k.bom].r[2] = Math.sin(e * 108 + 1) * 3.4 * b; }, 'lin'); // đầu quay trước, người theo sau
      await wait(90); const xong = c.trung(); await wait(120); a.di({ yaw: y }, 340); wait(120).then(() => cam.ve(420)); await gu;
      await xong; await a.ve(170, 'back'); a.yaw = y;
    },

    // Giậm Sân Đình: phi ra giữa sân, chồm hai tay lên cao rồi nện xuống, gạch sân nảy thành sóng chạy tới cả ba con
    async giamsan(c) {
      const { a, ds, H, S, cam, chet } = c, s = a.s, D = choGiam(a, cam.goc0()), y = D.y; a.chop = 2000;
      a.dong(THU, 100); cam.nhich({ ve: [.7 * s, .6, .2 * s], k: .6, gan: 1.24, cao: -3 }, 420); await wait(105); const P = duong(a, D); P.ms *= .92; await phi(a, H, P, y);
      // chồm lên hai chân sau
      a.dong({ goc: { r: [-12, 0, 0], s: [.95, 1.14, .95] }, than: { r: [-28, 0, 0], p: [0, .05, -.03] }, dau: { r: [-2, 0, 0] }, tayT: { r: [-70, 0, 14] }, tayP: { r: [-56, 0, -14] }, chanT: { r: [-3, 0, 0] }, chanP: { r: [-3, 0, 0] }, duoi: { r: [36, 0, 0] }, ham: { r: [16, 0, 0] }, bom: { s: 1.08 } }, 160); a.di({}, 310, { cao: .5, ease: 'lin' }); await wait(160);
      a.dong({ tayT: { r: [-82, 0, 16] }, tayP: { r: [-74, 0, -16] }, than: { r: [-34, 0, 0], p: [0, .08, -.03] } }, 80, 'io'); await wait(80);
      // nện xuống
      await a.dong({ goc: { r: [5, 0, 0], s: [1.14, .8, 1.12] }, than: { r: [13, 0, 0], p: [0, -.02, .05] }, dau: { r: [-12, 0, 0] }, tayT: { r: [-16, 0, 12] }, tayP: { r: [-16, 0, -12] }, duoi: { r: [8, 0, 0] }, ham: { r: [26, 0, 0] }, bom: { s: [1.12, 1.05, 1.12] }, chanT: { r: [-6, 0, 0] }, chanP: { r: [-6, 0, 0] } }, 75, 'in');
      const at = a.noi([0, 0, .55]); at.y = 0; S.canh.gach(at.x, at.z, 1.7); cam.rung(.16); c.va = false; H.bui(at, 9); H.no([at.x, .15, at.z], 'dat', { n: 14, luc: 2.6, len: 3.8, sao: 0, to: 1.2 }); H.vong(at, '#e0b987', 1.7, { ms: 380, day: .2 }); wait(80).then(() => H.vong(at, '#fff3d0', 3.2, { ms: 520, day: .15 }));
      // sóng gạch đi khoảng 18 mét một giây: tới ai người đó nảy lên. Dọc đường tới mỗi con đất vụn trồi lên
      const xa = p => Math.hypot(p.x - at.x, p.z - at.z), viec = []; for (const o of S.cons) if (o !== a && o.song && !ds.includes(o)) viec.push(wait(xa(o.g.position) * 55).then(() => o.song && o.di({}, 210, { cao: .13, ease: 'lin' })));
      const theo = ds.slice().sort((p, q) => xa(p.g.position) - xa(q.g.position)); for (const q of ds) for (const k of [.36, .68]) { const p = [at.x + (q.nha.x - at.x) * k, .05, at.z + (q.nha.z - at.z) * k]; wait(xa(q.g.position) * k * 55).then(() => { H.no(p, 'dat', { n: 5, luc: 1.1, len: 3, sao: 0, to: 1.15 }); }); }
      let qua = 0; const nay = q => { const f = q.noi('chan'), T = H._truc().g; H.no([f.x + T[0] * .3, .3, f.z + T[2] * .3], 'dat', { n: 9, luc: 2, len: 3.4, to: 1.15 }); if (!chet.includes(q)) q.di({}, 240, { cao: .34, ease: 'lin' }); }; for (const q of theo) wait(xa(q.g.position) * 55 + 20).then(() => nay(q));
      ds.forEach((q, i) => { const luc = Math.max(qua + 50, xa(q.g.position) * 55 + 30); qua = luc; viec.push(wait(luc).then(() => c.trung(i))); });
      await wait(170); a.dong({ ...DUNG, goc: { s: [1.03, .95, 1.03] }, tayT: { r: [0, 0, 5] }, tayP: { r: [0, 0, -5] }, bom: { s: 1.05 }, ham: { r: [8, 0, 0] } }, 170, 'io'); await wait(190); wait(120).then(() => cam.ve(460));
      await Promise.all([...viec, veChuong(a, H)]); await a.ve(30);
    },

    // Giữ Cửa: sân tối, Nghê phóng ra đứng cạnh chỗ dựng cổng, ngửa đầu gầm; tiếng gầm dựng cổng làng chắn giữa hai phe, cửa sập, Nghê chạy về hàng, cả đội có khiên
    async giucua(c) {
      const { a, H, S, cam } = c, s = a.s, G = { x: -1.05 * s, z: 2.35 * s }, tam = [-.12 * s, -.04 * s], hg = 71.5 * RAD, huong = [Math.sin(hg) * s, 0, Math.cos(hg) * s], moc = [-1.2, 1.2].map(w => [tam[0] + huong[2] * w, 0, tam[1] - huong[0] * w]); // moc: hai mốc giả ở hai đầu cổng, thẳng góc với đường nối hai đội
      const nc = gocCD(), truoc = nc > 12, g1 = truoc ? kep(nc, 12, 40) : s > 0 ? -18 : -30, g2 = truoc ? kep(nc, 22, 48) : kep(nc, -84, -70), y = g1 + (s > 0 ? 30 : -30); // cổng quay lưng về -108 và quay mặt về 72: máy phải ở gần một trong hai phía ấy mới thấy trọn cái cổng
      S.toi(.66, 300); a.chop = 2600; a.dong(THU, 130); await wait(120); cam.canh({ nhin: [G.x, 1, G.z], bo: [a], xa: 5.3, goc: g1, cao: 8 }, 470);
      const P = duong(a, G); P.ms = Math.max(P.ms, 205); await phi(a, H, P, y, { bui: 7 }); cam.rung(.07);
      // hít hơi: cúi xuống, bờm xẹp
      a.dong({ ...DUNG, goc: { s: [1.08, .84, 1.08] }, than: { r: [10, 0, 0] }, dau: { r: [15, 0, 0] }, bom: { s: .95 }, tayT: { r: [-8, 0, 6] }, tayP: { r: [-8, 0, -6] } }, 110); await wait(170);
      // gầm: giọng rung, chuông rung theo
      a.dong({ goc: { s: [.96, 1.09, .96] }, than: { r: [-13, 0, 0], p: [0, .02, 0] }, dau: { r: [-12, 0, 0], p: [0, .02, 0] }, ham: { r: [27, 0, 0] }, bom: { s: 1.15 }, mat: { s: [1.1, 1, 1.06] }, tayT: { r: [8, 0, 8], p: [0, -.12, .02] }, tayP: { r: [8, 0, -8], p: [0, -.12, .02] }, duoi: { r: [22, 0, 0] } }, 120, 'back'); await wait(80);
      const A = a.A, k = a.k, keu = tw(640, e => { const b = Math.min(1, (1 - e) * 4), r = Math.sin(e * 112) * 2 * b; A[k.dau].r[1] = r; A[k.dau].r[2] = r * .7; A[k.bom].r[2] = -r * 1.5; A[k.chuong].r[2] = Math.sin(e * 36) * 30 * b; A[k.ham].r[0] = 27 + Math.sin(e * 112 + 1) * 2.5 * b; }, 'lin');
      [0, 150, 300].forEach((t, i) => wait(t).then(() => { H.vong(a.noi('mieng'), i % 2 ? '#fff6df' : '#f0b42e', 1.3 + i * .2, { dung: 1, gan: -.5, ms: 400, day: .12 }); cam.rung(.06); }));
      await wait(270); cam.canh({ nhin: [-.9 * s, 1.14, .05 * s], bo: S.cons, xa: 13.2, goc: g2, cao: 24 }, 430); await wait(120); const cong = H.cong(moc, { huong, nghieng: 0, xa: .01 }), dong = wait(770).then(() => cam.rung(.12)); await keu;
      // cửa đang sập thì Nghê chạy về hàng
      a.dong({ ...THU, chuong: {}, mat: {} }, 70); await wait(75); await Promise.all([veChuong(a, H), dong]); await c.trung(); const { rut } = await cong; await wait(230);
      const di = rut(); S.toi(0, 400); cam.ve(480); await di; await a.ve(60);
    },
  };
})();
