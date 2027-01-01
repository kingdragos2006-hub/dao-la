// ===== HX: lớp hiệu ứng sáng của cảnh diễn 2.6 (từ mẫu Diều Bão): hạt cộng sáng, hạt giấy, vệt lụa, sóng xung kích, vết chém, lốc xoáy, sét, mây bão, đèn chớp =====
// Mọi thứ chạy theo thời gian trận (đã nhân tốc độ xem và chậm lại). HX.xoa() dọn sạch tức thì lúc rời trận.
const HX = (() => {
  const T3 = THREE, V = (x, y, z) => new T3.Vector3(x, y, z), R = (a, b) => a + Math.random() * (b - a), K = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
  const VV = p => p && p.isVector3 ? p.clone() : V(p[0], p[1], p[2]);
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
    buoc(dt) {
      const s = dt / 1000, L = this.L; let j = 0; for (let i = 0; i < L.length; i++) { const h = L[i]; h.t += dt; if (h.t >= h.song) continue; const k = h.t / h.song;
        if (h.f) h.f(h, s, k); else { const d = Math.pow(h.keo, s); h.v.multiplyScalar(d); h.v.y -= h.roi * s; if (h.xoay) { const r = h.p.clone().sub(h.xoay.c); const a = h.xoay.w * s; const cx = Math.cos(a), sx = Math.sin(a); h.p.set(h.xoay.c.x + r.x * cx - r.z * sx, h.p.y + h.xoay.len * s, h.xoay.c.z + r.x * sx + r.z * cx); } h.p.addScaledVector(h.v, s); if (h.san && h.p.y < .03) { h.p.y = .03; h.v.y *= -.3; h.v.x *= .6; h.v.z *= .6; } }
        h.goc += h.quay * s; const a = (k < .12 ? k / .12 : 1) * (1 - Math.pow(K((k - h.mo) / (1 - h.mo)), 1.6));
        this.p[j * 3] = h.p.x; this.p[j * 3 + 1] = h.p.y; this.p[j * 3 + 2] = h.p.z; const m = h.mau; this.c[j * 4] = m.r; this.c[j * 4 + 1] = m.g; this.c[j * 4 + 2] = m.b; this.c[j * 4 + 3] = a * h.a;
        this.s[j * 3] = h.co + (h.co2 - h.co) * k; this.s[j * 3 + 1] = h.oi; this.s[j * 3 + 2] = h.goc; L[j++] = h; }
      L.length = j; this.g.setDrawRange(0, j); for (const k of ['position', 'mau', 'ts']) this.g.attributes[k].needsUpdate = true;
    }
  }
  let SANG = null, DAC = null;
  const MAUD = {}, mauDac = c => MAUD[c] || (MAUD[c] = new T3.Color().setStyle(c, T3.LinearSRGBColorSpace)); // màu đặc: bộ đổ màu ghi thẳng ra màn hình nên giữ đúng mã màu
  const MAU = {}; const mau = c => MAU[c] || (MAU[c] = new T3.Color(c).convertSRGBToLinear());
  // tạo một hạt. o: {p, v, mau, co, co2, song, keo, roi, oi, quay, a, mo, san, xoay, f}
  function mot(o, dac) { (dac ? DAC : SANG).them({ p: VV(o.p), v: o.v ? VV(o.v) : V(0, 0, 0), mau: (dac ? mauDac : mau)(Array.isArray(o.mau) ? o.mau[Math.floor(Math.random() * o.mau.length)] : o.mau || '#fff'), co: (o.co || .3) * CL.co, co2: (o.co2 == null ? (o.co || .3) * .2 : o.co2) * CL.co, song: o.song || 600, t: 0, keo: o.keo == null ? .2 : o.keo, roi: o.roi || 0, oi: OI[o.oi || 'dom'], quay: o.quay || 0, goc: o.goc == null ? R(0, 6.28) : o.goc, a: (o.a == null ? 1 : o.a) * (dac ? 1 : CL.sang), mo: o.mo == null ? .45 : o.mo, san: o.san, xoay: o.xoay, f: o.f, d: o.d }); }
  // nổ một chùm: n hạt từ p, bay ra mọi hướng (hoặc theo huong với độ toả lan), tốc toc
  function no(p, o = {}) { const n = Math.round((o.n || 20) * CL.k); const c = VV(p); for (let i = 0; i < n; i++) { let d; if (o.huong) { const h = VV(o.huong).normalize(); d = h.clone().add(V(R(-1, 1), R(-1, 1), R(-1, 1)).multiplyScalar(o.lan == null ? .5 : o.lan)).normalize(); } else { d = V(R(-1, 1), R(-1, 1) * (o.det ? .25 : 1) + (o.len || 0), R(-1, 1)).normalize(); } const t = (o.toc || 3) * R(.35, 1); mot(Object.assign({}, o, { p: c.clone().add(V(R(-1, 1), R(-1, 1), R(-1, 1)).multiplyScalar(o.r || 0)), v: d.multiplyScalar(t), co: (o.co || .3) * R(.6, 1.3), song: (o.song || 600) * R(.6, 1.2), quay: o.quay != null ? o.quay * R(-1, 1) : 0 }), o.dac); } }
  // ---- vệt lụa / vệt sáng bám theo một điểm ----
  class Vet {
    constructor(o) {
      this.o = Object.assign({ mau: '#7fd0c2', mau2: null, rong: .22, giu: 260, n: 36, nhon: 1 }, o); this.o.rong *= 1.35; const n = this.o.n; this.P = []; this.song = 1; this.ra = 1;
      const g = new T3.BufferGeometry(), pos = new Float32Array(n * 2 * 3), uv = new Float32Array(n * 2 * 2), idx = []; for (let i = 0; i < n - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      g.setIndex(idx); g.setAttribute('position', new T3.BufferAttribute(pos, 3).setUsage(T3.DynamicDrawUsage)); g.setAttribute('uv', new T3.BufferAttribute(uv, 2).setUsage(T3.DynamicDrawUsage)); g.setDrawRange(0, 0);
      const M = this.o.dac ? mauDac : mau, c1 = M(this.o.mau), c2 = M(this.o.mau2 || this.o.mau); this.u = { c1: { value: c1 }, c2: { value: c2 }, a: { value: 1 }, tt: { value: 0 } };
      this.m = new T3.Mesh(g, new T3.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, side: T3.DoubleSide, blending: this.o.dac ? T3.NormalBlending : T3.AdditiveBlending,
        vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
        fragmentShader: `uniform vec3 c1; uniform vec3 c2; uniform float a; uniform float tt; varying vec2 vU; void main(){ float e = 1. - abs(vU.y*2.-1.); float k = vU.x; float f = smoothstep(0.,.35,e) * k * a; float s = .75 + .25*sin(k*30. - tt*14.); vec3 c = mix(c2, c1, k) * (1. + smoothstep(.6,1.,e)*.8); ${this.o.dac ? 'gl_FragColor = vec4(c, smoothstep(.05,.3,e)*smoothstep(0.,.25,k)*a);' : 'gl_FragColor = vec4(c * f * s * .85, 1.);'} }` }));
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
  const VONG_FS = {
    vong: `float r = length(vU*2.-1.); float w = day; float b = smoothstep(rr-w, rr, r) * (1.-smoothstep(rr, rr+w*.35, r)); float sp = .7 + .3*sin(atan(vU.y-.5,vU.x-.5)*16. + tt*8.); gl_FragColor = vec4(c * b * a * sp * 1.15, 1.);`,
    chem: `vec2 q = vU*2.-1.; float r = length(q); float g = atan(q.y,q.x); float d = mod(g0 - g + 6.2832*2., 6.2832); float trong = step(d, quet); float duoi = trong * (1. - d / max(.001,quet)); float b = smoothstep(.62-day, .78, r) * (1.-smoothstep(.86, .98, r)); float lo = smoothstep(.9, 1., duoi); gl_FragColor = vec4((c + vec3(lo)) * b * pow(duoi,1.4) * a * 1.4, 1.);`,
    phap: `vec2 q = vU*2.-1.; float r = length(q); float g = atan(q.y,q.x); float v1 = smoothstep(.02,0.,abs(r-.92)) + smoothstep(.015,0.,abs(r-.78)); float tia = smoothstep(.05,0.,abs(sin(g*8. + tt*1.5))*r) * step(.36,r)*step(r,.78); float xo = smoothstep(.03,0.,abs(r - (.46 + .1*sin(g*3. - tt*3.)))); float m = (v1 + tia*.6 + xo) * (1.-smoothstep(.95,1.,r)); gl_FragColor = vec4(c * m * a * .8, 1.);`,
    dia: `vec2 q = vU*2.-1.; float r = length(q); float g = atan(q.y,q.x); float xo = sin(g*3. + r*9. - tt*4.)*.5+.5; float m = smoothstep(1.,.25,r) * (.35 + .65*xo) * a; gl_FragColor = vec4(c * m, m*.9);`
  };
  class Tam {
    constructor(kieu) {
      this.kieu = kieu; this.u = { c: { value: new T3.Color() }, a: { value: 1 }, rr: { value: .5 }, day: { value: .08 }, g0: { value: 0 }, quet: { value: 1 }, tt: { value: 0 } };
      this.m = new T3.Mesh(new T3.PlaneGeometry(2, 2), new T3.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, side: T3.DoubleSide, blending: kieu === 'dia' ? T3.NormalBlending : T3.AdditiveBlending,
        vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }', fragmentShader: `uniform vec3 c; uniform float a; uniform float rr; uniform float day; uniform float g0; uniform float quet; uniform float tt; varying vec2 vU; void main(){ ${VONG_FS[kieu]} }` }));
      this.m.frustumCulled = false; this.m.renderOrder = 10; this.m.visible = false; nhom.add(this.m); this.ban = 0;
    }
  }
  const KHO = {}; function tam(kieu) { const l = KHO[kieu] || (KHO[kieu] = []); let t = l.find(x => !x.ban); if (!t) { if (l.length > 14) { t = l[0]; t.dung && t.dung(); } else { t = new Tam(kieu); l.push(t); } } t.ban = 1; t.m.visible = true; return t; }
  function nha(t) { t.ban = 0; t.m.visible = false; t.dung = null; }
  // xoay tấm cho mặt nhìn theo pháp tuyến n (mặc định nằm ngang trên sân)
  function huongTam(m, n, quay = 0) { const q = new T3.Quaternion().setFromUnitVectors(V(0, 0, 1), VV(n || [0, 1, 0]).normalize()); m.quaternion.copy(q); if (quay) m.rotateZ(quay); }
  // vòng xung kích lan ra: p tâm, r bán kính cuối, ms, mau, n pháp tuyến, day độ dày, cao: nâng khỏi đất
  function vong(p, o = {}) { const t = tam('vong'), ms = o.ms || 520, r = o.r || 2.4, r0 = o.r0 || .1; t.m.position.copy(VV(p)); huongTam(t.m, o.n); t.u.c.value.copy(mau(o.mau || '#bff3e8')); t.u.day.value = o.day || .1; let x = 0; const id = them(dt => { x += dt / ms; const k = 1 - Math.pow(1 - K(x), 3); const R_ = r0 + (r - r0) * k; t.m.scale.setScalar(R_ / .5 * .5 + .001); t.u.rr.value = .92; t.u.a.value = (o.a || 1) * (1 - K(x)) ; t.u.tt.value += dt / 1000; if (x >= 1) { nha(t); return 1; } }); t.dung = () => bo(id); return t; }
  // vết chém lưỡi liềm quét qua: p tâm, r bán kính, n pháp tuyến mặt phẳng chém, tu: góc bắt đầu, quet: góc quét (rad), ms
  function chem(p, o = {}) { const t = tam('chem'), ms = o.ms || 260, r = o.r || 1.4; t.m.position.copy(VV(p)); huongTam(t.m, o.n || [0, 1, 0], o.xoay || 0); t.m.scale.setScalar(r); t.u.c.value.copy(mau(o.mau || '#a8fff0')); t.u.day.value = o.day || .16; let x = 0; const g0 = o.tu || 0, Q = o.quet || 3.6, chieu = o.chieu || 1; t.m.scale.x *= chieu;
    const id = them(dt => { x += dt / ms; const k = K(x / .55), e = 1 - Math.pow(1 - k, 2); t.u.g0.value = g0 + Q * e; t.u.quet.value = Math.max(.05, Q * Math.min(e, .85)) * (1 - K((x - .55) / .45) * .7); t.u.a.value = (o.a || 1) * (1 - K((x - .5) / .5)); if (x >= 1) { nha(t); return 1; } }); t.dung = () => bo(id); return t; }
  // vòng phép xoay dưới chân, giữ tới khi tắt: trả về {tat()}
  function phap(p, o = {}) { const t = tam(o.kieu || 'phap'), r = o.r || 1.2; t.m.position.copy(VV(p)); t.m.position.y = Math.max(t.m.position.y, .05); huongTam(t.m, o.n, 0); t.u.c.value.copy(mau(o.mau || '#7fd0c2')); let a = 0, tat = 0, x = 0; const ra = o.ra || 260;
    const id = them(dt => { x += dt; t.u.tt.value += dt / 1000 * (o.toc || 1); a = tat ? a - dt / ra : Math.min(1, a + dt / ra); t.m.scale.setScalar(r * (tat ? 1 + (1 - a) * .3 : .6 + .4 * Math.min(1, a))); t.m.rotateZ(dt / 1000 * (o.quay || .6)); if (o.theo) { const q = o.theo(); if (q) t.m.position.set(q.x, Math.max(.05, t.m.position.y), q.z); } t.u.a.value = Math.max(0, a) * (o.a || 1); if (tat && a <= 0) { nha(t); return 1; } if (o.ms && x > o.ms) tat = 1; });
    t.dung = () => bo(id); return { tat(ms) { if (ms) o.ra = ms; tat = 1; }, m: t.m }; }
  // ---- lốc xoáy: phễu sọc xoắn, hai lớp ----
  function locMat(c1, c2) { return new T3.ShaderMaterial({ uniforms: { c1: { value: mau(c1) }, c2: { value: mau(c2) }, a: { value: 0 }, tt: { value: 0 }, xo: { value: 3 } }, transparent: true, depthWrite: false, side: T3.DoubleSide, blending: T3.AdditiveBlending,
    vertexShader: 'varying vec2 vU; uniform float tt; void main(){ vU = uv; vec3 p = position; float w = sin(uv.y*7. - tt*5.)*.06*uv.y; p.x += w; p.z += cos(uv.y*6. - tt*4.)*.06*uv.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.); }',
    fragmentShader: 'uniform vec3 c1; uniform vec3 c2; uniform float a; uniform float tt; uniform float xo; varying vec2 vU; void main(){ float s = fract(vU.x*xo + vU.y*2.2 - tt*1.6); float b = smoothstep(.0,.06,s)*(1.-smoothstep(.12,.34,s)); float s2 = fract(vU.x*(xo+2.) - vU.y*1.3 - tt*2.3); b = max(b, .5*smoothstep(.0,.05,s2)*(1.-smoothstep(.1,.24,s2))); b += .07; float h = smoothstep(0.,.12,vU.y)*(1.-smoothstep(.82,1.,vU.y)); vec3 c = mix(c2, c1, vU.y); gl_FragColor = vec4(c * b * h * a * .42, 1.); }' }); }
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
  function cot(p, o = {}) { const geo = new T3.CylinderGeometry(o.r || .6, (o.r || .6) * (o.day || 1), o.cao || 4, 24, 1, true); geo.translate(0, (o.cao || 4) / 2, 0); const m = new T3.Mesh(geo, new T3.ShaderMaterial({ uniforms: { c: { value: mau(o.mau || '#e9fbf5') }, a: { value: 0 }, tt: { value: 0 } }, transparent: true, depthWrite: false, side: T3.DoubleSide, blending: T3.AdditiveBlending,
    vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }', fragmentShader: 'uniform vec3 c; uniform float a; uniform float tt; varying vec2 vU; void main(){ float h = (1.-vU.y); float s = .6 + .4*sin(vU.x*25.+tt*3.)*sin(vU.y*8.-tt*6.); gl_FragColor = vec4(c * h * h * a * s * .7, 1.); }' }));
    m.position.copy(VV(p)); m.frustumCulled = false; m.renderOrder = 12; nhom.add(m); const ms = o.ms || 700; let x = 0; them(dt => { x += dt / ms; m.material.uniforms.tt.value += dt / 1000; m.material.uniforms.a.value = (o.a || 1) * Math.sin(K(x) * Math.PI) ** .6; m.scale.set(1 + x * (o.no || .3), .4 + .6 * Math.min(1, x * 3), 1 + x * (o.no || .3)); if (x >= 1) { nhom.remove(m); geo.dispose(); m.material.dispose(); return 1; } }); return m; }
  // ---- sét: đường gấp khúc giật liên hồi từ a tới b ----
  function set(a, b, o = {}) { const A = VV(a), B = VV(b), ms = o.ms || 380, l = []; const nh = o.nhanh || 2; for (let j = 0; j < 1 + nh; j++) { const v = new Vet({ mau: j ? (o.mau || '#bfe9ff') : '#ffffff', mau2: o.mau || '#7fd0ff', rong: (j ? .07 : .14) * (o.to || 1), giu: 1e9, n: 18, nhon: 0, rongF: k => .35 + .65 * Math.sin(k * Math.PI) }); l.push(v); }
    const ve = () => l.forEach((v, j) => { v.P = []; const s = j ? A.clone().lerp(B, R(.2, .6)) : A, e = j ? s.clone().add(V(R(-1, 1), R(-1.2, -.3), R(-1, 1))) : B; for (let i = 0; i <= 12; i++) { const k = i / 12, q = s.clone().lerp(e, k); if (i && i < 12) q.add(V(R(-1, 1), R(-.5, .5), R(-1, 1)).multiplyScalar(.28 * (j ? .7 : 1))); v.P.push({ p: q, t: thoi }); } });
    ve(); let x = 0, nh2 = 0; const id = them(dt => { x += dt; nh2 += dt; if (nh2 > 55) { nh2 = 0; ve(); } l.forEach(v => { v.u.a.value = (x < ms * .7 ? 1 : 1 - (x - ms * .7) / (ms * .3)) * (Math.random() < .25 ? .45 : 1); v.buoc(0); }); if (x >= ms) { l.forEach(v => v.huy()); return 1; } }); return { tat() { bo(id); l.forEach(v => v.huy()); } }; }
  // ---- mây bão: đĩa xoáy lơ lửng trên sân ----
  function may(p, o = {}) { const t = tam('dia'); t.m.position.copy(VV(p)); huongTam(t.m, [0, -1, 0]); t.m.scale.setScalar(o.r || 6); t.u.c.value.copy(mau(o.mau || '#2c4b52')); let a = 0, tat = 0; const id = them(dt => { t.u.tt.value += dt / 1000 * (o.toc || 1); a = tat ? a - dt / 400 : Math.min(1, a + dt / 500); t.u.a.value = Math.max(0, a) * (o.a || .85); t.m.rotateZ(dt / 1000 * .8); if (tat && a <= 0) { nha(t); return 1; } }); t.dung = () => bo(id); return { tat() { tat = 1; } }; }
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
  function phat(ms, n, f) { let x = 0, d = 0; return them(dt => { x += dt; d += dt * n / 1000 * CL.k; while (d >= 1) { d--; const o = f(x / ms); if (o) mot(o, o.dac); } if (x >= ms) return 1; }); }
  // lấp lánh: đốm sao nhấp nháy đọng lại quanh p (bay lơ lửng, chớp tắt), dùng sau cú chạm và quanh vật phép
  function lapLanh(p, o = {}) { const c = VV(p), n = Math.round((o.n || 14) * CL.k); for (let i = 0; i < n; i++) { const ph = R(0, 6.28), f = R(9, 16), q = c.clone().add(V(R(-1, 1), R(-.3, 1), R(-1, 1)).multiplyScalar(o.r || .8)), v = V(R(-.2, .2), R(.15, .5) * (o.len == null ? 1 : o.len), R(-.2, .2)), co = (o.co || .22) * R(.6, 1.3) * CL.co;
    mot({ p: q, mau: o.mau || ['#ffffff', '#fff3b8', '#bff3e8', '#ffd36b'], co, co2: co, song: (o.song || 1300) * R(.6, 1.2), oi: 'sao', mo: .7, quay: R(-3, 3), f: (h, s, k) => { h.p.addScaledVector(v, s); const z = Math.max(0, Math.sin(k * f + ph)); h.co = h.co2 = co * (.25 + .75 * z * z) / CL.co; } }); } }
  // phát lấp lánh theo một điểm đang di chuyển
  function lapLanhTheo(lay, ms, n = 30, o = {}) { return phat(ms, n, () => { const p = lay(); if (!p) return null; const ph = R(0, 6.28), co = (o.co || .18) * R(.6, 1.3); return { p: p.clone().add(V(R(-1, 1), R(-1, 1), R(-1, 1)).multiplyScalar(o.r || .3)), v: [R(-.3, .3), R(.1, .6), R(-.3, .3)], mau: o.mau || ['#ffffff', '#fff3b8', '#bff3e8'], co, co2: co * .3, song: R(500, 900), oi: 'sao', quay: R(-4, 4), keo: .4 }; }); }
  const CL = { k: 1, co: 1.05, sang: 1 }; // chất lượng: hạ số hạt khi máy yếu
  function mo(scene, cam) {
    if (sc) { xoa(); nhom.clear(); for (const k in KHO) delete KHO[k]; }
    sc = scene; camC = cam; ATL = atlas(); SANG = new Hat(2200, 1); DAC = new Hat(900, 0); nhom.add(SANG.m, DAC.m); sc.add(nhom); DEN = new T3.PointLight('#ffffff', 0, 9, 1.6); DEN.position.set(0, 2, 0); sc.add(DEN);
  }
  function buoc(dt, h) {
    if (!sc) return; thoi += dt; if (h) { H = h; } const k = H / 2 / Math.tan(camC.fov * Math.PI / 360); SANG.u.k.value = DAC.u.k.value = k;
    for (const [id, f] of [...viec]) { let r; try { r = f(dt); } catch (e) { console.error(e); r = 1; } if (r) viec.delete(id); }
    for (const v of vets) { v.buoc(dt); if (v.xong) { v.huy(); vets.delete(v); } }
    SANG.buoc(dt); DAC.buoc(dt);
    if (DEN) { denX += dt / denMs; DEN.intensity = denK * .45 * Math.max(0, 1 - denX) ** 2; }
  }
  // vẽ thử mỗi loại một cái lúc màn chờ để máy dịch sẵn bộ đổ màu
  function ham() { const p = [0, .5, 0], q = [1, 1, 0]; mot({ p }); mot({ p, mau: '#fff' }, 1); for (const k of ['vong', 'chem', 'phap', 'dia']) { const t = tam(k); t.m.position.set(0, .5, 0); t.m.scale.setScalar(.01); } const l = [vet({ lay: () => V(Math.random(), .5, 0), rong: .01 }), vet({ lay: () => V(Math.random(), .5, 0), rong: .01, dac: 1 })]; l.forEach(v => { v.buoc(16); v.buoc(16); }); loc(p, { r: .01, cao: .01 }); cot(p, { r: .01, cao: .01 }); set(p, q, { to: .01 }); }
  function xoa() {
    viec.clear(); for (const v of vets) v.huy(); vets.clear(); if (SANG) { SANG.L = []; DAC.L = []; SANG.buoc(0); DAC.buoc(0); }
    for (const k in KHO) for (const t of KHO[k]) nha(t);
    for (const o of nhom.children.slice()) if (o !== SANG.m && o !== DAC.m && !Object.values(KHO).some(l => l.some(t => t.m === o))) { nhom.remove(o); o.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); }); }
    denK = 0; if (DEN) DEN.intensity = 0;
  }
  return { lapLanh, lapLanhTheo, mo, buoc, ham, xoa, mot, no, vet, vong, chem, phap, loc, cot, set, may, den, chop: chop_, phat, them, bo, CL, get so() { return SANG ? SANG.L.length + DAC.L.length : 0; }, V, R };
})();
