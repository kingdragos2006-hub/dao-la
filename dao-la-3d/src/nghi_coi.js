// ===== Cối Đá, Cối Đại: thớt trên tự xay từng nhịp ken két. Cối Giã Gạo: hai chày thay nhau giã vào cối, gạo nảy =====
NGHI.coi = (c, t, q) => {
  const s = Math.sin, m = c.coiNho || (c.coiNho = { t, g: 0, v: 0, sua: 0, yen: 1 }), dt = clamp(t - m.t, 0, .05); m.t = t;
  const xung = (u, a, b) => u <= a || u >= b ? 0 : s((u - a) / (b - a) * Math.PI), mem = k => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
  // đang ra đòn hoặc rời chỗ thì thôi làm việc riêng
  let ban = Math.hypot(c.g.position.x - c.nha.x, c.g.position.z - c.nha.z) > .15 ? 1 : 0; for (const k of ['tayT', 'tayP', 'than', 'dau']) { const a = c.A[c.k[k]]; if (Math.abs(a.r[0]) + Math.abs(a.r[1]) + Math.abs(a.r[2]) > 6) ban = 1; } m.yen += ((ban ? 0 : q) - m.yen) * Math.min(1, dt * (ban ? 16 : 3));
  if (c.co('thot')) { // mỗi nhịp đẩy một đoạn rồi khựng, đầu lắc theo vòng xay, đẩy xong thì sữa chảy mạnh
    const u = t * .38 % 1, dich = xung(u, 0, .62) * q; m.v += (dich - m.v) * Math.min(1, dt * 14); m.g += m.v * dt * 175; m.sua += (m.v - m.sua) * Math.min(1, dt * 2.6);
    const g = m.g * Math.PI / 180, l = m.v, rit = s(t * 31) * .35 * l; c.set('thot', [0, m.g % 360, 0]);
    c.set('dau', [s(t * 2.3 - .6) * 1.2 * q + Math.cos(g) * 1.7 * l, s(t * .6) * 4 * q + rit, -s(g) * 1.7 * l], [0, .014 * l, 0]);
    c.set('can', [-9 * l + s(t * 3.1) * 1.5 * q, 0, -3 * l]);
    const n = m.sua, lay = s(t * 4.3) * .03 * q; for (const [k, h] of [['dongT', 1], ['dongP', -1]]) c.set(k, [s(t * 2.7 + h) * 2 * q, 0, s(t * 3.3 + h) * 2.2 * q], null, [1 + n * .2 - lay, .97 + n * .13 + lay, 1 + n * .2 - lay]);
    if (!c.co('can')) { const h = s(t * 2.3) * 2.4 * q, k = l * m.yen; c.set('tayT', [0, 11 * k, h + 3 * k]); c.set('tayP', [0, 11 * k, -h - 3 * k]); } // Cối Đại: hai giằng xay đẩy theo chiều thớt quay
  }
  if (c.co('gao')) { // giã: nhấc thẳng chày lên khỏi vành, đưa vào lòng cối rồi dộng đầu dưới xuống gạo; hai chày thay nhau ba nhịp, xong dựng về bên mình, nghỉ một lúc lại giã
    const u = t * .17 % 1, K = m.yen; let nen = 0;
    if (!c.gia) c.giaN = c.giaN || { T: { k: 0, nam: .5, ng: [0, 0] }, P: { k: 0, nam: .5, ng: [0, 0] } };
    for (const [k, h, a] of [['T', 1, 0], ['P', -1, .07]]) {
      const G = c.giaN[k], len = mem((u - .04) / .09) * (1 - mem((u - .56) / .09)) * K, w = (u - .15 - a) / .14, n = w > 0 && w < 3 && u < .58 ? w % 1 : -1, xuong = n < 0 ? 0 : n < .18 ? (n / .18) ** 2 : 1 - mem((n - .26) / .5); if (n > .17) nen = Math.max(nen, Math.exp(-(n - .17) * 9) * K);
      G.k = len > .001 ? 1 : 0; G.nam = .78 - .28 * len; const x = h * (.93 - .71 * mem((len - .45) / .55)), y = .19 + (1.68 - .19) * mem(len / .6) - .3 * xuong * (len > .99 ? 1 : 0); G.f = () => c.noi([x, y, .02]); G.ng = [0, 0];
    }
    c.set('gao', [0, 0, 0], null, [1 + .06 * nen, 1 - .24 * nen + s(t * 2.3 - .8) * .015 * q, 1 + .06 * nen]); c.set('than', [s(t * 1.15) * .8 * q + 3 * nen, 0, s(t * 1.15 + 1) * 1.1 * q], [0, -.025 * nen, 0]);
    CHAYCOI.xep(c);
  }
};
// ===== Tay cầm chày của Cối Giã Gạo. Chày ngoài đời: nắm giữa thân, thân chày dựng đứng, đầu DƯỚI nện. Ở đây cho biết đầu dưới phải ở đâu (toạ độ sân) thì nắm tay, ống tay, chày tự theo.
// c.gia = { T, P }: cảnh chiêu đang cầm; c.giaN: nhịp giã lúc đứng chờ. Mỗi bên { k: 0..1, f: () => vị trí đầu dưới, nam: nắm cách đầu dưới bao xa, ng: [nghiêng quanh x, quanh z] độ theo sân }
const CHAYCOI = {
  L: .78, N: .33,
  xep(c) {
    for (const t of ['T', 'P']) { const i = c.k['tay' + t], l = c.k['chay' + t]; c.I[i].p = [0, 0, 0]; c.I[l].r = [0, 0, 0]; c.I[l].p = [0, 0, 0]; }
    c.apTu(); c.g.updateMatrixWorld(true); const Q = () => new THREE.Quaternion(), dau = c.B[c.k.dau], ve = dau.matrixWorld.clone().invert(), qDau = dau.getWorldQuaternion(Q()), cao = c.lat.scale.y * c.B[c.k.goc].scale.y * c.B[c.k.than].scale.y, lon = Math.abs(c.ng[0]) + Math.abs(c.ng[2]) > 30;
    for (const [t, h] of [['T', 1], ['P', -1]]) {
      const iT = c.k['tay' + t], iC = c.k['chay' + t], iA = c.k['canh' + t], I = c.I, A = c.A, G = (c.gia || c.giaN || {})[t], k = G ? G.k : 0, O = v3(...c.R0[iT]), RT = c.B[iT].quaternion.clone(), D = v3(h * this.N, 0, 0).applyQuaternion(RT), ts = A[iC].s[1], nam = k ? G.nam : this.L, ng = k ? G.ng : [0, 0];
      const qW = Q().setFromEuler(new THREE.Euler(ng[0] * RAD, 0, ng[1] * RAD)).multiply(Q().setFromEuler(new THREE.Euler(0, c.g.rotation.y, 0))), up = v3(0, 1, 0).applyQuaternion(qW);
      if (k) { const w = G.f().addScaledVector(up, nam * cao * ts).applyMatrix4(ve).sub(O).sub(D); [0, 1, 2].forEach(j => { I[iT].p[j] = (w.getComponent(j) - A[iT].p[j]) * k; }); }
      const v = D.clone().add(v3(...I[iT].p)).add(v3(...A[iT].p)), F = O.clone().add(v), az = Math.min(1, Math.max(0, Math.atan2(F.z, Math.max(.01, F.x * h)) / .8)), vai = O.clone().lerp(v3(h * .69 * Math.cos(az * .8), O.y, .69 * Math.sin(az * .8)), Math.max(az, clamp(v.y, 0, 1))), E = vai.clone().lerp(F, .5), r0 = Math.hypot(E.x, E.z), ra = Math.max(r0, .76 + .24 * clamp((F.y - O.y) * 2, 0, 1)); E.x *= ra / (r0 || 1); E.z *= ra / (r0 || 1); // vai trượt quanh bụng cối về phía tay với, khuỷu chìa ra ngoài vành
      for (const [i, a, b] of [[iA, vai, E], [c.k['cang' + t], E, F]]) { const d = b.clone().sub(a), l = Math.max(.05, d.length()), e = new THREE.Euler().setFromQuaternion(Q().setFromUnitVectors(v3(h, 0, 0), d.clone().normalize()), 'YXZ'), th = Math.pow(Math.max(.7, l / .165), -.14); I[i].p = [a.x - c.R0[i][0], a.y - c.R0[i][1], a.z - c.R0[i][2]]; I[i].r = [e.x / RAD, e.y / RAD, e.z / RAD]; I[i].s = [l / .165, th, th]; if (b === E) { const K = c.k['khuyu' + t]; I[K].p = [E.x - c.R0[K][0], E.y - c.R0[K][1], E.z - c.R0[K][2]]; I[K].s = [th, th, th]; } }
      if (lon) continue; const lo = Q().copy(qDau).multiply(RT).invert().multiply(qW), r = new THREE.Euler().setFromQuaternion(lo, 'YXZ'); I[iC].r = [r.x / RAD - A[iC].r[0], r.y / RAD - A[iC].r[1], r.z / RAD - A[iC].r[2]];
      let truot = (this.L - nam) * ts; if (!k) { const w = O.clone().add(v).applyMatrix4(dau.matrixWorld).y - this.L * cao * ts; if (w < .03) truot = (.03 - w) / cao; } // buông thõng mà người cúi thì chày trượt lên trong tay, không chọc xuống đất
      const p = v3(0, truot, 0).applyQuaternion(lo); I[iC].p = [p.x, p.y, p.z];
    }
  }
};
