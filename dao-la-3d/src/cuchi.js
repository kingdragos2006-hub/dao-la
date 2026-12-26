// ===== Cử chỉ trên sân: một ngón kéo để xoay, hai ngón chụm để phóng, lăn chuột cũng phóng được =====
// Nghe riêng trên canvas chữ, SAU tai nghe của ui.js, không sửa phần chạm của ui.js. Chỉ lái khi ngón đầu tiên đặt xuống vùng 'san' (nền sân), nên kéo trên nút, bảng chữ hay nhật ký thì không xoay.
// Mỗi ngón một sổ { x, y: chỗ hiện giờ, x0, y0: chỗ đặt xuống, da: đã đi quá NGUONG hoặc đã vào cuộc chụm, lai: đang lái máy quay }.
// Vùng 'san' phải hỏi CU.laCham() trước khi coi là một cái chạm: ngón mà ui.js đang theo (chu) đã da thì không bao giờ thành chọn mục tiêu hay ra đòn
const CU = {
  ds: new Map(), ngoai: new Map(), chu: null, kc: 0, m: null, v: 0, t: 0, tChum: -1e9, sz: '', on: false, // ds: nhiều nhất hai ngón đang lái. ngoai: ngón chạm mà không lái (trên nút, ngón thứ ba, chuột phải)
  NGUONG: 10, DO: 190, TROI: .2, // NGUONG: px tay run vẫn là chạm. DO: kéo hết bề ngang màn thì xoay bao nhiêu độ. TROI: độ mỗi ms lúc thả, nhiều nhất trôi thêm cỡ 30 độ
  px(e) { const q = pxNgang(...ptr(e)); if (typeof SAN !== 'undefined' && SAN.xemThu && SAN.xemOff) return [q[0] - SAN.xemOff[0], q[1] - SAN.xemOff[1]]; return q; }, // px của khung ngang, đã tính tự xoay màn (và độ lệch khung xem thú nếu đang ở mục Thú)
  sanSang() { return typeof SAN !== 'undefined' && SAN.mo_ && !SAN.dong_ && !modals.length && !!scr.xoayDuoc && !(scr.soi >= 0) && !(P && P.giu); },
  duoc(e) { if (!this.sanSang()) return false; if (P && P.id === e.pointerId && P.z && P.z.id !== 'san') return false; const z = zoneAt(...ptr(e)); return !!z && z.id === 'san'; },
  laCham() { return !(this.chu && this.chu.da); },
  giu(v) { if (typeof SAN !== 'undefined' && SAN.mo_) SAN.cam.giu = v ? 1 : 0; if (v) { khungBan(); if (typeof nudge === 'function') nudge(500); } },
  dung() { if (typeof SAN !== 'undefined' && SAN.mo_) SAN.cam.troi = 0; },
  do2() { const [a, b] = [...this.ds.values()]; this.kc = Math.max(24, Math.hypot(a.x - b.x, a.y - b.y)); this.m = [(a.x + b.x) / 2, (a.y + b.y) / 2]; },
  xuong(e) {
    // ngón đầu của một lượt chạm mới: trong sổ còn ngón nào thì đó là ngón máy đã nuốt mất
    if (e.isPrimary !== false) this.buong(); this.dung(); const [x, y] = this.px(e), p = { x, y, x0: x, y0: y, da: false, lai: false }; if (P && P.id === e.pointerId) this.chu = p;
    if (e.pointerType === 'mouse' && e.button || this.ds.size >= 2 || !this.ds.size && this.ngoai.size || !this.duoc(e)) { this.ngoai.set(e.pointerId, p); return; }
    this.ds.set(e.pointerId, p); this.v = 0; if (this.ds.size === 2) { for (const q of this.ds.values()) q.da = q.lai = true; this.giu(1); this.do2(); try { CV.setPointerCapture(e.pointerId); } catch (_) {} }
  },
  keo(e) {
    const p = this.ds.get(e.pointerId) || this.ngoai.get(e.pointerId); if (!p) return; if (e.pointerType === 'mouse' && e.buttons === 0) { if (P && P.id === e.pointerId) buong(); return this.bo(e.pointerId); } // chuột thả ở ngoài trang
    const [x, y] = this.px(e), dx = x - p.x, dy = y - p.y; p.x = x; p.y = y; if (Math.hypot(x - p.x0, y - p.y0) >= this.NGUONG) p.da = true; if (!this.ds.has(e.pointerId)) return;
    if (!this.sanSang()) return this.buong(); // hộp thoại hay màn khác hiện ra giữa chừng
    if (this.ds.size === 2) { const k0 = this.kc, m0 = this.m; this.do2(); this.phong(this.kc / k0, ...m0, ...this.m); return; }
    const t = performance.now(), dt = clamp(t - this.t, 4, 60); if (!p.lai) { if (!p.da) return; p.lai = true; this.v = 0; this.t = t; this.giu(1); return; } // qua ngưỡng mới bắt đầu xoay, tính từ chỗ này nên không khựng
    const g = -dx / SAN.w * this.DO; SAN.cam.xoay(g, dy / SAN.w * this.DO * .8); this.v = this.v * .6 + g / dt * .4; this.t = t; if (typeof nudge === 'function') nudge(400);
  },
  // nhấc một trong hai ngón: ngón còn lại xoay tiếp từ đúng chỗ nó đang đứng. Nhấc nốt ngay sau đó thì không trôi, vì đó là buông tay chứ không phải vuốt
  len(e) {
    const p = this.ds.get(e.pointerId), t = performance.now(); this.ngoai.delete(e.pointerId); if (!p) return; this.ds.delete(e.pointerId); if (this.ds.size) { this.v = 0; this.t = this.tChum = t; return; }
    this.giu(0); if (p.lai && e.type === 'pointerup' && t - this.t < 80 && t - this.tChum > 150 && this.sanSang() && !calm()) { const v = clamp(this.v * .8, -this.TROI, this.TROI); SAN.cam.troi = Math.abs(v) < .03 ? 0 : v; if (typeof nudge === 'function') nudge(600); }
  },
  // phóng k lần, điểm sân dưới (x, y) đi theo tới (x1, y1). Đang diễn kỹ năng thì máy quay ở chỗ khác, nên tính trên góc của người chơi rồi trả máy về (riêng chế độ xem trước tay kéo/phóng thắng máy quay của chiêu)
  phong(k, x, y, x1 = x, y1 = y) {
    const c = SAN.cam; if (c.xem) c.layCam();
    const a = c.toanCanh ? null : Object.assign({}, c.a); if (a) { Object.assign(c.a, c.goc0()); c.toanCanh = true; } c.dat(); const g = c.a.goc * RAD; let d = 0;
    for (; d < SAN.h * .7; d += SAN.h * .05) { const p = c.matSan(x, y + d); if (p && (c.a.x - p.x) * Math.sin(g) + (c.a.z - p.z) * Math.cos(g) < 6) break; } // ngón tay chỉ lên gần chân trời: điểm đó xa cả trăm bước, nhích một chút là sân văng đi, nên lấy điểm thấp hơn
    c.phong(k, x, y + d, x1, y1 + d); c.kepNc(); if (a) { c.toanCanh = false; Object.assign(c.a, a); c.dat(); } if (typeof nudge === 'function') nudge(400);
  },
  lan(e) { if (!this.duoc(e)) return; if (e.preventDefault) e.preventDefault(); this.dung(); for (const p of this.ds.values()) p.da = true; const [x, y] = this.px(e), n = e.deltaY * (e.deltaMode ? 24 : e.ctrlKey ? 6 : 1); this.phong(Math.exp(-clamp(n, -240, 240) * .0016), x, y); khungBan(); if (typeof nudge === 'function') nudge(400); }, // ctrlKey: chụm trên bàn di của máy tính
  bo(id) { const p = this.ds.get(id) || this.ngoai.get(id); if (p) p.da = true; this.ngoai.delete(id); if (!this.ds.delete(id)) return; this.v = 0; if (!this.ds.size) this.giu(0); }, // mất một ngón
  buong() { for (const l of [this.ds, this.ngoai]) { for (const p of l.values()) p.da = true; l.clear(); } this.v = 0; if (this.on) this.giu(0); }, // bỏ hết ngón đang giữ, ngón nào còn trên màn thì phải nhấc ra đặt lại
  nghe() {
    if (this.on) return; this.on = true; const L = (k, f) => CV.addEventListener(k, e => { try { f.call(this, e); } catch (er) { console.error(er); this.buong(); } }, { passive: false });
    L('pointerdown', this.xuong); L('pointermove', this.keo); L('pointerup', this.len); L('pointercancel', this.len); L('wheel', this.lan);
    L('lostpointercapture', e => { const id = e.pointerId, p = this.ds.get(id) || this.ngoai.get(id); if (p) setTimeout(() => { if ((this.ds.get(id) || this.ngoai.get(id)) === p) this.bo(id); }, 80); });
    this.sz = SZ; addEventListener('resize', () => { if (SZ !== this.sz) { this.sz = SZ; this.buong(); buong(); } }); // chỗ đặt ngón tính theo khung cũ, không dùng tiếp được
    addEventListener('blur', () => this.buong()); document.addEventListener('visibilitychange', () => { if (document.hidden) this.buong(); });
  },
};
// nút về góc mặc định, chỉ hiện khi người chơi đã xoay hoặc phóng
function nutGoc(x, y, z = 34) { const d = isP('goc0') ? 2 : 0; rr(x, y + 3, z, z, z * .32, '#173a44', INK, 2.5); rr(x, y + d, z, z, z * .32, '#2b6a78', INK, 2.5); G.save(); G.translate(x + z / 2, y + d + z / 2); G.scale(z / 34, z / 34); G.beginPath(); G.arc(0, 0, 8.5, -2.5, 2.3); G.lineWidth = 3.4; G.strokeStyle = '#fff'; G.lineCap = 'round'; G.stroke(); G.beginPath(); G.moveTo(-12.5, -6.5); G.lineTo(-5.2, -9.6); G.lineTo(-6, -1.6); G.closePath(); G.fillStyle = '#fff'; G.fill(); G.restore(); zone('goc0', x - 7, y - 7, z + 14, z + 14, () => { SAN.cam.gocDau(); khungBan(); }); }
