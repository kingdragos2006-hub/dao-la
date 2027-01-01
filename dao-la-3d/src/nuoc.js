// ===== Nước nặn: một tấm đất sét ướt liền khối, mặt cắt con sóng đổi liên tục theo pha =====
// pha 0 lừng · 1 dựng · 2 cong ngọn · 3 đổ sập · 4 trải mỏng ra đất · 5 rút hết. Mỗi lát sóng lệch pha nhau nên mép không bao giờ thẳng
const SONG_K = [
  [[-1.2, -.9, -.6, -.3, 0, .2, .35, .5, .75, 1], [-.03, .06, .14, .2, .22, .2, .16, .1, .04, -.03]],
  [[-1.3, -1, -.75, -.45, -.1, .14, .2, .22, .36, .72], [-.03, .15, .42, .78, 1, .97, .82, .48, .13, -.03]],
  [[-1.3, -1, -.7, -.32, .14, .58, .7, .26, .32, .76], [-.03, .15, .42, .82, 1.06, .88, .58, .5, .12, -.03]],
  [[-1.3, -.9, -.45, .05, .6, 1.08, 1.26, 1.05, 1.34, 1.66], [-.03, .12, .28, .44, .5, .38, .14, .1, .2, -.03]],
  [[-.9, -.4, .1, .6, 1.1, 1.55, 1.95, 2.25, 2.55, 2.8], [-.03, .045, .07, .08, .09, .09, .11, .15, .13, -.03]],
  [[.1, .4, .7, 1, 1.35, 1.7, 2, 2.25, 2.45, 2.6], [-.05, -.03, -.02, -.02, -.02, -.02, -.02, -.02, -.03, -.05]],
];
// bảng sin tra sẵn: một tấm nước 1.100 đỉnh gọi sin hơn 30 nghìn lần mỗi khung, tra bảng rẻ hơn nhiều lần mà mắt không phân biệt được
const SIN_N = new Float32Array(4096); for (let i = 0; i < 4096; i++) SIN_N[i] = Math.sin(i / 4096 * 6.283185307);
const sinN = x => SIN_N[(x * 651.8986469) & 4095];
// pháp tuyến tính thẳng trên mảng số (bản của three đọc ghi từng đỉnh qua lớp bọc, chậm gấp nhiều lần)
function phapN(g) { const P = g.attributes.position.array, I = g.index.array, n = P.length; let A = g.attributes.normal; if (!A) { A = new THREE.BufferAttribute(new Float32Array(n), 3); g.setAttribute('normal', A); } const N = A.array; N.fill(0);
  for (let i = 0; i < I.length; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, x = P[b], y = P[b + 1], z = P[b + 2], ux = P[c] - x, uy = P[c + 1] - y, uz = P[c + 2] - z, vx = P[a] - x, vy = P[a + 1] - y, vz = P[a + 2] - z, nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; N[a] += nx; N[a + 1] += ny; N[a + 2] += nz; N[b] += nx; N[b + 1] += ny; N[b + 2] += nz; N[c] += nx; N[c + 1] += ny; N[c + 2] += nz; }
  for (let i = 0; i < n; i += 3) { const l = 1 / (Math.sqrt(N[i] * N[i] + N[i + 1] * N[i + 1] + N[i + 2] * N[i + 2]) || 1); N[i] *= l; N[i + 1] *= l; N[i + 2] *= l; } A.needsUpdate = true; }
