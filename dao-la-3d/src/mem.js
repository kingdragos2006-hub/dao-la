// ---- chỗ từng đỉnh của thân đang cử động ---- cảnh diễn hỏi "mặt con này nằm ở đâu" hàng trăm lần một khung (lưới, dây, vệt trườn bám vào thân). Bản gốc của three tính lại xương cho từng đỉnh mỗi lần hỏi: 1.300 đỉnh, 100 lần là 250 ms một khung, máy khựng. Ở đây mỗi đỉnh chỉ tính một lần mỗi khung, xương cũng nhân sẵn một lần.
let KHUNG26 = 1; const M26a = new THREE.Matrix4();
THREE.Mesh.prototype.dinh26 = THREE.Mesh.prototype.getVertexPosition;
THREE.SkinnedMesh.prototype.dinh26 = function (i, v) {
  const g = this.geometry; let K = this._d26;
  if (!K || K.g !== g) { const n = g.attributes.position.count; K = this._d26 = { g, p: new Float32Array(n * 3), d: new Uint32Array(n), t: 0, B: new Float32Array(this.skeleton.bones.length * 16) }; }
  if (K.t !== KHUNG26) { K.t = KHUNG26; const S = this.skeleton; for (let j = 0; j < S.bones.length; j++) M26a.multiplyMatrices(S.bones[j].matrixWorld, S.boneInverses[j]).premultiply(this.bindMatrixInverse).multiply(this.bindMatrix).toArray(K.B, j * 16); }
  const o = i * 3, p = K.p; if (K.d[i] === KHUNG26) return v.set(p[o], p[o + 1], p[o + 2]);
  const A = g.attributes.position, I = g.attributes.skinIndex, W = g.attributes.skinWeight, x = A.getX(i), y = A.getY(i), z = A.getZ(i), B = K.B; let a = 0, b = 0, c = 0;
  for (let k = 0; k < 4; k++) { const w = W.getComponent(i, k); if (!w) continue; const e = I.getComponent(i, k) * 16; a += w * (B[e] * x + B[e + 4] * y + B[e + 8] * z + B[e + 12]); b += w * (B[e + 1] * x + B[e + 5] * y + B[e + 9] * z + B[e + 13]); c += w * (B[e + 2] * x + B[e + 6] * y + B[e + 10] * z + B[e + 14]); }
  p[o] = a; p[o + 1] = b; p[o + 2] = c; K.d[i] = KHUNG26; return v.set(a, b, c);
};
// ===== MEM: lớp chuyển động mềm cho MỌI con thú (rút từ mẫu Diều Bão được duyệt) =====
// 1. clip dựng tay (CLIP26) trộn vào lớp nghỉ; 2. lọc mềm mọi tư thế diễn; 3. quán tính: phần mềm trễ theo vận tốc thật; 4. dáng đi tự chạy theo quãng đường;
// 5. trúng đòn giật nhẹ không đổi hướng mặt; 6. gục ngã theo trọng lực và chỗ chạm; 7. bay theo đà.
// Dáng: bay (chim, diều), chim (chân dài đứng đất, biết bay), bon (bốn chân), hai (hai chân), ech, cua, boi, vat (đồ vật nhún lạch bạch), lo (đồ vật lơ lửng), lan (chạy bánh)
const DANG26 = { dieu: 'bay', vere: 'bay', lac: 'chim', co: 'chim', ngheo: 'bon', de: ['bon', 'bon', 'hai'], heo: 'bon', nghe: 'bon', rua: 'bon', chung: ['hai', 'hai', 'bon'], coc: 'ech', cualo: 'cua', muc: 'boi', thoiloi: 'boi',
  nieu: 'vat', gieng: 'vat', phich: 'vat', voi: 'vat', tivi: 'vat', coi: 'vat', sieuthuoc: 'vat', kemdao: ['vat', 'vat', 'lan'], taudien: 'lan', thung: 'vat', loa: 'vat', phoi: 'vat', rom: 'vat', den: ['lo', 'lo', 'vat'], mocau: 'hai', matna: 'lo' };
