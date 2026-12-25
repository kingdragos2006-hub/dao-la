// ===== Cua Lò: cử động lúc đứng và bốn cách đánh =====
// Càng to là tay PHẢI (tayP, kepP). Chân tự khua theo quãng đường đi thật, lửa tự tạt ngược hướng chạy, nên các hàm đánh chỉ lo đường đi, thân và càng.
(() => {
  const CHAN = [['chanT1', .19, -.354, .125, 0], ['chanP2', -.29, -.384, .03, 0], ['chanT3', .315, -.414, -.14, 0], ['chanP1', -.19, -.354, .125, Math.PI], ['chanT2', .29, -.384, .03, Math.PI], ['chanP3', -.315, -.414, -.14, Math.PI]]; // khớp, bàn chân so với hông, nhịp (hai bộ ba chân thay nhau)
  const mem = k => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); }, xung = (u, a, b) => u < a || u > b ? 0 : Math.sin((u - a) / (b - a) * Math.PI);
  const n180 = d => ((d + 180) % 360 + 360) % 360 - 180, chieu = g => { const s = Math.sin(g * RAD), k = Math.cos(g * RAD); return (x, z) => [x * k - z * s, x * s + z * k]; }; // chieu(hướng máy): một điểm trên sân lệch ngang bao nhiêu trên màn hình, gần về phía máy bao nhiêu

  NGHI.cualo = (c, t, q) => {
    const g = c.g.position, m = c.cuaNho || (c.cuaNho = { t, x: g.x, y: 0, z: g.z, yaw: c.yaw, pha: 0, bien: 0, lx: 0, lz: 0, bay: 0, nx: 0, nz: 0, gian: 0, lua: 1 }), dt = clamp(t - m.t, .001, .05), r = c.yaw * RAD, cs = Math.cos(r), sn = Math.sin(r);
    const dx = g.x - m.x, dz = g.z - m.z, vy = clamp((g.y - m.y) / dt, -14, 14), v = Math.min(Math.hypot(dx, dz) / dt, 14), toc = v + Math.min(Math.abs(n180(c.yaw - m.yaw)) * RAD * .6 / dt, 6), dat = g.y < .1; m.t = t; m.x = g.x; m.y = g.y; m.z = g.z; m.yaw = c.yaw;
    const vx = v > .05 ? (dx * cs - dz * sn) / dt : 0, vz = v > .05 ? (dx * sn + dz * cs) / dt : 0, muc = dat ? clamp(toc / 2.6, 0, 1) : 0, l = Math.hypot(vx, vz) || 1, bam = k => Math.min(1, dt * k);
    m.bien += (muc - m.bien) * bam(muc > m.bien ? 34 : 16); m.bay += ((dat ? 0 : clamp(g.y / .35, 0, 1)) - m.bay) * bam(22); m.pha += Math.min(toc * 8, 48) * dt; if (v > .3) { m.lx += (vx / l - m.lx) * bam(18); m.lz += (vz / l - m.lz) * bam(18); }
    // lửa liếm, đung đưa, tạt ngược hướng chạy; rơi thì vươn dài; gục thì lụi. Chừng năm giây lò phụt một cái, cả con nhún theo: từ trên cao nhìn vẫn thấy
    const u = t * .19 % 1, yen = q * (1 - m.bien) * (1 - m.bay), lay = xung(u, .56, .63) * yen, phut = xung(u, .625, .74) * yen, dua = Math.sin(t * 1.9) * yen;
    m.nx += (clamp(-vz * 3.2, -34, 34) - m.nx) * bam(13); m.nz += (clamp(vx * 3.2, -34, 34) - m.nz) * bam(13); m.gian += (clamp(-vy * .05, -.25, .5) - m.gian) * bam(14); m.lua += ((q < .5 ? .3 : 1) - m.lua) * bam(5);
    const li = Math.sin(t * 9.1) * .6 + Math.sin(t * 14.3 + 1) * .4, y = m.lua * (1 + li * .13 + m.gian - lay * .3 + phut * .75), b = m.lua * (1 - li * .05 - m.gian * .3 + phut * .25); c.set('lua', [m.nx + Math.sin(t * 3.7) * 5, Math.sin(t * 2.1) * 12, m.nz + Math.sin(t * 5) * 6 - dua * 5], null, [b, y, b]);
    // lâu lâu giơ càng tách hai cái: càng to rồi càng nhỏ đáp lại; hai càng đưa qua đưa lại nhè nhẹ như gảy đàn
    const gP = xung(u, .06, .22), gT = xung(u, .2, .34); c.set('kepP', [0, 0, -30 * (xung(u, .1, .135) + xung(u, .15, .185)) * q]); c.set('kepT', [0, 0, 30 * (xung(u, .24, .27) + xung(u, .285, .315)) * q]);
    c.set('tayP', [-6 * gP * yen, 0, (-3 + dua * 5) * q + 21 * gP * yen], [0, .1 * gP * yen, 0]); c.set('tayT', [-6 * gT * yen, 0, (3 + dua * 5) * q - 21 * gT * yen], [0, .1 * gT * yen, 0]);
    c.set('than', [0, Math.sin(t * .8) * 4 * yen, dua * 2.2], [dua * .022, Math.abs(Math.sin(m.pha)) * .05 * m.bien - lay * .05 + phut * .05, 0]); c.set('lo', [0, 0, Math.sin(m.pha * 2) * 2.2 * m.bien - dua * 1.4], null, [1 + lay * .06 - phut * .03, 1 - lay * .1 + phut * .07, 1 + lay * .06 - phut * .03]);
    CHAN.forEach(([ten, rx, ry, rz, le], i) => { // chân nhấc về phía trước rồi đạp ra sau; đứng yên thì thỉnh thoảng nhích một chân
      const p = m.pha + le, d = -Math.cos(p) * .17 * m.bien, z = xung((t * .16 + i * .37) % 1, 0, .045) * q * (1 - m.bien), nhac = Math.max(0, Math.sin(p)) * .15 * m.bien + z * .06; const A = -(m.lz * d + z * .05) / .37, C = m.lx * d / .37, x1 = rx * Math.cos(C) - ry * Math.sin(C), y1 = rx * Math.sin(C) + ry * Math.cos(C), y2 = y1 * Math.cos(A) - rz * Math.sin(A);
      const s = rx > 0 ? 1 : -1, k = m.bay; c.set(ten, [A / RAD + Math.sin(t * 34 + le + i) * 13 * k, 0, C / RAD - s * (16 + 6 * Math.sin(t * 27 + i * 2)) * k], [0, nhac - (y2 - ry), 0]);
    });
  };

  // ---- đồ nghề ----
  const to = o => o.diem.beo * (o.to || 1);
  // chỗ đứng đánh quanh con q, tính theo góc người chơi đang nhìn (g): cua và con bị đánh nằm cạnh nhau trên màn hình, không ai che ai, không giẫm lên con khác. Ưu tiên bên trái màn hình vì đứng đó thì càng to quay về phía máy
  const choDanh = (c, q, cach, g = c.cam.goc0().goc) => {
    const { a, S } = c, p = q.g.position, M = chieu(g), Q = M(p.x, p.z), ds = S.cons.filter(x => x !== a && x !== q); let b = null, bd = 1e9;
    for (let i = 0; i < 36; i++) {
      const x = p.x + Math.sin(i * 10 * RAD) * cach, z = p.z + Math.cos(i * 10 * RAD) * cach, [u, v] = M(x, z), e = Math.abs(u - Q[0]); let d = Math.hypot(x - a.nha.x, z - a.nha.z) * .16 + Math.max(0, .98 - e) * (v > Q[1] ? 2.4 : 1.4) + (u > Q[0] ? .35 : 0) + Math.max(0, Math.abs(x) - 3.9, Math.abs(z) - 3.9) * 3;
      for (const o of ds) { const r = o.g.position, h = Math.hypot(r.x - x, r.z - z), can = .66 + to(o) * .8, [ou, ov] = M(r.x, r.z), l = Math.abs(ou - u); if (h < can) d += (can - h) * 3; if (o.song && ov > v + .3 && ov < v + 2.6 && l < 1.05) d += (1.05 - l) * 1.4 * (1 - (ov - v) / 3); }
      if (d < bd) { bd = d; b = { x, z, d, phai: u > Q[0] }; }
    }
    const y = Math.atan2(p.x - b.x, p.z - b.z) / RAD; b.yaw = y + clamp(n180(g - y), -15, 15); return b; // hé mặt về phía máy một chút
  };
  // chỗ trống trước đội hình mình để ra chiêu nhắm vào tam: không có đồng đội nào nằm giữa, cách địch ít nhất xa
  const choTrong = (c, tam, xa, { g = c.cam.goc0().goc, rong = 1.4, bot = .16 } = {}) => {
    const { a, S } = c, M = chieu(g); let b = null, bd = 1e9;
    for (let x = -3; x <= 3; x += .3) for (let z = -3; z <= 3; z += .3) {
      const [u, v] = M(x, z), L = Math.hypot(tam.x - x, tam.z - z), fx = (tam.x - x) / L, fz = (tam.z - z) / L; let d = Math.hypot(x - a.nha.x, z - a.nha.z) * bot + L * .14 + Math.max(0, L - 4.6) * .3;
      for (const o of S.cons) { if (o === a) continue; const p = o.g.position, dx = p.x - x, dz = p.z - z, h = Math.hypot(dx, dz), [ou, ov] = M(p.x, p.z), l = Math.abs(ou - u), can = o.side === a.side ? .85 + to(o) * .8 : xa; if (h < can) d += (can - h) * 2.5; if (!o.song) continue; if (l < 1.6 && ov > v && ov < v + 4.2) d += (1.6 - l) * 1.4 * (1 - (ov - v) / 5); /* cả biển tên trên đầu nó cũng che */ const t = dx * fx + dz * fz, n = Math.abs(dx * fz - dz * fx); if (o.side === a.side && t > 0) d += Math.max(0, .55 + to(o) + rong * t / L - n) * 2; }
      if (d < bd) { bd = d; b = { x, z, d }; }
    }
    return b;
  };
  // góc máy cho chiêu cuối: gần goc nhất mà quanh điểm p không có con nào khác đứng chình ình phía trước (bo: những con được nằm trong khung). cho(g): chỗ đứng hợp nhất nếu nhìn từ hướng g, để chọn góc và chỗ đứng cùng một lúc
  const gocMay = (c, p, xa, goc, cao, bo, cho) => {
    const D = Math.cos(cao * RAD) * xa; let b = null, bd = 1e9;
    for (let i = 0; i <= 14; i++) for (const s of i ? [1, -1] : [1]) { const g = goc + i * 6 * s; if (g < -84 || g > 60) continue; /* quá nữa là máy chui vào gốc đa */ const w = cho(g), o_ = p || w, M = chieu(g); let d = i * .13 + w.d; for (const o of c.S.cons) { if (bo.includes(o) || !o.song) continue; const [u, v] = M(o.g.position.x - o_.x, o.g.position.z - o_.z), r = to(o) + .25; if (v > D + .5) continue; if (v < .1) { d += Math.max(0, 1 - Math.abs(u)) * .22; continue; } const k = D / Math.max(.8, D - v); d += Math.max(0, 1.9 - (Math.abs(u) - r) * k) * .9; } if (d < bd) { bd = d; b = { g, b: w }; } }
    return b;
  };
  // độ cong để đường đi vòng qua các con đang chắn (dương là vòng về bên trái hướng đi)
  const cong = (c, d, e) => {
    const vx = e.x - d.x, vz = e.z - d.z, l = Math.hypot(vx, vz); if (l < .4) return [0, 0]; const q = c.q.g.position, cq = Math.min(.6 + to(c.q) * .8, Math.min(Math.hypot(q.x - e.x, q.z - e.z), Math.hypot(q.x - d.x, q.z - d.z)) * .97); let b = 0, bd = 1e9;
    for (let i = 0; i <= 16; i++) { const u = (i % 2 ? 1 : -1) * Math.ceil(i / 2) * .35, cx = (d.x + e.x) / 2 + vz / l * u * 2, cz = (d.z + e.z) / 2 - vx / l * u * 2; let h = Math.abs(u) * .1; for (let k = .1; k < .93; k += .075) { const j = 1 - k, x = j * j * d.x + 2 * j * k * cx + k * k * e.x, z = j * j * d.z + 2 * j * k * cz + k * k * e.z; for (const o of c.S.cons) { if (o === c.a) continue; const can = o === c.q ? cq : .62 + to(o) * .85, r = Math.hypot(o.g.position.x - x, o.g.position.z - z); if (r < can) h += can - r; } } if (h < bd) { bd = h; b = u; } }
    return [vz / l * b * 2, -vx / l * b * 2];
  };
  // bò tới b. ngang: quay ngang mình mà bò (mặt ngó về phía máy), k cuối mới xoay về yaw đích
  const bo = (c, b, ms, { ease = 'io', ngang = 1, xoay = .72, cao = 0 } = {}) => {
    const { a, cam } = c, n = ++a.n, p = a.g.position, d = { x: p.x, z: p.z }, y0 = p.y, [ux, uz] = cong(c, d, b), cx = (d.x + b.x) / 2 + ux, cz = (d.z + b.z) / 2 + uz, h = Math.atan2(b.x - d.x, b.z - d.z) / RAD, g = cam.goc0().goc, e = Math.abs(n180(h - 72 - g)) < Math.abs(n180(h + 72 - g)) ? -72 : 72, yd = b.yaw == null ? a.yaw : b.yaw;
    if (Math.hypot(b.x - d.x, b.z - d.z) < .5) ngang = 0; const y1 = ngang ? a.yaw + n180(h + e - a.yaw) : a.yaw, bu = yd - (y1 + n180(yd - y1)), yw = a.yaw + bu, yn = y1 + bu; // bu: bội của 360 để dừng đúng con số yaw đích
    return tw(ms, (k, x) => { if (a.n !== n) return; const j = 1 - k; p.set(j * j * d.x + 2 * j * k * cx + k * k * b.x, y0 * j + Math.sin(clamp(k, 0, 1) * Math.PI) * cao, j * j * d.z + 2 * j * k * cz + k * k * b.z); a.yaw = !ngang ? yw + (yd - yw) * k : k < xoay ? yw + (yn - yw) * mem(k / .22) : yn + (yd - yn) * mem((k - xoay) / (1 - xoay)); }, ease);
  };
  // đánh xong đứng lại ít nhất ms; gặp con giật sét ngược lại thì ráng đứng chịu cho xong rồi mới về, khỏi để tia sét đánh vào chỗ trống
  const dung = (c, tr, ms) => c.ds.some(x => x.u.nt === 'coc') ? Promise.all([wait(ms), Promise.race([tr, wait(440)])]) : wait(ms);
  const nha = a => ({ x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw });
  // gắn vài miếng đất (than, lửa) vào một khớp cho tới khi gọi hàm trả về. ds: [loại, màu, sáng, [x,y,z] trong khớp, cỡ, co giãn y]
  const gan = (c, khop, ds, ms = 120) => {
    const { a, H } = c, B = a.B[a.k[khop]], d = H.doi, v = v3(); let to = 0; H.so++; const M = ds.map(([k, mau, sang, off, co, cy = 1], i) => { const m = H._m(k, mau, sang); if (k === 'lua') m.soi = .1; let y = 0, z = 0; const o = { a: () => co * to, b: () => co * cy * to, c: () => co * to, x: () => { B.updateWorldMatrix(true, false); B.localToWorld(v.set(...off)); y = v.y; z = v.z; if (k === 'lua') H._goc(m, H._nhin(v.x, v.z) + i, 0, Math.sin(H.t * 15 + i * 2) * .16); return v.x; }, y: () => y, z: () => z }; for (const j in o) Object.defineProperty(m, j, { get: o[j], set() {} }); return m; });
    tw(ms, k => { to = k; }, 'back'); return () => { if (to < 0) return; to = -1; for (const m of M) m.chet = 1; if (H.doi === d) { H.so--; H.vua = 1; } };
  };
  const taiKhop = (a, khop, off) => { a.g.updateMatrixWorld(true); return a.B[a.k[khop]].localToWorld(v3(...off)); };
  // biển tên chiêu cuối mặc định nằm ngay trên đầu, che mất ngọn lửa đang phồng: cho nó đứng sang bên phải màn hình
  const bien = (c, p, g) => { const { a, S } = c, k = S.bien && S.bien.kn; if (k && k.c === a) k.c = { g: { position: v3(p.x + Math.cos(g * RAD) * 1.75, 0, p.z - Math.sin(g * RAD) * 1.75) }, diem: { cao: 1.6 } }; };
  const HAM = [-.22, .86, .08], HAM_T = [.2, .68, .08]; // giữa hai ngón càng to (trong khớp tayP) và càng nhỏ (trong khớp tayT)
  // đứng bên phải mục tiêu trên màn hình thì càng to bị mình che: đánh bằng càng kia, cả tư thế lật gương (càng nhỏ nên phồng thêm chút)
  const lat = b => !b.phai ? o => o : o => { const m = {}; for (const k in o) { const q = o[k], n = k.slice(0, 3), t = n === 'tay' || n === 'kep' ? n + (k[3] === 'P' ? 'T' : 'P') : k; m[t] = { r: q.r && [q.r[0], -q.r[1], -q.r[2]], p: q.p && [-q.p[0], q.p[1], q.p[2]], s: t === 'tayT' && q.s ? q.s * 1.18 : q.s }; } return m; };
  const tan = (H, p, n, o = {}) => H.no(p, 'lua', Object.assign({ n, luc: 2.2, len: 2.8, to: .6, sao: 0 }, o)); // tàn lửa bắn, không có ngôi sao
  const LUA = (r, x = 1) => ({ s: [r, r * x, r] });

  DIEN.cualo = {
    // Kẹp Than: gắp một cục than trong lò, bò ngang tới, kẹp cái tách
    async kepthan(c) {
      const { a, q, H, cam } = c, b = choDanh(c, q, .74 + to(q) * .72), L = lat(b), tay = b.phai ? 'tayT' : 'tayP', ham = b.phai ? HAM_T : HAM; c.va = false; let bo_ = () => {};
      try {
        a.nhun(.86, 110); a.dong(L({ tayP: { r: [-6, 0, -13], p: [0, .08, -.05], s: 1.12 }, kepP: { r: [0, 0, -30] }, than: { r: [0, 0, -7] }, lua: LUA(1.3, 1.25) }), 120); await wait(100); bo_ = gan(c, tay, [['vien', '#ff9a24', 1.6, ham, .36], ['lua', null, 1, [ham[0], ham[1] + .1, ham[2]], .4, 1.1]], 90); tan(H, a.noi('lua'), 7, { to: .6 }); await wait(70);
        a.nhun(1, 160); a.dong(L({ tayP: { r: [-34, 0, 14], s: 1.12 }, kepP: { r: [0, 0, -24] }, tayT: { r: [10, 0, -22] }, than: { r: [0, 0, -9] }, lua: LUA(1.15) }), 160); cam.nhich({ ve: q, k: .28, gan: 1.16 }, 400); const di = bo(c, b, 370, { ease: 'io', xoay: .62 }); await wait(270);
        a.dong(L({ tayP: { r: [0, 62, 58], p: [-.03, .04, .1], s: 1.28 }, kepP: { r: [0, 0, -38] }, tayT: { r: [-10, 0, -30] }, than: { r: [4, 17, 0] } }), 105, 'out'); /* chĩa càng nằm nghiêng để thấy hai ngón há ra */ await di; await wait(45);
        a.dong(L({ kepP: { r: [0, 0, 7] }, tayP: { r: [0, 68, 60], p: [-.02, .04, .2], s: 1.36 }, than: { r: [9, 19, 0] } }), 45, 'in'); await wait(40); bo_(); const p = taiKhop(a, tay, ham); H.no(p, 'lua', { n: 18, luc: 3, len: 3.6, to: .95 }); cam.rung(.06); const tr = c.trung();
        a.nhun(.92, 60); await wait(120); a.dong(L({ kepP: { r: [0, 0, -16] }, tayP: { r: [0, 46, 34], s: 1.1 }, than: { r: [-6, 0, 0] } }), 110); a.nhun(1, 120, 'back'); await dung(c, tr, 90);
        const vc = cam.ve(350), ve = bo(c, nha(a), 360, { xoay: .7 }); a.ve(330); await Promise.all([ve, vc, tr]);
      } finally { bo_(); }
    },
    // Càng Đỏ: hơ càng trên lò cho đỏ, vung ra sau, nhảy tới bổ một cái
    async cangdo(c) {
      const { a, q, H, cam } = c, b = choDanh(c, q, .94 + to(q) * .55), L = lat(b), tay = b.phai ? 'tayT' : 'tayP', ham = b.phai ? HAM_T : HAM; let bo_ = () => {}; c.va = false;
      try {
        a.nhun(.86, 150); a.dong(L({ tayP: { r: [-14, 0, -14], p: [0, .1, -.04], s: 1.12 }, kepP: { r: [0, 0, 6] }, than: { r: [-6, 0, 5] }, lua: { r: [0, 0, 16], s: [1.45, 1.75, 1.45] } }), 170); a.nhuom('#ff4a12', .22, 260); await wait(110);
        bo_ = gan(c, tay, [[-.08, -.3, .02, .5], [.09, -.14, -.06, .44], [-.16, -.06, -.02, .48], [-.04, .09, .02, .44]].map(([x, y, z, co]) => ['lua', null, 1, [ham[0] + (b.phai ? -x : x), ham[1] + y, ham[2] + z], co]), 160); tan(H, taiKhop(a, tay, ham), 8, { to: .65 }); await wait(95);
        a.dong(L({ tayP: { r: [-78, 0, 16], p: [0, .06, -.06], s: 1.2 }, tayT: { r: [26, 0, -34] }, than: { r: [-17, -16, 0] }, lua: LUA(1.25) }), 140); await wait(90); await a.nhun(.76, 90); a.nhun(1.14, 110);
        cam.nhich({ ve: q, k: .28, gan: 1.16 }, 420); const bay = bo(c, b, 360, { ngang: 0, cao: 1.15, ease: 'lin' }); await wait(245);
        a.dong(L({ tayP: { r: [72, 22, 0], p: [0, .04, .16], s: 1.34 }, tayT: { r: [-20, 0, -46] }, than: { r: [22, 12, 0] } }), 110, 'in'); await bay;
        const p = q.g.position, g = a.g.position, m = [(p.x * 2 + g.x) / 3, 0, (p.z * 2 + g.z) / 3]; a.nhun(.74, 50); H.vong([p.x, .05, p.z], '#ff8a2c', 1.75, { ms: 420, day: .17, sang: 1.3 }); const o = q.noi('tam').lerp(cam.c.position, .06); H.no(o, 'lua', { n: 26, luc: 3.8, len: 4.2, to: 1.25 }); H.vet(o, [(p.x - g.x) * .5, -1, (p.z - g.z) * .5], '#ffb347', { to: 1.15, sao: 0 }); H.bui(m, 6); cam.rung(.15); const tr = c.trung();
        await wait(170); bo_(); a.nhuom(null, 0, 380); a.nhun(1.04, 130); a.dong(L({ tayP: { r: [30, 0, 10] }, tayT: { r: [0, 0, -14] }, than: { r: [-6, 0, 0] } }), 150); await dung(c, tr, 70);
        const vc = cam.ve(350), ve = bo(c, nha(a), 360, { xoay: .7 }); a.ve(330); await Promise.all([ve, vc, tr]);
      } finally { bo_(); }
    },
    // Mở Nắp Lò: chạy ra trước đội hình, ghì chân, ngả ra lấy hơi cho lửa phồng, chúc miệng lò tới trước, sóng lửa quét qua từng con
    async monaplo(c) {
      const { a, ds, H, cam } = c, tam = ds.reduce((p, x) => p.add(x.g.position), v3()).multiplyScalar(1 / ds.length), b = choTrong(c, tam, 2.35, { rong: 2 }), y = Math.atan2(tam.x - b.x, tam.z - b.z) / RAD; c.va = false; b.yaw = y + clamp(n180(cam.goc0().goc - y), -10, 10);
      const ghi = {}; for (const [t, x] of CHAN) ghi[t] = { r: [0, 0, x > 0 ? 9 : -9] };
      a.nhun(.86, 90); a.dong({ tayP: { r: [-10, 0, 20] }, tayT: { r: [-10, 0, -20] }, lua: LUA(1.3, 1.2) }, 200); await wait(70); a.nhun(1, 150); cam.nhich({ ve: [tam.x, .6, tam.z], k: .18, gan: 1.06 }, 420); await bo(c, b, 290, { xoay: .55 }); a.dong(ghi, 120); a.nhun(1.05, 240);
      a.dong({ than: { r: [-24, 0, 0], p: [0, .03, -.05] }, lo: { r: [-6, 0, 0], s: [1.08, .94, 1.08] }, lua: LUA(1.9, 1.3), tayP: { r: [-24, 0, 46] }, tayT: { r: [-24, 0, -46] } }, 200, 'io'); a.nhuom('#ff5a18', .16, 200); for (let i = 0; i < 3; i++) { tan(H, a.noi('lua'), 4, { to: .7, luc: 1.2, len: 3.2 }); await wait(64); }
      a.dong({ than: { r: [30, 0, 0], p: [0, .1, .06] }, lo: { r: [24, 0, 0], s: [.95, 1.1, .95] }, lua: { r: [20, 0, 0], s: [1.6, 2.2, 1.6] }, tayP: { r: [34, 0, 44] }, tayT: { r: [34, 0, -44] } }, 110, 'in'); a.nhun(.9, 110); await wait(100);
      const d = a.g.position, v = v3().subVectors(tam, d).setY(0), L = v.length(); v.multiplyScalar(1 / L); const xa = x => (x.g.position.x - d.x) * v.x + (x.g.position.z - d.z) * v.z, dau = .75, het = Math.max(...ds.map(xa)) + .35, them = het - L, T = 560;
      const tu = [d.x + v.x * dau, .4, d.z + v.z * dau]; cam.rung(.08); tan(H, taiKhop(a, 'lua', [0, .25, 0]), 14, { luc: 2.6, len: 2.2, to: 1 }); const song = H.songLua(tu, ds.map(x => [x.g.position.x + v.x * them, 0, x.g.position.z + v.z * them]), { ms: T }), W = [song];
      ds.forEach((x, i) => { const e = clamp((xa(x) - dau - .25) / (het - dau), .05, 1), k = (Math.sqrt(.2025 + 2.2 * e) - .45) / 1.1; W.push(wait(k * T).then(() => { H.no(x.noi('tam').lerp(cam.c.position, .06), 'lua', { n: 12, luc: 2.8, len: 4, to: 1.1 }); return c.trung(i); })); });
      await wait(330); a.nhuom(null, 0, 350); a.dong({ than: { r: [8, 0, 0] }, lo: { r: [0, 0, 0] }, lua: LUA(.7, .8), tayP: { r: [10, 0, 20] }, tayT: { r: [10, 0, -20] } }, 200, 'io'); a.nhun(1, 200); await wait(180); H.khoi(a.noi('lua'), 3); if (ds.some(x => x.u.nt === 'coc')) await Promise.race([Promise.all(W), wait(400)]); const vc = cam.ve(310), ve = bo(c, nha(a), 320, { xoay: .65 }); a.ve(300); await Promise.all([ve, vc, ...W]);
    },
    // Nung Chảy: bước ra khoảng trống, tự nung mình đỏ rực, phóng lên cao, hai càng nện xuống, cột lửa trùm lấy mục tiêu
    async nungchay(c) {
      const { a, q, H, S, cam } = c, p = q.g.position; let bo_ = () => {}, gan1 = 1; c.va = false;
      const { g: g1, b: ra } = gocMay(c, null, 7, a.side ? -50 : 2, 8, [a], g => choTrong(c, p, 2.6, { g, rong: .3, bot: .3 })), { g: g2, b } = gocMay(c, p, 7.6, a.side ? -24 : -32, 13, [a, q], g => choDanh(c, q, .98 + to(q) * .55, g)), hd = Math.atan2(p.x - ra.x, p.z - ra.z) / RAD; ra.yaw = g1 + clamp(n180(hd - g1), -34, 34);
      try {
        S.toi(.7, 260); bien(c, ra, g1); const can = (xa, y) => ({ nhin: [ra.x, y, ra.z], tranh: 0, xa, goc: g1, cao: 8 }); cam.canh(can(7.6, 1.2), 360).then(() => gan1 && cam.canh(can(6.9, 1.25), 620, 'lin')); a.nhun(.88, 200); a.dong({ tayP: { r: [16, 0, 8] }, tayT: { r: [16, 0, -8] }, than: { r: [8, 0, 0] }, lua: LUA(.8, .8) }, 220); await bo(c, ra, 270, { xoay: .5 });
        for (const [i, k, l, m] of [[0, .3, 1.3, '#ff3a0c'], [1, .5, 1.5, '#ff5214'], [2, .7, 1.65, '#ff7a1e']]) { // ba nhịp thổi lửa, mỗi nhịp một nóng
          if (i) { a.nham(1); const b0 = bo_, L = (x, z, co, cy) => ['lua', null, 1.05, [x, .5, z], co, cy], b3 = gan(c, 'lo', i === 1 ? [L(0, .04, .85, 1), L(-.19, .02, .66, 1), L(.2, -.04, .7, 1.05)] : [L(.02, .1, 1.05, 1), L(-.25, .06, .85, 1), L(.26, .04, .9, 1), L(.05, .2, .7, .9)], 220); bo_ = () => { b0(); b3(); }; } a.nhuom(m, k, 130); a.nhun(1.06 + i * .02, 90); a.dong({ than: { r: [-6 - i * 4, 0, 0] }, tayP: { r: [-8 * i, 0, 14 + i * 9] }, tayT: { r: [-8 * i, 0, -14 - i * 9] }, lua: LUA(l * .76, 1) }, 110, 'back'); tan(H, a.noi('lua'), 5 + i * 3, { to: .5 + i * .1, luc: 1.3, len: 2.6 }); await wait(105); a.nhun(.92 - i * .02, 90); a.dong({ than: { r: [5, 0, 0] } }, 90); await wait(95);
        }
        const b0 = bo_, b1 = gan(c, 'tayP', [['lua', null, 1, [-.3, .56, .1], .46], ['lua', null, 1, [-.38, .8, .06], .42], ['lua', null, 1, [-.2, .92, .1], .4]], 120), b2 = gan(c, 'tayT', [['lua', null, 1, [.26, .45, .1], .38], ['lua', null, 1, [.24, .64, .08], .36]], 120); bo_ = () => { b0(); b1(); b2(); };
        a.nham(0); a.dong({ tayP: { r: [-60, 0, 14] }, tayT: { r: [-60, 0, -14] }, than: { r: [-10, 0, 0] } }, 130); gan1 = 0; const giua = (k, y) => [hiL(ra.x, p.x, k), y, hiL(ra.z, p.z, k)], duoi = { tranh: 0, goc: g2, cao: 13 }; cam.canh({ ...duoi, nhin: giua(.5, 2.1), xa: 9.6 }, 330, 'io'); await a.nhun(.68, 150); a.nhun(1.2, 110); H.bui(a.noi('chan'), 8);
        const bay = bo(c, b, 470, { ngang: 0, cao: 1.45, ease: 'lin' }); await wait(225); cam.canh({ ...duoi, nhin: [hiL(p.x, b.x, .35), 1.05, hiL(p.z, b.z, .35)], xa: 7.4 }, 270, 'io'); await wait(125);
        a.dong({ tayP: { r: [74, 16, 0], p: [0, .04, .14], s: 1.25 }, tayT: { r: [80, -16, 0], p: [0, .04, .14], s: 1.25 }, than: { r: [26, 0, 0] } }, 120, 'in'); await bay;
        a.nhun(.66, 50); cam.rung(.22); H.bui([p.x, 0, p.z], 8); H.no([p.x, .75, p.z], 'lua', { n: 26, luc: 4.2, len: 4.6, to: .9 }); const cot = H.cotLua([p.x, 0, p.z]); S.chamLai(.25, 110); await wait(90); bo_();
        const tr = c.trung(); cam.canh({ ...duoi, nhin: [hiL(p.x, b.x, .3), 1.3, hiL(p.z, b.z, .3)], xa: 8.8 }, 520, 'io'); a.nhuom(null, .3, 300); a.dong({ tayP: { r: [10, 0, 30] }, tayT: { r: [10, 0, -30] }, than: { r: [-8, 0, 0] }, lua: LUA(1) }, 220); a.nhun(1, 200, 'back'); const g = a.g.position, dx = g.x - p.x, dz = g.z - p.z, l = Math.hypot(dx, dz) || 1, lui = [.75, .55, .35, .15].find(k => S.cons.every(o => o === a || o === q || Math.hypot(o.g.position.x - g.x - dx / l * k, o.g.position.z - g.z - dz / l * k) > .72 + to(o) * .75)) || .1; await a.di({ x: g.x + dx / l * lui, z: g.z + dz / l * lui }, 260, { cao: .4, ease: 'lin' });
        await wait(240); S.toi(0, 420); a.nhuom(null, 0, 500); H.khoi(a.noi('lua'), 4); a.dong({ lua: LUA(.7, .8) }, 200); await wait(130); const vc = cam.ve(460), ve = bo(c, nha(a), 450, { xoay: .72 }); a.ve(400); await Promise.all([ve, vc, cot, tr]);
      } finally { bo_(); a.nham(0); }
    },
  };
})();
