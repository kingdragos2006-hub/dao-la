// ===== Heo Đất: ống heo tròn như trái banh, chân ngắn cũn. Đánh bằng mõm, bằng cách lăn, và bằng cả cái thân đất nung =====
{
  const R = .585, HA = .095, CHAN = ['tayT', 'tayP', 'chanT', 'chanP'], SIN = Math.sin, COS = Math.cos, PI = Math.PI, em = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
  const moiChan = q => { const o = {}; for (const k of CHAN) o[k] = q; return o; };
  // mõm nhô khỏi quả cầu: lăn tới lúc mõm chúi xuống đất thì cả thân được đội lên một chút, nên lăn cứ gồ ghề
  const doi = g => { let h = R; for (const [y, z] of [[.16, .69], [-.15, .72]]) h = Math.max(h, z * SIN(g) - y * COS(g)); return h - R; };
  const gan = (a, b) => b + Math.round((a - b) / 360) * 360; // góc b, viết sao cho gần a nhất

  // ---- tính chỗ cho dễ nhìn ---- người chơi xoay máy tuỳ ý nên chỗ húc, chỗ rơi đều chọn theo góc họ đang nhìn
  const matMay = (nh, xa, goc, cao) => ({ x: nh[0] + SIN(goc * RAD) * COS(cao * RAD) * xa, y: nh[1] + SIN(cao * RAD) * xa, z: nh[2] + COS(goc * RAD) * COS(cao * RAD) * xa });
  const mayNguoi = () => { const b = SAN.cam.goc0(); return matMay([b.x, b.y, b.z], b.xa, b.goc, b.cao); };
  // một con đứng ở (x, z) bị các khối V che bao nhiêu phần khi nhìn từ E: 0 là thấy hết. V: [x, z, bán kính, cao]
  const khoi = c => [c.g.position.x, c.g.position.z, c.diem.beo * .8, c.song ? c.diem.cao * .88 : .7];
  const khuat = (E, x, z, V, ys = [.35, .75, 1.15]) => { let n = 0; const dx = E.x - x, dz = E.z - z, D = Math.hypot(dx, dz) || 1; for (const v of V) { const wx = v[0] - x, wz = v[1] - z, t = (wx * dx + wz * dz) / D, r = v[2] + .34; if (t < .12 || t > D) continue; const l = Math.abs(wx * dz - wz * dx) / D; if (l >= r) continue; for (const y of ys) { const h = y + (E.y - y) * t / D; if (h < v[3]) n += Math.min(1, (r - l) / .6) / ys.length; } } return n; };
  // đường chạy từ nhà tới sát con q: chọn phía húc vào không bị ai che, cong tránh mọi con khác, đoạn cuối lao thẳng vào q.
  // trả về f(s) => [x, z, hướng nhìn] theo quãng đường thật s (âm hay quá .dai thì kéo thẳng ra), kèm .dai và .goc (hướng lao cuối, độ)
  const duong = (a, q, cach) => {
    const p = a.nha, w = q.g.position, E = mayNguoi(), g0 = Math.atan2(p.x - w.x, p.z - w.z), kh = SAN.cons.filter(c => c !== a && c !== q), /* cao thêm chút vì trên đầu còn biển tên */ V = kh.map(khoi).map(v => [v[0], v[1], v[2], v[3] + .45]), qv = khoi(q); let tot = null, bd = 1e9;
    const lam = (d, b, ep) => { const g = g0 + d * RAD, X = w.x + SIN(g) * cach, Z = w.z + COS(g) * cach, L = Math.hypot(X - p.x, Z - p.z), v = Math.min(1.5, L * .34), nx = -(Z - p.z) / L, nz = (X - p.x) / L, x1 = p.x + (X - p.x) * .33, z1 = p.z + (Z - p.z) * .33, x2 = X + SIN(g) * v, z2 = Z + COS(g) * v; return u => { const o = 1 - u, A = o * o * o, B = 3 * o * o * u, C = 3 * o * u * u, D = u * u * u, e = b * Math.pow(SIN(Math.pow(u, ep) * PI), 2); return [A * p.x + B * x1 + C * x2 + D * X + nx * e, A * p.z + B * z1 + C * z2 + D * Z + nz * e]; }; };
    for (const d of [0, 15, -15, 30, -30, 45, -45, 60, -60, 75, -75]) {
      const g = g0 + d * RAD, X = w.x + SIN(g) * cach, Z = w.z + COS(g) * cach, c0 = Math.abs(d) * .006 + khuat(E, X, Z, [...V, qv]) * 1.5 + khuat(E, w.x, w.z, [[X, Z, .5, 1.3]]) * .8; if (c0 >= bd) continue;
      for (let i = 0; i <= 10; i++) for (const s of i ? [1, -1] : [1]) for (const ep of i ? [1, .62, 1.6] : [1]) { const b = i * .18 * s; let c = c0 + Math.abs(b) * .3; if (c >= bd) continue; const f = lam(d, b, ep); /* ep: cong sớm (vòng qua bạn đứng cạnh) hay cong muộn */ for (let k = 1; k <= 11 && c < bd; k++) { const [x, z] = f(k / 11); for (const o of kh) { const m = o.diem.beo + .62 - Math.hypot(x - o.g.position.x, z - o.g.position.z); if (m > 0) c += m * 4; } if (k < 10) { const m = cach - .04 - Math.hypot(x - w.x, z - w.z); if (m > 0) c += m * 4; } } if (c < bd) { bd = c; tot = f; } }
    }
    const P = [], S = [0], N = 36; for (let i = 0; i <= N; i++) { P.push(tot(i / N)); if (i) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); } const L = S[N], H = P.map((_, i) => { const m = P[Math.max(0, i - 1)], n = P[Math.min(N, i + 1)]; return Math.atan2(n[0] - m[0], n[1] - m[1]) / RAD; }); H[N] = gan(H[N - 1], Math.atan2(w.x - P[N][0], w.z - P[N][1]) / RAD); for (let i = 1; i <= N; i++) H[i] = gan(H[i - 1], H[i]);
    const f = s => { if (s <= 0) return [P[0][0] + SIN(H[0] * RAD) * s, P[0][1] + COS(H[0] * RAD) * s, H[0]]; if (s >= L) return [P[N][0] + SIN(H[N] * RAD) * (s - L), P[N][1] + COS(H[N] * RAD) * (s - L), H[N]]; let i = 1; while (S[i] < s) i++; const k = (s - S[i - 1]) / (S[i] - S[i - 1] || 1); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k, H[i - 1] + (H[i] - H[i - 1]) * k]; }; f.dai = L; f.goc = H[N]; return f;
  };
  // đất văng ra sau lưng (theo hướng con heo đang quay mặt), đủ to để thấy từ trên cao
  const vangSau = (a, at, n, v = 2, s = .17) => { const g = a.yaw * RAD; for (let i = 0; i < SAN.hieu._sl(n); i++) { const k = v * (.6 + Math.random() * .7), l = (Math.random() - .5) * 1.5; SAN.hieu._h('vien', at.x, .1, at.z, -SIN(g) * k + COS(g) * l, 1.8 + Math.random() * 1.8, -COS(g) * k - SIN(g) * l, s * (.7 + Math.random() * .6), HI_MAU.dat[i % 4], { l: .5 + Math.random() * .2 }); } };
  // chạy lon ton theo đường f từ quãng s0 tới s1: bốn chân chéo nhau quẫy, thân nảy, mông lắc
  const lonTon = (a, f, s0, s1, ms, buoc) => {
    a.n++; const n = a.n, p = a.g.position, lui = s1 < s0; let bui = 0; return tw(ms, k => {
      if (a.n !== n) return; const e = lui ? em(k) : k < .25 ? k * k * 2.4 : .15 + (k - .25) * 1.1333, [x, z, y] = f(s0 + (s1 - s0) * e), g = k * buoc * PI * 2, h = Math.min(1, k * 6, (1 - k) * 7); p.set(x, Math.abs(SIN(g)) * .16 * h, z); a.yaw = gan(a.yaw, y);
      const c = SIN(g) * 50 * h * (lui ? -1 : 1); a.dat({ tayT: { r: [c, 0, 0] }, chanP: { r: [c, 0, 0] }, tayP: { r: [-c, 0, 0] }, chanT: { r: [-c, 0, 0] }, than: { r: [(lui ? -4 : 9) * h, SIN(g) * 7 * h, SIN(g) * 7 * h] }, duoi: { r: [0, SIN(g * 2) * 26 * h, 0] } });
      if (k * buoc > bui + .5) { bui += lui ? 1 : .5; SAN.hieu.bui([x, 0, z], 3); }
    }, 'lin');
  };
  const mo = a => { if (a.song) { a.nham(0); a.nghiK = 1; } }; // mở mắt, thở lại; lỡ gục vì gai phản thì thôi, để nó nằm yên
  // rung rinh cái bụng: bẹp ra rồi vươn lên, tắt dần
  const rungBung = (a, ms, k0, lan = 3) => tw(ms, k => { const e = SIN(k * lan * PI * 2) * k0 * Math.pow(1 - k, 1.4); a.dat({ goc: { s: [1 + e * .75, 1 - e, 1 + e * .75] }, than: { r: [-7 * SIN(Math.min(1, k * 1.6) * PI), 0, SIN(k * lan * PI) * k0 * 55 * (1 - k)] } }); }, 'lin');

  const ngo = (ve, k, gan, ms) => SAN.cam.nhich({ ve, k, gan: 1 + (gan - 1) / Math.max(1, SAN.cam.nc.gan) }, ms); // ngó nhẹ về phía ve; người chơi đã phóng to sẵn thì phóng thêm ít thôi

  // ---- chiêu cuối: chọn chỗ rơi và góc máy ----
  // khung vừa đủ chứa các điểm P = [x, y, z, bề ngang, px chừa trên đầu] trong vùng thoáng giữa thanh trên và ô kỹ năng
  const vuaKhung = (P, goc, cao, xaMin = 6, rong = .8) => {
    const g = goc * RAD, e = cao * RAD, F = SAN.f_ || 1, cy = SAN.h - SAN.che_[1] - SAN.che_[0] - 12, cx = SAN.w * rong, f = SAN.h / 2 / Math.tan(NUA_MO * RAD), Q = [COS(g), 0, -SIN(g)], T = [-SIN(g) * COS(e), -SIN(e), -COS(g) * COS(e)], U = [-SIN(g) * SIN(e), COS(e), -COS(g) * SIN(e)]; let O = [P[0][0], .8, P[0][2]], xa = 10;
    for (let n = 0; n < 12; n++) { let l = 1e9, r = -1e9, t = 1e9, b = -1e9; for (const p of P) { const d = [p[0] - O[0], p[1] - O[1], p[2] - O[2]], k = f / Math.max(1, xa + d[0] * T[0] + d[1] * T[1] + d[2] * T[2]), x = (d[0] * Q[0] + d[2] * Q[2]) * k, y = -(d[0] * U[0] + d[1] * U[1] + d[2] * U[2]) * k, w = (p[3] || 0) * k; l = Math.min(l, x - w); r = Math.max(r, x + w); t = Math.min(t, y - (p[4] || 0) * F); b = Math.max(b, y); } const k = f / xa, dx = (l + r) / 2 / k, dy = (t + b) / 2 / k; O = O.map((v, i) => v + Q[i] * dx - U[i] * dy); xa = clamp(xa * (.2 + .8 * Math.max((r - l) / cx, (b - t) / cy)), xaMin, 22); }
    return { nhin: O, xa, goc, cao };
  };
  // góc cận mặt: gần góc người chơi nhất mà vẫn thấy mặt và không ai đứng chắn
  const gocMat = (a, g0, cao, xa) => { const p = a.g.position, V = SAN.cons.filter(c => c !== a).map(khoi), W = V.map(v => [v[0], v[1], v[2] + .4, v[3] + .3]), y = a.nha.yaw; let b = g0, bd = 1e9; for (let g = -128; g <= 84; g += 4) { const E = matMay([p.x, .7, p.z], xa, g, cao), lm = Math.abs(gan(0, g - y)), c = khuat(E, p.x, p.z, W, [.2, .7, 1.3]) * 2 + Math.max(0, lm - 58) * .05 + Math.max(0, Math.abs(g - g0) - 70) * .06 + Math.abs(g - g0) * .006 + V.reduce((n, v) => n + Math.max(0, 1.5 - Math.hypot(E.x - v[0], E.z - v[1])) * (E.y < v[3] + 1 ? 2 : .4), 0); if (c < bd) { bd = c; b = g; } } return b; };
  // chỗ rơi: gần giữa các mục tiêu nhất, không đè lên ai, nhìn từ góc máy gần góc người chơi thì thấy cả heo lẫn mọi mục tiêu
  const choRoi = (a, ds, g0, gm, cao) => {
    const M = v3(); for (const q of ds) M.add(q.g.position); M.multiplyScalar(1 / ds.length); const kh = SAN.cons.filter(c => c !== a), hv = v3(a.nha.x - M.x, 0, a.nha.z - M.z).normalize(); let b = null, bd = 1e9;
    for (let r = 0; r <= 2.1; r += .3) for (let i = 0; i < (r ? 16 : 1); i++) {
      const x = M.x + SIN(i * PI / 8) * r, z = M.z + COS(i * PI / 8) * r; let c0 = r * .5 - (r ? (SIN(i * PI / 8) * hv.x + COS(i * PI / 8) * hv.z) * .3 : 0); for (const w of kh) { const m = w.diem.beo + .62 - Math.hypot(x - w.g.position.x, z - w.g.position.z); if (m > 0) c0 += .8 + m * 4; } for (const q of ds) c0 += Math.max(0, Math.hypot(x - q.g.position.x, z - q.g.position.z) - 2.7) * .8; if (c0 >= bd) continue;
      for (let g = -82; g <= 58; g += 5) { const xoay = Math.abs(g - g0) + Math.abs(g - gm), E = matMay([M.x, .7, M.z], 10.5, g, cao), V = kh.map(khoi), sau = [...ds.map(q => q.g.position), { x, z }].map(w => w.x * SIN(g * RAD) + w.z * COS(g * RAD)); let c = c0 + (xoay - Math.abs(g0 - gm)) * .004 + Math.max(0, xoay + Math.abs(g0 - gm) - 150) * .05 + (Math.max(...sau) - Math.min(...sau)) * .24 + khuat(E, x, z, V.map(v => [v[0], v[1], v[2] + .25, v[3]]), [.2, .6, 1]) * 2.4; if (c >= bd) continue; for (const q of ds) c += khuat(E, q.g.position.x, q.g.position.z, [...V.filter((_, n) => kh[n] !== q), [x, z, .6, 2.6]]) * 1.3; if (c < bd) { bd = c; b = { x, z, goc: g }; } }
    } return b;
  };

  // đứng chờ, nhìn từ trên xuống phải thấy: đồng xu lắc rồi nằm yên, mông ngoáy, đuôi vẩy, lâu lâu cúi hít đất
  NGHI.heo = (c, t, q) => {
    const u = t % 4.4, l = Math.exp(-u * 1.5) * SIN(u * 11) * 30 * Math.min(1, u * 6), h = (t + 1.3) % 5.1, hit = h < 1.1 ? SIN(h / 1.1 * PI) : 0, ng = SIN(t * 2.3); c.set('xu', [0, 0, l * q], [0, Math.abs(l) * .0022 * q, 0]);
    c.set('than', [(SIN(t * 1.15) * .8 + hit * 7) * q, ng * 4 * q, SIN(t * 2.3 + 1.2) * 3.2 * q]); c.set('duoi', [SIN(t * 5.2) * 12 * q, SIN(t * 5.2 + .4) * 24 * q, SIN(t * 5.2 + .8) * 24 * q]); c.set('dau', [(SIN(t * 2.3 - .6) * 1.4 + hit * 7 + hit * SIN(t * 21) * 3) * q, SIN(t * .6) * 10 * q, SIN(t * 1.15) * 2 * q]);
  };

  DIEN.heo = {
    // ---- Ủi Mõm: cào đất hai cái, lon ton chạy vòng tới, chúi mõm xuống rồi hất ngược lên ----
    async uimom(c) {
      const { a, q, H, cam } = c, f = duong(a, q, q.diem.beo + .72), L = f.dai, p = a.g.position, y1 = gan(a.yaw, f(0)[2]), [x0, z0] = f(-.24), day = s => { const [x, z] = f(L + s); p.x = x; p.z = z; };
      a.di({ x: x0, z: z0, yaw: y1 }, 120, { cao: .1, ease: 'lin' }); a.dong({ than: { r: [13, 0, 0], p: [0, -.03, -.04] }, dau: { r: [8, 0, 0] } }, 110); await wait(40);
      for (let i = 0; i < 2; i++) { await a.dong({ tayT: { r: [-66, 0, 0], p: [0, .06, .03] } }, 52); vangSau(a, a.noi([.27, 0, 0]), 5); H.bui(a.noi([.27, 0, -.1]), 3); await a.dong({ tayT: { r: [36, 0, 0] } }, 48, 'in'); }
      ngo(q, .36, 1.16, 380); await lonTon(a, f, -.24, L, 175 + L * 37, 2 + Math.round(L * .55));
      // chúi xuống, trượt chui vào dưới bụng
      a.yaw = gan(a.yaw, f.goc); a.dong({ goc: { s: [1.1, .84, 1.12] }, than: { r: [24, 0, 0], p: [0, -.04, -.05] }, dau: { r: [8, 0, 0] }, ...moiChan({ r: [-14, 0, 0] }) }, 75); await tw(75, k => day(-.1 * k));
      a.dong({ goc: { s: [.92, 1.16, .94] }, than: { r: [-32, 0, 0], p: [0, .07, .1] }, dau: { r: [-16, 0, 0] }, tayT: { r: [-50, 0, 0] }, tayP: { r: [-42, 0, 0] }, chanT: { r: [22, 0, 0] }, chanP: { r: [22, 0, 0] } }, 100, 'out'); tw(100, k => { day(-.1 + .38 * k); a.ng[0] = -14 * k; }); await wait(45);
      c.va = false; const n0 = q.loeN, xong = c.trung(); if (q.loeN !== n0) { const m = a.noi('mieng').lerp(q.noi('tam'), .35); m.y += .1; H.no(m, 'dat', { n: 18, luc: 2.3, len: 4.8, to: 1.2, sao: 0 }); H._sao(m.toArray(), ['#e0b987', '#b87a48'], 1, 6, { gan: .5 }); H.vet(m, [0, 1, 0], '#fff6e0', { sao: 0, to: 1.05 }); H.bui([q.nha.x, 0, q.nha.z], 6); cam.rung(.06); q.di({ x: q.nha.x, z: q.nha.z, yaw: q.nha.yaw }, 330, { cao: .62, ease: 'lin' }); } else c.va = true;
      await wait(115); cam.ve(420); const n = a.n; tw(140, k => { if (a.n === n || k < 1) { a.ng[0] = -14 * (1 - k); } }, 'io'); a.ve(140, 'back'); await tw(140, k => day(.28 - .28 * em(k)));
      await lonTon(a, f, L, 0, 165 + L * 31, 2 + Math.round(L * .5)); a.ve(140, 'back'); a.veNha(130, .08); await xong; await wait(30);
    },

    // ---- Bỏ Ống: đồng xu bật khỏi khe, xoay tít, rơi tõm vào bụng; bụng rung rinh khoe của, cánh sen đất khép lại ----
    async boong(c) {
      const { a, H, cam } = c, xu = (y, g, s) => a.dat({ xu: { p: [0, y, 0], r: [g, 0, 0], s } });
      const tn = SAN.bien && SAN.bien.kn; if (tn && tn.c === a) tn.song = Math.min(tn.song, 600); ngo([a.nha.x, 1.5, a.nha.z], .55, 1.22, 300); a.dong({ dau: { r: [9, 0, 0] }, xu: { p: [0, -.07, 0] } }, 120); await a.nhun(.76, 105); a.nhun(1.15, 100); a.dong({ dau: { r: [-19, 0, 0] }, than: { r: [-7, 0, 0] } }, 170); H._hatNem('vien', a.noi([0, 1.3, .13]).toArray(), HI_MAU.dien, 7, 1.2, 2.8, .15, { l: .45, sang: 1.25 });
      await tw(250, k => { xu(1.4 * (1 - Math.pow(1 - k, 2.6)), k * 540, 1 + 1.35 * em(k * 1.5)); if (k > .5) a.dat({ goc: { s: [1, 1.15 - .15 * em(k * 2 - 1), 1] } }); }, 'lin');
      a.dong({ dau: { r: [-4, 0, 0] } }, 240, 'in'); await tw(205, k => xu(1.4 - 1.7 * k * k, 540 + k * 540, 2.35 - 1.35 * em(k * 1.3)), 'lin'); // rơi thẳng vào khe, lọt hẳn vào bụng
      a.nham(1); H.no(a.noi([0, 1.3, .13]), 'xu', { n: 9, luc: 1.9, len: 3.6, to: 1.05 }); cam.rung(.04); xu(-.3, 0, 1);
      await a.nhun(.7, 65); const r = rungBung(a, 390, .2); await wait(130); const xong = c.trung(); await wait(90); a.dong({ xu: {} }, 230, 'back'); a.dong({ dau: { r: [-10, 0, 0] } }, 150); await r; mo(a); cam.ve(400); a.dong({ than: {}, dau: {}, goc: {} }, 170); await xong; await wait(70);
    },

    // ---- Lăn Lông Lốc: thụt chân, cuộn thành trái banh, lăn đúng vòng theo quãng đường, vòng qua bạn, tông rồi dội ngược về ----
    async lanlongloc(c) {
      const { a, q, H, cam } = c, p = a.g.position, f = duong(a, q, q.diem.beo + .5), L = f.dai; let bui = 0;
      const lan = (s, y = 0) => { const [x, z, h] = f(s), g = s / R; p.set(x, y, z); a.yaw = gan(a.yaw, h); a.dat({ than: { r: [g / RAD, 0, 0], p: [0, doi(g) - HA, 0] } }); };
      a.di({ x: a.nha.x, z: a.nha.z, yaw: gan(a.yaw, f(0)[2]) }, 104, { cao: .26, ease: 'lin' }); a.dong({ ...moiChan({ s: 0, p: [0, .14, 0] }), duoi: { s: 0, p: [0, 0, .2] }, xu: { p: [0, -.32, 0] }, dau: {} }, 92, 'in'); await a.dong({ than: { p: [0, -HA, 0] } }, 105, 'in'); a.nghiK = 0; a.n++; H.bui(a.noi('chan'), 6); a.nhun(.84, 60).then(() => a.nhun(1, 110, 'back'));
      await tw(100, k => lan(-.45 * (1 - (1 - k) * (1 - k))), 'lin'); // lấy đà lùi
      ngo(q, .34, 1.13, 380); await tw(200 + L * 29, k => { const s = -.45 + (L + .45) * (k * k * .55 + k * .45); lan(s); if (k * L > bui) { bui += .55; vangSau(a, p, 2, 1.4, .15); H.bui([p.x, 0, p.z], 4); } }, 'lin');
      c.va = false; const n0 = q.loeN, xong = c.trung(), trung = q.loeN !== n0; a.nham(1); if (trung) { const m = a.noi('tam').lerp(q.noi('tam'), .5); m.y += .1; H.no(m, 'dat', { n: 22, luc: 3.4, len: 4.2, to: 1.4 }); H.bui([m.x, 0, m.z], 8); cam.rung(.13); SAN.chamLai(.3, 90); } else c.va = true; a.dong({ goc: { s: [1.18, 1.12, .7] } }, 45).then(() => a.dong({ goc: {} }, 220, 'back')); await wait(55);
      const s1 = Math.max(.3, L - 2.3); await tw(255, k => lan(L + (s1 - L) * k, SIN(k * PI) * .95), 'lin'); H.bui([p.x, 0, p.z], 6); a.dong({ goc: { s: [1.12, .8, 1.12] } }, 50).then(() => a.dong({ goc: {} }, 180, 'back')); cam.ve(440); // dội lên không
      await tw(80 + s1 * 42, k => lan(s1 * (1 - (k * 1.45 - k * k * .45))), 'lin');
      // chân bật ra, xoay mòng mòng
      lan(0); if (a.song) a.nghiK = 1; H.bui(a.noi('chan'), 5); a.dong({ ...moiChan({}), duoi: {}, xu: {} }, 180, 'back'); a.dong({ than: {} }, 140, 'back'); a.di({ x: a.nha.x, z: a.nha.z, yaw: a.nha.yaw }, 190, { cao: .2, ease: 'lin' }); await wait(110);
      if (a.song) await tw(230, k => { if (!a.song) return; const e = 1 - k; a.dat({ than: { r: [COS(k * 12.6) * 11 * e, 0, SIN(k * 12.6) * 17 * e] }, dau: { r: [COS(k * 12.6 - 1) * 8 * e, SIN(k * 12.6 - 1) * 14 * e, 0] } }); }, 'lin'); mo(a); await xong; a.ve(60); await wait(64);
    },

    // ---- Đập Heo: run bần bật, bụng phình đầy xu, nhảy vọt lên giữa đám địch rồi dộng xuống vỡ tan; lát sau lành lặn hiện về ----
    async dapheo(c) {
      const { a, ds, H, cam, S } = c, p = a.g.position, tn = S.bien && S.bien.kn, g0 = cam.goc0().goc, CAO = 34, gm = gocMat(a, g0, 20, 6.6), C = choRoi(a, ds, g0, gm, CAO);
      const M = ds.flatMap(q => { const w = q.g.position; return [[w.x, -.2, w.z, .5], [w.x, q.diem.cao, w.z, .5, 34]]; }), tren = vuaKhung([...M, [C.x, -.2, C.z, .8], [C.x, 3.55, C.z, .7, 4], [p.x + (C.x - p.x) * .25, 2.95, p.z + (C.z - p.z) * .25, .5]], C.goc, CAO), duoi = vuaKhung([...M, [C.x, -.25, C.z, 1], [C.x, 1.7, C.z, 1]], C.goc, CAO + 2);
      // cận mặt: heo tự xoay về máy một chút cho thấy mặt
      const lm = gan(0, a.nha.yaw - gm), y0 = a.yaw, ym = gan(y0, gm + clamp(lm, -34, 34)), mat = vuaKhung([[p.x, -.22, p.z, .9], [p.x, 2.02, p.z, .9, 10]], gm, 20, 5.6);
      S.toi(.72, 300); cam.canh({ ...mat, tranh: 0 }, 340); if (tn && tn.c === a) tn.song = Math.min(tn.song, 640); a.nham(1); a.di({ x: a.nha.x, z: a.nha.z, yaw: ym }, 200, { cao: .14 }); a.dong({ dau: { r: [6, 0, 0] } }, 200);
      let no = 0; await tw(660, k => { const r = .35 + k * .65, z = k * .66, ph = 1 + .24 * em(k) + .035 * SIN(z * 34) * k; a.dat({ goc: { s: [ph, ph * (1 - .05 * SIN(z * 34) * k), ph] }, than: { r: [SIN(z * 71) * 2.4 * r, 0, SIN(z * 88) * 4.6 * r], p: [SIN(z * 95) * .018 * r, 0, 0] }, xu: { p: [0, Math.abs(SIN(z * 27)) * .1 * r, 0], r: [0, 0, SIN(z * 41) * 15 * r] } }); if (k > .4 + no * .17 && no < 4) { no++; H._hatNem('xu', a.noi([0, 1.4, .13]).toArray(), ['#ffffff'], 2 + (no > 2), .9, 3.4, .32, { l: .7 }); } }, 'lin');
      a.nham(0); a.dong({ goc: { s: [1.42, .78, 1.42] }, than: {}, dau: { r: [-8, 0, 0] }, xu: {} }, 120); cam.canh({ ...tren, tranh: 0 }, 500); await wait(150);
      // vọt lên, quay mặt chếch về máy cho thấy mặt lúc ở trên không
      H.bui(a.noi('chan'), 9); a.n++; const x0 = p.x, z0 = p.z, yb = a.yaw, y1 = gan(yb, C.goc + (gan(0, yb - C.goc) >= 0 ? 38 : -38)); a.dong({ goc: { s: [1.1, 1.42, 1.1] }, ...moiChan({ r: [30, 0, 0] }) }, 130).then(() => a.dong({ goc: { s: 1.18 }, tayT: { r: [-50, 0, 20] }, tayP: { r: [-50, 0, -20] }, chanT: { r: [40, 0, 14] }, chanP: { r: [40, 0, -14] } }, 240));
      await tw(430, k => { const e = em((k - .16) / .84); p.set(x0 + (C.x - x0) * e, 1.025 * (SIN(k * PI / 2) + em(k)), z0 + (C.z - z0) * e); a.yaw = yb + (y1 - yb) * e; }, 'lin'); await tw(95, k => { p.y = 2.05 + .06 * SIN(k * PI); });
      a.nham(1); a.dong({ goc: { s: [1.12, 1.4, 1.12] }, ...moiChan({ r: [0, 0, 0] }) }, 90); cam.canh({ ...duoi, tranh: 0 }, 180, 'in'); await tw(135, k => { p.y = 2.05 * (1 - k * k); }, 'lin');
      // vỡ
      a.dat({ goc: { s: [1.6, .5, 1.6] } }); p.y = 0; cam.rung(.26); await wait(48); a.lat.scale.setScalar(1e-3); a.dat({ goc: {} });
      const m = [C.x, .6, C.z], vang = +a.u.evo === 1, mau = vang ? ['#f0b92c', '#f9d866', '#c98d14'] : undefined; H.no(m, 'manh', { n: 40, luc: 4.6, len: 5.2, to: 1.5, mau }); H._hatNem('manh', m, mau || ['#ea7a62', '#f9b196', '#d9604a'], 12, 3.4, 5.6, .56, { l: 1.15 }); H.bui([C.x, 0, C.z], 12); H.vong([C.x, .05, C.z], '#f7c52e', 2.6, { ms: 440, day: .19 }); H.muaXu(m, ds.map(q => q.noi('tam'))); S.chamLai(.25, 110);
      await wait(610); S.toi(0, 320); c.va = false; const xong = [];
      for (let i = 0; i < ds.length; i++) { const q = ds[i], n0 = q.loeN; xong.push(c.trung(i)); if (q.loeN !== n0) { const t = q.noi('tam').lerp(cam.c.position, .06); H.no(t, 'xu', { n: 7, luc: 2.4, len: 3.2, to: 1.15 }); H._hatNem('vien', t.toArray(), HI_MAU.dien, 5, 2.4, 3, .15, { sang: 1.2, l: .5 }); } else c.va = true; await wait(75); c.va = false; }
      cam.ve(460);
      // lành lặn hiện về
      a.ve(1); a.n++; p.set(a.nha.x, 0, a.nha.z); a.yaw = a.nha.yaw; mo(a); await wait(16); a.dat({ xu: { p: [0, 1, 0], s: 0 } }); H.no([p.x, .7, p.z], 'dat', { n: 12, luc: 2, len: 2.8, to: 1.2 }); await tw(200, k => a.lat.scale.setScalar(Math.max(1e-3, k)), 'back'); a.lat.scale.setScalar(1);
      a.dong({ dau: { r: [-12, 0, 0] }, than: { r: [-8, 0, 0] } }, 120); a.di({ x: a.nha.x, z: a.nha.z }, 290, { cao: .5, ease: 'lin' }); await tw(290, k => a.dat({ xu: { p: [0, .95 * (1 - k * k), 0], r: [k * 720, 0, 0], s: Math.min(1, k * 4) * (1.7 - .7 * k) } }), 'lin'); a.dat({ xu: {} }); H._sao(a.noi([0, 1.4, .13]).toArray(), ['#ffd84e', '#fff3b8'], .7, 5); await a.nhun(.84, 70); a.ve(170, 'back'); await Promise.all(xong); await wait(60);
    },
  };
}
