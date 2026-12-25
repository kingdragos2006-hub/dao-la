// ===== Măng: đứng chờ và bốn kỹ năng. Khớp: goc > than, chanT, chanP; than > beT, beP (vạt áo bẹ), tayT, tayP (tay lá), dau; dau > mat, nham, ngon (chóp xanh) =====
{
  const T_ = (z, y = 0, x = 0) => ({ tayT: { r: [x, -y, z] }, tayP: { r: [x, y, -z] } }); // hai tay lá: z giơ lên, y đưa ra trước
  const AO = (z, y = 0) => ({ beT: { r: [0, -y, -z] }, beP: { r: [0, y, z] } }); // mở hai vạt áo
  const xoay = (a, tu, den, ms, ease = 'io') => tw(ms, k => { a.ng[1] = tu + (den - tu) * k; }, ease); // quay tròn tại chỗ
  const gan = (a, y) => a.yaw + (((y - a.yaw + 180) % 360) + 360) % 360 - 180; // cùng hướng y nhưng quay đường ngắn nhất
  const toi = (a, q) => { const x = q.nha.x - a.nha.x, z = q.nha.z - a.nha.z, l = Math.hypot(x, z) || 1; return { x: x / l, z: z / l, l }; }; // hướng thật trên mặt sân từ chỗ đứng của a tới chỗ đứng của q
  const giua = (a, q) => [(a.nha.x + q.nha.x) / 2, .6, (a.nha.z + q.nha.z) / 2]; // giữa hai con, để máy ngó vào đúng chỗ đang diễn
  // góc nhích cho máy: bình thường xoay nhẹ 5 độ; nếu từ góc người chơi mà a đứng che ngay trước bạn q ở gần thì dạt sang bên và nâng lên một chút
  const lach = (cam, a, q) => { const x = a.nha.x - q.nha.x, z = a.nha.z - q.nha.z, g = cam.goc0().goc, e = ((g - Math.atan2(x, z) / RAD + 540) % 360 + 360) % 360 - 180; return q === a || Math.hypot(x, z) > 3.2 || Math.abs(e) > 38 ? { goc: 5, cao: -2 } : { goc: clamp(g + (e < 0 ? -14 : 14), ...HAN_MAY.goc) - g, cao: 7 }; };
  const chay = f => async function (c) { const a = c.a; a.banDien = 1; try { await f.call(this, c); } finally { a.banDien = 0; a.ng[0] = a.ng[1] = 0; if (!a.song) a.ve(120); } };

  // chóp xanh ngả theo gió như ngọn tre, người đung đưa ngược lại, tay lá phất, vạt áo phập phồng, thi thoảng nhún nhảy một cái. Biên độ đủ để thấy từ sau lưng và từ trên cao
  NGHI.mang = (c, t, q) => {
    const gio = Math.sin(t * 1.3) + .45 * Math.sin(t * 2.9 + 1), ph = Math.sin(t * 8.5) * Math.max(0, Math.sin(t * .8)), h = Math.sin(t * 2.3);
    c.set('ngon', [gio * 5 * q, 0, (gio * 10 + Math.sin(t * 6.1) * 1.5) * q]); c.set('than', [Math.sin(t * 1.15) * 1.2 * q, Math.sin(t * .65) * 4 * q, -gio * 3.2 * q]);
    c.set('tayT', [0, 0, (h * 6 + ph * 8 + 7) * q]); c.set('tayP', [0, 0, -(h * 6 - ph * 8 + 7) * q]); c.set('beT', [0, 0, -(6 + h * 5) * q]); c.set('beP', [0, 0, (6 + h * 5) * q]);
    const k = (t % 5.4) / .62, nh = k < 1 && !c.banDien ? q : 0; if (nh) { const u = k < .28 ? -Math.sin(k / .28 * Math.PI) * .08 : k < .74 ? .06 * Math.sin((k - .28) / .46 * Math.PI) : -Math.sin((k - .74) / .26 * Math.PI) * .06, y = k > .28 && k < .74 ? Math.sin((k - .28) / .46 * Math.PI) * .15 : 0; c.set('goc', null, [0, y, 0], [1 - u * .6, 1 + u, 1 - u * .6]); if (y) { c.set('tayT', [0, 0, 6 + y * 260]); c.set('tayP', [0, 0, -6 - y * 260]); } } else c.set('goc', null, [0, 0, 0]);
  };

  // đợi tới lúc khiên của trận thật sự nở ra (đòn có thể kéo theo phản đòn, gục...) để khép áo đúng nhịp
  const doiKhien = async (H, xong) => { let het = 0; xong.then(() => { het = 1; }); for (let t = 0; t < 2400 && !het && !H.mi.some(m => m.k === 'sen'); t += 20) await wait(20); };

  const RE = '#cda98c'; // nâu rễ, sậm hơn gạch sân cho dễ thấy từ xa
  // một sợi rễ trồi lên khỏi mặt gạch, uốn éo chạy từ chân Măng tới sát chân địch. cach: dừng trước tâm địch bao xa
  const reChay = (H, p, q, ms, lech, cach = .5) => {
    const d0 = Math.hypot(q.x - p.x, q.z - p.z) || 1; q = q.clone().lerp(p, cach / d0); p = p.clone().lerp(q, .8 / d0); const x = q.x - p.x, z = q.z - p.z, L = Math.hypot(x, z) || 1, n = hiK(Math.round(L / .38), 6, 18), b0 = L / n, sx = z / L, sz = -x / L, M = [];
    const P = i => { const u = i / n, w = Math.sin(i * b0 * 2.1 + lech * 2.2) * .17 + lech * .2 * Math.sin(u * Math.PI); return [p.x + x * u + sx * w, .13 + .17 * Math.sin(i * 1.45 + lech), p.z + z * u + sz * w]; };
    for (let i = 0; i < n; i++) M.push([H._m('re', RE), P(i), P(i + 1), 0]);
    return H._chay(ms + 570, t => M.forEach((q, i) => {
      const [m, a, b] = q, u = t - i / n * ms, k = Math.max(0, hiBat(u / 150)) * hiTeo((u - 400) / 170); if (u <= 0 || k <= 0) { m.a = 0; return; }
      if (!q[3]) { q[3] = 1; H._h('vien', a[0], .1, a[2], hiR(-1.1, 1.1), hiR(1.8, 3), hiR(-1.1, 1.1), hiR(.16, .26), HI_MAU.dat[i % 4], { l: .5 }); if (i % 3 === 1) H._h('khoi', a[0] + sx * .3 * lech, .1, a[2] + sz * .3 * lech, sx * lech, .4, sz * lech, .46, HI_MAU.bui[i % 3], { g: 0, lon: 1.2, l: .45 }); }
      const y0 = a[1] - .25 * (1 - k), y1 = b[1] - .25 * (1 - k), l = Math.hypot(b[0] - a[0], y1 - y0, b[2] - a[2]); HI_U.set((b[0] - a[0]) / l, (y1 - y0) / l, (b[2] - a[2]) / l); m.q.setFromUnitVectors(HI_Y, HI_U); m.x = a[0]; m.y = y0; m.z = a[2]; m.a = m.c = (.4 + .05 * Math.min(3, i)) * k; m.b = l * 1.2;
    })).then(() => H._bo(M.map(q => q[0])));
  };
  // nắm hạt giống bay vòng cung từ tay lá tới quanh chân bạn; bạn đứng xa thì hạt bay cao, vượt qua đầu bạn đứng giữa
  const gieo = (H, tu, den, r, n) => { const d = Math.hypot(den.x - tu.x, den.z - tu.z), t0 = hiK(.22 + .1 * d, .34, .62), g = d > 3 ? 31 : 24; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + hiR(-.3, .3), t = t0 * hiR(.92, 1.08), q = r * hiR(.6, 1.15), x = den.x + Math.cos(a) * q - tu.x, z = den.z + Math.sin(a) * q - tu.z; H._h('hat', tu.x, tu.y, tu.z, x / t, (-tu.y + g / 2 * t * t) / t, z / t, hiR(.4, .56), ['#e4f0b0', '#f3d56a', '#8fca5c'][i % 3], { g, l: t + .26, tre: i / n * .1, nay: 1 }); } return t0; };

  DIEN.mang = {
    // Bẹ Măng: xoay tít tại chỗ, một vạt áo bật mở, thanh bẹ văng ra; xong khép áo lại, cánh khiên ôm lấy người
    bemang: chay(async ({ a, q, H, cam, trung }) => {
      const s = a.s, y = gan(a, a.huongToi(q)), D = toi(a, q); cam.nhich({ ve: giua(a, q), k: .4, gan: 1.16, goc: 5, cao: -2 }, 380);
      a.nhun(.8, 130); a.dong({ than: { r: [5, 0, 0] }, dau: { r: [6, 0, 0] }, ...T_(-14, 30), ...AO(-3) }, 130); await xoay(a, 0, -48 * s, 130, 'out');
      a.di({ x: a.nha.x, z: a.nha.z, yaw: y }, 330, { cao: .38, ease: 'lin' }); a.nhun(1.14, 110); a.dong({ than: { r: [-3, 0, 0] }, dau: {}, ...T_(54, 0), ...AO(20) }, 130); const quay = xoay(a, -48 * s, 360 * s, 340, 'lin'); await wait(205);
      // vạt áo phía máy quay hất tung ra, bẹ rời tay bay vòng cung tới ngực địch
      const vat = (m, n) => s > 0 ? { beP: { r: [0, 0, m] }, beT: { r: [0, 0, -n] } } : { beT: { r: [0, 0, -m] }, beP: { r: [0, 0, n] } }; a.dong(vat(62, 26), 70); await wait(65);
      const den = q.noi('tam'), r = q.diem.beo * .5, tu = [a.nha.x + D.x * .55, .95, a.nha.z + D.z * .55]; den.x -= D.x * r; den.z -= D.z * r; const bay = H.dan('be', tu, den, { cao: .3 + D.l * .05, ms: 250 + D.l * 14, to: 1.35 });
      await quay; a.ng[1] = 0; a.nhun(.84, 70); a.dong(vat(26, 10), 240, 'back'); a.dong({ than: { r: [13, -16 * s, 0] }, dau: { r: [-6, 0, 0] }, tayT: { r: [0, s > 0 ? 40 : -60, s > 0 ? 20 : 34] }, tayP: { r: [0, s > 0 ? 60 : -40, s > 0 ? -34 : -20] } }, 90); H.bui(a.noi('chan'), 5); await wait(70); a.nhun(1.03, 150); await bay;
      const tr = trung(); await wait(110); a.dong({ than: { r: [2, -4 * s, 0] }, dau: {}, ...T_(16, 14), ...AO(8) }, 180, 'back'); await doiKhien(H, tr); if (!a.song) { a.veNha(200, 0); await tr; return; } // khiên nở: tay và áo ôm vào
      a.nhun(.86, 110); a.dong({ than: { r: [7, 0, 0] }, dau: { r: [8, 0, 0] }, ...T_(8, 68), ...AO(-4) }, 130, 'back'); a.nham(1); await wait(150); a.nham(0); a.nhun(1.09, 100); a.dong({ than: { r: [-4, 0, 0] }, dau: { r: [-5, 0, 0] }, ...T_(40), ...AO(16) }, 100); await wait(95); cam.ve(330); a.ve(250, 'back'); await Promise.all([tr, a.veNha(250, .14), wait(335)]);
    }),
    // Rễ Quấn: cắm chân, dậm lún xuống sân, rễ chạy ngầm tới quấn lấy địch rồi siết
    requan: chay(async ({ a, q, H, S, cam, trung }) => {
      const y = gan(a, a.huongToi(q)), G = a.noi('chan'), D = toi(a, q), T = 170 + D.l * 14; cam.nhich({ ve: giua(a, q), k: .45, gan: 1.16, goc: 6, cao: -2 }, 420);
      a.dong({ ...T_(74, 6), ...AO(24), than: { r: [-9, 0, 0] }, dau: { r: [-5, 0, 0] } }, 200); a.nhun(1.16, 170); await a.di({ x: a.nha.x, z: a.nha.z, yaw: y }, 210, { cao: .55, ease: 'lin' });
      // dậm: cả con lún xuống mặt gạch, hai tay lá đập về phía địch
      a.dong({ goc: { p: [0, -.09, 0], s: [1.2, .7, 1.2] }, than: { r: [15, 0, 0] }, dau: { r: [-4, 0, 0] }, ...T_(-8, 58), ...AO(16) }, 65); H.bui(G, 9); S.canh.gach(G.x, G.z, .9); cam.rung(.07); await wait(60);
      const den = q.noi('chan'), sat = q.diem.beo * .75; reChay(H, G, den, T, -1, sat); if (!H.nhe) reChay(H, G, den, T, 1, sat); a.dong({ goc: { p: [0, -.1, 0], s: [1.08, .87, 1.08] } }, 170, 'back'); await wait(T - 80);
      S.canh.gach(den.x, den.z, .7); const quan = H.re(den, { beo: Math.max(.66, q.diem.beo), cao: Math.min(1.35, q.diem.cao * .74), giu: 380 }); for (const m of H.mi) if (m.k === 're' && !m.m) m.m = H._mau(RE); a.dong({ than: { r: [6, 0, 0] }, ...T_(18, 70), ...AO(10) }, 220); await wait(270);
      // siết: kéo hai tay về, người ngả ra sau, địch bị bóp
      a.dong({ goc: { p: [0, -.1, 0], s: [1.13, .8, 1.13] }, than: { r: [-13, 0, 0] }, dau: { r: [9, 0, 0] }, ...T_(46, 20), ...AO(26) }, 110); a.nham(1); q.dong({ goc: { s: [.84, 1.12, .84] } }, 110); await quan; const tr = trung(); await wait(140); a.nham(0); q.song && q.dong({ goc: {} }, 220, 'back'); a.dong({ goc: { p: [0, -.05, 0], s: [1.08, .86, 1.08] }, than: { r: [3, 0, 0] }, dau: {}, ...T_(10), ...AO(8) }, 70); await wait(45);
      // nhổ chân lên
      H.bui(G, 5); a.dong({ ...T_(50), ...AO(20) }, 110); a.nhun(1.1, 100); cam.ve(400); const ve = a.veNha(230, .26, 'lin'); await wait(150); a.ve(80); await ve; a.nhun(.88, 50); await wait(50); a.nhun(1, 150, 'back'); await Promise.all([tr, wait(155)]);
    }),
    // Nhú Mầm: quay sang bạn, vung tay lá gieo hạt, mầm mọc quanh chân bạn
    nhumam: chay(async ({ a, q, H, cam, trung }) => {
      const s = a.s, minh = q === a, y = minh ? a.nha.yaw : gan(a, a.huongToi(q)), G = q.noi('chan'); cam.nhich({ ve: minh ? a : giua(a, q), k: .35, gan: 1.2, ...lach(cam, a, q) }, 380);
      a.dong({ tayT: { r: [0, -78, 8] }, tayP: { r: [0, 78, -8] }, than: { r: [-6, 0, 0] }, dau: { r: [8, 0, 0] } }, 200); a.nhun(.88, 160); await a.di({ x: a.nha.x, z: a.nha.z, yaw: y }, 195, { cao: .2 });
      let bay = 0; if (minh) { // gieo quanh mình: xoay một vòng, tay dang ra rắc hạt
        a.nhun(1.07, 160); a.dong({ ...T_(28), ...AO(22), than: {}, dau: { r: [4, 0, 0] } }, 160); const r = xoay(a, 0, 360 * s, 460); for (let i = 0; i < 4; i++) { await wait(75); bay = gieo(H, a.noi(i % 2 ? [.75, .85, .2] : [-.75, .85, .2]), G, .95, H.nhe ? 2 : 5); } await r; a.ng[1] = 0;
      } else { // hai tay vun hạt vào lòng rồi rải ra, trái trước phải sau
        a.nhun(1.06, 160); a.dong({ than: { r: [13, 18, 0] }, dau: { r: [4, 0, 0] }, tayT: { r: [0, -20, 44], s: 1.3 }, ...AO(16) }, 170); await wait(70); gieo(H, a.noi([.62, .75, .6]), G, q.diem.beo + .25, H.nhe ? 4 : 9); await wait(130); a.dong({ than: { r: [14, -18, 0] }, tayT: { r: [0, 0, 20] }, tayP: { r: [0, 20, -44], s: 1.3 } }, 170); await wait(70); bay = gieo(H, a.noi([-.62, .7, .6]), G, q.diem.beo + .25, H.nhe ? 4 : 9); await wait(bay * 1000 - 180);
      }
      H.mam(G, { beo: Math.max(.72, q.diem.beo + .14) }); a.dong({ than: { r: [4, 0, 0] }, dau: { r: [-3, 0, 0] }, ...T_(minh ? 34 : 30, 40), ...AO(8) }, 180); await wait(185);
      a.nham(1); const tr = trung(); q.nhun(.88, 90).then(() => q.song && q.nhun(1.1, 130)).then(() => q.song && q.nhun(1, 240, 'back')); a.dong({ than: {}, dau: { r: [-5, 0, 0] }, ...T_(56), ...AO(20) }, 150); await wait(210); a.nham(0); cam.ve(380); a.ve(290, 'back'); await Promise.all([tr, a.veNha(290, .12), wait(385)]);
    }),
    // Luỹ Tre: nhảy ra trước đội, vươn cao, hít một hơi, dậm chân rồi bật lùi về; hàng tre mọc chắn ngang giữa hai đội
    luytre: chay(async ({ a, H, S, cam, trung }) => {
      const s = a.s, ban = S.cons.filter(c => c.side === a.side && c.song), P = ban.map(c => v3(c.nha.x, 0, c.nha.z)), t = P.reduce((u, p) => u.add(p), v3()).multiplyScalar(1 / P.length), K = Math.max(1, 2 / cam.c.aspect);
      const fx = .948 * s, fz = .318 * s, yF = gan(a, Math.atan2(fx, fz) / RAD), truoc = Math.max(...P.map(p => (p.x - t.x) * fx + (p.z - t.z) * fz)), X = t.x + fx * (truoc + 1.75), Z = t.z + fz * (truoc + 1.75), G = v3(X, 0, Z); // f: hướng nối giữa hai đội; G: chỗ nhảy ra đứng trước cả đội
      S.toi(.72, 300); a.dong({ ...T_(-8, 30), ...AO(-3), than: { r: [7, 0, 0] }, dau: { r: [6, 0, 0] } }, 110); await a.nhun(.8, 110); a.nhun(1.12, 90); a.dong({ ...T_(58), ...AO(24), than: { r: [-4, 0, 0] }, dau: {} }, 130); cam.canh({ nhin: [X, 1.28, Z], bo: [a], xa: 7.7 * K, goc: s > 0 ? 10 : -78, cao: 8 }, 400); await a.di({ x: X, z: Z, yaw: s > 0 ? yF - 26 : yF + 12 }, 340, { cao: 1.15, ease: 'lin' });
      // tiếp đất, thu mình nhắm mắt lấy hơi rồi vươn vụt lên như măng gặp mưa
      H.bui(G, 5); a.nham(1); a.dong({ goc: { s: [1.16, .74, 1.16] }, than: { r: [6, 0, 0] }, dau: { r: [8, 0, 0] }, ...T_(-10, 58), ...AO(-3) }, 90); await wait(210);
      a.nham(0); a.dong({ goc: { s: [.91, 1.28, .91] }, than: { r: [-3, 0, 0] }, dau: { r: [-5, 0, 0] }, ...T_(74), ...AO(30) }, 220, 'back'); H._hatNem('la', [X, .4, Z], HI_MAU.la, H._sl(12), 2.4, 4, .34, { g: 4, can: 1, l: .8 }); H.vong(G, '#8fca5c', 1.2, { ms: 420 }); await wait(230);
      a.dong({ goc: { s: [1.05, 1.17, 1.05] }, ...T_(60), ...AO(40) }, 150, 'io'); await wait(150); a.dong({ goc: { s: [.89, 1.32, .89] }, ...T_(86) }, 100); await a.di({ x: X, z: Z, yaw: yF }, 190, { cao: .24, ease: 'lin' });
      a.dong({ goc: { s: [1.2, .72, 1.2] }, than: { r: [9, 0, 0] }, dau: { r: [5, 0, 0] }, ...T_(-6, 40), ...AO(20) }, 60); H.bui(G, 9); S.canh.gach(X, Z, 1.3); cam.rung(.13); S.chamLai(.35, 70); await wait(60);
      // bật lùi về hàng, tre mọc vụt lên ngay sau gót; máy lùi ra ngang hông đội cho thấy cả đội đứng sau luỹ
      cam.canh({ nhin: [t.x + fx * .6, .48, t.z + fz * .6], bo: ban, tranh: 0, xa: 9.8 * K, goc: s > 0 ? -56 : 18, cao: 21 }, 620); a.dong({ goc: { s: [.94, 1.1, .94] }, than: { r: [-6, 0, 0] }, dau: {}, ...T_(52), ...AO(18) }, 110); const ve = a.veNha(360, 1.25, 'lin'); await wait(170);
      const luy = H.luy(P, { huong: [fx, 0, fz], nghieng: 0, xa: .95 }); S.toi(.3, 500); await ve; a.dong({ goc: { s: [1.12, .84, 1.12] }, than: {}, dau: {}, ...T_(20), ...AO(6) }, 70); H.bui(a.noi('chan'), 4); await wait(80); a.nhun(1, 200, 'back'); await wait(180);
      const tr = trung(); ban.forEach((c, i) => wait(i * 120).then(() => c.song && c.nhun(.9, 90)).then(() => c.song && c.nhun(1.08, 130)).then(() => c.song && c.nhun(1, 220, 'back'))); wait(120).then(() => a.dong({ than: { r: [-3, 0, 0] }, dau: { r: [-4, 0, 0] }, ...T_(50), ...AO(12) }, 200, 'back')); const { rut } = await luy; await tr; await wait(240);
      const lui = rut(); cam.ve(480); S.toi(0, 400); a.ve(300); await Promise.all([lui, wait(485)]);
    }),
  };
}