const nzN = (a, b) => sinN(a * 1.7 + b) * .5 + sinN(a * 3.9 - b * 1.3 + 2) * .3 + sinN(a * 7.3 + b * 2.1 + 4) * .2;
const muotN = (a, b, x) => { let k = (x - a) / (b - a); if (!(k > 0)) return 0; if (k >= 1) return 1; return k * k * (3 - 2 * k); };
const MAU_NUOC = ['#1b6fc4', '#45b4ee', '#f4fbff'], MAU_BUN = ['#4a3420', '#8a6440', '#c9a878'];
function tamNan(S, nu, nv) {
  const N = nu * nv, g = new THREE.BufferGeometry(), P = new Float32Array(N * 3), C = new Float32Array(N * 3), I = []; for (let j = 0; j < nv - 1; j++) for (let i = 0; i < nu - 1; i++) { const a = j * nu + i; I.push(a, a + 1, a + nu, a + 1, a + nu + 1, a + nu); }
  g.setIndex(I); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .42, metalness: 0 })); m.frustumCulled = false; S.themVat(m);
  return { m, P, C, xong() { g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true; phapN(g); }, bo() { m.parent && m.parent.remove(m); g.dispose(); m.material.dispose(); } };
}
// o: { x, huong, cao, rong, dai, vong (bán kính: sóng toả tròn), mau, vat: [{x, z, r}] vật chắn nước phải rẽ quanh }
function nuocNan(S, o) {
  const H = S.hieu, nhe = H.nhe, tr = o.vong != null, nu = o.nu || (nhe ? 24 : tr ? 40 : 36), nv = nhe ? 18 : 28, T = tamNan(S, nu, nv), { P, C } = T, M = (o.mau || MAU_NUOC).map(c => new THREE.Color(c)), t = new THREE.Color(), d = o.huong ? o.huong.clone().setY(0).normalize() : v3(1, 0, 0), sd = Math.random() * 20;
  // trọng số Catmull-Rom của từng hàng điểm theo 10 điểm khống chế
  const B = Array.from({ length: nv }, (_, j) => { const f = j / (nv - 1) * 9, i = Math.min(8, f | 0), x = f - i, a = x * x, b = a * x; return [i, -.5 * b + a - .5 * x, 1.5 * b - 2.5 * a + 1, -1.5 * b + 2 * a + .5 * x, .5 * b - .5 * a]; });
  const NG = Array.from({ length: nv }, (_, j) => Math.exp(-Math.pow((j / (nv - 1) - .53) / .105, 2))), MEP = Array.from({ length: nv }, (_, j) => muotN(.76, .9, j / (nv - 1)));
  const W = { x: o.x.x, z: o.x.z, d, p: o.p || 0, k: o.k == null ? 1 : o.k, cao: o.cao || 1.5, rong: o.rong || 1.6, dai: o.dai || (o.cao || 1.5) * .9, r: o.vong || 0, vat: o.vat || [], het: 0, an() { T.m.visible = false; }, den(p, ms, e) { const a = W.p; return tw(ms, k => { W.p = a + (p - a) * k; }, e || 'lin'); }, tat(ms = 420) { return W.den(5, ms, 'lin').then(() => { W.het = 1; }); }, dinh(off = 0) { const i = Math.round((Math.max(-1, Math.min(1, off / W.rong)) * .5 + .5) * (nu - 1)), j = Math.round(nv * .42), q = (j * nu + i) * 3; return v3(P[q], P[q + 1], P[q + 2]); } };
  const nb = nhe ? 6 : 13, bot = Array.from({ length: nb }, () => H._m('khoi', o.bot || (o.mau ? o.mau[2] : '#ffffff'), 1.1)), vo = new Uint8Array(nu), X = new Float64Array(10), Y = new Float64Array(10); let tg = 0;
  HX.them(dt => {
    if (W.het || !T.m.parent) { T.bo(); H._bo(bot); return 1; } tg += dt / 1000; const nuot = Math.max(0, W.p);
    for (let i = 0; i < nu; i++) {
      const u = i / (nu - 1), e = u * 2 - 1, L = e * W.rong, g = u * 6.28318, nn = tr ? nzN(sinN(g) * 2.2 + sd, Math.cos(g) * 2 + tg * 1.6) : nzN(L * 1 + sd, tg * 1.7), n2 = tr ? nzN(sinN(g) * 5 + sd, Math.cos(g) * 5 - tg * 2.5) : nzN(L * 1.7 + sd, tg * 2.6), f = tr ? 1 : Math.pow(Math.max(0, 1 - e * e), .42);
      const q = Math.min(5, Math.max(0, nuot + nn * .42 * muotN(.3, 1.2, nuot) * (1 - muotN(4.4, 5, nuot)) - (tr ? 0 : .45 * e * e * muotN(1, 2, nuot) * (1 - muotN(4, 5, nuot))))), a = Math.min(4, q | 0), x = q - a, kx = x * x * (3 - 2 * x), A = SONG_K[a], D = SONG_K[a + 1], h = W.cao * W.k * f * (1 + (tr ? .34 : .16) * n2), lui = tr ? 0 : -.42 * e * e * W.cao;
      for (let c = 0; c < 10; c++) { X[c] = A[0][c] + (D[0][c] - A[0][c]) * kx; Y[c] = A[1][c] + (D[1][c] - A[1][c]) * kx; }
      const bung = tr ? 0 : e * W.rong * (1 + .16 * muotN(2.6, 4, q)), ca = Math.cos(g), sa = sinN(g), qN = muotN(.5, 1.2, q) * (1 - muotN(3.3, 4, q)), qM = muotN(2.7, 3.5, q), qF = muotN(3, 3.8, q) * .1, qG = muotN(.3, .8, q) * (1 - muotN(4, 4.8, q)), qT = muotN(3, 4, q) * .35, qX = 1 + muotN(2.5, 4, q) * 1.6, sg6 = (tr ? sinN(g) * 6 : L * 2.6) + sd, sg4 = (tr ? sinN(g) * 4 : L * 1.25) + sd;
      for (let j = 0; j < nv; j++) {
        const [b, w0, w1, w2, w3] = B[j], v = j / (nv - 1), i0 = b ? b - 1 : 0, i3 = b < 8 ? b + 2 : 9; let cx = X[i0] * w0 + X[b] * w1 + X[b + 1] * w2 + X[i3] * w3, cy = Y[i0] * w0 + Y[b] * w1 + Y[b + 1] * w2 + Y[i3] * w3; const giua = sinN(v * 3.1416);
        // gợn chạy từ chân sóng lên ngọn rồi đổ ra trước
        const gon = sinN(v * 17 - tg * 11 + nn * 2.5 + L) * giua; cy += gon * .034 + .03 * giua * sinN((tr ? g * 5 : L * 3.1) + v * 5 - tg * 6 + nn * 3); cx += gon * .022 + n2 * .16 * v * v * v * qX;
        // bọt: bám ngọn lúc dựng, dồn ra mép trước lúc trải
        const ng = NG[j] * qN, mep = MEP[j] * qM, ho = nzN(sg6, v * 9 - tg * 3.2), fo = muotN(.42, .6, Math.max(ng, mep) + ho * .34 + qF); cy += fo * .035 * f;
        // gân nước sáng chạy ngoằn ngoèo trên lưng sóng, trôi theo chiều chảy
        const gan = (1 - muotN(.05, .13, Math.abs(nzN(sg4 + .5 * sinN(v * 9 - tg * 3), v * 4.6 - tg * 2.6)))) * giua * qG; let px, pz, py = cy * h; const R = tr ? Math.max(.02, W.r + cx * W.dai) : cx * W.dai * (.4 + .6 * f) + lui;
        if (tr) { px = W.x + ca * R; pz = W.z + sa * R; } else { px = W.x + d.x * R - d.z * bung; pz = W.z + d.z * R + d.x * bung; }
        for (const o2 of W.vat) { const dx = px - o2.x, dz = pz - o2.z, l = Math.hypot(dx, dz) || .01; if (l < o2.r) { const z = o2.r - l; px += dx / l * z * .8; pz += dz / l * z * .8; py += z * (o2.len == null ? .55 : o2.len) * Math.min(1, py * 3 + .2); } }
        const k = (j * nu + i) * 3; P[k] = px; P[k + 1] = py; P[k + 2] = pz; t.copy(M[0]).lerp(M[1], Math.min(1, Math.max(0, .18 + cy * .62 + gon * .3 + qT))).lerp(M[2], Math.max(fo, .62 * gan)); C[k] = t.r; C[k + 1] = t.g; C[k + 2] = t.b;
      }
      // ngọn vỡ: bọt tách ra, giọt bắn về trước rồi rơi
      if (q > 2.5 && !vo[i]) { vo[i] = 1; if (i % (nhe ? 3 : 1) === 0 && f > .3) { const k = (Math.round(nv * .55) * nu + i) * 3, hx = tr ? ca : d.x, hz = tr ? sa : d.z; for (let z = 0; z < 2; z++) H._h(z ? 'khoi' : 'giot', P[k], P[k + 1], P[k + 2], hx * R26(1, 3.4) * W.dai + R26(-.5, .5), R26(1, 3.2), hz * R26(1, 3.4) * W.dai + R26(-.5, .5), (z ? .13 : .2) * Math.min(1.7, .6 + W.cao * .4) * R26(.7, 1.3), z ? (o.mau ? o.mau[2] : '#ffffff') : (o.mau || MAU_NUOC)[1], { l: .8, g: 11 }); } } else if (q < 1.5) vo[i] = 0;
    }
    bot.forEach((m, i) => { const u = (i + .5 + .3 * sinN(i * 7)) / nb, q = nuot, v = q < 3 ? .5 + .06 * sinN(i * 5 + tg * 3) : .9, k = (Math.round(v * (nv - 1)) * nu + Math.round(u * (nu - 1))) * 3, s = W.k * Math.min(.3, .1 + W.cao * .06) * (.65 + .5 * Math.abs(sinN(i * 3.1))) * muotN(.7, 1.4, q) * (1 - muotN(3.9, 4.8, q)) * (tr ? .7 : Math.pow(1 - Math.pow(u * 2 - 1, 2), .4)); m.x = P[k]; m.y = P[k + 1] + s * .3; m.z = P[k + 2]; m.a = s * 1.25; m.b = s * .8; m.c = s; });
    T.xong();
  }); return W;
}
// lần đầu sóng chạy, trình duyệt chưa kịp dịch hàm nặn sóng nên mỗi khung tốn gấp mấy lần. Chạy thử một dải sóng hẹp giấu ở xa lúc sân rảnh, mỗi khung một chút, tới khi vào chiêu thật thì đã nhanh
let SONG_NONG = 0;
function amSong(S) {
  if (SONG_NONG) return; SONG_NONG = 1; const mk = q => nuocNan(S, Object.assign({ x: v3(0, 0, -400), cao: .01, rong: 1, dai: .6, nu: 9, vat: [{ x: 0, z: -400, r: .3 }] }, q)), L = [mk({ huong: v3(1, 0, 0) }), mk({ vong: 1 })]; let n = 0; L.forEach(W => { W.an(); });
  HX.them(() => { n++; L.forEach(W => { W.p = (n % 40) / 8; }); if (n >= 130 || S.dangDien) { L.forEach(W => { W.het = 1; }); return 1; } });
}
// vệt rẽ nước: hai bờ nước dựng lên hai bên chỗ vật vừa lướt qua, toè rộng dần rồi xẹp
function reNuoc(S, lay, o = {}) {
  const H = S.hieu, nu = H.nhe ? 13 : 17, nv = H.nhe ? 18 : 30, T = tamNan(S, nu, nv), { P, C } = T, M = (o.mau || MAU_NUOC).map(c => new THREE.Color(c)), t = new THREE.Color(), L = [], giu = (o.giu || 620) / 1000, cao = o.cao || .8, rg = o.rong || .9; let tg = 0, mo = 1, cu = null, dg = 0; const W = { tat() { mo = 0; } };
  HX.them(dt => {
    tg += dt / 1000; if (!T.m.parent) { T.bo(); return 1; } if (mo) { const p = lay(); if (!cu || p.distanceTo(cu) > .1) { dg += cu ? p.distanceTo(cu) : 0; L.unshift({ x: p.x, z: p.z, t: tg, s: dg }); cu = p.clone(); if (L.length > 90) L.pop(); } else if (L[0]) { L[0].t = tg; } } while (L.length && tg - L[L.length - 1].t > giu) L.pop(); if (!mo && L.length < 2) { T.bo(); return 1; } T.m.visible = L.length > 2; if (!T.m.visible) return;
    for (let j = 0; j < nv; j++) {
      const f = j / (nv - 1) * (L.length - 1), i0 = Math.min(L.length - 2, f | 0), x = f - i0, A = L[i0], B = L[i0 + 1], A0 = L[Math.max(0, i0 - 4)], B1 = L[Math.min(L.length - 1, i0 + 5)], sg = A.s + (B.s - A.s) * x, dau = muotN(0, .12, j / (nv - 1)) * (1 - muotN(.72, 1, j / (nv - 1))); let dx = A0.x - B1.x, dz = A0.z - B1.z; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const px = A.x + (B.x - A.x) * x, pz = A.z + (B.z - A.z) * x, k = Math.min(1, (tg - A.t - (B.t - A.t) * x) / giu), h = cao * dau * sinN(3.1416 * Math.pow(k, .55)) * (1 + .3 * nzN(sg * 1.5, tg * 2.4)), w = rg * (.2 + .9 * Math.pow(k, .6)) * (1 + .14 * nzN(sg * 1.1 + 5, tg)) * (1 - .25 * muotN(.8, 1, k));
      for (let i = 0; i < nu; i++) { const e = i / (nu - 1) * 2 - 1, a = Math.abs(e), s = e < 0 ? -1 : 1, bo = a < .78 ? Math.pow(a / .78, 2.6) : 1 - Math.pow((a - .78) / .22, 1.6), gon = sinN(a * 8 - tg * 12 + sg * 2.4), y = -.03 + (.06 * (1 - k) + h * bo + gon * .025 * h) * (a > .99 ? 0 : 1), q = (j * nu + i) * 3, r = w * (a < .78 ? a : .78 + (a - .78) * 1.5 - .1 * bo) + n2r(px, pz, a) * k; P[q] = px - dz * s * r; P[q + 1] = y; P[q + 2] = pz + dx * s * r; t.copy(M[0]).lerp(M[1], Math.min(1, .3 + bo * .6 + gon * .15)).lerp(M[2], muotN(.45, .62, bo * .9 + nzN(sg * 1.7 + s, a * 4 - tg * 3) * .3 - .22 + (a > .78 ? .15 : 0))); C[q] = t.r; C[q + 1] = t.g; C[q + 2] = t.b; }
      if (mo && j === 3 && Math.random() < .8) for (const s of [1, -1]) H._h('giot', px - dz * s * w, h * .8, pz + dx * s * w, -dz * s * R26(1, 3), R26(1.5, 3.6) * Math.min(1.3, .6 + cao * .5), dx * s * R26(1, 3), R26(.13, .26), (o.mau || MAU_NUOC)[Math.random() < .4 ? 2 : 1], { l: .8, g: 11 });
    }
    T.xong();
  }); return W;
}
const n2r = (x, z, a) => .12 * a * nzN(x * 2.1, z * 2.3);
// cú vỡ nước: vành nước răng cưa bật dựng quanh chỗ chạm, toè ra rồi trải mỏng
function vanhNuoc(S, x, o = {}) { const K = o.k || 1, W = nuocNan(S, { x, vong: .16 * K, cao: (o.cao || .85) * K, dai: .42 * K, mau: o.mau, p: .5, k: .2 }); tw(120, k => { W.k = .2 + .8 * k; W.p = .5 + .9 * k; W.r = (.16 + .3 * k) * K; }, 'out').then(() => tw(230, k => { W.p = 1.4 + 1.8 * k; W.r = (.46 + .32 * k) * K; }, 'lin')).then(() => tw(420, k => { W.p = 3.2 + 1.8 * k; W.r = (.78 + .2 * k) * K; }, 'lin')).then(() => { W.het = 1; }); return W; }
// dải giấy dài có in dòng chữ: D(u) cho đường giữa dải, bề rộng dựng đứng; kẻ mực xanh đen, đầu dải đỏ. W.k: phần đã mở ra
function daiGiay(S, D, o = {}) { const nu = S.hieu.nhe ? 40 : 76, nv = 6, T = tamNan(S, nu, nv), { P, C } = T, M = (o.mau || ['#fffaf0', '#3f5f9a', '#dc3a2a']).map(c => new THREE.Color(c)), W = { m: T.m, k: 0, a: 1, tat(ms = 260) { return tw(ms, k => { W.a = 1 - k; }, 'in').then(() => { W.het = 1; }); } }, r = (o.rong || .6) / 2; T.m.material.roughness = .85;
  HX.them(() => { if (W.het || !T.m.parent) { T.bo(); return 1; } for (let i = 0; i < nu; i++) { const u = i / (nu - 1) * W.k, p = D(u); for (let j = 0; j < nv; j++) { const v = j / (nv - 1) * 2 - 1, q = (j * nu + i) * 3, cu = i % 6, c = i < 3 ? M[2] : (j === 1 || j === 2 || j === 3 || j === 4) && (cu === 1 || cu === 3 && j !== 4 || cu === 2 && j === 2) ? M[1] : M[0]; P[q] = p.x; P[q + 1] = Math.max(.05, p.y + v * r * W.a); P[q + 2] = p.z; C[q] = c.r; C[q + 1] = c.g; C[q + 2] = c.b; } } T.xong(); }); return W; }
