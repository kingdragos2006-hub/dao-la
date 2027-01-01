// ===== Hiệu ứng trạng thái bản 2.6: mỗi trạng thái có lúc dính, lúc kéo dài, lúc phát tác và lúc hết riêng =====
// Ba lớp: vết bám trên da thú (dat.js, không tốn lượt vẽ), miếng đất nặn mọc ở điểm neo trên thân và đi theo khớp (chung kho của Hieu), ánh phép (LopSang).
// Neo: điểm trên mặt da gắn với khớp gần nhất, rải đều khắp thân, chừa mặt mũi.
const TTG = (a, b) => a + Math.random() * (b - a), ttM = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t), ttN = i => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5; return v - Math.floor(v); };
const TTV = new THREE.Vector3(), TTU = new THREE.Vector3(), TTY = new THREE.Vector3(0, 1, 0), TTQ1 = new THREE.Quaternion(), TTQ2 = new THREE.Quaternion();
const TT_DA_CUA = { bong: ['ttA', 'x', 1], doc: ['ttA', 'y', 1], te: ['ttA', 'z', 1], hoi: ['ttA', 'w', 1], uot: ['ttB', 'x', 1], nut: ['ttB', 'y', 1], ngu: ['ttB', 'z', 1], hang: ['ttB', 'w', 1] };

// vỏ khiên: 42 mảnh vảy ghép thành bầu, vẽ chung một lượt cho mọi con
class VoKhien {
  constructor(scene, U) {
    const ic = new THREE.IcosahedronGeometry(1, 2).toNonIndexed ? new THREE.IcosahedronGeometry(1, 1) : null, P = ic.attributes.position, tam = [], A = []; // mỗi đỉnh của khối hai mươi mặt chia đôi là tâm một mảnh, tâm các tam giác quanh nó là góc mảnh
    const tim = v => { let i = tam.findIndex(q => q.distanceToSquared(v) < 1e-4); if (i < 0) { tam.push(v.clone()); A.push([]); i = tam.length - 1; } return i; };
    for (let i = 0; i < P.count; i += 3) { const v = [0, 1, 2].map(j => new THREE.Vector3().fromBufferAttribute(P, i + j)), g = v[0].clone().add(v[1]).add(v[2]).normalize(); for (const q of v) A[tim(q)].push(g); }
    const p = [], t = [], m = [], ix = []; tam.forEach((c, i) => { const u = new THREE.Vector3(0, 1, .01).cross(c).normalize(), w = c.clone().cross(u), l = A[i].map(g => [Math.atan2(g.dot(w), g.dot(u)), g]).sort((a, b) => a[0] - b[0]).map(x => x[1]), r = ttN(i + 3), o = p.length / 3;
      const them = (v, k) => { p.push(v.x, v.y, v.z); t.push(c.x, c.y, c.z); m.push(k, r); }; them(c, 0); for (const g of l) them(g.clone().lerp(c, .045).normalize(), 1); for (let j = 0; j < l.length; j++) ix.push(o, o + 1 + j, o + 1 + (j + 1) % l.length); });
    const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('tm', new THREE.Float32BufferAttribute(t, 3)); g.setAttribute('mp', new THREE.Float32BufferAttribute(m, 2)); g.setIndex(ix);
    this.a = {}; for (const k of ['iP', 'iR', 'iM', 'iT', 'iH']) { const a = new THREE.InstancedBufferAttribute(new Float32Array(32), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); this.a[k] = a; } g.instanceCount = 0;
    // iP: tâm, hạt giống. iR: bán kính xyz, độ sáng. iM: màu, số mảnh còn. iT: ghép 0..1, vỡ 0..1, tan 0..1, giờ. iH: hướng bị đánh, sóng
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ ...HOA, uniforms: U, vertexShader: `attribute vec3 tm; attribute vec2 mp; attribute vec4 iP, iR, iM, iT, iH; varying vec4 vC; varying vec3 vL; varying float vF, vS, vA;
void main() { float cao = tm.y * .5 + .5, r = mp.y, gh = clamp(iT.x * 2.1 - cao * 1. - r * .25, 0., 1.), e = 1. - pow(1. - gh, 3.); e *= 1. + .35 * sin(gh * 3.14); float song = 0.;
  float gc = acos(clamp(dot(normalize(tm), normalize(iH.xyz + 1e-4)), -1., 1.)), w = iH.w * 3.6 - gc; song = iH.w > 0. && iH.w < 1. ? exp(-w * w * 9.) * (1. - iH.w * .6) : 0.;
  float con = step(r, iM.w + .001), vo = iT.y, tan_ = clamp(iT.z * 2.2 - (1. - cao) - r * .2, 0., 1.);
  vec3 q = position - tm; float c = cos(vo * (4. + 9. * r)), s = sin(vo * (4. + 9. * r)); vec3 tr = normalize(cross(tm, vec3(.3, 1., .2))); q = q * c + cross(tr, q) * s + tr * dot(tr, q) * (1. - c);
  float z = e * con * (1. - vo * vo) * (1. - tan_); vec3 p = tm * (1. + (1. - gh) * 1.1 + vo * (1. + 1.4 * r) + song * .09 + tan_ * .25) + q * z; p.y += tan_ * .5 - vo * vo * 1.1;
  vec3 P = iP.xyz + p * iR.xyz; vec4 v = viewMatrix * vec4(P, 1.); vec3 n = normalize((viewMatrix * vec4(tm / iR.xyz, 0.)).xyz); vF = abs(dot(n, normalize(-v.xyz))); vL = position; vS = song; vC = vec4(iM.rgb, iR.w); vA = mp.x; gl_Position = projectionMatrix * v; if (z < .01) gl_Position = vec4(2., 2., 2., 1.); vL = vec3(iT.w, r, cao); }`,
      fragmentShader: `precision highp float; varying vec4 vC; varying vec3 vL; varying float vF, vS, vA; void main() { float f = pow(1. - vF, 2.2), b = smoothstep(.74, .96, vA), trong = smoothstep(1., .3, vA), ch = smoothstep(.94, 1., sin(vL.x * 1.7 + vL.z * 3.2 + vL.y * 1.3)); float a = .07 + b * (.62 + f * .3) + f * .4 + ch * .1 + vS * .6; float kh = .62 + .38 * vL.z + .16 * vL.y; vec3 c = mix(vC.rgb * kh, vec3(1.), b * .16 + ch * .25 + vS * .45); a = min(1., a) * vC.a; gl_FragColor = vec4(c * a, a * .96); }` }));
    this.m.frustumCulled = false; this.m.renderOrder = 19; this.m.visible = false; this.n = 0; scene.add(this.m);
  }
  dau() { this.n = 0; }
  o(p, R, mau, s) { if (this.n >= 8) return; const i = this.n++ * 4, g = (k, a, b, c, d) => { const l = this.a[k].array; l[i] = a; l[i + 1] = b; l[i + 2] = c; l[i + 3] = d; }; g('iP', p[0], p[1], p[2], 0); g('iR', R[0], R[1], R[2], s.sang); g('iM', mau[0], mau[1], mau[2], s.con); g('iT', s.ghep, s.vo, s.tan, s.gio); g('iH', s.h[0], s.h[1], s.h[2], s.song); }
  cuoi() { this.g.instanceCount = this.n; this.m.visible = this.n > 0; if (this.n) for (const k in this.a) this.a[k].needsUpdate = true; }
}

// món nhỏ thay cho cả hiệu ứng khi đông: [miếng đất, mức đáng để ý, màu, cỡ]
// quay m sao cho trục X chạy theo (x,y,z), mặt +Z ngửa ra theo (a,b,c)
const TTM4 = new THREE.Matrix4(), TTX1 = new THREE.Vector3(), TTY1 = new THREE.Vector3(), TTZ1 = new THREE.Vector3();
const ttCo = (m, x, y, z, a, b, c) => { TTX1.set(x, y, z).normalize(); TTZ1.set(a, b, c).addScaledVector(TTX1, -(a * TTX1.x + b * TTX1.y + c * TTX1.z)).normalize(); TTY1.crossVectors(TTZ1, TTX1); m.q.setFromRotationMatrix(TTM4.makeBasis(TTX1, TTY1, TTZ1)); };
const TT_GON = { hen: ['bom', 18, null, .34], ngu: ['chuz', 17, '#8fb4ff', .34], te: ['set', 16, '#ffd21c', .3], khoa: ['khoac', 15, null, .34], bong: ['lua', 14, null, .28], doc: ['nam', 13, null, .32], gong: ['tamgo', 99, null, .42], hoi: ['mam', 11, null, .32], gai: ['gai', 10, '#f0b23a', .3], nghen: ['dauson', 9, null, .42], nut: ['giapt', 8, null, .42], hang: ['mui', 7, null, .34], cham: ['ocsen', 6, null, .34], nhanh: ['canhg', 5, null, .34], cay: ['khoi', 4, '#ea4a30', .2], uot: ['giot', 3, '#4ab4ee', .26], ne: ['vet', 2, '#58d6e8', .3] };

