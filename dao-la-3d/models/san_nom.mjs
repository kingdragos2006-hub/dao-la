// ===== Sân Vịnh Nồm: bè gỗ làng chài giữa vịnh đá. Chạy: node models/san_nom.mjs [gan|phu|xa] =====
// san_nom_gan: viền bè, bè con, thuyền buồm, vó cất, lưới phơi, nhà bè, đảo gần, sen (vật liệu đất, có nướng bóng). san_nom_phu: đồ lặt vặt, máy yếu thì bỏ. san_nom_xa: đảo xa, thuyền xa (vật liệu nhẹ).
// Nhóm đung đưa: 0 đứng yên, 3 vật nổi (so = thứ tự trong NEO), 4 cây mềm, 5 cò bay, 6 buồm (so như 3), 7 lưới phơi, 8 lá sen nằm nước. Mặt nước y = -0.5, mặt sàn y = 0.
import { San, datHat, hypot, abs, min, max, sin, cos, PI, sqrt, round, atan2, floor, kep, tron01, lan, R, rr, chon, so, pha, chuan, cheo, xuat, cau, que, hop, day, tuy, khoet, nhieu } from '../tools/nan_san.mjs';
datHat(70412);
const chay = process.argv.slice(2), co = t => !chay.length || chay.includes(t), NUOC = -.5, tong = {};
const K = ['goc', 'tan', 're', 'tre', 'co', 'roi', 'may', 'n7', 'n8', 'n9'];
// ống của bộ nặn chung quay mặt vào trong (thấy lòng ống): lật lại cho đúng
class Nom extends San { ong(...a) { const n = this.T.length; super.ong(...a); for (let i = n; i < this.T.length; i += 3) { const t = this.T[i + 1]; this.T[i + 1] = this.T[i + 2]; this.T[i + 2] = t; } return this; } ghi(ten) { if (process.env.DEMTG) console.log('  ', ten, 'đỉnh', this.V.length - (this.v0 || 0), 'tam giác', (this.T.length - (this.t0 || 0)) / 3); this.v0 = this.V.length; this.t0 = this.T.length; } }
// mọi chỗ máy quay tới được; tam giác nào quay lưng về tất cả thì bỏ cho nhẹ
const MAY = []; for (const [tx, tz] of [[0, 0], [-4, -3], [4, -3], [-4, 3.5], [4, 3.5]]) for (let g = -104; g <= 86; g += 19) for (const c of [2, 14, 32, 60]) for (const xa of [4, 9.5, 17]) { const a = g * PI / 180, e = c * PI / 180; MAY.push([tx + sin(a) * cos(e) * xa, .6 + sin(e) * xa, tz + cos(a) * cos(e) * xa]); }
Nom.prototype.goi = function (V, T, dem) {
  const loc = (P, Q) => { const o = []; for (let i = 0; i < Q.length; i += 3) { const [a, b, c] = [P[Q[i]], P[Q[i + 1]], P[Q[i + 2]]]; if (a[12] === 5) { o.push(Q[i], Q[i + 1], Q[i + 2]); continue; } const n = chuan(cheo([0, 1, 2].map(k => b[k] - a[k]), [0, 1, 2].map(k => c[k] - a[k]))), le = a[12] > 2 ? .12 : .02; if (max(a[1], b[1], c[1]) < NUOC - .06) continue; if (MAY.some(m => { const x = m[0] - a[0], y = m[1] - a[1], z = m[2] - a[2]; return n[0] * x + n[1] * y + n[2] * z > -le * hypot(x, y, z); })) o.push(Q[i], Q[i + 1], Q[i + 2]); } return o; };
  const gon = (P, Q) => { const mp = new Map(), v = [], t = Q.map(i => { const p = P[i], ky = p.map((q, j) => j < 3 ? round(q * 4000) : j < 6 ? round(q * 60) : j < 9 ? round(q / 3) : round(q * 50)).join(); if (!mp.has(ky)) { mp.set(ky, v.length); v.push(p); } return mp.get(ky); }); return [v, t]; };
  const n0 = (T.length + this.T.length) / 3; const [a, b] = gon(V, loc(V, T)); V.length = 0; V.push(...a); T.length = 0; for (const t of b) T.push(t); [this.V, this.T] = gon(this.V, loc(this.V, this.T)); console.log('  bỏ mặt khuất:', n0, '->', (T.length + this.T.length) / 3); return San.prototype.goi.call(this, V, T, dem);
};
const moi = (id, o) => { const m = new Nom(id, o); for (const k of K.slice(7)) m.khop(k, 'goc', [0, 0, 0]); return m; };
const nuong = async m => { const g = await xuat(m); tong[m.id] = g.t; };

// ---------- chỗ đặt ----------
const THUYEN = { at: [8.7, NUOC, -7.0], h: .54 }, THUNG = [-9.7, -2.6], XUONG = { at: [3.4, NUOC, 10.6], h: .2 }, NHA = [-1.5, -10.6], BE2 = [8.75, -2.55], VO = [3.5, -8.3];
const NEO = [[THUYEN.at[0], THUYEN.at[2], 0, 1], [...THUNG, 2.1, 1.3], [XUONG.at[0], XUONG.at[2], 4.2, 1.1], [...NHA, 1.3, .35], [...BE2, 3.3, .4]];
const truc = (at, h) => { const a = [cos(h), 0, sin(h)], c = [-sin(h), 0, cos(h)]; return (x, y, z) => [at[0] + a[0] * x + c[0] * z, at[1] + y, at[2] + a[2] * x + c[2] * z]; }; // trục riêng: x dọc thuyền, z ngang
const DEN = [], VAT = [], PHAN = [];