// mặt ao nặn: một vũng nước mép cong queo, gợn chạy từ giữa ra, viền bọt trắng. Loang ra rồi rút lại
function matAo(S, x, o = {}) {
  const H = S.hieu, nu = H.nhe ? 26 : 44, nv = H.nhe ? 9 : 15, T = tamNan(S, nu, nv), { P, C } = T, M = (o.mau || ['#1f7fb8', '#4cc0e0', '#f2fdff']).map(c => new THREE.Color(c)), t = new THREE.Color(), sd = Math.random() * 20, W = { x: x.x, z: x.z, r: o.r || 1.6, k: 0, song: o.song || 1, tat(ms = 420) { return tw(ms, k => { W.k = 1 - k; }, 'in').then(() => { W.het = 1; }); } }; let tg = 0; tw(o.vao || 320, k => { W.k = k; }, 'out'); if (o.ms) wait(o.ms).then(() => W.tat());
  HX.them(dt => {
    if (W.het || !T.m.parent) { T.bo(); return 1; } tg += dt / 1000;
    for (let i = 0; i < nu; i++) { const g = i / (nu - 1) * 6.28318, ca = Math.cos(g), sa = sinN(g), R = W.r * W.k * (1 + .2 * nzN(ca * 1.9 + sd, sa * 1.9 + tg * .5));
      for (let j = 0; j < nv; j++) { const v = j / (nv - 1), q = (j * nu + i) * 3, gon = sinN(v * 15 - tg * 7 + .7 * nzN(ca * 2 + sd, sa * 2 + v * 2)), mep = muotN(.8, .93, v) * (1 - muotN(.955, 1, v)), y = -.03 + (.08 + gon * .035 * W.song * (1 - v * .6) + .05 * mep) * (v > .97 ? 0 : 1) * Math.min(1, W.k * 2); P[q] = W.x + ca * R * v; P[q + 1] = y; P[q + 2] = W.z + sa * R * v;
        const gan = 1 - muotN(.05, .14, Math.abs(nzN(ca * v * 3.2 + sd, sa * v * 3.2 + tg * .8))), c = t.copy(M[0]).lerp(M[1], .45 + gon * .38).lerp(M[2], Math.max(mep * (.75 + .25 * gon), .55 * gan * (1 - mep))); C[q] = c.r; C[q + 1] = c.g; C[q + 2] = c.b; } }
    T.xong();
  }); return W;
}
// chùm đèn pha nặn bằng đất: nón đất màu kem có khía, loe dần về phía b, miệng lượn sóng. a, b: hàm trả điểm
function chumSang(S, a, b, o = {}) {
  const nu = 33, nv = 8, T = tamNan(S, nu, nv), { P, C } = T, M = (o.mau || ['#fff3b8', '#ffd84a', '#ffffff']).map(c => new THREE.Color(c)), t = new THREE.Color(), W = { k: 0, a: 1, tat(ms = 200) { return tw(ms, k => { W.a = 1 - k; }, 'in').then(() => { W.het = 1; }); } }; let tg = 0; tw(140, k => { W.k = k; }, 'out'); T.m.material.emissive = new THREE.Color('#8a7020'); T.m.castShadow = false;
  HX.them(dt => {
    if (W.het || !T.m.parent) { T.bo(); return 1; } tg += dt / 1000; const A = a(), B = b(), d = B.clone().sub(A), L = d.length() * W.k; d.normalize(); const u = v3(-d.z, 0, d.x).normalize(), w = u.clone().cross(d).normalize();
    for (let i = 0; i < nu; i++) { const g = i / (nu - 1) * 6.28318, kh = sinN(g * 8); for (let j = 0; j < nv; j++) { const v = j / (nv - 1), q = (j * nu + i) * 3, r = ((o.r0 || .16) + ((o.r || .85) - (o.r0 || .16)) * v) * W.a * (1 + .07 * kh), l = L * v * (1 + .1 * v * kh + .03 * sinN(tg * 30 + i)); for (let c = 0; c < 3; c++) { const e = 'xyz'[c]; P[q + c] = A[e] + d[e] * l + (u[e] * Math.cos(g) + w[e] * sinN(g)) * r; } P[q + 1] = Math.max(.03, P[q + 1]); t.copy(M[kh > 0 ? 0 : 1]).lerp(M[2], j === nv - 1 ? .8 : .25 * (1 - v)); C[q] = t.r; C[q + 1] = t.g; C[q + 2] = t.b; } }
    T.xong();
  }); return W;
}