// chỗ đứng trên thân: mỗi chỗ chỉ một hình đầy đủ nên các trạng thái không bao giờ tranh nhau một mảng người. Cái xếp sau thu thành món nhỏ xếp hàng dưới chân
// dau: trên đỉnh đầu; nguc: trước ngực và vành quanh bụng; da: mọc từ da; quanh: lượn quanh mình; mat: ở mắt (nhỏ, luôn được diễn)
const TT_CHO = { hen: 'dau', ngu: 'dau', gong: 'nguc', khoa: 'nguc', nghen: 'nguc', nut: 'nguc', te: 'da', bong: 'da', doc: 'da', hoi: 'da', gai: 'da', uot: 'da', hang: 'quanh', cham: 'quanh', nhanh: 'quanh', ne: 'quanh', cay: 'mat' };
class TT26 extends TrangThai {
  constructor(S) { super(S); this.vk = new VoKhien(S.s, {}); this.kh = new Map(); this.q = new Map(); }
  // hướng gắn đồ quanh thân: tính theo con thú chứ không theo máy quay. Lấy sẵn phía dễ thấy ở góc nhìn đầu trận rồi khoá cứng vào thân: người chơi xoay camera thì đồ đứng yên, con thú quay thì đồ quay theo
  huongCam() { const c = this._c; if (!c) return GOC_MAY.goc * RAD; const m = this.S.cam && this.S.cam.xem ? GOC_XEM.goc : GOC_MAY.goc, n = c.nha ? c.nha.yaw : c.yaw; return (c.yaw + leGoc(m - n)) * RAD; }
  // điểm giữa ngực: chỗ nhô ra trước nhất của thân (không tính đầu, tay, chân), gắn vào khớp thân. Món nào ốp trước ngực đều lấy chỗ và hướng ở đây nên luôn quay mặt về phía con thú đang nhìn, con thú cúi hay ngả thì cúi ngả theo
  nguc(c) {
    let N = c._nguc; if (!N || N.m !== c.mesh) { const g = c.mesh && c.mesh.geometry, L = c.luoi && c.luoi(c.u), X = L && L.xuong, cao = c.diem.cao; N = { m: c.mesh, b: -1, p: v3(0, cao * .42, c.diem.beo), rong: c.diem.beo };
      if (g && X && g.attributes.skinIndex) { const P = g.attributes.position, I = g.attributes.skinIndex, W = g.attributes.skinWeight, b = X.findIndex(x => x[0] === 'than'), d = X.findIndex(x => x[0] === 'dau'), quet = bo => { const q = []; for (let i = 0; i < P.count; i++) { const k = W.getX(i) >= W.getY(i) ? I.getX(i) : I.getY(i), y = P.getY(i) / cao; if (bo(k) && y > .2 && y < .62) q.push([P.getX(i), P.getY(i), P.getZ(i)]); } return q; }; let Q = quet(k => k === b || k === 0); if (Q.length < 40) Q = quet(k => k !== d); if (Q.length < 40) Q = quet(() => 1);
        // chia theo tầng cao, lấy tầng ngực nhô nhất gần giữa thân
        if (Q.length) { let tot = null; for (let y = .28; y <= .5; y += .04) { const l = Q.filter(v => Math.abs(v[1] / cao - y) < .08 && Math.abs(v[0]) < .16 * cao).map(v => v[2]).sort((a, e) => e - a); if (!l.length) continue; const z = l[Math.min(l.length - 1, l.length * .04 | 0)], diem = z - Math.abs(y - .42) * .5 * cao; if (!tot || diem > tot.diem) tot = { diem, y: y * cao, z }; } const r = Q.map(v => Math.abs(v[0])).sort((a, e) => a - e); if (tot && d >= 0) { const D = quet.dau = []; for (let i = 0; i < P.count; i++) if (I.getX(i) === d && Math.abs(P.getX(i)) < .15 * cao && P.getZ(i) > tot.z + .06 * cao) D.push(P.getY(i)); if (D.length > 12) { const y0 = Math.min(...D); if (y0 < tot.y + .24 * cao) { tot.y = Math.max(.25 * cao, Math.min(tot.y, y0 - .16 * cao)); N.be = .84; tot.z += .03 * cao; } } } if (tot) { N.p.set(0, tot.y, tot.z); N.rong = r[r.length * .85 | 0]; } }
        if (b >= 0) { N.b = b; N.y0 = X[b][3]; N.p.x -= X[b][2]; N.p.y -= X[b][3]; N.p.z -= X[b][4]; } } c._nguc = N; N.w = v3(); N.q = new THREE.Quaternion(); N.h = v3(); N.n = v3(); N.u = v3(); }
    if (N.b < 0) { c.lat.updateWorldMatrix(true, false); c.lat.localToWorld(N.w.copy(N.p)); N.q.setFromAxisAngle(TTY, c.yaw * RAD); } else { const m = c.B[N.b].matrixWorld; N.w.copy(N.p).applyMatrix4(m); TTZ1.setFromMatrixColumn(m, 2).normalize(); TTY1.setFromMatrixColumn(m, 1).normalize(); TTX1.crossVectors(TTY1, TTZ1).normalize(); TTY1.crossVectors(TTZ1, TTX1); N.q.setFromRotationMatrix(TTM4.makeBasis(TTX1, TTY1, TTZ1)); }
    N.h.set(0, 0, 1).applyQuaternion(N.q); N.n.set(1, 0, 0).applyQuaternion(N.q); N.u.set(0, 1, 0).applyQuaternion(N.q); N.g = Math.atan2(N.h.x, N.h.z); return N;
  }
  // đồ đứng phía trước không được che mặt: mép trên luôn nằm dưới mắt, mồm đủ cao thì nằm dưới cả mồm. Trả độ cao tối đa (chưa nhân cỡ)
  mepMat(c) { if (c._mep && c._mep[0] === c.mesh) return c._mep[1]; const L = c.luoi && c.luoi(c.u), b = L && L.xuong && L.xuong.find(x => x[0] === 'mat'), y = b && b[3] > 0 ? b[3] : c.diem.cao * .62; c._mep = [c.mesh, y]; return y; }
  tranMat(c) { const h = c.diem.cao, m = c.diem.mieng, N = this.nguc(c), mat = this.mepMat(c) - .115 * h, mom = m ? m[1] - .085 * h : h; return Math.max(.15 * h, N.be || mom < .3 * h ? mat : Math.min(mat, mom)); }
  // đặt món ốp ngực: lệch ngang, dọc, ra trước; n là nghiêng trong mặt phẳng ngực
  opNguc(m, N, x, y, z, n, s) { m.x = N.w.x + N.n.x * x + N.u.x * y + N.h.x * z; m.y = N.w.y + N.n.y * x + N.u.y * y + N.h.y * z; m.z = N.w.z + N.n.z * x + N.u.z * y + N.h.z * z; m.q.copy(N.q); if (n) m.q.multiply(TTQ1.setFromAxisAngle(TTV.set(0, 0, 1), n)); m.a = m.b = m.c = Math.max(0, s); }
  // hai mắt thật của con thú: tâm từng mắt tính theo khớp mắt, để nước mắt dính đúng chỗ
  haiMat(c) {
    if (c._hm) return c._hm; const g = c.mesh && c.mesh.geometry, b = c.k.mat, L = c.luoi && c.luoi(c.u), X = L && L.xuong; if (!g || b == null || !X || !X[b]) return c._hm = []; const P = g.attributes.position, I = g.attributes.skinIndex, x = X[b], T = [[], []]; for (let i = 0; i < P.count; i++) if (I.getX(i) === b) { const u = P.getX(i) - x[2]; T[u < 0 ? 0 : 1].push([u, P.getY(i) - x[3], P.getZ(i) - x[4]]); }
    const R = T.filter(l => l.length > 3).map(l => { const tb = k => l.reduce((a, v) => a + v[k], 0) / l.length, lo = Math.min(...l.map(v => v[1])), z = Math.max(...l.map(v => v[2])); return { p: v3(tb(0), lo, z), b }; }); return c._hm = R;
  }
  // ---- neo trên da ----
  neo(c) {
    if (c._neo) return c._neo; const g = c.mesh && c.mesh.geometry, P = g && g.attributes.position, N = g && g.attributes.normal, I = g && g.attributes.skinIndex, W = g && g.attributes.skinWeight, L = c.luoi && c.luoi(c.u), X = L && L.xuong, cao = c.diem.cao, R = [];
    if (!P || !X || !I) { for (let i = 0; i < 22; i++) { const a = i * 2.4, y = .12 + .8 * (i % 11) / 11; R.push({ b: -1, p: v3(Math.sin(a) * c.diem.beo, y * cao, Math.cos(a) * c.diem.beo), n: v3(Math.sin(a), .1, Math.cos(a)), y, f: 0 }); } return c._neo = R; }
    const bo = new Set(['mat', 'nham', 'matDu', 'matCuoi', 'luoi', 'ham'].map(k => c.k[k]).filter(i => i != null)), mat = X.find(x => x[0] === 'mat'), mg = c.diem.mieng, U = []; const n = P.count, b = Math.max(1, n / 620 | 0);
    for (let i = (ttN(n) * b) | 0; i < n; i += b) { const k = I.getX(i), k2 = I.getY(i), j = W.getX(i) >= W.getY(i) ? k : k2; if (bo.has(k) || bo.has(k2)) continue; const x = P.getX(i), y = P.getY(i), z = P.getZ(i), nx = N.getX(i), ny = N.getY(i), nz = N.getZ(i); if (ny < -.45 || y < .05 * cao) continue;
      const gan = Math.min(mat ? Math.hypot(x - mat[2], (y - mat[3]) * 1.1, z - mat[4]) : 9, Math.hypot(x - mg[0], y - mg[1], z - mg[2])); if (nz > .15 && gan < .3 * cao) continue; U.push({ b: j, x, y, z, n: v3(nx, ny, nz).normalize(), gan }); }
    if (!U.length) { c._neo = []; return c._neo; }
    // chọn xa nhau dần: 24 điểm phủ đều thân
    let k = U.reduce((m, q, i) => q.y > U[m].y ? i : m, 0); const D = U.map(() => 9); for (let s = 0; s < 24 && s < U.length; s++) { const q = U[k], x = X[q.b]; R.push({ b: q.b, p: v3(q.x - x[2], q.y - x[3], q.z - x[4]), n: q.n, y: q.y / cao, f: q.n.z, x: q.x }); let m = -1; U.forEach((u, i) => { D[i] = Math.min(D[i], Math.hypot(u.x - q.x, u.y - q.y, u.z - q.z)); if (m < 0 || D[i] > D[m]) m = i; }); k = m; }
    return c._neo = R;
  }
  // chỗ và hướng thật của một neo trong khung hình này
  cho(c, a) { if (a.kh === this.khung) return a; a.kh = this.khung; if (!a.w) { a.w = v3(); a.h = v3(); } if (a.b < 0) { c.lat.localToWorld(a.w.copy(a.p)); a.h.copy(a.n); } else { const m = c.B[a.b].matrixWorld; a.w.copy(a.p).applyMatrix4(m); a.h.copy(a.n).transformDirection(m); } return a; }
  // bán kính thân thật quanh bụng (không tính đuôi, cánh xoè)
  vong(c, x, p) { if (x.vg && x.vgc === c) return x.vg; const l = this.neo(c).filter(a => a.y > .2 && a.y < .68).map(a => { this.cho(c, a); return Math.hypot(a.w.x - p.x, a.w.z - p.z); }).sort((a, b) => a - b); x.vgc = c; return x.vg = l.length > 3 ? l[l.length * .7 | 0] : c.diem.beo * c.to; }
  // chọn n neo theo khoảng cao, ưu tiên viền người (không mọc chắn mặt), cố định cho từng con
  chon(c, x, khoa, n, lo = 0, hi = 1, diem = a => 0) { const q = x['n_' + khoa]; if (q && q.c === c) return q.l; const l = this.neo(c).filter(a => a.y >= lo && a.y <= hi), L = (l.length >= n ? l : this.neo(c)).map((a, i) => [diem(a, i) + ttN(i * 3 + n) * .2, a]).sort((a, b) => b[0] - a[0]).slice(0, n).map(a => a[1]); x['n_' + khoa] = { c, l: L }; return L; }
  // giữ n miếng đất cho trạng thái x; kho bị dọn thì xin lại
  manh(x, khoa, n, f) { const H = this.S.hieu, q = x.K || (x.K = {}); if (!q[khoa] || q[khoa].doi !== H.doi) q[khoa] = { doi: H.doi, l: Array.from({ length: n }, (_, i) => { const m = f(i); m.tt = 1; return m; }) }; return q[khoa].l; }
  bo(x) { if (x.K) { for (const k in x.K) for (const m of x.K[k].l) m.chet = 1; x.K = null; } super.bo(x); }
  mieng1(m, p, h, a, b, ng = 0) { m.x = p.x; m.y = p.y; m.z = p.z; m.q.setFromUnitVectors(TTY, TTU.copy(h).normalize()); if (ng) m.q.multiply(TTQ1.setFromAxisAngle(TTY, ng)); m.a = m.c = a; m.b = b; }
  // ---- bật, tắt ----
  bat(c, k, on, o = {}) {
    const cu = (this.m.get(c) || {})[k], dang = cu && !cu.tat; super.bat(c, k, on); const x = (this.m.get(c) || {})[k]; if (!x) return;
    if (on && !dang) { x.vao = 0; x.tat = 0; x.h = this.S.t; x.lopCu = k === 'doc' ? this.lop(c) : 1; if (!o.im && c.song && this['vao_' + k]) { x.vaoThat = 1; this['vao_' + k](c, x); } }
    else if (on && k === 'doc') { const l = this.lop(c); if (l > x.lopCu && !o.im) this.vao_doc(c, x, l); x.lopCu = l; }
    else if (!on && dang) { x.sach = o.sach ? 1 : 0; x.ra = 0; if (c.song && this['ra_' + k]) this['ra_' + k](c, x); }
  }
  dongBo(c) { this.im = !(this.m.get(c)); const b = this.bat; if (this.im) this.bat = (c1, k, on) => b.call(this, c1, k, on, { im: 1 }); try { super.dongBo(c); } finally { delete this.bat; this.im = 0; } }
  lop(c) { return Math.max(1, Math.min(3, (c.u && c.u.docLop) || 1)); }
  // phát tác: gọi đúng lúc máu đổi
  // nhiều thứ cùng phát tác thì lần lượt từng cái, cách nhau một nhịp, không dồn vào một khung hình
  nhip(c, k) { const t = this.S.t, den = Math.max(t, c.ttNhip || 0); c.ttNhip = den + .3; const lam = () => { if (!c.song || !c.g.parent) return; const x = (this.m.get(c) || {})[k]; if (x) x.xung = 1; if (this['nhip_' + k]) this['nhip_' + k](c, x || { k: 1, t: 1 }); }; if (den - t < .02) lam(); else wait((den - t) * 1000).then(lam); }
  boHet() { super.boHet(); this.kh.clear(); this.q.clear(); if (this.vk) { this.vk.dau(); this.vk.cuoi(); } }
  buoc(L, dt) {
    this.khung = (this.khung || 0) + 1; this.vk.dau(); for (const [c, o] of this.m) if (c.song && c.g.parent) { let co = 0; for (const k in o) { co = 1; const x = o[k]; x.vao = Math.min(1, (x.vao == null ? 1 : x.vao) + dt / .55); x.xung = Math.max(0, (x.xung || 0) - dt / .7); if (x.tat) x.ra = Math.min(1, (x.ra || 0) + dt / .8); } if (co) { this.xepHang(c, o, dt); this.dang(c, o, dt); c.g.updateMatrixWorld(true); } }
    super.buoc(L, dt); this.da(dt); this.veKhien(L, dt); this.vk.cuoi();
  }
  // dính nhiều thứ một lúc: thứ bậc cố định theo mức đáng để ý nên hình không đổi chỗ qua lại mỗi lần đốt máu hay hồi máu. Tối đa ba hình đầy đủ ở ba chỗ khác nhau, có khiên hay vành quấn người thì bớt những thứ lượn cùng tầm
  xepHang(c, o, dt) {
    const l = []; let so = 0; for (const k in o) { const x = o[k]; if (!TT_GON[k] || x.tat) continue; so++; l.push([TT_GON[k][1], k]); } l.sort((a, b) => b[0] - a[0]); c.ttSoDinh = so;
    const khien = !!(o.khien && !o.khien.tat), cho = {}; let du = 0, i = 0, tk = 0; const het = khien ? 2 : 3; c.ttVanh = null; c.ttGong = 0; c.ttKhien = khien;
    c.ttDa = (l.find(a => TT_DA_CUA[a[1]] && a[1] !== 'nut') || l.find(a => TT_DA_CUA[a[1]]) || [])[1] || null; // da chỉ nhận một lớp màu: cái đáng để ý nhất
    for (const [, k] of l) { const x = o[k], h = TT_CHO[k] || k; let on = so < 2 || h === 'mat' || (!cho[h] && du < het && !(h === 'quanh' && (khien || c.ttVanh || c.ttGong)) && !(k === 'gai' && (khien || c.ttVanh || c.ttGong)) && !(h === 'dau' && du && khien)) ? 1 : 0; if (on && h !== 'mat') { cho[h] = 1; du++; if (k === 'khoa' || k === 'nghen') c.ttVanh = k; if (k === 'gong') c.ttGong = 1; }
      x.bac = i++; x.choT = on ? -1 : tk++; if (x.ro == null) x.ro = on; x.ro += Math.sign(on - x.ro) * Math.min(Math.abs(on - x.ro), dt / .28); } c.ttCho = tk;
  }
  veGon(k, L, H, c, o, x, p, r, cao, t, dt, S) {
    this._c = c; const G = TT_GON[k], ro = G ? x.ro == null ? 1 : x.ro : 1; if (!G) return this[k](L, H, c, x, p, r, cao, t, dt, S); const nhieu = (c.ttSoDinh || 0) > 1 && TT_CHO[k] === 'da' ? .8 : 1, tk = x.K && x.K.tk;
    if (ro > .01) { this[k](L, H, c, x, p, r, cao, t, dt, S * ro); const e = ttM(ro) * nhieu; if (x.K) for (const n in x.K) if (n !== 'tk') for (const m of x.K[n].l) { const f = e * (TT_CHO[k] === 'da' ? this.nhuongCho(c, m, p, cao) : k === 'cay' && (c.ttVanh || c.ttGong) ? ttM((m.y - p.y - this.tranMat(c) * c.to) / (.06 * cao)) : 1); // nước mắt tan trước khi chạm dải giấy hay khiên
      if (f < .999) { m.a *= f; m.b *= f; m.c *= f; } } }
    else if (x.K) { for (const n in x.K) if (n !== 'tk') { for (const m of x.K[n].l) m.chet = 1; delete x.K[n]; } }
    if (ro > .99 && !tk) return; const M = this.manh(x, 'tk', 1, this.mk(G[0], 1, G[2], 1.05)), m = M[0]; if (ro > .99) { m.a = m.b = m.c = 0; return; }
    // món nhỏ: xếp một hàng cung dưới chân, cách đều nhau, đứng ngoài mọi thứ đang quấn quanh người. Tới lượt phát tác thì nảy lên một cái tại chỗ
    const z = this.cz(c), n = Math.max(1, c.ttCho || 1), i = x.choT < 0 || x.choT == null ? 0 : x.choT, T = this.than(c), R = Math.max(this.vong(c, x, p) * 1.12 + .2 * z, c.ttKhien ? Math.max(this.vong(c, x, p) * 1.16 + .12 * z, cao * .36) + (c.ttVanh ? .22 : 0) * z + .32 * z : 0, c.ttVanh ? this.vong(c, x, p) * 1.12 + .42 * z : 0, c.ttGong ? T.truoc * c.to + .62 * z : 0), buoc = Math.min(.9, .56 * z / R, 6.283 / n), g = this.huongCam(p) + (i - (n - 1) / 2) * buoc; x.gt = x.gt == null ? g : x.gt + (g - x.gt) * Math.min(1, dt * 7); x.Rt = x.Rt == null ? R : x.Rt + (R - x.Rt) * Math.min(1, dt * 7); const thap = Math.min(1, .3 + .7 * this.tranMat(c) * c.to / (.62 * z)), nay = Math.sin(x.xung * 3.14) * thap, s = G[3] * 1.12 * z * (1 - ttM(ro)) * Math.min(1, x.k * 1.2) * (1 + .45 * nay) * thap;
    this.datM(m, p.x + Math.sin(x.gt) * x.Rt, Math.max(0, p.y) * .0 + .17 * z + .3 * z * nay, p.z + Math.cos(x.gt) * x.Rt, this.huongCam(p), .08 * Math.sin(t * 1.9 + i * 1.7), s);
  }
  // thứ mọc trên da né vành xích, dải niêm phong và tấm khiên trước mặt: chỗ nào vành đi qua thì chỗ ấy không mọc
  nhuongCho(c, m, p, cao) {
    let f = 1; if (c.ttVanh && m.a) { const y = (m.y - p.y) / cao, [a, b] = c.ttVanh === 'nghen' ? [.1, .8] : [.22, .66]; f *= y > b ? ttM((y - b) / .06) : y < a ? ttM((a - y) / .05) : 0; }
    if (c.ttGong && m.a) { const q = c.g.position, g = Math.atan2(m.x - q.x, m.z - q.z) - c.yaw * RAD, d = Math.abs(Math.atan2(Math.sin(g), Math.cos(g))); f *= ttM((d - .75) / .35); }
    if (c.ttKhien && m.a && m.y - p.y < cao * .5) { const q = c.g.position, R = Math.max(c.diem.beo * c.to * 1.1, cao * .42); f *= 1 - ttM((Math.hypot(m.x - q.x, m.z - q.z) - R * .82) / (R * .2)); } return f;
  }
  // dáng người đổi theo trạng thái: cộng nhẹ vào khớp sau khi thú đã vào tư thế
  dang(c, o, dt) {
    const t = this.S.t, B = k => c.k[k] == null ? null : c.B[c.k[k]].rotation, th = B('than'), d = B('dau'); let r = 0, z = 0, dz = 0, dr = 0; const dg = (c.dangDanh || c.banDien ? .25 : 1) / Math.sqrt(Math.max(1, (c.ttSoDinh || 1) * .7));
    if (o.te && !o.te.tat) { const e = this.giat(t + c.ph) * o.te.k; z += Math.sin(t * 118) * 2.4 * e; dz += Math.sin(t * 131 + 1) * 3.6 * e; }
    if (o.doc && !o.doc.tat) { const l = this.lop(c); r += (1.2 + l) * o.doc.k; dr += (2 + 1.6 * l + Math.sin(t * 1.7) * 2) * o.doc.k; z += Math.sin(t * 1.3) * 1.2 * l * o.doc.k; }
    if (o.bong && !o.bong.tat) { z += Math.sin(t * 21) * .8 * o.bong.k * (.4 + .6 * Math.max(0, Math.sin(t * 2.1))); }
    if (o.cham && !o.cham.tat) { r += 4 * o.cham.k; dr += (7 + 2 * Math.sin(t * 1.1)) * o.cham.k; } if (o.ngu && !o.ngu.tat) { r += (5 + 3 * Math.sin(t * 1.9 + c.ph)) * o.ngu.k; dr += (16 + 4 * Math.sin(t * 1.9 + c.ph)) * o.ngu.k; } if (o.cay && !o.cay.tat) { dz += Math.sin(t * 15) * 5 * o.cay.k; dr += 5 * o.cay.k; } if (o.hang && !o.hang.tat) { r -= 4 * o.hang.k; dr -= 4 * o.hang.k; }
    if (th) { th.x += r * dg * RAD; th.z += z * dg * RAD; } if (d) { d.x += dr * dg * RAD; d.z += dz * dg * RAD; }
  }
  // tê đi từng cơn: giật nửa giây, nghỉ non nửa giây
  giat(t) { const k = t * 1.05 % 1; return k < .6 ? ttM(k / .05) * (1 - ttM((k - .5) / .1)) : 0; }
  // đưa số lên lớp da
  da(dt) {
    for (const c of this.S.cons) { const u = c.un; if (!u || !u.ttA) continue; const o = this.m.get(c) || {}; u.ttA.value.set(0, 0, 0, 0); u.ttB.value.set(0, 0, 0, 0); u.ttX.value.set(0, 0, 0, 0); let so = 0;
      for (const k in TT_DA_CUA) { const x = o[k]; if (!x) continue; const [v, e] = TT_DA_CUA[k]; let s = x.tat ? 1 - ttM(x.ra || 0) : ttM(x.vao == null ? 1 : x.vao); if (k === 'doc') s *= [0, .36, .62, .92][this.lop(c)]; { const d = c.ttDa === k || x.tat ? 1 : 0; x.dk = x.dk == null ? d : x.dk + Math.sign(d - x.dk) * Math.min(Math.abs(d - x.dk), dt / .35); if (!x.tat) s *= ttM(x.dk) * ((c.ttSoDinh || 0) > 2 ? .8 : 1); else s *= x.dk; } u[v].value[e] = s; so += s; if (v === 'ttA') u.ttX.value[e] = k === 'te' ? (x.tat ? 0 : Math.max(x.xung, this.giat(this.S.t + c.ph))) : x.xung || 0; }
      const q = this.q.get(c); u.ttQ.value.z = 0; if (q) { q.t += dt / q.ms; if (q.t >= 1 || !c.song) this.q.delete(c); else { u.ttQ.value.set(-.25 + 1.6 * q.t, .2, q.a * Math.sin(Math.min(1, q.t * 1.15) * Math.PI), 0); u.ttM.value.set(q.mau); so += 1; } }
      const cy = o.cay; u.ttQ.value.w = cy ? (cy.tat ? 1 - ttM(cy.ra || 0) : ttM(cy.vao == null ? 1 : cy.vao)) * (c.ttDa ? .3 : 1) : 0; so += u.ttQ.value.w; u.ttSo.value = so; u.ttC.value = c.diem.cao; if (!c.ttMatOk) { c.ttMatOk = 1; const L1 = c.luoi && c.luoi(c.u), m = L1 && L1.xuong.find(x => x[0] === 'mat'); if (m) u.ttMat.value.set(m[2], m[3], m[4], .155 * c.diem.cao); } }
  }
  quet(c, mau, ms = .8, a = 1) { this.q.set(c, { t: 0, ms, mau, a }); }
  // vệt sáng xoắn quanh thân từ chân lên đầu (hoặc ngược lại)
  xoan(c, mau, mau2, o = {}) { const ms = o.ms || 560, r = (c.diem.beo * c.to + .18) * (o.r || 1), cao = c.diem.cao * c.to, p = c.g.position.clone(), t0 = this.S.t, g0 = o.goc || 0; const v = HX.vet({ mau, mau2, rong: o.rong || .1, giu: 320, n: 40, dai: 3.4, lay: () => { const k = (this.S.t - t0) * 1000 / ms; if (k > 1) return null; const e = o.xuong ? 1 - k : k, a = g0 + k * (o.vong || 2) * 6.283; return v3(p.x + Math.cos(a) * r * (1.15 - .35 * e), p.y + .05 + e * cao * 1.05, p.z + Math.sin(a) * r * (1.15 - .35 * e)); } }); wait(ms).then(() => v.tat(260)); }
  neoNgau(c) { const l = this.neo(c); return l.length ? this.cho(c, l[Math.random() * l.length | 0]) : { w: c.noi('tam'), h: v3(0, 1, 0) }; }
  get it() { return this.S.hieu.nhe ? .5 : 1; }