// thân thuyền: vỏ ngoài, lòng thuyền, be thuyền
function than(m, T, L, B, H, D, c, o = {}) {
  const be = s => B * Math.pow(max(1 - Math.pow(abs(s), 2.7), 0), .62) + .05, dinh = s => H * (.62 + .38 * s * s) + (s < 0 ? .16 : .1) * Math.pow(abs(s), 4) * H * 2, day_ = s => -D * (1 - Math.pow(abs(s), 5)), dai = s => s * L * (1 + .05 * abs(s)), nu = o.nu || 14;
  const mat = (vao, mau, dao, nv) => m.mat(nu, nv, (u, v) => { const s = u * 2 - 1, f = PI * v, w = be(s) - vao, t = dinh(s) - (vao ? .02 : 0), k = day_(s) + vao * 1.2; return [T(dai(s) * (1 - vao * .25), t - (t - k) * Math.pow(sin(f), .62), max(w, .02) * cos(f)), typeof mau === 'function' ? mau(s, v) : so(mau)]; }, { ...o, dao });
  mat(0, (s, v) => abs(v - .5) > .37 ? so(o.vach || c) : so(c), true, 9); mat(.09, o.long || '#a97c52', false, 6);
  for (const k of [1, -1]) m.ong([-1, -.8, -.5, 0, .5, .8, 1].map(s => T(dai(s), dinh(s) + .01, k * be(s))), .055, o.be || '#c99a62', { canh: 4, n: 2, ...o }); return { be, dinh, dai };
}
// cánh buồm nâu: thấu kính dẹt, mép ngoài cong, có thanh nẹp ngang. a: chân cột, w: bề ngang, dau: phía (1 hoặc -1)
function buom(m, T, a, y0, y1, w, dau, mau, o = {}) {
  const rong = v => w * sqrt(max(1 - Math.pow(v, 2.3), 0)) * (.9 + .1 * tron01(0, .25, v)) + .05, bung = (x, v) => .26 * w * sin(PI * kep(x / (rong(v) + .01), 0, 1)) * sin(PI * lan(.12, .95, v)), diem = (x, v, z) => T(a + dau * x, lan(y0, y1, v) + (1 - v) * x * .06 * (o.nghieng || 1), z + bung(x, v)), nv = o.nv || 7, nu = o.nu || 12, c = so(mau), c2 = so(o.dam || mau);
  m.mat(nu, nv, (u, v, i, j) => { const t = u * 2 * PI * dau, r = rong(v) / 2, day_ = (j === 0 || j === nv ? .012 : .045); return [diem(r + r * cos(t), v, sin(t) * day_), pha(c, c2, tron01(.35, 1, v) * .5 + (i % 2) * .06)]; }, { ...o, dao: dau > 0, kin: 1 });
  for (const v of o.nep || [.24, .47, .7]) m.ong([-.03, .35, .7, 1.04].map(k => { const p = diem(rong(v) * k, v, 0); return p; }), .034, o.mauNep || '#e9b88a', { canh: 4, n: 1, ...o });
}
// đèn chài: đế, bầu sáng, chụp
function den(m, x, y, z, o = {}) { const s = o.s || 1; m.tron([x, y, z], [[.07, 0], [.1, .02], [.1, .06], [.07, .08]].map(v => v.map(q => q * s)), '#5b4038', { nu: 7, ...o }); const b0 = m.V.length; m.tron([x, y, z], [[.07, .08], [.105, .14], [.1, .22], [.06, .27]].map(v => v.map(q => q * s)), '#ffd48a', { nu: 7, bong: .5, ...o, rong: 1 }); for (let i = b0; i < m.V.length; i++) m.V[i][11] = 1; m.tron([x, y, z], [[.06, .26], [.13, .27], [.07, .33], [.02, .38]].map(v => v.map(q => q * s)), '#6d4a3a', { nu: 7, ...o }); DEN.push([x, y + .18 * s, z]); }
const vongDay = (m, at, r, d, mau, o = {}) => { const e = o.n0 || [0, 1, 0], h = abs(e[1]) > .8 ? [1, 0, 0] : [0, 1, 0], u = chuan(cheo(e, h)), v = cheo(e, u), n = o.chia || 8; m.ong(Array.from({ length: n + 1 }, (_, i) => { const a = i / n * 2 * PI; return at.map((q, k) => q + (u[k] * cos(a) + v[k] * sin(a)) * r); }), d, mau, { canh: 4, n: 1, ho: 'dc', rong: 1, non: .05, ...o }); };
// tre: ống có đốt
const tre = (m, a, b, r, mau, o = {}) => { const L = hypot(...a.map((v, i) => v - b[i])), n = max(2, round(L / (o.dot || 1.5))), P = [], Q = []; for (let i = 0; i <= n; i++) { const t = i / n; P.push(a.map((v, k) => lan(v, b[k], t) + (k === 1 ? (o.vong || 0) * sin(PI * t) : 0))); Q.push(r * (i % 2 ? 1.12 : .94) * (1 - (o.thon || 0) * t)); } m.ong(P, Q, mau, { canh: 5, n: 1, non: .06, ...o }); };
const TRE = ['#d3b67c', '#c5a56b', '#dcc490'], DAY = '#e3cf9f', DAYT = '#a5814f';

// sen
const LA = ['#4f9f6d', '#3f8f63', '#69b077', '#58a566'];
const laNam = (m, x, z, r, mau) => { const n = 9, c = so(mau || chon(LA)), a0 = R() * 6, tam = m.dinh([x, NUOC + .035, z], [0, 1, 0], pha(c, [205, 226, 160], .35), { nhom: 8, bong: .4 }), v1 = [], v2 = []; for (let i = 0; i <= n; i++) { const a = a0 + .22 + i / n * (2 * PI - .44), w = r * (1 + .05 * sin(a * 3 + x)), e = .03 + .022 * sin(a * 5 + z * 3); v1.push(m.dinh([x + cos(a) * w, NUOC + e + .03, z + sin(a) * w], chuan([cos(a) * -.25, 1, sin(a) * -.25]), c, { nhom: 8, bong: .4 })); v2.push(m.dinh([x + cos(a) * w * 1.03, NUOC - .03, z + sin(a) * w * 1.03], chuan([cos(a), .3, sin(a)]), c.map(q => q * .62), { nhom: 8 })); } for (let i = 0; i < n; i++) m.T.push(tam, v1[i + 1], v1[i], v1[i], v1[i + 1], v2[i + 1], v1[i], v2[i + 1], v2[i]); };
const laDung = (m, x, z, h, r, mau) => { const c = so(mau || chon(LA)), n = 9, gx = rr(-.12, .12), gz = rr(-.12, .12), y = NUOC + h, px = x + gx * .8, pz = z + gz * .8; m.ong([[x, NUOC - .1, z], [x + gx * .3, NUOC + h * .5, z + gz * .3], [px, y, pz]], .022, '#7fa564', { canh: 3, n: 1, nhom: 4, rong: 1 }); for (const s of [1, -1]) { const t = m.dinh([px, y + (s > 0 ? .012 : -.005), pz], [0, s, 0], s > 0 ? pha(c, [215, 230, 170], .4) : pha(c, [170, 200, 140], .4), { nhom: 4, bong: .35 }), v = []; for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, w = r * (1 + .1 * sin(a * 3 + x * 5)), e = r * (.24 + .16 * sin(a * 2 + z * 7)); v.push(m.dinh([px + cos(a) * w, y + e + gx * cos(a) * r * 2 + gz * sin(a) * r * 2, pz + sin(a) * w], chuan([-cos(a) * .4 * s, s, -sin(a) * .4 * s]), s > 0 ? c : pha(c, [150, 190, 130], .5), { nhom: 4, bong: .35 })); } for (let i = 0; i < n; i++) s > 0 ? m.T.push(t, v[(i + 1) % n], v[i]) : m.T.push(t, v[i], v[(i + 1) % n]); } };
const hoaSen = (m, x, z, h, r, o = {}) => { const y = NUOC + h; m.ong([[x, NUOC - .1, z], [x + .03, NUOC + h * .5, z], [x, y, z]], .022, '#7fa564', { canh: 3, n: 1, nhom: 4, rong: 1 }); if (o.bup) { m.vom([x, y - r * .2, z], [r * .34, r * 1.0, r * .34], '#e88fa6', { nu: 7, nv: 5, e0: -1.2, nhom: 4, ao: .95 }); return; } for (const [n, e, l, w, c, f] of [[7, .32, 1, .4, '#e98fa6', 0], [6, .8, .95, .4, '#f3adbd', .4], [4, 1.2, .78, .36, '#fbd3da', .1]]) for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + f + rr(-.1, .1); m.la2([x + cos(a) * r * .08, y, z + sin(a) * r * .08], [cos(a) * cos(e), sin(e), sin(a) * cos(e)], r * l, r * w, c, { nhom: 4, ao: .96, it: 1 }); } m.vom([x, y + r * .1, z], [r * .17, r * .2, r * .17], '#e8c65c', { nu: 6, nv: 2, nhom: 4, ao: .9 }); };

