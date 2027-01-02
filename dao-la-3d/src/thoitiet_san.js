// ===== Thời tiết nặn 3D trong trận: thay lớp hạt sáng của từng luật bằng đồ đất, luật vẫn nổ như cũ (kich), nước dâng vẫn là nước thật =====
/* Bọc quanh LuatSan, không sửa luật. 3d/troi.js chưa tải xong hoặc máy không dựng nổi thì cảnh cũ của luatsan.js vẫn chạy. */
{
  const P = LuatSan.prototype, bat0 = P.bat, buoc0 = P.buoc, don0 = P.don, xem = S => S.vung === 'xem' || S.xemThu;
  // bầu trời & đồi núi xa pha theo thời tiết u ám / mưa / giông / cháy / sương mù: [pha nền, mức tối đồi/trời, màu mây]
  const TROI_PHA = {
    'Mưa ngâu': [.38, .26, '#7c8ea4'], 'Sấm khan': [.4, .3, '#58607c'], 'Sấm rền': [.4, .3, '#58607c'],
    'Sét tìm người': [.4, .32, '#58607c'], 'Mây dày': [.38, .28, '#95a1b6'], 'Cháy rừng': [.38, .22, '#6d4739'],
    'Hụt hơi': [.36, .18, '#9aa6c2'], 'Trời nồm': [.32, .16, '#b8cac8'], 'Nước dâng': [.32, .16, '#8fa6ba'],
  };
  P.bat = function (l) { bat0.call(this, l); const ten = l && l.ten || ''; this.tenT = ten; this.datTroi(); };
  P.datTroi = function () {
    const S = this.S, ten = this.tenT; if (!ten || !TR_CANH[ten] || xem(S)) { this.boTroi(); return; } if (this.T3 && this.T3.ten === ten && this.vungT === S.vung + S.dem_ + S.chat) return; this.boTroi();
    if (!Troi3D.duoc()) { const T = typeof Tran3D !== 'undefined' && Tran3D; if (T && T.tep && T.TEP && T.TEP.troi && !this.choT && !(this.hongT > 1)) { this.choT = 1; T.tep('troi').then(() => { this.choT = 0; if (S.mo_ && !S.dong_) this.datTroi(); }, () => { this.choT = 0; this.hongT = (this.hongT || 0) + 1; }); } return; }
    const [x, z] = ls.tam(), tt = S.canh && S.canh.thoiTiet, sau = Math.atan2(-Math.cos(GOC_MAY.goc * RAD), -Math.sin(GOC_MAY.goc * RAD));
    const t = this.T3 = new Troi3D(S.s, { tam: [x, .04, z], nhe: S.chat !== 'dep', dem: S.dem_, sau, gio: tt && tt.gio, chop: (a, b, c, k) => { if (S.hieu.D && !S.dangDien) S.hieu.D.chop([a, b, c], '#bcd0ff', 20 * k, 300); } });
    try { t.dat(ten); } catch (e) { console.warn('thời tiết 3D', ten, e); t.huy(); this.T3 = null; this.hongT = 9; return; } this.vungT = S.vung + S.dem_ + S.chat; if (this.trang) this.trang.visible = false; khuyet(S, ten === 'Trăng khuyết' ? 1 : 0);
    // lớp ngoài sân (T4): trùm ra cả đồi ruộng, biển, núi xung quanh; lỗi thì bỏ T4, T3 vẫn chạy
    try {
      const t4 = new Troi3D(S.s, { tam: [x, .04, z], nhe: S.chat !== 'dep', dem: S.dem_, sau, gio: tt && tt.gio, to: 3.4, toV: 1.5, vanh: 1, khongSan: 1, day: S.chat === 'dep' ? 1.6 : .8 });
      t4.dat(ten);
      if (t4.co && t4.lop.length) this.T4 = t4; else t4.huy();
    } catch (e) { console.warn('thời tiết ngoài', ten, e); this.T4 = null; }
    if (ten === 'Cổng khoá' && S.vung === 'suong') { const q = daoGop([['tr_xich', 2.3, 0, -5.95, 0, 1]]), mt = matDao(t.U), m = new THREE.Mesh(q, mt); m.castShadow = true; t.g.add(m); t.bo.push(q, mt); }
    S.canBong = 1;
    const d = t.D.den, tp = TROI_PHA[ten];
    if (d || tp) {
      const L = S.den, o = S.den0, cu = this.cuT = { nang: o.nang, troi: o.troi, mau: L.nang.color.clone(), nen: S.s.background && S.s.background.clone ? S.s.background.clone() : null, uMau: [] };
      if (d) { o.troi *= d[0]; o.nang *= d[1]; L.nang.color.lerp(new THREE.Color(d[2]), .55); }
      if (tp) {
        const mauT = new THREE.Color(tp[2]); if (d && d[2]) mauT.lerp(new THREE.Color(d[2]), .35);
        if (S.s.background && S.s.background.lerp) S.s.background.lerp(mauT, tp[0]);
        if (S.canh && S.canh.nhom) {
          const da = new Set();
          S.canh.nhom.traverse(m => {
            const u = m.material && m.material.uniforms; if (!u) return;
            for (const k of ['khoiMau', 'm_khoi', 'm_tr0', 'm_tr1', 'm_tr2', 'm_may', 'm_may2']) {
              const v = u[k] && u[k].value; if (v && v.isColor && !da.has(v)) { da.add(v); cu.uMau.push([v, v.clone()]); v.lerp(mauT, tp[0]); }
            }
          });
        }
        this.toiT = tp[1];
        if (S.canh && S.canh.toi) S.canh.toi(Math.max(this.toiT, S.toi_ ? Math.min(1, S.toi_ * 1.35) : 0));
      }
      S.dimDen(S.toi_ ? Math.min(1, S.toi_ * 1.25) : 0);
    }
  };
  // cổng và đá của cảnh cũ: sân Làng Sương có sẵn cổng gạch, đá lở đã có đá nặn theo ảnh thật
  const dat1 = P.dat; P.dat = function (id, ...a) { if (Troi3D.duoc() && !xem(this.S) && (id === 'dc_cucdat' || id === 'dc_tamquan' && this.S.vung === 'suong')) return; return dat1.call(this, id, ...a); };
  // Trăng, mặt trời: mỗi sân đã có sẵn trên trời ở rất xa (máy quay mặc định nhìn chúc xuống nên không thấy, hạ máy mới thấy). Luật Trăng khuyết chỉ khoét vầng trăng ấy thành lưỡi liềm, không treo thêm vật nào trên sân.
  const khuyet = (S, v) => { if (S.canh && S.canh.khuyet) S.canh.khuyet(v); };
  P.boTroi = function () {
    CL.lo.value.z = 0; khuyet(this.S, 0);
    if (this.cuT) {
      const S = this.S, cu = this.cuT;
      S.den0.nang = cu.nang; S.den0.troi = cu.troi; S.den.nang.color.copy(cu.mau);
      if (cu.nen && S.s.background && S.s.background.copy) S.s.background.copy(cu.nen);
      for (const [v, g] of cu.uMau || []) v.copy(g);
      this.cuT = null; this.toiT = 0;
      if (S.canh && S.canh.toi) S.canh.toi(S.toi_ ? Math.min(1, S.toi_ * 1.35) : 0);
      S.dimDen(S.toi_ ? Math.min(1, S.toi_ * 1.25) : 0);
    }
    if (this.T4) { this.T4.huy(); this.T4 = null; }
    if (this.T3) { this.T3.huy(); this.T3 = null; }
    if (this.S) this.S.canBong = 1;
  };
  P.don = function () { this.boTroi(); return don0.call(this); };
  P.buoc = function (L, dt) {
    const T = this.T3; if (this.tenT && !this.choT && !(this.hongT > 1) && !xem(this.S) && (!T && Troi3D.duoc() && TR_CANH[this.tenT] || T && this.vungT !== this.S.vung + this.S.dem_ + this.S.chat)) this.datTroi(); if (!this.T3) return buoc0.call(this, L, dt);
    const C = this.C; this.C = C ? { vat: C.vat, kich: C.kich } : C; try { buoc0.call(this, L, dt); } finally { this.C = C; }
    const t = this.T3; if (!t) return; if (this.trang) this.trang.visible = false;
    const ds = Math.min(dt, .05), it = calm();
    t.g.visible = !this.S.xemThu; t.buoc(ds, it);
    if (this.T4) { this.T4.g.visible = !this.S.xemThu; this.T4.buoc(ds, it); }
    if (this.toiT && this.S.canh && this.S.canh.toi) this.S.canh.toi(Math.max(this.toiT, this.S.toi_ ? Math.min(1, this.S.toi_ * 1.35) : 0));
    if (t.lo) CL.lo.value.set(t.W[0] * .5 + .5, t.W[1] * .5 + .5, t.lo[0], t.lo[1]);
  };
  // dựng lại sân giữa chừng (đổi sân, đổi ngày đêm) thì đèn gốc đã khác: bỏ số cũ trước khi sân chỉnh đèn
  const d0 = SAN.doiSan; SAN.doiSan = function (v, d) { const q = this.luatN; if (q && (q.T3 || q.T4)) q.boTroi(); return d0.call(this, v, d); };
}
