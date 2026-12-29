// ===== Trạng thái kéo dài (1.1: không vòng tròn sàn) & Nước Dâng có lý (1.2) =====
// Mọi trạng thái có 1 dấu trên mình + 1 dấu hữu cơ trên sàn (mép không đều, bám khe gạch, mờ dần khi hết hiệu lực).
class TrangThai {
  constructor(S) { this.S = S; this.m = new Map(); this.t = 0; }
  co(c, k) { return !!(this.m.get(c) || {})[k]; }
  bat(c, k, on) {
    const o = this.m.get(c) || {};
    if (on) {
      if (!o[k]) o[k] = { t: 0, k: 0, M: null, tat: 0 };
      else o[k].tat = 0;
    } else if (o[k]) {
      o[k].tat = 1; // mờ dần khi hết hiệu lực
    }
    c.ttCham = o.cham && !o.cham.tat ? 1 : 0;
    this.m.set(c, o);
  }
  dongBo(c) {
    if (!c || !c.u) return;
    const fx = c.u.fx || {}, keys = ['bong', 'cham', 'hang', 'uot', 'te', 'ngu', 'nut', 'nhanh', 'gong', 'ne', 'hoi', 'gai', 'nghen', 'cay', 'doc'];
    for (const k of keys) this.bat(c, k, !!(c.song && fx[k] > 0));
    this.bat(c, 'khien', !!(c.song && c.u.shield > 0));
    this.bat(c, 'dang2', !!(c.song && c.dang === 2));
  }
  bo(x) { if (x.M) for (const m of x.M) m.chet = 1; x.M = null; }
  boHet() { for (const o of this.m.values()) for (const k in o) this.bo(o[k]); this.m.clear(); }
  buoc(L, dt) {
    this.t += dt;
    const t = this.t, H = this.S.hieu, S = L.sang;
    for (const [c, o] of this.m) {
      if (!c.song) { for (const k in o) { this.bo(o[k]); delete o[k]; } continue; }
      const p = c.g.position, r = c.diem.beo * c.to + .2, cao = c.diem.cao * c.to;
      let nh = null;
      for (const k in o) {
        const x = o[k];
        if (x.tat) {
          x.k = Math.max(0, x.k - dt * 2.6);
          if (x.k <= .01) { this.bo(x); delete o[k]; continue; }
        } else {
          x.t += dt; x.k = Math.min(1, x.t / .35);
        }
        if (this[k]) this[k](L, H, c, x, p, r, cao, t, dt, S * x.k);
        nh = {
          bong: ['#ff4a10', .16 + .06 * Math.sin(t * 7)],
          cham: ['#5b4a86', .24],
          hang: ['#ff2f2f', .11 + .07 * Math.max(0, Math.sin(t * 8))],
          uot: ['#3f8fd0', .13],
          doc: ['#7f34a8', .18 + .05 * Math.sin(t * 5)],
          te: ['#ffd84e', .14 * Math.max(0, Math.sin(t * 16))],
          nut: ['#8a6345', .14],
          gong: ['#f4c44e', .12],
          dang2: c.id === 'ngheo' ? ['#e6501c', .18 + .05 * Math.sin(t * 7)] : c.id === 'thung' ? ['#29a4e0', .14] : ['#7e2ec4', .16 + .05 * Math.sin(t * 6)],
        }[k] || nh;
      }
      if (!Object.keys(o).length) {
        if (!(c.loeN && c.un.chop.value > .05)) c.un.nhuomK.value = 0;
        c.lat.scale.setScalar(c.to);
      } else if (nh && !(c.loeN && c.un.chop.value > .05)) {
        c.un.nhuom.value.set(nh[0]); c.un.nhuomK.value = nh[1];
      }
    }
  }
  mieng(H, x, n, f) {
    if (!x.M || x.M.some(m => m.chet) || !H.mi.includes(x.M[0])) x.M = [...Array(n)].map((_, i) => f(i));
    return x.M;
  }
  // Bỏng: gạch cháy sém loang lổ, than hồng rải rác, khói mảnh + lưỡi lửa trên mình
  bong(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.nut, p.x, .048, p.z, 2, c.ph, 0, 0, r * 1.65, r * 1.55, .24 + .06 * Math.sin(t * 5 + c.ph), .31, sM('#ff4a12'), sM('#ffe28a'), Math.min(1, S * 1.05), 2.8);
    const B = [[.58, .55, .28], [-.56, .72, .18], [.22, .92, -.4], [-.28, .4, .62]];
    B.forEach(([a, b, d], i) => {
      const v = c.noi([a * c.diem.beo * 1.1, b * c.diem.cao, d * c.diem.beo * 1.05]);
      const s = .78 + .28 * Math.sin(t * 7 + i * 1.7);
      L.o(SK.lua, v.x, v.y + .14 * s, v.z, 0, .12 * Math.sin(t * 3 + i), 0, 0, .17, .32 * s, 0, .4 + i * .21, sM('#ff4a14'), sM('#ffc13a'), Math.min(1, S), .42);
    });
    x.n = (x.n || 0) + dt;
    if (x.n > .18) {
      x.n = 0;
      H.tan([p.x, cao * .5, p.z], HM.lua, 1, { r: r * .85, v: .3, len: 1.5 });
      if (Math.random() < .6) H.khoi2([p.x, cao * .88, p.z], 1, { r: .24, to: .52, op: .44, len: 1.15 });
    }
    const M = this.mieng(H, x, 5, i => { const m = H._m('vien', ['#2e1d1a', '#e8481f', '#4e2c22'][i % 3], i % 3 === 1 ? 1.5 : 1); m.a = m.c = .22; m.b = .14; return m; });
    M.forEach((m, i) => { const a = i * 1.31 + 1.8 + c.ph, q = r * (.85 + .35 * ((i * 3) % 3) / 2); m.x = p.x + Math.cos(a) * q; m.z = p.z + Math.sin(a) * q; m.y = .045; m.a = m.c = .22 * x.k; m.b = .13 * x.k; });
  }
  // Chậm: rễ/bùn bám cổ chân, vệt kéo lê hữu cơ (không vòng tròn)
  cham(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.vet, p.x - c.s * .25, .045, p.z, 2, c.yaw * RAD, 0, 0, r * 1.55, r * 1.15, .15, .62, sM('#43305f'), sM('#8a72b5'), Math.min(1, S * .88), 0);
    for (let i = 0; i < 3; i++) {
      const k = (t * .28 + i / 3) % 1, a = i * 2.1 + .4, y = cao * .95 * (1 - k) + .22;
      L.o(SK.mui, p.x + Math.cos(a) * r * .95, y, p.z + Math.sin(a) * r * .95, 0, 3.1416, 0, 0, .17, .17, 0, 0, sM('#7a58dc'), sM('#e6dbff'), S * Math.sin(k * 3.14), .15);
    }
    const M = this.mieng(H, x, 6, i => { const m = H._m('vien', ['#5b4a78', '#7a689c', '#4a3a5e'][i % 3]); return m; });
    M.forEach((m, i) => { const a = i * 1.08 + c.ph, q = r * (.68 + .18 * (i % 2)); m.x = p.x + Math.cos(a) * q; m.z = p.z + Math.sin(a) * q; m.y = .09; m.a = m.c = .34 * x.k; m.b = .24 * x.k; });
  }
  // Khiên: vỏ bọc quang quanh mình mang đúng màu chủ đạo của hệ, KHÔNG vòng tròn sàn
  khien(L, H, c, x, p, r, cao, t, dt, S) {
    const mau = (typeof KHIEN === 'object' && KHIEN[c.u.el]) || '#46d6c0', R = Math.max(r * 1.25, cao * .6);
    L.o(SK.bong, p.x, cao * .5 + p.y, p.z, 0, 0, 0, 0, R, cao * .66, 0, .37, sM(mau), sM('#ffffff'), .88 * S, .55);
    x.n = (x.n || 0) + dt;
    if (x.n > .55) {
      x.n = 0;
      const a = h2R(0, 6.28);
      L.h('sao', [p.x + Math.cos(a) * R * .72, cao * h2R(.3, .95), p.z + Math.sin(a) * R * .72], [0, .12, 0], { w: .18, l: .48, r: 0, mau, mau2: '#ffffff', lon: [.3, 1] });
    }
  }
  // Hăng: hơi nóng bốc từ vai, gạch dưới chân nứt nhẹ, bụi rung (không vòng tròn)
  hang(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.nut, p.x, .046, p.z, 2, c.ph + .7, 0, 0, r * 1.35, r * 1.25, .42, .45, sM('#c93424'), sM('#ffd75a'), S * .75, 2.2);
    for (let i = 0; i < 4; i++) {
      const k = (t * .95 + i / 4) % 1, a = i * 1.65 + c.ph, q = r * .98;
      L.o(SK.mui, p.x + Math.cos(a) * q, .2 + cao * 1.05 * k, p.z + Math.sin(a) * q, 0, 0, 0, 0, .18, .22, 0, 0, sM('#ff3b2e'), sM('#ffe06a'), S * Math.min(1, Math.sin(k * 3.14) * 1.4), .35);
    }
    c.lat.scale.setScalar(c.to * (1 + .03 * Math.max(0, Math.sin(t * 8)) + .018 * x.k));
    x.n = (x.n || 0) + dt;
    if (x.n > .45) {
      x.n = 0;
      const a = h2R(0, 6.28);
      L.h('khoi', [p.x + Math.cos(a) * r * .55, cao * .78, p.z + Math.sin(a) * r * .55], [Math.cos(a) * .35, .95, Math.sin(a) * .35], { w: .22, lon: [.4, 1.3], l: .46, mau: '#ff9066', mau2: '#fff2cc', cong: .25, op: .52 });
    }
  }
  // Ướt: giọt nước nhỏ tong tong từ mình xuống, gạch sẫm màu theo vết chân (không vòng tròn)
  uot(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.vet, p.x, .044, p.z, 2, c.ph, 0, 0, r * 1.4, r * 1.25, .2, .19, sM('#1c3c52'), sM('#468ab4'), S * .55, 0);
    x.n = (x.n || 0) + dt;
    if (x.n > .22) {
      x.n = 0;
      const a = h2R(0, 6.28), q = r * .65;
      L.h('giot', [p.x + Math.cos(a) * q, cao * h2R(.45, .88), p.z + Math.sin(a) * q], [0, -.2, 0], { w: .065, h: .14, r: 0, g: 7.5, l: .48, mau: '#3aa6ea', mau2: '#ffffff', cong: .2, giu: .85 });
    }
  }
  // Tê: tia điện nhỏ chạy quanh thân và khe gạch dưới chân (tự vẽ trực tiếp vào L, không tạo keoDai _tam sót lại)
  te(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.luoi, p.x, .048, p.z, 2, c.ph, 0, 0, r * 1.4, r * 1.3, .2, .77, sM('#ffca18'), sM('#fffbe8'), S * .8, .8);
    x.n = (x.n || 0) + dt;
    if (x.n > .26) {
      x.n = 0;
      const a = h2R(0, 6.28), b = a + h2R(.9, 2.2);
      x.sp = { t: 0, a: [Math.cos(a) * r * .75, cao * h2R(.25, .85), Math.sin(a) * r * .75], b: [Math.cos(b) * r * .75, cao * h2R(.25, .85), Math.sin(b) * r * .75], o: [...Array(4)].map(() => [h2R(-.12, .12), h2R(-.12, .12), h2R(-.12, .12)]) };
    }
    if (x.sp) {
      x.sp.t += dt;
      if (x.sp.t >= .13) { x.sp = null; return; }
      const k = x.sp.t / .13, op = (k < .65 ? 1 : 1 - (k - .65) / .35) * S, w = .055 * (1 + (k < .2 ? 1 - k * 5 : 0)) * 2.5;
      const A = [p.x + x.sp.a[0], p.y + x.sp.a[1], p.z + x.sp.a[2]], B = [p.x + x.sp.b[0], p.y + x.sp.b[1], p.z + x.sp.b[2]];
      let prev = A;
      for (let i = 1; i <= 4; i++) {
        const off = i < 4 ? x.sp.o[i] : [0, 0, 0];
        const cur = [A[0] + (B[0] - A[0]) * i / 4 + off[0], A[1] + (B[1] - A[1]) * i / 4 + off[1], A[2] + (B[2] - A[2]) * i / 4 + off[2]];
        const vx = cur[0] - prev[0], vy = cur[1] - prev[1], vz = cur[2] - prev[2], m = Math.hypot(vx, vy, vz) || 1e-3;
        L.o(9, (prev[0] + cur[0]) / 2, (prev[1] + cur[1]) / 2, (prev[2] + cur[2]) / 2, 1, vx / m, vy / m, vz / m, w, m * .56, i === 4 ? 1 : 0, 0, sM(HM.dien[0]), sM(HM.dien[1]), op, .45);
        prev = cur;
      }
    }
  }
  // Ngủ: hơi ngủ tím nhạt bồng bềnh quanh đầu, vết cỏ êm dưới chân
  ngu(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.vet, p.x, .044, p.z, 2, c.ph, 0, 0, r * 1.25, r * 1.15, .2, .51, sM('#3d3260'), sM('#8a7ec4'), S * .38, 0);
    x.n = (x.n || 0) + dt;
    if (x.n > .42) {
      x.n = 0;
      L.h('khoi', [p.x + .15, cao + .05, p.z], [.25, .65, 0], { w: .22, lon: [.5, 1.35], l: .85, mau: '#8d7ec2', mau2: '#f4efff', cong: .12, op: .55 });
    }
  }
  // Nứt giáp: mảnh đất vỡ rơi quanh mình + vết nứt đất dưới chân
  nut(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.nut, p.x, .047, p.z, 2, c.ph + 1.2, 0, 0, r * 1.45, r * 1.3, .35, .14, sM('#6b482e'), sM('#d9b68c'), S * .75, 2.4);
    const M = this.mieng(H, x, 5, i => H._m('manh', i % 2 ? '#c49d74' : '#85583a'));
    M.forEach((m, i) => { const a = i * 1.26 + t * .4 + c.ph; m.x = p.x + Math.cos(a) * r * .92; m.z = p.z + Math.sin(a) * r * .92; m.y = .1 + (i % 2) * .04; H._goc(m, a, .7); m.a = m.b = m.c = .26 * x.k; });
  }
  // Lộng gió (nhanh): vệt gió lướt quanh chân và thân
  nhanh(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.vet, p.x, .045, p.z, 2, t * .6, 0, 0, r * 1.35, r * .95, .2, .33, sM('#68d0be'), sM('#e8fffb'), S * .42, .35);
    x.n = (x.n || 0) + dt;
    if (x.n > .18) {
      x.n = 0;
      const a = h2R(0, 6.28);
      L.h('tia', [p.x + Math.cos(a) * r * .8, h2R(.18, cao * .9), p.z + Math.sin(a) * r * .8], [-Math.sin(a) * 2.2, .6, Math.cos(a) * 2.2], { w: .045, h: .28, keo: 1, cuon: 5.5, tam: [p.x, 0, p.z], l: .45, mau: '#6fd8c6', mau2: '#ffffff', cong: .7 });
    }
  }
  // Chắn đòn (gồng): hào quang thẳng đứng ấm và chốt đất rắn dưới chân
  gong(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.nut, p.x, .046, p.z, 2, c.ph, 0, 0, r * 1.4, r * 1.35, .5, .82, sM('#b8882e'), sM('#ffe99c'), S * .65, 2.0);
    for (let i = 0; i < 4; i++) {
      const k = (t * .8 + i / 4) % 1, a = i * 1.57 + c.ph;
      L.o(SK.tia, p.x + Math.cos(a) * r * .95, .15 + cao * k, p.z + Math.sin(a) * r * .95, 1, 0, 1, 0, .055, .36, 0, 0, sM('#f4bc36'), sM('#fff8d6'), S * .8 * Math.sin(k * 3.14), 1);
    }
  }
  // Né: làn sương mờ nhẹ trượt quanh thân
  ne(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.vet, p.x, .044, p.z, 2, c.ph, 0, 0, r * 1.25, r * 1.1, .2, .61, sM('#86c2d0'), sM('#e8fbff'), S * .32, .2);
    x.n = (x.n || 0) + dt;
    if (x.n > .3) {
      x.n = 0;
      L.h('khoi', [p.x + h2R(-.3, .3), cao * h2R(.25, .75), p.z + h2R(-.3, .3)], [h2R(-.8, .8), .35, h2R(-.8, .8)], { w: .32, lon: [.6, 1.3], l: .52, mau: '#b8e8f2', mau2: '#ffffff', cong: .25, op: .38 });
    }
  }
  // Hồi: mầm xanh và đốm sáng nâng lên
  hoi(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.vet, p.x, .045, p.z, 2, c.ph, 0, 0, r * 1.35, r * 1.25, .2, .29, sM('#3c9436'), sM('#c4f58c'), S * .48, .15);
    x.n = (x.n || 0) + dt;
    if (x.n > .24) {
      x.n = 0;
      H.tan([p.x, .18, p.z], HM.co, 1, { r: r * .85, v: .15, len: 1.8 });
    }
  }
  // Dội đòn (gai): gai đất nhọn nhô quanh chân (không vòng tròn)
  gai(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.nut, p.x, .046, p.z, 2, c.ph, 0, 0, r * 1.35, r * 1.25, .45, .91, sM('#8a6842'), sM('#ffe3a8'), S * .55, 2.2);
    const M = this.mieng(H, x, 6, i => H._m('gai', i % 2 ? '#e9cf9c' : '#c89b5e', 1.05));
    M.forEach((m, i) => { const a = i * 1.05 + c.ph; m.x = p.x + Math.cos(a) * r * .92; m.z = p.z + Math.sin(a) * r * .92; m.y = .02; H._goc(m, a, .48); m.a = m.c = .42 * x.k; m.b = .52 * x.k; });
  }
  // Nghẹn: khói sẫm quấn quanh cổ/miệng
  nghen(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.vet, p.x, .044, p.z, 2, c.ph, 0, 0, r * 1.2, r * 1.1, .2, .44, sM('#4a3c52'), sM('#8d7c98'), S * .38, 0);
    x.n = (x.n || 0) + dt;
    if (x.n > .34) {
      x.n = 0;
      const m = c.noi('mieng');
      L.h('khoi', [m.x, m.y, m.z], [h2R(-.3, .3), .4, h2R(-.3, .3)], { w: .22, lon: [.5, 1.2], l: .52, mau: '#3e3248', mau2: '#9a8ca8', cong: 0, op: .56 });
    }
  }
  // Cay mắt: làn khói tro cay quanh mặt
  cay(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.vet, p.x, .044, p.z, 2, c.ph, 0, 0, r * 1.25, r * 1.15, .2, .71, sM('#685648'), sM('#b8a490'), S * .38, 0);
    x.n = (x.n || 0) + dt;
    if (x.n > .28) {
      x.n = 0;
      const d = c.noi('dinh');
      L.h('khoi', [d.x + h2R(-.2, .2), d.y - .2, d.z + h2R(-.2, .2)], [h2R(-.4, .4), .55, h2R(-.4, .4)], { w: .25, lon: [.5, 1.35], l: .56, mau: '#7e6c5e', mau2: '#e2d6c8', cong: 0, op: .48 });
    }
  }
  // Độc: bong bóng sền sệt nổi lên, vết đất héo tím xanh hữu cơ
  doc(L, H, c, x, p, r, cao, t, dt, S) {
    L.o(SK.vung, p.x, .046, p.z, 2, c.ph, 0, 0, r * 1.5, r * 1.4, .18, .55, sM('#562274'), sM('#a2ef58'), S * .82, .08);
    x.n = (x.n || 0) + dt;
    if (x.n > .24) {
      x.n = 0;
      const a = h2R(0, 6.28), q = r * h2R(.2, .85);
      L.h('bong', [p.x + Math.cos(a) * q, .12, p.z + Math.sin(a) * q], [0, h2R(.55, 1.2), 0], { w: h2R(.09, .17), lon: [.5, 1.15], g: -.2, l: .72, mau: '#8d36bd', mau2: '#b8ff6b', cong: .25, op: .82 });
    }
  }
  // Đổi dạng (Dáng 2): dấu ấn ngoại hình rõ ràng riêng cho 3 loài đổi dạng (Mặt Dữ, Thúng Úp, Nghé Cày)
  dang2(L, H, c, x, p, r, cao, t, dt, S) {
    if (c.id === 'matna') {
      // Mặt Dữ: bóng đêm đỏ-tím dưới chân + 3 ngọn lửa vía tím-vàng xoay quanh mặt nạ
      L.o(SK.vet, p.x, .048, p.z, 2, t * .7 + c.ph, 0, 0, r * 1.7, r * 1.6, .2, .68, sM('#2c1046'), sM('#c458ff'), S * .78, .35);
      for (let i = 0; i < 3; i++) {
        const a = t * 2.4 + i * 2.094 + c.ph, q = r * 1.05, y = cao * .52 + Math.sin(t * 4.2 + i * 2) * .22;
        L.o(SK.lua, p.x + Math.cos(a) * q, y, p.z + Math.sin(a) * q, 0, Math.sin(t * 3 + i) * .2, 0, 0, .2, .38, 0, .3 + i * .27, sM('#a832e8'), sM('#ffd84a'), S * .95, .65);
      }
      x.n = (x.n || 0) + dt;
      if (x.n > .22) {
        x.n = 0;
        const a = h2R(0, 6.28);
        L.h('sao', [p.x + Math.cos(a) * r * .9, cao * h2R(.35, .95), p.z + Math.sin(a) * r * .9], [0, .55, 0], { w: .18, l: .52, mau: '#d46aff', mau2: '#ffe98a', cong: .85 });
      }
    } else if (c.id === 'thung') {
      // Dáng Úp: vầng khiên nước ngọc bích bao bọc mai thúng úp + bọt sóng vờn quanh mép vành
      const R = Math.max(r * 1.25, .95);
      L.o(SK.bong, p.x, cao * .36 + p.y, p.z, 0, 0, 0, 0, R, cao * .52, 0, .42, sM('#34bce8'), sM('#e0fcff'), .72 * S, .5);
      L.o(SK.vung, p.x, .048, p.z, 2, t * .4 + c.ph, 0, 0, r * 1.75, r * 1.7, .15, .31, sM('#1c7ec2'), sM('#a8ecff'), S * .72, .2);
      x.n = (x.n || 0) + dt;
      if (x.n > .25) {
        x.n = 0;
        const a = h2R(0, 6.28);
        L.h('giot', [p.x + Math.cos(a) * r * 1.1, .16, p.z + Math.sin(a) * r * 1.1], [Math.cos(a) * .4, .9, Math.sin(a) * .4], { w: .08, h: .14, g: 5.5, l: .42, mau: '#48c8f5', mau2: '#ffffff', cong: .3 });
      }
    } else if (c.id === 'ngheo') {
      // Dáng Cày: đường cày đất rạn đỏ rực dưới chân + phì khói nóng từ mũi + tia lửa chiến quanh cặp sừng
      L.o(SK.nut, p.x, .049, p.z, 2, c.yaw * RAD, 0, 0, r * 1.75, r * 1.6, .32, .52, sM('#c44018'), sM('#ffd268'), S * .86, 2.8);
      x.n = (x.n || 0) + dt;
      if (x.n > .22) {
        x.n = 0;
        const m = c.noi('mieng'), f = c.yaw * RAD;
        L.h('khoi', [m.x, m.y, m.z], [Math.sin(f) * 1.2 + h2R(-.3, .3), .45, Math.cos(f) * 1.2 + h2R(-.3, .3)], { w: .24, lon: [.45, 1.35], l: .48, mau: '#ffe0b8', mau2: '#ffffff', cong: .2, op: .62 });
        const a = h2R(0, 6.28);
        L.h('tia', [p.x + Math.cos(a) * r * .75, cao * h2R(.45, .85), p.z + Math.sin(a) * r * .75], [0, 1.8, 0], { w: .05, h: .26, keo: 1, l: .34, mau: '#ff6a24', mau2: '#fff2a6', cong: .75 });
      }
    }
  }
}