// bụi cây đất nặn (cục to mềm) cho đảo gần
const bui = (m, x, y, z, s, c, o = {}) => { const q = [cau([x, y - s * .1, z], [s * .9, s * .8, s * .85])]; for (let i = 0; i < 5; i++) { const a = i * 1.257 + R(), r = s * rr(.42, .56); q.push(cau([x + cos(a) * s * .62, y + rr(-.35, .4) * s, z + sin(a) * s * .58], r)); } m.mieng('goc', c, q, { o: max(.13, s * .19), k: .14 * s, non: .05, sai: .05 * max(s, .8), bong: .06, ...o }); };

// ===== gần =====
if (co('gan')) {
  datHat(70412);
  const m = moi('san_nom_gan');
  m.che.push(hop([0, -.24, .3], [6.5, .24, 4.65], .04));

  m.ghi('trước: viền bè: tre bó hai cây, b');
  // --- viền bè: tre bó hai cây, buộc dây ở góc ---
  for (const z of [-4.56, 5.16]) { tre(m, [-7.0, .075, z], [7.0, .085, z + .03], .1, TRE[0]); tre(m, [-6.7, .05, z + (z < 0 ? -.19 : .19)], [6.75, .045, z + (z < 0 ? -.2 : .2)], .085, TRE[1]); }
  for (const x of [-6.66, 6.66]) { tre(m, [x, .2, -5.0], [x + .02, .2, 5.62], .095, TRE[2]); }
  for (const x of [-6.66, 6.66]) for (const z of [-4.62, 5.22]) { for (const [a, b] of [[.7, .7], [.7, -.7]]) for (const e of [-.05, .05]) vongDay(m, [x + e * b, .12, z + e * a], .215, .036, DAY, { n0: [a, 0, b], chia: 6, canh: 3 }); }
  // súc gỗ và thùng phao đỡ bè
  for (const z of [-3.7, .3, 4.3]) { m.ong([[-6.95, -.4, z], [0, -.42, z], [6.95, -.4, z]], .27, '#a8835c', { canh: 7, n: 1 }); for (const s of [1, -1]) m.ong([[s * 6.9, -.4, z], [s * 7.0, -.4, z]], .2, '#dcbd8c', { canh: 8, n: 1, non: 0 }); }
  m.ong([[-6.4, -.36, 4.98], [0, -.38, 4.98], [6.4, -.36, 4.98]], .21, '#9a754f', { canh: 8, n: 1 });
  const phi = (a, b, c) => { m.ong([a, a.map((v, i) => lan(v, b[i], .12)), a.map((v, i) => lan(v, b[i], .5)), a.map((v, i) => lan(v, b[i], .88)), b], [.21, .26, .27, .26, .21], c, { canh: 9, n: 1, non: .03, bong: .5 }); }; for (const s of [1, -1]) for (const [z, c] of [[-1.75, '#41749c'], [2.35, '#4b80a6']]) phi([s * 5.6, -.4, z], [s * 6.78, -.4, z], c); for (const [x, c] of [[-4.3, '#41749c'], [-.6, '#d99a4e'], [3.4, '#4b80a6']]) phi([x - .65, -.44, 5.3], [x + .65, -.44, 5.3], c);
  // cọc buộc ở bốn góc, hai cọc sau có đèn
  const coc = (x, z, h, d) => { m.ong([[x, -.7, z], [x, h * .5, z], [x + .01, h, z]], [.13, .125, .14], '#8d6a4b', { canh: 8, n: 1 }); m.vom([x, h - .02, z], [.15, .06, .15], '#c9a676', { nu: 8, nv: 2 }); for (const y of [.18, .27]) vongDay(m, [x, y, z], .14, .045, DAY, { chia: 7 }); if (d) den(m, x, h + .02, z, { s: .95 }); }; coc(6.2, -4.86, .52, 1); coc(-6.2, -4.86, .52, 1); coc(-6.95, 5.0, .45, 1); coc(6.98, 4.7, .45, 0);

  m.ghi('trước: bè con bên phải: thúng cha');
  // --- bè con bên phải: thúng chai úp, giỏ cá, lờ ---
  { const [x, z] = BE2, o = { nhom: 3, so: 4 }; for (let i = 0; i < 6; i++) { const px = x - 1.42 + i * .57; m.gach([px, -.2, z + rr(-.05, .05)], [.265, .055, 1.45 + rr(-.08, .1)], chon(['#c4a57c', '#b99a70', '#cdb088']), { bo: .035, non: .012, ...o }); } for (const s of [-1, 1]) { m.ong([[x - 1.85, -.36, z + s * 1.0], [x + 1.85, -.36, z + s * 1.0]], .2, '#9a754f', { canh: 7, n: 1, ...o }); m.ong([[x - 1.84, -.36, z + s], [x - 1.9, -.36, z + s]], .14, '#dcbd8c', { canh: 7, n: 1, non: 0, ...o }); }
    // thúng chai úp: đan nan, trát dầu rái
    const [tx, tz] = [x - .35, z - .35], nan = (a, y, j) => .012 * ((round(a / (2 * PI) * 22) + j) % 2 ? 1 : -1); m.tron([tx, -.16, tz], [[.98, .0], [1.03, .07, '#c79c60'], [1.02, .13, '#c79c60'], [.95, .16], [.89, .27], [.76, .39], [.57, .49], [.33, .555], [.02, .58]], '#84603f', { nu: 22, khia: nan, soc: '#6d4c34', bong: .3, ...o }); m.che.push(cau([tx, -.16, tz], [.98, .56, .98])); vongDay(m, [tx, .12, tz], .93, .03, '#d6b176', { chia: 14, ...o });
    // giỏ cá và lờ tre
    m.tron([x + 1.0, -.15, z - .95], [[.2, 0], [.27, .12], [.29, .28], [.22, .42], [.17, .5], [.21, .56], [.17, .54], [.12, .4]], '#c9a568', { nu: 12, soc: '#a37f4a', bong: .1, ...o }); m.ong([[x + .75, .0, z + .62], [x + .98, .03, z + .3], [x + 1.18, .02, z + .02], [x + 1.36, .0, z - .24]], [.11, .19, .17, .05], '#bd9a5e', { canh: 8, n: 2, ...o }); for (const t of [.25, .5, .75]) vongDay(m, [x + lan(.75, 1.36, t), .02, z + lan(.62, -.24, t)], .2 - t * .04, .018, '#8a683d', { n0: chuan([.61, 0, -.86]), ...o });
    // dây nối bè con với bè lớn, tấm ván cầu
    m.gach([7.02, .0, -2.2], [.62, .035, .24], '#c9ab7e', { xoay: [0, 4, -11], bo: .025 }); m.ong([[6.7, .22, -3.7], [7.0, .02, -3.68], [7.35, -.12, -3.6]], .03, DAY, { canh: 4, n: 2 }); }

  m.ghi('trước: thuyền buồm nâu đỏ');
  // --- thuyền buồm nâu đỏ ---
  { const o = { nhom: 3, so: 0 }, T = truc(THUYEN.at, THUYEN.h), g = than(m, T, 2.35, .78, .62, .3, '#8a5636', { ...o, vach: '#3f6690', be: '#d8a869', long: '#b08457' });
    for (const x of [-1.55, -.9, .95, 1.6]) { const w = g.be(x / 2.35) - .06; m.ong([T(x, g.dinh(x / 2.35) - .1, -w), T(x, g.dinh(x / 2.35) - .1, w)], .055, '#c79a62', { canh: 5, n: 1, ...o }); }
    m.mat(5, 2, (u, v) => [T(lan(-1.95, -1.0, u), .5 + .1 * (1 - u), lan(-.36, .36, v) * (.55 + .45 * u)), so('#c9a06a'), [0, 1, 0]], { ...o, dao: true });
    // mui khum đan nan
    m.mat(10, 5, (u, v, i, j) => { const a = PI * u, x = lan(.45, 1.55, v); return [T(x, .5 + .62 * sin(a), .66 * cos(a)), (i + j) % 2 ? so('#c8a466') : so('#ad8850')]; }, { ...o, dao: true }); m.mat(10, 1, (u, v) => { const a = PI * u; return [T(lan(.47, 1.53, v), .48 + .58 * sin(a), .62 * cos(a)), so('#6b4c36')]; }, { ...o, ao: .5 }); m.che.push(cau(T(1, .5, 0), [.6, .6, .6])); for (const x of [.45, 1.0, 1.55]) m.ong(Array.from({ length: 7 }, (_, i) => T(x, .52 + .63 * sin(i / 6 * PI), .67 * cos(i / 6 * PI))), .035, '#8a6540', { canh: 4, n: 1, ...o });
    // cột và hai cánh buồm
    const o6 = { nhom: 6, so: 0 }; m.ong([T(-.12, .1, 0), T(-.1, 2.6, 0), T(-.06, 4.7, 0)], [.075, .06, .035], '#7a5338', { canh: 6, n: 1, ...o }); m.ong([T(-1.2, .3, 0), T(-1.28, 2.2, 0), T(-1.34, 3.55, 0)], [.06, .05, .03], '#7a5338', { canh: 6, n: 1, ...o });
    buom(m, T, -.02, 1.32, 4.5, 1.75, 1, '#ad4a31', { ...o6, dam: '#963c2a' }); buom(m, T, -.24, 1.05, 3.9, .98, -1, '#9c402c', { ...o6, dam: '#883628', nu: 10, nep: [.28, .56], mauNep: '#e0a87c' }); buom(m, T, -1.36, .98, 3.3, .85, -1, '#ad4a31', { ...o6, dam: '#963c2a', nu: 10, nep: [.3, .6] });
    const goc = -THUYEN.h * 180 / PI; for (const [x, y, w, h] of [[.6, 2.6, .55, 1.1], [-.6, 2.2, .3, .95], [-1.65, 1.95, .26, .8]]) m.che.push(hop(T(x, y, .15), [w, h, .06], .03, { xoay: [0, goc, 0] })); m.ong([T(-.06, 4.66, 0), T(-1.34, 3.5, 0), T(-2.4, .75, 0)], .014, '#7a5a40', { canh: 3, n: 1, rong: 1, ...o }); m.ong([T(-.06, 4.66, 0), T(2.2, .7, 0)], .014, '#7a5a40', { canh: 3, n: 1, rong: 1, ...o });
    // cờ đuôi nheo, mắt thuyền, đèn
    m.la2(T(-.05, 4.66, 0), [.857, -.12, .515], .55, .13, '#e6b04c', o6); for (const k of [1, -1]) { const s = -.74, w = g.be(s), e = [T(-1.72, .36, k * (w + .02))]; const n = chuan(T(-.35, 0, k * 1).map((v, i) => v - T(0, 0, 0)[i])); const dia = (r, c, d) => { const u = chuan(cheo([0, 1, 0], n)), v = cheo(n, u), p = e[0].map((q, i) => q + n[i] * d), t = m.dinh(p.map((q, i) => q + n[i] * .03), n, so(c), { ...o, bong: .5 }), id = []; for (let i = 0; i < 9; i++) { const a = i / 9 * 2 * PI; id.push(m.dinh(p.map((q, j) => q + (u[j] * cos(a) * 1.35 + v[j] * sin(a)) * r), chuan(n.map((q, j) => q + (u[j] * cos(a) + v[j] * sin(a)) * .7)), so(c), { ...o, bong: .5 })); } for (let i = 0; i < 9; i++) m.T.push(t, id[i], id[(i + 1) % 9]); }; dia(.13, '#f3ead2', .02); dia(.065, '#2c2a33', .045); }
    { const p = T(-2.0, .72, 0); m.ong([p, [p[0], p[1] + .38, p[2]]], .03, '#7a5338', { canh: 5, n: 1, ...o }); den(m, p[0], p[1] + .38, p[2], o); }
    m.ong([T(-2.3, .72, 0), [6.75, -.05, -5.9], [6.3, .3, -4.95]], .026, DAY, { canh: 4, n: 3, rong: 1 }); VAT.push([THUYEN.at[0], THUYEN.at[2], 1.8, 4.4]); }

  m.ghi('trước: vó cất: cần tre, bốn gọng ');
  // --- vó cất: cần tre, bốn gọng cong, lưới võng ---
  { const [x, z] = VO, J = [x, 3.75, z], c = TRE[1]; tre(m, [2.0, -.7, -5.05], [x + .06, 4.35, z - .2], .1, TRE[0], { thon: .4, vong: .12 }); tre(m, [.9, -.7, -5.3], [2.72, 2.3, -6.4], .075, TRE[2], { thon: .2 }); tre(m, [3.3, -.7, -5.3], [2.62, 2.3, -6.4], .075, TRE[2], { thon: .2 }); for (const y of [2.12, 2.2, 2.28]) vongDay(m, [2.68, y, -6.36], .15, .028, DAY); vongDay(m, [x, 3.8, z], .1, .045, DAY); vongDay(m, [x, 3.68, z], .1, .045, DAY);
    const w = 1.75, y1 = 1.05, V = (u, v) => [x + (u * 2 - 1) * w, y1 - .92 * (1 - Math.pow(abs(u * 2 - 1), 2.2)) * (1 - Math.pow(abs(v * 2 - 1), 2.2)) - .16 * (1 - Math.pow(max(abs(u * 2 - 1), abs(v * 2 - 1)), 2)), z + (v * 2 - 1) * w]; for (const a of [-1, 1]) for (const b of [-1, 1]) m.ong([J, [x + a * .75, 3.55, z + b * .75], [x + a * 1.42, 2.6, z + b * 1.42], [x + a * w, y1, z + b * w]], [.055, .05, .04, .025], c, { canh: 4, n: 2 });
    for (let k = 0; k <= 8; k++) { const t = k / 8, bien = k % 8 === 0; for (const d of [0, 1]) m.ong([0, .14, .32, .5, .68, .86, 1].map(s => d ? V(s, t) : V(t, s)), bien ? .026 : .015, bien ? '#e6d3a3' : '#f0e4c0', { canh: 3, n: 1, rong: 1, ao: .95, ho: 'dc' }); } VAT.push([x, z, 1.9, 4.2]); }

  m.ghi('trước: giàn lưới phơi ở mép sau b');
  // --- giàn lưới phơi ở mép sau bên trái ---
  { const Z = -5.35, X = [-6.0, -4.2, -2.4]; for (const x of X) { tre(m, [x, -.7, Z], [x + rr(-.05, .05), 2.38, Z], .06, chon(TRE), { thon: .15 }); m.ong([[x, 1.1, Z + .02], [x + .02, .2, Z + .55]], .04, TRE[1], { canh: 5, n: 1 }); } tre(m, [-6.35, 2.26, Z], [-2.05, 2.28, Z], .045, TRE[2]);
    const o = { nhom: 7, canh: 3, n: 1, rong: 1, ao: .92, ho: 'dc' }, L = (u, v) => [lan(-5.95, -2.45, u) + .1 * sin(v * 5 + u * 3), 2.24 - v * 1.75 - .16 * sin(PI * ((u * 2) % 1)) * (1 - v * .5), Z + .05 + .22 * sin(u * 17) * v * (1 - v * .3)]; for (let k = 0; k <= 13; k++) m.ong([0, .25, .5, .75, 1].map(v => L(k / 13, v)), .014, '#b9805a', o); for (let k = 0; k <= 6; k++) m.ong(Array.from({ length: 12 }, (_, i) => L(i / 11, k / 6)), k % 6 ? .014 : .028, k % 6 ? '#b9805a' : '#e8d3a0', o); for (let i = 0; i < 9; i++) { const p = L((i + .5) / 9, 1); m.vom([p[0], p[1] - .05, p[2]], [.07, .06, .07], chon(['#e7c15c', '#f0e6cc', '#d9763f']), { nu: 6, nv: 3, e0: -1.3, nhom: 7, ao: .95 }); } VAT.push([-4.2, Z, 1.9, 2.4]); }

  m.ghi('trước: nhà bè mái rạ');
  // --- nhà bè mái rạ ---
  { const [x, z] = NHA, o = { nhom: 3, so: 3 }; for (let i = 0; i < 8; i++) m.gach([x - 2.35 + i * .67, -.13, z + .1], [.32, .06, 1.95 + rr(-.1, .1)], chon(['#b8976c', '#c4a57c', '#ab8a60']), { bo: .035, non: .012, an: 'd', ...o }); m.gach([x, -.36, z + 1.75], [2.5, .16, .16], '#8d6a4b', { bo: .07, ...o }); for (const s of [-1.7, 0, 1.7]) m.ong([[x + s - .5, -.4, z + 2.05], [x + s + .5, -.4, z + 2.05]], .24, s ? '#41749c' : '#d99a4e', { canh: 9, n: 1, bong: .5, ...o });
    m.gach([x - .25, .58, z - .35], [1.45, .68, .95], '#cfae78', { bo: .06, an: 'd', ...o }); m.gach([x + .35, .5, z + .62], [.34, .56, .04], '#5a4038', { bo: .03, an: 'd', ...o }); { const b0 = m.V.length; m.gach([x - .95, .74, z + .62], [.34, .24, .04], '#7d563a', { bo: .03, ...o }); for (let i = b0; i < m.V.length; i++) m.V[i][11] = .8; } m.gach([x - .95, 1.06, z + .8], [.4, .025, .2], '#b9945c', { bo: .02, xoay: [28, 0, 0], ...o }); for (let i = 0; i < 7; i++) m.ong([[x - 1.68 + i * .24 + (i > 2 ? .92 : 0), .0, z + .62], [x - 1.68 + i * .24 + (i > 2 ? .92 : 0), 1.2, z + .62]], .025, '#a9854f', { canh: 4, n: 1, rong: 1, ...o });
    for (const s of [-1, 1]) { m.ong([[x + s * 1.85, -.1, z + 1.35], [x + s * 1.85, 1.36, z + 1.3]], .06, '#8d6a4b', { canh: 6, n: 1, ...o }); }
    // mái: ba lớp rạ mỗi bên
    const y0 = 1.22, H = 1.4, a = 2.3, b = 1.75, RA = ['#c9a878', '#b99767', '#d6b88a']; for (const s of [1, -1]) for (let j = 0; j < 3; j++) { const c0 = so(RA[j]), le = Array.from({ length: 19 }, () => rr(-.05, .06)), f = (u, v, i, k) => { const q = [max(j / 3 - .02, 0), (j + 1) / 3 + le[i] * .7, (j + 1) / 3 + le[i] * .7 - .01][k], px = (u * 2 - 1) * (a + .1 * q) * s, h = [0, .1, 0][k] + .05; return [[x + px, y0 + H * (1 - q) + h + .06 * q * q * abs(u * 2 - 1), z - .1 + s * (b * q + (k === 1 ? .04 : 0))], k === 2 ? c0.map(v => v * .6) : pha(c0, so('#a07f56'), i % 3 === 0 ? .35 : (i % 2) * .12), k === 2 ? chuan([0, -.3, s]) : chuan([rr(-.12, .12), .78, s * .62])]; }; m.mat(18, 2, f, { ...o, dao: true, bong: .03 }); }
    for (const s of [1, -1]) { m.mat(6, 1, (u, v) => [[x + (u * 2 - 1) * a * s, y0 + H * (1 - v) - .02, z - .1 + s * b * v], so('#75583f'), chuan([0, -.7, s * .3])], { ...o, ao: .55 }); m.mat(1, 1, (u, v) => { const zz = lan(-1.0, 1.0, u) * (1 - v * .96); return [[x - .25 + s * 1.44, 1.2 + v * 1.05, z - .3 + zz], so('#c0a06c'), [s, 0, 0]]; }, { ...o, dao: s < 0 }); } m.ong([-1, -.5, 0, .5, 1].map(u => [x + u * (a + .08), y0 + H + .1 - .05 * abs(u), z - .1]), .13, '#b3955c', { canh: 6, n: 2, ...o }); for (const u of [-.8, -.27, .27, .8]) m.ong([[x + u * a, y0 + H - .22, z + .28], [x + u * a, y0 + H + .24, z - .1], [x + u * a, y0 + H - .22, z - .48]], .035, '#8a683d', { canh: 4, n: 1, ...o });
    m.che.push(hop([x, 1.75, z - .1], [2.2, .3, 1.3], .2)); den(m, x + 1.35, .92, z + 1.42, { s: 1.15, ...o }); m.ong([[x + 1.35, 1.36, z + 1.42], [x + 1.35, 1.62, z + 1.3]], .014, '#7a5a40', { canh: 3, n: 1, ...o }); VAT.push([x, z, 2.5, 2.8]);
    // cầu ván từ bè lớn sang nhà bè
    for (let i = 0; i < 3; i++) m.gach([-1.0 + rr(-.02, .02), -.09, -5.25 - i * 1.16], [.36, .045, .57], chon(['#c4a57c', '#b99a70', '#cdb088']), { bo: .03, xoay: [rr(-1.5, 1.5), rr(-3, 3), 0] }); for (const zz of [-5.8, -7.1]) for (const s of [-1, 1]) m.ong([[-1 + s * .42, -.8, zz], [-1 + s * .4, .1, zz]], .06, '#8d6a4b', { canh: 6, n: 1 }); }

  m.ghi('trước: đảo đá gần: đá xám ngọc, c');
  // --- đảo đá gần: đá xám ngọc, chân lõm vì sóng, cây bám từng cụm ---
  const dao = (x, z, s, cot, cay, o = {}) => { const E = cot.map(([a, b, r, h]) => cau([x + a * s, h * s * .32, z + b * s], [r * s, h * s * .7, r * s * .94]));
    m.mieng('goc', '#93a497', [...E, ...cot.slice(0, 3).map(([a, b, r]) => khoet(day(Array.from({ length: 9 }, (_, k) => { const g = k / 8 * 2 * PI; return [x + a * s + cos(g) * r * s * 1.02, -.28, z + b * s + sin(g) * r * s * .96]; }), .2, { n: 1 }))), ...Array.from({ length: o.ranh || 11 }, (_, i) => { const g = i * 2.4, c = cot[i % cot.length], r = c[2] * s; return khoet(que([x + c[0] * s + cos(g) * r * 1.02, .2, z + c[1] * s + sin(g) * r], [x + c[0] * s + cos(g) * r * .8, c[3] * s * .8, z + c[1] * s + sin(g) * r * .76], .2 * s, .1 * s)); })], { o: .3, k: .26 * s, non: .12, sai: .1, bong: .1 });
    // lớp cây xanh: tấm đất dẹt đắp phủ lên ngọn, mép rủ xuống không đều
    m.mieng('goc', o.la || '#438a74', E.map((e, i) => { const y0 = cot[i][3] * s * (i ? .5 : .56), hi = [...e.hi].map(v => v + .3), lo = [e.lo[0] - .3, y0 - 1.3 * s, e.lo[2] - .3]; return tuy((X, Y, Z) => max(e.d(X, Y, Z) - .13, (y0 - Y + 1.5 * s * nhieu(X * 1.25 / s + i * 9, 2, Z * 1.25 / s) + .5 * s * nhieu(X * 3.1, Y, Z * 3.1)) * .55), lo, hi); }), { o: .28, k: .12, non: .09, sai: .095, bong: .06 });
    cay.forEach(([a, b, h, r], i) => bui(m, x + a * s * .72, h * s * .96, z + b * s * .72, r * s, ['#5da078', '#7ab274', '#4f967c', '#6caa78'][i % 4])); PHAN.push([x, cot[0][3] * s * .5, z, cot[0][2] * s * 1.25, 82, 138, 118]); };
  dao(14.8, -9.6, 1.0, [[0, 0, 2.0, 6.2], [1.7, .5, 1.5, 4.0], [-1.6, .9, 1.25, 2.9]], [[.2, .3, 6.1, 1.0], [-.8, 1.3, 4.6, .62], [1.5, 1.2, 3.95, .75], [-1.7, 1.4, 2.8, .6]]);
  dao(-14.6, -11.6, 1.05, [[0, 0, 2.2, 6.8], [-1.9, 1.2, 1.5, 4.2], [1.9, .7, 1.2, 3.0]], [[.3, .4, 6.6, 1.05], [.9, 1.5, 5.0, .7], [-1.8, 1.9, 4.0, .75], [2.1, 1.0, 2.9, .6]]);
  dao(17.6, -1.6, .62, [[0, 0, 1.6, 4.4], [.2, 1.7, 1.1, 2.4]], [[-.2, .2, 4.3, .85], [0, 2.1, 2.3, .55]], { ranh: 6 });
  dao(-13.4, -5.9, .62, [[0, 0, 1.5, 2.7], [1.5, .3, 1.1, 1.5], [-1.3, .5, .9, 1.1]], [[-.3, .3, 2.6, .7]], { ranh: 6 });

  m.ghi('trước: sen');
  // --- sen ---
  const dam = (x, z, a, b, nam, dung, hoa) => { for (let i = 0; i < nam; i++) { const g = i * 2.4, q = sqrt((i + .5) / nam); laNam(m, x + cos(g) * a * q, z + sin(g) * b * q, rr(.34, .72)); } for (let i = 0; i < dung; i++) { const g = i * 2.4 + 1, q = sqrt((i + .4) / dung) * .85; laDung(m, x + cos(g) * a * q, z + sin(g) * b * q, rr(.5, 1.0), rr(.3, .46)); } for (const [u, v, h, r, bup] of hoa) hoaSen(m, x + u, z + v, h, r, { bup }); };
  dam(10.2, 1.9, 2.4, 2.3, 17, 10, [[-1.2, -.6, 1.05, .36], [.3, .7, 1.15, .42], [-.4, 1.7, .95, .34], [1.3, -.9, 1.05, .36, 1], [-1.6, .9, .9, .3, 1]]);
  dam(-9.6, 2.6, 1.9, 2.2, 12, 6, [[.6, -.7, 1.0, .38], [-.6, .7, 1.1, .4], [.8, 1.1, .9, .3, 1]]);
  dam(-8.9, -6.6, 1.5, 1.2, 8, 5, [[.1, .3, 1.1, .4], [-.9, -.3, .95, .3, 1]]);

  PHAN.push([...truc(THUYEN.at, THUYEN.h)(.55, 2.7, 0), 1.25, 176, 66, 40], [...truc(THUYEN.at, THUYEN.h)(-1.3, 2.1, 0), .95, 170, 62, 38], [NHA[0], 1.3, NHA[1], 1.7, 160, 130, 84]);
  // bản đồ mặt nước quanh bè: đỏ = cách bờ, lục = nắng và chỗ hở (sát vật thì tối)
  { const n = 96, nua = 20, x0 = 1, z0 = -3, B = Buffer.alloc(n * n * 2, 255), L = [...m.mieng_, ...m.che].filter(s => s.lo[1] < -.3); for (let j = 1; j < n - 1; j++) for (let i = 1; i < n - 1; i++) { const x = x0 + ((i + .5) / n * 2 - 1) * nua, z = z0 + ((j + .5) / n * 2 - 1) * nua, k = (i + j * n) * 2; let d = 4; for (const s of L) { const b = hypot(max(s.lo[0] - x, 0, x - s.hi[0]), max(s.lo[1] - NUOC, 0), max(s.lo[2] - z, 0, z - s.hi[2])); if (b < d) d = min(d, s.d(x, NUOC, z)); } const v = max(abs(x - x0), abs(z - z0)) / nua, ra = tron01(.85, .98, v); B[k] = round(kep(lan(d / 4, 1, ra), 0, 1) * 255); B[k + 1] = d > -.4 ? round(lan((.45 + .55 * m.nang(x, NUOC + .02, z)) * lan(.6, 1, m.toiXa(x, NUOC, z, 0, 1, 0)), 1, ra) * 255) : 80; }
    m.diem = { neo: NEO, den: DEN.map(d => d.map(v => +v.toFixed(3))), vat: VAT, phan: PHAN.map(d => d.map(v => +v.toFixed(2))), ban: { n, nua, x: x0, z: z0, v: B.toString('base64') } }; }
  await nuong(m);
}