const RIG26 = { bay: 'rong', chim: 'nguoi', bon: 'chan4', hai: 'nguoi', ech: 'ech', cua: 'cua', boi: 'ca', vat: 'nguoi', lo: 'nguoi', lan: 'nguoi' };
const dang26 = c => { const d = DANG26[c.id] || 'hai'; return Array.isArray(d) ? d[c.evo] || d[0] : d; };
const MEM = {
  LOC: { tan: 14, hai: .62 }, KHONG_LOC: new Set(['mat', 'nham', 'ham', 'matDu', 'matCuoi', 'luoi', 'nuoc', 'gon', 'trang']),
  // phần mềm: [khớp, trễ ngửa, trễ lắc]
  MEM_: [[/^duoi/, 1, 1], [/^(tua|quai|soi|mua|chuong|treo|thung|lien|day$|tia$)/, .7, .9], [/^(tai|la|khan|rau|toc|vay|bom|bup|ao|co$|dai|sao$|mao|chuon|no$|que$|quat$)/, .42, .5], [/^(non|mu|ngon|nap|may|giong|vuong|xu|den$|but|gay|banh|chop|cuong)/, .16, .2]],
  lx(S, k, x, dt, cung, tat) { const v = S[k + 'v'] || 0, a = cung * (x - S[k]) - tat * v; S[k + 'v'] = v + a * dt; S[k] += S[k + 'v'] * dt; return S[k]; },
  kep: (v, a) => v < -a ? -a : v > a ? a : v,
  gan(c) {
    if (c.mem) return c.mem; const ten = []; for (const k in c.k) ten[c.k[k]] = k; const F = c.A.map((x, i) => MEM.KHONG_LOC.has(ten[i]) ? null : { r: x.r.slice(), p: x.p.slice(), s: x.s.slice(), vr: [0, 0, 0], vp: [0, 0, 0], vs: [0, 0, 0] });
    const mem = []; ten.forEach((t, i) => { const m = MEM.MEM_.find(q => q[0].test(t)); if (m && !(t === 'den' && c.id === 'den')) mem.push([i, m[1], m[2], i * 1.7]); });
    const g = c.g.position, S = { x: g.x, y: g.y, z: g.z, yaw: c.yaw }; for (const k of ['vx', 'vy', 'vz', 'vw', 'cw', 'cd', 'ln', 'lp', 'lr', 'xo', 'b', 'px', 'py', 'pz', 'di', 'w', 'wn']) { S[k] = 0; S[k + 'v'] = 0; }
    c.mem = { F, mem, S, t: null, clip: [], dang: dang26(c), pha: Math.random() * 6, san: {} }; const d = c.mem.dang; if (d === 'bay') MEM.clip(c, 'nghi', { lap: 1, k: .5, kc: .45, toc: .7, nen: 1, ngay: 1 }); else if (d === 'bon' || d === 'ech' || d === 'boi') MEM.clip(c, 'nghi', { lap: 1, k: .8, kc: .8, toc: .8 + Math.random() * .3, nen: 1, ngay: 1 }); return c.mem;
  },
  datLai(c) { const M = c.mem; if (!M) return; M.F.forEach((f, i) => { if (!f) return; const a = c.A[i]; f.r = a.r.slice(); f.p = a.p.slice(); f.s = a.s.slice(); f.vr = [0, 0, 0]; f.vp = [0, 0, 0]; f.vs = [0, 0, 0]; }); M.clip = M.clip.filter(h => h.nen); M.san = {}; const g = c.g.position, S = M.S; for (const k in S) S[k] = 0; S.x = g.x; S.y = g.y; S.z = g.z; S.yaw = c.yaw; },
  // ---- clip ---- o: k (độ mạnh thân), kc (độ mạnh chi), ms hoặc toc, tu, den (cắt đoạn), lap, rig
  clip(c, ten, o = {}) {
    const M = MEM.gan(c), R = CLIP26[o.rig || RIG26[M.dang]], C = R && R[ten] || CLIP26.nguoi[ten] || CLIP26.rong[ten]; if (!C) return { dung() {}, p: Promise.resolve() }; const tu = o.tu || 0, den = o.den == null ? 1 : o.den;
    const h = { C, t: tu * C[0], w: o.ngay ? 1 : 0, k: o.k == null ? 1 : o.k, kc: o.kc == null ? o.k == null ? 1 : o.k : o.kc, toc: o.ms ? (den - tu) * C[0] * 1000 / o.ms : o.toc || 1, lap: !!o.lap, tu, den, vao: o.vao || 110, ra: o.ra || 170, nen: !!o.nen, tat: 0 };
    h.p = new Promise(r => { h.xong = r; }); h.dung = () => { h.tat = 1; }; M.clip.push(h); return h;
  },
  mau(C, t, ra) { const f = Math.max(0, Math.min(C[1] - 1.001, t / C[0] * (C[1] - 1))), i = Math.floor(f), u = f - i, D = C[2], a = i * 24, b = Math.min(C[1] - 1, i + 1) * 24; for (let j = 0; j < 24; j++) ra[j] = D[a + j] + (D[b + j] - D[a + j]) * u; return ra; },
  _m: new Float32Array(24), _s: new Float32Array(24),
  them(c, ten, x, y, z) { const i = c.k[ten]; if (i == null) return; const a = c.I[i].r; a[0] += x; a[1] += y; a[2] += z; },
  chayClip(c, M, dt) {
    const L = M.clip, s = MEM._s, m = MEM._m; if (!L.length && !(M.S.w > .01)) return; s.fill(0); const cong = (w, k, kc) => { for (let j = 0; j < 9; j++) s[j] += m[j] * w * k; for (let j = 9; j < 24; j++) s[j] += m[j] * w * kc; };
    for (let i = L.length - 1; i >= 0; i--) { const h = L[i], het = h.den * h.C[0]; h.t += dt * h.toc; if (h.lap) { const d = (h.den - h.tu) * h.C[0]; while (h.t > het) h.t -= d; } else if (h.t >= het) { h.t = het; h.tat = 1; } h.w = h.tat ? h.w - dt * 1000 / h.ra : Math.min(1, h.w + dt * 1000 / h.vao); if (h.w <= 0) { L.splice(i, 1); h.xong(); continue; } MEM.mau(h.C, h.t, m); const giam = h.nen ? (1 - .85 * Math.min(1, M.S.w)) * c.nghiK : 1; cong(h.w * giam, h.k, h.kc); }
    // dáng đi: pha chạy theo quãng đường thật nên chân không trượt
    const S = M.S; if (S.w > .01) { const d = M.dang; if (d !== 'vat' && d !== 'lo' && d !== 'lan') { const R = CLIP26[RIG26[d]], nh = d === 'chim' && S.wn > .5 ? CLIP26.rong.phi : (S.w > .55 && R.phi) || R.di || R.nhay || R.phi; MEM.mau(nh, (S.di % 1 + 1) % 1 * nh[0], m); const w = Math.min(1, S.w); cong(w, .85, d === 'bay' || d === 'chim' ? 1 : .72); } }
    const H = c.diem.cao * .01 * .6, g = c.k.goc; if (g != null) { const p = c.I[g].p; p[0] += s[0] * H; p[1] += Math.max(0, s[1] * H); p[2] += s[2] * H * .6; }
    const mo = M.dang === 'bay' || M.dang === 'chim'; MEM.them(c, 'than', s[3], s[4], s[5]); MEM.them(c, 'dau', s[6], s[7] * .6, s[8] * .6); MEM.them(c, 'tayT', s[9], s[10], s[11]); MEM.them(c, 'tayP', s[12], s[13], s[14]);
    MEM.them(c, 'chanT', s[15], s[16], s[17]); MEM.them(c, 'chanP', s[18], s[19], s[20]); MEM.them(c, 'duoi', s[21], s[22], s[23]); if (mo) MEM.them(c, 'sao', 0, 0, -s[5] * .5);
    if (M.dang === 'chim') { MEM.them(c, 'goiT', -Math.max(0, s[15]) * .8, 0, 0); MEM.them(c, 'goiP', -Math.max(0, s[18]) * .8, 0, 0); }
  },
  // ---- quán tính và dáng đi ----
  buoc(c, t, q) {
    const M = MEM.gan(c), S = M.S, now = c.t, dt = Math.min(.05, Math.max(0, (now - (M.t == null ? now : M.t)) / 1000)); M.t = now; if (dt <= 0) return; const p = c.g.position, K = MEM.kep, lx = MEM.lx, d = M.dang;
    let vx = (p.x - S.x) / dt, vy = (p.y - S.y) / dt, vz = (p.z - S.z) / dt, vw = leGoc(c.yaw - S.yaw) / dt; S.x = p.x; S.y = p.y; S.z = p.z; S.yaw = c.yaw; vw = K(vw, 2500);
    if (Math.hypot(vx, vy, vz) > 30) vx = vy = vz = vw = 0; // dời chỗ tức thì (vào trận, chui đất): không tính là vận tốc
    const vy0 = S.vy; S.vx += (vx - S.vx) * .4; S.vy += (vy - S.vy) * .4; S.vz += (vz - S.vz) * .4; S.vw += (vw - S.vw) * .3; const ay = (S.vy - vy0) / dt, g = c.yaw * RAD, fw = S.vx * Math.sin(g) + S.vz * Math.cos(g), sd = S.vx * Math.cos(g) - S.vz * Math.sin(g), sp = Math.hypot(S.vx, S.vy, S.vz), ng = Math.hypot(S.vx, S.vz);
    const song = c.song !== false, cung = d === 'vat' || d === 'lan' ? .55 : 1;
    // dáng đi: chỉ khi sát đất (con bay thì cả lúc ở trên cao), không chạy chân khi đang lộn nhào
    const dat = song && (p.y < .3 || d === 'bay' || d === 'chim' || d === 'lo' || d === 'boi') && Math.abs(c.ng[0]) < 60, wm = dat ? Math.min(1, ng / 3.2) : 0; S.w += (wm - S.w) * Math.min(1, dt * 10); S.wn = p.y > .3 ? 1 : 0;
    const buocDai = (d === 'bay' || d === 'chim' && p.y > .3 ? 2.6 : d === 'bon' ? 2.2 : d === 'boi' ? 1.5 : 1.7) * Math.max(.8, c.diem.cao / 1.7) * (.6 + .4 * S.w); S.di += ng * dt / buocDai * (fw < -.3 ? -1 : 1) + (d === 'bay' ? dt * .9 * S.w : 0);
    MEM.chayClip(c, M, dt); const I = c.I, ig = c.k.goc, G = ig != null ? I[ig] : null;
    if (S.w > .02) { const f = S.di * 6.283, w = S.w; if (d === 'vat') { const n = Math.abs(Math.sin(f)); G.p[1] += n * .16 * w; MEM.them(c, 'goc', 0, Math.sin(f) * 8 * w, Math.sin(f) * 9 * w); MEM.them(c, 'chanT', Math.sin(f) * 38 * w, 0, 0); MEM.them(c, 'chanP', -Math.sin(f) * 38 * w, 0, 0); MEM.them(c, 'tayT', -Math.sin(f) * 24 * w, 0, 8 * w); MEM.them(c, 'tayP', Math.sin(f) * 24 * w, 0, -8 * w); const b = 1 + (n - .5) * .1 * w; G.s[1] *= b; G.s[0] /= Math.sqrt(b); G.s[2] /= Math.sqrt(b); }
      else if (d === 'lo') { G.p[1] += (.1 + Math.sin(f * .5) * .07) * w; MEM.them(c, 'goc', 8 * w, 0, Math.sin(f * .5) * 6 * w); MEM.them(c, 'chanT', 24 * w, 0, 0); MEM.them(c, 'chanP', 30 * w, 0, 0); }
      else if (d === 'lan') { G.p[1] += Math.abs(Math.sin(f * 2)) * .025 * w; MEM.them(c, 'goc', 0, 0, Math.sin(f * 2) * 1.6 * w); MEM.them(c, 'chanT', f / RAD % 360, 0, 0); MEM.them(c, 'chanP', f / RAD % 360, 0, 0); }
      else if (d === 'cua') for (const [s, k] of [['T', 1], ['P', -1]]) for (let j = 1; j < 4; j++) MEM.them(c, 'chan' + s + j, Math.sin(f * 1.5 + j * 2.1 + (k > 0 ? 0 : 3.14)) * 22 * w, 0, Math.max(0, Math.cos(f * 1.5 + j * 2.1 + (k > 0 ? 0 : 3.14))) * 16 * w * k); }
    // thân: chúi theo đà, nghiêng khi rẽ, xoắn khi quay, bẹp khi hãm
    const lp = lx(S, 'lp', K(fw * 3.4 * cung, 22), dt, 55, 7), lr = lx(S, 'lr', K((-sd * 5 - S.vw * .025) * cung, 24), dt, 55, 7), xo = lx(S, 'xo', K(-S.vw * .035 * cung, 28), dt, 50, 5), b = lx(S, 'b', K(ay * .0032 * cung, .26), dt, 160, 7), gi = K(sp * .018 * cung, .14);
    const cd = lx(S, 'cd', K(fw * 11 + S.vy * 9, 62), dt, 42, 3.6), ln = lx(S, 'ln', K(-sd * 10 - S.vw * .07, 52), dt, 36, 3.2), cw = lx(S, 'cw', K(-fw * 8 - S.vy * 7, 44), dt, 80, 7);
    MEM.them(c, 'than', lp, xo, lr); MEM.them(c, 'dau', -lp * .55 + b * 30, 0, -lr * .4);
    if (d === 'bay' || d === 'chim') { const e = K(S.vw * .04, 26); MEM.them(c, 'tayT', 0, cw + e, cw * .7 + e); MEM.them(c, 'tayP', 0, -cw + e, -cw * .7 + e); MEM.them(c, 'chanT', cd * .5, ln * .6, 0); MEM.them(c, 'chanP', cd * .45, ln * .55, 0); }
    else if (d !== 'bon' && d !== 'ech') { const e = K(S.vw * .05, 34), r = K(-cw * .8, 34); MEM.them(c, 'tayT', r, 0, Math.max(-10, e) + K(-S.vy * 4, 26)); MEM.them(c, 'tayP', r, 0, Math.min(10, e) - K(-S.vy * 4, 26)); if (p.y > .2) { MEM.them(c, 'chanT', cd * .4, 0, 0); MEM.them(c, 'chanP', cd * .55, 0, 0); } }
    else if (p.y > .2) { const e = K(S.vy * 9, 36); MEM.them(c, 'tayT', -e, 0, 0); MEM.them(c, 'tayP', -e * .8, 0, 0); MEM.them(c, 'chanT', e, 0, 0); MEM.them(c, 'chanP', e * .85, 0, 0); }
    for (const [i, kn, kl, ph] of M.mem) { const a = I[i].r, tre = .85 + .15 * Math.sin(ph); a[0] += cd * kn * tre; a[1] += ln * kl * .5 * tre; a[2] += ln * kl * .7; }
    if (G) { G.p[0] += lx(S, 'px', K(-sd * .04 * cung, .3), dt, 55, 5.5); G.p[1] += lx(S, 'py', K(-S.vy * .025 * cung, .2), dt, 70, 6); G.p[2] += lx(S, 'pz', K(-fw * .04 * cung, .3), dt, 55, 5.5); const sy = 1 - b + gi, sx = 1 / Math.sqrt(Math.max(.4, sy)), s = G.s; s[0] *= sx; s[1] *= sy; s[2] *= sx; }
  },
  // ---- lọc mềm: trả về lớp diễn đã lọc ----
  loc(c) {
    const M = c.mem; if (!M) return c.A; const now = c.t, dt0 = Math.min(.05, Math.max(0, (now - (M.tl == null ? now : M.tl)) / 1000)); M.tl = now; const A = c.A, G = M.G || (M.G = A.slice()), w = MEM.LOC.tan * (M.nhanh || 1), w2 = w * w, z2 = 2 * MEM.LOC.hai * w, n = dt0 > .018 ? 2 : 1, dt = dt0 / n;
    for (let i = 0; i < A.length; i++) { const f = M.F[i]; if (!f) { G[i] = A[i]; continue; } const a = A[i]; for (let m = 0; m < 3; m++) { const x = m === 0 ? f.r : m === 1 ? f.p : f.s, v = m === 0 ? f.vr : m === 1 ? f.vp : f.vs, y = m === 0 ? a.r : m === 1 ? a.p : a.s, hm = m === 0 ? 400 : 8; for (let j = 0; j < 3; j++) { const d = y[j] - x[j]; if (d > hm || d < -hm) { x[j] = y[j]; v[j] = 0; continue; } for (let k = 0; k < n; k++) { v[j] += (w2 * (y[j] - x[j]) - z2 * v[j]) * dt; x[j] += v[j] * dt; } } } for (let j = 0; j < 3; j++) if (f.s[j] < .02) f.s[j] = Math.max(1e-4, a.s[j] < .02 ? a.s[j] : .02); G[i] = f; }
    return G;
  },
  // ---- bay theo đà: vận tốc, gia tốc giới hạn, ôm cua, điểm cuối là lò xo ---- d: [{x,y,z,toc,ban}]; o: v0, gia, quay, cuoi, ms, huong
  lai(a, d, o = {}) {
    const n = ++a.n, p = a.g.position, v = o.v0 ? o.v0.clone() : v3(); let i = 0, t0 = 0, dung = 0, xong; const gia = o.gia || 30, ms = o.ms || 2600, P = new Promise(r => { xong = r; });
    tw(ms, k => {
      if (a.n !== n) { if (!dung) { dung = 1; xong(); } return; } if (dung) return; const t = k * ms, dt = Math.min(.04, (t - t0) / 1000); t0 = t; if (dt <= 0) return;
      if (i < d.length) { const m = d[i], to = v3(m.x - p.x, (m.y || 0) - p.y, m.z - p.z), L = to.length(), mx = m.toc || 8; if (L < (m.ban || .5) || i < d.length - 1 && L < 2.2 && to.x * v.x + to.z * v.z < 0) { i++; if (i < d.length || o.cuoi) return; } else { const vm = i === d.length - 1 && !m.xuyen ? Math.min(mx, Math.max(2, L * 7)) : mx, da = to.multiplyScalar(vm / Math.max(L, .001)).sub(v), l = da.length(), g = gia * dt; if (l > g) da.multiplyScalar(g / l); v.add(da); } }
      else if (o.cuoi) { const c = o.cuoi; v.x += ((c.x - p.x) * 46 - v.x * 8) * dt; v.y += (((c.y || 0) - p.y) * 46 - v.y * 8) * dt; v.z += ((c.z - p.z) * 46 - v.z * 8) * dt; if (Math.hypot(c.x - p.x, (c.y || 0) - p.y, c.z - p.z) < .04 && v.length() < .3) { p.set(c.x, c.y || 0, c.z); dung = 1; xong(); return; } }
      if (i >= d.length && !o.cuoi) { dung = 1; a.vt = v; xong(); return; }
      p.addScaledVector(v, dt); if (p.y < 0) { p.y = 0; v.y = Math.max(0, v.y); } const sp = Math.hypot(v.x, v.z); if (sp > .4 && o.huong !== false) { const q = (o.quay || 720) * dt; a.yaw += MEM.kep(leGoc(Math.atan2(v.x, v.z) / RAD - a.yaw) * Math.min(1, dt * 12), q); } if (o.moi) o.moi(p, v, dt);
    }, 'lin').then(() => { if (dung) return; dung = 1; const c = o.cuoi || d[d.length - 1]; if (a.n !== n || !c) return xong(); const a0 = p.clone(); tw(220, k => { if (a.n === n) p.set(a0.x + (c.x - a0.x) * k, a0.y + ((c.y || 0) - a0.y) * k, a0.z + (c.z - a0.z) * k); }, 'io').then(xong); }); return P;
  },
  veHuong(a, ms = 260) { const y0 = a.yaw, d = leGoc(a.nha.yaw - y0); return tw(ms, k => { a.yaw = y0 + d * k; }, 'io').then(() => { a.yaw = a.nha.yaw; }); },
  // ---- vòng dạo khép kín: đi hết một vòng về đúng chỗ, đúng hướng, không khúc gãy ----
  async dao(a, o = {}) {
    const d = MEM.gan(a).dang, bay = d === 'bay' || d === 'chim', g = a.nha.yaw * RAD, F = [Math.sin(g), Math.cos(g)], p0 = v3(a.nha.x, 0, a.nha.z), cam = SAN.cam.c.position, n = ++a.n, p = a.g.position, xa = s => Math.hypot(p0.x + s[0] * 3 - cam.x, p0.z + s[1] * 3 - cam.z); let S = [F[1], -F[0]]; if (xa([-S[0], -S[1]]) > xa(S)) S = [-S[0], -S[1]];
    const R = o.r || 1.7, RF = R * 1.2, T = o.ms || 2600; await a.nhun(.8, 160, 'io'); a.nhun(1.06, 140); SAN.hieu.bui(a.noi('chan'), 4); let cu = a.nha.yaw, ng = 0;
    await tw(T, k => { if (a.n !== n) return; const u = k - Math.sin(2 * Math.PI * k) / (2 * Math.PI), t = u * 2 * Math.PI, s = R * (1 - Math.cos(t)), f = RF * Math.sin(t); p.set(p0.x + F[0] * f + S[0] * s, bay ? 1.4 * Math.sin(t / 2) ** 2 : 0, p0.z + F[1] * f + S[1] * s); const fx = F[0] * RF * Math.cos(t) + S[0] * R * Math.sin(t), fz = F[1] * RF * Math.cos(t) + S[1] * R * Math.sin(t), h = Math.atan2(fx, fz) / RAD, dy = leGoc(h - cu); cu += dy; a.yaw = cu; ng += (MEM.kep(-dy * (bay ? 8 : 3), bay ? 32 : 10) - ng) * .15; a.ng[2] = ng; }, 'lin');
    if (a.n !== n) return; p.copy(p0); a.yaw = a.nha.yaw; a.ng = [0, 0, 0]; await a.nhun(.84, 110); await a.nhun(1, 220, 'back');
  },
  // ---- điểm đỡ: chọn ít đỉnh xa nhất theo nhiều hướng của từng phần thân để dò chỗ chạm đất cho nhẹ ----
  do(c) {
    const M = MEM.gan(c); if (M.do) return M.do; const m = c.mesh, P = m.geometry.attributes.position, SI = m.geometry.attributes.skinIndex, SW = m.geometry.attributes.skinWeight, ten = []; for (const k in c.k) ten[c.k[k]] = k; const X = c.luoi(c.u).xuong, cha = X.map(x => x[1]);
    const nhom = X.map((x, i) => { let j = i; while (j > 0) { const t = ten[j]; if (/^(duoi|chan|tay|tua|quai|tai|la|khan)/.test(t)) return t; j = cha[j]; } return 'than'; }), G = {}; const vat = M.dang === 'vat' || M.dang === 'lan' || M.dang === 'lo';
    for (let i = 0; i < P.count; i += 2) { let bw = -1, bi = 0; for (let j = 0; j < 4; j++) { const w = SW.getComponent(i, j); if (w > bw) { bw = w; bi = SI.getComponent(i, j); } } const k = vat && !/^(tay|tua|quai|khan)/.test(nhom[bi]) ? 'than' : nhom[bi]; (G[k] || (G[k] = [])).push(i); }
    const chon = (L, n) => { const ra = new Set(); for (let j = 0; j < n; j++) { const y = 1 - 2 * (j + .5) / n, r = Math.sqrt(1 - y * y), f = j * 2.39996, dx = Math.cos(f) * r, dz = Math.sin(f) * r; let b = -1e9, bi = -1; for (const i of L) { const v = P.getX(i) * dx + P.getY(i) * y + P.getZ(i) * dz; if (v > b) { b = v; bi = i; } } if (bi >= 0) ra.add(bi); } return [...ra]; };
    const ra = {}; for (const k in G) ra[k] = chon(G[k], k === 'than' ? 70 : 16); return M.do = ra;
  },
  thap(c, k) { const L = MEM.do(c)[k]; if (!L) return 1e9; const v = MEM._v || (MEM._v = v3()), m = c.mesh; let y = 1e9; for (const i of L) { m.getVertexPosition(i, v); v.applyMatrix4(m.matrixWorld); if (v.y < y) y = v.y; } return y; },
  capNhat(c) { c.apTu(); c.g.updateMatrixWorld(true); c.mesh.skeleton.update(); },
  // phần mềm vắt trên sàn: khớp nào lún thì xoay dần cho nhô lên
  memSan(c) { const M = c.mem, D = MEM.do(c); for (const k in D) { if (k === 'than' || c.k[k] == null) continue; const o = M.san[k] || (M.san[k] = [0, 0, 0]); let m = MEM.thap(c, k); for (let l = 0, hong = 0; l < 6 && m < -.01 && hong < 3; l++) { const tr = (l + (M.truc || 0)) % 3, b = 12, thu = x => { o[tr] += x; MEM.capNhat(c); return MEM.thap(c, k); }; let m1 = thu(b); if (m1 > m) { m = m1; M.truc = tr; hong = 0; continue; } m1 = thu(-2 * b); if (m1 > m) { m = m1; M.truc = tr; hong = 0; continue; } thu(b); hong++; } } },
};
// tư thế rũ khi hết sức và khi nằm, theo dáng
const RU26 = { bay: [{ dau: { r: [14, 0, 0] }, tayT: { r: [0, -4, -12] }, tayP: { r: [0, 4, 12] }, duoi: { r: [-8, 0, 0] }, chanT: { r: [-30, 0, 0] }, chanP: { r: [-30, 0, 0] } }, { dau: { r: [-24, 0, 0] }, tayT: { r: [0, -10, -24] }, tayP: { r: [0, 10, 24] }, chanT: { r: [60, 0, 0] }, chanP: { r: [66, 0, 0] } }],
  bon: [{ dau: { r: [26, 0, 0] }, tayT: { r: [-52, 0, 4] }, tayP: { r: [-44, 0, -4] }, chanT: { r: [48, 0, 4] }, chanP: { r: [40, 0, -4] }, duoi: { r: [-16, 0, 0] } }, { dau: { r: [10, 8, 14] }, tayT: { r: [-34, 0, 0] }, tayP: { r: [-20, 0, 0] }, chanT: { r: [26, 0, 0] }, chanP: { r: [14, 0, 0] }, duoi: { r: [-24, 0, 0] } }],
  hai: [{ dau: { r: [20, 0, 6] }, than: { r: [6, 0, 0] }, tayT: { r: [0, 0, -14] }, tayP: { r: [0, 0, 14] }, chanT: { r: [-20, 0, 0] }, chanP: { r: [-12, 0, 0] } }, { dau: { r: [-16, 8, 0] }, tayT: { r: [-10, 0, 34] }, tayP: { r: [-14, 0, -30] }, chanT: { r: [18, 0, 8] }, chanP: { r: [26, 0, -10] } }], vat: [{}, {}] };