  // ================= BỎNG: lửa liếm theo thân =================
  vao_bong(c) { const H = this.S.hieu, p = c.g.position, r = c.diem.beo * c.to; this.xoan(c, '#ffb13a', '#ff4a14', { rong: .16, vong: 1.6 }); this.xoan(c, '#ffe27a', '#ff6a1c', { rong: .08, vong: 1.6, goc: 3.14 }); H.luaLen([p.x, p.y, p.z], 9, { r: r * 1.05, to: 1.15, len: 2.2, tre: .22 }); HX.no(c.noi('tam'), { n: 26, mau: ['#ffd94a', '#ff7a1c', '#fff3c4'], toc: 3.2, len: .7, co: .15, song: 620, roi: -1.5 }); HX.den(c.noi('tam'), '#ff7a2a', 7, 420); this.quet(c, '#ff7a1c', .6, 1.1); }
  nhip_bong(c, x) { const H = this.S.hieu, l = this.neo(c); for (let i = 0; i < 7 * this.it; i++) { const a = this.neoNgau(c); this.L_('lua', a.w, [a.h.x * .7, 1.5, a.h.z * .7], { w: .2, h: .42, r: TTG(-.3, .3), lon: [.5, 1.25], l: TTG(.35, .6), mau: '#ff4a14', mau2: '#ffb52a', cong: .45, tre: i * .025, vao: .1, giu: .6 }); H._h('vien', a.w.x, a.w.y, a.w.z, a.h.x * 1.8, 2.2, a.h.z * 1.8, TTG(.07, .12), ['#3a1f1a', '#f7661e'][i % 2], { l: .7, sang: 1.3 }); }
    HX.no(c.noi('tam'), { n: 22, mau: ['#ffd94a', '#ff7a1c'], toc: 3, len: .9, co: .12, song: 560, roi: -1 }); HX.den(c.noi('tam'), '#ff6a1c', 6, 300); H.khoi2(ttA_(c.noi('dinh')), 3, { r: .2, to: .55, op: .5, len: 1.3, mau: '#2c2022', mau2: '#8a7068' }); }
  ra_bong(c, x) { const H = this.S.hieu, uot = x.sach || c.u.fx && c.u.fx.uot; for (let i = 0; i < 6 * this.it; i++) { const a = this.neoNgau(c); this.L_('khoi', a.w, [a.h.x * .25, TTG(.5, 1.1), a.h.z * .25], { w: TTG(.16, .28), lon: [.5, 1.7], l: TTG(.8, 1.3), mau: uot ? '#dfeaf0' : '#5a4a4c', mau2: uot ? '#ffffff' : '#b5a49c', cong: 0, op: uot ? .7 : .5, tre: i * .05, xoay: TTG(-.6, .6), giu: .2 }); } HX.no(c.noi('tam'), { n: 10, mau: ['#ff7a1c', '#ffb52a'], toc: 1, len: .6, co: .08, song: 900, roi: -.5 }); }
  L_(k, p, v, o) { this.S.hieu.L.h(k, [p.x, p.y, p.z], v, o); }
  bong(L, H, c, x, p, r, cao, t, dt, S) {
    const z = c.to * Math.min(1.25, c.diem.cao / 1.6), n = H.nhe ? 5 : 8, l = this.chon(c, x, 'l', n, .08, .97, a => Math.abs(a.x || 0) * 1.4 + (a.f < -.2 ? -.5 : 0) + (a.y > .8 ? .5 : 0)), M = this.manh(x, 'l', l.length, () => { const m = H._m('lua'); m.soi = .1; return m; }), px = 1 + .75 * ttM(x.xung), rut = x.tat ? 1 - ttM(x.ra * 1.25) : 1;
    l.forEach((a, i) => { this.cho(c, a); const m = M[i], u = (t * (1.05 + .25 * ttN(i)) + ttN(i + 9)) % 1, vao = ttM((x.vao == null ? 1 : x.vao) * 2 - a.y), nh = .55 + .45 * Math.sin(Math.min(1, u * 1.5) * 1.57) + .1 * Math.sin(t * 17 + i * 2), s = z * (a.f > .35 ? .62 : 1) * (.74 + .4 * ttN(i + 4)) * vao * rut * nh * (.75 + .25 * px);
      TTV.set(a.h.x * .55 + Math.sin(t * 5 + i) * .12, .95, a.h.z * .55 + Math.cos(t * 4.3 + i * 2) * .1); this.mieng1(m, a.w, TTV, s * .52, s * .62 * px, i * 1.9);
      // đầu lưỡi lửa đứt ra, bay lên rồi tắt
      if (u > .55 && !x.tat) { const e = (u - .55) / .45, y = s * (.42 + e * .8) * px; L.o(5, a.w.x + a.h.x * .12 + Math.sin(t * 6 + i) * .05, a.w.y + y + .12, a.w.z + a.h.z * .12, 0, Math.sin(t * 7 + i) * .3, 0, 0, .13 * s * (1 - e * .6), .24 * s * (1 - e * .5), e * .6, ttN(i), sM('#ff5a14'), sM('#ffc63a'), (1 - e) * .95, .5); } });
    L.o(0, p.x, p.y + cao * .45, p.z, 0, 0, 0, 0, r * 1.7, cao * .8, 0, 0, sM('#ff5a14'), sM('#ff9a3a'), (.13 + .03 * Math.sin(t * 9) + .22 * x.xung) * S, 1);
    x.n = (x.n || 0) + dt; if (x.n > .1 && !x.tat) { x.n = 0; const a = this.neoNgau(c); this.L_('quang', a.w, [a.h.x * .3 + TTG(-.2, .2), TTG(.9, 1.8), a.h.z * .3 + TTG(-.2, .2)], { w: TTG(.03, .06), l: TTG(.5, 1), mau: '#ff8a2a', mau2: '#fff0a8', cuon: TTG(-3, 3), tam: [p.x, 0, p.z] }); if (Math.random() < .16) H.khoi2([p.x, p.y + cao, p.z], 1, { r: .15, to: .36, op: .3, len: 1.1, mau: '#3b2b2b', mau2: '#8f7a72' }); }
  }