// đường cong mềm đi qua các điểm, k: 0..1
function duongCong(P) { const n = P.length - 1; return k => { const f = Math.min(n - 1e-4, Math.max(0, k * n)), i = f | 0, t = f - i, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n, i + 2)], g = e => .5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t * t * t); return v3(g('x'), g('y'), g('z')); }; }
/* rồng Á Đông: đầu, bốn chân, chót đuôi là món nặn riêng (dc_rong*), thân là một tấm đất liền khối chạy dọc đường f(k) nên uốn khúc thật: lưng có vảy và hàng gai lửa, bụng khoang kem.
   o: { to: cỡ đầu, dai: thân dài bằng mấy phần đường, set: 1 thì là rồng sét phát sáng, muc: 1 thì là rồng mực, song: độ lượn } . trả { k, di(ms, ease, moi), tat } */
function rongA(m, f0, o = {}) {
  // chạy theo độ dài đường chứ không theo tham số, nên rồng lướt đều, thân không co giãn ở chỗ hai điểm uốn gần xa khác nhau
  const nL = 160, LB = new Float32Array(nL + 1); { let p = f0(0); for (let i = 1; i <= nL; i++) { const q = f0(i / nL); LB[i] = LB[i - 1] + q.distanceTo(p); p = q; } } const LT = LB[nL] || 1, f = s => { if (s <= 0) return f0(0); if (s >= 1) return f0(1); const x = s * LT; let a = 0, b = nL; while (b - a > 1) { const c = a + b >> 1; if (LB[c] <= x) a = c; else b = c; } return f0((a + (x - LB[a]) / Math.max(1e-6, LB[b] - LB[a])) / nL); }; let r0 = null;
  const S = m.S, to = o.to || 1.6, set = o.set ? 1 : 0, muc = o.muc ? 1 : 0, roi = o.roi ? 1 : 0, duoi = set ? '_set' : muc ? '_muc' : '', nu = 13, nv = S.hieu.nhe ? 54 : 104, T = tamNan(S, nu, nv), { P, C } = T, mau = (set ? ['#ffc81e', '#fff0a0', '#fffbe6', '#8fd0ff'] : roi ? ['#d23a22', '#e8a530', '#f2c34a', '#241a1c'] : muc ? ['#1e2240', '#3a4472', '#8a9ad0', '#3a4a7a'] : ['#d8301f', '#ff6a48', '#ffd257', '#f7a51e']).map(c => new THREE.Color(c)), t = new THREE.Color(), dai = o.dai || .6, W = { k: 0, a: 1, song: o.song == null ? 1 : o.song };
  T.m.castShadow = true; T.m.material.roughness = .45; if (set) { T.m.material.emissive = new THREE.Color('#ffb414'); T.m.material.emissiveIntensity = .55; }
  const D = m.vat(set ? 'rongset' : muc ? 'rongmuc' : roi ? 'rongroi' : 'rongdau', to * (roi ? 1.2 : 1.55)), F = m.vat('rongduoi' + duoi, to * .95), Ch = [0, 1, 2, 3].map(() => roi ? null : m.vat('rongchan' + duoi, to * .8)), cs = to / 2.4; let tg = 0, nhinK = 0, NH = null; W.D = D; const up = v3(0, 1, 0), Q = []; W.dau = () => D ? D.position : f(W.k);
  const RA = (roi ? [] : [0, 1]).map(i => { const s = i ? -1 : 1; return m.net(u => { const q = D.quaternion, g = sinN(tg * 7 + u * 5 + i) * .3; return v3(s * (.3 + .95 * sinN(u * 2.2)), .08 + .34 * u + g * u * .6, 1.1 + .35 * sinN(u * 3) - 1.5 * u * u).multiplyScalar(D.k26 * W.a).applyQuaternion(q).add(D.position); }, { n: 12, r: .07 * to * .62, mau: set ? ['#ffffff', '#bfe4ff'] : muc ? ['#5a6aaa', '#c8d0ff'] : ['#ffd257', '#ffe9a0'] }); }); RA.forEach(r => r.den(1));
  const diem = s => { const q = f(Math.max(0, s)), w = Math.max(0, Math.min(1, (W.k - s) / dai)); q.y += sinN(s * 34 - tg * 6) * .2 * to * .5 * W.song * Math.min(1, w * 4); return q; };
  HX.them(dt => {
    if (W.het || !T.m.parent || !m.con) { T.bo(); [D, F, ...Ch].forEach(x => x && m.bo(x)); RA.forEach(r => r.tat(60)); return 1; } tg += dt / 1000; Q.length = 0;
    for (let j = 0; j < nv; j++) { const u = j / (nv - 1), s = W.k - u * dai, p = diem(s), a = diem(s + .012), b = diem(s - .012), tt = a.sub(b); if (tt.lengthSq() < 1e-8) tt.set(1, 0, 0); tt.normalize(); const r = v3().crossVectors(up, tt), do_ = r.length(), tr = Q[j - 1] ? Q[j - 1].r : r0; if (tr) { if (r.dot(tr) < 0 && !j) { r0.lerp(r.normalize(), Math.min(.25, dt / 160)); r.copy(r0); } else if (r.dot(tr) < 0) r.negate(); r.addScaledVector(tr, Math.max(.04, .75 - do_ * 1.6)); } else if (do_ < .14) r.set(0, 0, 1); r.normalize(); if (!j) r0 = r.clone(); const n = v3().crossVectors(tt, r).normalize(), co = (.36 + .2 * sinN(Math.min(1, u * 1.5 + .12) * 3.1416 * .62)) * Math.pow(Math.max(0, 1 - u), .42) * (s < 0 ? 0 : Math.min(1, s * 14)) * cs * W.a; Q.push({ p, tt, r, n, co });
      for (let i = 0; i < nu; i++) { const kh = roi ? (u * LT * dai / (to * .34)) % 1 : .5, khe = roi && (kh < .12 || kh > .9), g = i / (nu - 1) * 6.28318, c = Math.cos(g), x = sinN(g), bung = c < -.55, gai = c > .96, vay = (i + (j >> 0)) % 2, q = (j * nu + i) * 3, R = co * (roi ? (khe ? .74 : 1) * (gai ? 1.12 + 1.0 * Math.max(0, Math.sin((kh - .1) * 9.4)) * (kh > .12 && kh < .9 ? 1 : 0) : 1 + .05 * vay) : gai ? 1.15 + .75 * (1 - (j % 3) / 2.2) : bung ? .93 : 1 + .05 * vay); P[q] = p.x + (r.x * x + n.x * c) * R; P[q + 1] = Math.max(.02, p.y + (r.y * x + n.y * c) * R); P[q + 2] = p.z + (r.z * x + n.z * c) * R; t.copy(roi && khe ? mau[3] : gai ? mau[3] : roi ? mau[(j % 4 === 0 || vay) ? 1 : 0] : bung ? mau[2] : mau[vay]); if (bung && j % 3 === 0) t.multiplyScalar(.82); C[q] = t.r; C[q + 1] = t.g; C[q + 2] = t.b; } }
    T.xong(); const huong = (x, q, lat, k) => { x.matrix.makeBasis(q.r, q.n, q.tt); x.quaternion.setFromRotationMatrix(x.matrix); x.scale.set(k * lat, k, k); };
    if (D) { D.position.copy(Q[0].p).addScaledVector(Q[0].tt, .3 * D.k26); huong(D, Q[0], 1, Math.max(1e-3, D.k26 * W.a * Math.min(1, W.k * 10) * (W.phong || 1))); if (W.nhin) { const g = D.quaternion.clone(); D.lookAt(W.nhin); nhinK = Math.min(1, nhinK + dt / 200); NH = D.quaternion.clone(); D.quaternion.slerpQuaternions(g, NH, nhinK); } else if (nhinK > 0 && NH) { nhinK = Math.max(0, nhinK - dt / 220); D.quaternion.slerp(NH, nhinK); } } if (F) { const q = Q[nv - 3]; F.position.copy(q.p); huong(F, q, 1, Math.max(1e-3, F.k26 * W.a)); F.visible = W.k > dai * .97; }
    Ch.forEach((x, i) => { if (!x) return; const q = Q[Math.round((i < 2 ? .2 : .58) * (nv - 1))], lat = i % 2 ? -1 : 1; x.position.copy(q.p).addScaledVector(q.r, lat * q.co * .8).addScaledVector(q.n, -q.co * .35); huong(x, q, lat, Math.max(1e-3, x.k26 * W.a * (q.co > .01 ? 1 : 0))); x.rotateX(.5 * sinN(tg * 9 + i * 1.7)); });
    if (set && Math.random() < dt / 70) { const a = Q[Math.random() * nv * .8 | 0], b = Q[Math.random() * nv * .8 | 0]; if (a.co > .05) HX.set(a.p.clone().addScaledVector(a.n, a.co), a.p.clone().add(v3(R26(-1, 1), R26(-.9, .9), R26(-1, 1)).multiplyScalar(to * .7)), { ms: 130, mau: Math.random() < .5 ? '#9fd8ff' : '#fff6c0', to: .7 }); }
  });
  // ló đầu: trườn ra cho thấy rõ đầu và khúc thân rồi khựng lại nhìn địch một nhịp, xong mới lao (di)
  W.lo = async (den, ms, nhin, giu = 260) => { await W.di(ms, 'out', null, den); W.nhin = nhin && (nhin.clone ? nhin.clone() : nhin); await wait(giu); W.nhin = null; };
  W.di = (ms, ease = 'io', moi, den = 1) => { const k0 = W.k; return tw(ms, k => { W.k = k0 + (den - k0) * k; if (moi) moi(k, W.dau()); }, ease); }; W.tat = (ms = 260) => tw(ms, k => { W.a = 1 - k; }, 'in').then(() => { W.het = 1; }); return W;
}
