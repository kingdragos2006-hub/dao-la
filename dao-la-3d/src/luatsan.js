// ===== Cảnh luật ải (v2.6): mỗi luật một cảnh trên sân, hiện suốt trận; luật nổ lúc nào thì có thêm một cú ngay chỗ con đó =====
/* LuatSan giữ cả Nước dâng (LuatNuoc, nước thật dâng tới cổ chân) và các cảnh còn lại.
   CANH_LUAT[tên luật] = { vat(S): đồ nặn đặt quanh sân, rai(S, L, dt): hạt thả đều mỗi khung, kich(S, c, e): cú ngắn khi luật nổ lên con c }
   Số hạt mỗi giây ghi ngay ở chỗ thả; máy yếu (H.nhe) còn một nửa, bật Giảm chuyển động thì chỉ còn đồ đứng yên. */
const ls = {
  r: (a, b) => a + Math.random() * (b - a),
  tam: () => { const [x, z] = tamSan(); return [x, z]; },
  // một điểm bất kỳ trên sân đấu, và một điểm ở mép ngoài
  san() { const [x, z] = this.tam(); return [x + this.r(-4.6, 4.6), .05, z + this.r(-3.4, 3.4)]; },
  mep() { const [x, z] = this.tam(), a = Math.random() * 6.283, k = this.r(.92, 1.12); return [x + Math.cos(a) * 6.1 * k, .05, z + Math.sin(a) * 4.7 * k]; },
};
// bộ thả hạt: n hạt mỗi giây, mỗi hạt gọi f một lần
class Voi { constructor() { this.d = {}; } tha(k, n, dt, f) { let v = (this.d[k] || 0) + n * dt; if (v > 6) v = 6; while (v >= 1) { v--; f(); } this.d[k] = v; } }
const lsTan = (L, p, mau, o = {}) => L.h('quang', p, [ls.r(-.25, .25), o.len == null ? ls.r(.35, .9) : o.len, ls.r(-.25, .25)], { w: ls.r(.04, .085) * (o.to || 1), l: ls.r(1.4, 2.6), vao: .25, giu: .5, mau, mau2: o.mau2 || '#ffffff', op: o.op || .95, gioK: o.gioK == null ? .8 : o.gioK });
const lsSuong = (L, p, v, mau, mau2, o = {}) => L.h('khoi', p, v, { w: ls.r(.9, 1.5) * (o.to || 1), lon: [.7, 1.35], l: o.l || 2.8, vao: .3, giu: .5, mau, mau2, cong: 0, op: o.op || .26, gioK: o.gioK == null ? .5 : o.gioK });
const lsVet = (L, loai, p, r, mau, mau2, o = {}) => L.s(loai, p, r, { l: o.l || 4.5, vao: .2, giu: .6, mau, mau2, cong: o.cong || 0, op: o.op || .8, lon: [.9, 1.04] });
// gió: vệt sáng dài lướt ngang sân kèm lá bay
const lsGio = (S, L, V, dt, { n = 9, v = 7, mau = '#e8fff9', la = 2.2, nguoc = 0, cao = 1.8 } = {}) => {
  const tt = S.canh && S.canh.thoiTiet, g = tt && tt.gio || [.6, .2], l = Math.hypot(...g) || 1, k = nguoc ? -1 : 1, gx = g[0] / l * k, gz = g[1] / l * k, [x0, z0] = ls.tam();
  V.tha('gio', n, dt, () => L.h('tia', [x0 - gx * 5.5 + ls.r(-2.5, 2.5), ls.r(.25, cao), z0 - gz * 5.5 + ls.r(-3.6, 3.6)], [gx * v, ls.r(-.15, .25), gz * v], { w: ls.r(.03, .055), h: ls.r(.7, 1.3), keo: 1, l: ls.r(.9, 1.35), vao: .25, mau, mau2: '#ffffff', op: .8, cong: .5, gioK: 0 }));
  V.tha('la', la, dt, () => { const p = [x0 - gx * 5.5, ls.r(.5, cao + .5), z0 + ls.r(-3.6, 3.6)], q = S.hieu.hat; lsTan(L, p, nguoc ? '#8fd6c4' : '#a8d86a', { to: 1.3, mau2: '#f4ffd8', len: ls.r(-.1, .2) }).vx = gx * v * .55; void q; });
};
const lsMua = (L, V, dt, n, mau = '#a8d6f0') => V.tha('mua', n, dt, () => { const p = ls.san(); L.h('tia', [p[0], ls.r(4, 6), p[2]], [.9, -10.5, .2], { w: .018, h: .36, keo: 1, l: .48, mau, mau2: '#eefaff', op: .5, cong: .25, gioK: .5 }); });
// điểm rải quanh chân từng con đang đứng
const lsChan = (S, f) => { for (const c of S.cons) if (c.song) f(c, c.g.position, c.diem.beo * c.to); };
// lửa viền sân
const lsVienLua = (S, L, V, dt, n, to) => V.tha('lua', n, dt, () => { const p = ls.mep(), s = ls.r(.6, 1.15) * to; L.h('lua', [p[0], s * .4, p[2]], [0, ls.r(.5, 1.1), 0], { w: .34 * s, h: .62 * s, lon: [.5, 1.15], l: ls.r(.5, .8), mau: '#ff4a14', mau2: '#ffb52a', cong: .45, op: .95 }); });

