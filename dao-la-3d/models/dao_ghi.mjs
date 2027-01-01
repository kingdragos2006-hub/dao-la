// Ghi lưới đảo ra luoi/*.js: một file nhiều lưới, và bộ nặn DaoSan (khớp "trộn" mang độ đung đưa, "sáng" mang phần tự phát sáng ban đêm).
import fs from 'fs';
import { San, Mo } from '../tools/nan_san.mjs';
const Q = new URL('../luoi/', import.meta.url).pathname;
export const goiLuoi = (id, V, T) => { const g = Mo.prototype.goi.call({ id, xuong_: [], diem: {} }, V, T, []); delete g.dem; delete g.xuong; delete g.diem; return g; };
export const ghiFile = (ten, ds) => { let s = '', d = 0, t = 0; for (const g of ds) { s += `LUOI[${JSON.stringify(g.id)}] = ${JSON.stringify(g)};\n`; d += g.n; t += g.t; } fs.writeFileSync(Q + ten + '.js', s); console.log(ten, ds.length, 'lưới', d, 'đỉnh', t, 'tam giác', Math.round(s.length / 1024), 'KB'); };
// độ đung đưa theo nhóm của bộ nặn: tán lá nhẹ, rễ buông và lá tre nhiều hơn
const LAY = [0, .22, .5, .55, .35, .3, 0];
export class DaoSan extends San {
  constructor(id, o = {}) { super(id, Object.assign({ vanTo: 1 }, o)); this.cl = o.cao || 0; }
  // phóng màu sáng ban đêm cho các đỉnh vừa thêm: gọi m.sangTu(n0, k)
  get so_() { return this.V.length; }
  sangTu(n0, k) { for (let i = n0; i < this.V.length; i++) this.V[i][11] = k; return this; }
  layTu(n0, f) { for (let i = n0; i < this.V.length; i++) this.V[i].lay = typeof f === 'function' ? f(this.V[i]) : f; return this; }
  goi(V, T, dem) { const k = this.V; for (const v of V) v.lay0 = 1; const g0 = console.log; console.log = () => { }; try { San.prototype.goi.call(Object.assign(Object.create(Object.getPrototypeOf(this)), this, { nang: () => 0 }), V, T, dem); } finally { console.log = g0; }
    if (this.o.son) for (const v of V) { const c = this.o.son(v); if (c) for (let i = 0; i < 3; i++) v[6 + i] = Math.round(Math.min(255, Math.max(0, c[i]))); } for (const v of V) { v[9] = .3 + .7 * v[9]; const b = LAY[v[12]] || 0; v[14] = v.lay != null ? v.lay : b ? b * Math.min(1, Math.max(.15, v[1] / (this.cl || 4))) : 0; } this.ra = { V, T }; return Mo.prototype.goi.call(this, V, T, dem); }
}
export const nuongDS = async ds => { const ra = []; for (const m of ds) { const g = await m.nuong(); delete g.dem; delete g.xuong; delete g.diem; ra.push(g); console.log('  ', m.id, g.t, 'tam giác', g.hi.map((v, i) => (v - g.lo[i]).toFixed(1)).join('x')); } return ra; };