// ===== lặt vặt: máy yếu thì bỏ =====
if (co('phu')) {
  datHat(3391);
  const m = moi('san_nom_phu');
  // thúng chai nổi có mái chèo
  { const [x, z] = THUNG, o = { nhom: 3, so: 1 }, nan = (a, y, j) => .012 * ((round(a / (2 * PI) * 20) + j) % 2 ? 1 : -1); m.tron([x, NUOC, z], [[.7, -.12], [.92, .08], [1.0, .26], [1.04, .34, '#d2a868'], [.98, .4, '#d2a868'], [.92, .32, '#d2a868'], [.84, .12], [.6, .0], [.02, -.03]], '#a07a4c', { nu: 20, khia: nan, soc: '#84603a', bong: .2, ...o }); m.che.push(cau([x, NUOC, z], [.95, .2, .95])); m.gach([x, NUOC + .24, z], [.86, .03, .13], '#c9a676', { bo: .02, xoay: [0, 30, 0], ...o }); const p = [x - .9, NUOC + .52, z + .9], q = [x + .5, NUOC + .42, z - .7]; m.ong([p, q], .03, '#8d6a4b', { canh: 5, n: 1, ...o }); m.la2(p, [p[0] - q[0], -.25, p[2] - q[2]], .55, .12, '#a9835a', o); }
  // dây phao lưới, phao cờ, bó phao tre bên phải
  { const P = [[7.5, 5.7], [8.7, 6.35], [10.3, 6.2], [11.8, 5.3], [13.0, 3.9], [13.6, 2.2]], day_ = []; for (let i = 0; i < 16; i++) { const t = i / 15 * (P.length - 1), a = min(floor(t), P.length - 2), f = t - a; day_.push([lan(P[a][0], P[a + 1][0], f), lan(P[a][1], P[a + 1][1], f)]); } day_.forEach(([x, z], i) => m.vom([x, NUOC - .01, z], [.11, .1, .11], i % 4 === 0 ? '#d9763f' : '#f0e2bf', { nu: 7, nv: 3, nhom: 8, ao: .95, bong: .4 })); m.ong(day_.map(([x, z]) => [x, NUOC + .015, z]), .016, '#e3cf9f', { canh: 3, n: 1, nhom: 8, rong: 1, ao: .9 }); }
  const phaoCo = (x, z, c, h = 1.25) => { m.vom([x, NUOC, z], [.2, .17, .2], '#d99a4e', { nu: 8, nv: 3, nhom: 4, bong: .4, ao: .95 }); m.ong([[x, NUOC, z], [x + .02, NUOC + h, z]], .022, '#b08a5a', { canh: 4, n: 1, nhom: 4, rong: 1 }); m.la2([x + .02, NUOC + h - .13, z], [.9, -.08, .35], .42, .13, c, { nhom: 4 }); };
  phaoCo(8.8, 7.0, '#b04a34'); phaoCo(-8.4, 7.6, '#e0a94e'); phaoCo(-11.8, -4.2, '#b04a34', 1.3);
  const phaoTre = (x, z, a, l) => { const c = cos(a), n = sin(a); for (const [k, y] of [[-.13, 0], [.13, 0], [0, .12]]) tre(m, [x - c * l - n * k, NUOC + .02 + y, z - n * l + c * k], [x + c * l - n * k, NUOC + .02 + y, z + n * l + c * k], .09, chon(TRE), { nhom: 8, dot: .8 }); for (const e of [-.55, .55]) vongDay(m, [x + c * l * e, NUOC + .06, z + n * l * e], .24, .035, DAYT, { n0: [c, 0, n], chia: 7, canh: 3, nhom: 8 }); }; phaoTre(8.5, 4.35, .5, 1.0); phaoTre(-8.7, -.2, -1.1, .9); phaoTre(-2.6, 8.4, .25, 1.1);
  // thuyền nan nhỏ phía trước, sen thưa
  { const o = { nhom: 3, so: 2 }, T = truc(XUONG.at, XUONG.h), g = than(m, T, 1.55, .5, .42, .16, '#a87f50', { ...o, nu: 10, vach: '#c39a62', be: '#d8b67c', long: '#8d6a45' }); for (const x of [-.7, .6]) m.ong([T(x, g.dinh(x / 1.55) - .06, -g.be(x / 1.55) + .05), T(x, g.dinh(x / 1.55) - .06, g.be(x / 1.55) - .05)], .05, '#c9a676', { canh: 4, n: 1, ...o }); m.tron(T(.1, .06, .05), [[.17, 0], [.23, .12], [.2, .26], [.22, .3], [.16, .28]], '#c9a568', { nu: 9, soc: '#a37f4a', ...o }); m.ong([T(-1.3, .5, -.42), T(1.2, .42, .3)], .025, '#8d6a4b', { canh: 4, n: 1, ...o }); m.la2(T(-1.2, .5, -.4), [T(-1.3, 0, -.42)[0] - T(1.2, 0, .3)[0], .1, T(-1.3, 0, -.42)[2] - T(1.2, 0, .3)[2]], .5, .11, '#b08a5a', o); }
  for (const [x, z, n] of [[-4.6, 9.2, 5], [7.0, 9.4, 4], [-10.6, 8.2, 4], [12.6, -.9, 4], [-6.6, -7.9, 3]]) for (let i = 0; i < n; i++) laNam(m, x + rr(-1.2, 1.2), z + rr(-.8, .8), rr(.26, .5)); hoaSen(m, -4.9, 9.0, .5, .3); hoaSen(m, 12.7, -.7, .9, .34);
  // đồ trên mép bè: cuộn dây chão, giỏ, vỏ ốc; cá khô phơi dây cạnh vó
  for (const [x, z, n] of [[-5.75, -4.02, 3], [5.95, 4.35, 2]]) for (let i = 0; i < n; i++) vongDay(m, [x + rr(-.02, .02), .05 + i * .075, z], .24 - i * .035, .045, i % 2 ? '#d8c08a' : DAY, { chia: 10, ao: .8 });
  m.tron([-5.95, 0, 4.35], [[.2, 0], [.27, .1], [.29, .24], [.22, .36], [.25, .42], [.2, .4], [.16, .28]], '#c9a568', { nu: 11, soc: '#a37f4a', bong: .1 });
  tre(m, [4.6, -.7, -5.3], [4.62, 1.75, -5.3], .05, TRE[1]); tre(m, [6.0, -.7, -5.5], [6.0, 1.7, -5.5], .05, TRE[0]); m.ong([[4.62, 1.6, -5.3], [5.3, 1.48, -5.4], [6.0, 1.58, -5.5]], .014, DAY, { canh: 3, n: 2, rong: 1 }); for (let i = 0; i < 6; i++) { const t = (i + .6) / 6.2, x = lan(4.62, 6, t), z = lan(-5.3, -5.5, t), y = 1.6 - .42 * t * (1 - t); m.la2([x, y + .02, z], [rr(-.08, .08), -1, .05], .36, .1, chon(['#d9b48c', '#c99c78', '#e2c49c']), { nhom: 7 }); m.la2([x, y - .3, z], [.05, -1, .02], .14, .08, '#b98a68', { nhom: 7, it: 1 }); }
  // chim bói cá xanh đậu đầu cọc
  { const x = -7.75, z = -4.95, y = .82; m.ong([[x, -.8, z], [x + .04, y, z]], .06, '#8d6a4b', { canh: 6, n: 1 }); m.vom([x + .04, y + .15, z], [.1, .15, .1], '#2f8fa0', { nu: 7, nv: 5, e0: -1.3, ao: .95 }); m.vom([x + .08, y + .13, z + .05], [.08, .11, .07], '#e08a4a', { nu: 6, nv: 4, e0: -1.2, ao: .95 }); m.vom([x + .06, y + .34, z + .02], [.085, .08, .085], '#2f8fa0', { nu: 7, nv: 4, e0: -1.2, ao: .95 }); m.ong([[x + .12, y + .34, z + .04], [x + .34, y + .31, z + .12]], [.03, .008], '#3a3038', { canh: 4, n: 1 }); m.la2([x, y + .06, z - .02], [-.5, -1, -.2], .2, .05, '#25788c'); }
  // cò trắng bay vòng
  for (let i = 0; i < 3; i++) { const o = { nhom: 5, so: i, it: 1 }; m.ong([[0, 0, -.32], [0, .03, 0], [0, .02, .24], [0, .1, .42], [0, .13, .56]], [.03, .1, .07, .035, .045], '#fbf4e4', { canh: 5, n: 1, rong: 1, nhom: 5, so: i }); m.ong([[0, .13, .58], [0, .1, .8]], [.022, .006], '#e29a45', { canh: 3, n: 1, rong: 1, nhom: 5, so: i }); m.ong([[0, -.01, -.3], [0, -.03, -.62]], .014, '#4a4048', { canh: 3, n: 1, rong: 1, nhom: 5, so: i }); for (const k of [1, -1]) { m.la2([k * .04, .04, .04], [k, .04, -.06], .52, .16, '#fffaf0', o); m.la2([k * .46, .05, .02], [k, .02, -.3], .5, .12, '#efe6d6', o); } }
  await nuong(m);
}