  // ================= ĐỘC: nhựa độc, bọt phồng trên da, nấm mọc theo số lớp =================
  vao_doc(c, x, l = this.lop(c)) { const H = this.S.hieu, d = c.noi('dinh'), z = c.to; x.namMoi = this.S.t; const roi = H._m('giot', '#7a22b8', 1.15); H._chay(210, (t, k) => { roi.x = d.x; roi.z = d.z; roi.y = d.y + .9 * (1 - k * k) + .1; roi.a = roi.c = .42 * z; roi.b = .5 * z * (1 + .4 * k); H._goc(roi, 0); }).then(() => { H._bo(roi); if (!c.song) return; this.toe(c, d, 9 + l * 3); this.quet(c, '#8f2fd0', .7, .8); c.nhun(.9, 90).then(() => c.nhun(1, 260, 'back')); }); }
  toe(c, d, n, k = 1) { const H = this.S.hieu; for (let i = 0; i < n * this.it; i++) { const a = i / n * 6.283 + TTG(-.2, .2), s = TTG(.9, 2) * k; H._h('giot', d.x + Math.cos(a) * .1, d.y - .05, d.z + Math.sin(a) * .1, Math.cos(a) * s, TTG(.6, 2), Math.sin(a) * s, TTG(.13, .24), i % 3 ? '#8a2fc4' : '#b8ff3e', { keo: 1, nay: 0, l: .7, sang: 1.15 }); } HX.no(d, { n: 14, mau: ['#c8ff5a', '#b45aff'], toc: 1.8, co: .1, song: 500, roi: 3 }); }
  nhip_doc(c, x) { const l = this.lop(c), H = this.S.hieu; x.pop = 1; for (let i = 0; i < (5 + l * 3) * this.it; i++) { const a = this.neoNgau(c); H._h('giot', a.w.x, a.w.y, a.w.z, a.h.x * 1.8, 1.1 + a.h.y, a.h.z * 1.8, TTG(.1, .2), i % 2 ? '#9a38d8' : '#b8ff3e', { keo: 1, nay: 0, l: .6, sang: 1.2, tre: i * .012 }); this.L_('bong', a.w, [a.h.x * .7, .6, a.h.z * .7], { w: TTG(.1, .2), lon: [.8, 1.7], l: .3, mau: '#a23ae8', mau2: '#d4ff6a', cong: .3, tre: i * .012 }); }
    for (let i = 0; i < l * 2; i++) this.L_('khoi', c.noi('dinh'), [TTG(-.5, .5), TTG(.3, .8), TTG(-.5, .5)], { w: TTG(.24, .36), lon: [.5, 1.5], l: .8, mau: '#5a1c86', mau2: '#a8e83a', cong: .1, op: .55, giu: .2 }); HX.den(c.noi('tam'), '#9aff3a', 4, 260); }
  ra_doc(c, x) { for (let i = 0; i < 9 * this.it; i++) { const a = this.neoNgau(c); this.L_('bong', a.w, [a.h.x * .25, TTG(.6, 1.3), a.h.z * .25], { w: TTG(.06, .13), lon: [.7, 1.3], l: TTG(.6, 1.1), mau: x.sach ? '#bff3ff' : '#a23ae8', mau2: x.sach ? '#ffffff' : '#d4ff6a', cong: .3, tre: i * .05, g: -.3 }); } }
  doc(L, H, c, x, p, r, cao, t, dt, S) {
    const lop = this.lop(c), z = c.to * Math.min(1.25, c.diem.cao / 1.6), rut = x.tat ? 1 - ttM(x.ra * 1.3) : 1, n = [0, 5, 8, 12][lop] * (H.nhe ? .6 : 1) | 0, l = this.chon(c, x, 'b', 12, .06, .95, a => Math.abs(a.x || 0) + (a.f < -.3 ? -.6 : 0));
    if (lop > 1 || x.k < 1) L.o(SK.vung, p.x, .046, p.z, 2, c.ph, 0, 0, r * (1 + .22 * lop) * x.k, r * (.95 + .2 * lop) * x.k, .2, .55, sM('#5a1a88'), sM('#a8f03a'), S * .8 * rut, .15);
    // bọt phồng lên ngay trên da rồi vỡ
    for (let i = 0; i < n && !x.tat; i++) { const a = this.cho(c, l[i % l.length]), v = t * (.55 + .3 * ttN(i)) + ttN(i + 5) + (x.lech || 0), u = v % 1, s = z * (.085 + .06 * ttN(i + 2) + .012 * lop) * (a.f > .35 ? .75 : 1) * Math.pow(Math.min(1, u / .78), .6) * (u > .78 ? 1 + .18 * Math.sin((u - .78) * 60) : 1); const R = (x.vo || (x.vo = {})); if ((v | 0) !== R[i]) { if (R[i] != null) for (let j = 0; j < 3; j++) this.L_('giot', a.w, [a.h.x + TTG(-.6, .6), TTG(.5, 1.3), a.h.z + TTG(-.6, .6)], { w: .035, h: .06, g: 6, l: .35, mau: '#a8f03a', mau2: '#f2ffd0', cong: .2, keo: 1 }); R[i] = v | 0; }
      L.o(SK.bong, a.w.x + a.h.x * s * .75, a.w.y + a.h.y * s * .75, a.w.z + a.h.z * s * .75, 0, 0, 0, 0, s, s, 0, ttN(i), sM(i % 3 === 1 ? '#8fd81c' : '#9a2ee6'), sM('#f0ffd0'), .95 * x.k, .12); }
    if (x.pop) { x.pop = 0; x.lech = (x.lech || 0) + .37; }
    // mỗi lớp một cây nấm
    const nn = this.chon(c, x, 'n', 3, .5, 1, a => a.n.y * 1.1 + Math.abs(a.x || 0) * 1.1 + (a.f > .5 ? -1 : 0)), M = this.manh(x, 'n', 3, () => H._m('nam')); nn.forEach((a, i) => { this.cho(c, a); const m = M[i], co = i < lop && !x.tat; x.nam = x.nam || [0, 0, 0]; x.nam[i] += ((co ? 1 : 0) - x.nam[i]) * Math.min(1, dt * (co ? 7 : 4)); const q = x.nam[i], b = 1 + .1 * Math.sin(t * 2.6 + i * 2) + .35 * Math.sin(x.xung * 12) * x.xung, s = .46 * z * (1 - .1 * i) * q * (1 + .4 * Math.sin(q * 3.14)); TTV.set(a.h.x * .6 + Math.sin(t * 1.4 + i) * .07, .8 + a.h.y * .4, a.h.z * .6); this.mieng1(m, a.w, TTV, s / Math.sqrt(b), s * b, i * 2); });
    x.n = (x.n || 0) + dt; if (x.n > .3 / lop + .06 && !x.tat) { x.n = 0; const a = this.neoNgau(c); this.L_('giot', a.w, [a.h.x * .15, -.1, a.h.z * .15], { w: .045 * z, h: .09 * z, g: 5, l: .7, mau: '#8a2fd0', mau2: '#d4ff8a', cong: .1 }); if (lop > 2) this.L_('khoi', p.clone().setY(p.y + .15), [TTG(-.5, .5), TTG(.25, .6), TTG(-.5, .5)], { w: TTG(.2, .34), lon: [.5, 1.5], l: 1.2, mau: '#4a1670', mau2: '#9ad83a', cong: .05, op: .38, giu: .2 }); }
  }

