// ===== HX: lớp hiệu ứng sáng của cảnh diễn 2.6 (từ mẫu Diều Bão): hạt cộng sáng, hạt giấy, vệt lụa, sóng xung kích, vết chém, lốc xoáy, sét, mây bão, đèn chớp =====
// Mọi thứ chạy theo thời gian trận (đã nhân tốc độ xem và chậm lại). HX.xoa() dọn sạch tức thì lúc rời trận.
const HX = (() => {
  const T3 = THREE, V = (x, y, z) => new T3.Vector3(x, y, z), R = (a, b) => a + Math.random() * (b - a), K = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
  const VV = p => p && p.isVector3 ? p.clone() : V(p[0], p[1], p[2]);
  const matHX = () => typeof matCD === 'function' && typeof SAN === 'object' && SAN.cam && SAN.cam.c === camC ? matCD() : camC; // miếng đất quay theo mắt sân cố định
  let sc = null, camC = null, cv = null, chuyen = [], thoi = 0, H = 418; const nhom = new T3.Group();
  // ---- ảnh vẽ bằng canvas: một tấm atlas 4x2 ô ----
  function atlas() {
    const n = 128, c = document.createElement('canvas'); c.width = n * 4; c.height = n * 2; const g = c.getContext('2d');
    const o = (i, f) => { g.save(); g.translate((i % 4) * n + n / 2, Math.floor(i / 4) * n + n / 2); f(); g.restore(); };
    // 0: đốm sáng mềm
    o(0, () => { const r = g.createRadialGradient(0, 0, 0, 0, 0, 60); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.75)'); r.addColorStop(.6, 'rgba(255,255,255,.18)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(-64, -64, 128, 128); });
    // 1: sao lấp lánh bốn cánh
    o(1, () => { g.fillStyle = '#fff'; g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, r = k % 2 ? 10 : 58; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.fill(); const r = g.createRadialGradient(0, 0, 0, 0, 0, 30); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(-32, -32, 64, 64); });
    // 2: vệt gió dài
    o(2, () => { const r = g.createLinearGradient(-60, 0, 60, 0); r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(.7, 'rgba(255,255,255,.9)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.beginPath(); g.ellipse(0, 0, 60, 7, 0, 0, Math.PI * 2); g.fill(); });
    // 3: nốt nhạc (sáo)
    o(3, () => { g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineWidth = 9; g.beginPath(); g.ellipse(-16, 28, 20, 15, -.4, 0, Math.PI * 2); g.fill(); g.beginPath(); g.moveTo(1, 24); g.lineTo(1, -44); g.quadraticCurveTo(30, -30, 34, -6); g.stroke(); });
    // 4: cánh diều giấy (hình thoi, có xương tre)
    o(4, () => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, -58); g.lineTo(40, -6); g.lineTo(0, 58); g.lineTo(-40, -6); g.closePath(); g.fill(); g.strokeStyle = 'rgba(120,80,40,.55)'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, -58); g.lineTo(0, 58); g.moveTo(-40, -6); g.lineTo(40, -6); g.stroke(); });
    // 5: mây cuộn kiểu hoạ tiết dân gian
    o(5, () => { g.strokeStyle = '#fff'; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); for (let k = 0; k < 60; k++) { const t = k / 59, a = t * Math.PI * 3.2, r = 6 + t * 40; g.lineTo(Math.cos(a) * r - 6, Math.sin(a) * r); } g.stroke(); g.beginPath(); g.arc(30, 18, 18, Math.PI, Math.PI * 2.3); g.stroke(); });
    // 6: lá tre
    o(6, () => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, -60); g.quadraticCurveTo(22, 0, 0, 60); g.quadraticCurveTo(-22, 0, 0, -60); g.fill(); });
    // 7: vòng sáng
    o(7, () => { const r = g.createRadialGradient(0, 0, 30, 0, 0, 62); r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(.6, 'rgba(255,255,255,1)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(-64, -64, 128, 128); });
    const t = new T3.CanvasTexture(c); t.colorSpace = T3.NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = T3.LinearFilter; return t;
  }
  let ATL = null; const OI = { dom: 0, sao: 1, vet: 2, not: 3, dieu: 4, may: 5, la: 6, vong: 7 };
  // ---- hệ hạt: một lượt vẽ cho mỗi kiểu trộn ----
  class Hat {
    constructor(n, cong) {
      this.n = n; this.dung = 0; const g = new T3.BufferGeometry(); this.p = new Float32Array(n * 3); this.c = new Float32Array(n * 4); this.s = new Float32Array(n * 3);
      g.setAttribute('position', new T3.BufferAttribute(this.p, 3).setUsage(T3.DynamicDrawUsage)); g.setAttribute('mau', new T3.BufferAttribute(this.c, 4).setUsage(T3.DynamicDrawUsage)); g.setAttribute('ts', new T3.BufferAttribute(this.s, 3).setUsage(T3.DynamicDrawUsage)); g.setDrawRange(0, 0);
      this.u = { atl: { value: ATL }, k: { value: 300 } };
      const m = new T3.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, depthTest: true, blending: cong ? T3.AdditiveBlending : T3.NormalBlending,
        vertexShader: `attribute vec4 mau; attribute vec3 ts; uniform float k; varying vec4 vM; varying vec2 vT; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.); gl_Position = projectionMatrix * mv; gl_PointSize = ts.x * k / max(.2,-mv.z); vM = mau; vT = ts.yz; }`,
        fragmentShader: `uniform sampler2D atl; varying vec4 vM; varying vec2 vT; void main(){ vec2 q = gl_PointCoord - .5; float c = cos(vT.y), s = sin(vT.y); q = vec2(c*q.x - s*q.y, s*q.x + c*q.y) + .5; if (q.x<0.||q.y<0.||q.x>1.||q.y>1.) discard; float i = vT.x; vec2 uv = vec2((mod(i,4.) + q.x) * .25, 1. - (floor(i/4.) + q.y) * .5); vec4 t = texture2D(atl, uv); float a = t.a * vM.a; if (a < .01) discard; gl_FragColor = vec4(vM.rgb * t.rgb * ${cong ? 'a' : '1.'}, ${cong ? '1.' : 'a'}); }` });
      this.m = new T3.Points(g, m); this.m.frustumCulled = false; this.m.renderOrder = cong ? 12 : 11; this.g = g; this.L = [];
    }
    them(o) { if (this.L.length >= this.n) this.L.shift(); this.L.push(o); }
    dau() {} ve(h, k, a, j) { this.p[j * 3] = h.p.x; this.p[j * 3 + 1] = h.p.y; this.p[j * 3 + 2] = h.p.z; const m = h.mau; this.c[j * 4] = m.r; this.c[j * 4 + 1] = m.g; this.c[j * 4 + 2] = m.b; this.c[j * 4 + 3] = a * h.a; this.s[j * 3] = h.co + (h.co2 - h.co) * k; this.s[j * 3 + 1] = h.oi; this.s[j * 3 + 2] = h.goc; }
    xongVe(j) { this.g.setDrawRange(0, j); for (const k of ['position', 'mau', 'ts']) this.g.attributes[k].needsUpdate = true; }
    buoc(dt) {
      const s = dt / 1000, L = this.L; this.dau(); let j = 0; for (let i = 0; i < L.length; i++) { const h = L[i]; h.t += dt; if (h.t >= h.song) continue; const k = h.t / h.song;
        if (h.f) h.f(h, s, k); else { const d = Math.pow(h.keo, s); h.v.multiplyScalar(d); h.v.y -= h.roi * s; if (h.xoay) { const r = h.p.clone().sub(h.xoay.c); const a = h.xoay.w * s; const cx = Math.cos(a), sx = Math.sin(a); h.p.set(h.xoay.c.x + r.x * cx - r.z * sx, h.p.y + h.xoay.len * s, h.xoay.c.z + r.x * sx + r.z * cx); } h.p.addScaledVector(h.v, s); if (h.san && h.p.y < .03) { h.p.y = .03; h.v.y *= -.3; h.v.x *= .6; h.v.z *= .6; } }
        h.goc += h.quay * s; const a = (k < .12 ? k / .12 : 1) * (1 - Math.pow(K((k - h.mo) / (1 - h.mo)), 1.6));
        this.ve(h, k, a, j); L[j++] = h; }
      L.length = j; this.xongVe(j);
    }
  }
  // hạt đất nặn: cùng cách bay với Hat nhưng mỗi hạt là một miếng đất thật, có khối, có bóng đổ trên thân; mỗi hình một lượt vẽ
  const KHUON = ['dom', 'sao', 'vet', 'not', 'giay', 'may', 'la', 'vong'], CO_DAT = [.46, .62, .8, .9, .62, .78, .72, .6], QT = new T3.Quaternion(), QY = V(0, 1, 0), HV = V(0, 0, 0);
  const TUC = [], TM = new T3.Matrix4(), TP = V(0, 0, 0), TS = V(1, 1, 1);
  class HatDat extends Hat {
    constructor(n) { super(1, 0); this.n = n; this.im = KHUON.map(k => { const m = new T3.InstancedMesh(hinhLuoi('do_v_' + k), matHieu(), k === 'vet' || k === 'dom' ? n : n >> 1); m.instanceMatrix.setUsage(T3.DynamicDrawUsage); m.instanceColor = new T3.InstancedBufferAttribute(new Float32Array(m.instanceMatrix.count * 3).fill(1), 3); m.instanceColor.setUsage(T3.DynamicDrawUsage); m.frustumCulled = false; m.count = 0; m.visible = false; return m; }); }
    ve(h, k, a) {
      const m = this.im[h.oi]; if (!m || m.dem >= m.instanceMatrix.count) return; const t = Math.min(1, h.t / 70), c = (h.co + (h.co2 - h.co) * k) * CO_DAT[h.oi] * (.3 + .7 * Math.min(1, a * 1.25)) * t; if (c < .008) return; let sx = c, sy = c, sz = c;
      if (h.oi === 2) { HV.subVectors(h.p, h.pc || (h.pc = h.p.clone())); if (HV.lengthSq() > 1e-7) h.hg = (h.hg || V(0, 1, 0)).copy(HV).normalize(); h.pc.copy(h.p); if (h.hg) QT.setFromUnitVectors(QY, h.hg); else QT.setFromAxisAngle(HV.set(0, 0, 1).applyQuaternion(matHX().quaternion), h.goc + 1.57); sy = c * 1.15; sx = sz = c * .5; }
      else if (h.oi === 1 || h.oi === 3 || h.oi === 7) QT.copy(matHX().quaternion).multiply(QX.setFromAxisAngle(HV.set(0, 0, 1), h.goc)); else QT.setFromAxisAngle(h.tr || (h.tr = V(R(-1, 1), R(-1, 1), R(-1, 1)).normalize()), h.goc + h.t * .004 * (h.quay ? 1 : .3));
      const i = m.dem++, e = m.instanceMatrix.array, o = i * 16, { x, y, z, w } = QT, x2 = x + x, y2 = y + y, z2 = z + z, xx = x * x2, xy = x * y2, xz = x * z2, yy = y * y2, yz = y * z2, zz = z * z2, wx = w * x2, wy = w * y2, wz = w * z2;
      e[o] = (1 - yy - zz) * sx; e[o + 1] = (xy + wz) * sx; e[o + 2] = (xz - wy) * sx; e[o + 4] = (xy - wz) * sy; e[o + 5] = (1 - xx - zz) * sy; e[o + 6] = (yz + wx) * sy; e[o + 8] = (xz + wy) * sz; e[o + 9] = (yz - wx) * sz; e[o + 10] = (1 - xx - yy) * sz; e[o + 12] = h.p.x; e[o + 13] = h.p.y; e[o + 14] = h.p.z; e[o + 15] = 1; const f = m.instanceColor.array; f[i * 3] = h.mau.r; f[i * 3 + 1] = h.mau.g; f[i * 3 + 2] = h.mau.b;
    }
    dau() { for (const m of this.im) m.dem = 0; for (const [i, a] of TUC) this.tuc(i, a); TUC.length = 0; }
    // miếng đất vẽ đúng một khung hình: p, hướng (nếu có), nửa rộng, nửa cao, màu
    tuc(oi, [x, y, z, bx, by, bz, mo, w, h, k, c]) { const m = this.im[oi]; if (!m || m.dem >= m.instanceMatrix.count) return; if (mo === 1) QT.setFromUnitVectors(QY, HV.set(bx, by, bz).normalize()); else { QT.copy(matHX().quaternion); if (oi === 1 || oi === 7) QT.multiply(QX.setFromAxisAngle(HV.set(0, 0, 1), bx)); } const i = m.dem++, tron = oi !== 2; TM.compose(TP.set(x, y, z), QT, TS.set(w * 2, h * 2, tron ? Math.min(w, h) * 2 : w * 2)); TM.toArray(m.instanceMatrix.array, i * 16); const f = m.instanceColor.array; f[i * 3] = c[0] ** 2.2; f[i * 3 + 1] = c[1] ** 2.2; f[i * 3 + 2] = c[2] ** 2.2; }
    xongVe() { for (const m of this.im) { m.count = m.dem; m.visible = m.dem > 0; if (m.dem) { m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.addUpdateRange(0, m.dem * 16); m.instanceMatrix.needsUpdate = true; m.instanceColor.clearUpdateRanges(); m.instanceColor.addUpdateRange(0, m.dem * 3); m.instanceColor.needsUpdate = true; } } }
  }
  // ---- khói mềm: mỗi cụm là một tấm luôn nhìn về máy quay, mép và ruột cụm do vân cuộn vẽ ra nên đổi dáng từng khung, phình dần rồi rách ra và tan ----
  let VAN = null; function vanKhoi() { // vân cuộn lặp mép 128x128: R cao thấp, G vân nhỏ hơn
    if (VAN) return VAN; const n = 128, d = new Uint8Array(n * n * 4), bam = (x, y, s) => { const h = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return h - Math.floor(h); }, nz = (x, y, o, s) => { const X = Math.floor(x), Y = Math.floor(y), a = x - X, b = y - Y, u = a * a * (3 - 2 * a), w = b * b * (3 - 2 * b), g = (i, j) => bam((X + i) % o, (Y + j) % o, s); return (g(0, 0) * (1 - u) + g(1, 0) * u) * (1 - w) + (g(0, 1) * (1 - u) + g(1, 1) * u) * w; };
    const cuon = (x, y, o, s) => { let v = 0, a = .55; for (let i = 0; i < 4; i++) { v += a * (1 - Math.abs(nz(x * o, y * o, o, s + i) * 2 - 1)); o *= 2; a *= .5; } return v; }; // gờ tròn kiểu súp lơ
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const q = (j * n + i) * 4; d[q] = cuon(i / n, j / n, 4, 1) * 245; d[q + 1] = cuon(i / n, j / n, 6, 9) * 245; d[q + 2] = nz(i / n * 5, j / n * 5, 5, 5) * 255; d[q + 3] = 255; }
    VAN = new T3.DataTexture(d, n, n); VAN.wrapS = VAN.wrapT = T3.RepeatWrapping; VAN.magFilter = VAN.minFilter = T3.LinearFilter; VAN.needsUpdate = true; return VAN;
  }
  class HatKhoi extends Hat {
    constructor(n) {
      super(1, 0); this.g.dispose(); this.n = n; const g = new T3.InstancedBufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.a = {}; for (const k of ['iP', 'iM', 'iK']) { const a = new T3.InstancedBufferAttribute(new Float32Array(n * 4), 4); a.setUsage(T3.DynamicDrawUsage); g.setAttribute(k, a); this.a[k] = a; } g.instanceCount = 0; this.g = g;
      // iP: tâm, nửa bề rộng. iM: màu, độ đặc. iK: hạt giống, góc xoay, tuổi 0..1, giờ
      this.m = new T3.Mesh(g, new T3.ShaderMaterial({ uniforms: { van: { value: vanKhoi() } }, transparent: true, depthWrite: false, vertexShader: `attribute vec4 iP, iM, iK; varying vec2 vQ; varying vec4 vM, vK; varying float vY; void main(){ float c = cos(iK.y), s = sin(iK.y); vQ = position.xy; vM = iM; vK = iK; vec4 v = viewMatrix * vec4(iP.xyz, 1.); v.xy += position.xy * iP.w; v.z += iP.w * .35; vY = iP.y + position.y * iP.w * .9; gl_Position = projectionMatrix * v; }`,
        fragmentShader: `uniform sampler2D van; varying vec2 vQ; varying vec4 vM, vK; varying float vY; void main(){ float c = cos(vK.y), s = sin(vK.y), t = vK.w; vec2 q = vec2(c*vQ.x - s*vQ.y, s*vQ.x + c*vQ.y), sd = vec2(fract(vK.x * 7.31), fract(vK.x * 3.17));
  vec2 w = vec2(texture2D(van, q * .16 + sd + vec2(t * .05, -t * .03)).b, texture2D(van, q * .16 + sd.yx + vec2(-t * .04, t * .05)).b) - .5; vec2 u = q * .145 + sd + w * .2;
  float h = texture2D(van, u + vec2(0., -t * .035)).r * .66 + texture2D(van, u * 1.7 - w * .12 + vec2(t * .03, 0.)).g * .34; vec2 L = vec2(-.045, .07), lq = vec2(c*L.x - s*L.y, s*L.x + c*L.y) ; float h2 = texture2D(van, u + lq * .5 + vec2(0., -t * .035)).r * .66 + texture2D(van, (u + lq * .5) * 1.7 - w * .12 + vec2(t * .03, 0.)).g * .34;
  float r = length(vQ), d = 1. - r + (h - .62) * 1.05 - vK.z * vK.z * .55; float a = smoothstep(.06, .5, d) * smoothstep(1., .8, r) * vM.a * smoothstep(-.12, .3, vY); if (a < .01) discard;
  float sg = clamp(.5 + vQ.y * .3 - vQ.x * .14 + (h - h2) * 2.6 + (d - .5) * .16, 0., 1.); vec3 m = mix(vM.rgb * .5, min(vec3(1.), vM.rgb * 1.16 + .07), sg); gl_FragColor = vec4(m, a); }` }));
      this.m.frustumCulled = false; this.m.renderOrder = 10; this.m.visible = false; this.S = [];
    }
    dau() { this.S.length = 0; }
    ve(h, k, a) { this.S.push([h, k]); }
    xongVe() {
      const S = this.S, P = camC.position, D = camC.getWorldDirection(HV), A = this.a.iP.array, M = this.a.iM.array, Q = this.a.iK.array; for (const s of S) s[2] = (s[0].p.x - P.x) * D.x + (s[0].p.y - P.y) * D.y + (s[0].p.z - P.z) * D.z; S.sort((a, b) => b[2] - a[2]); const n = Math.min(S.length, this.n);
      for (let i = 0; i < n; i++) { const [h, k] = S[i], o = i * 4, e = 1 - Math.pow(1 - k, 2.2), vao = Math.min(1, h.t / 110), ra = k < h.mo ? 1 : 1 - Math.pow((k - h.mo) / (1 - h.mo), 1.5); A[o] = h.p.x; A[o + 1] = h.p.y; A[o + 2] = h.p.z; A[o + 3] = (h.co + (Math.max(h.co2, h.co * 1.35) - h.co) * e) * .74 * (.45 + .55 * vao); const c = h.mau; M[o] = Math.pow(c.r, .4545); M[o + 1] = Math.pow(c.g, .4545); M[o + 2] = Math.pow(c.b, .4545); M[o + 3] = Math.min(.96, h.a * vao * ra); if (h.sd == null) h.sd = Math.random(); Q[o] = h.sd; Q[o + 1] = h.goc; Q[o + 2] = k; Q[o + 3] = h.t / 1000 * 2 + h.sd * 40; }
      this.g.instanceCount = n; this.m.visible = n > 0; if (n) for (const k in this.a) { this.a[k].clearUpdateRanges(); this.a[k].addUpdateRange(0, n * 4); this.a[k].needsUpdate = true; }
    }
  }
  const QX = new T3.Quaternion();
  let SANG = null, DAC = null, MEMK = null;
  const MAUD = {}, mauDac = c => MAUD[c] || (MAUD[c] = new T3.Color().setStyle(c, T3.LinearSRGBColorSpace)); // màu đặc: bộ đổ màu ghi thẳng ra màn hình nên giữ đúng mã màu
  const MAUN = {}, mauNan = c => MAUN[c] || (MAUN[c] = new T3.Color(c)); // màu đất nặn có ánh sáng sân chiếu vào
  const MAU = {}; const mau = c => MAU[c] || (MAU[c] = new T3.Color(c).convertSRGBToLinear());
  // tạo một hạt. o: {p, v, mau, co, co2, song, keo, roi, oi, quay, a, mo, san, xoay, f}
  function mot(o, dac) { const as = o.sang && !dac; dac = !as; if (o.co > 1.5 && !as && o.oi !== 'may') o.co = 1.5; const X = { p: VV(o.p), v: o.v ? VV(o.v) : V(0, 0, 0), mau: (as ? mau : mauNan)(Array.isArray(o.mau) ? o.mau[Math.floor(Math.random() * o.mau.length)] : o.mau || '#fff'), co: (o.co || .3) * CL.co, co2: (o.co2 == null ? (o.co || .3) * .2 : o.co2) * CL.co, song: o.song || 600, t: 0, keo: o.keo == null ? .2 : o.keo, roi: o.roi || 0, oi: OI[o.oi || 'dom'], quay: o.quay || 0, goc: o.goc == null ? R(0, 6.28) : o.goc, a: (o.a == null ? 1 : o.a) * (dac ? 1 : CL.sang), mo: o.mo == null ? .45 : o.mo, san: o.san, xoay: o.xoay, f: o.f, d: o.d }; if (o.oi === 'may' && !as) { if (!o.quay) X.quay = R(-.5, .5); MEMK.them(X); } else (as ? SANG : DAC).them(X); }
  // nổ một chùm: n hạt từ p, bay ra mọi hướng (hoặc theo huong với độ toả lan), tốc toc
  function no(p, o = {}) { const n = Math.round((o.n || 20) * CL.k * .55); const c = VV(p); for (let i = 0; i < n; i++) { let d; if (o.huong) { const h = VV(o.huong).normalize(); d = h.clone().add(V(R(-1, 1), R(-1, 1), R(-1, 1)).multiplyScalar(o.lan == null ? .5 : o.lan)).normalize(); } else { d = V(R(-1, 1), R(-1, 1) * (o.det ? .25 : 1) + (o.len || 0), R(-1, 1)).normalize(); } const t = (o.toc || 3) * R(.35, 1); mot(Object.assign({}, o, { p: c.clone().add(V(R(-1, 1), R(-1, 1), R(-1, 1)).multiplyScalar(o.r || 0)), v: d.multiplyScalar(t), co: (o.co || .3) * R(.6, 1.3), song: (o.song || 600) * R(.6, 1.2), quay: o.quay != null ? o.quay * R(-1, 1) : 0 }), o.dac); } }
  // ---- vệt lụa / vệt sáng bám theo một điểm ----
  class Vet {
    constructor(o) {
      this.o = Object.assign({ mau: '#7fd0c2', mau2: null, rong: .22, giu: 260, n: 36, nhon: 1 }, o); this.o.rong *= 1.35; const n = this.o.n; this.P = []; this.song = 1; this.ra = 1;
      const g = new T3.BufferGeometry(), pos = new Float32Array(n * 2 * 3), uv = new Float32Array(n * 2 * 2), idx = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      g.setIndex(idx); g.setAttribute('position', new T3.BufferAttribute(pos, 3).setUsage(T3.DynamicDrawUsage)); g.setAttribute('uv', new T3.BufferAttribute(uv, 2).setUsage(T3.DynamicDrawUsage)); g.setDrawRange(0, 0);
      const M = this.o.sang ? mau : mauDac, c1 = M(this.o.mau), c2 = M(this.o.mau2 || this.o.mau); this.u = { c1: { value: c1 }, c2: { value: c2 }, a: { value: 1 }, tt: { value: 0 } };
      this.m = new T3.Mesh(g, new T3.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, side: T3.DoubleSide, blending: this.o.sang ? T3.AdditiveBlending : T3.NormalBlending,
        vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
fragmentShader: `uniform vec3 c1; uniform vec3 c2; uniform float a; uniform float tt; varying vec2 vU; void main(){ float q = vU.y*2.-1., k = vU.x, e = 1.-abs(q); ${this.o.sang ? 'float f = smoothstep(0.,.35,e)*k*a; gl_FragColor = vec4(mix(c2,c1,k)*(1.+smoothstep(.6,1.,e)*.8)*f, 1.);' : 'float g = sin(k*37.)*.035+sin(k*83.+q*3.)*.02; float m = smoothstep(.0,.07,e+g-.03-(1.-a)*.9); if (m < .02) discard; float n = sqrt(max(0.,1.-q*q)); vec3 c = mix(c2,c1,smoothstep(.0,.85,k)); c *= .58+.5*n+.1*q; c += vec3(.16)*smoothstep(.16,.0,abs(q-.32)+g); c *= 1.-.1*smoothstep(.02,.0,abs(fract(k*6.+q*.12)-.5)-.0); gl_FragColor = vec4(c, m);'} }` }));
      this.m.frustumCulled = false; this.m.renderOrder = 13; this.g = g; nhom.add(this.m);
    }
    buoc(dt) {
      this.u.tt.value += dt / 1000; const now = thoi; if (this.song && this.o.lay) { const p = this.o.lay(); if (p) this.P.push({ p: p.clone(), t: now }); }
      while (this.P.length && (now - this.P[0].t > this.o.giu || this.P.length > this.o.n)) this.P.shift(); if (this.o.giu < 1e8) { let L = 0, j = this.P.length - 1; for (; j > 0; j--) { L += this.P[j].p.distanceTo(this.P[j - 1].p); if (L > (this.o.dai || 2.4)) break; } if (j > 0) this.P.splice(0, j); } if (!this.song) { this.ra -= dt / (this.o.tat || 220); this.u.a.value = Math.max(0, this.ra); }
      const P = this.P, n = P.length, pos = this.g.attributes.position.array, uv = this.g.attributes.uv.array; if (n < 2 || !camC) { this.g.setDrawRange(0, 0); return; }
      const cp = camC.position; for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)].p, b = P[Math.min(n - 1, i + 1)].p, d = b.clone().sub(a), q = P[i].p, toCam = cp.clone().sub(q); let s = d.cross(toCam).normalize(); const k = i / (n - 1), w = this.o.rong * (this.o.nhon ? Math.pow(k, .7) : 1) * (this.o.rongF ? this.o.rongF(k) : 1); s.multiplyScalar(w);
        pos.set([q.x + s.x, q.y + s.y, q.z + s.z, q.x - s.x, q.y - s.y, q.z - s.z], i * 6); const e = this.o.deu ? 1 : k; uv.set([e, 0, e, 1], i * 4); }
      this.g.attributes.position.needsUpdate = this.g.attributes.uv.needsUpdate = true; this.g.setDrawRange(0, (n - 1) * 6);
    }
    tat(ms) { this.song = 0; if (ms) this.o.tat = ms; }
    get xong() { return !this.song && this.ra <= 0; }
    huy() { nhom.remove(this.m); this.g.dispose(); this.m.material.dispose(); }
  }
  // ---- tấm phẳng vẽ bằng shader: vòng xung kích, vết chém lưỡi liềm, vòng phép dưới chân ----
  const VONG_FS = { // mép gồ ghề như đất vê tay, sáng tối theo khối tròn; mờ dần thì mảnh đi chứ không trong suốt
    vong: `vec2 q = vU*2.-1.; float r = length(q), g = atan(q.y,q.x), w = max(.02, day*1.15*min(1.,a*1.4)), go = sin(g*9.+tt*2.)*.012+sin(g*23.)*.007; float d = (r - (rr - w*.5) - go)/(w*.5*(1.+.25*sin(g*13.))); float m = smoothstep(1.,.86,abs(d)); if (m < .02) discard; vec3 k = c; k *= .62+.46*sqrt(max(0.,1.-d*d))-.1*d; gl_FragColor = vec4(k, m);`,
    chem: `vec2 q = vU*2.-1.; float r = length(q), g = atan(q.y,q.x), d = mod(g0 - g + 12.5664, 6.2832), u = 1. - d/max(.001,quet); if (d > quet) discard; float w = (.06+day*1.3)*pow(u,.7)*min(1.,a*1.5), go = sin(g*17.)*.012; float e = (r - (.9 - w*.5) - go)/(w*.5+.001), m = smoothstep(1.,.85,abs(e)); if (m < .02) discard; vec3 k = c; k = mix(k*.72, mix(k, vec3(1.), .7), smoothstep(-.5,.75,e)); k *= .7+.36*sqrt(max(0.,1.-e*e)); gl_FragColor = vec4(k, m);`,
    phap: `vec2 q = vU*2.-1.; float r = length(q), g = atan(q.y,q.x), v = min(abs(r-.9)-.03, abs(r-.74)-.018); v = min(v, max(abs(sin(g*4.+tt*.8))*r*.25-.014, max(.36-r, r-.74))); float m = smoothstep(.012,0.,v)*step(r,.96)*step(.02,a); if (m < .02) discard; vec3 k = c*(.75+.3*smoothstep(0.,-.025,v)); gl_FragColor = vec4(k, m*min(1.,a*1.5));`,
    dia: `vec2 q = vU*2.-1.; float r = length(q); float g = atan(q.y,q.x); float xo = sin(g*3. + r*9. - tt*4.)*.5+.5; float m = smoothstep(1.,.25,r) * (.35 + .65*xo) * a; gl_FragColor = vec4(c * m, m*.9);`
  };
  class Tam {
    constructor(kieu) {
      this.kieu = kieu; this.u = { c: { value: new T3.Color() }, a: { value: 1 }, rr: { value: .5 }, day: { value: .08 }, g0: { value: 0 }, quet: { value: 1 }, tt: { value: 0 } };
      this.m = new T3.Mesh(new T3.PlaneGeometry(2, 2), new T3.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, side: T3.DoubleSide, blending: T3.NormalBlending,
        vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }', fragmentShader: `uniform vec3 c; uniform float a; uniform float rr; uniform float day; uniform float g0; uniform float quet; uniform float tt; varying vec2 vU; void main(){ ${VONG_FS[kieu]} }` }));
      this.m.frustumCulled = false; this.m.renderOrder = 10; this.m.visible = false; nhom.add(this.m); this.ban = 0;
    }
  }
  const KHO = {}; function tam(kieu) { const l = KHO[kieu] || (KHO[kieu] = []); let t = l.find(x => !x.ban); if (!t) { if (l.length > 14) { t = l[0]; t.dung && t.dung(); } else { t = new Tam(kieu); l.push(t); } } t.ban = 1; t.m.visible = true; return t; }
  function nha(t) { t.ban = 0; t.m.visible = false; t.dung = null; }
  // xoay tấm cho mặt nhìn theo pháp tuyến n (mặc định nằm ngang trên sân)
  function huongTam(m, n, quay = 0) { const q = new T3.Quaternion().setFromUnitVectors(V(0, 0, 1), VV(n || [0, 1, 0]).normalize()); m.quaternion.copy(q); if (quay) m.rotateZ(quay); }
  // vòng xung kích lan ra: p tâm, r bán kính cuối, ms, mau, n pháp tuyến, day độ dày, cao: nâng khỏi đất
  function vong(p, o = {}) { const t = tam('vong'), ms = o.ms || 520, r = o.r || 2.4, r0 = o.r0 || .1; t.m.position.copy(VV(p)); huongTam(t.m, o.n); t.u.c.value.copy(mauDac(o.mau || '#bff3e8')); t.u.day.value = Math.max(.13, o.day || .1); let x = 0; const id = them(dt => { x += dt / ms; const k = 1 - Math.pow(1 - K(x), 3); const R_ = r0 + (r - r0) * k; t.m.scale.setScalar(R_ / .5 * .5 + .001); t.u.rr.value = .92; t.u.a.value = (o.a || 1) * (1 - K(x)) ; t.u.tt.value += dt / 1000; if (x >= 1) { nha(t); return 1; } }); t.dung = () => bo(id); return t; }
  // vết chém lưỡi liềm quét qua: p tâm, r bán kính, n pháp tuyến mặt phẳng chém, tu: góc bắt đầu, quet: góc quét (rad), ms
  function chem(p, o = {}) { const t = tam('chem'), ms = o.ms || 260, r = o.r || 1.4; t.m.position.copy(VV(p)); huongTam(t.m, o.n || [0, 1, 0], o.xoay || 0); t.m.scale.setScalar(r); t.u.c.value.copy(mauDac(o.mau || '#a8fff0')); t.u.day.value = o.day || .16; let x = 0; const g0 = o.tu || 0, Q = o.quet || 3.6, chieu = o.chieu || 1; t.m.scale.x *= chieu;
    const id = them(dt => { x += dt / ms; const k = K(x / .55), e = 1 - Math.pow(1 - k, 2); t.u.g0.value = g0 + Q * e; t.u.quet.value = Math.max(.05, Q * Math.min(e, .85)) * (1 - K((x - .55) / .45) * .7); t.u.a.value = (o.a || 1) * (1 - K((x - .5) / .5)); if (x >= 1) { nha(t); return 1; } }); t.dung = () => bo(id); return t; }
  // vòng phép xoay dưới chân, giữ tới khi tắt: trả về {tat()}
  const phap = () => ({ tat() {}, m: new THREE.Object3D() }); // vòng phép sáng vẽ trên nền: bỏ, sân chỉ có đất nặn
  // ---- lốc xoáy: phễu sọc xoắn, hai lớp ----
  function locMat(c1, c2) { return new T3.ShaderMaterial({ uniforms: { c1: { value: mauDac(c1) }, c2: { value: mauDac(c2) }, a: { value: 0 }, tt: { value: 0 }, xo: { value: 3 } }, transparent: true, depthWrite: false, side: T3.DoubleSide, blending: T3.NormalBlending,
    vertexShader: 'varying vec2 vU; uniform float tt; void main(){ vU = uv; vec3 p = position; float w = sin(uv.y*7. - tt*5.)*.06*uv.y; p.x += w; p.z += cos(uv.y*6. - tt*4.)*.06*uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.); }',
    fragmentShader: 'uniform vec3 c1; uniform vec3 c2; uniform float a; uniform float tt; uniform float xo; varying vec2 vU; void main(){ float s = fract(vU.x*xo + vU.y*2.2 - tt*1.6); float b = smoothstep(.0,.06,s)*(1.-smoothstep(.12,.34,s)); float s2 = fract(vU.x*(xo+2.) - vU.y*1.3 - tt*2.3); b = max(b, .5*smoothstep(.0,.05,s2)*(1.-smoothstep(.1,.24,s2))); b += .07; float h = smoothstep(0.,.12,vU.y)*(1.-smoothstep(.82,1.,vU.y)); float q = b*h; if (q < .3 || a < .05) discard; vec3 c = mix(c2, c1, vU.y) * (.62+.42*q); gl_FragColor = vec4(c, smoothstep(.3,.42,q)*min(1.,a*2.)); }' }); }
  function loc(p, o = {}) {
    const g = new T3.Group(), cao = o.cao || 3, r = o.r || 1, l = []; g.position.copy(VV(p));
    for (const [k, c1, c2, xo] of [[1, o.mau || '#c9fff4', o.mau2 || '#3f9d90', 3], [.6, '#dffcf6', o.mau2 || '#3f9d90', 4]]) { const geo = new T3.CylinderGeometry(r * k, r * k * .16, cao, 28, 10, true); geo.translate(0, cao / 2, 0); const m = new T3.Mesh(geo, locMat(c1, c2)); m.material.uniforms.xo.value = xo; m.frustumCulled = false; m.renderOrder = 12; g.add(m); l.push(m); }
    nhom.add(g); let a = 0, tat = 0, x = 0; const ra = o.ra || 300;
    const id = them(dt => { x += dt; a = tat ? a - dt / ra : Math.min(1, a + dt / ra); l.forEach((m, i) => { m.material.uniforms.tt.value += dt / 1000 * (i ? 1.4 : 1) * (o.toc || 1); m.material.uniforms.a.value = Math.max(0, a) * (o.a || 1); m.rotation.y += dt / 1000 * (i ? 9 : 6); }); g.scale.set(1, .2 + .8 * Math.min(1, Math.max(0, a) * 1.2), 1); if (o.theo) { const q = o.theo(x); if (q) g.position.copy(q); }
      if (Math.random() < dt / 30 * CL.k) { const h = R(0, cao), rr = r * (.16 + .84 * h / cao) * R(.9, 1.3), gg = R(0, 6.28); mot({ p: [g.position.x + Math.cos(gg) * rr, g.position.y + h, g.position.z + Math.sin(gg) * rr], mau: [o.mau || '#bff3e8', '#ffffff'], co: R(.08, .18), song: 600, oi: 'vet', keo: .5, xoay: { c: g.position.clone(), w: 7, len: 1.2 }, goc: gg }); }
      if (tat && a <= 0) { nhom.remove(g); l.forEach(m => { m.geometry.dispose(); m.material.dispose(); }); return 1; } if (o.ms && x > o.ms) tat = 1; });
    return { g, tat(ms) { if (ms) o.ra = ms; tat = 1; }, id };
  }
  // ---- cột sáng thẳng đứng ----
  function cot(p, o = {}) { const c = VV(p), r = o.r || .6, cao = o.cao || 4, ms = o.ms || 700, M = [o.mau || '#e9fbf5', '#ffffff', o.mau || '#e9fbf5'], n = Math.min(26, 8 + r * 8 + cao * 2); let i = 0;
    phat(ms * .72, n * 1000 / (ms * .72), () => { const g = i++ * 2.4, rr = r * R(.75, 1.08), v = cao / (ms / 1000) * R(.7, 1.1); return { p: [c.x + Math.cos(g) * rr, c.y + R(0, .25), c.z + Math.sin(g) * rr], mau: M, co: R(.2, .34), co2: .1, song: ms * .75, oi: ['vet', 'dom', 'sao'][i % 3], quay: 4, mo: .7, f: (h, s) => { h.p.y += v * s; const a = 3.4 * s, x = h.p.x - c.x, z = h.p.z - c.z; h.p.x = c.x + x * Math.cos(a) - z * Math.sin(a); h.p.z = c.z + x * Math.sin(a) + z * Math.cos(a); } }; }); den(c.clone().setY(c.y + cao * .3), o.mau || '#e9fbf5', 2.5, ms); return null; }
  // ---- sét: đường gấp khúc giật liên hồi từ a tới b ----
  function set(a, b, o = {}) { const A = VV(a), B = VV(b), H = typeof SAN !== 'undefined' && SAN.hieu, ms = o.ms || 380, nh = o.nhanh == null ? 2 : o.nhanh, L = A.distanceTo(B), n = Math.max(4, Math.min(8, Math.round(L * 1.9))), to = o.to || 1; if (!H) return { tat() {} }; const mc = o.mau || '#ffd23a', M = []; let het = 0;
    const nhanh = Array.from({ length: Math.min(3, nh) + 1 }, (_, j) => Array.from({ length: j ? 3 : n }, () => [H._m('con', j ? mc : '#fffbe0', 1.25), j ? null : H._m('con', mc, 1.1)])); nhanh.forEach(l => l.forEach(x => x.forEach(m => m && M.push(m))));
    const ve = () => { const P = [A]; for (let i = 1; i < n; i++) { const q = A.clone().lerp(B, i / n), z = .17 * Math.min(1.6, L * .5) * (i % 2 ? 1 : -1); q.add(V(z * R(.6, 1.3), R(-.1, .1), R(-.14, .14))); P.push(q); } P.push(B); nhanh.forEach((l, j) => { let Q = P; if (j) { const s = P[1 + Math.random() * (n - 2) | 0]; Q = [s]; for (let i = 1; i < 4; i++) Q.push(s.clone().add(V(R(.2, .4) * i * (j % 2 ? 1 : -1) * to ** .5, -R(.12, .26) * i, R(-.15, .15)))); } l.forEach(([m, v], i) => { const x = [Q[i].x, Q[i].y, Q[i].z], y = [Q[i + 1].x, Q[i + 1].y, Q[i + 1].z], d = (j ? .06 : .085) * to * (1 - .35 * i / l.length); H._dai(m, x, y, d, .9); if (v) H._dai(v, x, y, d * 1.75, .9); if (v) { const g = matHX().position.clone().sub(Q[i]).normalize().multiplyScalar(-d * .9); v.x += g.x; v.y += g.y; v.z += g.z; } }); }); M.forEach(m => { m.g = [m.a, m.c]; }); };
    ve(); let x = 0, nh2 = 0; const id = them(dt => { x += dt; nh2 += dt; if (nh2 > 75 && x < ms * .6) { nh2 = 0; ve(); } const k = x < ms * .55 ? 1 : 1 - (x - ms * .55) / (ms * .45); M.forEach(m => { m.a = m.g[0] * Math.max(0, k); m.c = m.g[1] * Math.max(0, k); }); if (x >= ms || het) { H._bo(M); return 1; } }); return { tat() { bo(id); H._bo(M); } }; }
  // ---- mây bão: đĩa xoáy lơ lửng trên sân ----
  function may(p, o = {}) { const t = tam('dia'); t.m.position.copy(VV(p)); huongTam(t.m, [0, -1, 0]); t.m.scale.setScalar(o.r || 6); t.u.c.value.copy(mauDac(o.mau || '#2c4b52')); let a = 0, tat = 0; const id = them(dt => { t.u.tt.value += dt / 1000 * (o.toc || 1); a = tat ? a - dt / 400 : Math.min(1, a + dt / 500); t.u.a.value = Math.max(0, a) * (o.a || .85); t.m.rotateZ(dt / 1000 * .8); if (tat && a <= 0) { nha(t); return 1; } }); t.dung = () => bo(id); return { tat() { tat = 1; } }; }
  // ---- đèn chớp: một đèn điểm dùng chung ----
  let DEN = null, denK = 0, denMs = 1, denX = 1;
  function den(p, c = '#bff3e8', k = 6, ms = 260) { if (!DEN) return; DEN.position.copy(VV(p)); DEN.color.copy(mau(c)); denK = k; denMs = ms; denX = 0; }
  // ---- chớp màn hình: dùng lớp chớp của game, tự giới hạn cường độ và nhịp ----
  function chop_(c = '#ffffff', a = .3) { if (typeof chop === 'function') chop(Math.min(.3, a), c); }
  // ---- việc chạy theo khung hình ----
  let sid = 0; const viec = new Map();
  function them(f) { const id = ++sid; viec.set(id, f); return id; }
  function bo(id) { viec.delete(id); }
  const vets = new Set();
  function vet(o) { const v = new Vet(o); vets.add(v); return v; }
  // phát hạt liên tục trong ms: f(k) trả về thông số một hạt (hoặc null), mỗi giây n hạt
  function phat(ms, n, f) { n = n > 60 ? 60 + (n - 60) * .34 : n; let x = 0, d = 0; return them(dt => { x += dt; d += dt * n / 1000 * CL.k; while (d >= 1) { d--; const o = f(x / ms); if (o) mot(o, o.dac); } if (x >= ms) return 1; }); }
  // lấp lánh: đốm sao nhấp nháy đọng lại quanh p (bay lơ lửng, chớp tắt), dùng sau cú chạm và quanh vật phép
  function lapLanh(p, o = {}) { const c = VV(p), n = Math.round((o.n || 14) * CL.k); for (let i = 0; i < n; i++) { const ph = R(0, 6.28), f = R(9, 16), q = c.clone().add(V(R(-1, 1), R(-.3, 1), R(-1, 1)).multiplyScalar(o.r || .8)), v = V(R(-.2, .2), R(.15, .5) * (o.len == null ? 1 : o.len), R(-.2, .2)), co = (o.co || .22) * R(.6, 1.3) * CL.co;
    mot({ sang: i % 2, p: q, mau: o.mau || ['#ffffff', '#fff3b8', '#bff3e8', '#ffd36b'], co, co2: co, song: (o.song || 1300) * R(.6, 1.2), oi: 'sao', mo: .7, quay: R(-3, 3), f: (h, s, k) => { h.p.addScaledVector(v, s); const z = Math.max(0, Math.sin(k * f + ph)); h.co = h.co2 = co * (.25 + .75 * z * z) / CL.co; } }); } }
  // phát lấp lánh theo một điểm đang di chuyển
  function lapLanhTheo(lay, ms, n = 30, o = {}) { return phat(ms, n, () => { const p = lay(); if (!p) return null; const ph = R(0, 6.28), co = (o.co || .18) * R(.6, 1.3); return { p: p.clone().add(V(R(-1, 1), R(-1, 1), R(-1, 1)).multiplyScalar(o.r || .3)), v: [R(-.3, .3), R(.1, .6), R(-.3, .3)], mau: o.mau || ['#ffffff', '#fff3b8', '#bff3e8'], co, co2: co * .3, song: R(500, 900), oi: 'sao', quay: R(-4, 4), keo: .4 }; }); }
  const CL = { k: 1, co: 1.05, sang: 1 }; // chất lượng: hạ số hạt khi máy yếu
  function mo(scene, cam) {
    if (sc) { xoa(); nhom.clear(); for (const k in KHO) delete KHO[k]; }
    sc = scene; camC = cam; ATL = atlas(); SANG = new Hat(300, 1); DAC = new HatDat(620); MEMK = new HatKhoi(170); nhom.add(SANG.m, ...DAC.im, MEMK.m); sc.add(nhom); DEN = new T3.PointLight('#ffffff', 0, 9, 1.6); DEN.position.set(0, 2, 0); sc.add(DEN);
  }
  function buoc(dt, h) {
    if (!sc) return; thoi += dt; if (h) { H = h; } const k = H / 2 / Math.tan(camC.fov * Math.PI / 360); SANG.u.k.value = DAC.u.k.value = k;
    for (const [id, f] of [...viec]) { let r; try { r = f(dt); } catch (e) { console.error(e); r = 1; } if (r) viec.delete(id); }
    for (const v of vets) { v.buoc(dt); if (v.xong) { v.huy(); vets.delete(v); } }
    SANG.buoc(dt); DAC.buoc(dt); MEMK.buoc(dt);
    if (DEN) { denX += dt / denMs; DEN.intensity = denK * .45 * Math.max(0, 1 - denX) ** 2; }
  }
  // vẽ thử mỗi loại một cái lúc màn chờ để máy dịch sẵn bộ đổ màu
  function ham() { const p = [0, .5, 0], q = [1, 1, 0]; mot({ p }); mot({ p, mau: '#fff' }, 1); mot({ p, mau: '#fff', oi: 'may', co: .01 }); for (const k of ['vong', 'chem', 'phap', 'dia']) { const t = tam(k); t.m.position.set(0, .5, 0); t.m.scale.setScalar(.01); } const l = [vet({ lay: () => V(Math.random(), .5, 0), rong: .01 }), vet({ lay: () => V(Math.random(), .5, 0), rong: .01, dac: 1 })]; l.forEach(v => { v.buoc(16); v.buoc(16); }); loc(p, { r: .01, cao: .01 }); cot(p, { r: .01, cao: .01 }); set(p, q, { to: .01 }); }
  function xoa() {
    viec.clear(); for (const v of vets) v.huy(); vets.clear(); if (SANG) { SANG.L = []; DAC.L = []; MEMK.L = []; SANG.buoc(0); DAC.buoc(0); MEMK.buoc(0); }
    for (const k in KHO) for (const t of KHO[k]) nha(t);
    for (const o of nhom.children.slice()) if (o !== SANG.m && o !== MEMK.m && !DAC.im.includes(o) && !Object.values(KHO).some(l => l.some(t => t.m === o))) { nhom.remove(o); o.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); }); }
    denK = 0; if (DEN) DEN.intensity = 0;
  }
  const hex = c => Array.isArray(c) ? '#' + c.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('') : c;
  const tuc = (oi, a) => { if (TUC.length < 260) TUC.push([oi, a]); };
  // mẫu giữ lại mãi cho bộ đổ màu khỏi bị bỏ rồi dịch lại giữa trận
  const giuAm = () => [{}, { sang: 1 }].map(o => { const v = new Vet(Object.assign({ n: 4 }, o)); nhom.remove(v.m); v.g.setDrawRange(0, 6); return v.m; }).concat(new T3.Mesh(new T3.PlaneGeometry(.1, .1), locMat('#ffffff', '#ffffff')));
  return { dat: 1, giuAm, tuc, hex, lapLanh, lapLanhTheo, mo, buoc, ham, xoa, mot, no, vet, vong, chem, phap, loc, cot, set, may, den, chop: chop_, phat, them, bo, CL, get diem() { return SANG ? [SANG, DAC, MEMK].flatMap(x => x.L) : []; }, get so() { return SANG ? SANG.L.length + DAC.L.length + MEMK.L.length : 0; }, V, R };
})();
