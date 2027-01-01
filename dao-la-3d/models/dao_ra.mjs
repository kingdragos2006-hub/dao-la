// node models/dao_ra.mjs [dat|so] : nướng đất thành ô và ghi số liệu lúc chơi
import fs from 'fs';
import * as G from './dao_dat.mjs';
import { ghiFile, goiLuoi } from './dao_ghi.mjs';
const viec = process.argv[2] || 'tat', OO = 11;
if (viec !== 'so') { const { p, A, r } = await G.nuongDat(), o = new Map(), tt = process.env.THEM ? 0 : 0;
  for (let i = 0; i < r.length; i += 3) { const x = (p[r[i] * 3] + p[r[i + 1] * 3] + p[r[i + 2] * 3]) / 3, z = (p[r[i] * 3 + 2] + p[r[i + 1] * 3 + 2] + p[r[i + 2] * 3 + 2]) / 3, k = Math.floor((x + 33) / OO) + '_' + Math.floor((z + 27.5) / OO); if (!o.has(k)) o.set(k, { V: [], T: [], m: new Map(), k }); const q = o.get(k); for (let j = 0; j < 3; j++) { const a = r[i + j]; if (!q.m.has(a)) { q.m.set(a, q.V.length); const P = [p[a * 3], p[a * 3 + 1], p[a * 3 + 2]], n = [A[a * 7], A[a * 7 + 1], A[a * 7 + 2]]; q.V.push([...P, ...n, ...G.mauDat(...P, n).map(v => Math.round(Math.min(255, Math.max(0, v)))), G.toiKhe(...P, n), .1, 0, 0, 0, 0, 1]); } q.T.push(q.m.get(a)); } }
  ghiFile('dao_dat', [...o.values()].map(q => goiLuoi('dao_dat' + q.k, q.V, q.T))); }
{ const { HH, NX, NZ, X0, Z0, O } = G, u = new Uint16Array(HH.length); for (let i = 0, p = 0; i < HH.length; i++) { const v = Math.round(HH[i] * 200); if (i % NX === 0) p = 0; const d = v - p; p = v; u[i] = d << 1 ^ d >> 31; }
  const L = {}; new Function('LUOI', fs.readFileSync(new URL('../luoi/dao_dat.js', import.meta.url), 'utf8'))(L); const o = Object.keys(L).map(k => { const [a, b] = k.slice(7).split('_').map(Number); return [k, a * OO - 33 + OO / 2, b * OO - 27.5 + OO / 2]; });
  const r2 = v => Math.round(v * 100) / 100; let them = { cho: [], tet: [], den: [], vat: [], moc: null, thac: null }; try { them = (await import('./dao_cho.mjs')).xep(G); } catch (e) { if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e; }
  const duong = [], bac = []; for (const t of G.TUYEN) t.p.forEach(([x, z], i) => { if (i % 2 === 0) { duong.push([r2(x), r2(z)]); if (t.k === 'da') bac.push([r2(x), r2(z)]); } });
  const S = { nx: NX, nz: NZ, x0: X0, z0: Z0, o: 0, duong, bac, yAo: G.Y_AO, ySen: G.Y_SEN, song: G.SONG.map(q => q.map(r2)), ...them, h: Buffer.from(u.buffer).toString('base64') }; S.oDat = undefined; const ra = { ...S, o: O, oD: o };
  fs.writeFileSync(new URL('../src/dao_so.js', import.meta.url), 'LUOI.dao_so = ' + JSON.stringify(ra) + ';\n'); console.log('dao_so', Math.round(fs.statSync(new URL('../src/dao_so.js', import.meta.url)).size / 1024), 'KB', 'chỗ đặt', them.cho.length, 'Tết', them.tet.length, 'đèn', them.den.length); }