  // ================= TÊ: điện nhảy giữa các khớp theo cơn, tia đâm ra khỏi da =================
  vao_te(c) { const d = c.noi('dinh'), p = c.g.position; HX.set([d.x + .5, d.y + 3.6, d.z - .3], [d.x, d.y - .1, d.z], { ms: 300, mau: '#ffd83a', to: 1.25, nhanh: 3 }); HX.no(d, { n: 24, mau: ['#fff6b0', '#ffd21c', '#ffffff'], toc: 4.2, co: .12, song: 380, oi: 'vet', keo: .1 }); HX.den(d, '#ffe45a', 9, 240); this.quet(c, '#ffe23a', .45, 1.3); H_loe(c, .35); }
  nhip_te(c, x) { const p = c.noi('tam'); for (let i = 0; i < 3; i++) { const a = this.neoNgau(c), g = i * 2.1 + c.ph, r = c.diem.beo * c.to * 1.7; HX.set(a.w, [c.g.position.x + Math.cos(g) * r, .05, c.g.position.z + Math.sin(g) * r], { ms: 260 + i * 60, mau: '#ffc81c', to: .45, nhanh: 2 }); } HX.no(p, { n: 20, mau: ['#fff6b0', '#ffd21c'], toc: 3.4, co: .1, song: 340, oi: 'vet', keo: .1 }); HX.den(p, '#ffe45a', 7, 220); }
  ra_te(c, x) { const p = c.g.position, r = c.diem.beo * c.to; for (let i = 0; i < 4 * this.it; i++) { const g = i * 1.57 + c.ph; HX.set([p.x + Math.cos(g) * r * .8, .3, p.z + Math.sin(g) * r * .8], [p.x + Math.cos(g) * r * 2, .04, p.z + Math.sin(g) * r * 2], { ms: 240, mau: '#ffe98a', to: .35, nhanh: 0 }); } }
  tiaDien(L, A, B, w, op, seed) { let q = A; for (let i = 1; i <= 5; i++) { const k = i / 5, e = i < 5 ? .2 * Math.sin(k * 3.14) * A.distanceTo(B) : 0, x = A.x + (B.x - A.x) * k + (ttN(seed + i) - .5) * e * 2.2, y = A.y + (B.y - A.y) * k + (ttN(seed + i + 31) - .5) * e * 2.2 + e * .5, z = A.z + (B.z - A.z) * k + (ttN(seed + i + 67) - .5) * e * 2.2, dx = x - q.x, dy = y - q.y, dz = z - q.z, m = Math.hypot(dx, dy, dz) || 1e-3; L.o(9, (x + q.x) / 2, (y + q.y) / 2, (z + q.z) / 2, 1, dx / m, dy / m, dz / m, w, m * .58, i === 5 ? 1 : 0, 0, sM('#ffd414'), sM('#ffffff'), op, .6); q = { x, y, z }; } }
  te(L, H, c, x, p, r, cao, t, dt, S) {
    const z = c.to * Math.min(1.25, c.diem.cao / 1.6), con = x.tat ? 0 : Math.max(.3, this.giat(t + c.ph), x.xung), n = Math.floor(t * 13), ym = this.mepMat(c) / c.diem.cao, l = this.neo(c).filter(a => a.f > -.3 && !(a.f > .2 && Math.abs(a.y - ym) < .13)); if (!l.length) return;
    if (con > .05) for (let j = 0; j < (con < .35 || (c.ttSoDinh || 0) > 2 ? 1 : H.nhe ? 2 : 4); j++) { const i1 = ttN(n * .31 + j * 7 + c.ph) * l.length | 0, a = this.cho(c, l[i1]); let b = null, d0 = 0; for (let q = 0; q < 5; q++) { const e = this.cho(c, l[ttN(n * .17 + j * 3 + q + c.ph) * l.length | 0]), d = e.w.distanceTo(a.w); if (e !== a && (!b || Math.abs(d - .6 * z) < Math.abs(d0 - .6 * z))) { b = e; d0 = d; } } if (!b) continue;
      const A = TTV.copy(a.w).addScaledVector(a.h, .06 * z), B = TTU.copy(b.w).addScaledVector(b.h, .06 * z); this.tiaDien(L, A.clone(), B.clone(), .17 * z, Math.min(1, con * 1.6), n * 3 + j * 17); L.o(4, A.x, A.y, A.z, 0, n, 0, 0, .28 * z, .28 * z, 0, 0, sM('#ffe23a'), sM('#ffffff'), con, .9); L.o(4, B.x, B.y, B.z, 0, n * 2, 0, 0, .15 * z, .15 * z, 0, 0, sM('#ffe23a'), sM('#ffffff'), con, .9); }
    // tia đất nặn gãy khúc đâm ra khỏi người, mỗi nhịp một chỗ khác
    const M = this.manh(x, 's', 4, () => H._m('set', '#ffffff', 1.25)), v = l.filter(a => Math.abs(a.x || 0) > c.diem.beo * .35 || a.y > .75), vv = v.length ? v : l; M.forEach((m, i) => { const nn = Math.floor(t * 6.5 + i * .25), f = (t * 6.5 + i * .25) % 1, a = this.cho(c, vv[ttN(nn * .73 + i * 5 + c.ph) * vv.length | 0]), s = (con < .35 ? .5 : con) * z * ((c.ttSoDinh || 0) > 2 ? .14 : .21) * (f < .3 ? f / .3 * 1.15 : 1 - ttM((f - .6) / .4)); TTV.set(a.h.x, a.h.y + .45, a.h.z); this.mieng1(m, TTU.copy(a.w).addScaledVector(a.h, -.02).clone(), TTV, s * 1.15, s, 0); m.q.multiply(TTQ2.setFromAxisAngle(TTY, i * 1.57)); });
    x.n = (x.n || 0) + dt; if (x.n > .07 && con > .3) { x.n = 0; const a = this.neoNgau(c); this.L_('tia', a.w, [a.h.x * 2.4, TTG(.4, 2), a.h.z * 2.4], { w: .022, h: .12, keo: 1, g: 6, l: .28, mau: '#ffe23a', mau2: '#ffffff' }); }
  }

  // ================= HỒI: mầm lá mọc trên người, giọt nhựa sống dâng lên =================
  vao_hoi(c) { this.xoan(c, '#c8ff9a', '#3fc46a', { rong: .1, vong: 1.5, ms: 640 }); HX.lapLanh(c.noi('tam'), { n: 12, r: .6, mau: ['#e8ffd0', '#8cf0a0', '#fff3b8'] }); this.quet(c, '#7dff8a', .8, .8); this.S.hieu._hatNem('la', ttA_(c.noi('chan')).map((v, i) => i === 1 ? .2 : v), HI_MAU.la, 6 * this.it | 0, 1.4, 3, .2, { g: 3, can: 1.6, l: 1 }); }
  ra_hoi(c, x) { const H = this.S.hieu; for (const q of (x.n_m || { l: [] }).l) { const a = this.cho(c, q); H._h('la', a.w.x, a.w.y + .08, a.w.z, a.h.x * .7, .5, a.h.z * .7, .2, ['#c9a74a', '#9db84a', '#d8c25a'][a.y * 9 % 3 | 0], { g: 1.7, can: 1.8, l: 1.2, xoay: TTG(-5, 5) }); } }
  hoi(L, H, c, x, p, r, cao, t, dt, S) {
    const z = c.to * Math.min(1.25, c.diem.cao / 1.6), l = this.chon(c, x, 'm', H.nhe ? 4 : 6, .2, 1, a => a.n.y * .7 + Math.abs(a.x || 0) * 1.2 + (a.f > .5 ? -.8 : 0)), M = this.manh(x, 'm', l.length, () => H._m('mam')), rut = x.tat ? 1 - ttM(x.ra * 2.2) : 1;
    l.forEach((a, i) => { this.cho(c, a); const vao = hiBat(((x.vao == null ? 1 : x.vao) * 1.7 - i * .1)), b = 1 + .08 * Math.sin(t * 2.2 + i * 1.3) + .7 * Math.sin(ttM(x.xung) * 3.14), s = .44 * z * (.8 + .4 * ttN(i)) * Math.max(0, vao) * rut; TTV.set(a.h.x * .6 + .1 * Math.sin(t * 1.6 + i), .85 + .3 * a.h.y, a.h.z * .6); this.mieng1(M[i], a.w, TTV, s * b, s * b, i * 2.1 + .3 * Math.sin(t * 1.1 + i)); if (x.xung > .05) L.o(4, a.w.x, a.w.y + s * .6, a.w.z, 0, t * 2, 0, 0, .3 * z * x.xung, .3 * z * x.xung, 0, 0, sM('#8cf07a'), sM('#ffffff'), x.xung, .85); });
    // giọt sáng rời đất, vòng quanh người rồi nhập vào thân
    for (let i = 0; i < 5; i++) { const u = (t * .36 + i / 5) % 1, g = i * 1.257 + u * 4.2 + c.ph, q = r * (1.18 - .75 * ttM((u - .55) / .45)), s = Math.sin(u * 3.14) * x.k, y = p.y + .08 + u * cao * .85; L.o(10, p.x + Math.cos(g) * q, y, p.z + Math.sin(g) * q, 0, 0, 0, 0, .065 * z * s, .1 * z * s, 0, 0, sM('#4fd66a'), sM('#f6ffd8'), S, .25); L.o(0, p.x + Math.cos(g) * q, y, p.z + Math.sin(g) * q, 0, 0, 0, 0, .17 * z * s, .17 * z * s, 0, 0, sM('#6cf08a'), sM('#ffffff'), .5 * S, 1); }
  }
  // ================= 13 trạng thái còn lại: mỗi thứ một vật đất nặn riêng, bám theo thân =================
  // con đang ra chiêu thì đồ che chắn thu nhỏ lại cho thấy động tác
  nhuong(c, x) { const d = c.dangDanh ? 1 : 0; x.nh = (x.nh || 0) + (d - (x.nh || 0)) * .16; return 1 - .55 * x.nh; }
  cz(c) { return c.to * Math.min(1.25, c.diem.cao / 1.6); }
  // đặt miếng m tại (x,y,z), quay mặt theo hướng g (rad quanh trục đứng), nghiêng n quanh trục nhìn, cỡ s
  datM(m, x, y, z, g, n, s, sy = s) { m.x = x; m.y = y; m.z = z; m.q.setFromAxisAngle(TTY, g); if (n) m.q.multiply(TTQ1.setFromAxisAngle(TTV.set(0, 0, 1), n)); m.a = m.c = Math.max(0, s); m.b = Math.max(0, sy); }
  vr(x) { return x.tat ? 1 - ttM(x.ra * 1.8) : hiBat(Math.min(1, (x.vao == null ? 1 : x.vao) * 1.5)); }
  // hết trạng thái: các miếng rời ra rơi xuống theo trọng lực
  roiRa(c, x, kinds, g = 7) { const H = this.S.hieu, p = c.g.position; for (const k of kinds) for (const m of ((x.K || {})[k] || { l: [] }).l) if (m.a > .02) { H._h(m.kieu || 'vien', m.x, m.y, m.z, (m.x - p.x) * 2.2, TTG(1, 2.4), (m.z - p.z) * 2.2, m.a * .9, m.hex || null, { g, l: .75, xoay: TTG(-7, 7) }); m.a = m.b = m.c = 0; } }
  mk(k, n, mau, s) { const H = this.S.hieu; return () => { const m = H._m(k, mau || '#ffffff', s || 1); m.kieu = k; m.hex = mau; m.a = m.b = m.c = 0; return m; }; }
  tung(c, k, n, mau, v = 2.2) { const H = this.S.hieu, p = c.noi('tam'), r = c.diem.beo * c.to; for (let i = 0; i < n * this.it; i++) { const a = i / n * 6.283 + TTG(-.2, .2); H._h(k, p.x + Math.cos(a) * r * .7, p.y + TTG(-.2, .3), p.z + Math.sin(a) * r * .7, Math.cos(a) * v, TTG(1.4, 3), Math.sin(a) * v, TTG(.14, .26), Array.isArray(mau) ? mau[i % mau.length] : mau, { g: 7, l: .7, xoay: TTG(-8, 8) }); } }

  // ƯỚT: giọt nước bám da lăn xuống, chân đứng vũng nước
  vao_uot(c) { this.tung(c, 'giot', 16, ['#4aa8ec', '#c8f0ff', '#2a78c8'], 2.8); this.quet(c, '#5ac0ff', .6, .8); c.nhun(.92, 80).then(() => c.nhun(1, 240, 'back')); }
  ra_uot(c, x) { this.roiRa(c, x, ['g']); }
  uot(L, H, c, x, p, r, cao, t, dt, S) { const z = this.cz(c), n = H.nhe ? 5 : 9, l = this.chon(c, x, 'g', n, .45, 1, a => Math.abs(a.x || 0) - a.f * .2), M = this.manh(x, 'g', n, this.mk('giot', n, '#5cb8f2', 1.15)), s0 = this.vr(x); L.o(SK.vung, p.x, .046, p.z, 2, c.ph, 0, 0, r * 1.5 * s0, r * 1.35 * s0, .14, .19, sM('#2a7ac8'), sM('#bfeaff'), S * .8, .1);
    l.forEach((a, i) => { this.cho(c, a); const u = (t * (.3 + .2 * ttN(i)) + ttN(i + 7)) % 1, lan = u < .45 ? 0 : (u - .45) / .55, y = a.w.y - lan * lan * (a.w.y - p.y) * .95, ra = 1 + .18 * lan, s = z * (.17 + .07 * ttN(i + 3)) * s0 * Math.min(1, u * 5); this.datM(M[i], p.x + (a.w.x - p.x) * ra + a.h.x * .05, y, p.z + (a.w.z - p.z) * ra + a.h.z * .05, 0, 0, s * (1 - .25 * lan), s * (1 + .7 * lan)); if (u > .97 && !x.tat && Math.random() < .4) H._h('giot', M[i].x, .08, M[i].z, TTG(-1, 1), 1.4, TTG(-1, 1), .08, '#bfeaff', { l: .3, g: 9 }); }); }

  // NGỦ GẬT: chữ Z đất bay lên to dần, bong bóng mũi phập phồng
  vao_ngu(c) { c.nhun(.84, 260, 'io').then(() => c.nhun(1, 420, 'io')); }
  ra_ngu(c, x) { const m = c.noi('mieng'); this.tung(c, 'vien', 6, ['#cfe6ff', '#8ab8ff'], 1.2); H_loe(c, .2); this.roiRa(c, x, ['z', 'b'], 3); }
  ngu(L, H, c, x, p, r, cao, t, dt, S) { if (!x.tat) c.nhamT = Math.max(c.nhamT, 120); const z = this.cz(c), s0 = this.vr(x), g = this.huongCam(p), d = c.noi('dinh'), cY = Math.cos(g), sY = Math.sin(g), M = this.manh(x, 'z', 3, this.mk('chuz', 3, '#8fb4ff', 1.15)), B = this.manh(x, 'b', 1, this.mk('vien', 1, '#bfe2ff', 1.2));
    M.forEach((m, i) => { const k = (t * .3 + i / 3) % 1, q = .25 + k * .55 + .1 * Math.sin(t * 2 + i * 2), s = z * (.2 + .34 * k) * Math.min(1, Math.sin(k * 3.14) * 1.8) * s0; this.datM(m, d.x + q * cY, d.y - .05 + k * .85, d.z - q * sY, g, .2 * Math.sin(t * 1.8 + i), s); });
    const m = c.noi('mieng'), b = z * (.12 + .16 * (.5 + .5 * Math.sin(t * 1.9 + c.ph))) * s0, yw = c.yaw * RAD; this.datM(B[0], m.x + Math.sin(yw) * (.06 + b * .5), m.y + .08, m.z + Math.cos(yw) * (.06 + b * .5), 0, 0, b); }

