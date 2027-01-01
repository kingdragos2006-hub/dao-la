// ===== Biển tên trên đầu thú, số bay, ước lượng, tên kỹ năng =====
// Một cảnh nhỏ riêng, camera phẳng tính theo px của trang, vẽ chồng lên sân trong cùng ngữ cảnh WebGL. Mỗi miếng là một ô vuông có canvas riêng.
// Canvas chỉ vẽ lại (và đưa lên GPU lại) khi chữ, số hay biểu tượng đổi. Thanh máu, bóng máu, khiên, nộ, viền sáng, đuôi chỉ là số đưa vào bộ đổ màu nên chạy mượt mà không tốn lần nạp ảnh nào.
const Bien = (() => {
  const { min, max, abs } = Math, kep = (v, a, b) => v < a ? a : v > b ? b : v;
  // hai khuôn biển, đơn vị gốc (điện thoại 926x418, chưa phóng, là 1:1). Từ trên xuống: hàng hiệu ứng, tên, viên máu (trong đó có vạch nộ), rồi dải ước lượng khi đang chọn mục tiêu, dưới cùng là đuôi chỉ vào đầu con thú
  // W: bề rộng thấy được, x: mép trái, yT zT: tên, yC hC: viên máu, h1: cao phần máu, zH: chữ số máu, R: huy hiệu hệ, x0: máu bắt đầu từ đây, day: đáy viên, dinh: đỉnh khi không có hàng hiệu ứng, o: số ô hiệu ứng
  const khuon = o => { const x = 5; return Object.assign({ x, bw: o.W + x * 2, x0: x + o.R * 2 - 3, day: o.yC + o.hC, cx: x + o.R - 1 }, o); };
  const K_ = [khuon({ W: 78, yT: 22.6, zT: 12, yC: 28.4, hC: 20, h1: 11.6, zH: 12.6, R: 10, dinh: 15.8, o: 4 }), khuon({ W: 116, yT: 23.4, zT: 13.6, yC: 30, hC: 23, h1: 13.6, zH: 14.4, R: 13, dinh: 15.6, o: 6 })];
  const HU = 15.5, HO = 5.5, ZF = 15.5; // HU: cao dải ước lượng. HO: hở giữa biển và đỉnh đầu (đuôi nằm ở đây). ZF: ô hiệu ứng
  const CHU_MIN = .96, PHE_M = ['#3f8fd0', '#d8573f'], CO_SO = [[96, 46], [172, 66], [236, 40]]; // CHU_MIN: cỡ nhỏ nhất, chữ 12 còn 11.5 px. CO_SO: cỡ canvas của số bay
  const KIEU = { danh: ['#ffffff', 26], phu: ['#ffd0b5', 19], bong: ['#ffb36b', 19, '#ffcf9a'], hoi: ['#b7f08c', 22], khien: ['#bfe9f7', 15.5], tot: ['#d9f7b8', 14.5], xau: ['#ffc0a8', 14.5], ne: ['#e9fbf5', 21], net: ['#ffe58a', 14] };
  const mau3 = c => { const n = parseInt(c.slice(1), 16); return new THREE.Vector3((n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255); }; // giữ nguyên số sRGB, ra màn y như lớp chữ 2D
  const canNo = c => c.u.nt === 'muc2' ? 75 : 100, mauHp = p => p > .5 ? '#57a84c' : p > .22 ? '#eda42a' : '#dc4530', toC = c => c.to || 1, dinhDau = c => c.diem.cao * toC(c);
  // đỉnh đầu ở đúng chỗ đang HIỆN trên sân: con bị nhấc, hất, nhốt, thu nhỏ thì biển, số, chữ đi theo nó chứ không nằm lại chỗ đứng. Nhún nhảy nhẹ thì bỏ qua cho khỏi rung. lech: đang rời chỗ đứng bao xa
  const dauThat = (c, o = {}) => { const g = c.g.position, L = c.lat, h = dinhDau(c), y = c.yaw * RAD, l = L.position, s = L.scale.y; const t = c._td || (c._td = new THREE.Vector3()); t.set(0, c.diem.cao / 2 * s, 0).applyEuler(L.rotation); const x = l.x + t.x, yy = l.y + t.y, z = l.z + t.z, H = h / 2 * Math.min(1, s / toC(c) || 1); o.x = g.x + x * Math.cos(y) + z * Math.sin(y); o.z = g.z - x * Math.sin(y) + z * Math.cos(y); const d = g.y + yy + H - h; o.y = h + Math.sign(d) * Math.max(0, Math.abs(d) - .22); o.cao = H * 2; o.lech = Math.hypot(x, z) + Math.max(0, Math.abs(d) - .22); return o; };
  const gan = (a, b, dt, t) => a + (b - a) * (1 - Math.exp(-dt / t)); // trượt êm tới đích
  // mr: khung vẽ tính theo đơn vị gốc (biển thì nới ra ngoài canvas cho đủ chỗ vẽ đuôi)
  const VS = 'uniform vec2 co; uniform vec4 mr; varying vec2 vT, vP; void main() { vP = mix(mr.xy, mr.zw, position.xy); vT = vP / co; gl_Position = projectionMatrix * modelViewMatrix * vec4(vT, 0., 1.); }';
  const FS = `uniform sampler2D anh; uniform vec4 hp, o1, du; uniform vec3 no, cm, cv, cp, hg; uniform float mo, aa, kieu, loe, vien, x0, vach; varying vec2 vT, vP;
    float hop(vec2 p, vec4 r, float b) { vec2 q = abs(p - r.xy - r.zw * .5) - r.zw * .5 + b; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - b; }
    float tg(vec2 p, vec2 a, vec2 b, vec2 c) { vec2 e0 = b - a, e1 = c - b, e2 = a - c, v0 = p - a, v1 = p - b, v2 = p - c, q0 = v0 - e0 * clamp(dot(v0, e0) / dot(e0, e0), 0., 1.), q1 = v1 - e1 * clamp(dot(v1, e1) / dot(e1, e1), 0., 1.), q2 = v2 - e2 * clamp(dot(v2, e2) / dot(e2, e2), 0., 1.); float s = sign(e0.x * e2.y - e0.y * e2.x);
      vec2 d = min(min(vec2(dot(q0, q0), s * (v0.x * e0.y - v0.y * e0.x)), vec2(dot(q1, q1), s * (v1.x * e1.y - v1.y * e1.x))), vec2(dot(q2, q2), s * (v2.x * e2.y - v2.y * e2.x))); return -sqrt(d.x) * sign(d.y); }
    vec4 dan(vec4 d, vec3 c, float a) { return vec4(c * a + d.rgb * (1. - a), a + d.a * (1. - a)); }
    void main() {
      vec4 d = vec4(0.); if (kieu > .5) { const vec3 INKM = vec3(.165, .094, .125); float s = hop(vP, o1, o1.w * .5), x, y, e, k, w = o1.x + o1.z - 2. - x0; vec3 c;
        d = dan(d, cv, vien * smoothstep(4.6, 1.2, hop(vP, vec4(o1.xy, o1.z, o1.w + hg.z), 9.))); d = dan(d, vec3(1., .77, .2), no.y * (.4 + .3 * sin(no.z * 6.283)) * smoothstep(3.8, 1., s));
        vec2 dt = du.xy - du.zw; if (dot(dt, dt) > 1.) { vec2 n = normalize(vec2(-dt.y, dt.x)) * 4.6; float t = tg(vP, du.zw - n, du.zw + n, du.xy); d = dan(d, INKM, clamp(.5 - (t - 1.7) / aa, 0., 1.)); d = dan(d, cp, clamp(.5 - t / aa, 0., 1.)); }
        d = dan(d, INKM, clamp(.5 - s / aa, 0., 1.)); k = clamp(.5 - hop(vP, vec4(o1.xy + 2., o1.zw - 4.), o1.w * .5 - 2.) / aa, 0., 1.);
        if (k > 0.) { x = (vP.x - x0) / w; e = aa / w; y = (vP.y - o1.y - 2.) / hg.x;
          #define DEN(v) clamp((v - x) / e + .5, 0., 1.) * step(.001, v)
          c = vec3(.27, .2, .21); c = mix(c, vec3(1., .945, .79), DEN(hp.y)); float h = DEN(hp.x); c = mix(c, cm, h); c = mix(c, mix(c, vec3(1., .97, .85), .72), h * (1. - DEN(hp.w)) * no.z);
          float kh = DEN(hp.z) * (1. - h); c = mix(c, vec3(.64, .87, .96), kh); c = mix(c, vec3(.17, .4, .52), kh * (1. - smoothstep(e * .6, e * 1.6, abs(x - hp.x - e))));
          if (vach > .5 && x > .02 && x < .98) c *= 1. - .42 * smoothstep(1.1, .5, abs(fract(x * vach + .5) - .5) / vach * w);
          c += .2 * smoothstep(.46, .3, y) * smoothstep(.02, .14, y); c *= 1. - .2 * smoothstep(.6, 1., y); c = mix(c, vec3(1.), loe); d = dan(d, c, k * clamp(.5 + (o1.y + 2. + hg.x - vP.y) / aa, 0., 1.));
          y = (vP.y - hg.y) / (o1.y + o1.w - 2. - hg.y); c = mix(vec3(.24, .17, .18), mix(vec3(.85, .33, .13), vec3(.95, .6, .2), x), DEN(no.x)); c = mix(c, mix(vec3(1., .72, .16), vec3(1., .95, .62), smoothstep(.22, 0., abs(fract(x * .5 - no.z * .5 + y * .04) - .5))), no.y); c += .14 * smoothstep(.55, .2, y); d = dan(d, c, k * clamp(.5 + (vP.y - hg.y) / aa, 0., 1.)); } }
      vec4 a = texture2D(anh, vT) * step(max(abs(vT.x - .5), abs(vT.y - .5)), .5); d = a + d * (1. - a.a); if (kieu < .5) d.rgb = mix(d.rgb, vec3(1., .98, .92) * d.a, loe); gl_FragColor = d * mo;
    }`;
  let HINH = null; const hinh = () => { if (HINH) return HINH; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return HINH = g; };

  // một miếng: ô vuông + canvas + texture. w, h: đơn vị gốc. K: khuôn biển, không có thì là miếng chữ thường
  class Tam {
    constructor(B, w, h, K = null, lop = 0) {
      this.B = B; this.w = w; this.h = h; this.K = K; this.cv = mkCanvas(4, 4); this.g = this.cv.getContext('2d'); this.t = this.taoAnh(); const v4 = (...a) => ({ value: new THREE.Vector4(...a) }), v3_ = (...a) => ({ value: new THREE.Vector3(...a) }), s = v => ({ value: v });
      this.u = { anh: s(this.t), co: s(new THREE.Vector2(w, h)), mr: v4(0, 0, w, h), mo: s(1), aa: s(.5), kieu: s(K ? 1 : 0), loe: s(0) };
      if (K) Object.assign(this.u, { vien: s(0), vach: s(0), x0: s(K.x0), hp: v4(1, 1, 0, 1), no: v3_(), o1: v4(K.x, K.yC, K.W, K.hC), hg: v3_(K.h1, K.yC + 2 + K.h1 + 1.2, 0), du: v4(), cm: v3_(), cv: v3_(), cp: v3_() });
      this.m = new THREE.Mesh(hinh(), new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: VS, fragmentShader: FS, transparent: true, premultipliedAlpha: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); this.m.frustumCulled = false; this.m.renderOrder = lop; this.m.visible = false; B.s.add(this.m); this.doCo();
    }
    taoAnh() { const t = new THREE.CanvasTexture(this.cv); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = THREE.LinearFilter; t.flipY = false; t.premultiplyAlpha = true; return t; }
    doCo() { const k = this.B.fv * this.B.q; if (this.k === k) return false; this.k = k; this.cv.width = Math.ceil(this.w * k); this.cv.height = Math.ceil(this.h * k); this.t.dispose(); this.t = this.taoAnh(); this.u.anh.value = this.t; const a = this.cv.width / k, b = this.cv.height / k; this.u.co.value.set(a, b); this.u.mr.value.set(0, 0, a, b); this.u.aa.value = 1.1 / k; return true; } // đổi cỡ thì canvas mới, texture mới
    ve(f) { const g = this.g; g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, this.cv.width, this.cv.height); g.setTransform(this.k, 0, 0, this.k, 0, 0); f(g); this.t.needsUpdate = true; this.B.nap++; }
    // góc trái trên (px trang); co giãn s quanh điểm neo (ax, ay tính theo phần của miếng). Đứng cỡ thật thì ghim vào lưới điểm ảnh cho chữ sắc. Đang phóng dở thì giãn tạm ảnh cũ
    dat(x, y, s = 1, ax = .5, ay = .5) { const q = this.B.q, r = this.B.f / this.k, w = this.cv.width * r, h = this.cv.height * r, m = this.m; if (Math.abs(s - 1) < .002 && this.B.f === this.B.fv) { x = Math.round(x * q) / q; y = Math.round(y * q) / q; s = 1; } m.position.set(x + w * ax * (1 - s), y + h * ay * (1 - s), 0); m.scale.set(w * s, h * s, 1); }
    mo(a) { this.u.mo.value = a; this.m.visible = a > .01; }
    huy() { this.B.s.remove(this.m); this.t.dispose(); this.m.material.dispose(); }
  }
  // chữ lẫn hình ('{khien}+40'), xem dao-la/src/bt.js
  const coH3 = s => typeof bh === 'function' && String(s).includes('{'), dai = (s, z, f) => coH3(s) ? bhW(s, z, f) : tw_(s, z, f, G), viet = (g, s, x, y, z, c, o) => coH3(s) ? bh(s, x, y, z, c, Object.assign({ goi: 0 }, o, { g })) : tx(s, x, y, z, c, Object.assign({}, o, { g }));
  const icV = (g, k, x, y, z, q) => g.drawImage(icoOf(k, z * q), x, y, z, z); // như ico nhưng đúng cỡ điểm ảnh của lớp này
  // chữ ép hẹp theo bề ngang cho vừa (cao không đổi nên vẫn dễ đọc). Neo giữa hoặc trái
  const txE = (g, s, x, y, z, col, max, o = {}) => { const w = tw_(s, z, o.f || 'x', g), k = Math.min(1, max / w); if (k === 1) return tx(s, x, y, z, col, Object.assign({ g }, o)); g.save(); g.translate(x, 0); g.scale(k, 1); tx(s, 0, y, z, col, Object.assign({ g }, o)); g.restore(); };
  const EP_ = .85, tenGon = (s, z, max, g) => { let t = String(s); while (tw_(t, z, 'x', g) * EP_ > max && t.includes(' ')) t = t.slice(0, t.lastIndexOf(' ')); return t; }; // tên dài quá thì bớt chữ cuối
  const mui = (g, x, y, r, len, col) => { const d = len ? 1 : -1; g.beginPath(); g.moveTo(x, y - r * d); g.lineTo(x + r * 1.1, y + r * .8 * d); g.lineTo(x - r * 1.1, y + r * .8 * d); g.closePath(); g.fillStyle = col; g.fill(); };

  // đẩy các khung ra khỏi nhau trong vùng [x0, y0, x1, y1]. Mỗi khung: x (giữa), y (đỉnh), w, h, n (nặng thì ít bị đẩy), v0 v1 (mép riêng). Ưu tiên dạt ngang cho biển vẫn sát đầu
  const kepV = (a, V) => { const l = (a.v0 || V[0]) + a.w / 2; a.x = kep(a.x, l, max(l, (a.v1 || V[2]) - a.w / 2)); a.y = kep(a.y, V[1], max(V[1], V[3] - a.h)); return a; };
  function gian(L, V, ho, uuNgang, lap = 14) {
    for (const a of L) kepV(a, V);
    for (let n = 0; n < lap; n++) { let co = 0; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const a = L[i], b = L[j], dx = b.x - a.x, dy = b.y + b.h / 2 - a.y - a.h / 2, ox = (a.w + b.w) / 2 + ho - abs(dx), oy = (a.h + b.h) / 2 + ho - abs(dy); if (ox <= .01 || oy <= .01) continue; co = 1; const k = b.n / (a.n + b.n); if (ox < oy * uuNgang) { const s = dx < 0 ? -1 : 1; a.x -= s * ox * k; b.x += s * ox * (1 - k); } else { const s = dy < 0 ? -1 : 1; a.y -= s * oy * k; b.y += s * oy * (1 - k); } kepV(a, V); kepV(b, V); } if (!co) break; }
  }
  // các chỗ một biển được dạt tới, tính theo phần của chính nó: ngang, rồi nhấc lên
  const CHO_B = []; for (const y of [0, .35, .7, 1.1, 1.5]) for (const x of [0, -.2, .2, -.38, .38, -.58, .58, -.8, .8]) CHO_B.push([x, y]);
  const de = (a, x0, y0, x1, y1) => max(0, min(a[2], x1) - max(a[0], x0)) * max(0, min(a[3], y1) - max(a[1], y0));

  return class Bien {
    constructor(S) {
      this.S = S; this.s = new THREE.Scene(); this.c = new THREE.OrthographicCamera(0, 926, 0, 418, -1, 1); this.w = 926; this.h = 418; this.q = 1; this.f0 = this.f = this.fv = 1; this.fT = 0; this.nap = 0; this.ds = []; this.bay = []; this.kho = []; this.bKho = []; this.kn = null; this.knT = null; this.dsChon = []; this.aAn = 1; this.anDi = false; this.lon = null; this.t = 0; this.ban_ = false; this.v = new THREE.Vector3(); this.so_ = 0; this.xT = 0; this.cpM = PHE_M.map(mau3);
      try { document.fonts.addEventListener('loadingdone', () => this.veLai()); } catch (e) {} // chữ về trễ thì vẽ lại cho đúng phông
    }
    // cỡ trang và tỉ lệ điểm ảnh thật của khung vẽ: canvas nét đúng bằng khung vẽ thì chữ sắc nhất, to hơn cũng phí
    co(w, h, d) { this.w = w; this.h = h; this.q = Math.min(3, d || 1); this.f0 = clamp(Math.min(w / 926, h / 418), this.S.xemThu ? .76 : CHU_MIN, 1.5); this.f = this.fv = this.coPhong(); const c = this.c; c.right = w; c.bottom = h; c.updateProjectionMatrix(); this.veLai(); } // miếng để dành trong kho thì lúc lấy ra mới đổi cỡ
    coPhong() { const n = this.S.cam && this.S.cam.nc, g = n ? n.gan : 1; return clamp(this.f0 * (g < 1 ? Math.pow(g, .6) : Math.min(1.5, Math.pow(g, .42))), CHU_MIN, 2); } // người chơi phóng gấp đôi thì biển to thêm một phần ba
    veLai() { for (const p of this.ds) { p.t.doCo(); p.ky = ''; this.vePlate(p); } for (const b of this.bay) { b.t.doCo(); b.t.ve(b.ve); } if (this.knT) { this.knT.doCo(); if (this.kn) this.knT.ve(this.kn.ve); } }

    // ---- biển ----
    tim(c) { for (const p of this.ds) if (p.c === c) return p; return null; }
    them(c) {
      if (this.tim(c)) return; const u = c.u, g = c.g.position, K = K_[u.boss ? 1 : 0], i = this.bKho.findIndex(t => t.K === K), t = i >= 0 ? this.bKho.splice(i, 1)[0] : new Tam(this, K.bw, K.day + HU + 1.5, K, 1);
      const p = { c, t, K, hp: u.hp, hpD: u.hp, bong: u.hp, bongT: 0, kh: u.shield, khD: u.shield, no: u.no, noD: u.no, can: canNo(c), fx: new Map(), vang: null, est: null, ky: '', a: 0, k: 0, guc: u.hp <= 0, wx: g.x, wy: 0, wz: g.z, ox: 0, oy: 0, dx: 0, dy: 0, cho: 0, cao: K.day - K.dinh, dd: 0, x: 0, y: 0, nong: 0, trung: 0, loe: 0, rung: 0, nay: 0, sang: 0, moi: 1, soCu: -1, soT: 0, truoc: -1 };
      for (const k in u.fx) if (FX[k]) p.fx.set(k, u.fx[k]); p.t.doCo(); p.t.u.vach.value = u.boss ? 4 : 0; p.t.u.cp.value.copy(this.cpM[u.side ? 1 : 0]); this.ds.push(p); this.vePlate(p); this.xT = 0; this.xepRoi = false;
    }
    xoa() { for (const p of this.ds) { p.t.mo(0); this.bKho.push(p.t); } this.ds = []; /* giữ lại để trận sau khỏi dịch lại bộ đổ màu */ for (const b of this.bay) this.cat(b.t); this.bay = []; this.dsChon = []; this.kn = null; if (this.knT) this.knT.mo(0); this.lon = null; this.anDi = false; this.aAn = 1; }
    xoaBay() { for (const b of this.bay) this.cat(b.t); this.bay = []; this.kn = null; if (this.knT) this.knT.mo(0); this.lon = null; }
    // chữ và biểu tượng của một biển, chỉ vẽ khi nội dung khác lần trước
    vePlate(p) {
      const u = p.c.u, K = p.K, hp = Math.ceil(p.hp - .01), kh = Math.round(p.khD), fx = [...p.fx], day = p.noD >= p.can, e = p.est, ky = [u.ten, hp, kh, day ? 1 : 0, fx.join(), p.vang || '', e ? e.t + e.s + e.m : ''].join('|'); if (ky === p.ky) return; p.ky = ky; const q = p.t.k, X1 = K.x + K.W, gi = K.x + K.W / 2;
      p.t.ve(g => {
        // hiệu ứng: dính bao nhiêu hiện đủ bấy nhiêu, nhiều quá thì ô thu nhỏ và sát lại; cùng loại chồng lớp thì ghi ×số lớp
        if (fx.length) { const n = fx.length, rg = K.o * (ZF + 4.2), z = n > K.o ? Math.max(9.5, ZF * Math.sqrt(K.o / n)) : ZF, b = Math.min(z + 4.2, rg / n); const chu = []; let x = gi - ((n - 1) * b + z) / 2; for (const [k, l] of fx) { const m = FX[k].xau ? '#7e2b33' : '#2d6b4f'; rr(x, 1.6, z, z, 5, m, INK, 3.2, g); rr(x, 1.6, z, z, 5, m, '#fff', 1.3, g); icV(g, FXI[k], x + 1.2, 2.6, z - 2.2, q); const nl = k === 'doc' ? u.docLop : typeof tangOf === 'function' ? tangOf(u, k).length : 1, so = nl > 1 ? '×' + nl : l > 0 && l < 9 ? l : ''; if (so) chu.push([so, x, nl > 1]); x += b; } for (const [so, x, l] of chu) tx(so, x + z + (l ? -1.6 : .2), 1.6 + z - (l ? 6.6 : 5), l ? 11 : 11.5, l ? '#ffe27a' : '#fff', { g, al: 'center', out: INK, ow: 3.2 }); }
        // tên nằm giữa, tên dài thì ép hẹp, dài quá thì bớt chữ
        const wT = K.W - (p.vang ? 17 : 0) - (u.boss ? 18 : 0), xT = gi + (u.boss ? 8 : 0) - (p.vang ? 8 : 0), ten = tenGon(u.ten, K.zT, wT, g), wt = Math.min(wT, tw_(ten, K.zT, 'x', g));
        if (u.boss) { const x = xT - wt / 2 - 11, y = K.yT + .5; g.beginPath(); g.moveTo(x - 7, y + 5.4); g.lineTo(x - 8, y - 4); g.lineTo(x - 3.6, y - .4); g.lineTo(x, y - 6.4); g.lineTo(x + 3.6, y - .4); g.lineTo(x + 8, y - 4); g.lineTo(x + 7, y + 5.4); g.closePath(); g.lineJoin = 'round'; g.lineWidth = 4; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#ffcf3f'; g.fill(); g.fillStyle = '#d5402b'; g.beginPath(); g.arc(x, y + 1.8, 1.9, 0, 7); g.fill(); } // dấu trùm
        const cx = K.cx, cy = K.yC + K.hC / 2, R = K.R, E = EL[u.el], tr = (r, m) => { g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fillStyle = m; g.fill(); }; tr(R + 1.4, INK); tr(R, PHE_M[u.side ? 1 : 0]); tr(R - 2.1, E.l); icV(g, u.el, cx - R * .68, cy - R * .68, R * 1.36, q);
        const rong = X1 - K.x0 - (day ? 11 : 6), z = K.zH, s1 = String(Math.max(0, hp)), w1 = tw_(s1, z, 'x', g), z2 = 11.5; let s2 = kh > 0 ? '+' + kh : '', w2 = s2 ? tw_(s2, z2, 'x', g) + 2 : 0; if ((w1 + w2) * EP_ > rong) { s2 = ''; w2 = 0; } const ep = Math.min(1, rong / (w1 + w2)), y = K.yC + 2 + K.h1 / 2 + .2; g.save(); g.translate((K.x0 + X1 - (day ? 7 : 2)) / 2 - (w1 + w2) / 2 * ep, 0); g.scale(ep, 1); tx(s1, 0, y, z, '#fff', { g, out: INK, ow: 3.4 }); if (s2) tx(s2, w1 + 2, y, z2, '#c8effc', { g, out: INK, ow: 3.4 }); g.restore();
        if (day) icV(g, 'no', X1 - 9.5, K.yC + K.hC - 13, 14.2, q);
        if (p.vang) { const x = X1 - 5.5, y = K.yC - 3.5; g.beginPath(); g.arc(x, y, 9.4, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.arc(x, y, 7.9, 0, 7); g.fillStyle = '#ffcb3d'; g.fill(); try { icV(g, p.vang, x - 5.9, y - 5.9, 11.8, q); } catch (er) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fillStyle = INK; g.fill(); } }
        txE(g, ten, xT, K.yT - .5, K.zT, '#fff', wT, { al: 'center', out: INK, ow: 4 }); // vẽ sau cùng: dấu nặng nằm dưới chân chữ, vẽ trước thì huy hiệu và số máu che mất (Cậu thành Câu)
        if (e) this.veUoc(g, e, K);
      });
    }
    hp(c, hp) { const p = this.tim(c); if (!p) return; const d = hp - p.hpD; p.hpD = hp; p.nong = 1500; if (!d) return; p.trung = 1200; this.nhuong(c); p.hpT = 200; if (d < 0) { p.bongT = 260; p.loe = 1; p.rung = 1; } else { p.nay = 1; } if (hp > 0 && p.guc) { p.guc = false; p.hp = 0; p.bong = 0; } }
    khien(c, n) { const p = this.tim(c); if (!p) return; n = Math.max(0, n || 0); p.nong = Math.max(p.nong, 1300); if (n === p.khD) return; p.trung = Math.max(p.trung, 1000); this.nhuong(c); if (n > p.khD) p.nay = 1; else p.loe = Math.max(p.loe, .7); p.khD = n; this.vePlate(p); }
    no(c, n, can) { const p = this.tim(c); if (!p) return; can = canNo(c); const cu = p.noD; p.noD = clamp(n, 0, can); if (p.noD >= can && cu < can) { p.nay = 1; this.so(c, CHU3.duNo, { kieu: 'net' }); } if (cu >= can !== p.noD >= can) this.vePlate(p); }
    fx(c, id, l) { const p = this.tim(c); if (!p || !FX[id]) return; if (l > 0) { p.fx.set(id, l); p.nay = 1; p.nong = Math.max(p.nong, 1100); } else if (!p.fx.delete(id)) return; this.vePlate(p); }
    guc(c) { const p = this.tim(c); if (!p) return; p.guc = true; p.fx.clear(); }
    // chấm vàng ở góc biển: con này đang được giúp riêng. icon: tên biểu tượng cho hàm ico, null là bỏ
    dauVang(c, icon) { const p = this.tim(c); if (!p || p.vang === (icon || null)) return; p.vang = icon || null; if (icon) p.nay = 1; this.vePlate(p); }
    // khớp với số thật của luật trận. Bằng nhau rồi thì không đụng gì
    dongBo(c) {
      this.lon = null; const p = this.tim(c), u = c.u; if (!p) return; if (u.hp <= 0) { p.guc = true; p.hpD = 0; return; } if (p.guc || p.hpD !== u.hp) { const n = p.nong, m = p.trung; this.hp(c, u.hp); p.nong = n; p.trung = m; p.loe = p.rung = p.nay = 0; } const kh = p.khD; p.khD = u.shield || 0; if (kh > p.khD && !p.loe) p.kh = p.khD; p.noD = clamp(u.no, 0, p.can);
      const l = Object.keys(u.fx).filter(k => FX[k]); if (l.length !== p.fx.size || l.some(k => p.fx.get(k) !== u.fx[k])) { const m = new Map(); for (const k of p.fx.keys()) if (u.fx[k]) m.set(k, u.fx[k]); for (const k of l) m.set(k, u.fx[k]); p.fx = m; } this.vePlate(p);
    }
    an(v) { this.anDi = !!v; }

    // ---- chọn mục tiêu và ước lượng ----
    chon(l) { this.dsChon = l || []; this.xT = 0; }
    // ước lượng là một dải dán liền dưới viên máu của chính con đó, vẽ chung canvas với biển nên không bao giờ rời nhau
    uoc(l) {
      this.xT = 0; const M = new Map(); for (const o of l || []) { const p = this.tim(o.c); if (p) M.set(p, o); }
      for (const p of this.ds) { const o = M.get(p); if (!o) { p.truoc = -1; if (p.est) { p.est = null; this.vePlate(p); } continue; } p.truoc = o.s === 'Đang Né' || /f_ne/.test(o.t) ? -1 : +(/\d+/.exec(o.t) || [0])[0]; p.est = { t: String(o.t), s: o.s || '', m: o.m || '#8fa0a6' }; this.vePlate(p); }
    }
    veUoc(g, e, K) {
      if (coH3(e.t) || /^~\d+$/.test(e.t)) { rr(K.x + 1, K.day - 1.4, K.W - 2, HU, 5.5, e.m, INK, 2.2, g); viet(g, e.t, K.x + K.W / 2, K.day - 1.4 + HU / 2, 12.5, INK, { al: 'center', max: K.W - 8 }); return; }
      const x = K.x, y = K.day - 1.4, w = K.W, r = /^(?:khoảng )?(\d+)( mỗi nhát)?$/.exec(e.t), khac = e.s === 'Khắc hệ', khang = e.s === 'Bị kháng', nen = e.s === 'Hạ được' ? '#ffc93c' : khac ? '#ff9a6b' : e.s ? '#aab8bd' : '#f6e8c8';
      const ch = !r ? [e.t, e.s].filter(Boolean).join(' ') : r[2] ? '~' + r[1] + (e.s ? '/nhát' : ' mỗi nhát') : e.s ? '~' + r[1] + ' ' + e.s : 'khoảng ' + r[1], m = r && r[2] && (khac || khang) ? 11 : 0; rr(x + 1, y, w - 2, HU, 5.5, nen, INK, 2.2, g); txE(g, ch, x + w / 2 - m / 2, y + 6.8, 12, INK, w - 9 - m, { al: 'center' }); if (m) mui(g, x + w - 10, y + HU / 2 - .3, 3.8, khac, INK); // đánh nhiều nhát: khắc hay kháng thu lại thành mũi lên, mũi xuống
    }

    // ---- số và chữ bay ----
    lay(w, h) { const i = CO_SO.findIndex(c => w <= c[0] && h <= c[1]), n = i < 0 ? w > CO_SO[1][0] ? 2 : 1 : i, j = this.kho.findIndex(t => t.n === n); if (j >= 0) return this.kho.splice(j, 1)[0]; const t = new Tam(this, CO_SO[n][0], CO_SO[n][1], null, 5); t.n = n; return t; }
    cat(t) { t.mo(0); if (this.kho.length < 9) this.kho.push(t); else t.huy(); }
    so(c, s, o = {}) {
      const p = this.tim(c), K = KIEU[o.kieu] || KIEU.danh, danh = o.kieu === 'danh' || !o.kieu, do_ = s === CHU3.do_, so = /\d/.test(s) && o.kieu !== 'khien' && o.kieu !== 'xau', trong = coH3(s) && !/[^\s{}]/.test(s.replace(/\{\w+\}/g, '')); if (p) p.nong = Math.max(p.nong, 1300); let z = K[1], cl = K[0], sub = o.sub || '', cs = K[2] || '#fff';
      if (!danh && o.kieu === 'xau' && /lượt/.test(s)) { const m = /^(.+?)(, |(?<=!) )(.+)$/.exec(s); cl = '#ffe58a'; if (m) { s = m[1]; sub = m[3][0].toUpperCase() + m[3].slice(1); cs = '#fff2c4'; } } // câu dài thì xuống dòng, khỏi trùm sang con bên cạnh
      if (danh) { z = do_ ? 20 : clamp(20 + (o.to || 0) * 36, 22, 34) + (o.chi ? 4 : 0); cl = do_ ? '#bfe9f7' : o.chi ? '#ffd84a' : o.khac > 1 ? '#ff9a6b' : o.khac < 1 ? '#d7dde0' : '#ffffff'; sub = CHU3.dau_(o.chi, o.khac); cs = o.chi ? '#ffe9a3' : o.khac > 1 ? '#ffd0b5' : '#e6ebec'; } if (do_ && !danh) cl = '#bfe9f7'; if (o.kieu === 'tot' && /^Đi /.test(s)) cl = '#c9ece0'; if (trong && !danh) z *= 1.35; if (o.kieu === 'net' && s === CHU3.duNo) { cl = '#ffd84a'; z = 14.5; }
      if (so || o.kieu === 'ne') { const h = c.nha || c.g.position, a = this.chieu(h.x, 0, h.z), b = this.chieu(h.x, dinhDau(c), h.z); z *= clamp((a.y - b.y) / (84 * this.f), .8, 1); } // thú nhỏ trên màn thì số nhỏ theo một chút
      const f = 'd', zs = coH3(sub) ? 14 : 12, w1 = dai(s, z, f), w2 = sub ? dai(sub, zs, 'x') : 0, ow = z * .3, h1 = z * 1.02 + ow, w = Math.max(w1 + ow + 5, w2 + 8) + (o.chi ? 12 : 0), h = h1 + (sub ? 11 : 0) + 3, t = this.lay(w, h), [cw, ch] = CO_SO[t.n], k = Math.min(1, (cw - 4) / w); t.doCo();
      const ve = g => { const x = cw / 2, y = ch / 2 - (sub ? 5.5 : 0) - 1; if (o.chi) { g.beginPath(); const n = 13, rx = w1 * k / 2 + 13, ry = h1 / 2 + 3; for (let i = 0; i < n * 2; i++) { const a = i / n * Math.PI + .12, r = i % 2 ? .8 : 1 + .06 * Math.sin(i * 2.7); g.lineTo(x + Math.cos(a) * rx * r, y + Math.sin(a) * ry * r); } g.closePath(); g.lineJoin = 'round'; g.lineWidth = 4.4; g.strokeStyle = INK; g.stroke(); g.fillStyle = '#b32f1c'; g.fill(); }
        const zz = z * k, gr = g.createLinearGradient(0, y - zz * .4, 0, y + zz * .4); gr.addColorStop(0, '#fff'); gr.addColorStop(.42, cl); gr.addColorStop(.7, cl); gr.addColorStop(1, shade(cl, -.2)); if (!coH3(s)) tx(s, x, y + zz * .07, zz, INK, { g, f, al: 'center', out: INK, ow: ow * k }); viet(g, s, x, y, zz, z > 20 ? gr : cl, { f, al: 'center', out: INK, ow: ow * k }); if (sub) viet(g, sub, x, y + h1 / 2 + 4.6, zs, cs, { al: 'center', out: INK, ow: 4, max: cw - 6 }); };
      t.ve(ve); t.m.renderOrder = 5 + (this.so_ = (this.so_ + 1) % 4000) * .001; const wp = dauThat(c), moi = { t, ve, c, t0: 0, song: danh ? o.chi || o.to > .3 ? 1100 : 980 : o.kieu === 'net' ? 1050 : 900, w0: w * k, h0: h, w: w * k * this.f, h: h * this.f, len: 0, lenD: 0, ox: 0, oy: 0, x: 0, y: 0, to: so ? 1 : 0, lac: danh || o.kieu === 'phu' ? ((this.so_ % 2) - .5) * 8 : 0, wx: wp.x, wy: wp.y, wz: wp.z, moi: 1 };
      // số nằm bên cạnh đầu, không đè biển máu: cái đầu ở phía ngoài sân, các cái sau so le hai bên
      { const L = this.bay.filter(b => b.c === c && b.t0 < b.song * .97), n = [1, -1].map(x => L.filter(b => b.ben === x).length), ngoai = this.chieu(wp.x, 0, wp.z).x > this.w / 2 ? 1 : -1, k = ngoai > 0 ? 0 : 1; const ng = ngoai > 0 ? n[0] : n[1], tr = ngoai > 0 ? n[1] : n[0]; moi.ben = ng <= tr ? ngoai : -ngoai; }
      let n = 0, day = -1e9; for (let i = this.bay.length - 1; i >= 0; i--) { const b = this.bay[i]; if (b.c !== c) continue; if (b.ben !== moi.ben) { if (++n >= 5) b.t0 = Math.max(b.t0, b.song * .8); continue; } if (b.t0 < b.song * .97) day = Math.max(day, b.lenD + b.h / 2); if (++n >= 5) b.t0 = Math.max(b.t0, b.song * .8); } if (day > -1e8) moi.len = moi.lenD = day + moi.h / 2 - 2 * this.f; if (this.bay.length > 6) this.bay[0].t0 = Math.max(this.bay[0].t0, this.bay[0].song * .85); this.bay.push(moi);
    }

    // ---- tên kỹ năng ----
    tenKN(c, k, lon) {
      // băng khi tung chiêu chỉ có tên thú và tên chiêu, không hình, không thông tin nào khác
      const d = KN[k]; if (!d) return; this.lon = lon ? c : null; if (!this.knT) this.knT = new Tam(this, 260, 54, null, 4); this.knT.doCo(); const z = lon ? 20 : 15, zt = lon ? 12.5 : 11.5, f = lon ? 'd' : 'x', ten = c.u.ten, hh = lon ? 46 : 40, w = Math.min(254, Math.max(tw_(d.ten, z, f, G), tw_(ten, zt, 'b', G)) + 30), E = EL[c.u.el];
      const ve = g => { const x = 130 - w / 2, y = 3; if (lon) rr(x + 1, y + 3, w, hh, 14, INK, INK, 3, g); rr(x, y, w, hh, 14, lon ? '#8e2320' : INK, lon ? GOLD : E.l, lon ? 3 : 2.2, g); tx(ten, 130, y + zt * .5 + 5, zt, lon ? '#ffd9a0' : E.l, { g, f: 'b', al: 'center', max: w - 20 }); tx(d.ten, 130, y + hh - z * .5 - 5.5, z, lon ? '#ffe9a3' : '#fff', { g, f, al: 'center', max: w - 20 }); };
      this.knT.ve(ve); this.kn = { c, a: c, lon: !!lon, ve, t: 0, song: lon ? 1250 : 900, w0: w, h0: hh + 4, x: 0, y: 0, moi: 1 }; const p = this.tim(c); if (p) p.nong = p.trung = 0;
    }

    nhuong(c) { const k = this.kn; if (k && k.a === c) k.song = Math.min(k.song, Math.max(480, k.t + 160)); } // máu của chính con đang đánh đổi: tên kỹ năng rút sớm, trả chỗ cho biển

    // ---- mỗi khung hình ----
    // điểm trên sân sang px trang. k: ở chỗ đó một đơn vị sân dài bao nhiêu px
    chieu(x, y, z) { const c = this.S.cam.c, v = this.v.set(x, y, z).applyMatrix4(c.matrixWorldInverse), k = c.projectionMatrix.elements[5] * this.h / 2 / Math.max(.1, -v.z); v.applyMatrix4(c.projectionMatrix); return v.z < 1 && v.z > -1 ? { x: (v.x + 1) / 2 * this.w, y: (1 - v.y) / 2 * this.h, k, sau: false } : { x: -999, y: -999, k, sau: true }; }
    // Toàn sân: chọn chỗ dạt cho từng biển theo chỗ đứng gốc của mọi con còn sống, sao cho không đè biển khác, không bắt chéo nhau và ít che mặt con khác nhất. Chỗ cũ còn tạm được thì giữ, nên ai chạy đi đâu biển cũng không nhảy lung tung. Tính lại 12 lần một giây là đủ
    xep(V, dt) {
      const S = this.S, f = this.f, ch = this.dsChon, L = []; for (const p of this.ds) { const c = p.c; if (p.guc || c.song === false) continue; const o = this.chieu(c.nha.x, dinhDau(c), c.nha.z); if (o.sau || o.x < -8 || o.x > this.w + 8 || o.y < -30 || o.y > V[3] + 3) continue; const q = this.chieu(c.nha.x, 0, c.nha.z), H = max(10, q.y - o.y), r = c.diem.beo * toC(c) * o.k * .85, h = (p.K.day - (p.fx.size ? 1 : p.K.dinh) + (p.est ? HU - 1 : 0)) * f; L.push({ p, X: o.x, Y: o.y - HO * f, w: p.K.W * f, h, nang: !ch.length ? 3.4 : ch.includes(c) ? 4.8 : .6, m: [o.x - r, o.y + H * .04, o.x + r, o.y + H * .62], ...this.mep(o.x, p.K.W * f) }); }
      const vat = S.vatChu ? S.vatChu.filter(() => !(S.cheN_ > 0)) : []; /* vatChu: các nút của lớp chữ nằm trên sân, [x0, y0, x1, y1] px */ if (!S.vatChu && S.cam.daChinh && !(S.cheN_ > 0)) { const z = S.che_[0] / 36; vat.push([this.w - 52 * z, V[1], this.w, V[1] + 48 * z]); } // nút trả góc máy ở góc phải trên
      const dat = (a, dx, dy) => { a.x = a.X + dx * a.w; a.y = a.Y - a.h - dy * 32 * f; return kepV(a, V); }; for (const a of L) { dat(a, a.p.dx, a.p.dy); a.r = [a.x - a.w / 2, a.y, a.x + a.w / 2, a.y + a.h]; }
      for (let n = 0; n < (this.xepRoi ? 1 : 4); n++) for (const a of L) {
        const gia = (dx, dy) => { dat(a, dx, dy); const x0 = a.x - a.w / 2, x1 = x0 + a.w, y0 = a.y, y1 = y0 + a.h, u = (a.x - a.X) / a.w, v = (a.Y - y1) / (32 * f), S_ = a.w * a.h; let g = 1.1 * u * u + .4 * v * v + .05 * abs(v); for (const m of vat) g += 2.5 * de(m, x0, y0, x1, y1) / S_; for (const b of L) { if (b !== a) { const k = de(b.r, x0 - 2, y0 - 1, x1 + 2, y1 + 1), l = v > .3 ? de(b.r, min(a.X, a.x) - 5, y1, max(a.X, a.x) + 5, a.Y) : 0; if (k > 0) g += .25 + 7 * k / S_; if (l > 0) g += .15 + l / S_; if ((a.X - b.X) * (a.x - b.x) < 0 && abs(a.y - b.y) < a.h * 1.3) g += .25 + 1.6 * min(abs(a.X - b.X), abs(a.x - b.x)) / a.w; } const m = b.m, k = de(m, x0, y0, x1, y1); if (k > 0) g += b.nang * k / ((m[2] - m[0]) * (m[3] - m[1])); } return g; };
        const g0 = gia(a.p.dx, a.p.dy); let bd = g0, bx = a.p.dx, by = a.p.dy; for (const [x, y] of CHO_B) { const g = gia(x, y); if (g < bd - 1e-4) { bd = g; bx = x; by = y; } }
        // chỗ mới hơn hẳn thì đổi ngay, hơn chút xíu thì phải hơn liền nửa giây
        if (this.xepRoi && g0 - bd < .14 && !(g0 - bd > .03 && (a.p.cho += dt) > 500)) { if (g0 - bd <= .03) a.p.cho = 0; bx = a.p.dx; by = a.p.dy; } else a.p.cho = 0; a.p.dx = bx; a.p.dy = by; dat(a, bx, by); a.r = [a.x - a.w / 2, a.y, a.x + a.w / 2, a.y + a.h];
      } this.xepRoi = L.length > 0;
    }
    // bảng kỹ năng mở che nửa màn (SAN.lechNgang nhận .47 bề rộng bảng): con đứng ngoài bảng thì biển cũng nằm ngoài
    mep(x, w) { const n = this.S.cheN_ || 0; if (!n) return { v0: 0, v1: 0 }; const b = Math.abs(n) / .47 + 13; return n < 0 ? { v0: x > b - 12 && b + w < this.w ? b : 0, v1: 0 } : { v0: 0, v1: x < this.w - b + 12 && b + w < this.w ? this.w - b : 0 }; }
    capNhat(d, dt) {
      const S = this.S, cam = S.cam, V = [3, S.che_[0] + 1, this.w - 3, this.h - S.che_[1] - 2], q = dt > 0 ? d / dt : 1, dn = dt * (q < 1 ? q : Math.max(1, q * .8)); let ban = false; this.t += dt; this.aAn = gan(this.aAn, this.anDi ? 0 : 1, dt, 70); if (Math.abs(this.aAn - (this.anDi ? 0 : 1)) > .02) ban = true;
      { const z = this.coPhong(); if (z !== this.f) { this.f = z; this.fT = 0; ban = true; } else if (z !== this.fv) { ban = true; if ((this.fT += dt) > 170) { this.fv = z; this.veLai(); } } } const f = this.f; // đang phóng thì giãn ảnh cũ, dừng tay mới vẽ lại một lần cho nét
      if (this.lon && cam.toanCanh && this.gan_) this.lon = null; this.gan_ = !cam.toanCanh; // máy quay về toàn sân rồi thì hết cảnh chiêu cuối
      if (cam.toanCanh && !this.lon && (this.xT -= dt) <= 0) { this.xep(V, 80 - this.xT); this.xT = 80; } const kn = this.kn, ch = this.dsChon, vungCao = V[3] - V[1], L = [];
      for (const p of this.ds) {
        const c = p.c, g = c.g.position, K = p.K; p.nong = Math.max(0, p.nong - dn); p.trung = Math.max(0, p.trung - dn);
        // số trượt về đích
        if (p.hp !== p.hpD) { const v = Math.max(8, Math.abs(p.hpD - p.hp)) / Math.max(16, p.hpT || 16) * dn; p.hpT = Math.max(16, (p.hpT || 0) - dn); p.hp = p.hp < p.hpD ? Math.min(p.hpD, p.hp + v) : Math.max(p.hpD, p.hp - v); ban = true; if ((p.soT -= dt) <= 0 || p.hp === p.hpD) { p.soT = 55; this.vePlate(p); } }
        if (p.bong < p.hp) p.bong = p.hp; else if (p.bong > p.hp) { ban = true; if ((p.bongT -= dn) < 0) p.bong = Math.max(p.hp, p.bong - Math.max(p.c.u.max * .05, p.bong - p.hp) * dn / 190); }
        if (p.kh !== p.khD) { p.kh = Math.abs(p.kh - p.khD) < 1 ? p.khD : gan(p.kh, p.khD, dn, 60); ban = true; } if (p.no !== p.noD) { p.no = Math.abs(p.no - p.noD) < .4 ? p.noD : gan(p.no, p.noD, dn, 75); ban = true; }
        for (const k of ['loe', 'rung', 'nay']) if (p[k] > 0) { p[k] = Math.max(0, p[k] - dn / (k === 'loe' ? 170 : k === 'nay' ? 230 : 260)); ban = true; }
        // chỗ đứng trên sân, làm êm, bỏ qua nhún nhảy
        const th = p.th = dauThat(c, p.th), wy = th.y - dinhDau(c); if (p.moi) { p.wx = th.x; p.wz = th.z; p.wy = wy; } else { p.wx = gan(p.wx, th.x, dt, 32); p.wz = gan(p.wz, th.z, dt, 32); p.wy = gan(p.wy, wy, dt, 36); } const o = this.chieu(p.wx, dinhDau(c) + p.wy, p.wz), cx = o.x, by = o.y - HO * f, chan = cam.toanCanh ? 0 : this.chieu(p.wx, 0, p.wz).y - o.y;
        const nong = p.nong > 0, xa = Math.abs(g.x - c.nha.x) + Math.abs(g.z - c.nha.z) > .4, lao = xa && Math.abs(g.x - p.wx) + Math.abs(g.z - p.wz) > .06, sau = o.sau || cx < -8 || cx > this.w + 8 || by < -40 || o.y > V[3] + 3, song = !p.guc && c.lat.scale.x > .6 * Math.min(1, toC(c)); let a = 1;
        if (!song) a = 0; else if (sau) a = 0; else if (kn && kn.a === c) a = 0; else if (this.lon) a = nong ? 1 : 0; else if (!cam.toanCanh && chan > vungCao * .62) a = nong ? 1 : 0; else if (lao || xa && !(p.trung > 0)) a = 0; if (a && ch.length && !ch.includes(c)) a = c === S.cl ? .8 : .36;
        const a0 = p.a; p.a = gan(p.a, a, dt, a > p.a ? 60 : kn && kn.a === c ? 30 : 70); if (Math.abs(p.a - a) < .02) p.a = a; else ban = true; const kd = song ? 1 : 0; p.k = gan(p.k, kd, dt, p.guc ? 85 : 70); if (Math.abs(p.k - kd) < .01) p.k = kd; else ban = true; p.sang = gan(p.sang, ch.includes(c) ? 1 : 0, dt, 70);
        const dd = p.est ? HU - 1.4 : 0, cao = K.day - (p.fx.size ? 1 : K.dinh) + dd; p.dd = gan(p.dd, dd, dt, 55); p.cao = gan(p.cao, cao, dt, p.moi ? 1 : 55); if (Math.abs(p.cao - cao) > .3) ban = true; else { p.cao = cao; p.dd = dd; }
        const h = p.cao * f, tu = this.lon ? 0 : 1; p.X = cx; p.Y = by - h; p.dau = o.y; p.co = p.a > .02 && !sau; p.hien = a > 0; if (p.co) { const m = Math.min(1, p.a / Math.max(.3, a)); Object.assign(p.o = p.o || {}, { p, x: cx + p.dx * K.W * f * tu, y: by - h - p.dy * 32 * f * tu, w: K.W * f * m, h, n: 1, ...this.mep(cx, K.W * f) }); if (a > 0) L.push(p.o); else { p.o.x = cx + p.ox; p.o.y = p.Y + p.oy; } } if (a0 <= .02) p.moi = 1;
      }
      // tên kỹ năng đứng thay chỗ biển của con đang đánh. Cận cảnh mà trên đầu hết chỗ thì dạt sang phía địch cho khỏi che
      let ko = null; if (kn) { kn.t += dn; if (kn.t >= kn.song) { this.kn = null; this.knT.mo(0); } else { ban = true; const w = kn.w0 * f, hh = kn.h0 * f, h = kn.lon ? null : kn.a.nha, g = kn.c.g.position, o = h ? this.chieu(h.x, dinhDau(kn.a), h.z) : this.chieu(g.x, dinhDau(kn.c) + g.y, g.z); kn.sau = o.sau; let X = o.sau ? this.w / 2 : o.x; const Y = o.sau ? V[1] : o.y - hh - 4 * f; if (!o.sau && Y < V[1]) X += (this.chieu(g.x + kn.a.s, g.y, g.z).x < this.chieu(g.x, g.y, g.z).x ? -1 : 1) * (w / 2 + (this.chieu(g.x, g.y, g.z).y - o.y) * .3) * clamp((V[1] - Y) / hh, 0, 1); if (kn.moi) { kn.x = X; kn.y = Y; } else { kn.x = gan(kn.x, X, dt, 110); kn.y = gan(kn.y, Y, dt, 110); } const m = Math.min(1, kn.t / 220); ko = { x: kn.x, y: kn.y, w: w * m + K_[0].W * f * (1 - m), h: hh, n: 3 }; L.push(ko); } }
      gian(L, V, 2 * f, 2); for (const o of L) if (o !== ko) { const p = o.p, x = o.x - p.X, y = o.y - p.Y; if (p.moi) { p.ox = x; p.oy = y; p.moi = 0; } else { p.ox = gan(p.ox, x, dt, 95); p.oy = gan(p.oy, y, dt, 95); if (Math.abs(p.ox - x) + Math.abs(p.oy - y) > .4) ban = true; } o.x = p.X + p.ox; o.y = p.Y + p.oy; } else if (kn) kn.moi = 0;
      gian(L, V, .5, 2, 40); // lượt chốt: đang trượt dở cũng không được đè lên nhau
      const pul = .5 + .5 * Math.sin(this.t * .009), u1 = this.t * .0011 % 2;
      for (const p of this.ds) {
        const t = p.t, u = t.u, K = p.K; if (S.xemThu || !p.co) { t.mo(0); p.x = -999; continue; } const o = p.o, M = p.c.u.max, tong = Math.max(M, p.hp + p.kh, p.khD ? p.hpD + p.khD : 0); p.x = o.x; p.y = o.y; const tr = p.truoc < 0 ? p.hp : Math.max(0, p.hp - Math.max(0, p.truoc - p.kh));
        u.hp.value.set(p.hp / tong, p.bong / tong, p.kh > .5 ? (p.hp + p.kh) / tong : 0, tr / tong); u.no.value.set(p.no / p.can, p.noD >= p.can && p.no > p.can * .98 ? 1 : 0, p.truoc >= 0 ? pul : u1); u.cm.value.copy(this.mauHp_(p.hp / M)); u.loe.value = p.loe * .75; u.vien.value = p.sang * (.6 + .4 * pul); u.cv.value.copy(p.c.side ? this.c1 : this.c2); u.hg.value.z = p.dd;
        const na = 1 + .1 * Math.sin(p.nay * Math.PI) * (p.nay > 0 ? 1 : 0), rx = p.rung > 0 ? Math.sin(p.rung * 19) * 4 * p.rung * f : 0, day = K.day + p.dd, x = o.x - K.bw / 2 * f, y = o.y + o.h - day * f;
        // đuôi: từ trong lòng biển chỉ ra đỉnh đầu, biển nằm bên nào thì đuôi thò ra bên đó. Khung vẽ chỉ nới vừa đủ tới mũi đuôi
        const mx = clamp((p.X - x) / f, -44, K.bw + 44), my = clamp((p.dau + 1 - y) / f, K.yC - 20, day + 52), bx = clamp(mx, K.x + 13, K.x + K.W - 11), by = clamp(my, K.yC + 9, day - 5), ngoai = my > day + 1 || mx < K.x - 2 || mx > K.x + K.W + 2; u.du.value.set(ngoai ? mx : bx, ngoai ? my : by, bx, by); const c2 = u.co.value; u.mr.value.set(Math.min(0, mx - 4), Math.min(0, my - 4), Math.max(c2.x, mx + 4), Math.max(c2.y, my + 4));
        t.m.renderOrder = 1 - clamp(Math.hypot(mx - bx, my - by), 0, 90) * .01; t.dat(x + rx, y, p.k * na, .5, day / (t.cv.height / t.k)); t.mo(p.a * this.aAn * Math.min(1, p.k * 1.6));
      }
      if (this.kn && ko) { const t = this.knT, k = kn.t, n = calm() ? 1 : k < 170 ? .55 + .45 * EASE.back(k / 170) : 1, a = Math.min(1, k / 70, (kn.song - k) / 160); t.dat(ko.x - 130 * f, ko.y - 1 * f, n, .5, .45); t.mo(clamp(a, 0, 1) * this.aAn * (kn.sau ? 0 : 1)); }
      if (this.bay.length) { ban = true; this.bayDi(dn, dt, V); } this.ban_ = ban;
    }
    mauHp_(p) { if (!this.mh) { this.mh = {}; this.c1 = mau3('#ff8a3c'); this.c2 = mau3('#8cf08c'); } const c = mauHp(p); return this.mh[c] = this.mh[c] || mau3(c); }
    // số bay: cái đầu ở ngang thân, cái sau của cùng con xếp ngay dưới, chạm chân thì cả cột dồn lên, nhờ vậy ít khi đè lên thanh máu. Các cột của những con đứng sát nhau thì dạt ra khỏi nhau
    bayDi(dn, dt, V) {
      const f = this.f, em = calm(), bay = em ? 0 : 15 * f, cot = [];
      for (const b of this.bay) { b.t0 += dn; b.w = b.w0 * f; b.h = b.h0 * f; const g = b.th = dauThat(b.c, b.th); if (b.moi) { const x = this.bay.find(x => x.c === b.c && !x.moi); b.wx = x ? x.wx : g.x; b.wy = x ? x.wy : g.y; b.wz = x ? x.wz : g.z; } b.wx = gan(b.wx, g.x, dt, 24); b.wy = gan(b.wy, g.y, dt, 24); b.wz = gan(b.wz, g.z, dt, 24); b.len = gan(b.len, b.lenD, dt, 55); let c = cot.find(c => c.c === b.c && c.ben === b.ben); if (!c) { const o = this.chieu(b.wx, b.wy - g.cao * .36, b.wz); cot.push(c = { c: b.c, ben: b.ben, rb: b.c.diem.beo * toC(b.c) * o.k * .62, X: o.x, Y: o.y, sau: o.sau, w: 0, ds: [], tren: 1e9, duoi: -1e9, du: 0, n: 1, dinh: this.chieu(b.wx, b.wy, b.wz).y - 3 * f, chan: Math.min(this.chieu(b.wx, b.wy - g.cao, b.wz).y + 14 * f, V[3]) }); } c.du = Math.max(c.du, c.Y + b.lenD + b.h / 2 - c.chan); c.w = Math.max(c.w, b.w + 3 * f); if (b.t0 < b.song * .85) { const k = b.t0 / b.song; b.len0 = bay * EASE.out(Math.min(1, k * 1.15)); b.la = (em ? 0 : b.lac * f * EASE.out(k)) + b.ben * (c.rb + b.w * .5); c.ds.push(b); c.tren = Math.min(c.tren, b.lenD - b.h / 2 - bay); c.duoi = Math.max(c.duoi, b.lenD + b.h / 2); } }
      for (const c of cot) { if (c.tren > c.duoi) c.tren = c.duoi = 0; { const p = this.tim(c.c), o = p && p.o; if (o && p.co && o.y > -500) { const th = o.y + o.h + 2 * f - (c.Y + c.tren); if (th > 0) c.Y += Math.min(th, 60 * f); } } c.x = c.X; c.y0 = c.y = c.Y + c.tren; c.h = c.duoi - c.tren; } this.gianCot(cot.filter(c => !c.sau), V, f);
      this.bay = this.bay.filter(b => { if (b.t0 < b.song) return true; this.cat(b.t); return false; });
      for (const b of this.bay) {
        const c = cot.find(c => c.c === b.c && c.ben === b.ben), k = b.t0 / b.song, dx = c.x - c.X, dy = c.y - c.y0; b.lenD -= c.du; if (b.moi) { b.ox = dx; b.oy = dy; b.moi = 0; } else { b.ox = gan(b.ox, dx, dt, 36); b.oy = gan(b.oy, dy, dt, 36); } const n = em ? 1 : b.t0 < 210 ? this.nayRa(b.t0 / 210, b.to) : 1; let a = k > .74 ? (1 - k) / .26 : 1; const x = clamp(c.X + b.ox + b.ben * (c.rb + b.w * .5) + (em ? 0 : b.lac * f * EASE.out(k)), V[0] + b.w / 2, Math.max(V[0] + b.w / 2, V[2] - b.w / 2)); let y = c.Y + b.oy - bay * EASE.out(Math.min(1, k * 1.15)) + b.len; const tr = V[1] + b.h / 2; if (y < tr) { b.t0 += dn * 1.5; y = tr; } y = Math.min(y, V[3] - b.h / 2); a *= clamp(1 - (c.dinh - y + b.h * .2) / (b.h * .5), 0, 1);
        b.x = x; b.y = y; const t = b.t; t.dat(x - t.w / 2 * f, y - t.h / 2 * f, n); t.u.loe.value = em ? 0 : clamp(1 - b.t0 / 90, 0, 1) * b.to * .85; t.mo(c.sau ? 0 : clamp(a, 0, 1) * this.aAn);
      }
    }
    // đẩy các cột ra khỏi nhau, xét từng hàng một: dòng chữ dài chỉ đẩy thứ nằm ngang nó, không đẩy cả cột
    gianCot(L, V, f) {
      for (const c of L) kepV(c, V);
      for (let n = 0; n < 16; n++) { let co = 0; for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const A = L[i], B = L[j], dx = B.x - A.x; let ox = 0, oy = 0; for (const a of A.ds) for (const b of B.ds) { const y = (a.h + b.h) / 2 - abs(A.y - A.y0 + A.Y + a.lenD - a.len0 - B.y + B.y0 - B.Y - b.lenD + b.len0), x = (a.w + b.w) / 2 + f - abs(dx + b.la - a.la); if (y > 1 && x > 0) { ox = max(ox, x); oy = max(oy, y); } } if (ox < .05) continue; co = 1; if (ox < oy * 1.8) { const s = (dx || A.X - B.X) < 0 ? -1 : 1; A.x -= s * ox / 2; B.x += s * ox / 2; } else { const s = B.y + B.h / 2 < A.y + A.h / 2 ? -1 : 1; A.y -= s * oy / 2; B.y += s * oy / 2; } kepV(A, V); kepV(B, V); } if (!co) break; }
    }
    nayRa(k, to) { const d = to ? 1.22 : 1.1; return k < .42 ? .35 + (d - .35) * EASE.out(k / .42) : d + (1 - d) * EASE.io((k - .42) / .58); } // bung quá cỡ rồi về cỡ thật

    // vẽ chồng lên sân, gọi ngay sau khi sân vẽ xong
    ve(r) { if (!this.s.children.some(m => m.visible)) return; const i = r.info, a = r.autoClear, t = i.autoReset; r.autoClear = false; i.autoReset = false; r.render(this.s, this.c); r.autoClear = a; i.autoReset = t; }
    get ban() { return this.ban_ || this.bay.length > 0 || !!this.kn; }
  };
})();
