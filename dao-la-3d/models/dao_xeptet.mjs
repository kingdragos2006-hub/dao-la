// Chỗ đặt đồ Tết: [tên, x, y, z, xoay, cỡ, cỡ đứng, bỏ khi nhẹ, vùng 0..2]. Mỗi ải một kiểu, không lặp khung chung.
import { hypot, abs, min, max, sin, cos, PI, rr, chon, datHat } from '../tools/nan_san.mjs';
export function xepTet({ C, dl, tet, A, moc, quay, r3, NHA, chiem, cho, trong, giu, da, W, xaDuong, G }) {
  datHat(1402); const vungCua = (x, z) => z / W < -.6 && x / W > -3.2 ? 2 : x / W > 3.3 ? 1 : 0;
  const T = (k, x, z, o = {}) => { const y = o.y == null ? C(x, z) + (o.dy || 0) : o.y; tet.push([k, r3(x), r3(y), r3(z), r3(o.q || 0), r3(o.s || 1), r3(o.s || 1), o.nhe ? 1 : 0, o.v == null ? vungCua(x, z) : o.v]); return y; };
  const D = (x, y, z, R = 2.2, i = .9) => dl(x, y, z, R, i, 1);
  const day = (x, z, q, s = 1) => { const y = max(C(...quay(x, z, q, -1.5 * s, 0)), C(...quay(x, z, q, 1.5 * s, 0))); T('dao_dayden', x, z, { q, s, y: y - .02 }); D(x, y + 1.1, z, 3, 1); };
  const neu = (x, z, q, s = 1) => { const y = T('dao_neu', x, z, { q, s }); const [u, v] = quay(x, z, q, .73 * s, 0); D(u, y + 3.3 * s, v, 2.8, .8); D(x, y + .5, z, 1.6, .25); };
  const M = i => moc[i];
  // 0 Bờ Cỏ: cành đào bên cửa lều, hai chậu cúc
  { const [x, y, z] = M(0); T('dao_dao0', x + 1.15, z + 1.0, { s: .95 }); T('dao_cuc', x - .9, z + 1.15); T('dao_cuc2', x - .55, z + 1.35); T('dao_denle', 0, 0, { y: y + .62, s: .8, v: 0 }); tet[tet.length - 1][1] = r3(x + .1); tet[tet.length - 1][3] = r3(z + .95); D(x, y + .6, z + 1.1, 2); }
  // 1 Ruộng Cạn: cây nêu đầu ruộng
  neu(A[1][0] + 2.3, A[1][1] + 2.45, 2.6, .95);
  // 2 Cổng Gạch: hai quất, hai câu đối, dây đèn chếch ra hai bên đường
  { const [x, y, z] = M(2); for (const s of [-1, 1]) { T('dao_quat', x + s * 1.0, z + .95, { s: 1.0 }); tet.push(['dao_doi', r3(x + s * .97), r3(y + .85), r3(z + .5), 0, 1.15, 1.15, 0, 0]); T('dao_dao1', x + s * 2.6, z - .9, { s: .95, q: s }); } day(x - 2.55, z + 1.7, .5, .9); day(x + 2.55, z + 1.7, -.5, .9); }
  // 3 Ao Làng: thuyền hoa ghé thủy đình, đèn bốn góc mái
  { const [x, y, z] = M(3); tet.push(['dao_thuyenhoa', r3(x - 1.55), r3(G.Y_AO - .1), r3(z + 1.15), .5, .82, .82, 0, 0]); D(x - 1.5, y + .6, z + 1.1, 2.2); for (const [a, b] of [[-.95, .85], [.95, .85]]) tet.push(['dao_denle', r3(x + a), r3(y + .72), r3(z + b), 0, .7, .7, 0, 0]); D(x, y + .7, z + 1, 2.6); }
  // 4 Bãi Lầy: thuyền hoa lớn cắm sào, chậu cúc bên thang
  { const [x, y, z] = M(4); T('dao_thuyenhoa', x - 1.5, z + 2.0, { q: -.35, s: 1, dy: .0 }); D(x - 1.5, y + .7, z + 2, 2.4); T('dao_cuc2', x + .8, z + 1.1); T('dao_cuc', x + 1.15, z + .95); T('dao_dao0', x + 1.35, z + .35, { s: .9 }); }
  // 5 Đầm Sen: mai vàng ven bờ, dây đèn
  { const [x, y, z] = [A[5][0], 0, A[5][1]]; for (const [dx, dz] of [[-3.6, 6.9], [3.1, 7.1], [-5.6, 5.6], [5.9, 5.2]]) if (G.doc(x + dx, z + dz) < .8) T('dao_mai', x + dx, z + dz, { s: 1.1, q: dx }); day(x + .5, z + 7.3, .05, .95); }
  // 6 Sân Đình: nêu lớn giữa sân, hai hàng cúc, quất, dây đèn trước thềm
  { const [x, y, z] = M(6); neu(x + 3.1, z + 4.6, .3, 1.15); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) T(i % 2 ? 'dao_cuc2' : 'dao_cuc', x + s * .62, z + 2.5 + i * .5, { s: 1.1 }); for (const s of [-1, 1]) { T('dao_quat', x + s * 1.6, z + 2.4, { s: 1.15 }); T('dao_dao0', x + s * 3.0, z + 2.5, { s: 1.1, q: s }); tet.push(['dao_doi', r3(x + s * .78), r3(y + 1.06), r3(z + 1.42), 0, 1, 1, 0, 1]); } day(x - 2.9, z + 5.0, .1, 1); }
  // 7 Cầu Gió: mai hai đầu cầu, dải đỏ treo cột
  { const [x, y, z] = M(7); for (const s of [-1, 1]) for (const k of [-1, 1]) { const X = x + s * 4.1, Z = z + k * 1.7; if (C(X, Z) > .15) T('dao_mai', X, Z, { s: 1.05 }); } for (let i = -2; i <= 2; i++) tet.push(['dao_daido', r3(x + i * 1.2), r3(y + .42 - abs(i) * .13), r3(z + 1.1), 0, .9, .9, 0, 1]); D(x, y + .7, z + 1, 3); }
  // 8 Vách Dê: đào đá mọc hai bên cổng
  { const [X8, , Z8] = M(8), x = X8 - 2.9, z = Z8 - .2, y = C(x, z); T('dao_dao1', x - 2.1, z - .35, { s: .85 }); T('dao_dao1', x + 5.6, z + .9, { s: .75, q: 2 }); tet.push(['dao_denle', r3(x - .35), r3(y + 1.45), r3(z + .15), 0, .9, .9, 0, 2], ['dao_denle', r3(x + .4), r3(y + 1.38), r3(z + .15), 0, .9, .9, 0, 2]); D(x, y + 1.4, z + .3, 2.6, 1); }
  // 9 Rừng Than: cành khô đeo đèn, chậu đào bên lò
  { const [x, y, z] = M(9); T('dao_dao0', x + 1.35, z + 1.35, { s: .9 }); for (const c of cho) if (/dao_chay\d/.test(c[0]) && c[0] !== 'dao_chay1' && hypot(c[1] - x, c[3] - z) < 4) { tet.push(['dao_denle', r3(c[1] + .3), r3(c[2] + 1.35), r3(c[3] + .15), 0, .72, .72, 0, 2]); D(c[1] + .3, c[2] + 1.2, c[3] + .2, 1.6, .7); } }
  // 10 Đường Mây: hai cây đào lớn đón khách, quất trên thềm
  { const [x, y, z] = M(10); for (const s of [-1, 1]) { T('dao_dao1', x + s * 2.5, z + .2 - s * 1.0, { s: .8, q: s * 2 }); { const [u, v] = quay(x, z, .5, s * .85, 1.05); T('dao_quat', u, v, { s: .85 }); } { const [u, v] = quay(x, z, .5, s * 1.24, .33); tet.push(['dao_doi', r3(u), r3(y + .6), r3(v), .5, .85, .85, 0, 2]); } } }
  // 11 Đỉnh Sấm: bốn góc tháp thả dải đỏ, mai dưới chân, nêu đón gió
  { const [x, y, z] = M(11); for (const s of [-1, 1]) { T('dao_mai', x + s * 1.15, z + 1.5, { s: .95 }); for (const [h, r] of [[.9, .9], [2.1, .7]]) tet.push(['dao_denle', r3(x + s * r), r3(y + h * 1.0), r3(z + r), 0, .7, .7, 0, 2]); } neu(x - 2.0, z + .2, 2.9, .85); D(x, y + 1.4, z + 1, 2.8, 1); }
  // Cây Đa: đèn lồng và dải đỏ treo lủng lẳng dưới cành, đào và quất bên miếu, nêu
  { const [x, y, z] = da; for (let i = 0; i < 15; i++) { const a = i * 2.4 + .3, d = (1.9 + (i % 5) * .55) * 1.3, X = x + cos(a) * d, Z = z + sin(a) * d, h = (3.25 - (i % 3) * .42 - (d > 4.4 ? .15 : 0)) * 1.3; tet.push([i % 3 === 2 ? 'dao_daido' : 'dao_denle', r3(X), r3(y + h + (i % 3 === 2 ? .7 : 0)), r3(Z), r3(a), 1.05, 1.05, 0, 0]); if (i % 3 !== 2 && i % 2 === 0) D(X, y + h, Z, 2.4, .8); } T('dao_dao0', x + 2.9, z + 3.05, { s: 1 }); T('dao_quat', x + .6, z + 3.4, { s: .95 }); T('dao_cuc', x + 1.35, z + 3.8); T('dao_cuc2', x + 1.85, z + 3.85); const nx = x + 5, nz = z + 3.6; if (G.doc(nx, nz) < .7) neu(nx, nz, .6, .95); }
  // Trốn Tìm: đèn trên ngọn rơm
  for (const c of cho) if (/dao_rom/.test(c[0]) && R01(c) ) { const h = (c[0] === 'dao_rom0' ? 2.3 : 2.05) * c[5]; tet.push(['dao_daido', c[1], r3(c[2] + h), r3(c[3] + .1), c[4], .8, .8, 0, vungCua(c[1], c[3])]); }
  // nhà dân: mỗi nhà một kiểu chậu trước hiên và cặp đèn
  let i = 0; for (const c of cho) if (/dao_(nha|leu)/.test(c[0]) && !moc.some(q => q && hypot(q[0] - c[1], q[2] - c[3]) < .5)) { const q = c[4], k = i++ % 4, n = c[0] === 'dao_nha0' ? 1.1 : .85, v = vungCua(c[1], c[3]); const P = (dx, dz) => quay(c[1], c[3], q, dx, dz); for (const s of [-1, 1]) { const [X, Z] = P(s * n * .55, c[0] === 'dao_leu' ? .78 : .86); tet.push(['dao_denle', r3(X), r3(c[2] + .82), r3(Z), q, .62, .62, s > 0 ? 1 : 0, v]); } { const [X, Z] = P(0, 1); D(X, c[2] + .8, Z, 2, .7); } const [x1, z1] = P(-n * .95, 1.25), [x2, z2] = P(n * .95, 1.25); if (C(x1, z1) > .2 && xaDuong(x1, z1) > .5) T(['dao_dao0', 'dao_quat', 'dao_mai', 'dao_cuc'][k], x1, z1, { s: .85, v }); if (C(x2, z2) > .2 && xaDuong(x2, z2) > .5) T(['dao_cuc', 'dao_cuc2', 'dao_cuc', 'dao_dao0'][k], x2, z2, { s: .9, v }); }
  // vườn đào, rải thưa quanh làng và sườn núi
  for (let t = 0, n = 0; t < 1800 && n < 22; t++) { const x = rr(-5, 17) * W, z = rr(-3, 9) * W; if (xaDuong(x, z) > 2.8) continue; if (C(x, z) < .5 || G.doc(x, z) > .7 || !trong(x, z, .6, .4) || moc.some(q => q && abs(q[0] - x) < 2.2 && z - q[2] > 0 && z - q[2] < 4)) continue; T('dao_dao1', x, z, { q: rr(0, 6), s: rr(.7, 1.0) }); giu(x, z, 1.1); n++; }
}
const R01 = c => (Math.abs(Math.round(c[1] * 10)) % 2) === 0;