// ===== xa: đảo đá lớp lớp, thuyền buồm xa =====
if (co('xa')) {
  datHat(88123);
  const m = moi('san_nom_xa', { khongToi: 1 });
  const DA_ = ['#93a99b', '#8aa396', '#9cae9e'], XANH = ['#3f8577', '#4b9179', '#5d9f7c', '#377a6d'];
  const dao = (g, d, r, h, o = {}) => { const a = g * PI / 180, x = sin(a) * d, z = -cos(a) * d, hu = atan2(-z, -x), sd = R() * 90, c1 = so(chon(DA_)), c2 = so(chon(XANH)), nu = o.nu || 10, nv = o.nv || 6, lx = rr(-.22, .22) * r, tx = -sin(hu), tz = cos(hu), than = (px, pz, R_, H_, s2) => m.mat(nu, nv, (u, v) => { const e = hu + 1.75 * (u * 2 - 1), q = v, pr = sqrt(max(1 - Math.pow(q, 3.1), 0)) * (q < .06 ? .9 : 1.02 - .1 * q), nn = nhieu(cos(e) * 2.6 + s2, q * 1.3, sin(e) * 2.6) * .3 + nhieu(cos(e) * 6 + s2, q * 2.5, sin(e) * 6) * .1, w = R_ * pr * (1 + nn), n0 = nhieu(cos(e) * 2 + s2, q * 3.5, sin(e) * 2 + 7), xanh = tron01(-.05, .1, n0 + (q - .42) * 1.1); return [[px + cos(e) * w * (1 + .05 * xanh) + tx * lx * q * q, -.7 + H_ * q * (1 + .05 * nn), pz + sin(e) * w * (1 + .05 * xanh) + tz * lx * q * q], pha(pha(c1, c1.map(v => v * .72), tron01(.1, 0, q)), c2, xanh)]; }, { dao: true, ao: 1 });
    than(x, z, r, h, sd); const vai = o.vai == null ? 1 + floor(R() * 2) : o.vai; for (let i = 0; i < vai; i++) { const s = i ? -1 : chon([-1, 1]), k = rr(.75, 1.05) * r * s, q = rr(.42, .68); than(x + tx * k + cos(hu) * r * .2, z + tz * k + sin(hu) * r * .2, r * rr(.5, .68), h * q, sd + i * 9 + 3); }
    // cụm cây trên đỉnh và lưng chừng
    for (let i = 0; i < (o.cay == null ? 2 : o.cay); i++) { const e = hu + rr(-1, 1), q = i ? .8 : .95, w = r * sqrt(max(1 - Math.pow(q, 3.1), 0)) * .55, s = r * rr(.42, .52); m.vom([x + cos(e) * w + tx * lx * q * q, -.7 + h * q - s * .45, z + sin(e) * w + tz * lx * q * q], [s, s * .7, s], chon(['#4f9a76', '#68aa78', '#3f8a72']), { nu: 6, nv: 3, g0: hu - 1.8, g1: hu + 1.8, e0: -.35, non: .3, toi: .92 }); }
    // bọt sóng quanh chân đảo
    if (o.bot !== 0) m.mat(12, 1, (u, v) => { const e = hu + 1.7 * (u * 2 - 1), w = r * (1.0 + v * .1 + .03 * sin(u * 31)) * (1 + nhieu(cos(e) * 2.6 + sd, 0, sin(e) * 2.6) * .2); return [[x + cos(e) * w, -.46, z + sin(e) * w], so(v ? '#a9d8c4' : '#eef6e0'), [0, 1, 0]]; }, { dao: true }); };
  for (const [g, d, r, h] of [[-128, 34, 5.5, 9], [-104, 40, 7, 11], [-80, 30, 4.6, 8.5], [-62, 44, 7.5, 12], [-37, 36, 5.6, 10], [-15, 27, 3.6, 7.6], [2, 44, 8, 11.5], [20, 32, 4.6, 9.5], [56, 34, 5.2, 9], [70, 46, 8, 13], [88, 31, 4.6, 8], [106, 42, 7, 11], [126, 33, 5.4, 9]]) dao(g, d, r, h);
  for (let g = -138, i = 0; g < 142; i++) { const r = rr(9, 14), gan41 = abs(g - 41) < 9; if (!gan41 && R() > .08) dao(g, rr(72, 92), r, rr(13, 21), { nu: 9, nv: 5, cay: 0, vai: 0, bot: 0 }); g += r * rr(.95, 1.35); }
  // thuyền buồm xa trôi chậm
  const thuyen = (g, d, s, i) => { const a = g * PI / 180, T0 = truc([sin(a) * d, NUOC, -cos(a) * d], a + rr(-.5, .5)), T = (x, y, z) => T0(x * s, y * s, z * s), o = { nhom: 3, so: i }; m.mat(8, 5, (u, v) => { const q = u * 2 - 1, b = .62 * Math.pow(max(1 - Math.pow(abs(q), 2.6), 0), .6) + .04, f = PI * v; return [T(q * 2.1, .55 + .25 * q * q - (.6 + .25 * q * q) * Math.pow(sin(f), .6), b * cos(f)), so('#7a4a2f')]; }, { ...o, dao: true }); m.mat(8, 1, (u, v) => { const q = u * 2 - 1, b = .6 * Math.pow(max(1 - Math.pow(abs(q), 2.6), 0), .6); return [T(q * 2.05, .5 + .22 * q * q, lan(b, -b, v)), so('#a57b50'), [0, 1, 0]]; }, { ...o, dao: true }); buom(m, T, .05, .95, 4.1, 1.55, 1, '#ab4a32', { ...o, nu: 6, nv: 4, nep: [.45] }); buom(m, T, -.2, .85, 3.5, 1.1, -1, '#983e2b', { ...o, nu: 6, nv: 4, nep: [] }); m.ong([T(-.08, .4, 0), T(-.05, 4.3, 0)], .05 * s, '#6b4630', { canh: 4, n: 1, ...o }); const l = m.V.length; m.vom(T(1.75, 1.15, 0), [.12 * s, .16 * s, .12 * s], '#ffcf80', { nu: 5, nv: 3, e0: -1.3, ...o }); for (let k = l; k < m.V.length; k++) m.V[k][11] = 1; };
  thuyen(45, 25, 1.05, 1); thuyen(-8, 21, .95, 2); thuyen(82, 23, 1.0, 3); thuyen(-54, 26, 1.1, 4);
  await nuong(m);
}
console.log('tổng tam giác lưới nướng', Object.values(tong).reduce((a, b) => a + b, 0));
