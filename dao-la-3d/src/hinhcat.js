// ===== Thú hình cắt: con nào chưa nặn 3D thì đứng trên sân bằng tấm bìa cắt từ chính hình vẽ của game =====
/* Nạp sau src/san3.js. new ConCat(u, scene) dùng y như new Con(u, scene) (cần ba hàm luoi, chatLieu, hinh tách ra từ constructor của Con). Dùng được cả động tác riêng DIEN[id] của dáng gốc.
   await CAT.chuan([{id, evo}...]) lúc màn chờ: dựng trước cho cả sáu con.
   CAT.dung(id, evo): dựng sẵn hình của một dáng (nhớ đệm). CAT.bo([các khoá id+evo muốn giữ]): bỏ hình trên máy vẽ khi hết trận.
   Tấm bìa: mặt trước là hình vẽ dập nổi nhẹ, viền kem, cạnh bìa nhiều lớp, mặt sau tối và lật ngang, chân cắm vào một cục đất nặn. Một con một lượt vẽ, dưới 3 nghìn tam giác */
const CAT = (() => {
  const { abs, sqrt, min, max, floor, round, hypot, sin, cos, sign, pow, atan2 } = Math, kep = (v, a, b) => v < a ? a : v > b ? b : v; // giữ hàm toán ở gần: vòng lặp chạy cả trăm nghìn điểm
  return {
  N: 512, M: 256, O: 250,   // cạnh ảnh (px), cạnh lưới dò viền, số đơn vị hình vẽ trên cạnh ảnh (ô 200 x 200 của hình vẽ nằm giữa)
  K: .0096, DAY: .1, VIEN: 5.6, GOM: 13, // cỡ thật của một đơn vị hình vẽ, độ dày bìa, viền kem rộng bao nhiêu, khe hẹp hơn hai lần số này thì lấp kem
  KEM: [246, 230, 196], DAT: { lua: '#b5583a', co: '#7f9a4a', dat: '#b98a4e', dien: '#c99a3c', nuoc: '#5c92a3', gio: '#7fa79a' }, // màu cục đất dưới chân theo hệ
  NGA: [3, .42, 30],        // ngả ra sau: độ gốc, thêm bao nhiêu phần góc ngước của máy, nhiều nhất
  kho: new Map(), so: { ms: 0, n: 0 },

  // ---- vẽ hình một lần, nhớ chỗ mấy con mắt ----
  ve(id, evo) {
    const { N, O } = this, q = N / O, le = (O - 200) / 2, c = mkCanvas(N, N), g = c.getContext('2d', { willReadFrequently: true }), mat = []; g.scale(q, q); g.translate(le, le); const a = pen(g), eye = a.eye;
    a.eye = (x, y, r, o = {}) => { const t = g.getTransform(), X = t.a * x + t.c * y + t.e, Y = t.b * x + t.d * y + t.f; mat.push({ x: X, y: Y, r: r * hypot(t.a, t.b), goc: atan2(t.b, t.a), w: o.w ? 1 : 0 }); return eye(x, y, r, o); };
    if (evo === 2 && DRAWB[id]) DRAWB[id](a); else DRAW[id](a, evo ? 1 : 0); return { d: g.getImageData(0, 0, N, N).data, mat };
  },
  // bình phương khoảng cách từ mỗi ô tới ô gần nhất có f = 0 (f chỉ gồm 0 và số khác 0): quét dọc hai lượt rồi quét ngang bằng bao parabol
  xaNhat(f) {
    const n = this.M, X = 1e4, g = new Float32Array(n * n), v = new Int32Array(n), z = new Float64Array(n + 1), a = new Float32Array(n); for (let x = 0; x < n; x++) g[x] = f[x] === 0 ? 0 : X; for (let i = n; i < n * n; i++) g[i] = f[i] === 0 ? 0 : g[i - n] + 1; for (let i = n * n - n - 1; i >= 0; i--) { const t = g[i + n] + 1; if (t < g[i]) g[i] = t; }
    for (let y = 0; y < n; y++) { const o = y * n; let k = -1; for (let i = 0; i < n; i++) { const t = g[o + i]; if (t >= X) continue; const fi = t * t; a[i] = fi; let s = -1e20; while (k >= 0) { const p = v[k]; s = (fi + i * i - a[p] - p * p) / (2 * (i - p)); if (s > z[k]) break; k--; } if (k < 0) s = -1e20; k++; v[k] = i; z[k] = s; z[k + 1] = 1e20; } if (k < 0) { f.fill(1e9, o, o + n); continue; } let j = 0; for (let i = 0; i < n; i++) { while (z[j + 1] < i) j++; const p = v[j]; f[o + i] = (i - p) * (i - p) + a[p]; } } return f;
  },
  // nhoè hộp hai chiều, bán kính r. Rìa ảnh toàn nền nên chép nguyên
  nhoe(s, r) { const n = this.M, L = n * n, t = new Float32Array(s), o = new Float32Array(s), w = 1 / (2 * r + 1); for (let y = 0; y < n; y++) { const b = y * n; let m = 0; for (let i = 0; i < 2 * r + 1; i++) m += s[b + i]; for (let i = b + r, e = b + n - r - 1; i < e; i++) { t[i] = m * w; m += s[i + r + 1] - s[i - r]; } } const m = new Float32Array(n); for (let i = 0; i < (2 * r + 1) * n; i++) m[i % n] += t[i]; for (let y = r; y < n - r - 1; y++) { const b = y * n, c = b + (r + 1) * n, d = b - r * n; for (let x = 0; x < n; x++) { o[b + x] = m[x] * w; m[x] += t[c + x] - t[d + x]; } } return o; },
  // vùng bìa: nới hình ra một viền, lấp khe hẹp, mảnh rời thì bắc cầu kem sang. Trả về trường số > 0 là trong bìa (đơn vị ô lưới)
  vung(al) {
    const n = this.M, u = n / this.O, b = this.VIEN * u, R = this.GOM * u, L = n * n, f = new Float32Array(L); for (let i = 0; i < L; i++) f[i] = al[i] > .4 ? 0 : 1; this.xaNhat(f);
    const g = new Float32Array(L), R2 = R * R, Rb = R - b; for (let i = 0; i < L; i++) g[i] = f[i] < R2 ? 1 : 0; this.xaNhat(g); for (let i = 0; i < L; i++) { if (f[i] > R2) { g[i] = -Rb; continue; } const t = sqrt(g[i]) - Rb, q = b - sqrt(f[i]); g[i] = t > q ? t : q; }
    const h = n >> 1, nh = new Uint8Array(h * h), ds = [], st = new Int32Array(h * h); for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < h; x++, i++) nh[i] = g[x * 2 + y * 2 * n] > 0 ? 1 : 0; for (let i = 0; i < h * h; i++) if (nh[i] === 1) { let k = 1, s = 0; const ria = []; st[0] = i; nh[i] = 2; while (k) { const j = st[--k]; s++; let r = 0; for (let v = 0; v < 4; v++) { const m = v === 0 ? j - 1 : v === 1 ? j + 1 : v === 2 ? j - h : j + h, q = nh[m]; if (q === 1) { nh[m] = 2; st[k++] = m; } else if (!q) r = 1; } if (r) ria.push((j % h) * 2 + (j / h | 0) * 2 * n); } ds.push({ s, ria }); }
    ds.sort((a, c) => c.s - a.s); const chinh = ds.shift(); let con = ds.filter(o => o.s > 4); this.roi = con.length; while (con.length) { // mảnh nào gần nhất thì nối trước
      let m = null; for (const o of con) for (let i = 0; i < o.ria.length; i++) { const p = o.ria[i], x = p % n, y = p / n | 0; for (const c of chinh.ria) { const dx = c % n - x, dy = (c / n | 0) - y, d = dx * dx + dy * dy; if (!m || d < m.d) m = { d, o, x, y, x1: c % n, y1: c / n | 0 }; } }
      const { x, y, x1, y1 } = m, w = b * 1.15, dx = x1 - x, dy = y1 - y, l2 = dx * dx + dy * dy || 1; for (let Y = max(0, floor(min(y, y1) - w - 3)); Y <= min(n - 1, max(y, y1) + w + 3); Y++) for (let X = max(0, floor(min(x, x1) - w - 3)); X <= min(n - 1, max(x, x1) + w + 3); X++) { const t = kep(((X - x) * dx + (Y - y) * dy) / l2, -.25, 1.25), q = w + 3.5 * abs(t - .5) - hypot(X - x - dx * t, Y - y - dy * t), i = X + Y * n; if (q > g[i]) g[i] = q; }
      chinh.ria.push(...m.o.ria); con = con.filter(o => o !== m.o); }
    return this.nhoe(g, 1);
  },
  // dò đường bao ngoài cùng (marching squares, bước 2 ô), thưa điểm còn dưới han
  bao(g, han = 215) {
    const n = this.M, B = 2, m = n / B, h = new Float32Array(m * m).fill(-1), tiep = new Int32Array(m * m * 2).fill(-1), X = new Float32Array(m * m * 2), Y = new Float32Array(m * m * 2); for (let y = 1; y < m - 1; y++) for (let x = 1; x < m - 1; x++) h[x + y * m] = g[x * B + y * B * n];
    const T = i => { const a = h[i], t = a / (a - h[i + 1]); X[i * 2] = (i % m + t) * B; Y[i * 2] = (i / m | 0) * B; return i * 2; }, L = i => { const a = h[i], t = a / (a - h[i + m]); X[i * 2 + 1] = (i % m) * B; Y[i * 2 + 1] = ((i / m | 0) + t) * B; return i * 2 + 1; }; // cạnh trên, cạnh trái của ô i; cạnh dưới là T(i + m), cạnh phải là L(i + 1)
    for (let y = 0; y < m - 1; y++) for (let x = 0; x < m - 1; x++) { const i = x + y * m, k = (h[i] > 0 ? 1 : 0) | (h[i + 1] > 0 ? 2 : 0) | (h[i + m + 1] > 0 ? 4 : 0) | (h[i + m] > 0 ? 8 : 0); if (k === 0 || k === 15) continue;
      if (k === 1) tiep[T(i)] = L(i); else if (k === 2) tiep[L(i + 1)] = T(i); else if (k === 3) tiep[L(i + 1)] = L(i); else if (k === 4) tiep[T(i + m)] = L(i + 1); else if (k === 5) { tiep[T(i)] = L(i + 1); tiep[T(i + m)] = L(i); } else if (k === 6) tiep[T(i + m)] = T(i); else if (k === 7) tiep[T(i + m)] = L(i); else if (k === 8) tiep[L(i)] = T(i + m); else if (k === 9) tiep[T(i)] = T(i + m); else if (k === 10) { tiep[L(i)] = T(i); tiep[L(i + 1)] = T(i + m); } else if (k === 11) tiep[L(i + 1)] = T(i + m); else if (k === 12) tiep[L(i)] = L(i + 1); else if (k === 13) tiep[T(i)] = L(i + 1); else tiep[L(i)] = T(i); }
    let hay = null, hs = 0; for (let i = 0; i < tiep.length; i++) if (tiep[i] >= 0) { const l = []; let j = i, s = 0; while (tiep[j] >= 0) { l.push(j); const k = tiep[j]; tiep[j] = -1; s += X[j] * Y[k] - X[k] * Y[j]; j = k; } if (abs(s) > hs && (!hay || s * hay.dau > 0 || abs(s) > hs)) { hs = abs(s); hay = l; hay.dau = sign(s); } }
    let P = hay.map(i => [X[i], Y[i]]); const u = this.O / n; P = P.map(p => [p[0] * u, p[1] * u]); let th = .2, Q; do { Q = this.thua(P, th); th *= 1.3; } while (Q.length > han); let s = 0; for (let i = 0; i < Q.length; i++) { const a = Q[i], b = Q[(i + 1) % Q.length]; s += a[0] * b[1] - b[0] * a[1]; } if (s < 0) Q.reverse(); return Q; // s > 0: theo chiều kim đồng hồ khi nhìn (trục y xuống)
  },
  thua(P, th) { const n = P.length, giu = new Uint8Array(n), st = []; let xa = 0, xd = 0; for (let i = 1; i < n; i++) { const d = (P[i][0] - P[0][0]) ** 2 + (P[i][1] - P[0][1]) ** 2; if (d > xd) { xd = d; xa = i; } } giu[0] = giu[xa] = 1; st.push([0, xa], [xa, n]); while (st.length) { const [a, b] = st.pop(), p = P[a], q = P[b % n], dx = q[0] - p[0], dy = q[1] - p[1], l = hypot(dx, dy) || 1; let m = 0, k = -1; for (let i = a + 1; i < b; i++) { const d = abs((P[i][0] - p[0]) * dy - (P[i][1] - p[1]) * dx) / l; if (d > m) { m = d; k = i; } } if (m > th) { giu[k] = 1; st.push([a, k], [k, b]); } } return P.filter((_, i) => giu[i]); },
  // cắt đa giác (trục y lên, ngược chiều kim đồng hồ) thành từng dải ngang rồi cắt tai từng dải: bìa uốn theo dải mà không hở. Trả về chỉ số tam giác
  catTai(P, muc) {
    const T = [], n = P.length, dai = y => { let k = 0; while (k < muc.length && y > muc[k]) k++; return k; }; const D = P.map(p => p[2] != null ? -1 : dai(p[1])); // p[2]: điểm nằm đúng vạch thứ mấy
    const dt = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    const tai = l => { let i = 0, dem = 0; l = l.slice(); while (l.length > 3 && dem < l.length * 2) { const m = l.length, a = l[(i + m - 1) % m], b = l[i % m], c = l[(i + 1) % m], A = P[a], B = P[b], C = P[c], s = dt(A, B, C); let ok = s > 1e-9; if (ok) for (const j of l) { if (j === a || j === b || j === c) continue; const q = P[j]; if (dt(A, B, q) >= -1e-9 && dt(B, C, q) >= -1e-9 && dt(C, A, q) >= -1e-9) { ok = false; break; } } if (ok) { T.push(a, b, c); l.splice(i % m, 1); dem = 0; i++; } else { i++; dem++; } if (l.length) i %= l.length; } if (l.length === 3) T.push(...l); };
    for (let k = 0; k <= muc.length; k++) { // gom các đoạn viền nằm trong dải k, nối đầu đoạn theo vạch
      const trong = i => D[i] === k || D[i] === -1 && (P[i][2] === k || P[i][2] === k - 1); if (!P.some((_, i) => D[i] === k)) { if (!P.some((p, i) => D[i] === -1 && p[2] === k) || !P.some((p, i) => D[i] === -1 && p[2] === k - 1)) continue; }
      const doan = []; let bd = -1; for (let i = 0; i < n; i++) if (D[i] === -1 && trong(i)) { bd = i; break; } if (bd < 0) { tai(P.map((_, i) => i)); continue; }
      const giua = (a, b) => { const y = (P[a][1] + P[b][1]) / 2; return dai(y) === k; }; let l = null; for (let j = 0; j < n; j++) { const a = (bd + j) % n, b = (a + 1) % n; if (trong(a) && trong(b) && giua(a, b)) { if (!l) { l = [a]; doan.push(l); } l.push(b); if (D[b] === -1) l = null; } else l = null; }
      const dau = new Map(), cap = new Map(); for (const d of doan) dau.set(d[0], d); for (const v of [k, k - 1]) { const e = []; for (const d of doan) for (const i of [d[0], d[d.length - 1]]) if (P[i][2] === v) e.push(i); e.sort((a, b) => P[a][0] - P[b][0]); for (let i = 0; i + 1 < e.length; i += 2) { cap.set(e[i], e[i + 1]); cap.set(e[i + 1], e[i]); } }
      const xong = new Set(); for (const d0 of doan) { if (xong.has(d0)) continue; const v = []; let d = d0, g = 0; while (d && !xong.has(d) && g++ < 99) { xong.add(d); v.push(...d); d = dau.get(cap.get(d[d.length - 1])); } tai(v); }
    }
    return T;
  },

  // ---- dựng cả con: ảnh, hình khối, khớp ----
  dung(id, evo = 0) {
    const ky = id + (+evo || ''), co = this.kho.get(ky); if (co) return co; const t0 = performance.now(), { N, M, O, K } = this, { d, mat } = this.ve(id, +evo || 0);
    // độ trong và nét mực ở lưới nhỏ
    const al = new Float32Array(M * M), hh = new Float32Array(M * M); for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) { const o = (x + y * N) * 8, o2 = o + N * 4, a0 = d[o + 3], a1 = d[o + 7], a2 = d[o2 + 3], a3 = d[o2 + 7], w = a0 + a1 + a2 + a3, i = x + y * M; if (!w) { hh[i] = .34; continue; } const l = ((d[o] * a0 + d[o + 4] * a1 + d[o2] * a2 + d[o2 + 4] * a3) * .35 + (d[o + 1] * a0 + d[o + 5] * a1 + d[o2 + 1] * a2 + d[o2 + 5] * a3) * .5 + (d[o + 2] * a0 + d[o + 6] * a1 + d[o2 + 2] * a2 + d[o2 + 6] * a3) * .15) / w, a = w / 1020; al[i] = a; hh[i] = a * kep((l - 34) / 42, 0, 1) + (1 - a) * .34; }
    const F = this.vung(al), P0 = this.bao(F), h1 = this.nhoe(this.nhoe(hh, 1), 1), h2 = this.nhoe(this.nhoe(hh, 4), 3);
    // ảnh: màu trên nền kem, kênh cuối là độ nổi
    const px = new Uint8Array(N * N * 4), [kr, kg, kb] = this.KEM, hn = new Float32Array(M * M), kn = new Float32Array(M * M); for (let i = 0; i < M * M; i++) { hn[i] = (h1[i] + h2[i]) * 127.5; kn[i] = 1 - .5 * kep((.34 - (h1[i] + h2[i]) * .5) * 4, 0, .5); } // hn: độ nổi, kn: kem tối đi sát mép hình
    new Uint32Array(px.buffer).fill((Math.round(.34 * 255) * 16777216 + kb * 65536 + kg * 256 + kr) >>> 0); for (let Y = 2; Y < M - 2; Y++) for (let X = 2; X < M - 2; X++) { const i = X + Y * M; if (F[i] < -4) continue; const c = kn[i], h0 = hn[i] * .6; for (let v = 0; v < 2; v++) { const ky = hn[v ? i + M : i - M] * .2; for (let t = 0; t < 2; t++) { const o = (X * 2 + t + (Y * 2 + v) * N) * 4, w = d[o + 3]; px[o + 3] = h0 + ky + hn[t ? i + 1 : i - 1] * .2; if (w === 255) { px[o] = d[o]; px[o + 1] = d[o + 1]; px[o + 2] = d[o + 2]; } else { const a = w / 255, b = (1 - a) * (w ? 1 : c); px[o] = d[o] * a + kr * b; px[o + 1] = d[o + 1] * a + kg * b; px[o + 2] = d[o + 2] * a + kb * b; } } } }
    const tx = new THREE.DataTexture(px, N, N, THREE.RGBAFormat, THREE.UnsignedByteType); tx.generateMipmaps = true; tx.minFilter = THREE.LinearMipmapLinearFilter; tx.magFilter = THREE.LinearFilter; tx.anisotropy = 4; tx.needsUpdate = true;
    // khung của hình vẽ (không tính viền)
    let x0 = M, x1 = 0, y0 = M, y1 = 0; for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) if (al[x + y * M] > .4) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } const e = O / M; x0 *= e; x1 = (x1 + 1) * e; y0 *= e; y1 = (y1 + 1) * e;
    // chỗ chạm đất: phần hình nằm trong 7% dưới cùng
    let c0 = 1e9, c1 = -1e9; for (let y = floor((y1 - (y1 - y0) * .075) / e); y < y1 / e; y++) for (let x = 0; x < M; x++) if (al[x + y * M] > .4) { c0 = min(c0, x * e); c1 = max(c1, x * e + e); }
    const day = y1 + 4.2, gx = (x0 + x1) / 2, X = x => (x - gx) * K, Y = y => (day - y) * K, cao = Y(y0), rong = (x1 - x0) * K; const cx = X((c0 + c1) / 2), rx = kep((c1 - c0) * K * .5 + .1, .27, .82), rz = kep(rx * .4, .19, .26);
    // mắt: tâm, bán kính, màu da quanh mắt để chớp
    const ms = mat.filter(o => o.r > 5 && o.r < 44).slice(0, 4).map(o => { const dem = new Map(); for (const k of [1.42, 1.62, 1.85]) for (let i = 0; i < 20; i++) { const g = i * .314, x = round(o.x + cos(g) * o.r * k), y = round(o.y + sin(g) * o.r * k * 1.05); if (x < 0 || y < 0 || x >= N || y >= N) continue; const p = (x + y * N) * 4; if (d[p + 3] < 250 || d[p] + d[p + 1] + d[p + 2] < 190) continue; const ky = (d[p] >> 4) * 256 + (d[p + 1] >> 4) * 16 + (d[p + 2] >> 4), v = dem.get(ky) || [0, 0, 0, 0]; v[0]++; v[1] += d[p]; v[2] += d[p + 1]; v[3] += d[p + 2]; dem.set(ky, v); } let b = null; for (const v of dem.values()) if (!b || v[0] > b[0]) b = v; return b && { v: [o.x / N, o.y / N, o.r / N, o.goc], da: [b[1] / b[0] / 255, b[2] / b[0] / 255, b[3] / b[0] / 255] }; }).filter(Boolean);
    const mx = ms.length ? ms.slice(0, 2).reduce((s, o) => s + o.v[0], 0) / min(2, ms.length) * O : gx, my = ms.length ? ms.slice(0, 2).reduce((s, o) => s + o.v[1], 0) / min(2, ms.length) * O : y0 + (y1 - y0) * .4;
    const o = { ky, he: SPECIES[id].el, tx, mat: ms, cao, rong, geo: null, xuong: [['goc', -1, 0, 0, 0], ['bia', 0, 0, .05, 0], ['than', 1, 0, cao * .22, 0], ['dau', 2, 0, cao * .56, 0], ['mat', 3, X(mx), Y(my), .06], ['nham', 3, X(mx), Y(my), .06], ['thua', 2, 0, cao * .5, .1]], diem: { cao: cao + .04, tam: [0, cao * .5, 0], mieng: [X(mx), Y(my) - cao * .13, .1], tay: [rong * .34, cao * .42, .08], beo: kep(rong * .4, .45, .8) } };
    o.geo = this.khoi(P0.map(p => [X(p[0]), Y(p[1]), p[0] / O, p[1] / O]).reverse(), o, { cx, rx, rz }); o.ms = performance.now() - t0; this.so.ms += o.ms; this.so.n++; this.kho.set(ky, o); return o;
  },
  khoi(P0, o, { cx, rx, rz }) {
    const H = o.cao, muc = [.12, .26, .4, .55, .7, .85].map(k => k * H + .00137), W = y => { const k = y / H, m = (a, b) => kep((k - a) / (b - a), 0, 1); return k < .5 ? [1, 2, m(.12, .4)] : [2, 3, m(.55, .85)]; }; // khớp dưới, khớp trên, phần của khớp trên
    // chèn điểm ở mỗi vạch ngang
    const P = [], U = []; for (let i = 0; i < P0.length; i++) { const a = P0[i], b = P0[(i + 1) % P0.length]; P.push([a[0], a[1]]); U.push([a[2], a[3]]); const c = []; muc.forEach((y, k) => { if ((a[1] - y) * (b[1] - y) < 0) c.push([(y - a[1]) / (b[1] - a[1]), k]); }); c.sort((p, q) => p[0] - q[0]); for (const [t, k] of c) { P.push([a[0] + (b[0] - a[0]) * t, muc[k], k]); U.push([a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t]); } }
    const n = P.length, nm = P.map((p, i) => { const a = P[(i + n - 1) % n], b = P[(i + 1) % n], l1 = hypot(p[0] - a[0], p[1] - a[1]) || 1, l2 = hypot(b[0] - p[0], b[1] - p[1]) || 1, x = (p[1] - a[1]) / l1 + (b[1] - p[1]) / l2, y = -(p[0] - a[0]) / l1 - (b[0] - p[0]) / l2, l = hypot(x, y) || 1; return [x / l, y / l]; }), T = this.catTai(P, muc);
    const vt = [], nl = [], mau = [], ch = [], uv = [], si = [], sw = [], ix = [], z = this.DAY / 2, vat = .017, th = (x, y, zz, nx, ny, nz, u, v, l, ao, w, m, bg) => { vt.push(x, y, zz); nl.push(nx * 127, ny * 127, nz * 127, 0); uv.push(u, v, l); mau.push(m ? m[0] : 255, m ? m[1] : 255, m ? m[2] : 255, 255); ch.push(ao * 255, (bg || 0) * 255, 0, 255); si.push(w[0], w[1], 0, 0); sw.push(255 - round(w[2] * 255), round(w[2] * 255), 0, 0); return vt.length / 3 - 1; };
    const ao = y => .62 + .38 * kep(y / .3, 0, 1); for (const v of [0, 1, 2, 3]) for (let i = 0; i < n; i++) { const [x, y] = P[i], [a, b] = nm[i], w = W(y), t = v === 0 ? vat : 0; th(x - a * t, y - b * (P[i][2] != null ? 0 : t), [z, z - vat, -z, -z][v], v === 0 || v === 3 ? 0 : a, v === 0 || v === 3 ? 0 : b, v === 0 ? 1 : v === 3 ? -1 : v === 1 ? .35 : 0, U[i][0] - a * t / this.K / this.O, U[i][1] + b * t / this.K / this.O, v === 3 ? 2 : 1, ao(y), w); }
    for (let i = 0; i < T.length; i += 3) { ix.push(T[i], T[i + 1], T[i + 2]); ix.push(3 * n + T[i], 3 * n + T[i + 2], 3 * n + T[i + 1]); } for (let i = 0; i < n; i++) { const j = (i + 1) % n; for (const v of [0, 1]) { const a = v * n + i, b = v * n + j, c = a + n, d = b + n; ix.push(a, c, b, b, c, d); } }
    // cục đất: vòm bầu dục hơi méo, lõm chỗ cắm bìa
    const S = 26, m0 = new THREE.Color(this.DAT[o.he] || '#a9825a').lerp(new THREE.Color('#8a6a4c'), .38), mm = [m0.r, m0.g, m0.b].map(v => pow(v, 1 / 2.2) * 255), h0 = .115, vg = [[.97, 0], [1.05, .32], [1.02, .62], [.88, .9], [.55, 1.04]], g0 = vt.length / 3, phi = o.ky.length * 1.7 + o.ky.charCodeAt(0); for (const [r, h] of vg) for (let i = 0; i < S; i++) { const a = i / S * 6.2832, me = 1 + .04 * sin(a * 3 + phi) + .03 * sin(a * 5 + phi * 2), ca = cos(a), sa = sin(a), x = sign(ca) * pow(abs(ca), .8) * r * rx * me, zz = sign(sa) * pow(abs(sa), .85) * r * rz * me, k = h > .95 ? .9 : h > .8 ? .68 : h > .5 ? .4 : .12, nx = cos(a) * (1 - k) / sqrt(rx), nz = sin(a) * (1 - k) / sqrt(rz), ny = k + .02, l = hypot(nx, ny, nz); th(cx + x, h * h0 * (1 + .1 * sin(a * 2 + phi)), zz, nx / l, ny / l, nz / l, 0, 0, 0, h < .1 ? .55 : abs(zz) < z + .03 && h > .9 ? .6 : 1, [0, 1, 0], mm); }
    const gt = th(cx, h0 * .98, 0, 0, 1, 0, 0, 0, 0, .5, [0, 1, 0], mm); for (let v = 0; v < vg.length; v++) for (let i = 0; i < S; i++) { const j = (i + 1) % S, a = g0 + v * S + i, b = g0 + v * S + j; if (v === vg.length - 1) ix.push(a, gt, b); else ix.push(a, a + S, b, b, a + S, b + S); }
    const g = new THREE.BufferGeometry(), at = (k, a, s, nn) => g.setAttribute(k, new THREE.BufferAttribute(a, s, nn)); at('position', new Float32Array(vt), 3); at('normal', new Int8Array(nl), 4, true); at('mauDat', new Uint8Array(mau), 4, true); at('chat', new Uint8Array(ch), 4, true); at('uvCat', new Float32Array(uv), 3); at('skinIndex', new Uint8Array(si), 4); at('skinWeight', new Uint8Array(sw), 4, true); g.setIndex(new THREE.BufferAttribute(new Uint16Array(ix), 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, H / 2, 0), H + o.rong); o.tam = ix.length / 3; return g;
  },
  // dựng trước cho cả đội lúc màn chờ, mỗi nhịp một con cho khỏi khựng. l: [{id, evo}]
  async chuan(l) { for (const u of l) if (!this.kho.has(u.id + (+u.evo || ''))) { this.dung(u.id, u.evo); await new Promise(r => setTimeout(r)); } },
  // bỏ hình trên máy vẽ, trừ những khoá muốn giữ (id + evo, dáng gốc thì chỉ id)
  bo(giu = []) { for (const [k, o] of this.kho) if (!giu.includes(k)) { o.geo.dispose(); o.tx.dispose(); this.kho.delete(k); } },
};
})();

