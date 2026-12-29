// ===== Màn diễn nâng cấp mức 2 (v2.5): không vòng tròn sàn, đủ 3 nhịp và đèn rọi chiêu cuối =====
const DIEN2 = { thoiloi: {}, coc: {} };
{
  const bep = k => ({ s: [1 / Math.sqrt(k), k, 1 / Math.sqrt(k)] });
  const tay = (z, y = 0, x = 0) => ({ tayT: { r: [x, -y, z] }, tayP: { r: [x, y, -z] } });
  const giua = ds => ds.reduce((p, q) => p.add(v3(q.nha.x, 0, q.nha.z)), v3()).multiplyScalar(1 / ds.length);

  const tatDat = H => { if (H.songDat) for (const q of H.songDat) q[0].chet = 1; H.songDat = null; };
  const tatSong = H => { H.V.song.visible = false; tatDat(H); };
  const datSong = (H, x, z, w, to, W, k = 0) => {
    const m = H.V.song, u = m.material.uniforms;
    m.visible = to > .01; m.position.set(x, 0, z); m.rotation.y = w; m.scale.set(1, to, to);
    u.W.value = W; u.k.value = k; u.op.value = .94; u.dac.value = .5;
    u.ma.value.set(...sM('#1f8fe0')); u.mb.value.set(...sM('#c4f2ff'));
    const fx = Math.sin(w), fz = Math.cos(w), n = H.nhe ? 7 : 11;
    let M = H.songDat;
    if (M && M.some(q => q[0].chet)) { tatDat(H); M = null; }
    if (!M) {
      M = H.songDat = [];
      for (let j = 0; j < n; j++) {
        const v = j / (n - 1) * 2 - 1;
        M.push([H._m('khoi', '#f4fcff', 1.2), v - .03, 2, .62]);
      }
    }
    M.forEach(([q, v, lop, s], j) => {
      const c = Math.max(.12, 1 - .55 * v * v) * to, r = .38 * to, h = 1.2 * c + Math.sin(H.t * 9 + j) * .05;
      q.x = x + fz * v * W * .96 + fx * (r - v * v * .6 * to);
      q.z = z - fx * v * W * .96 + fz * (r - v * v * .6 * to);
      q.y = h;
      H._goc(q, j * 1.7, H.t * 3 + j);
      const e = s * c * .62 * (1 - k);
      q.a = q.c = e * 1.15; q.b = e * .85;
    });
  };
  const bot = (H, x, z, w, to, W, n) => {
    const L = H.L, fx = Math.sin(w), fz = Math.cos(w);
    for (let i = 0; i < H.n2(n); i++) {
      const v = h2R(-1, 1), c = 1 - .5 * v * v;
      const px = x + fz * v * W + fx * .4 * to, pz = z - fx * v * W + fz * .4 * to;
      L.h('giot', [px, 1.15 * to * c, pz], [fx * h2R(1, 3.4), h2R(.6, 2.6), fz * h2R(1, 3.4)], { w: h2R(.05, .11), h: h2R(.1, .2), keo: 1, g: 10, l: h2R(.35, .6), mau: '#49b4f2', mau2: '#ffffff', cong: .3, giu: .7 });
      if (i % 2) L.h('khoi', [px, 1.05 * to * c, pz], [fx * 2, .6, fz * 2], { w: h2R(.2, .34) * Math.sqrt(to), lon: [.6, 1.4], l: .42, mau: '#bfe9fb', mau2: '#ffffff', cong: .1, op: .72, giu: .1 });
      if (i % 3 === 0) H._h('khoi', px, 1.1 * to * c, pz, fx * h2R(1.4, 2.4), h2R(.4, 1.2), fz * h2R(1.4, 2.4), h2R(.32, .52) * Math.sqrt(to), i % 2 ? '#ffffff' : '#d9f1f6', { g: 5, nay: 0, l: h2R(.3, .5), lon: 1.1, sang: 1 + 2.0 * (SAN.toi_ || 0) });
    }
  };
  const cuonNuoc = (H, a, ms, r, n, cao = 1.6) => {
    const L = H.L;
    for (let i = 0; i < H.n2(n); i++) H._cho(i / n * ms * .8).then(() => {
      const p = a.g.position, g = i * 2.4;
      L.h('giot', [p.x + Math.cos(g) * r, .12, p.z + Math.sin(g) * r], [0, h2R(.9, 1.5) * cao, 0], { w: h2R(.09, .15), h: h2R(.16, .26), cuon: 7, tam: [p.x, 0, p.z], l: h2R(.55, .8), mau: '#2f9fe6', mau2: '#ffffff', cong: .3, giu: .7 });
    });
    for (let i = 0; i < 5; i++) {
      const g = i * 1.257, p = a.g.position;
      H._h('giot', p.x + Math.cos(g) * r, .2, p.z + Math.sin(g) * r, -Math.sin(g) * 2, h2R(1.6, 2.6), Math.cos(g) * 2, .3, HI_MAU.nuoc[i % 4], { keo: 1, g: 3, nay: 0, l: .7, tre: i * ms / 6000 });
    }
  };

  // Nhảy Triều: cưỡi sóng thấp lao tới, quật đuôi dựng vương miện nước
  DIEN2.thoiloi.nhaytrieu = async c => {
    const { a, q, H, cam, S } = c, lan = S.lanDien, p = q.nha, b = a.truoc(q, 1.15), w = a.huongToi(q) * RAD, wd = w / RAD;
    c.va = false; cam.nhich({ ve: q, k: .32, gan: 1.14 }, 360);
    a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 130);
    a.dong({ goc: bep(.76), than: { r: [10, 0, 0] }, vay: { s: [1, .8, 1] }, duoi: { r: [16, 0, 0] }, ...tay(-10, 20) }, 150);
    H.vung(a.noi('chan'), 1.25, .8); cuonNuoc(H, a, 200, .8, 7, 1.1); await wait(165);
    a.dong({ goc: bep(1.14), than: { r: [-14, 0, 0] }, vay: { s: [1.45, 1.12, 1.08] }, duoi: { r: [-14, 0, 0] }, ...tay(62, -20) }, 110);
    const dx = b.x - a.nha.x, dz = b.z - a.nha.z; let ve = 0;
    a.di({ x: b.x, z: b.z, yaw: wd }, 400, { cao: .85, ease: 'io' });
    await H.keoDai(400, (t, k) => {
      if (S.lanDien !== lan) return;
      const e = k * k * (3 - 2 * k), x = a.nha.x + dx * e, z = a.nha.z + dz * e, to = .95 * Math.min(1, hiBat(k / .3));
      datSong(H, x - Math.sin(w) * .35, z - Math.cos(w) * .35, w, to, 1.15);
      if (t > ve * 34) { ve++; bot(H, x, z, w, to, 1.05, 3); if (ve % 3 === 0) H.vung([x, 0, z], .8, .9, { op: .7 }); }
    });
    if (S.lanDien !== lan) return;
    a.dong({ goc: { s: [1.14, .8, 1.14] }, than: { r: [26, 0, 0] }, vay: { s: [1.2, .95, 1] }, duoi: { r: [-34, 0, 0] }, ...tay(-16, 40) }, 60, 'in');
    const t = q.noi('tam'), m = [p.x, t.y, p.z];
    H.nuocVo(m, 1.5); H.loa([t.x, t.y, t.z], ['#8fdcff', '#ffffff'], .9, 240);
    H.vet(t.clone().lerp(cam.c.position, .07), [a.s, -.7, 0], '#7fd4ff', { to: 1.2, sao: 0, ms: 300 });
    cam.rung(.12); S.canh.gach(p.x, p.z, .7);
    const tr = c.trung();
    H.keoDai(260, (t2, k, xong) => { if (S.lanDien !== lan) return; datSong(H, b.x + Math.sin(w) * (.5 + k * .5), b.z + Math.cos(w) * (.5 + k * .5), w, .95 * (1 - k * .55), 1.15 + k * .4, k); if (xong) tatSong(H); });
    await wait(210);
    const vc = cam.ve(340);
    a.dong({ goc: bep(1.05), than: { r: [-8, 0, 0] }, vay: {}, duoi: {}, ...tay(20) }, 110);
    await a.di({ x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, 330, { cao: .8 });
    H.bui(a.noi('chan'), 4); a.ve(140, 'back');
    await Promise.all([tr, vc]); await wait(60);
  };

  // Sóng Dựng Buồm: tối sân 0.3s + đèn rọi, giương vây thành buồm, sóng lớn dựng lên rồi trùm cả ba địch
  DIEN2.thoiloi.songbuom = async c => {
    const { a, ds, H, S, cam } = c, lan = S.lanDien, G = giua(ds), w0 = Math.atan2(G.x - a.nha.x, G.z - a.nha.z), wd = w0 / RAD, fx = Math.sin(w0), fz = Math.cos(w0), sx = fz, sz = -fx;
    c.va = false;
    const n0 = cam.goc0().goc, g1 = cam.gocTrong(a.noi('tam'), 6, a.side ? -70 : 24, 9, [a]);
    let W = 0; for (const q of ds) W = Math.max(W, Math.abs((q.nha.x - G.x) * sx + (q.nha.z - G.z) * sz)); W += 1.15;
    S.toi(.8, 300); cam.canh({ con: a, xa: 6.4, goc: g1, cao: 9, y: .35, tranh: 0 }, 380);
    a.di({ x: a.nha.x, z: a.nha.z, yaw: g1 + clamp(((wd - g1) % 360 + 540) % 360 - 180, -30, 30) }, 240);
    a.dong({ goc: bep(.78), than: { r: [12, 0, 0] }, dau: { r: [8, 0, 0] }, vay: { s: [.7, .72, 1] }, ...tay(-20, 30) }, 280, 'io');
    H.vung(a.noi('chan'), 2, 2.4, { vao: .15, giu: .8 }); cuonNuoc(H, a, 620, 1.05, 26, 1.7); await wait(330);
    a.dong({ goc: bep(1.16), than: { r: [-16, 0, 0] }, dau: { r: [-14, 0, 0] }, vay: { s: [1.85, 1.28, 1.12] }, ...tay(74, -10) }, 150, 'back');
    H.loa(a.noi('dinh').toArray(), ['#5fc4ff', '#ffffff'], .85, 260);
    H.D.chop(a.noi('tam').toArray(), '#7fd0ff', 22, 420); cam.rung(.07); await wait(290);
    const x0 = a.nha.x - fx * 1.5, z0 = a.nha.z - fz * 1.5, L1 = Math.hypot(G.x - x0, G.z - z0) + 1.7;
    const g2 = clamp(n0, -74, -30), nua = [(a.nha.x + G.x) / 2, 1.5, (a.nha.z + G.z) / 2];
    cam.canh({ nhin: nua, xa: 13.6, goc: g2, cao: 17, tranh: 0 }, 420); a.nhun(.8, 90);
    const TO = 2.05; let ve = 0; a.di({ x: a.nha.x, z: a.nha.z, yaw: wd }, 160);
    await H.keoDai(420, (t, k) => { if (S.lanDien !== lan) return; datSong(H, x0, z0, w0, TO * Math.max(.02, hiBat(k * .8)), W); if (t > ve * 40) { ve++; bot(H, x0, z0, w0, TO * k, W, 4); } });
    if (S.lanDien !== lan) return;
    a.dong({ goc: bep(1.08), than: { r: [18, 0, 0] }, dau: { r: [-8, 0, 0] }, vay: { s: [1.6, 1.15, 1.05] }, ...tay(50, 30) }, 140);
    const T = 760, tr = [], da = new Set(), xa = q => (q.nha.x - x0) * fx + (q.nha.z - z0) * fz;
    const tt = [...ds].sort((m, n) => xa(m) - xa(n)), n1 = ++a.n; ve = 0; let vu = 0;
    await H.keoDai(T, (t, k) => {
      if (S.lanDien !== lan) return;
      const e = k * (.5 + .5 * k), d = L1 * e, x = x0 + fx * d, z = z0 + fz * d;
      datSong(H, x, z, w0, TO, W);
      if (a.n === n1) { a.g.position.set(x + fx * .25, Math.min(1.16 * TO, 1.16 * TO * hiMem(k / .22)) * .82, z + fz * .25); a.yaw = wd; }
      if (t > ve * 26) { ve++; bot(H, x, z, w0, TO, W, 5); }
      if (t > vu * 105) { vu++; H.vung([x - fx * .8, 0, z - fz * .8], 1.9, 1.5, { op: .8 }); }
      tt.forEach((q, i) => {
        if (da.has(q) || xa(q) > d + .75) return;
        da.add(q); const m = q.noi('tam').toArray();
        H.nuocVo(m, 1.35); H.loa(m, ['#8fdcff', '#ffffff'], .8, 220); cam.rung(.1); S.canh.gach(m[0], m[2], .8);
        const vt = c.nhat && c.nhat.length ? c.nhat.indexOf(q) : ds.indexOf(q);
        tr.push(c.trung(vt < 0 ? undefined : Math.max(vt, i)));
      });
    });
    if (S.lanDien !== lan) return;
    S.chamLai(.35, 90);
    const xe = x0 + fx * L1, ze = z0 + fz * L1;
    H.nuocVo([xe, .4, ze], 1.9);
    H.khoi2([xe, .5, ze], 6, { mau: '#9fdcf6', mau2: '#ffffff', r: 1.6, to: 1.5, op: .55, l: .9 });
    cam.rung(.18);
    H.keoDai(380, (t, k, xong) => { if (S.lanDien !== lan) return; datSong(H, xe + fx * k * .7, ze + fz * k * .7, w0, TO * (1 - k * .7), W * (1 + k * .15), k * 1.05); if (xong) tatSong(H); });
    S.toi(0, 420);
    a.dong({ goc: bep(1.05), than: { r: [-10, 0, 0] }, dau: {}, vay: { s: [1.2, 1.05, 1] }, ...tay(40) }, 150);
    const vc = cam.ve(520);
    await a.di({ x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, 470, { cao: 1.1 });
    H.nuocVo([a.nha.x, .3, a.nha.z], .7, 0);
    a.nhun(.84, 60).then(() => a.ve(170, 'back'));
    await Promise.all([...tr, vc]); await wait(120);
  };

  // Gõ Trống Trời: giáng xuống sàn, điện chạy theo khe gạch tới từng con rồi trời đánh xuống (không vòng tròn sàn)
  DIEN2.coc.trongtroi = async c => {
    const { a, ds, H, S, cam } = c, G = giua(ds), yaw = a.huongToi(G), tr = [];
    c.va = false; a.dangDanh = 1;
    try {
      cam.nhich({ ve: [G.x, .5, G.z], k: .16, gan: 1.05 }, 320);
      a.di({ x: a.nha.x, z: a.nha.z, yaw }, 150);
      const gio = s => ({ r: [-112, 0, 46 * s], p: [.09 * s, .1, 0], s: 1.24 });
      a.dong({ goc: bep(.84), than: { r: [6, 0, 0] } }, 90);
      a.dong({ may: { p: [0, .16, 0], s: 1.3 } }, 180, 'back'); await wait(95);
      a.dong({ goc: bep(1.16), than: { r: [-20, 0, 0], p: [0, .08, 0] }, tayT: gio(1), tayP: gio(-1) }, 130);
      a.di({ x: a.nha.x, z: a.nha.z, yaw }, 230, { cao: .6, ease: 'lin' });
      for (const s of [.62, -.62]) H.set2(() => a.noi('may'), () => a.noi([s, 1.5, .1]), { ms: 200, day: .07, lech: .12 });
      await wait(165);
      const ha = { r: [6, 0, 0], s: 1.1 };
      a.dong({ goc: bep(.8), than: { r: [10, 0, 0], p: [0, 0, 0] }, dau: { r: [10, 0, 0] }, tayT: ha, tayP: ha, may: { p: [0, .26, 0], s: 1.65 } }, 65, 'in');
      await wait(64);
      const p = a.noi([0, 0, .45]), o = [p.x, .06, p.z];
      S.canh.gach(o[0], o[2], 1.1); cam.rung(.1); H.luoiSan(o, 2.0, .55); H.bui(o, 6);
      H.tia(o, HM.dien, 9, { v: 6, b0: 0, g: 3 }); H.D.chop([o[0], .8, o[2]], '#ffd98a', 24, 260);
      ds.forEach((q, i) => {
        const e = q.nha, m = i % 2 ? [e.x, .07, o[2] + (e.z - o[2]) * .35] : [o[0] + (e.x - o[0]) * .4, .07, e.z], tre = 20 + i * 90;
        H.set2(o, m, { ms: 230, day: .08, tre, lech: .1, khuc: 5 });
        H.set2(m, [e.x, .07, e.z], { ms: 240, day: .08, tre: tre + 60, lech: .1, khuc: 5 });
        H._cho(tre + 70).then(() => H.luoiSan([e.x, 0, e.z], 1.1, .48));
        tr.push(H._cho(tre + 40).then(() => H.set(q.noi('chan'), { cao: 3.5 })).then(() => {
          cam.rung(.08); a.dong({ may: { p: [0, .22, 0], s: 1.5 - i * .12 } }, 70, 'back');
          S.canh.gach(e.x, e.z, .6);
          return c.trung(c.nhat && c.nhat.length ? Math.max(i, c.nhat.indexOf(q)) : i);
        }));
      });
      await wait(170);
      a.dong({ goc: bep(1.05), than: { r: [-10, 0, 0] }, dau: { r: [-12, 0, 0] }, tayT: { r: [-30, 0, 14] }, tayP: { r: [-30, 0, -14] } }, 160);
      await wait(210 + ds.length * 70);
      const vc = cam.ve(280);
      a.di({ x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, 220);
      await Promise.all([a.ve(240, 'back'), ...tr, vc]);
    } finally { a.dangDanh = 0; }
  };
}
