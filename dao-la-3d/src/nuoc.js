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
const nzN = (a, b) => Math.sin(a * 1.7 + b) * .5 + Math.sin(a * 3.9 - b * 1.3 + 2) * .3 + Math.sin(a * 7.3 + b * 2.1 + 4) * .2;
const muotN = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const MAU_NUOC = ['#1b6fc4', '#45b4ee', '#f4fbff'], MAU_BUN = ['#4a3420', '#8a6440', '#c9a878'];
function tamNan(S, nu, nv) {
  const N = nu * nv, g = new THREE.BufferGeometry(), P = new Float32Array(N * 3), C = new Float32Array(N * 3), I = []; for (let j = 0; j < nv - 1; j++) for (let i = 0; i < nu - 1; i++) { const a = j * nu + i; I.push(a, a + 1, a + nu, a + 1, a + nu + 1, a + nu); }
  g.setIndex(I); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .42, metalness: 0 })); m.frustumCulled = false; S.themVat(m);
  return { m, P, C, xong() { g.attributes.position.needsUpdate = g.attributes.color.needsUpdate = true; g.computeVertexNormals(); }, bo() { m.parent && m.parent.remove(m); g.dispose(); m.material.dispose(); } };
}
// o: { x, huong, cao, rong, dai, vong (bán kính: sóng toả tròn), mau, vat: [{x, z, r}] vật chắn nước phải rẽ quanh }
function nuocNan(S, o) {
  const H = S.hieu, nhe = H.nhe, tr = o.vong != null, nu = nhe ? 24 : tr ? 40 : 36, nv = nhe ? 18 : 28, T = tamNan(S, nu, nv), { P, C } = T, M = (o.mau || MAU_NUOC).map(c => new THREE.Color(c)), t = new THREE.Color(), d = o.huong ? o.huong.clone().setY(0).normalize() : v3(1, 0, 0), sd = Math.random() * 20;
  // trọng số Catmull-Rom của từng hàng điểm theo 10 điểm khống chế
  const B = Array.from({ length: nv }, (_, j) => { const f = j / (nv - 1) * 9, i = Math.min(8, f | 0), x = f - i, a = x * x, b = a * x; return [i, -.5 * b + a - .5 * x, 1.5 * b - 2.5 * a + 1, -1.5 * b + 2 * a + .5 * x, .5 * b - .5 * a]; });
  const W = { x: o.x.x, z: o.x.z, d, p: o.p || 0, k: o.k == null ? 1 : o.k, cao: o.cao || 1.5, rong: o.rong || 1.6, dai: o.dai || (o.cao || 1.5) * .9, r: o.vong || 0, vat: o.vat || [], het: 0, den(p, ms, e) { const a = W.p; return tw(ms, k => { W.p = a + (p - a) * k; }, e || 'lin'); }, tat(ms = 420) { return W.den(5, ms, 'lin').then(() => { W.het = 1; }); }, dinh(off = 0) { const i = Math.round((Math.max(-1, Math.min(1, off / W.rong)) * .5 + .5) * (nu - 1)), j = Math.round(nv * .42), q = (j * nu + i) * 3; return v3(P[q], P[q + 1], P[q + 2]); } };
  const nb = nhe ? 6 : 13, bot = Array.from({ length: nb }, () => H._m('khoi', o.bot || (o.mau ? o.mau[2] : '#ffffff'), 1.1)), vo = new Uint8Array(nu), X = new Float64Array(10), Y = new Float64Array(10); let tg = 0;
  HX.them(dt => {
    if (W.het || !T.m.parent) { T.bo(); H._bo(bot); return 1; } tg += dt / 1000; const nuot = Math.max(0, W.p);
    for (let i = 0; i < nu; i++) {
      const u = i / (nu - 1), e = u * 2 - 1, L = e * W.rong, g = u * 6.28318, nn = tr ? nzN(Math.sin(g) * 2.2 + sd, Math.cos(g) * 2 + tg * 1.6) : nzN(L * 1 + sd, tg * 1.7), n2 = tr ? nzN(Math.sin(g) * 5 + sd, Math.cos(g) * 5 - tg * 2.5) : nzN(L * 1.7 + sd, tg * 2.6), f = tr ? 1 : Math.pow(Math.max(0, 1 - e * e), .42);
      const q = Math.min(5, Math.max(0, nuot + nn * .42 * muotN(.3, 1.2, nuot) * (1 - muotN(4.4, 5, nuot)) - (tr ? 0 : .45 * e * e * muotN(1, 2, nuot) * (1 - muotN(4, 5, nuot))))), a = Math.min(4, q | 0), x = q - a, kx = x * x * (3 - 2 * x), A = SONG_K[a], D = SONG_K[a + 1], h = W.cao * W.k * f * (1 + (tr ? .34 : .16) * n2), lui = tr ? 0 : -.42 * e * e * W.cao;
      for (let c = 0; c < 10; c++) { X[c] = A[0][c] + (D[0][c] - A[0][c]) * kx; Y[c] = A[1][c] + (D[1][c] - A[1][c]) * kx; }
      const bung = tr ? 0 : e * W.rong * (1 + .16 * muotN(2.6, 4, q)), ca = Math.cos(g), sa = Math.sin(g);
      for (let j = 0; j < nv; j++) {
        const [b, w0, w1, w2, w3] = B[j], v = j / (nv - 1), i0 = b ? b - 1 : 0, i3 = b < 8 ? b + 2 : 9; let cx = X[i0] * w0 + X[b] * w1 + X[b + 1] * w2 + X[i3] * w3, cy = Y[i0] * w0 + Y[b] * w1 + Y[b + 1] * w2 + Y[i3] * w3; const giua = Math.sin(v * 3.1416);
        // gợn chạy từ chân sóng lên ngọn rồi đổ ra trước
        const gon = Math.sin(v * 17 - tg * 11 + nn * 2.5 + L) * giua; cy += gon * .034 + .03 * giua * Math.sin((tr ? g * 5 : L * 3.1) + v * 5 - tg * 6 + nn * 3); cx += gon * .022 + n2 * .16 * v * v * v * (1 + muotN(2.5, 4, q) * 1.6);
        // bọt: bám ngọn lúc dựng, dồn ra mép trước lúc trải
        const ng = Math.exp(-Math.pow((v - .53) / .105, 2)) * muotN(.5, 1.2, q) * (1 - muotN(3.3, 4, q)), mep = muotN(.76, .9, v) * muotN(2.7, 3.5, q), ho = nzN((tr ? Math.sin(g) * 6 : L * 2.6) + sd, v * 9 - tg * 3.2), fo = muotN(.42, .6, Math.max(ng, mep) + ho * .34 + muotN(3, 3.8, q) * .1); cy += fo * .035 * f;
        // gân nước sáng chạy ngoằn ngoèo trên lưng sóng, trôi theo chiều chảy
        const gan = (1 - muotN(.05, .13, Math.abs(nzN((tr ? Math.sin(g) * 4 : L * 1.25) + sd + .5 * Math.sin(v * 9 - tg * 3), v * 4.6 - tg * 2.6)))) * giua * muotN(.3, .8, q) * (1 - muotN(4, 4.8, q)); let px, pz, py = cy * h; const R = tr ? Math.max(.02, W.r + cx * W.dai) : cx * W.dai * (.4 + .6 * f) + lui;
        if (tr) { px = W.x + ca * R; pz = W.z + sa * R; } else { px = W.x + d.x * R - d.z * bung; pz = W.z + d.z * R + d.x * bung; }
        for (const o2 of W.vat) { const dx = px - o2.x, dz = pz - o2.z, l = Math.hypot(dx, dz) || .01; if (l < o2.r) { const z = o2.r - l; px += dx / l * z * .8; pz += dz / l * z * .8; py += z * (o2.len == null ? .55 : o2.len) * Math.min(1, py * 3 + .2); } }
        const k = (j * nu + i) * 3; P[k] = px; P[k + 1] = py; P[k + 2] = pz; t.copy(M[0]).lerp(M[1], Math.min(1, Math.max(0, .18 + cy * .62 + gon * .3 + muotN(3, 4, q) * .35))).lerp(M[2], Math.max(fo, .62 * gan)); C[k] = t.r; C[k + 1] = t.g; C[k + 2] = t.b;
      }
      // ngọn vỡ: bọt tách ra, giọt bắn về trước rồi rơi
      if (q > 2.5 && !vo[i]) { vo[i] = 1; if (i % (nhe ? 3 : 1) === 0 && f > .3) { const k = (Math.round(nv * .55) * nu + i) * 3, hx = tr ? ca : d.x, hz = tr ? sa : d.z; for (let z = 0; z < 2; z++) H._h(z ? 'khoi' : 'giot', P[k], P[k + 1], P[k + 2], hx * R26(1, 3.4) * W.dai + R26(-.5, .5), R26(1, 3.2), hz * R26(1, 3.4) * W.dai + R26(-.5, .5), (z ? .13 : .2) * Math.min(1.7, .6 + W.cao * .4) * R26(.7, 1.3), z ? (o.mau ? o.mau[2] : '#ffffff') : (o.mau || MAU_NUOC)[1], { l: .8, g: 11 }); } } else if (q < 1.5) vo[i] = 0;
    }
    bot.forEach((m, i) => { const u = (i + .5 + .3 * Math.sin(i * 7)) / nb, q = nuot, v = q < 3 ? .5 + .06 * Math.sin(i * 5 + tg * 3) : .9, k = (Math.round(v * (nv - 1)) * nu + Math.round(u * (nu - 1))) * 3, s = W.k * Math.min(.3, .1 + W.cao * .06) * (.65 + .5 * Math.abs(Math.sin(i * 3.1))) * muotN(.7, 1.4, q) * (1 - muotN(3.9, 4.8, q)) * (tr ? .7 : Math.pow(1 - Math.pow(u * 2 - 1, 2), .4)); m.x = P[k]; m.y = P[k + 1] + s * .3; m.z = P[k + 2]; m.a = s * 1.25; m.b = s * .8; m.c = s; });
    T.xong();
  }); return W;
}
// vệt rẽ nước: hai bờ nước dựng lên hai bên chỗ vật vừa lướt qua, toè rộng dần rồi xẹp
function reNuoc(S, lay, o = {}) {
  const H = S.hieu, nu = H.nhe ? 13 : 17, nv = H.nhe ? 18 : 30, T = tamNan(S, nu, nv), { P, C } = T, M = (o.mau || MAU_NUOC).map(c => new THREE.Color(c)), t = new THREE.Color(), L = [], giu = (o.giu || 620) / 1000, cao = o.cao || .8, rg = o.rong || .9; let tg = 0, mo = 1, cu = null, dg = 0; const W = { tat() { mo = 0; } };
  HX.them(dt => {
    tg += dt / 1000; if (!T.m.parent) { T.bo(); return 1; } if (mo) { const p = lay(); if (!cu || p.distanceTo(cu) > .1) { dg += cu ? p.distanceTo(cu) : 0; L.unshift({ x: p.x, z: p.z, t: tg, s: dg }); cu = p.clone(); if (L.length > 90) L.pop(); } else if (L[0]) { L[0].t = tg; } } while (L.length && tg - L[L.length - 1].t > giu) L.pop(); if (!mo && L.length < 2) { T.bo(); return 1; } T.m.visible = L.length > 2; if (!T.m.visible) return;
    for (let j = 0; j < nv; j++) {
      const f = j / (nv - 1) * (L.length - 1), i0 = Math.min(L.length - 2, f | 0), x = f - i0, A = L[i0], B = L[i0 + 1], A0 = L[Math.max(0, i0 - 4)], B1 = L[Math.min(L.length - 1, i0 + 5)], sg = A.s + (B.s - A.s) * x, dau = muotN(0, .12, j / (nv - 1)) * (1 - muotN(.72, 1, j / (nv - 1))); let dx = A0.x - B1.x, dz = A0.z - B1.z; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; const px = A.x + (B.x - A.x) * x, pz = A.z + (B.z - A.z) * x, k = Math.min(1, (tg - A.t - (B.t - A.t) * x) / giu), h = cao * dau * Math.sin(3.1416 * Math.pow(k, .55)) * (1 + .3 * nzN(sg * 1.5, tg * 2.4)), w = rg * (.2 + .9 * Math.pow(k, .6)) * (1 + .14 * nzN(sg * 1.1 + 5, tg)) * (1 - .25 * muotN(.8, 1, k));
      for (let i = 0; i < nu; i++) { const e = i / (nu - 1) * 2 - 1, a = Math.abs(e), s = e < 0 ? -1 : 1, bo = a < .78 ? Math.pow(a / .78, 2.6) : 1 - Math.pow((a - .78) / .22, 1.6), gon = Math.sin(a * 8 - tg * 12 + sg * 2.4), y = -.03 + (.06 * (1 - k) + h * bo + gon * .025 * h) * (a > .99 ? 0 : 1), q = (j * nu + i) * 3, r = w * (a < .78 ? a : .78 + (a - .78) * 1.5 - .1 * bo) + n2r(px, pz, a) * k; P[q] = px - dz * s * r; P[q + 1] = y; P[q + 2] = pz + dx * s * r; t.copy(M[0]).lerp(M[1], Math.min(1, .3 + bo * .6 + gon * .15)).lerp(M[2], muotN(.45, .62, bo * .9 + nzN(sg * 1.7 + s, a * 4 - tg * 3) * .3 - .22 + (a > .78 ? .15 : 0))); C[q] = t.r; C[q + 1] = t.g; C[q + 2] = t.b; }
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
    for (let i = 0; i < nu; i++) { const g = i / (nu - 1) * 6.28318, ca = Math.cos(g), sa = Math.sin(g), R = W.r * W.k * (1 + .2 * nzN(ca * 1.9 + sd, sa * 1.9 + tg * .5));
      for (let j = 0; j < nv; j++) { const v = j / (nv - 1), q = (j * nu + i) * 3, gon = Math.sin(v * 15 - tg * 7 + .7 * nzN(ca * 2 + sd, sa * 2 + v * 2)), mep = muotN(.8, .93, v) * (1 - muotN(.955, 1, v)), y = -.03 + (.08 + gon * .035 * W.song * (1 - v * .6) + .05 * mep) * (v > .97 ? 0 : 1) * Math.min(1, W.k * 2); P[q] = W.x + ca * R * v; P[q + 1] = y; P[q + 2] = W.z + sa * R * v;
        const gan = 1 - muotN(.05, .14, Math.abs(nzN(ca * v * 3.2 + sd, sa * v * 3.2 + tg * .8))), c = t.copy(M[0]).lerp(M[1], .45 + gon * .38).lerp(M[2], Math.max(mep * (.75 + .25 * gon), .55 * gan * (1 - mep))); C[q] = c.r; C[q + 1] = c.g; C[q + 2] = c.b; } }
    T.xong();
  }); return W;
}
// chùm đèn pha nặn bằng đất: nón đất màu kem có khía, loe dần về phía b, miệng lượn sóng. a, b: hàm trả điểm
function chumSang(S, a, b, o = {}) {
  const nu = 33, nv = 8, T = tamNan(S, nu, nv), { P, C } = T, M = (o.mau || ['#fff3b8', '#ffd84a', '#ffffff']).map(c => new THREE.Color(c)), t = new THREE.Color(), W = { k: 0, a: 1, tat(ms = 200) { return tw(ms, k => { W.a = 1 - k; }, 'in').then(() => { W.het = 1; }); } }; let tg = 0; tw(140, k => { W.k = k; }, 'out'); T.m.material.emissive = new THREE.Color('#8a7020'); T.m.castShadow = false;
  HX.them(dt => {
    if (W.het || !T.m.parent) { T.bo(); return 1; } tg += dt / 1000; const A = a(), B = b(), d = B.clone().sub(A), L = d.length() * W.k; d.normalize(); const u = v3(-d.z, 0, d.x).normalize(), w = u.clone().cross(d).normalize();
    for (let i = 0; i < nu; i++) { const g = i / (nu - 1) * 6.28318, kh = Math.sin(g * 8); for (let j = 0; j < nv; j++) { const v = j / (nv - 1), q = (j * nu + i) * 3, r = ((o.r0 || .16) + ((o.r || .85) - (o.r0 || .16)) * v) * W.a * (1 + .07 * kh), l = L * v * (1 + .1 * v * kh + .03 * Math.sin(tg * 30 + i)); for (let c = 0; c < 3; c++) { const e = 'xyz'[c]; P[q + c] = A[e] + d[e] * l + (u[e] * Math.cos(g) + w[e] * Math.sin(g)) * r; } P[q + 1] = Math.max(.03, P[q + 1]); t.copy(M[kh > 0 ? 0 : 1]).lerp(M[2], j === nv - 1 ? .8 : .25 * (1 - v)); C[q] = t.r; C[q + 1] = t.g; C[q + 2] = t.b; } }
    T.xong();
  }); return W;
}