  // CHẬM: ốc sên bò trên đầu, chân dính bùn đặc
  vao_cham(c) { this.tung(c, 'bun', 10, ['#8a62b0', '#b89ad0', '#5f4080'], 1.4); c.nhun(.86, 200).then(() => c.nhun(1, 420, 'io')); }
  ra_cham(c, x) { this.roiRa(c, x, ['o', 'b']); }
  cham(L, H, c, x, p, r, cao, t, dt, S) { const z = this.cz(c), s0 = this.vr(x), d = c.noi('dinh'), O = this.manh(x, 'o', 1, this.mk('ocsen')), B = this.manh(x, 'b', 7, this.mk('khoi', 7, '#8a62b0')), g0 = this.huongCam(p), a = .5 * Math.sin(t * .32 + c.ph); this.datM(O[0], p.x + Math.sin(g0 + a) * r * .9, p.y + cao * .66 + .05 * Math.sin(t * .5), p.z + Math.cos(g0 + a) * r * .9, g0 + (Math.cos(t * .32 + c.ph) > 0 ? 1.1 : -1.1), .12, .62 * z * s0, .62 * z * s0 * (1 + .07 * Math.sin(t * 2.4)));
    B.forEach((m, i) => { const g = i * .898 + c.ph, R = r * (.86 + .22 * ttN(i)), s = z * (.3 + .14 * ttN(i + 4)) * s0; this.datM(m, p.x + Math.cos(g) * R, p.y + .07 + .03 * Math.sin(t * 1.3 + i), p.z + Math.sin(g) * R, g, 0, s, s * (.5 + .08 * Math.sin(t * 1.5 + i * 2))); }); }

  // NỨT GIÁP: mảnh vỏ bong khỏi thân, kênh lên rồi sập lại, rơi vụn

  // CAY MẮT: quanh mắt và đỉnh đầu đỏ bừng, mắt nhắm tịt từng cơn, nước mắt đất phọt hai bên (không có quả ớt)
  vao_cay(c) { this.tung(c, 'vien', 12, ['#e8402a', '#ff9a3a', '#ffd24a'], 2.2); this.quet(c, '#ff4a2a', .6, .9); }
  ra_cay(c) { const H = this.S.hieu, m = c.noi('dinh'); H.khoi2([m.x, m.y - .1, m.z], 3, { r: .25, to: .5, op: .55, len: 1.1, mau: '#ffb0a0', mau2: '#ffffff' }); }
  cay(L, H, c, x, p, r, cao, t, dt, S) {
    const z = this.cz(c), s0 = this.vr(x), E = this.haiMat(c), a = c.yaw * RAD, sa = Math.sin(a), ca = Math.cos(a), n = 3, M = this.manh(x, 'g', 2 * n, this.mk('giot', 2 * n, '#6cc4ff', 1.15)); if (!x.tat && (t + c.ph) % 1.5 < .95) c.nhamT = Math.max(c.nhamT, 90);
    // nước mắt ứa ra ở mi dưới, lăn theo má rồi rơi; mọi vị trí tính từ khớp mắt nên nhìn từ sau lưng thì khuất
    for (let e = 0; e < 2; e++) { let q; if (E[e]) q = TTU.copy(E[e].p).applyMatrix4(c.B[E[e].b].matrixWorld); else { const m = c.noi('mieng'), l = (e ? 1 : -1) * .2 * z; q = TTU.set(m.x + ca * l, m.y + .24 * z, m.z - sa * l); } const X = q.x, Y = q.y, Z = q.z;
      for (let i = 0; i < n; i++) { const u = (t * .85 + i / n + e * .17) % 1, k = Math.min(1, u / .3), d = u < .3 ? 0 : (u - .3) / .7, s = .17 * z * s0 * k * (1 - .35 * d); this.datM(M[e * n + i], X + sa * (.03 + .1 * d) * z, Y + .03 * z - d * d * .62 * z, Z + ca * (.03 + .1 * d) * z, a, 0, s, s * (1.1 + .5 * d)); }
      if (!x.tat) { x.n = (x.n || 0) + dt; if (x.n > .34) { x.n = 0; const l = e ? 1 : -1; H._h('giot', X, Y + .06 * z, Z, l * ca * 1.3 + sa * .5, TTG(1, 1.5), -l * sa * 1.3 + ca * .5, .15 * z, '#6cc4ff', { keo: 1, nay: 0, g: 7, l: .5, sang: 1.1 }); } } }
  }

  // NGHẸN: xương cá mắc ngang miệng, cổ phình lên xẹp xuống

  // HĂNG: mũi tên đất đỏ vàng xông lên quanh người, mũi phì khói
  vao_hang(c) { this.tung(c, 'mui', 5, null, 1.6); this.quet(c, '#ff5a2a', .6, 1); c.nhun(1.14, 110).then(() => c.nhun(1, 260, 'back')); }
  ra_hang(c, x) { this.roiRa(c, x, ['m'], 4); }
  hang(L, H, c, x, p, r, cao, t, dt, S) { const z = this.cz(c), n = H.nhe ? 4 : 5, s0 = this.vr(x), g = this.huongCam(p), M = this.manh(x, 'm', n, this.mk('mui')); M.forEach((m, i) => { const k = (t * .62 + i / n) % 1, a = g + i / n * 6.283, s = .44 * z * Math.min(1, Math.sin(k * 3.14) * 1.7) * s0; this.datM(m, p.x + Math.sin(a) * r * 1.16, p.y + .15 + cao * .98 * k * (2 - k) / 1, p.z + Math.cos(a) * r * 1.16, a, 0, s, s * (1 + .25 * (1 - k))); }); if (!c.dangDanh) c.lat.scale.setScalar(c.to * (1 + .03 * Math.max(0, Math.sin(t * 8)) + .02 * x.k));
    x.n = (x.n || 0) + dt; if (x.n > .7 && !x.tat) { x.n = 0; const m = c.noi('mieng'), y = c.yaw * RAD, cY = Math.cos(y), sY = Math.sin(y); for (const s of [-1, 1]) H._h('khoi', m.x, m.y + .1, m.z, s * cY * 1.5, .3, -s * sY * 1.5, .17 * z, '#fff0e0', { g: -.6, can: 2.5, lon: 1.4, l: .5, nay: 0 }); } }

  // LỘNG GIÓ: đôi cánh gió đất vỗ sau lưng, lá cuốn vòng
  vao_nhanh(c) { this.tung(c, 'la', 8, ['#36c9ae', '#dcfff6', '#8fca5c'], 2.4); this.quet(c, '#4affd8', .5, .8); }
  ra_nhanh(c, x) { this.roiRa(c, x, ['c', 'l'], 2); }
  nhanh(L, H, c, x, p, r, cao, t, dt, S) { const z = this.cz(c), s0 = this.vr(x), yw = c.yaw * RAD, M = this.manh(x, 'c', 2, this.mk('canhg', 2, null, 1.05)), LA = this.manh(x, 'l', 4, this.mk('la', 4, '#8ff0d8', 1.05)), T = c.noi('tam'), v = .5 * Math.sin(t * 15) + .15; M.forEach((m, i) => { const s = i ? -1 : 1, gc = yw, g = gc + (i ? Math.PI : 0) + s * .25, Rv = this.vong(c, x, p); this.datM(m, p.x - Math.sin(gc) * Rv * .25 + Math.cos(gc) * s * Rv * .72, T.y + cao * .08, p.z - Math.cos(gc) * Rv * .25 - Math.sin(gc) * s * Rv * .72, g, v, .8 * z * s0); });
    LA.forEach((m, i) => { const a = t * 5.4 + i * 1.57, y = p.y + cao * (.18 + .2 * i); this.datM(m, p.x + Math.cos(a) * r * 1.2, y, p.z + Math.sin(a) * r * 1.2, -a - 1.57, .5, .26 * z * s0); }); }

  // CHẮN ĐÒN: ba tấm khiên đất bông hồng tâm xoay hộ vệ

  // NÉ: người lắc lư né qua né lại, hai vệt đất cong vút hai bên
  vao_ne(c) { const p = c.g.position; this.S.hieu.bui([p.x, 0, p.z], 6); this.quet(c, '#52eeff', .4, .8); }
  ra_ne(c, x) { const p = c.g.position; this.roiRa(c, x, ['v'], 2); this.S.hieu.bui([p.x, 0, p.z], 7); }
  ne(L, H, c, x, p, r, cao, t, dt, S) { const z = this.cz(c), s0 = this.vr(x), g = c.yaw * RAD, cY = Math.cos(g), sY = Math.sin(g), f = Math.sin(t * 5.2 + c.ph), M = this.manh(x, 'v', 4, this.mk('vet', 4, '#58d6e8', 1.05)); M.forEach((m, i) => { const s = i % 2 ? 1 : -1, k = Math.max(0, -f * s), q = r * (1.08 + .28 * (1 - k) + .2 * (i >> 1)); this.datM(m, p.x + s * q * cY, p.y + cao * (.5 - .1 * (i >> 1)), p.z - s * q * sY, g, s > 0 ? 0 : 3.1416, (.62 - .18 * (i >> 1)) * z * s0 * ttM(k * 1.4)); }); if (!c.dangDanh && !c.dangHat) { const th = c.k.than == null ? null : c.B[c.k.than].rotation; if (th) th.z += f * .12 * s0; } }

  // DỘI ĐÒN: gai đất mọc tua tủa khắp người
  vao_gai(c) { this.S.cam.rung(.03); c.nhun(.9, 80).then(() => c.nhun(1, 240, 'back')); }
  ra_gai(c, x) { this.roiRa(c, x, ['g']); }
  gai(L, H, c, x, p, r, cao, t, dt, S) { const z = this.cz(c), n = H.nhe ? 7 : 12, s0 = this.vr(x), l = this.chon(c, x, 'g', n, .1, 1, a => (a.y > .82 ? -.7 : 0) + (a.f > .6 ? -.8 : 0) + Math.abs(a.x || 0) * .3), M = this.manh(x, 'g', n, this.mk('gai', n, '#f0b23a', 1.05)); l.forEach((a, i) => { this.cho(c, a); const s = z * (.42 + .14 * ttN(i)) * s0 * (1 + .1 * Math.sin(t * 3 + i * 1.3) + .5 * x.xung); this.mieng1(M[i], a.w, a.h, s, s * 1.15, i); }); }

  // KHOÁ CHIÊU: xích đất quấn ngang người, ổ khoá treo trước ngực
  vao_khoa(c) { this.S.cam.rung(.03); this.tung(c, 'mxich', 5, null, 1.4); c.nhun(.9, 90).then(() => c.nhun(1, 220, 'back')); }
  ra_khoa(c, x) { this.roiRa(c, x, ['x', 'k']); }
  khoa(L, H, c, x, p, r, cao, t, dt, S) { const z = this.cz(c), tm = this.tranMat(c) * c.to, ko = Math.min(.6 * z, tm * .8), s0 = this.vr(x), g = c.yaw * RAD, R = this.vong(c, x, p) * 1.12 * (1 + .5 * (1 - Math.min(1, s0))), n = Math.max(9, Math.min(16, Math.round(R * 6.283 / (.3 * z)))), M = this.manh(x, 'x', n, this.mk('mxich')), K = this.manh(x, 'k', 1, this.mk('khoac')); M.forEach((m, i) => { const a = i / n * 6.283 + t * .25; this.datM(m, p.x + Math.sin(a) * R, p.y + Math.min(cao * .42, this.tranMat(c) * c.to - .16 * z) + .1 * cao * Math.sin(a - g + .6) * .6, p.z + Math.cos(a) * R, a, 0, .36 * z * s0); if (i % 2) m.q.multiply(TTQ1.setFromAxisAngle(TTV.set(1, 0, 0), 1.57)); }); this.datM(K[0], p.x + Math.sin(g) * (R + .08), p.y + Math.min(cao * .36, Math.max(.45 * ko, tm - .62 * ko)), p.z + Math.cos(g) * (R + .08), g, .16 * Math.sin(t * 2.2), ko * s0); }

