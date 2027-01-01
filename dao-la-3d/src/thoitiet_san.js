// ===== Thời tiết nặn 3D trong trận: thay lớp hạt sáng của từng luật bằng đồ đất, luật vẫn nổ như cũ (kich), nước dâng vẫn là nước thật =====
/* Bọc quanh LuatSan, không sửa luật. 3d/troi.js chưa tải xong hoặc máy không dựng nổi thì cảnh cũ của luatsan.js vẫn chạy. */
{
  const P = LuatSan.prototype, bat0 = P.bat, buoc0 = P.buoc, don0 = P.don, xem = S => S.vung === 'xem' || S.xemThu;
  P.bat = function (l) { bat0.call(this, l); const ten = l && l.ten || ''; this.tenT = ten; this.datTroi(); };
  P.datTroi = function () {
    const S = this.S, ten = this.tenT; if (!ten || !TR_CANH[ten] || xem(S)) { this.boTroi(); return; } if (this.T3 && this.T3.ten === ten && this.vungT === S.vung + S.dem_ + S.chat) return; this.boTroi();
    if (!Troi3D.duoc()) { const T = typeof Tran3D !== 'undefined' && Tran3D; if (T && T.tep && T.TEP && T.TEP.troi && !this.choT && !(this.hongT > 1)) { this.choT = 1; T.tep('troi').then(() => { this.choT = 0; if (S.mo_ && !S.dong_) this.datTroi(); }, () => { this.choT = 0; this.hongT = (this.hongT || 0) + 1; }); } return; }
    const [x, z] = ls.tam(), tt = S.canh && S.canh.thoiTiet, t = this.T3 = new Troi3D(S.s, { tam: [x, .04, z], nhe: S.chat !== 'dep', dem: S.dem_, sau: Math.atan2(-Math.cos(GOC_MAY.goc * RAD), -Math.sin(GOC_MAY.goc * RAD)), gio: tt && tt.gio, chop: (a, b, c, k) => { if (S.hieu.D && !S.dangDien) S.hieu.D.chop([a, b, c], '#bcd0ff', 20 * k, 300); } });
    try { t.dat(ten); } catch (e) { console.warn('thời tiết 3D', ten, e); t.huy(); this.T3 = null; this.hongT = 9; return; } this.vungT = S.vung + S.dem_ + S.chat; if (this.trang) this.trang.visible = false; khuyet(S, ten === 'Trăng khuyết' ? 1 : 0);
    if (ten === 'Cổng khoá' && S.vung === 'suong') { const q = daoGop([['tr_xich', 2.3, 0, -5.95, 0, 1]]), mt = matDao(t.U), m = new THREE.Mesh(q, mt); m.castShadow = true; t.g.add(m); t.bo.push(q, mt); }
    const d = t.D.den; if (d) { const L = S.den, o = S.den0; this.cuT = { nang: o.nang, troi: o.troi, mau: L.nang.color.clone() }; o.troi *= d[0]; o.nang *= d[1]; L.nang.color.lerp(new THREE.Color(d[2]), .55); S.dimDen(S.toi_ ? Math.min(1, S.toi_ * 1.25) : 0); }
  };
  // cổng và đá của cảnh cũ: sân Làng Sương có sẵn cổng gạch, đá lở đã có đá nặn theo ảnh thật
  const dat1 = P.dat; P.dat = function (id, ...a) { if (Troi3D.duoc() && !xem(this.S) && (id === 'dc_cucdat' || id === 'dc_tamquan' && this.S.vung === 'suong')) return; return dat1.call(this, id, ...a); };
  // Trăng, mặt trời: mỗi sân đã có sẵn trên trời ở rất xa (máy quay mặc định nhìn chúc xuống nên không thấy, hạ máy mới thấy). Luật Trăng khuyết chỉ khoét vầng trăng ấy thành lưỡi liềm, không treo thêm vật nào trên sân.
  const khuyet = (S, v) => { if (S.canh && S.canh.khuyet) S.canh.khuyet(v); };
  P.boTroi = function () { CL.lo.value.z = 0; khuyet(this.S, 0); if (this.cuT) { const S = this.S; S.den0.nang = this.cuT.nang; S.den0.troi = this.cuT.troi; S.den.nang.color.copy(this.cuT.mau); this.cuT = null; S.dimDen(S.toi_ ? Math.min(1, S.toi_ * 1.25) : 0); } if (this.T3) { this.T3.huy(); this.T3 = null; } };
  P.don = function () { this.boTroi(); return don0.call(this); };
  P.buoc = function (L, dt) {
    const T = this.T3; if (this.tenT && !this.choT && !(this.hongT > 1) && !xem(this.S) && (!T && Troi3D.duoc() && TR_CANH[this.tenT] || T && this.vungT !== this.S.vung + this.S.dem_ + this.S.chat)) this.datTroi(); if (!this.T3) return buoc0.call(this, L, dt);
    const C = this.C; this.C = C ? { vat: C.vat, kich: C.kich } : C; try { buoc0.call(this, L, dt); } finally { this.C = C; } const t = this.T3; if (!t) return; if (this.trang) this.trang.visible = false; t.g.visible = !this.S.xemThu; t.buoc(Math.min(dt, .05), calm()); if (t.lo) CL.lo.value.set(t.W[0] * .5 + .5, t.W[1] * .5 + .5, t.lo[0], t.lo[1]);
  };
  // dựng lại sân giữa chừng (đổi sân, đổi ngày đêm) thì đèn gốc đã khác: bỏ số cũ trước khi sân chỉnh đèn
  const d0 = SAN.doiSan; SAN.doiSan = function (v, d) { const q = this.luatN; if (q && q.T3) q.boTroi(); return d0.call(this, v, d); };
}
