// ===== Tết ở sân trận: chậu đào, quất, cúc, cây nêu bày sát mép sân, cánh hoa bay, đêm có pháo hoa phía cuối sân. Lớp phủ riêng, bật tắt theo tetOn(), không đụng sân gốc =====
// mỗi món: [lưới, x, z, xoay, cỡ, cao y]. Chỗ đặt soi theo ảnh từng sân: ngoài mép sân đánh, không đè đồ có sẵn, phía gần máy chỉ để đồ thấp
const TET_SAN = {
  da: [['dao_dao0', 9.1, -3.4, .4, 1], ['dao_dao1', 9.3, 4.8, 2.1, 1], ['dao_quat', 9.3, -1.4, 0, 1], ['dao_quat', 9.4, 2.7, 1, 1], ['dao_neu', 9.9, .6, -1.6, 1], ['dao_cuc', 6.2, 7.3, 0, 1], ['dao_cuc2', 3.6, 7.3, 1, 1], ['dao_cuc', 1, 7.3, 2, 1], ['dao_mai', 5.6, -5.4, 1, 1], ['dao_cuc2', 4.2, -5.3, 0, 1]],
  suong: [['dao_mai', 5.1, -5.1, 1, .92], ['dao_neu', 7.5, -4.3, -1.9, 1], ['dao_quat', 7.2, -2.9, 0, .95], ['dao_dao1', 8.7, 5, 2.1, 1], ['dao_cuc', 4.4, 6.9, 0, 1], ['dao_cuc2', 2.3, 7, 1, 1], ['dao_cuc', .2, 7, 2, 1]],
  nom: [['dao_thuyenhoa', 12.4, 4.2, .7, 1, -.62], ['dao_thuyenhoa', 9.6, 9.6, -.5, .9, -.62], ['dao_cuc', 6.4, -3.3, 0, .8, .02], ['dao_quat', 6.45, -2.2, 0, .78, .02], ['dao_dao0', 6.45, .2, .5, .78, .02], ['dao_quat', 6.45, 2.6, 1, .78, .02], ['dao_cuc2', 6.4, 3.7, 1, .8, .02]],
  sam: [['dao_dao0', 10.2, -3.2, .4, 1], ['dao_dao1', 9.4, 4.8, 2.1, 1], ['dao_quat', 9.9, -.9, 0, 1], ['dao_quat', 9.8, 2.5, 1, 1], ['dao_neu', 10.6, .9, -1.6, 1], ['dao_mai', 6.3, -6, 1, 1], ['dao_cuc', 6, 6.8, 0, 1], ['dao_cuc2', 3.4, 7, 1, 1], ['dao_cuc', .9, 7, 2, 1]],
};
{
  let hat = 20270206; const R = () => { hat = (Math.imul(hat, 1664525) + 1013904223) >>> 0; return hat / 4294967296; }; // số ngẫu nhiên riêng, không lấy lượt của trận
  const d0 = SAN.doiSan, b0 = SAN.buoc, c0 = SAN.cat, bat = () => typeof tetOn !== 'function' || tetOn();
  SAN.doiSan = function (v, d) { const r = d0.call(this, v, d); this.datTet(); return r; };
  SAN.boTet = function () { const t = this.tetB; if (!t) return; this.tetB = null; if (t.sg && t.l0 && this.den) { this.den.lung.color.copy(t.l0); this.den.lung.intensity = this.den0.lung; } this.s.remove(t.g); for (const x of t.bo) x.dispose(); };
  SAN.datTet = function () {
    this.boTet(); if (!this.s || !this.canh || this.vung === 'xem' || !bat()) return;
    if (!LUOI.dao_neu) { const T = typeof Tran3D !== 'undefined' && Tran3D; if (T && T.tep && T.TEP && T.TEP.tet && !this.tetCho && !(this.tetHong > 1)) { this.tetCho = 1; T.tep('tet').then(() => { this.tetCho = 0; if (this.mo_ && !this.dong_) this.datTet(); }, () => { this.tetCho = 0; this.tetHong = (this.tetHong || 0) + 1; }); } return; }
    const dem = this.dem_, g = new THREE.Group(), bo = [], nhe = this.chat !== 'dep'; const ph = dem ? new PhaoHoa3D({ net: 1.6 }) : null; if (ph) { ph.them(g); bo.push({ dispose: () => ph.huy() }); }
    const U = { gio: CL.gio, demK: { value: dem ? .8 : 0 }, tetK: { value: 1 }, vanK: { value: nhe ? 0 : 1 }, denMau: { value: new THREE.Color('#ffa24a') }, phaoP: { value: ph ? ph.den : [new THREE.Vector4(), new THREE.Vector4()] }, phaoM: { value: ph ? ph.denMau : [new THREE.Vector3(), new THREE.Vector3()] } };
    const q = daoGop(TET_SAN[this.vung].map(([k, x, z, r, s, y = 0]) => [k, x, y, z, r, s])); if (q) { const mt = matDao(U), m = new THREE.Mesh(q, mt); m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; g.add(m); bo.push(q, mt); }
    // cánh hoa: một lượt vẽ, tính hết trong mã vẽ
    { const n = nhe ? 26 : 46, P = new Float32Array(n * 3), D = new Float32Array(n * 2); for (let i = 0; i < n; i++) { P.set([R() * 20 - 9, R(), R() * 16 - 8], i * 3); D.set([R(), R()], i * 2); } const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.BufferAttribute(P, 3)); h.setAttribute('d', new THREE.BufferAttribute(D, 2)); h.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e4);
      const man = { value: 1 }, mt = new THREE.ShaderMaterial({ uniforms: { gio: CL.gio, man, toi: { value: dem ? .62 : 1 } }, transparent: true, depthWrite: false, vertexShader: 'attribute vec2 d; uniform float gio, man; varying vec4 vC; varying float vQ; void main() { float s = fract(position.y + gio * (.05 + d.y * .04)); vec3 p = vec3(position.x + sin(gio * .8 + d.x * 40.) * .5 + s * 2., (1. - s) * 5.2 + .05, position.z + cos(gio * .6 + d.x * 23.) * .4); vC = vec4(d.x < .22 ? vec3(1., .72, .12) : mix(vec3(.94, .3, .46), vec3(1., .6, .7), d.y), smoothstep(0., .1, s) * (1. - smoothstep(.9, 1., s))); vQ = gio * (1.4 + d.y * 2.) + d.x * 30.; vec4 m = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * m; gl_PointSize = 120. * man / -m.z; }', fragmentShader: `varying vec4 vC; varying float vQ; uniform float toi; void main() { vec2 q = gl_PointCoord - .5; float c = cos(vQ), s = sin(vQ); q = mat2(c, -s, s, c) * q; q.y /= .45 + .4 * abs(sin(vQ * .7)); if (length(q) + q.x * .28 > .36) discard; gl_FragColor = vec4(vC.rgb * (.8 + q.x) * toi, vC.a * .9);
  #include <colorspace_fragment>
}` }), m = new THREE.Points(h, mt); m.renderOrder = 6; g.add(m); bo.push(h, mt); this.tetB = { g, bo, ph, man, cho: 2.5 }; }
    this.s.add(g);
  };
  SAN.buoc = function (dt) {
    b0.call(this, dt); const t = this.tetB; if (!!t !== !!(bat() && this.vung !== 'xem') && !this.tetCho && this.mo_ && !this.dong_ && !this.xemThu) { if (t) this.boTet(); else this.datTet(); return; } if (!t) return; t.g.visible = !this.xemThu; t.man.value = this.h / 418 * (this.dpr || 1);
    if (t.ph) { const s = Math.min(dt, 50) * .001; t.cho -= s; if (t.cho < 0 && !calm()) { t.cho = this.dangDien ? 2.5 : 5.5 + R() * 4; if (!this.dangDien) t.ph.ban(13 + R() * 4, 3.4 + R() * 1.8, -8 + R() * 13, { R: 1.5 + R() * .8, cao: 3.5, song: 1.7, mau: R() * 99 | 0, kieu: R() * 7 | 0 }); } t.ph.u.man.value.set(this.w * (this.dpr || 1), this.h * (this.dpr || 1)); t.ph.buoc(s);
      // pháo nổ trên trời thì hắt màu xuống sân qua ngọn đèn viền sẵn có, diễn chiêu thì thôi
      const D = this.den && this.den.lung, e = this.dangDien || this.dem26 ? 0 : Math.min(1, t.ph.den[0].w); if (D) { if (!t.l0) t.l0 = D.color.clone(); if (e > .02) { const m = t.ph.denMau[0]; D.color.setRGB(t.l0.r + (m.x - t.l0.r) * e * .7, t.l0.g + (m.y - t.l0.g) * e * .7, t.l0.b + (m.z - t.l0.b) * e * .7); D.intensity = this.den0.lung * (1 + e * 1.1); t.sg = 1; } else if (t.sg) { t.sg = 0; D.color.copy(t.l0); D.intensity = this.den0.lung; } } }
  };
  SAN.cat = function () { this.boTet(); return c0.call(this); };
}