// ===== 1.2 Luật ải Nước Dâng có lý: nước chảy từ nguồn hợp từng sân, thấm khe gạch -> vũng -> ngập mắt cá, bọt đứt quãng đúng mép chảy/chân thú, rút về nguồn để lại bóng ướt rồi khô =====
class LuatNuoc {
  constructor(S, L) {
    this.S = S; this.on = 0; this.k = 0; this.uot = 0; this.t = 0; this.nhip = 0;
    const g = new THREE.PlaneGeometry(21, 15, 1, 1); g.rotateX(-Math.PI / 2);
    this.C = [...Array(6)].map(() => new THREE.Vector4(99, 99, 0, 0));
    this.U = {
      C: { value: this.C },
      nguon: { value: new THREE.Vector2(-5.8, -4.6) },
      gio: { value: new THREE.Vector2(.6, .2) },
      kieu: { value: 0 }, // 0: tràn từ nguồn (ao/giếng/bờ), 1: dâng qua khe ván bè (Vịnh Nồm), 2: mưa + chum tràn (Đỉnh Sấm)
      muc: { value: 0 },
      uot: { value: 0 },
      dem: { value: 0 },
    };
    this.m = new THREE.Mesh(g, voMat(L.U,
      `varying vec2 q; varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.); q = w.xz; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      `precision highp float; varying vec2 q; varying vec3 vW; uniform sampler2D N; uniform float T, op, kieu, muc, uot, dem; uniform vec2 nguon, gio; uniform vec4 C[6];
void main() {
  // độ trũng tự nhiên + khe gạch để nước thấm khe trước, loang vũng, rồi mới phủ ngập
  float cr = texture2D(N, q * .28 + .13).g;
  float n1 = texture2D(N, q * .085 + .2).r, n2 = texture2D(N, q * .22 - .35).b;
  float distSrc = length((q - nguon) * vec2(.085, .105));
  float san = 1. - smoothstep(5.8, 9.4, length((q - vec2(0., .5)) * vec2(.85, 1.15)));
  float tien = 0.;
  if (kieu < .5) {
    // chảy lan từ ao/giếng/bờ vào sân theo chỗ trũng và khe gạch
    float khe = (1. - cr) * .28 + (n1 - .5) * .32 + (n2 - .5) * .12;
    tien = muc * 1.45 - distSrc * .92 + khe;
  } else if (kieu < 1.5) {
    // Vịnh Nồm: dâng lên từ các khe ván bè theo trục X rồi tràn mặt ván
    float kheVan = smoothstep(.18, .02, abs(fract(q.x * 1.55) - .5));
    tien = muc * 1.25 - .22 + kheVan * .35 + (n1 - .5) * .3;
  } else {
    // Đỉnh Sấm: mưa đọng trong khe đá nứt trước + tràn từ chum bên sân
    float kheDa = (1. - cr) * .42 + (n1 - .5) * .3;
    tien = muc * 1.32 - min(distSrc * .55, .45) + kheDa;
  }
  float sau = clamp(tien, 0., 1.) * san;
  float v = smoothstep(.03, .14, sau);
  // nền ướt sẫm khi nước đang rút (chưa khô hẳn)
  float am = smoothstep(.02, .25, uot * san * (.55 + (1. - cr) * .55 + n1 * .35));
  if (v < .01 && am < .01) discard;
  // gợn nước nghiêng theo hướng gió, nhẹ nhàng không phát sáng
  vec2 gDir = normalize(gio + vec2(.001, .0));
  float w1 = texture2D(N, q * .22 - gDir * T * .045).r;
  float w2 = texture2D(N, q * .36 + vec2(-gDir.y, gDir.x) * T * .032 + .4).b;
  float gon = (w1 - .5) * .5 + (w2 - .5) * .35;
  // bọt mảnh đứt quãng CHỈ ở mép nước đang tràn và chỗ chạm chân thú
  float mep = v * smoothstep(.24, .09, sau) * smoothstep(.42, .76, n2 + w2 * .35);
  float chamChan = 0., songChan = 0.;
  for (int i = 0; i < 6; i++) {
    vec2 d = q - C[i].xy; float l = length(d), rr = C[i].z;
    if (rr < .05) continue;
    float dg = l - rr;
    chamChan = max(chamChan, smoothstep(.16, .01, abs(dg)) * smoothstep(.35, .72, n2 + .18) * step(-.06, dg));
    songChan += sin(dg * 11. - T * 4.2 + dot(d, gDir) * 2.5) * exp(-max(0., dg) * 1.9) * step(0., dg) * .28;
  }
  // độ sâu: nông thì trong thấy màu gạch, sâu thì xanh lam/ngọc đậm hơn
  vec3 viewD = normalize(cameraPosition - vW);
  float fr = pow(1. - clamp(viewD.y, 0., 1.), 3.);
  vec3 mauNong = mix(vec3(.16, .48, .62), vec3(.1, .22, .38), dem);
  vec3 mauSau  = mix(vec3(.06, .32, .5), vec3(.04, .11, .26), dem);
  vec3 troiPh  = mix(vec3(.78, .88, .92), vec3(.22, .32, .56), dem);
  vec3 c = mix(mauNong, mauSau, smoothstep(.12, .75, sau));
  c = mix(c, troiPh, clamp(fr * .58 + gon * .14 + songChan * .12, 0., .65));
  float bot = clamp(mep * .72 + chamChan * .82, 0., .9);
  c = mix(c, mix(vec3(.92, .97, 1.), vec3(.58, .72, .88), dem), bot * .72);
  float aNuoc = v * mix(.28, .66, smoothstep(.08, .78, sau)) + bot * .22;
  // khi nước rút hết để lại mặt gạch sẫm bóng nhẹ rồi khô dần
  vec3 cAm = mix(vec3(.07, .12, .16), troiPh * .45, fr * .55);
  float aAm = am * (1. - v) * .32;
  vec3 outC = mix(cAm, c, v);
  float outA = clamp(max(aNuoc, aAm) * op, 0., .88);
  gl_FragColor = vec4(outC * outA, outA);
}`, this.U));
    this.m.position.set(0, .12, 0);
    this.m.renderOrder = 12; this.m.visible = false; this.m.frustumCulled = false;
    S.s.add(this.m);
    this.sen = [[-.15, 2.75], [.35, -2.9], [3.55, .75], [-3.75, -.35], [.1, .1], [1.9, 2.55]].map(([x, z], i) => ({ x, z, p: i * 1.3, s: [1, .92, .86, .9, .78, .8][i] }));
    this.M = null; this.Lsen = null;
  }
  bat(on) {
    this.on = on ? 1 : 0;
    this.nhip = 1.2;
    if (!on) this._xoaSen();
  }
  _xoaSen() {
    if (this.M) { for (const m of this.M) m.chet = 1; this.M = null; }
    if (this.Lsen) { for (const m of this.Lsen) m.chet = 1; this.Lsen = null; }
  }
  buoc(L, dt) {
    this.k += (this.on - this.k) * Math.min(1, dt * (this.on ? 1.8 : 1.4));
    if (this.on) this.uot = Math.max(this.uot, this.k);
    else this.uot = Math.max(0, this.uot - dt * .35);
    if (this.k < .01 && this.uot < .01 && !this.on) {
      this.k = this.uot = 0; this.m.visible = false; this._xoaSen(); return;
    }
    this.t += dt;
    const t = this.t, S = this.S, H = S.hieu, u = this.m.material.uniforms, k = this.k;
    const tt = S.canh && S.canh.thoiTiet || { gio: [.6, .2], sucGio: .35, dem: S.dem_ || 0, nguonNuoc: [-5.8, -4.6], kieuNuoc: 'ao' };
    this.m.visible = true;
    // mặt nước phẳng ngang, cắt đúng mắt cá chân thú
    this.m.position.y = .04 + .1 * k;
    u.muc.value = k;
    u.uot.value = this.uot;
    u.op.value = Math.max(k, this.uot) * (.85 + .15 * L.sang);
    u.dem.value = tt.dem ? 1 : 0;
    u.kieu.value = tt.kieuNuoc === 'be' ? 1 : tt.kieuNuoc === 'mua' ? 2 : 0;
    if (tt.nguonNuoc) u.nguon.value.set(tt.nguonNuoc[0], tt.nguonNuoc[1]);
    if (tt.gio) u.gio.value.set(tt.gio[0] * (tt.sucGio || .35), tt.gio[1] * (tt.sucGio || .35));

    for (let i = 0; i < 6; i++) {
      const c = S.cons[i];
      if (c && c.song && c.g.position.y < .35) {
        const p = c.g.position;
        this.C[i].set(p.x, p.z, c.diem.beo * c.to * .82, 0);
      } else this.C[i].set(99, 99, 0, 0);
    }

    // hoa sen và lá sen CHỈ nổi trên mặt nước khi có nước thật (k > 0.35), trôi và nghiêng theo sóng, KHÔNG vẽ vòng tròn sàn
    if (k > .35) {
      const sk = clamp((k - .35) / .45, 0, 1);
      if (!this.M || this.M[0].chet || !H.mi.includes(this.M[0])) {
        this.M = this.sen.flatMap(() => [...Array(10)].map((_, i) => H._m('sen', i < 6 ? '#ff9ec0' : '#ffe3ec', 1.04)));
        this.Lsen = this.sen.map(() => H._m('la', '#4b9e46', 1.0));
      }
      const gx = tt.gio ? tt.gio[0] * .08 : .04, gz = tt.gio ? tt.gio[1] * .08 : .01;
      this.sen.forEach((s, j) => {
        const sx = s.x + Math.sin(t * .7 + s.p) * .12 + gx * Math.sin(t * .4 + j);
        const sz = s.z + Math.cos(t * .65 + s.p) * .1 + gz * Math.cos(t * .4 + j);
        const y = .04 + .1 * k + .018 * Math.sin(t * 1.7 + s.p), z = s.s * sk * .56;
        const ng = .08 * Math.sin(t * 1.5 + s.p);
        const la = this.Lsen[j];
        la.x = sx + .22 * s.s; la.z = sz + .16 * s.s; la.y = y + .01;
        H._goc(la, s.p + .4 * Math.sin(t * .5 + j), ng, ng * .7);
        la.a = la.c = .65 * s.s * sk; la.b = .14 * sk;
        for (let i = 0; i < 10; i++) {
          const m = this.M[j * 10 + i], tr = i >= 6, a = (tr ? (i - 6 + .5) / 4 : i / 6) * 6.283 + s.p;
          m.x = sx + Math.sin(a) * (tr ? .06 : .11) * s.s;
          m.z = sz + Math.cos(a) * (tr ? .06 : .11) * s.s;
          m.y = y;
          H._goc(m, a, (tr ? .5 : .95) + ng);
          m.a = z * .8; m.b = z * (tr ? .8 : 1); m.c = z;
        }
      });
    } else if (this.M) {
      this._xoaSen();
    }
  }
}