/* Vật liệu: vẫn là đất nặn của matDat (cùng nắng, vân tay, loé, nhuộm, xỉn), chỉ thay màu bằng ảnh hình vẽ và thêm độ nổi */
function matCat(o) {
  const m = matDat({ luc: .3, vai: 1.1 }), u = m.userData.u, cu = m.onBeforeCompile; u.nhamMi = { value: 0 }; const mv = [], md = []; for (let i = 0; i < 4; i++) { const e = o.mat[i]; mv.push(new THREE.Vector4(...(e ? e.v : [9, 9, .001, 0]))); md.push(new THREE.Vector3(...(e ? e.da : [0, 0, 0]))); }
  m.onBeforeCompile = s => {
    cu(s); Object.assign(s.uniforms, { anhCat: { value: o.tx }, matC: { value: mv }, daC: { value: md }, nhamMi: u.nhamMi });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 uvCat; varying vec3 vCat; varying vec3 vNx; varying vec3 vNy; varying float vZc;')
      .replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>\nvCat = uvCat; vZc = position.z; vNx = normalMatrix * (skinMatrix * vec4(1., 0., 0., 0.)).xyz; vNy = normalMatrix * (skinMatrix * vec4(0., 1., 0., 0.)).xyz;');
    let f = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vCat; varying vec3 vNx; varying vec3 vNy; varying float vZc; uniform sampler2D anhCat; uniform vec4 matC[4]; uniform vec3 daC[4]; uniform float nhamMi;');
    f = f.replace('void main() {', `vec3 mauCat() {
  vec3 c = texture2D(anhCat, vCat.xy).rgb; if (vCat.z < .5) return vMau; float mt = smoothstep(.45, .8, abs(vN0.z));
  if (nhamMi > .01 && vCat.z < 1.5) for (int i = 0; i < 4; i++) { vec4 e = matC[i]; vec2 p = (vCat.xy - e.xy) / e.z; if (dot(p, p) > 4.) continue; float cs = cos(e.w), sn = sin(e.w); p = vec2(p.x * cs + p.y * sn, p.y * cs - p.x * sn); float d = length(p / vec2(1.2, 1.28)); if (d < 1.) { float ha = nhamMi * 2.5 - 1.25; c = p.y < ha ? daC[i] : c; } float r = length(vec2(p.x, p.y + 1.05)) - 1.5; float n = (1. - smoothstep(.13, .2, abs(r))) * (1. - smoothstep(.92, 1.04, abs(p.x))) * step(0., p.y); c = mix(c, vec3(.165, .094, .125), n * smoothstep(.75, 1., nhamMi)); }
  if (vCat.z > 1.5) { float x = dot(c, vec3(.3, .55, .15)); return mix(vec3(x), c, .5) * vec3(.62, .53, .46); }
  c = max(c, vec3(.225, .14, .14)); return mix(vec3(.70, .56, .40) * (.9 + .1 * sin(vZc * 125.)), c, mt); }
void main() {`).replace('vec3 sm = pow(vMau', 'vec3 sm = pow(mauCat()');
    f = f.replace('#include <clearcoat_normal_fragment_maps>', `if (dep > .5 && vCat.z > .5 && vCat.z < 1.5 && vN0.z > .5) { vec2 e = vec2(2.2 / 512., 0.); float hx = texture2D(anhCat, vCat.xy + e.xy).a - texture2D(anhCat, vCat.xy - e.xy).a, hy = texture2D(anhCat, vCat.xy + e.yx).a - texture2D(anhCat, vCat.xy - e.yx).a; normal = normalize(normal - (vNx * hx - vNy * hy) * 1.5); }
#include <clearcoat_normal_fragment_maps>`).replace('totalEmissiveRadiance += sm * vChat.b', 'if (vCat.z > .5 && vCat.z < 1.5) totalEmissiveRadiance += sm * vec3(.1, .085, .065); totalEmissiveRadiance += sm * vChat.b'); // giấy mỏng nên phía khuất nắng vẫn hơi hửng
    if (!f.includes('pow(mauCat()')) console.warn('hinhcat: matDat đã đổi, không cắm được ảnh vào'); s.fragmentShader = f;
  };
  const kc = m.customProgramCacheKey; m.customProgramCacheKey = () => 'cat' + kc(); return m;
}