const CANH_LUAT = {
  // ---- ban ngày ----
  'Nắng hanh': { rai(S, L, dt, V) { V.tha('a', 9, dt, () => lsTan(L, ls.san(), '#ffb52a', { mau2: '#fff3c4' })); V.tha('b', 1.1, dt, () => lsSuong(L, ls.san(), [0, .5, 0], '#ffdf9a', '#fff6dc', { op: .16 })); } },
  'Gió lùa cổng': { vat: S => [['dc_congnui', -5.9, .2, 1.05, 70]], rai(S, L, dt, V) { lsGio(S, L, V, dt, { n: 11, v: 7.5 }); } },
  'Bùn níu chân': { rai(S, L, dt, V) { lsBun(S, L, V, dt, '#6b4526', '#a67a48'); }, kich: (S, c) => lsNiu(S, c) },
  'Hương sen': { rai(S, L, dt, V) { V.tha('a', 10, dt, () => lsTan(L, ls.san(), '#ff8fb8', { mau2: '#ffe6f0', to: 1.2 })); V.tha('b', 1.3, dt, () => lsSuong(L, ls.mep(), [0, .25, 0], '#ffd0e0', '#fff2f7', { op: .18 })); }, kich: (S, c) => S.hieu.tan(HI_V(c.noi('chan')), '#ff8fb8', 12, { r: .6, len: 1.8 }) },
  'Trống hội': { vat: S => [['dc_trongdong', -6, -1.2, 1.1, 0], ['dc_trongle', 6, -1.6, 1.15, 0]], rai(S, L, dt, V) { lsGiay(L, V, dt, 5); } },
  'Gió giật': { rai(S, L, dt, V) { V.g = (V.g || 0) + dt; const k = Math.sin(V.g * 1.7) > .15 ? 1 : .15; lsGio(S, L, V, dt, { n: 20 * k, v: 12, la: 3 * k }); } },
  'Đá lở': { vat: S => [['dc_cucdat', -6.1, 1.6, 1.1, 20], ['dc_cucdat', 6.2, -1.3, .85, 140], ['dc_cucdat', -5.4, -3.2, .7, 60]], rai(S, L, dt, V) { V.tha('a', 1.5, dt, () => lsSuong(L, ls.mep(), [0, .3, 0], '#b08a5c', '#e6cfa4', { op: .3 })); V.tha('b', 3, dt, () => { const p = ls.mep(); L.h('tia', [p[0], 2.6, p[2]], [0, -2, 0], { w: .05, h: .07, g: 7, l: .9, mau: '#8a6a48', mau2: '#caa97e', cong: 0, op: 1, gioK: 0 }); }); }, kich: (S, c) => lsRoiDa(S, c) },
  'Tàn lửa': { rai(S, L, dt, V) { V.tha('a', 16, dt, () => lsTan(L, ls.san(), '#ff6a1c', { mau2: '#ffd94a', gioK: 1.4 })); lsVienLua(S, L, V, dt, 5, .6); }, kich: (S, c) => S.hieu.luaLen(HI_V(c.noi('chan')), 9, { r: .5 }) },
  'Mây quẩn': { rai(S, L, dt, V) { lsMay(S, L, V, dt, 3.6, '#c9d6e6', '#ffffff', .34, .5); } },
  'Sấm khan': { rai(S, L, dt, V) { lsMay(S, L, V, dt, 2.4, '#5b6178', '#a6aec4', .42, 3.3); lsChop(S, V, dt, 3.2); }, kich: (S, c) => lsSet(S, c) },
  // ---- ban đêm ----
  'Hụt hơi': { rai(S, L, dt, V) { V.tha('a', 4.5, dt, () => lsSuong(L, ls.san(), [0, .06, 0], '#7d86a0', '#dfe3f0', { op: .4, to: 1.15, l: 3.6 })); lsChan(S, (c, p, r) => V.tha('h' + c.u.i + c.side, 4, dt, () => L.h('quang', [p.x + ls.r(-r, r), ls.r(.9, 1.6), p.z + ls.r(-r, r)], [0, -.75, 0], { w: .1, l: 1.6, vao: .2, mau: '#ff7a5c', mau2: '#ffd0b0', op: .9, gioK: 0 }))); } },
  'Đất khát': { rai(S, L, dt, V) { V.tha('a', 2.6, dt, () => { const p = ls.san(); lsVet(L, 'luoi', p, ls.r(.9, 1.7), '#4a2c16', '#8e5a2c', { l: 6.5, op: .95 }); }); V.tha('b', 5, dt, () => lsSuong(L, ls.san(), [.3, .2, 0], '#c79a5e', '#f0d8a8', { op: .2, to: .7, l: 1.8 })); } },
  'Cổng khoá': { vat: S => [['dc_congnui', -5.6, -.4, 1.25, 78], ['dc_congnui', 5.9, .2, 1.1, -100]], rai(S, L, dt, V) { V.tha('a', 9, dt, () => { const [x, z] = ls.tam(), c = S.cons.find(u => u.side && u.song && u.u.fx.gong) || S.cons.find(u => u.side && u.song); if (!c) return; const p = c.g.position, a = ls.r(0, 6.28), r = c.diem.beo * c.to + .35; L.h('tinh', [p.x + Math.cos(a) * r, .1, p.z + Math.sin(a) * r], [0, 1.1, 0], { w: .07, h: .13, r: 0, l: 1.4, vao: .2, mau: '#e8b64a', mau2: '#fff3c4', op: .95, cong: .4, gioK: 0 }); void x; void z; }); }, kich(S, c) { const p = HI_V(c.noi('tam')); S.hieu.khien(p, '#e8b64a', { beo: c.diem.beo * c.to * 1.15, cao: c.diem.cao * c.to }); S.hieu.tia(p, '#ffd94a', 12, { v: 4 }); S.am('hit'); } },
  'Lún chân': { rai(S, L, dt, V) { lsBun(S, L, V, dt, '#4b3222', '#8a6844'); V.tha('s', 1.2, dt, () => lsSuong(L, ls.san(), [.1, .05, 0], '#7a7468', '#c4bca8', { op: .2 })); }, kich: (S, c) => lsNiu(S, c) },
  'Trăng tròn': { vat: S => lsTrang(S, 1), rai(S, L, dt, V) { lsAnhTrang(S, L, V, dt, '#9a86ff', '#efeaff'); } },
  'Trăng khuyết': { vat: S => lsTrang(S, 0), rai(S, L, dt, V) { lsAnhTrang(S, L, V, dt, '#ff5a4a', '#ffd6b8'); V.tha('k', 1.6, dt, () => { const p = ls.san(); L.h('liem', [p[0], ls.r(.5, 1.5), p[2]], [.5, .1, 0], { w: ls.r(.3, .5), l: .8, mau: '#ff6b57', mau2: '#fff0e0', op: .5, gioK: 0 }); }); } },
  'Đêm hội': { vat: S => lsDen(S), rai(S, L, dt, V) { lsGiay(L, V, dt, 7); V.tha('a', 5, dt, () => lsTan(L, ls.mep(), '#ffb52a', { mau2: '#fff0c0', to: 1.25 })); }, kich: (S, c) => S.hieu.tan(HI_V(c.noi('chan')), '#ffc845', 12, { r: .6, len: 1.9 }) },
  'Gió ngược': { rai(S, L, dt, V) { lsGio(S, L, V, dt, { n: 15, v: 8.5, nguoc: 1, mau: '#9fe8dc', la: 3.4 }); V.tha('x', 2.2, dt, () => { const p = ls.san(); L.h('liem', [p[0], ls.r(.3, 1.2), p[2]], [-.4, .2, 0], { w: ls.r(.45, .8), l: 1, xoay: -7, mau: '#4cccb5', mau2: '#e8fff9', op: .6, gioK: 0 }); }); } },
  'Cháy rừng': { rai(S, L, dt, V) { lsVienLua(S, L, V, dt, 34, 1.35); V.tha('a', 14, dt, () => lsTan(L, ls.mep(), '#ff5a14', { mau2: '#ffd94a', len: ls.r(1, 2), gioK: 1.2 })); V.tha('k', 3, dt, () => { const p = ls.mep(); lsSuong(L, [p[0], 1.1, p[2]], [0, .9, 0], '#2c2226', '#7a6460', { op: .42, l: 2 }); }); }, kich: (S, c) => { S.hieu.luaLen(HI_V(c.noi('chan')), 12, { r: .55, to: 1.1 }); if (S.hieu.D) S.hieu.D.chop(HI_V(c.noi('tam')), '#ff7a2a', 16, 320); } },
  'Mây dày': { rai(S, L, dt, V) { lsMay(S, L, V, dt, 6.5, '#7f8aa0', '#dfe6f0', .46, 2.5); lsMay(S, L, V, dt, 2.2, '#9aa6ba', '#eef2f8', .24, .35, 'b'); } },
  'Sét tìm người': { rai(S, L, dt, V) { lsMay(S, L, V, dt, 4.2, '#3d4058', '#8f97b4', .5, 3.4); lsChop(S, V, dt, 1.9); V.tha('t', 2.6, dt, () => { const l = S.cons.filter(c => c.song).sort((a, b) => b.u.hp - a.u.hp)[0]; if (!l) return; const p = l.noi('dinh'); L.h('set', [p.x + ls.r(-.3, .3), p.y + .2, p.z], [0, 0, 0], { w: .1, h: .24, l: .22, nhap: 1, mau: '#5896ff', mau2: '#eaf2ff', op: .9, gioK: 0 }); }); }, kich: (S, c) => lsSet(S, c, 1) },
  // ---- Cây Đa ----
  'Trời hanh': { rai(S, L, dt, V) { V.tha('a', 7, dt, () => lsTan(L, ls.san(), '#ff8a3a', { mau2: '#ffe2a0' })); V.tha('b', 2.5, dt, () => lsSuong(L, ls.san(), [.5, .15, .1], '#d8b070', '#f6e6c0', { op: .2, to: .7, l: 1.7 })); } },
  'Mưa ngâu': { rai(S, L, dt, V) { lsMua(L, V, dt, 46); V.tha('g', 7, dt, () => { const p = ls.san(); L.h('giot', [p[0], .1, p[2]], [ls.r(-.3, .3), 1.1, ls.r(-.3, .3)], { w: .05, h: .08, g: 5, l: .4, mau: '#7cc4f0', mau2: '#ffffff', op: .8, cong: .2, gioK: 0 }); }); } },
  'Nắng to': { rai(S, L, dt, V) { V.tha('a', 13, dt, () => lsTan(L, ls.san(), '#ffd23e', { mau2: '#fffbe6', to: 1.25 })); V.tha('b', 2, dt, () => lsSuong(L, ls.san(), [0, .8, 0], '#ffe9a8', '#fffbe8', { op: .2, l: 1.8 })); }, kich: (S, c) => S.hieu.tan(HI_V(c.noi('tam')), '#ffd23e', 9, { r: .5 }) },
  'Gió lùa': { rai(S, L, dt, V) { lsGio(S, L, V, dt, { n: 12, v: 8, la: 4 }); } },
  'Đất nứt': { rai(S, L, dt, V) { V.tha('a', 2, dt, () => lsVet(L, 'luoi', ls.san(), ls.r(.8, 1.5), '#3a2414', '#e08a3a', { l: 5.5, op: .9, cong: .1 })); }, kich: (S, c) => lsNiu(S, c) },
  'Trời nồm': { rai(S, L, dt, V) { V.tha('a', 4.4, dt, () => lsSuong(L, ls.san(), [.08, .04, 0], '#a9c0c4', '#eef8f8', { op: .3, to: 1.2, l: 3.8 })); V.tha('g', 5, dt, () => { const p = ls.san(); L.h('giot', [p[0], ls.r(1.4, 2.6), p[2]], [0, -.4, 0], { w: .035, h: .06, g: 2.4, l: .9, mau: '#9ad4ea', mau2: '#ffffff', op: .8, cong: .2, gioK: 0 }); }); } },
  'Sấm rền': { rai(S, L, dt, V) { lsMay(S, L, V, dt, 3, '#4f5570', '#a0a8c4', .44, 3.3); lsChop(S, V, dt, 2.6); lsMua(L, V, dt, 10); }, kich: (S, c) => lsSet(S, c) },
  'Cây ra lá': { rai(S, L, dt, V) { V.tha('a', 11, dt, () => lsTan(L, ls.san(), '#7ccf4a', { mau2: '#eaffc8', to: 1.2 })); V.tha('b', 1.6, dt, () => lsVet(L, 'vet', ls.san(), ls.r(.5, .9), '#3f8a34', '#a6df6a', { l: 4.5, op: .5 })); } },
};
// bùn: vũng sẫm loang quanh chân từng con, bong bóng trồi lên rồi vỡ
function lsBun(S, L, V, dt, m1, m2) {
  lsChan(S, (c, p, r) => V.tha('v' + c.side + c.u.i, .9, dt, () => lsVet(L, 'vet', [p.x + ls.r(-.2, .2), .05, p.z + ls.r(-.2, .2)], r * 1.9 + .35, m1, m2, { l: 5, op: 1 })));
  V.tha('b', 9, dt, () => { const l = S.cons.filter(c => c.song), c = l[Math.random() * l.length | 0]; if (!c) return; const p = c.g.position, r = c.diem.beo * c.to + .3, a = ls.r(0, 6.28); L.h('bong', [p.x + Math.cos(a) * r, .08, p.z + Math.sin(a) * r], [0, .12, 0], { w: ls.r(.06, .12), lon: [.3, 1.2], l: .9, mau: m1, mau2: '#d8b888', cong: 0, op: .95, gioK: 0 }); });
  V.tha('t', 2.4, dt, () => lsVet(L, 'vet', ls.san(), ls.r(.9, 1.6), m1, m2, { l: 6, op: .95 }));
}
// con vừa dùng chiêu nặng bị bùn kéo chân
function lsNiu(S, c) { const p = HI_V(c.noi('chan')); S.hieu.bui(p, 9); S.hieu.L.s('vung', p, c.diem.beo * c.to * 1.9, { l: 1.6, mau: '#4b3222', mau2: '#a67a48', cong: 0, op: .95, lon: [.5, 1.05], vao: .1, giu: .6 }); c.nhun(.86, 130).then(() => c.nhun(1, 260, 'back')); }
function lsRoiDa(S, c) { const p = c.noi('dinh'), L = S.hieu.L; for (let i = 0; i < 9; i++) L.h('tinh', [p.x + ls.r(-.5, .5), p.y + 2 + ls.r(0, .8), p.z + ls.r(-.5, .5)], [0, -2, 0], { w: ls.r(.08, .16), h: ls.r(.1, .18), g: 9, l: .9, xoay: 5, mau: '#8a6a48', mau2: '#d8b888', cong: 0, op: 1, gioK: 0 }); setTimeout(() => { if (c.song) { S.hieu.bui(HI_V(c.noi('chan')), 10); S.cam.rung(.07); } }, 260); S.am('hit'); }
function lsSet(S, c, lon) { const p = c.noi('tam'); S.hieu.set(p, { luc: lon ? 1.3 : .9 }); if (S.hieu.D) S.hieu.D.chop([p.x, p.y + 1, p.z], '#bcd6ff', lon ? 46 : 26, 380); S.cam.rung(lon ? .13 : .07); }
// trời chớp xa xa
function lsChop(S, V, dt, moi) { V.c = (V.c == null ? 1 : V.c) - dt; if (V.c > 0) return; V.c = ls.r(.7, 1.4) * moi; const [x, z] = ls.tam(), D = S.hieu.D; if (D && !S.dangDien) D.chop([x + ls.r(-5, 5), 3.4, z - 4], '#a9c4ff', 15, 300); }
// mây trôi ngang ở độ cao y
function lsMay(S, L, V, dt, n, mau, mau2, op, y, k = 'm') { V.tha(k, n, dt, () => { const [x, z] = ls.tam(), a = ls.r(0, 6.28), e = y > 1.5 ? ls.r(.72, 1.1) : ls.r(.2, 1); L.h('khoi', [x + Math.cos(a) * 6.4 * e, y + ls.r(-.2, .4), z + Math.sin(a) * 4.8 * e], [.35, 0, .08], { w: ls.r(1.1, 1.9), lon: [.8, 1.25], l: 4.2, vao: .3, giu: .5, mau, mau2, cong: 0, op, gioK: .2 }); }); }
function lsGiay(L, V, dt, n) { V.tha('g', n, dt, () => { const p = ls.san(), m = ['#ff5a4a', '#ffd23e', '#57c86a', '#5aa8ff', '#ff8fb8'][Math.random() * 5 | 0]; L.h('tinh', [p[0], ls.r(2.4, 3.4), p[2]], [ls.r(-.2, .2), -.75, ls.r(-.2, .2)], { w: .06, h: .09, l: 2.8, vao: .1, xoay: ls.r(-6, 6), mau: m, mau2: '#ffffff', cong: 0, op: .95, gioK: .5 }); }); }
// trăng: đĩa trăng vẽ tay đặt phía sau sân, quầng sáng thở chậm; bụi trăng rơi xuống
function lsAnhTrang(S, L, V, dt, m1, m2) { V.tha('a', 9, dt, () => { const p = ls.san(); lsTan(L, [p[0], ls.r(1.4, 2.8), p[2]], m1, { mau2: m2, len: ls.r(-.45, -.15), to: 1.1 }); }); const t = S.luatN && S.luatN.trang; if (t) { const p = t.position, k = .9 + .1 * Math.sin(S.t * 1.3); L.o(SK.quang, p.x, p.y, p.z, 0, 0, 0, 0, t.scale.x * .95 * k, t.scale.x * .95 * k, 0, 0, sM(m1), sM(m2), .3, 1); } }
function anhTrang(tron) {
  const c = mkCanvas(256, 256), g = c.getContext('2d'); g.translate(128, 128);
  const ve = () => { const q = g.createRadialGradient(-34, -38, 10, 0, 0, 112); if (tron) { q.addColorStop(0, '#ffffff'); q.addColorStop(.6, '#eee6ff'); q.addColorStop(1, '#b9a8ee'); } else { q.addColorStop(0, '#fff2e2'); q.addColorStop(.6, '#ffc9a8'); q.addColorStop(1, '#e0705a'); } g.fillStyle = q; g.beginPath(); g.arc(0, 0, 108, 0, 6.3); g.fill(); };
  ve(); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = .28; g.fillStyle = tron ? '#8f7cc8' : '#b8503e'; for (const [x, y, r] of [[-40, -20, 24], [22, 34, 32], [44, -40, 16], [-14, 62, 13], [-66, 30, 12], [4, -66, 11]]) { g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill(); g.globalAlpha = .2; g.beginPath(); g.arc(x - 3, y - 4, r * .7, 0, 6.3); g.fill(); g.globalAlpha = .28; }
  if (!tron) { g.globalCompositeOperation = 'destination-out'; g.globalAlpha = 1; g.beginPath(); g.arc(46, -26, 96, 0, 6.3); g.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const lsTrang = (S, tron) => [['trang', tron]];
// dây đèn lồng giăng phía sau sân
const lsDen = S => { const g = S.cam.goc0().goc * RAD, n = 7; return [...Array(n)].map((_, i) => { const k = (i - 3) * 1.45, lui = 4.3; return ['dc_denlong', -Math.sin(g) * lui + Math.cos(g) * k, -Math.cos(g) * lui - Math.sin(g) * k, .55, i * 40, 1.05 + .5 * Math.abs(i - 3) / 3 + (i % 2 ? .1 : 0), 1]; }); };

class LuatSan {
  constructor(S, L) { this.S = S; this.nuoc = new LuatNuoc(S, L); this.L = L; this.ten = ''; this.C = null; this.V = new Voi(); this.vat = []; this.trang = null; this.t = 0; }
  // hieu2.js hỏi nước đang ngập tới đâu
  get k() { return this.nuoc.k; }
  // l: luật của trận (có .ten) hoặc 0 để dọn
  bat(l) {
    const ten = l && l.ten || ''; if (ten === this.ten && ten) return; this.don(); this.ten = ten; this.nuoc.bat(ten === 'Nước dâng'); this.C = CANH_LUAT[ten] || null; if (!this.C) return;
    this.V = new Voi(); for (const v of this.C.vat ? this.C.vat(this.S) : []) this.dat(...v);
  }
  dat(id, x, z, to = 1, goc = 0, y = 0, treo = 0) {
    const S = this.S, [x0, z0] = ls.tam(); let m;
    if (id === 'trang') { m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: anhTrang(x), transparent: true, depthWrite: false, fog: false, toneMapped: false })); m.quay = 1; this.trang = m; m.renderOrder = 3; }
    else { if (!LUOI[id]) return; m = new THREE.Mesh(hinhLuoi(id), this.chat || (this.chat = matDat({ vai: .75, luc: .48 }))); m.castShadow = !treo; m.position.set(x0 + x, y, z0 + z); m.rotation.y = goc * RAD; m.scale.setScalar(to); m.treo = treo ? x : 0; }
    m.frustumCulled = false; S.s.add(m); this.vat.push(m);
  }
  don() { for (const m of this.vat) { if (m.parent) m.parent.remove(m); if (m.quay) { m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); } } this.vat = []; this.trang = null; this.C = null; this.ten = ''; this.nuoc.bat(0); }
  // trăng treo ở góc trên bên phải khung nhìn, phía sau đội địch, máy quay xoay đâu cũng thấy
  treoTrang(m) { const c = this.S.cam.c, d = c.position.distanceTo(v3(ls.tam()[0], .8, ls.tam()[1])) * 1.12, h = Math.tan(c.fov * RAD / 2) * d, q = v3(.47 * h * c.aspect, .6 * h, -d).applyQuaternion(c.quaternion); m.position.copy(c.position).add(q); m.quaternion.copy(c.quaternion); m.scale.setScalar(h * .46); }
  // luật vừa nổ lên con v
  kich(e) { const c = e.v && this.S.con(e.v); if (!c || calm()) return; if (this.C && this.C.kich) this.C.kich(this.S, c, e); else if (this.ten === 'Nước dâng' && this.S.hieu.nuocVo) this.S.hieu.nuocVo(HI_V(c.noi('chan')), .7, 0); }
  buoc(L, dt) {
    this.nuoc.buoc(L, dt); if (!this.C) return; this.t += dt;
    for (const m of this.vat) { if (m.quay) this.treoTrang(m); if (m.treo && !calm()) m.rotation.z = Math.sin(this.t * 1.1 + m.treo) * .07; }
    if (this.C.rai && !calm()) this.C.rai(this.S, L, dt * (this.S.hieu.nhe ? .5 : 1), this.V);
  }
}