  // HẸN NỔ: quả bom than đeo trên vai, ngòi cháy, sắp nổ thì phồng nhanh
  vao_hen(c) { this.tung(c, 'than', 5, null, 1.6); }
  ra_hen(c, x) { this.roiRa(c, x, ['b']); }
  hen(L, H, c, x, p, r, cao, t, dt, S) { const z = this.cz(c), con = Math.max(1, c.u.fx.hen || 1), nh = con > 1 ? 4 : 11, pul = Math.pow(.5 + .5 * Math.sin(t * nh), 2), s0 = this.vr(x), g = this.huongCam(p), B = this.manh(x, 'b', 1, this.mk('bom')), F = this.manh(x, 'f', 1, () => { const m = H._m('lua'); m.soi = .1; return m; }), s = ((c.ttSoDinh || 0) > 2 ? .6 : .78) * z * s0 * (1 + .16 * pul), X = p.x, Y = p.y + cao + .42 * s + .05 * Math.sin(t * 3) * z, Z = p.z; // bom nằm thẳng trên đỉnh đầu
    this.datM(B[0], X, Y, Z, g, .12 * Math.sin(t * 3), s); this.datM(F[0], X + .15 * s * Math.cos(g), Y + .68 * s, Z - .15 * s * Math.sin(g), g, .2 * Math.sin(t * 9), .24 * z * s0, .3 * z * s0 * (1 + .25 * Math.sin(t * 21)));
    L.o(SK.quang, X, Y, Z, 0, 0, 0, 0, .6 * z, .6 * z, 0, 0, sM('#ff5a14'), sM('#ffd94a'), .7 * pul, 1); x.n = (x.n || 0) + dt; if (x.n > .11 && !x.tat) { x.n = 0; H._h('vien', X, Y + .7 * s, Z, TTG(-1, 1), 1.5, TTG(-1, 1), .05, '#ffb52a', { l: .4, g: 6, sang: 1.3 }); } }

  // hồi máu tức thì: hoa lá dưới đất cuộn lên, nhập vào ngực, dải sáng quét từ chân tới đầu, hoa nở
  hoiMau(c, mau, nhoe = 0) {
    const H = this.S.hieu, x = (this.m.get(c) || {}).hoi, z = c.to * Math.min(1.3, c.diem.cao / 1.6), p = c.g.position, r = c.diem.beo * c.to, cao = c.diem.cao * c.to, k0 = nhoe ? .6 : 1; if (x) x.xung = 1;
    this.quet(c, '#7dff8a', .95, 1.25 * k0); this.xoan(c, '#d8ffb0', '#3fc46a', { rong: .15, vong: 1.8, ms: 700 }); this.xoan(c, '#fff3b8', '#e8c23a', { rong: .08, vong: 1.8, ms: 700, goc: 3.14 }); if (!nhoe) HX.cot([p.x, p.y, p.z], { r: r * 1.1, cao: cao * 1.7, mau: '#8cf0a0', ms: 950, a: .26 }); HX.den(c.noi('tam'), '#8cff9a', 5, 620);
    const n = (nhoe ? 7 : 13) * this.it | 0, M = Array.from({ length: n }, (_, i) => [H._m(i % 3 === 2 ? 'sen' : 'la', i % 3 === 2 ? ['#ffb8d0', '#fff3d0'][i & 1] : i % 4 === 1 && mau ? mau : HI_MAU.la[i % 4], 1.15), i / n * 6.283 + TTG(-.2, .2), i / n * 260, TTG(.8, 1.15)]), d = H.doi;
    H._chay(1050, t => { const q = c.noi('tam'); for (const [m, g, tre, s] of M) { const k = (t - tre) / 760; if (k <= 0 || k >= 1) { m.a = m.b = 0; continue; } const a = g + k * 5.2, hut = ttM((k - .62) / .38), R = r * (1.65 - .35 * k) * (1 - hut * .9), e = s * z * .46 * Math.min(1, k * 6) * (1 - hut * .8); m.x = p.x + Math.cos(a) * R; m.z = p.z + Math.sin(a) * R; m.y = p.y + .06 + (cao * 1.05 * ttM(k * 1.25)) * (1 - hut) + (q.y - p.y) * hut; H._goc(m, a * 1.3, .9 + Math.sin(t * .012 + g) * .5, t * .006 + g); m.a = m.c = e; m.b = e; } }).then(() => H._bo(M.map(m => m[0])));
    wait(620).then(() => { if (d !== H.doi || !c.song) return; const q = c.noi('dinh'); HX.lapLanh(q, { n: (nhoe ? 10 : 20), r: .65, mau: ['#ffffff', '#c8ffb0', '#fff3b8', '#8cf0a0'], co: .24 }); HX.no(c.noi('tam'), { n: nhoe ? 10 : 20, mau: ['#c8ffb0', '#8cf0a0', '#fff3b8'], toc: 2.2, len: .7, co: .13, song: 760, roi: -.6 }); this.hoaNo(c, nhoe ? 2 : 4); c.nhun(1.07, 120).then(() => c.nhun(1, 260, 'back')); });
  }
  hoaNo(c, n) { const H = this.S.hieu, l = this.neo(c).filter(a => a.f < .55 && a.y > .25).sort((a, b) => ttN(a.y * 97 + this.S.t) - ttN(b.y * 97 + this.S.t)).slice(0, n), z = c.to, M = []; l.forEach((a, i) => { for (let j = 0; j < 5; j++) M.push([H._m('sen', i % 2 ? '#fff6d8' : '#ffb0cc', 1.55), a, j / 5 * 6.283, i * 70]); });
    H._chay(1150, t => { for (const [m, a, g, tre] of M) { this.cho(c, a); const k = (t - tre) / 260, e = Math.max(0, hiBat(k)) * hiTeo((t - 820) / 300), nga = .25 + .85 * ttM(k * .8); TTV.copy(a.h); TTQ1.setFromUnitVectors(TTY, TTV.normalize()); TTQ2.setFromAxisAngle(TTY, g); m.q.copy(TTQ1).multiply(TTQ2).multiply(new THREE.Quaternion().setFromAxisAngle(HI_X, nga)); m.x = a.w.x; m.y = a.w.y; m.z = a.w.z; m.a = m.c = .36 * z * e; m.b = .3 * z * e; } }).then(() => H._bo(M.map(m => m[0]))); }
  nhip_hoi(c) { this.hoiMau(c, null, 1); }