RU26.chim = RU26.bay; RU26.ech = RU26.cua = RU26.bon; RU26.boi = RU26.hai; RU26.lan = RU26.vat; RU26.lo = RU26.hai;
{
  const P = Con.prototype, buoc0 = P.buoc, apTu0 = P.apTu, guc0 = P.guc;
  // chen quán tính vào giữa cử động đứng chờ và lúc đặt khớp: apTu là chỗ cuối cùng trước khi vẽ
  P.buoc = function (dt) { this._dt26 = Math.min(.05, dt > 1 ? dt / 1000 : dt); if (!(this instanceof ConRom)) for (const a of this.I) { a.r[0] = a.r[1] = a.r[2] = 0; a.p[0] = a.p[1] = a.p[2] = 0; } /* lớp nghỉ tính lại từ đầu mỗi khung vì quán tính cộng dồn lên nó */ this._trongBuoc = 1; try { buoc0.call(this, dt); } finally { this._trongBuoc = 0; } };
  P.apTu = function () {
    if (this instanceof ConRom || typeof ConCat === 'function' && this instanceof ConCat) return apTu0.call(this);
    if (this._trongBuoc) { if (!calm()) MEM.buoc(this, this.t * .001 + this.ph, this.nghiK); this._loc = calm() ? null : MEM.loc(this); }
    const A = this.A; if (this._loc) this.A = this._loc; apTu0.call(this); this.A = A; let S = this.mem && this.mem.san; if (S && this._trongBuoc) { /* lúc vẽ thì chỗ kê sàn trượt dần tới đích, khỏi bật từng nấc */ const H = this.mem.sanH || (this.mem.sanH = {}), e = 1 - Math.exp(-(this._dt26 || .016) * 13); for (const k in S) H[k] = H[k] || [0, 0, 0]; for (const k in H) { const d = S[k] || [0, 0, 0]; for (let i = 0; i < 3; i++) H[k][i] += (d[i] - H[k][i]) * e; } S = H; } if (S) for (const k in S) { const b = this.B[this.k[k]], o = S[k]; if (b) { b.rotation.x += o[0] * RAD; b.rotation.y += o[2] * RAD; b.rotation.z += o[1] * RAD; } }
  };
  // ---- trúng đòn: giật nhẹ ra xa kẻ đánh rồi về, mặt giữ nguyên hướng ----
  P.trungDon = async function (luc = 1, tu) {
    if (!this.song || this.dangHat) { if (this.song) this.loe(.35, 200); return; } const n = this.tdN = (this.tdN || 0) + 1, L = this.lat.position, ct = this.noi('tam'), k = MEM.kep(luc, 1.8), d = tu ? v3().subVectors(this.g.position, tu.g ? tu.g.position : tu).setY(0) : v3(-this.s, 0, 0); if (d.lengthSq() < .01) d.set(-this.s, 0, 0);
    const h = d.clone().normalize(); d.normalize().multiplyScalar(.13 + .09 * k).applyAxisAngle(v3(0, 1, 0), -this.yaw * RAD); this.loe(.26 + .12 * k, 200); this.nhamT = 220; if (!(this instanceof ConRom)) MEM.clip(this, 'trung', { k: .35 + .2 * k, kc: .35, ms: 480 });
    HX.no(ct, { n: 5 + 4 * k, mau: ['#fff1c9', '#ffb06b', '#ffffff'], toc: 2.4, co: .2, song: 280, oi: 'sao', huong: h, lan: 1 });
    const ve = this.dangDanh ? null : this.dong({ goc: { s: [1.05, .93, 1.05] }, than: { r: [-7 - 3 * k, 0, 0] }, dau: { r: [-8 - 3 * k, 0, 0] } }, 70); await tw(90, e => { if (this.tdN === n) L.set(d.x * e, .04 * e, d.z * e); }, 'out'); if (this.tdN === n && ve && this.song) this.dong({ goc: {}, than: {}, dau: {} }, 260, 'io'); return tw(290, e => { if (this.tdN === n) L.set(d.x * (1 - e), .04 * (1 - e), d.z * (1 - e)); }, 'io');
  };
  // ---- gục ngã: thả lỏng, rơi, chạm đâu lật quanh đó, nảy một cái rồi nằm yên ----
  P.guc = async function () {
    if (calm() || this instanceof ConRom || typeof ConCat === 'function' && this instanceof ConCat) return guc0.call(this); const M = MEM.gan(this), d = M.dang, n = this.tdN = (this.tdN || 0) + 1, L = this.lat.position, ngang = d === 'bon' || d === 'ech' || d === 'cua' || d === 'vat' || d === 'lan', tr = ngang ? 2 : 0, chieu = ngang ? (this.i % 2 ? 1 : -1) : -1, vat = d === 'vat' || d === 'lan', nay0 = vat ? .24 : .3;
    this.song = false; this.dangHat = 0; this.nhamGiu = 1; ++this.n; const p = this.g.position, ru = RU26[d] || RU26.hai; const y0 = p.y + L.y; this.dong(Object.assign({}, ...Object.keys(this.k).map(k => ({ [k]: ru[0][k] || {} }))), 240, 'in'); tw(260, k => { this.nghiK = 1 - k; }, 'lin');
    const ng0 = this.ng.slice(), lx0 = L.x, lz0 = L.z, cao = this.diem.cao * this.to, r = Math.max(.3, cao * .4), G = 9.8, I = r * r * 4 / 3; p.y = 0; L.y = y0; this.ng = [0, 0, 0]; this.ng[tr] = ng0[tr];
    // mép tựa: phía sẽ ngả về, trong hệ của thân
    MEM.capNhat(this); const D = MEM.do(this).than, v = v3(), inv = this.lat.matrixWorld.clone().invert(); let my = 1e9; const Q = D.map(i => { this.mesh.getVertexPosition(i, v); v.applyMatrix4(this.mesh.matrixWorld).applyMatrix4(inv).multiplyScalar(this.to); my = Math.min(my, v.y); return v.clone(); }); const tam = (this.diem.tam ? this.diem.tam[1] : cao * .45) * this.to;
    let th = ng0[tr] || 0, w = chieu * (vat ? 46 : 38), vy = 0, h = L.y, cham = 0, nay = 0, tl = 0, yen = 0, dT = 0;
    // độ cao trọng tâm khi thân nghiêng góc a: trọng tâm trừ điểm thấp nhất
    const caoTam = a => { const c = Math.cos(a * RAD), s = Math.sin(a * RAD); let m = 1e9; for (const q of Q) { const y = tr === 2 ? q.x * s + q.y * c : q.y * c - q.z * s; if (y < m) m = y; } return [tam * c, m]; };
    { const h0 = caoTam(0)[0] - caoTam(0)[1]; let cao1 = h0; for (let q = 4; q < 80; q += 4) { const [c, m] = caoTam(q * chieu); cao1 = Math.max(cao1, c - m); } w = chieu * Math.max(Math.abs(w), Math.sqrt(2 * G * (cao1 - h0) / I) / RAD * 1.12); } // đế rộng thì cú đánh cuối phải đủ mạnh mới đổ
    const dat = () => { const [, m] = caoTam(th), c = Math.cos(th * RAD), s = Math.sin(th * RAD); this.ng[tr] = th; if (cham) { h = -m; } L.y = h; const e = Math.min(1, Math.abs(th) / 80); if (tr === 2) { L.x = lx0 * (1 - e) + s * tam * .55; L.z = lz0 * (1 - e); } else { L.z = lz0 * (1 - e) - (s * tam) * .55; L.x = lx0 * (1 - e); } return m; };
    await new Promise(xong => tw(2400, k => {
      if (this.tdN !== n || yen) return xong(); /* nằm yên là xong, không bắt trận chờ */ const t = k * 2400, dt = Math.min(.033, (t - tl) / 1000); tl = t; if (dt <= 0) return; const st = 3, ds = dt / st; for (let j = 0; j < st && !yen; j++) {
        if (!cham) { vy += G * ds; h -= vy * ds; th += w * ds; const [, m] = caoTam(th); if (h + m <= 0) { cham = 1; w += chieu * vy * 16; SAN.hieu.bui(this.noi('chan'), vy > 1.5 ? 5 : 2); if (vy > 1.5) SAN.cam.rung(.04); } continue; }
        const [c1, m1] = caoTam(th - .5), [c2, m2] = caoTam(th + .5), dh = (c2 - m2) - (c1 - m1); th += w * ds;
        if (Math.abs(th) > 38 && (dT * chieu < 0 && dh * chieu >= 0 && w * chieu > 0 || dT * chieu > 0 && dh * chieu <= 0 && w * chieu < 0) || Math.abs(th) > 100) { if (!nay) { SAN.cam.rung(.05); SAN.hieu.bui(this.noi('tam').setY(0), 7); HX.no(this.noi('tam').setY(.06), { n: 9, mau: ['#d9c49a', '#efe3cb'], toc: 1.4, det: 1, co: .3, song: 600, dac: 1 }); wait(70).then(() => { if (this.tdN === n && !this.song) this.dong(Object.assign({}, ...Object.keys(this.k).map(q => ({ [q]: ru[1][q] || {} }))), 170, 'in'); }); } w = -w * nay0; nay++; if (Math.abs(w) < 14 || nay > 3) { yen = 1; w = 0; } }
        else w += -G * dh / I / RAD / RAD * ds * .9; dT = dh; }
      dat(); if (cham) MEM.memSan(this); }, 'lin').then(xong));
    if (this.tdN === n) tw(500, k => { if (this.tdN === n) this.un.toi.value = .5 * k; }, 'lin');
  };
  P.dungDay = async function () {
    this.song = true; const n = this.tdN = (this.tdN || 0) + 1, p = this.lat.position, g = this.ng.slice(), a = p.clone(), S = this.mem ? this.mem.san : {}, S0 = {}; for (const k in S) S0[k] = S[k].slice(); HX.lapLanh(this.noi('tam'), { n: 12, r: .6 }); tw(360, k => { this.un.toi.value = .5 * (1 - k); }); this.ve(620, 'io');
    await tw(700, k => { if (this.tdN !== n) return; const e = 1 - k * k * (3 - 2 * k); for (let i = 0; i < 3; i++) this.ng[i] = g[i] * e; p.set(a.x * e, a.y * e + .18 * Math.sin(k * Math.PI), a.z * e); for (const k2 in S0) if (S[k2]) S[k2] = S0[k2].map(x => x * e); this.nghiK = 1 - e; }, 'lin'); if (this.mem) this.mem.san = {}; if (this.tdN === n) { p.set(0, 0, 0); this.ng = [0, 0, 0]; } this.nghiK = 1; this.nhamGiu = 0; await this.nhun(.9, 90); this.nhun(1, 200, 'back');
  };
  P.neDon = async function () { const n = this.tdN = (this.tdN || 0) + 1, p = this.lat.position, h = this.i === 0 ? 1 : -1; this.dong({ than: { r: [0, 0, -18 * h] }, dau: { r: [0, 0, 10 * h] } }, 110); await tw(150, k => { if (this.tdN === n) { p.x = .75 * h * k; p.y = .28 * Math.sin(k * Math.PI); } }, 'out'); await wait(90); this.dong({ than: {}, dau: {} }, 200, 'io'); return tw(240, k => { if (this.tdN === n) { p.x = .75 * h * (1 - k); p.y = .1 * Math.sin(k * Math.PI); } }, 'io'); };
}