class ConCat extends Con {
  luoi(u) { return this.o = CAT.dung(u.id, u.evo); }
  chatLieu() { return matCat(this.o); }
  hinh() { return this.o.geo; }
  // khởi động phần riêng, gọi ngay trong lần apTu đầu tiên của lớp cha
  khoi() {
    const kt = this.k; this.k = new Proxy(kt, { get: (o, t) => t in o ? o[t] : typeof t === 'string' ? kt.thua : undefined }); // động tác viết cho lưới 3D gọi tới càng, bờm, đuôi... thì rơi vào một khớp thừa giữa thân, không có gì gắn vào: diễn vẫn chạy, không vấp
    this.cat = 1; this.mesh.rotation.order = 'YXZ'; this.quayC = null; this.lk = 1; this.lkC = 1; this.nga = 0; this.ngaN = 0; this.gocNga = 14; this.lo = { x: 0, z: 0, vx: 0, vz: 0 }; this.p0 = null; const o = v3(), o2 = v3(), mt = new THREE.Matrix4(), m2 = new THREE.Matrix4(), m3 = new THREE.Matrix4();
    // bóng: máy xoay tới chỗ nắng rọi ngang cạnh bìa thì bóng chỉ còn một vệt, nên lúc vẽ bóng xoay tấm bìa thêm về phía nắng cho ra đúng hình con thú
    this.mesh.onBeforeShadow = (r, m, c, sc) => {
      const L = typeof SAN !== 'undefined' && SAN.den && SAN.den.nang; if (!L) return; o.subVectors(L.position, L.target.position).normalize(); let k = 0; if (this.nga < .02) { const d = (((Math.atan2(o.x, o.z) / RAD - (this.quayT || 0)) % 360) + 540) % 360 - 180, a = Math.abs(d); if (a > 52) k = (a - 52) * Math.sign(d) * (a > 118 ? Math.max(0, (135 - a) / 17) : 1); }
      const q = o2.setFromMatrixPosition(m.matrixWorld), l = .055; mt.makeTranslation(q.x - o.x * l, q.y - o.y * l, q.z - o.z * l).multiply(m2.makeRotationY(k * RAD)).multiply(m3.makeTranslation(-q.x, -q.y, -q.z)); m.modelViewMatrix.multiplyMatrices(sc.matrixWorldInverse, mt.multiply(m.matrixWorld)); }; // lùi khỏi nắng một chút cho bìa khỏi tự đổ bóng lốm đốm lên cạnh
  }
  co(ten) { return ten !== 'thua' && ten in this.k; }
  get may() { return typeof SAN !== 'undefined' && SAN.cam ? SAN.cam.c.position : null; }
  // mặt bìa quay về máy, hơi nghiêng sang phía con thú đang nhìn; bên nào nhìn về bên đó
  quay(dt) {
    const c = this.may; if (!c || this.nga > .3) return; const p = this.g.position, dx = c.x - p.x, dz = c.z - p.z, l = Math.hypot(dx, dz), a0 = l > .8 ? Math.atan2(dx, dz) / RAD : this.azC || 0, mt = SAN.cam.c.matrixWorld.elements; let az = a0; if (Math.abs(mt[8]) + Math.abs(mt[10]) > .1) az += (((Math.atan2(mt[8], mt[10]) / RAD - a0) % 360 + 540) % 360 - 180) * clamp((l - 4) / 5, 0, .65); this.azC = az; // máy ở xa thì các tấm bìa đứng gần song song nhau, máy ghé sát thì từng tấm ngó theo máy
    const f = this.yaw * RAD, a = az * RAD, ph = Math.sin(f) * Math.cos(a) - Math.cos(f) * Math.sin(a); // > 0: đang nhìn sang phải màn hình
    if (this.huong == null) this.huong = ph >= 0 ? 1 : -1; else if (Math.abs(ph) > .2) this.huong = Math.sign(ph); const v = FLIP[this.u.id] ? -1 : FLIP_P[this.u.id] ? 1 : 0, lat = v && v !== this.huong ? -1 : 1, d1 = az + this.huong * (v ? 7 : 10); // con vẽ chính diện thì xoay nhiều hơn chút cho rõ hướng
    if (this.quayC == null) { this.quayC = d1; this.lk = this.lkC = lat; } let e = ((d1 - this.quayC) % 360 + 540) % 360 - 180; this.quayC += e * (1 - Math.exp(-dt / 85)); this.lkC = lat; this.lk += clamp(lat - this.lk, -dt / 110, dt / 110); // lk đi từ 1 sang -1: tấm bìa xoay cạnh rồi lật mặt
    const nga = e => clamp(CAT.NGA[0] + CAT.NGA[1] * e, 2, CAT.NGA[2]); this.gocNga += (nga(Math.atan2(Math.max(0, c.y - .8 - p.y), l) / RAD) - this.gocNga) * (1 - Math.exp(-dt / 160));
    const nc = Math.min(60, Math.max(0, SAN.cam.a.cao)), th = nga(nc) * RAD; this.diem.cao = this.o.diem.cao * (Math.cos(th) + Math.sin(th) * Math.tan(nc * RAD)); // bìa ngả ra sau nên nhìn từ trên xuống đỉnh đầu nằm cao hơn: biển tên và khung máy theo số này
  }
  // bìa có quán tính: lao đi thì ngả lại, dừng thì lắc mấy nhịp rồi thôi
  lac(dt) {
    if (!(dt > 0)) return; const p = this.g.position, o = this.lo, x = p.x, z = p.z; if (!this.p0) this.p0 = [x, z]; let vx = clamp((x - this.p0[0]) / dt * 1000, -14, 14), vz = clamp((z - this.p0[1]) / dt * 1000, -14, 14); this.p0 = [x, z]; for (let t = Math.min(dt, 96); t > 0; t -= 12) { const h = Math.min(12, t) * .001; o.vx += ((-vx * 1.9 - o.x) * 190 - o.vx * 9) * h; o.vz += ((-vz * 1.9 - o.z) * 190 - o.vz * 9) * h; o.x = clamp(o.x + o.vx * h, -26, 26); o.z = clamp(o.z + o.vz * h, -26, 26); }
  }
  day(dx, dz, k) { const l = Math.hypot(dx, dz) || 1; this.lo.vx += dx / l * k; this.lo.vz += dz / l * k; } // xô tấm bìa về một phía (toạ độ sân)
  buoc(dt) {
    this.t += dt; const t = this.t * .001 + this.ph, q = this.nghiK, set = (ten, r, p, s) => { const a = this.I[this.k[ten]]; if (!a) return; if (r) a.r = r.slice(); if (p) a.p = p.slice(); if (s) a.s = s.slice(); }; this.set = set; const h = Math.sin(t * 2.3) * q;
    set('goc', null, null, [1 - h * .012, 1 + h * .022, 1]); set('than', [Math.sin(t * 1.15) * 1.2 * q, 0, Math.sin(t * 1.15 + 1) * 1.7 * q]); set('dau', [Math.sin(t * 2.3 - .6) * 1.6 * q, 0, Math.sin(t * 1.15 + .2) * 1.6 * q]);
    this.chop -= dt; if (this.chop < 0) { this.nhamT = Math.max(this.nhamT, 130); this.chop = 1800 + Math.random() * 3600; } if (this.nhamT > 0) this.nhamT -= dt; const m = this.nhamGiu || this.nhamT > 0 ? 1 : 0, u = this.un.nhamMi; u.value += clamp(m - u.value, -dt / 70, dt / 70); this.quay(dt); this.lac(dt); this.apTu();
  }
  // khớp của lớp diễn ghi theo hướng con thú nhìn, tấm bìa lại quay về máy: đổi trục cho "chúi tới trước" vẫn là chúi về phía địch
  apTu() {
    if (!this.cat) this.khoi(); const D = RAD, lk = this.lk, sx = lk < 0 ? -1 : 1, nghieng = (1 - Math.abs(lk)) * 90 * sx, qc = this.quayC == null ? this.yaw : this.quayC; this.quayT = qc + nghieng; const dl = (this.quayT - this.yaw) * D, c = Math.cos(dl), s = Math.sin(dl); this.mesh.rotation.y = dl; this.mesh.scale.x = sx; const k = this.k, lo = this.lo, wq = this.quayT * D, cw = Math.cos(wq), sw = Math.sin(wq);
    const lx = lo.x * cw - lo.z * sw, lz = lo.x * sw + lo.z * cw; // độ ngả vì quán tính, trong khung tấm bìa: sang phải, về phía máy
    for (let i = 0; i < this.B.length; i++) { const b = this.B[i], a = this.A[i], n = this.I[i], o = this.R0[i], ten = i === k.than || i === k.dau, X = a.r[0], Z = a.r[2], u = a.p[0], w = a.p[2]; let rx = X * c - Z * s, ry = a.r[1], rz = X * s + Z * c, px = u * c - w * s, pz = u * s + w * c; if (sx < 0) { ry = -ry; rz = -rz; px = -px; }
      const h = ten ? .8 : 1; rx = rx * h + n.r[0]; ry = ry * h + n.r[1]; rz = rz * h + n.r[2]; if (i === k.goc) { rx += lz * .6 * (1 - this.nga); rz -= lx * sx * .6 * (1 - this.nga); } else if (i === k.bia) { rx += lz * .4 * (1 - this.nga) - this.gocNga * (1 - this.nga) - this.nga * 87; rz -= lx * sx * .4 * (1 - this.nga); } else if (i === k.dau) { rx -= lz * .45 * (1 - this.nga); rz += lx * sx * .45 * (1 - this.nga); }
      b.position.set(o[0] + n.p[0] + px, o[1] + n.p[1] + a.p[1], o[2] + n.p[2] + pz); b.rotation.set(rx * D, ry * D, rz * D); b.scale.set(n.s[0] * a.s[0] || 1e-4, n.s[1] * a.s[1] || 1e-4, n.s[2] * a.s[2] || 1e-4); }
    this.khopYaw();
  }
  // 'mieng' 'tay' 'tam' 'dinh' nằm trên mặt bìa; tên khớp mà tấm bìa không có thì lấy chỗ gần đúng
  noi(d = 'tam') {
    if (d === 'chan' || typeof d !== 'string') return super.noi(d); if (this.co(d) && !this.diem[d]) return super.noi(d); if (!['mieng', 'tay', 'tam', 'dinh'].includes(d)) d = /^(tay|kep|cang|vuot|canh)/.test(d) ? 'tay' : /^(ham|luoi|rang|mo)/.test(d) ? 'mieng' : /^(chan|vung|de)/.test(d) ? 'chan' : /^(lua|khoi|may|mu|com|ngon|la|den)/.test(d) ? 'dinh' : 'tam'; if (d === 'chan') return super.noi(d);
    const q = d === 'dinh' ? [0, this.o.cao, 0] : this.diem[d].slice(); const v = FLIP[this.u.id] ? -1 : FLIP_P[this.u.id] ? 1 : 0, ph = (this.huong || this.s) * (this.lk < 0 ? -1 : 1); if (d === 'tay') q[0] *= ph; else if (d === 'mieng') q[0] += ph * this.o.rong * (v ? .16 : .06); q[1] -= .05; this.g.updateMatrixWorld(true); return this.B[this.k.bia].localToWorld(v3(...q));
  }
  async trungDon(luc = 1, tu) { if (!this.song) return; const p = tu ? tu.g ? tu.g.position : tu : null, g = this.g.position; if (p) this.day(g.x - p.x, g.z - p.z, 190 * luc); else this.day(-this.s, 0, 190 * luc); return super.trungDon(luc, tu); }
  // gục: chao một nhịp rồi ngã rạp ra sau, nằm im tại chỗ, không quay theo máy nữa
  async guc() {
    this.song = false; this.nhamGiu = 1; const n = this.tdN = (this.tdN || 0) + 1, p = this.lat.position; this.nghiK = 0; this.ve(200); await tw(170, k => { if (this.tdN === n) { p.set(0, .1 * Math.sin(k * 3.14), 0); this.nga = -.16 * Math.sin(k * 1.57); } }); tw(620, k => { this.un.toi.value = .55 * k; }, 'lin'); await tw(430, k => { if (this.tdN === n) this.nga = -.16 + 1.16 * k; }, 'bounce'); if (this.tdN === n) this.nga = 1; if (SAN.hieu) { SAN.hieu.bui(this.noi('chan'), 4); SAN.hieu.bui(this.noi('tam'), 6); }
  }
  async dungDay() { this.song = true; const n = this.tdN = (this.tdN || 0) + 1, a = this.nga, p = this.lat.position; tw(300, k => { this.un.toi.value = .55 * (1 - k); }); await tw(300, k => { if (this.tdN === n) { this.nga = a + (-.12 - a) * k; p.set(0, .26 * Math.sin(k * Math.PI), 0); } }, 'io'); await tw(180, k => { if (this.tdN === n) this.nga = -.12 * (1 - k); }); if (this.tdN === n) { this.nga = 0; p.set(0, 0, 0); } this.nghiK = 1; this.nhamGiu = 0; }
  huy() { this.g.parent && this.g.parent.remove(this.g); this.mesh.skeleton.dispose(); this.mat.dispose(); } // hình và ảnh dùng chung, CAT.bo() lo
}