  // ================= KHIÊN: vảy ghép thành bầu; trúng đòn thì gợn từ chỗ bị đánh, mất mảnh theo lượng còn =================
  vao_khien(c, x) { const s = this.kho(c); s.ghep = 0; s.vo = s.tan = 0; s.song = 0; s.max = Math.max(1, c.u.shield || 1); const p = c.noi('tam'), m = this.mauKhien(c); HX.vong([p.x, .1, p.z], { r: c.diem.beo * c.to * 2, mau: m, ms: 420, a: .7, n: [0, 1, 0] }); HX.lapLanh(p, { n: 14, r: .9, mau: ['#ffffff', m], co: .2 }); HX.den(p, m, 5, 380); }
  mauKhien(c) { return (typeof KHIEN === 'object' && KHIEN[c.u.el]) || '#46d6c0'; }
  kho(c) { let s = this.kh.get(c); if (!s) this.kh.set(c, s = { ghep: 1, vo: 0, tan: 0, song: 0, h: [0, 0, 1], con: 1, max: 1, sang: 1, gio: 0 }); return s; }
  ra_khien(c, x) { const s = this.kho(c), p = c.noi('tam'), m = this.mauKhien(c); s.hong = s.trung && this.S.t - s.trung < .35 ? 1 : 2; if (s.hong === 1) { HX.no(p, { n: 30, mau: ['#ffffff', m], toc: 4.4, co: .17, song: 560, roi: 4, oi: 'sao' }); this.S.hieu._hatNem('manh', ttA_(p), [m, '#ffffff'], 9 * this.it | 0, 2.6, 3, .2, { l: .8, sang: 1.2 }); HX.den(p, m, 7, 260); } else HX.lapLanh(c.noi('dinh'), { n: 12, r: .8, mau: ['#ffffff', m], co: .16 }); }
  // đòn vừa chạm khiên
  vaKhien(c, a, con) { const s = this.kho(c); s.trung = this.S.t; const p = c.g.position, q = a && a !== c ? a.g.position : v3(p.x + c.s, 0, p.z); s.h = [q.x - p.x, .25, q.z - p.z]; s.song = .001; if (con > 0) { const m = this.mauKhien(c), d = TTV.set(s.h[0], 0, s.h[2]).normalize(), t = c.noi('tam').addScaledVector(d, c.diem.beo * c.to * 1.15); HX.no(t, { n: 14, mau: ['#ffffff', m], toc: 2.6, co: .13, song: 420, huong: [d.x, .4, d.z], lan: .8 }); this.S.hieu.L.h('sao', ttA_(t), [0, 0, 0], { w: .7, lon: [.5, 1.2], l: .22, mau: m, mau2: '#ffffff', r: 0 }); } }
  // ---- Nứt giáp: tấm giáp sắt đeo bên sườn vỡ làm đôi, toác ra khép vào, đinh bật rơi ----
  vao_nut(c) { const N = this.nguc(c), H = this.S.hieu; for (let i = 0; i < 14 * this.it; i++) { const a = TTG(-1.1, 1.1), g = N.g + a; H._h('manh', N.w.x + N.h.x * .2, N.w.y + TTG(-.2, .3), N.w.z + N.h.z * .2, Math.sin(g) * TTG(1.5, 3.4), TTG(1, 3), Math.cos(g) * TTG(1.5, 3.4), TTG(.12, .24) * this.cz(c), ['#93a3b3', '#5d6b79', '#ff9a4a'][i % 3], { g: 9, l: .8, xoay: TTG(-9, 9) }); } this.S.cam.rung(.05); c.nhun(.9, 70).then(() => c.nhun(1, 220, 'back')); }
  ra_nut(c, x) { this.roiRa(c, x, ['l', 'n']); }
  nut(L, H, c, x, p, r, cao, t, dt, S) { // tấm giáp ngực nứt đôi: mặt có đinh và vết nứt nhìn ra trước mặt con thú
    const z = this.cz(c), s0 = this.vr(x), N = this.nguc(c), A = this.manh(x, 'l', 1, this.mk('giapt')), B = this.manh(x, 'n', 1, this.mk('giapp')), nhip = t * .62 % 1, no = nhip < .16 ? Math.sin(nhip / .16 * 1.571) : Math.max(0, 1 - (nhip - .16) / .6), ho = (.05 + .13 * no) * z, s = Math.max(.7 * z, Math.min(1.15 * z, N.rong * c.to * 1.7)) * (N.be || 1) * s0, vao = x.vao == null || x.vao >= 1 ? 1 : x.vao, lien = vao < .35 ? 0 : 1, ra = .1 * z, tm = this.tranMat(c) * c.to, ty = (N.b < 0 ? N.p.y : N.p.y + N.y0) * c.to, lon = Math.max(.5 * z, Math.min(s, (tm - .02 * cao) / .86 * Math.min(1, s0 + .01))), s1 = Math.min(s, lon * s0), ha = Math.min(0, tm - .4 * lon - ty);
    this.opNguc(A[0], N, ho * lien, ha - .03 * no * z, ra, -(.05 + .2 * no) * lien, s1); this.opNguc(B[0], N, -ho * lien, ha + .02 * no * z, ra, (.07 + .22 * no) * lien, s1);
    if (Math.random() < dt * 2.4 && s0 > .6 && no > .3) { const h = N.h; H._h('manh', N.w.x + h.x * ra * 1.5, N.w.y - .1, N.w.z + h.z * ra * 1.5, h.x * 1.6 + TTG(-.8, .8), TTG(.6, 1.8), h.z * 1.6 + TTG(-.8, .8), TTG(.12, .2) * z, ['#93a3b3', '#5d6b79', '#ff9a4a'][Math.random() * 3 | 0], { g: 8, l: .8, xoay: TTG(-8, 8) }); }
  }
  // ---- Niêm Phong: hai dải giấy bồi dán chéo quanh mình, dấu son to đóng ngay chỗ bắt chéo; chốc chốc con vật gồng lên mà giấy không rách, hết lượt thì bung ----
  vao_nghen(c) { this.S.cam.rung(.05); c.nhun(.88, 90).then(() => c.nhun(1, 220, 'back')); this.tung(c, 'giay', 8, ['#f6e3a6', '#d2382a'], 1.6); }
  ra_nghen(c, x) { this.roiRa(c, x, ['x', 'd'], 5); c.nhun(1.14, 90).then(() => c.nhun(1, 220, 'back')); }
  nghen(L, H, c, x, p, r, cao, t, dt, S) {
    p = this.tamThan(c);
    const z = this.cz(c), s0 = this.vr(x), N = 14, M = this.manh(x, 'x', N * 2 + 2, this.mk('giayn')), D = this.manh(x, 'd', 1, this.mk('dauson')), g = c.yaw * RAD, n = t * .42 % 1, gong = n < .22 ? Math.sin(n / .22 * 3.14) : 0, R0 = this.vong(c, x, p) * 1.05, Rd = d => Math.min(R0, this.sat(c, d) * c.to * 1.04 + .05 * z) * (1 + .05 * gong) + .04, R = Rd(0), h = Math.min(cao * .26, R0 * .55), tm = this.tranMat(c) * c.to, be = Math.max(.34 * z, Math.min(.62 * z, tm * .62)), cy = p.y + Math.min(cao * .47, Math.max(be * .5, tm - be * .58)), dan = x.vao == null || x.vao >= 1 ? 1 : x.vao, rong = Math.max(.28 * z, Math.min(.44 * z, tm * .66));
    const P = (a, k) => { const d = a - g, sd = Math.sin(d), lui = Math.cos(d) > 0 ? .16 + .84 * ttM((Math.abs(sd) - .72) / .28) : 1; const q = Rd(d); return [p.x + Math.sin(a) * q, cy + k * h * sd * lui, p.z + Math.cos(a) * q]; };
    for (let k = 0; k < 2; k++) for (let i = 0; i < N; i++) { const m = M[k * N + i], u = (i + .5) / N - .5; if (Math.abs(u) * 2 > Math.max(0, (dan - k * .25) / .75) + .02) { m.a = m.b = m.c = 0; continue; } const a = g + 3.1416 + u * 6.2832, e = 3.1416 / N, q = k ? 1 : -1, A = P(a - e, q), B = P(a + e, q), G = P(a, q); ttCo(m, B[0] - A[0], B[1] - A[1], B[2] - A[2], Math.sin(a), 0, Math.cos(a)); m.x = G[0] + Math.sin(a) * k * .03; m.y = G[1]; m.z = G[2] + Math.cos(a) * k * .03; const l = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]); m.a = l * 1.04; m.b = rong * s0; m.c = .8 * z * s0; }
    const sg = Math.sin(g), co = Math.cos(g), dong = Math.min(1, Math.max(0, (dan - .7) / .3)), e = be * s0 * hiBat(dong) * (1 + .1 * gong); this.datM(D[0], p.x + sg * (R + .09 + .7 * (1 - dong)), cy, p.z + co * (R + .09 + .7 * (1 - dong)), g, -.1, e);
    for (let i = 0; i < 2; i++) { const m = M[N * 2 + i], s = i ? 1 : -1, v = .2 * Math.sin(t * 5 + i * 2) + .1, le = .2 * z * s; ttCo(m, s * .35 * co + sg * v, -1, -s * .35 * sg + co * v, sg, .1, co); m.x = p.x + sg * (R + .06 + .1 * v) + co * le; m.z = p.z + co * (R + .06 + .1 * v) - sg * le; m.y = Math.max(p.y + .1, cy - .42 * be - .2 * z); m.a = Math.min(.5 * z, (cy - p.y) * .8) * s0 * dong; m.b = .44 * z * s0; m.c = .7 * z * s0; }
  }
  // ---- Chắn đòn: dựng nguyên tấm khiên gỗ đai sắt cao gần bằng mình ở trước mặt, chốc chốc dộng xuống đất thách thức ----
  vao_gong(c) { this.S.cam.rung(.06); const p = c.g.position; this.S.hieu.bui([p.x, 0, p.z], 7); c.nhun(.88, 80).then(() => c.nhun(1, 240, 'back')); }
  ra_gong(c, x) { this.roiRa(c, x, ['k']); }
  gong(L, H, c, x, p, r, cao, t, dt, S) {
    // khiên đứng đúng trục giữa thân, sát mặt trước, quay về phía địch; đo trên hình thú thật nên con nào cũng vừa
    const z = this.cz(c), s0 = this.vr(x), M = this.manh(x, 'k', 1, this.mk('tamgo')), T = this.than(c), a = (c.nha ? c.nha.yaw : c.yaw) * RAD, sa = Math.sin(a), ca = Math.cos(a), g0 = this.gocThan(c), e = c.to, cn = Math.max((T.hi - T.lo) * .74, T.rong * .96, .62) * e, h = Math.max(.24 * z, Math.min(cn, (this.tranMat(c) * .86 - .02 * c.diem.cao) * e / 1.02)) * (1 - .6 * (1 - this.nhuong(c, x))), rg = Math.min(cn, h * 1.45), R = T.truoc * e + .16 * z + .05 * h, n = t * .52 % 1, nhac = n < .2 ? Math.sin(n / .2 * 1.571) : n < .27 ? 1 - (n - .2) / .07 : 0, da = n >= .27 && n < .5, X = g0.x + sa * R + ca * T.x * e, Z = g0.z + ca * R - sa * T.x * e, san = T.lo * e + g0.y < .35, Y = Math.max(0, g0.y) + (san ? 0 : T.lo * e) + h * .52;
    if (da && !x.dong && !x.tat) { x.dong = 1; if (san) H._hatNem('vien', [X, .08, Z], HI_MAU.dat, 5, 1.6, 2, .16, { l: .5 }); this.S.cam.rung(.012); } if (!da) x.dong = 0;
    const k = da ? Math.sin((n - .27) * 40) * Math.max(0, 1 - (n - .27) / .2) : 0; this.datM(M[0], X, Y + .2 * z * nhac, Z, a, .05 * k, rg * s0 * (1 + .03 * k), h * s0 * (1 - .05 * k));
  }
  // khung thân đo trên lưới lúc đứng yên (chưa nhân cỡ): x tâm ngang, z tâm dọc, truoc mặt trước, rong bề ngang, lo/hi chân và đỉnh. Bỏ phần rìa mảnh như râu, đuôi, đầu cánh
  than(c) {
    if (c._than) return c._than; const P = c.mesh && c.mesh.geometry && c.mesh.geometry.attributes.position; if (!P) return c._than = { x: 0, z: 0, truoc: c.diem.beo, rong: c.diem.beo * 2, lo: 0, hi: c.diem.cao };
    const b = Math.max(1, P.count / 900 | 0), X = [], Y = [], Z = [], so = (a, b) => a - b, q = (l, k) => l[Math.min(l.length - 1, l.length * k | 0)]; for (let i = 0; i < P.count; i += b) Y.push(P.getY(i)); Y.sort(so); const lo = q(Y, .02), hi = q(Y, .97);
    for (let i = 0; i < P.count; i += b) { const y = (P.getY(i) - lo) / (hi - lo || 1); if (y > .12 && y < .8) { X.push(P.getX(i)); Z.push(P.getZ(i)); } } X.sort(so); Z.sort(so); return c._than = { x: (q(X, .08) + q(X, .92)) / 2, z: (q(Z, .1) + q(Z, .9)) / 2, truoc: q(Z, .97), rong: q(X, .92) - q(X, .08), lo, hi };
  }
  // gốc thân trong sân, tính cả lúc nhún, bay, bị hất
  gocThan(c) { return c.lat.getWorldPosition(this._gt || (this._gt = v3())); }
  // tâm thân trên mặt đất: chỗ để quây những thứ vòng quanh mình
  tamThan(c) { const T = this.than(c), g = this.gocThan(c), a = c.yaw * RAD, e = c.to, o = c._tt || (c._tt = v3()); return o.set(g.x + Math.sin(a) * T.z * e + Math.cos(a) * T.x * e, c.g.position.y, g.z + Math.cos(a) * T.z * e - Math.sin(a) * T.x * e); }
  // vành ôm thân: bán kính theo từng hướng (16 hướng, tính từ trước mặt), đo trên lưới ở quãng bụng, nên dải quấn nằm sát da dù thân dài hay bẹt
  vanhThan(c) {
    if (c._vth && c._vth.m === c.mesh) return c._vth; const P = c.mesh && c.mesh.geometry && c.mesh.geometry.attributes.position, T = this.than(c), n = 16, B = Array.from({ length: n }, () => []), cao = c.diem.cao, V = { m: c.mesh, l: [] };
    if (P) { const b = Math.max(1, P.count / 1600 | 0); for (let i = 0; i < P.count; i += b) { const y = P.getY(i) / cao; if (y < .1 || y > .5) continue; const x = P.getX(i) - T.x, z = P.getZ(i) - T.z, g = Math.atan2(x, z); B[((g / 6.2832 * n + n * 1.5) | 0) % n].push(Math.hypot(x, z)); } }
    const nua = T.rong * .5, l = B.map(a => { a.sort((u, v) => u - v); return a.length > 3 ? a[Math.min(a.length - 1, a.length * .88 | 0)] : nua * .8; }); V.l = l.map((r, i) => Math.max(r, (l[(i + 1) % n] + l[(i + n - 1) % n]) * .47)); return c._vth = V;
  }
  sat(c, d) { const V = this.vanhThan(c).l, n = V.length; if (!n) return c.diem.beo; const u = ((d / 6.2832 * n) % n + n * 1.5) % n - .5, i = Math.floor(u), f = u - i; return V[(i + n) % n] * (1 - f) + V[(i + 1) % n] * f; }
  // ---- Được che: không vẽ gì quanh mình, dấu hiệu là chỗ đứng (San3.xepChe: con che bước lên chắn, con này lùi ra sau lưng) ----
  vao_che(c) { c.nhun(.94, 80).then(() => c.nhun(1, 200, 'back')); }
  ra_che() {}
  che() {}
  // ---- lá chắn (khiên): mười hai viên gạch sáu cạnh bằng đất ghép thành hàng rào quanh mình; mòn bao nhiêu thì rụng bấy nhiêu viên ----
  veGach(c, x, p, r, cao, t) {
    p = this.tamThan(c);
    // một vòng duy nhất đứng sát người, nằm dưới mồm nên mặt luôn lộ; có vành quấn người thì vòng gạch hạ xuống quanh chân
    const s = this.kho(c), H = this.S.hieu, n = 12, z = this.cz(c), M = this.manh(x, 'g', n, this.mk('gachchan', n, this.mauKhien(c), 1.05)), V = this.vong(c, x, p), R = Math.max(V * 1.16 + .12 * z, cao * .36) + (c.ttVanh ? .22 * z : 0), con = x.tat ? 0 : Math.max(1, Math.ceil(s.con * n - .01)), hy = Math.atan2(s.h[0], s.h[2]), e0 = Math.min(R * 6.283 / n * 1.06, .5 * z, cao * .36, this.tranMat(c) * c.to * .9) * (c.ttVanh ? .72 : 1) * this.nhuong(c, x), y0 = c.ttVanh ? e0 * .5 : Math.max(e0 * .55, Math.min(cao * .3, this.tranMat(c) * c.to - e0 * .5)); this._rk = R;
    M.forEach((m, i) => { const thu = (i * 5) % n, g = i / n * 6.283 + t * .22, song = thu < con; if (!song && m.a > .02) { H._h('gachchan', m.x, m.y, m.z, Math.sin(g) * 2.2, TTG(1.2, 2.6), Math.cos(g) * 2.2, m.a * .95, m.hex, { g: 8, l: .8, xoay: TTG(-8, 8) }); m.a = m.b = m.c = 0; m.lon = 0; return; } if (!song) return; m.lon = Math.min(1, (m.lon || 0) + .07 * (1 + (i % 3) * .3));
      const gan = s.song > 0 ? Math.max(0, Math.cos(g - hy)) * Math.sin(s.song * 3.14) : 0, R1 = R * (1 - .1 * gan) * (1.3 - .3 * hiBat(m.lon)), e = e0 * hiBat(m.lon) * (1 + .14 * gan), lh = Math.abs(Math.atan2(Math.sin(g - c.yaw * RAD), Math.cos(g - c.yaw * RAD))), tr = c.ttGong ? ttM((lh - .8) / .3) : 1; m.x = p.x + Math.sin(g) * R1; m.y = p.y + y0 + .02 * Math.sin(t * 2 + i); m.z = p.z + Math.cos(g) * R1; m.q.setFromAxisAngle(TTY, g).multiply(TTQ1.setFromAxisAngle(HI_X, .06)); m.a = m.b = e * tr; m.c = e * .6 * tr; });
  }
  veKhien() { for (const [c, s] of this.kh) if (s.ve !== this.khung && !this.co(c, 'khien')) this.kh.delete(c); }
  khien(L, H, c, x, p, r, cao, t, dt) {
    const s = this.kho(c), sh = Math.max(0, c.u.shield || 0); if (!x.tat) { if (sh > s.max) { s.max = sh; s.ghep = Math.min(s.ghep, .55); } s.con += ((sh > 0 ? .42 + .58 * Math.min(1, sh / s.max) : 1) - s.con) * Math.min(1, dt * 7); s.hong = 0; s.vo = s.tan = 0; s.ghep = Math.min(1, s.ghep + dt / .55); } else if (s.hong === 1) s.vo = Math.min(1, s.vo + dt / .5); else s.tan = Math.min(1, s.tan + dt / .6);
    x.k = x.tat && s.vo < 1 && s.tan < 1 ? Math.max(.05, x.k) : x.tat ? 0 : x.k; if (s.song > 0) { s.song += dt / .5; if (s.song >= 1) s.song = 0; } s.gio = t; s.sang += ((s.ghep < 1 || s.song > 0 || x.tat ? 1 : c.ttSoDinh > 1 ? .2 : c.ttSoDinh ? .32 : .5) - s.sang) * Math.min(1, dt * 5); s.p = [p.x + 0, p.y + cao * .5, p.z]; s.R = [Math.max(r * 1.22, cao * .52), cao * .68, Math.max(r * 1.22, cao * .52)]; s.ve = this.khung; this.veGach(c, x, p, r, cao, t);
  }
}
const ttA_ = v => [v.x, v.y, v.z], H_loe = (c, k) => c.loe && c.loe(k);
// các trạng thái đã có lớp da riêng thì thôi phủ màu kiểu cũ
TT26.BO_NHUOM = ['bong', 'doc', 'te', 'hoi'];
