// ===== Cóc Tía: con cóc đi kiện Trời. Nặng nề, cau có, cụm mây trên đầu lúc nào cũng lẽo đẽo theo sau một nhịp =====
{
  const bep = k => ({ s: [1 / Math.sqrt(k), k, 1 / Math.sqrt(k)] }), hai = (o, o2) => ({ tayT: o, tayP: o2 || { ...o, r: o.r && [o.r[0], -o.r[1], -o.r[2]] } }); // hai chân trước đối nhau

  // ---- lúc đứng chờ: cổ họng phập phồng, mây trôi chậm hơn người, mưa nhỏ giọt, chớp mắt nặng nề, lâu lâu nấc một cái cho mây nảy theo (nhìn từ trên cao vẫn thấy) ----
  NGHI.coc = (c, t, q) => {
    const p = c.g.position, m = c.mayTheo || (c.mayTheo = { t, x: p.x, y: 0, z: p.z, k: 1, ngua: 0, e: 1 }), dt = clamp(t - m.t, 0, .05), y = p.y; m.t = t;
    const th = Math.min(1, dt * 11); m.x += (p.x - m.x) * th; m.z += (p.z - m.z) * th; m.y += (y - m.y) * Math.min(1, dt * 10); m.k += ((c.song ? 1 : 0) - m.k) * Math.min(1, dt * (c.song ? 5 : 11)); // gục thì mây tan, đứng dậy thì mây tụ lại
    let ox = m.x - p.x, oz = m.z - p.z; const l = Math.hypot(ox, oz), g = l > .42 ? .42 / l : 1, e = c.yaw * RAD, lx = (ox * Math.cos(e) - oz * Math.sin(e)) * g, lz = (ox * Math.sin(e) + oz * Math.cos(e)) * g, ly = clamp(m.y - y, -.1, .4);
    m.e += ((c.dangDanh ? .25 : 1) - m.e) * Math.min(1, dt * 9); q *= m.e; const nac = Math.sin(clamp((t * .19 % 1) / .08, 0, 1) * Math.PI) * q, tho = Math.sin(t * 2.3) * q, troi = Math.sin(t * .6 - 1.1) * .12 * q, sau = Math.cos(t * .6 - 1.1) * .06 * q, nh = Math.sin(t * 1.5) * q, k = Math.max(1e-3, m.k);
    c.set('may', [lz * 26, -45 - c.yaw, -lx * 26 + Math.sin(t * .9) * 4 * q], [lx + troi, ly + nh * .05 + nac * .16, lz + sau], [k * (1 + nh * .035 + nac * .1), k * (1 - nh * .045 - nac * .12), k * (1 + nh * .035 + nac * .1)]); // mặt bè của mây luôn quay ra phía máy
    c.set('than', [Math.sin(t * 1.15) * 1.2 * q - nac * 5, 0, Math.sin(t * 1.15 + 1) * 2.4 * q]); c.set('dau', [Math.sin(t * 2.3 - .6) * 1.6 * q - nac * 6, clamp(Math.sin(t * .5) * 1.7, -1, 1) * 11 * q, 0]);
    const f = (t * 1.15) % 1, hien = f < .18 ? f / .18 : f > .84 ? (1 - f) / .16 : 1; c.set('mua', null, [0, .07 - .25 * f * f, 0], [1, Math.max(.001, hien * (1 + f * .25)), 1]); // giọt rơi tới đầu thì bẹp mất
    const h = Math.max(0, Math.sin(t * 7.6)) * (.4 + .6 * Math.max(0, Math.sin(t * .85))) * q; c.set('ham', [h * 1.5, 0, 0], [0, -.008 * h, .008 * h], [1 + .04 * h, 1 + .13 * h, 1 + .11 * h]);
    // gục: mình bè bè nằm nghiêng trông như đứng, nên lăn hẳn ra ngửa bụng, chân thỉnh thoảng giật giật
    m.ngua += ((c.song ? 0 : 1) - m.ngua) * Math.min(1, dt * (c.song ? 12 : 6.5)); const n = m.ngua < .004 ? 0 : m.ngua, a = c.ng[2] * RAD, cao = .72 * n; c.set('goc', [0, 0, (-c.s * 171 - c.ng[2]) * n], [Math.sin(a) * cao, Math.cos(a) * cao, 0], [1 - tho * .018 + nac * .06, 1 + tho * .042 - nac * .1, 1 - tho * .018 + nac * .06]);
    if (n) { const gi = Math.sin(t * 24) * 7 * Math.max(0, Math.sin(t * 1.7) - .75) * 4 * n; c.set('tayT', [-30 * n + gi, 0, 26 * n]); c.set('tayP', [-22 * n, 0, -30 * n]); c.set('chanT', [-14 * n, 0, 12 * n]); c.set('chanP', [-20 * n - gi, 0, -10 * n]); c.set('dau', [-8 * n, 0, 5 * n]); c.set('ham', [11 * n, 0, 0], [0, 0, 0], [1, 1, 1]); } else { c.set('chanT', [0, 0, 0]); c.set('chanP', [0, 0, 0]); }
    if (c.dangDanh) c.chop = Math.max(c.chop, 500); else if (c.song && c.chop < 50 && c.nhamT <= 0) { c.nhamT = 360; c.chop = 2600 + Math.random() * 3400; } // đang đánh thì đừng chớp bừa
  };

  // ---- lưỡi: kê khớp lưỡi cho đầu lưỡi chạm đúng điểm p trên sân, k là phần đã phóng ra ----
  const phong = (a, p, k, day = 2.7) => { a.apTu(); a.g.updateMatrixWorld(true); const L = a.B[a.k.luoi], d = L.parent.worldToLocal(p.clone()).sub(L.position), l = d.length() || 1; a.dat({ luoi: { r: [-Math.asin(d.y / l) / RAD, Math.atan2(d.x, d.z) / RAD, 0], s: [day, day, Math.max(.04, l * k)] } }); };
  const da = (a, q) => { const m = a.noi('luoi'), p = q.noi('tam'), d = v3().subVectors(m, p); return p.add(d.multiplyScalar(Math.min(.5, q.diem.beo * .55) / (d.length() || 1))); }; // điểm trên da con q, phía quay về cóc
  // chỗ đứng phóng lưỡi: ở nhà nếu đường lưỡi trống (sáu chỗ đứng thường đều trống), vướng con nào to quá thì lách ngang một bước vừa đủ
  const choLuoi = (a, q) => {
    const b = q.g.position, gx = b.x - a.nha.x, gz = b.z - a.nha.z, gl = Math.hypot(gx, gz) || 1; let tot = null;
    for (const s of [0, .4, -.4, .8, -.8, 1.2, -1.2]) {
      const x = a.nha.x + gz / gl * s, z = a.nha.z - gx / gl * s, vx = b.x - x, vz = b.z - z, l2 = vx * vx + vz * vz; let hep = 9;
      for (const c of SAN.cons) { if (c === a || c === q) continue; const px = c.g.position.x - x, pz = c.g.position.z - z, k = clamp((px * vx + pz * vz) / l2, 0, 1); hep = Math.min(hep, Math.hypot(px - vx * k, pz - vz * k) - (c.song ? c.diem.beo * .8 : .2)); }
      if (hep > .16) return { x, z, s }; if (!tot || hep > tot.hep) tot = { x, z, s, hep };
    }
    return tot;
  };
  const giuaHai = (a, q, y = .5) => [(a.nha.x + q.nha.x) / 2, y, (a.nha.z + q.nha.z) / 2];
  const lech = d => Math.atan2(Math.sin(d * RAD), Math.cos(d * RAD)) / RAD; // chênh góc, gọn về -180..180
  // người chơi đang nhìn từ phía cóc bị bạn đứng che: xoay máy thêm mấy độ thì thấy (quá 24 độ thì thôi, kẻo chóng mặt)
  const heMay = (cam, a) => { const g = cam.goc0(), d = cam.gocTrong(a.noi('tam'), Math.min(g.xa, 6), g.goc, g.cao, [a]) - g.goc; return Math.abs(d) <= 24 ? d : 0; };

  DIEN.coc = {
    // ===== Lưỡi Dài: há mồm, lưỡi vút tới dính cái bép, giật cho nó chúi về phía mình rồi buông =====
    async luoidai(c) {
      const { a, q, H, cam } = c, o = choLuoi(a, q), lach = Math.abs(o.s) > .1, nq = q.nha; c.va = false; const yaw = Math.atan2(q.g.position.x - o.x, q.g.position.z - o.z) / RAD;
      cam.nhich({ ve: giuaHai(a, q), k: .45, gan: 1.16 }, 330); a.di({ x: o.x, z: o.z, yaw }, 190, { cao: lach ? .25 : 0 });
      await a.dong({ goc: bep(.8), than: { r: [-10, 0, 0], p: [0, 0, -.1] }, dau: { r: [6, 0, 0] }, ham: { r: [3, 0, 0], s: [1.05, 1.2, 1.12] } }, 220); await wait(50);
      a.dong({ goc: bep(1.08), than: { r: [9, 0, 0], p: [0, .04, .16] }, dau: { r: [-17, 0, 0] }, ham: { r: [29, 0, 0] }, ...hai({ r: [-14, 0, 8] }) }, 75); await wait(35);
      await tw(110, k => phong(a, da(a, q), Math.max(.05, k)), 'out');
      const p = da(a, q), loe0 = q.loeN; let no = 0; const truot = () => q.loeN === loe0, xong = c.trung(); // né được thì lưỡi quất vào khoảng không
      await tw(150, k => { if (!no && k > .12) { no = 1; if (!truot()) { H.no(p, 'nuoc', { n: 16, luc: 2.8, len: 3.2, to: 1.1 }); H.vong(p, '#f7c1c4', .8, { dung: 1, ms: 300, day: .1, gan: .5 }); cam.rung(.04); } } phong(a, truot() ? p : da(a, q), 1 + .02 * Math.sin(k * 25), 2.7 - .8 * Math.sin(k * Math.PI)); }, 'lin'); // dính một nhịp, lưỡi căng mảnh đi
      const keo = !truot() && !c.chet.includes(q) && q.song, dx = a.g.position.x - nq.x, dz = a.g.position.z - nq.z, dl = Math.hypot(dx, dz) || 1;
      a.dong({ goc: bep(.86), than: { r: [-9, 0, 0], p: [0, 0, -.12] }, dau: { r: [-10, 0, 0] }, ...hai({ r: [0, 0, 0] }) }, 100); const veQ = keo ? q.di({ x: nq.x + dx / dl * .38, z: nq.z + dz / dl * .38, yaw: nq.yaw }, 90, { cao: .1, ease: 'out' }).then(() => q.di({ x: nq.x, z: nq.z, yaw: nq.yaw }, 260, { cao: .08 })) : null;
      if (keo) await tw(55, () => phong(a, da(a, q), 1, 2), 'lin'); const r = truot() ? p : da(a, q), veMay = cam.ve(400); await tw(100, k => phong(a, r, 1 - k, 2.2 + .5 * k), 'io'); a.dat({ luoi: {} });
      H.no(a.noi('mieng'), 'nuoc', { n: 6, luc: 1.3, len: 1.8, to: .8, sao: 0 }); await a.dong({ ham: { s: [1.08, 1.24, 1.16] }, dau: { r: [9, 0, 0] }, goc: bep(.9), than: {} }, 80); // ngậm, nuốt ực
      a.di({ x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, 240, { cao: lach ? .25 : 0 }); await Promise.all([a.ve(250, 'back'), xong, veQ, veMay]);
    },

    // ===== Nghiến Răng: thụp xuống, liếc về phía máy, nghiến ken két cả mình rung bần bật, gồng cho hai vòng gai mọc ra =====
    async nghienrang(c) {
      const { a, H, cam } = c, ngo = clamp(lech(cam.a.goc - a.nha.yaw) * .65, -72, 72); cam.nhich({ ve: a, k: .34, gan: 1.2, goc: heMay(cam, a) }, 340); a.di({ x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw + ngo }, 210);
      await a.dong({ goc: bep(.78), than: { r: [4, 0, 0] }, dau: { r: [3, 0, 0], p: [0, -.02, .03] }, ham: { r: [6, 0, 0], p: [0, -.015, .05] }, ...hai({ r: [4, 0, 12] }) }, 170);
      let vun = 0; await tw(430, k => { const g = Math.sin(k * Math.PI * 6) * Math.min(1, k * 5), r = Math.sin(k * 97) * (.4 + k); a.dat({ goc: bep(.78 + .04 * Math.abs(g)), ham: { r: [7 + 5 * Math.abs(g), g * 11, g * 9], p: [g * .16, -.02, .07] }, dau: { r: [3, -g * 10, -g * 7], p: [0, -.02, .03] }, than: { r: [4, g * 4, r * 2 + g * 3], p: [r * .014, 0, 0] } }); if (k * 6 > vun + .5) { vun++; const b = vun % 2 ? 1 : -1; H.no(a.noi([b * .46, .5, .5]), 'trang', { n: 5, luc: 1.5, len: 2.2, to: .95, sao: 0 }); if (vun % 2) { const p = a.noi('chan'); SAN.canh.gach(p.x, p.z, .28); } } }, 'lin');
      a.dong({ goc: bep(1.18), than: { r: [-10, 0, 0] }, dau: { r: [-9, 0, 0] }, ham: {}, ...hai({ r: [-36, 0, 22] }) }, 100); await wait(100);
      a.dong({ goc: bep(.74), than: { r: [4, 0, 0] }, dau: { r: [7, 0, 0] }, ...hai({ r: [0, 0, 10] }) }, 60); await wait(55); const p = a.noi('chan'), b = a.diem.beo; SAN.canh.gach(p.x, p.z, .7); cam.rung(.05); H.gai(p, '#f8ecd2', { beo: b * 1.12 }); H.vong(p, '#fff3b8', b * 2.2, { ms: 380, day: .15 }); wait(60).then(() => H.gai(p, '#e9cf9c', { beo: b * 1.62 }));
      const xong = c.trung(); await wait(150); a.dong({ goc: bep(1.06), than: {}, dau: { r: [-3, 0, 0] }, ...hai({ r: [0, 0, 0] }) }, 160); const veMay = cam.ve(420); await wait(150); a.di({ x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, 270); await Promise.all([a.ve(270), xong, veMay]);
    },

    // ===== Gõ Trống Trời: lấy sân làm trống, hai tiếng tay, tiếng thứ ba nhảy lên giáng cả mình, mây dồn lại rồi sét điểm danh từng đứa =====
    async trongtroi(c) {
      const { a, ds, H, cam } = c, G = ds.reduce((p, q) => p.add(v3(q.nha.x, 0, q.nha.z)), v3()).multiplyScalar(1 / ds.length), yaw = a.huongToi(G); c.va = false; cam.nhich({ ve: a, k: .36, gan: 1.09, goc: heMay(cam, a) }, 320); a.di({ x: a.nha.x, z: a.nha.z, yaw }, 170);
      a.dong({ ham: { r: [2, 0, 0], s: [1.09, 1.28, 1.2] } }, 220); await a.dong({ goc: bep(.84), than: { r: [5, 0, 0] } }, 100);
      const gio = { r: [-112, 0, 46], p: [.09, .1, 0], s: 1.24 }, gioP = { r: [-112, 0, -46], p: [-.09, .1, 0], s: 1.24 }, ha = { r: [6, 0, 0], s: 1.08 }; let may = 1;
      const tung = async (T, P, luc) => { // một tiếng trống: giơ tay rồi giáng xuống gạch
        const z = T && P ? 0 : T ? -10 : 10, ca = T && P; a.dong({ goc: bep(1 + .08 * luc), than: { r: [-13 * luc, 0, z], p: [0, .05 * luc, 0] }, dau: { r: [-3, 0, 0] }, ...(T ? { tayT: gio } : {}), ...(P ? { tayP: gioP } : {}) }, 90 + 20 * luc); if (ca) a.di({ x: a.nha.x, z: a.nha.z, yaw }, 185, { cao: .55, ease: 'lin' }); await wait(85 + 25 * luc);
        a.dong({ goc: bep(1 - .13 * luc), than: { r: [5 * luc, 0, -z * .5], p: [0, 0, 0] }, dau: { r: [8 * luc, 0, 0] }, ...(T ? { tayT: ha } : {}), ...(P ? { tayP: ha } : {}) }, 60, 'in'); await wait(58);
        may += .2; a.dong({ may: { p: [0, .26 * (may - 1), 0], s: may } }, 150, 'back'); if (ca) { const p = a.noi('chan'); H.vong(p, '#fff3b8', 2.5, { ms: 460, day: .2 }); H.vong(p, '#f7c52e', 1.6, { ms: 380, day: .15 }); H.bui(p, 8); } else { const p = a.noi([T ? .405 : -.405, 0, .57]); H.vong([p.x, .06, p.z], '#fff3b8', 1.45, { ms: 380, day: .15 }); }
        const p = a.noi([0, 0, .4]); SAN.canh.gach(p.x, p.z, .6 * luc); cam.rung(.03 * luc); };
      await tung(1, 0, 1); await tung(0, 1, 1); await tung(1, 1, 1.6);
      H.no(a.noi('may'), 'dien', { n: 10, luc: 2, len: 1.6, to: 1, sao: 0 }); cam.ve(330); a.dong({ goc: bep(1.06), than: { r: [-10, 0, 0] }, dau: { r: [-10, 0, 0] }, ham: { r: [23, 0, 0] } }, 130);
      const X = ds.map((q, i) => wait(i * 140).then(() => H.set(q.noi('chan'), { cao: 3 })).then(() => { cam.rung(.07); a.dong({ may: { p: [0, .2, 0], s: [1.8 - i * .16, 1.5 - i * .12, 1.8 - i * .16] } }, 60).then(() => a.dong({ may: { p: [0, .14, 0], s: 1.5 - i * .15 } }, 80)); return c.trung(i); }));
      await wait(ds.length * 140 + 150); a.di({ x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, 260); await Promise.all([a.ve(300), ...X]); await a.dong({ may: {} }, 160, 'io');
    },

    // ===== Kiện Trời: chồm dậy giơ hai tay kêu oan, mây trên đầu phình ra bay sang đầu bị cáo, rồi sét giáng =====
    async kientroi(c) {
      const { a, q, H, cam, S } = c, minh = a.s > 0, huong = a.huongToi(q), nguoi = cam.goc0().goc, k1 = a.to || 1, k2 = q.to || 1; c.va = false;
      // g1 cận mặt cóc, g2 nhìn bị cáo: gần góc người chơi đang xem nhất mà vẫn thấy mặt, đã lách khỏi con đứng chắn. Cóc xoay chếch về phía máy vì đang kêu Trời chứ chưa nhìn bị cáo
      const g1 = cam.gocTrong(a.noi('tam'), 5.2, minh ? clamp(nguoi, 6, 50) : clamp(nguoi, -92, -50), 20, [a]), yaw = g1 + clamp(lech(huong - g1), -26, 26), xoay = g => Math.abs(g1 - nguoi) + Math.abs(g - g1) + Math.abs(g - nguoi);
      let g2 = cam.gocTrong(q.noi('tam'), 9.4, minh ? clamp(nguoi, -44, 10) : clamp(nguoi, -28, 40), 18, [q]); if (xoay(g2) > 158) { const g = cam.gocTrong(q.noi('tam'), 9.4, clamp(nguoi, -70, 40), 18, [q]); if (xoay(g) < xoay(g2)) g2 = g; } // xoay nhiều quá thì chóng mặt
      S.toi(.7, 260); cam.canh({ con: a, xa: 5.4 * k1, goc: g1, cao: 20, y: .2, tranh: 0 }, 380); a.di({ x: a.nha.x, z: a.nha.z, yaw }, 300);
      await a.dong({ goc: bep(.78), than: { r: [9, 0, 0] }, dau: { r: [4, 0, 0] }, ham: { s: [1.05, 1.14, 1.1] }, ...hai({ r: [8, 0, 10] }) }, 310); await wait(70);
      const gio = (r, k = 1) => ({ r: [-118 + r, 0, 62 * k], p: [.13 * k, .17, -.02], s: 1.28 }); // tay giơ bổng, kéo dài thêm cho thấy rõ
      cam.canh({ con: a, xa: 7.5 * k1, goc: g1, cao: 16, y: .62, tranh: 0 }, 420); a.dong({ goc: bep(1.12), than: { r: [-27, 0, 0], p: [0, .1, .02] }, dau: { r: [-9, 0, 0] }, ham: { r: [31, 0, 0] }, tayT: gio(0), tayP: gio(0, -1) }, 180, 'back'); a.dong({ may: { p: [0, .34, -.12], s: 1.5 } }, 420, 'back'); H.khoi(a.noi('may'), 4); await wait(120);
      const keu = () => { const p = a.noi([0, 1.25, .5]); [[2.02, 1, 0], [2.36, 1.35, 90]].forEach(([y, r, tre]) => wait(tre).then(() => H.vong(a.noi([0, y, 0]), '#fff3b8', r, { ms: 340, day: .085 }))); // tiếng kêu: hai vòng loang quanh mây, không che mắt
        H.no(p, 'nuoc', { n: 5, luc: .9, len: 4.2, to: .5, sao: 0 }); cam.rung(.05); }; let lan = 0; SAN.canh.gach(a.nha.x, a.nha.z, .5);
      await tw(500, k => { const r = Math.sin(k * 80) * (1 - k * .5), g = Math.sin(k * 19); a.dat({ than: { r: [-27 + r * .8, 0, g * 3.5], p: [0, .1, .02] }, ham: { r: [28 + r * 3, 0, 0] }, dau: { r: [-9 + r, -g * 4, 0] }, tayT: gio(g * 13), tayP: gio(-g * 13, -1) }); if (k >= lan * .46 && lan < 2) { lan++; keu(); if (lan > 1) H.no(a.noi('may'), 'dien', { n: 7, luc: 1.8, len: 1.2, to: .7, sao: 0 }); } }, 'lin');
      // mây bay đi, máy quay bay theo sang bị cáo
      const G = a.B[a.k.goc], M = a.R0[a.k.may], tu = a.noi('may'), den = q.noi('chan').add(v3(0, Math.max(2.8, q.diem.cao * k2 + 1), 0)); cam.canh({ con: q, xa: 9.4 * k2, goc: g2, cao: 18, y: .82, tranh: 0 }, 460);
      const mayO = (p, to) => { a.g.updateMatrixWorld(true); G.worldToLocal(p); a.dat({ may: { p: [p.x - M[0], p.y - M[1], p.z - M[2]], s: to } }); }, bay = tw(400, k => { const p = tu.clone().lerp(den, k); p.y += .45 * Math.sin(k * Math.PI); mayO(p, 1.5 + .75 * k); }, 'io'); a.di({ x: a.nha.x, z: a.nha.z, yaw: huong }, 240); await wait(150);
      tw(640, k => { const g = Math.sin(k * 15), n = 1 - k * .5; a.dat({ tayT: gio(g * 14), tayP: gio(-g * 14, -1), dau: { r: [-9 + 5 * k, 0, g * 3] }, ham: { r: [22 + 6 * Math.sin(k * 26) * n, 0, 0] }, than: { r: [-27 + 3 * k, 0, g * 3], p: [0, .1, .02] } }); }, 'lin'); // quay sang chỉ mặt bị cáo, còn gào với theo mây
      await H.set(q.noi('chan'), { to: .85, cao: den.y + .15 }); await bay; S.chamLai(.2, 120); cam.rung(.2); a.nham(1); a.dong({ goc: bep(.86), than: { r: [-4, 0, 0] }, dau: { r: [8, 0, 0] }, ham: {}, ...hai({ r: [-60, 0, 20] }) }, 90); const xong = c.trung(); await tw(400, k => mayO(den.clone(), 2.25 - .75 * k + .25 * Math.sin(k * 40) * (1 - k)), 'lin'); // chính nó cũng giật mình
      if (a.song) a.nham(0); S.toi(0, 380); cam.ve(480); a.di({ x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, 320); a.dong({ goc: {}, than: {}, dau: {}, ham: {}, tayT: {}, tayP: {} }, 300, 'back'); await a.dong({ may: { p: [0, 0, 0], s: [1.12, .84, 1.12] } }, 400, 'io'); a.dong({ goc: bep(.93) }, 60).then(() => a.dong({ goc: {} }, 170, 'back')); await Promise.all([a.dong({ may: {} }, 220, 'back'), xong]);
    },
  };
  for (const k in DIEN.coc) { const f = DIEN.coc[k]; DIEN.coc[k] = async function (c) { c.a.dangDanh = 1; try { await f.call(this, c); } finally { c.a.dangDanh = 0; if (c.a.song) c.a.nham(0); } }; }
}
