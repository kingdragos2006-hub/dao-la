// <tay5>
// ===== Tay với tới đúng chỗ (bộ dùng chung của phỗng đất, rối nước, siêu thuốc, thùng kem, mặt nạ; năm file nghi_ giữ bản giống hệt nhau vì mỗi con đóng gói riêng) =====
// Cảnh chiêu nói bàn tay phải ở đâu (điểm trong sân), cánh tay tự xoay quanh vai, duỗi dài thêm một ít và vai trượt nhẹ theo cho tới. Nhờ vậy đồ cầm nằm trong tay, đòn đánh chạm đúng người.
// c.tay5 = { tayT: { k: 0..1, f: () => điểm, off: tâm bàn tay tính từ khớp vai lúc nghỉ }, tayP: ... }
const TAY5 = {
  off: { matna: [[.22, -.56, .13], [-.22, -.56, .13]], matna2: [[.24, -.55, .16], [-.24, -.55, .16]] },
  xep(c) {
    const G = c.tay5; if (!G) return; const I = c.I, A = c.A; for (const t in G) { const i = c.k[t]; I[i].p = [0, 0, 0]; I[i].s = [1, 1, 1]; } c.apTu(); c.g.updateMatrixWorld(true);
    for (const t in G) {
      const g = G[t], i = c.k[t], b = c.B[i], M = b.parent.matrixWorld, o = v3(...g.off); g.tn = b.localToWorld(o.clone()); if (!(g.k > 0) || !g.f) continue;
      const w = g.f().applyMatrix4(M.clone().invert()), q0 = b.quaternion.clone(), d = w.sub(b.position), l = d.length() || .01, L = o.length(), s = clamp(l / L, .8, g.dai || 1.45), tr = clamp(l - L * s, -.3, g.truot == null ? .34 : g.truot), u = d.divideScalar(l);
      const q = new THREE.Quaternion().setFromUnitVectors(o.applyQuaternion(q0).normalize(), u).multiply(q0), e = new THREE.Euler().setFromQuaternion(q, 'YXZ'); I[i].r = [e.x / RAD - A[i].r[0], e.y / RAD - A[i].r[1], e.z / RAD - A[i].r[2]]; I[i].s = [s / A[i].s[0], s / A[i].s[1], s / A[i].s[2]]; I[i].p = [u.x * tr, u.y * tr, u.z * tr];
    }
  }
};
// ---- bộ tay dùng chung cho năm con ----
// C = tay5(m): C.dua(tay, điểm hay hàm điểm, ms) đưa bàn tay tới đó; C.o(tay) chỗ bàn tay đang đứng; C.cam(tay, đồ, ...) đồ nằm trong tay; C.buong() thả tay về dáng cũ
// quay cho trục +Z của đồ chỉ theo d, lưng đồ (trục +Y) ngửa lên theo tren
const quay5 = (d, tren = v3(0, 1, 0)) => { const z = d.clone().normalize(), t = Math.abs(z.dot(tren)) > .985 ? v3(z.y > 0 ? -1 : 1, 0, .01).normalize() : tren; return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(z, v3(), t)); };
const tay5 = m => {
  const a = m.a, O = TAY5.off[a.id + (a.evo || '')] || TAY5.off[a.id], G = a.tay5 = { tayT: { k: 0, off: O[0], n: 0 }, tayP: { k: 0, off: O[1], n: 0 } }, ham = f => typeof f === 'function' ? f : () => f.clone();
  const C = { G,
    o(t) { const g = G[t]; a.g.updateMatrixWorld(true); return a.B[a.k[t]].localToWorld(v3(...g.off)); },
    dua(t, f, ms = 200, ease = 'io', o = {}) { const g = G[t], n = ++g.n, f0 = g.k ? g.f : () => (g.tn || C.o(t)).clone(), F = ham(f); let e = 0; if (o.dai) g.dai = o.dai; if (o.truot != null) g.truot = o.truot; g.k = 1; g.f = () => { const p = f0().lerp(F(), e), h = 4 * e * (1 - e); p.y += (o.cao || 0) * h; if (o.vong) p.addScaledVector(o.vong, h); return p; }; return tw(ms, x => { if (g.n === n) e = x; }, ease).then(() => { if (g.n === n) g.f = F; }); },
    hai(fT, fP, ms, ease, o) { return Promise.all([C.dua('tayT', fT, ms, ease, o), C.dua('tayP', fP, ms, ease, o)]); },
    // điểm gắn theo thân mình: x sang trái con thú, y lên, z ra trước
    minh(x, y, z) { return () => a.noi([x, y, z]); },
    tha(t, ms = 240) { const g = G[t]; if (!g.k) return wait(1); return C.dua(t, () => (g.tn || C.o(t)).clone(), ms, 'io').then(() => { if (a.tay5 === G) { g.k = 0; g.dai = g.truot = null; } }); },
    buong(ms = 240) { return Promise.all([C.tha('tayT', ms), C.tha('tayP', ms)]).then(() => C.het()); },
    het() { if (a.tay5 === G) { a.tay5 = null; for (const t in G) { const i = a.k[t]; a.I[i].p = [0, 0, 0]; a.I[i].s = [1, 1, 1]; } } },
    // đồ T nằm trong tay t: gốc đồ đặt ở bàn tay, trục +Z của đồ chỉ theo huong() (mặc định theo mặt con thú)
    cam(t, T, huong, lech) { let con = 1; if (!T) return () => {}; HX.them(() => { if (!con || !T.parent) return 1; T.position.copy(C.o(t)); if (lech) T.position.add(lech()); if (huong) { const h = huong(); if (h.isQuaternion) T.quaternion.copy(h); else T.quaternion.copy(quay5(h)); } else T.rotation.set(0, a.g.rotation.y, 0); }); return () => { con = 0; }; }
  };
  wait(12000).then(C.het); return C;
};
// điểm trên da con q phía người đánh, cao y phần thân, lệch ngang ng. tu: nhìn từ điểm nào tới
const da5 = (m, q, y = .6, ng = 0, tu = m.a.g.position) => { q.g.updateMatrixWorld(true); const M = q.mesh, n = M.geometry.attributes.position.count, p = q.g.position, d = v3(tu.x - p.x, 0, tu.z - p.z).normalize(), r = v3(-d.z, 0, d.x), h = q.diem.cao * q.to * y, v = v3(), b = Math.max(1, Math.round(n / 1500)); let D = -9, V = null; for (let i = 0; i < n; i += b) { M.getVertexPosition(i, v); v.applyMatrix4(M.matrixWorld); if (Math.abs(v.y - h) > .17) continue; const x = v.x - p.x, z = v.z - p.z; if (Math.abs(x * r.x + z * r.z - ng) > .16) continue; const e = x * d.x + z * d.z; if (e > D) { D = e; V = v.clone(); } } return V || v3(p.x, h, p.z).addScaledVector(d, q.diem.beo * q.to * .8); };
// hướng từ người đánh tới địch, và hướng ngang bên tay trái
const huong5 = (m, q) => { const p = q.g ? q.g.position : q, a = m.a.g.position, d = v3(p.x - a.x, 0, p.z - a.z).normalize(); return { d, n: v3(d.z, 0, -d.x) }; };
// đẩy địch lùi một đoạn rồi để nó tự bước về
const day5 = (m, q, dai, ms = 160, ve = 320) => { const { d } = huong5(m, q); return m.cho(q, ms + ve, k => { const u = k * (ms + ve), e = u < ms ? 1 - Math.pow(1 - u / ms, 2) : 1 - Math.pow((u - ms) / ve, 2) * (3 - 2 * (u - ms) / ve); return [d.x * dai * e, 0, d.z * dai * e]; }, 'lin'); };
// đồ mới lấy ra thì giấu dưới sân cho tới khi có người cầm, khỏi loé lên giữa sân một khung hình
const do5 = (m, id, to) => { const T = m.vat(id, to); if (T) T.position.y = -30; return T; };
// cây gậy, dùi, chổi, xẻng nằm trong tay t: gốc đồ ở bàn tay, đầu làm việc cách tay L (đơn vị sân) theo trục +Z. G.den(điểm đầu làm việc phải tới, ms, hướng gậy)
const gay5 = (m, C, t, id, to, L, d0, tren) => { const T = do5(m, id, to), G = { T, L, v: d0.clone().normalize(), den(f, ms, d, ease = 'io', o = {}) { const F = typeof f === 'function' ? f : () => f.clone(), v0 = G.v.clone(), v1 = (d || v0).clone().normalize(); tw(ms, k => { G.v.copy(v0).lerp(v1, k); if (G.v.lengthSq() < .01) G.v.set(0, 1, 0); G.v.normalize(); }, ease); return C.dua(t, () => F().addScaledVector(G.v, -L), ms, ease, o); }, mui() { return C.o(t).addScaledVector(G.v, L); }, bo(ms = 160) { if (T) m.co(T, 0, ms, 'in').then(() => m.bo(T)); } }; C.cam(t, T, () => tren ? quay5(G.v, tren()) : quay5(G.v)); return G; };
// một miếng dính trên người con q: nhớ chỗ dính theo thân nó, nó nghiêng đi đâu miếng theo đó
const dinh5 = (q, T, p) => { q.g.updateMatrixWorld(true); const b = q.B[q.k.than != null ? q.k.than : q.k.goc], l = b.worldToLocal(p.clone()); HX.them(() => { if (!T.parent) return 1; T.position.copy(b.localToWorld(l.clone())); }); };
// nổ mừng cho bạn mình: bung ra SAU lưng nó (phía xa máy quay) để mặt và động tác luôn lộ
const no5 = (m, b, cap = 1, o = {}) => { const t = m.cam.c.position, p = b.g.position, d = v3(p.x - t.x, 0, p.z - t.z).normalize(), r = b.diem.beo * b.to; return m.no_(v3(p.x, b.diem.cao * b.to * .5, p.z).addScaledVector(d, r + .45 + .2 * cap), cap, Object.assign({ khung: 0, vong: 0, dich: m.dat(b) }, o)); };
// giữ người địch ở chỗ lệch f() (vector sân) từng khung hình, phản ứng trúng đòn không hất nó ra khỏi đồ đang đỡ. Trả về hàm thả
const giu5 = (q, f) => { let on = 1; HX.them(() => { if (!on) return 1; q.tdN = (q.tdN || 0) + 1; const o = f(), v = v3(o.x, 0, o.z).applyAxisAngle(v3(0, 1, 0), -q.yaw * RAD); q.lat.position.set(v.x, o.y, v.z); }); return () => { if (!on) return; on = 0; q.tdN++; q.lat.position.set(0, 0, 0); }; };
// </tay5>
// ===== Mặt Nạ Giấy Bồi, Mặt Nạ Ông Địa, Mặt Nạ Tuồng Đêm đứng chờ:
// Dáng 1 (Mặt Cười): lơ lửng dập dềnh vui tươi; Dáng 2 (Mặt Dữ): bay cao chúi tới trước, rung dữ dội, dây lụa & lông trĩ xoè rộng =====
NGHI.matna = (c, t, q) => {
  const S = Math.sin, dk = c.dangK || 0, troi = S(t * (2.1 + dk * 1.4)) * (.065 + .02 * dk) * q, lac = S(t * (1.45 + dk * 1.2)) * (5.2 + 2.5 * dk) * q;
  const rung = dk > .02 ? S(t * 23) * 1.6 * dk * q : 0;
  c.set('than', [S(t * 1.8) * 3 * q + 12 * dk * q, S(t * 1.1) * (7.5 - 3.5 * dk) * q + rung, lac], [0, troi + .14 * dk, 0], [1 + .05 * dk, 1 + .05 * dk, 1 + .05 * dk]);
  c.set('dau', [S(t * 2.1 + .6) * 3.5 * q + 6 * dk * q, S(t * .9) * 5 * q - rung, -lac * .35]);
  c.set('tayT', [S(t * (2.4 + dk * 2)) * (9 + 8 * dk) * q - 18 * dk * q, S(t * 2.2) * 10 * q, (S(t * 3.1) * 14 + 34 * dk) * q]);
  c.set('tayP', [S(t * (2.4 + dk * 2) + .8) * (9 + 8 * dk) * q - 18 * dk * q, -S(t * 2.2 + .8) * 10 * q, (-S(t * 3.1 + .8) * 14 - 34 * dk) * q]);
  c.set('long', [S(t * (3.5 + dk * 3)) * (8 + 8 * dk) * q - 12 * dk * q, S(t * 2.1) * (6 + 6 * dk) * q, S(t * 2.4) * 5 * q]);
  c.set('chanT', [0, 0, S(t * 2.6 + 1) * (8 + 10 * dk) * q], [0, S(t * 2.6 + 1) * .028 * q + .04 * dk, 0]);
  c.set('chanP', [0, 0, -S(t * 2.6 + 2.2) * (8 + 10 * dk) * q], [0, S(t * 2.6 + 2.2) * .028 * q + .04 * dk, 0]);
};
{ const f = NGHI.matna; NGHI.matna = (c, t, q) => { f(c, t, q); TAY5.xep(c); }; }
