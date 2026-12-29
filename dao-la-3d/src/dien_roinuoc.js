// ===== Rối Nước, Chú Tễu Thuỷ Đình, Rối Rồng Phun Nước: 5 chiêu thức 3D thuỷ đình độc nhất =====
(() => {
  const bep = k => ({ s: [1 / Math.sqrt(k), k, 1 / Math.sqrt(k)] });
  const tam = ds => ds.reduce((p, q) => p.add(v3(q.nha.x, 0, q.nha.z)), v3()).multiplyScalar(1 / Math.max(1, ds.length));
  let M_DC = null;
  const dcM = () => M_DC || (M_DC = matDat({ vai: .75, luc: .48 }));
  const tao = (S, id, ds) => {
    if (!LUOI[id]) return null;
    const m = new THREE.Mesh(hinhLuoi(id), dcM());
    m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.scale.setScalar(.001);
    S.themVat(m); ds.push(m); return m;
  };
  const don = (S, ds) => { for (const m of ds) S.boVat(m); ds.length = 0; };
  const ve = async (c, lan) => {
    const { a, S, cam } = c; if (S.lanDien !== lan) return;
    if (S.toi_ > .01) S.toi(0, 320);
    cam.ve(380); a.ve(220, 'back'); await a.veNha(280, .14);
  };

  DIEN.roinuoc = {
    // 1. Quạt Nước: vung chiếc quạt đỏ nan tre (dc_quatdo) phẩy làn sóng ngọc pha ánh Vía bay cong tạt thẳng vào địch
    async roinuoc_quatnuoc(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const w = a.huongToi(q), f = w * RAD, pA = a.noi('tam').toArray(), pQ = q.noi('tam').toArray();
        cam.nhich({ ve: q, k: .34, gan: 1.15 }, 320);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 130);
        const quat = tao(S, 'dc_quatdo', ms);
        a.dong({ goc: bep(.88), than: { r: [0, -35, 0] }, tayT: { r: [-45, 0, 68] } }, 150);
        await H._chay(190, (t, k) => {
          if (!quat || S.lanDien !== lan) return;
          quat.position.set(pA[0] + Math.sin(f) * .75, pA[1] + .35, pA[2] + Math.cos(f) * .75);
          quat.rotation.set(-.3, f - .7 + k * 1.6, .4);
          quat.scale.setScalar(1.2 * Math.min(1, hiBat(k / .4)));
        });
        if (S.lanDien !== lan) return;
        a.dong({ goc: bep(1.1), than: { r: [10, 36, 0] }, tayT: { r: [48, -35, 16] } }, 90, 'back');
        // quạt phóng bay xoay tròn cuốn theo giọt nước xanh + đốm hồn Vía tím nhạt
        await H._chay(300, (t, k) => {
          if (!quat || S.lanDien !== lan) return;
          const px = hiL(pA[0], pQ[0], k), py = hiL(pA[1] + .3, pQ[1], k) + Math.sin(k * Math.PI) * .65, pz = hiL(pA[2], pQ[2], k);
          quat.position.set(px, py, pz);
          quat.rotation.set(.4, f + k * 8.5, .2);
          quat.scale.setScalar(1.2);
          if (Math.random() < .6) H.tan([px, py, pz], HM.via, 1, { r: .3, v: .5, len: .8 });
          if (Math.random() < .6) H.L.h('giot', [px, py, pz], [h2R(-1, 1), h2R(.5, 1.8), h2R(-1, 1)], { w: .08, h: .16, g: 8, l: .36, mau: '#34b4f0', mau2: '#ffffff' });
        });
        if (S.lanDien !== lan) return;
        H.no(pQ, 'via', { n: 14, luc: 2.2, len: 2.2 });
        H.nuocVo(pQ, 1.25, 1);
        H.vet(pQ, [a.s, -.3, 0], '#7c6ee6', { to: 1.15 });
        cam.rung(.09);
        const tr = c.trung();
        await H._chay(150, (t, k) => { if (quat) quat.scale.setScalar(Math.max(.001, 1.2 * (1 - k))); });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 2. Giăng Dây Ngầm: thanh điều khiển con rối (dc_dayroi) hiện lơ lửng trên đầu, đan các sợi dây vía phát sáng xuống mặt sân gài bẫy!
    async roinuoc_giatday(c) {
      const { a, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        cam.nhich({ ve: a, k: .42, gan: 1.22 }, 320);
        const day = tao(S, 'dc_dayroi', ms);
        const pA = a.noi('dinh').toArray();
        a.dong({ goc: bep(.86), tayT: { r: [-60, 0, 56] }, tayP: { r: [-60, 0, -56] }, nuoc: { s: [1.22, 1.2, 1.22] } }, 200);
        await H._chay(340, (t, k) => {
          if (!day || S.lanDien !== lan) return;
          const e = hiBat(k);
          day.position.set(pA[0], pA[1] + .3 + .12 * Math.sin(k * 8), pA[2]);
          day.rotation.set(Math.sin(k * 10) * .22, a.yaw * RAD + k * 2.2, Math.cos(k * 10) * .22);
          day.scale.setScalar(Math.max(.001, 1.25 * e));
        });
        if (S.lanDien !== lan) return;
        // 4 sợi dây vía kéo căng từ thanh rối toả xuống mặt ao tạo mạng bẫy phát sáng
        for (let i = 0; i < 4; i++) {
          const ang = i * Math.PI / 2 + .4;
          const dst = [a.nha.x + Math.cos(ang) * 1.55, .08, a.nha.z + Math.sin(ang) * 1.55];
          H.set2([pA[0], pA[1] + .9, pA[2]], dst, { ms: 380, day: .08, lech: .08, mau: HM.via });
        }
        H.vung(a.noi('chan').toArray(), 1.65, 1.6);
        H.khien(a.noi('chan'), '#9b8ef5', { beo: a.diem.beo * .95, cao: a.diem.cao * .85 });
        H.tan([a.nha.x, .3, a.nha.z], HM.via, 16, { r: 1.1, v: .4, len: 2.0, cuon: 5 });
        const tr = c.trung();
        await wait(320);
        if (S.lanDien !== lan) return;
        await H._chay(200, (t, k) => { if (day) day.scale.setScalar(Math.max(.001, 1.25 * (1 - k))); });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 3. Chú Tễu Trêu: nhảy phốc tới trước mặt địch vừa lắc vừa phẩy quạt đỏ trêu ngươi hất nước cay mắt, đẩy địch lùi xuống cuối hàng!
    async roinuoc_teucuoi(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const b = a.truoc(q, 1.25), pQ = q.noi('tam').toArray();
        cam.nhich({ ve: q, k: .34, gan: 1.18 }, 320);
        const quat = tao(S, 'dc_quatdo', ms);
        await a.di(b, 260, { cao: .75, ease: 'io' });
        if (S.lanDien !== lan) return;
        // Chú Tễu nhún lắc lém lỉnh 2 nhịp, phẩy quạt hất tung nước & khói vía vào mặt địch!
        await H._chay(300, (t, k) => {
          if (S.lanDien !== lan) return;
          const sw = Math.sin(k * Math.PI * 4);
          a.ng[2] = sw * 16;
          if (quat) {
            const p = a.noi('tay');
            quat.position.set(p.x, p.y + .2, p.z);
            quat.rotation.set(0, a.yaw * RAD + sw * .9, sw * .5);
            quat.scale.setScalar(.95);
          }
        });
        a.ng[2] = 0;
        if (S.lanDien !== lan) return;
        H.no(pQ, 'via', { n: 16, luc: 2.6, len: 2.5 });
        H.nuocVo(pQ, 1.35, 1);
        H.khoi2(pQ, 5, { mau: '#7c6ee6', mau2: '#eef0ff', r: .6, op: .55, len: .9 });
        cam.rung(.1);
        const tr = c.trung();
        await H._chay(160, (t, k) => { if (quat) quat.scale.setScalar(Math.max(.001, .95 * (1 - k))); });
        await wait(120);
        await a.veNha(280, .55);
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 4. Hạ Màn Thuỷ Đình (ULT 1 mục tiêu): tấm mành tre mái ngói Thuỷ Đình (dc_manthuydinh) sập rầm từ trên xuống chụp lấy địch, giật dây cướp nộ về!
    async roinuoc_haoman(c) {
      const { a, q, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const pQ = q.noi('tam').toArray();
        S.toi(.8, 300);
        cam.canh({ con: a, xa: 6.0, goc: a.side ? -68 : 26, cao: 11, y: .25 }, 360);
        a.dong({ goc: bep(.84), tayT: { r: [-70, 0, 62] }, tayP: { r: [-70, 0, -62] } }, 280);
        const day = tao(S, 'dc_dayroi', ms);
        await H._chay(360, (t, k) => {
          if (!day || S.lanDien !== lan) return;
          const p = a.noi('dinh');
          day.position.set(p.x, p.y + .4, p.z);
          day.rotation.y = k * 5;
          day.scale.setScalar(Math.max(.001, 1.2 * hiBat(k / .5)));
        });
        if (S.lanDien !== lan) return;
        cam.canh({ nhin: [q.nha.x, 1.0, q.nha.z], bo: [a, q], xa: 7.4, goc: a.side ? -34 : -24, cao: 15 }, 380);
        // Màn thuỷ đình giáng sầm từ trên trời xuống chụp ngay trước mặt địch!
        const man = tao(S, 'dc_manthuydinh', ms);
        const mYaw = a.huongToi(q) * RAD;
        await H._chay(320, (t, k) => {
          if (!man || S.lanDien !== lan) return;
          const e = k * k;
          man.position.set(q.nha.x, hiL(4.8, .02, e), q.nha.z);
          man.rotation.y = mYaw;
          man.scale.setScalar(1.38);
        });
        if (S.lanDien !== lan) return;
        S.chamLai(.22, 110);
        H.no(pQ, 'via', { n: 26, luc: 3.6, len: 3.2 });
        H.nuocVo([q.nha.x, .3, q.nha.z], 1.65, 1);
        H.vong(pQ, '#7c6ee6', 2.0, { dung: 1, ms: 380, gan: .25 });
        S.canh.gach && S.canh.gach(q.nha.x, q.nha.z, 1.2);
        cam.rung(.19);
        // dây vía kéo dòng nộ ánh vàng-tím từ địch hút thẳng về Rối Nước!
        H.set2(pQ, a.noi('tam').toArray(), { ms: 420, day: .14, lech: .14, mau: ['#7c6ee6', '#ffe47a'] });
        const tr = c.trung();
        await wait(360);
        if (S.lanDien !== lan) return;
        await H._chay(240, (t, k) => {
          if (man) { man.position.y = hiL(.02, 4.2, k * k); man.scale.setScalar(Math.max(.001, 1.38 * (1 - k))); }
          if (day) day.scale.setScalar(Math.max(.001, 1.2 * (1 - k)));
        });
        await tr;
      } finally { don(S, ms); await ve(c, lan); }
    },

    // 5. Rồng Phun Nước (ULT cả đội địch): đầu Rồng gỗ sơn son thếp vàng (dc_daurong) trồi từ mặt ao phóng cột nước ngọc-vía quét ngang cả 3 địch!
    async roinuoc_rongphun(c) {
      const { a, ds, H, S, cam } = c, lan = S.lanDien, ms = []; c.va = false;
      try {
        const g = tam(ds), w = a.huongToi(g), f = w * RAD;
        S.toi(.8, 300);
        cam.canh({ con: a, xa: 6.4, goc: a.side ? -68 : 26, cao: 11, y: .25 }, 360);
        a.di({ x: a.nha.x, z: a.nha.z, yaw: w }, 180);
        a.dong({ goc: bep(.82), than: { r: [-14, 0, 0] }, ham: { r: [28, 0, 0] }, nuoc: { s: [1.4, 1.3, 1.4] } }, 280);
        H.vung(a.noi('chan').toArray(), 2.2, 2.2);
        const rong = tao(S, 'dc_daurong', ms);
        const rx = a.nha.x + Math.sin(f) * 1.15, rz = a.nha.z + Math.cos(f) * 1.15;
        await H._chay(420, (t, k) => {
          if (!rong || S.lanDien !== lan) return;
          const e = hiBat(k);
          rong.position.set(rx, hiL(-.6, 1.35, e), rz);
          rong.rotation.set(-.18, f, 0);
          rong.scale.setScalar(Math.max(.001, 1.75 * e));
        });
        if (S.lanDien !== lan) return;
        cam.canh({ nhin: [(rx + g.x) / 2, 1.0, (rz + g.z) / 2], bo: [a, ...ds], xa: 10.6, goc: a.side ? -38 : -30, cao: 18 }, 400);
        // Đầu rồng quét ngang phóng luồng nước thuỷ đình rực sáng quật từng địch!
        const tr = [], da = new Set();
        const mouth = [rx + Math.sin(f) * .8, 1.25, rz + Math.cos(f) * .8];
        await H._chay(580, (t, k) => {
          if (S.lanDien !== lan) return;
          const sweep = (k * 2 - 1) * .58;
          if (rong) rong.rotation.set(-.08, f + sweep, Math.sin(t * .04) * .08);
          const idx = Math.min(ds.length - 1, Math.floor(k * ds.length));
          const q = ds[idx], pQ = q.noi('tam').toArray();
          // phun tia nước + hạt vía liên tục từ miệng rồng sang địch
          for (let j = 0; j < 3; j++) {
            const u = Math.random();
            const px = hiL(mouth[0], pQ[0], u), py = hiL(mouth[1], pQ[1], u) + Math.sin(u * Math.PI) * .35, pz = hiL(mouth[2], pQ[2], u);
            H.L.h('giot', [px, py, pz], [(pQ[0] - mouth[0]) * 1.6, h2R(-.2, 1.2), (pQ[2] - mouth[2]) * 1.6], { w: .13, h: .28, keo: 1, g: 5, l: .32, mau: j === 0 ? '#7c6ee6' : '#248ae0', mau2: '#e8fbff' });
          }
          if (!da.has(q) && k >= (idx + .25) / ds.length) {
            da.add(q);
            H.nuocVo(pQ, 1.55, 1);
            H.no(pQ, 'via', { n: 16, luc: 2.8, len: 2.6 });
            cam.rung(.14);
            tr.push(c.trung(idx));
          }
        });
        if (S.lanDien !== lan) return;
        for (let i = 0; i < ds.length; i++) if (!da.has(ds[i])) tr.push(c.trung(i));
        S.chamLai(.3, 90);
        await H._chay(240, (t, k) => { if (rong) { rong.position.y = hiL(1.35, -.6, k); rong.scale.setScalar(Math.max(.001, 1.75 * (1 - k))); } });
        await Promise.all(tr);
      } finally { don(S, ms); await ve(c, lan); }
    },
  };
})();
