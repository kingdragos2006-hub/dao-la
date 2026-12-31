// ===== Bộ máy âm thanh =====
// Nhạc tự tổng hợp bằng mã, không tải file nào. Tiếng nút và chiêu thức là tiếng thu thật, tải từng gói lúc cần (tiengthu.js). Ba lớp:
//   DSP: hàm trả về mảng mẫu Float32Array (dây gảy, sáo, trống, tiếng ồn lọc...). Chạy được cả ngoài trình duyệt nên đo thử được
//   Am: khung âm thanh của trình duyệt. Hai đường riêng cho nhạc và tiếng, vang chung, rồi qua một bộ nén cuối cho khỏi vỡ
//   Nhac (nhac.js) xếp nốt theo bản nhạc, TG (tieng.js) là kho tiếng động
// taoDSP, taoNhacCu (và taoTieng ở tieng.js) không dùng gì bên ngoài: chữ của chúng còn được gửi sang một luồng phụ để làm mẫu mà không giật hình
function taoDSP() {
  const { sin, cos, exp, pow, tan, abs, min, max, sqrt, PI, round } = Math, SR = 44100, TAU = PI * 2, moi = d => new Float32Array(max(1, d * SR | 0)), kep = (v, a, b) => max(a, min(b, v)), tut = T => exp(-1 / (T * SR)); // tut: hệ số nhân mỗi mẫu để tắt dần theo hằng số T giây
  const xuc = s => { s = (s * 2654435761 >>> 0) || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };
  // bảng sóng một vòng: hoà âm thứ k có độ lớn H[k]
  const NB = 2048, bang = H => { const t = new Float32Array(NB + 1); H.forEach((a, k) => { if (a) for (let i = 0; i <= NB; i++) t[i] += a * sin(TAU * (k + 1) * i / NB); }); return t; }, SIN = bang([1]), doc = (t, p) => { p = (p - Math.floor(p)) * NB; const i = p | 0; return t[i] + (t[i + 1] - t[i]) * (p - i); };
  // bộ lọc trạng thái (thấp, dải, cao). dat(): đổi tần số, gọi thưa cũng được
  class Loc { constructor(f = 1000, q = 1) { this.a = this.b = 0; this.dat(f, q); } dat(f, q) { const g = this.g = tan(PI * min(.49, f / SR)); this.k = 1 / q; this.h = 1 / (1 + g * (g + this.k)); return this; } buoc(x) { const g = this.g, v3 = x - this.b, v1 = this.h * (this.a + g * v3), v2 = this.b + g * v1; this.a = 2 * v1 - this.a; this.b = 2 * v2 - this.b; this.bp = v1 * this.k; this.lp = v2; this.hp = x - this.bp - v2; return this; } }
  // nâng hoặc hạ quanh một tần số (dB)
  function dinh(y, f, db, q = 1) { const A = pow(10, db / 40), w = TAU * f / SR, al = sin(w) / 2 / q, c = cos(w), a0 = 1 + al / A, b0 = (1 + al * A) / a0, b1 = -2 * c / a0, b2 = (1 - al * A) / a0, a2 = (1 - al / A) / a0; let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let i = 0; i < y.length; i++) { const x = y[i], v = b0 * x + b1 * x1 + b2 * x2 - b1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = v; y[i] = v; } return y; }
  function bot(y, f, cao) { const a = exp(-TAU * f / SR), b = 1 - a; let l = 0; if (cao) for (let i = 0; i < y.length; i++) { l = l * a + y[i] * b; y[i] -= l; } else for (let i = 0; i < y.length; i++) y[i] = l = l * a + y[i] * b; return y; } // lọc một bậc: cao = 1 là bỏ phần trầm
  function em(y, vao = .002, ra = .02) { const n = y.length, a = min(n, vao * SR | 0), b = min(n, ra * SR | 0); for (let i = 0; i < a; i++) y[i] *= i / a; for (let i = 0; i < b; i++) y[n - 1 - i] *= i / b; return y; }
  function chuan(y, p = .9) { let m = 1e-9; for (let i = 0; i < y.length; i++) { const a = abs(y[i]); if (a > m) m = a; } const k = p / m; for (let i = 0; i < y.length; i++) y[i] *= k; return y; }
  // chỉnh theo độ to tai nghe thấy: khúc 50 ms to nhất, phần dưới 150 Hz tính nhẹ đi. to: mức muốn có
  function toVua(y, to = .16, p = .95) { const z = bot(Float32Array.from(y), 150, 1), w = 2205; let s = 0, m = 1e-9, d = 1e-9; for (let i = 0; i < z.length; i++) { s += z[i] * z[i]; if (i >= w) s -= z[i - w] * z[i - w]; if (s > m) m = s; const a = abs(y[i]); if (a > d) d = a; } const k = min(to / sqrt(m / w), p / d); for (let i = 0; i < y.length; i++) y[i] *= k; return y; }

  // ---- nhạc cụ ----
  /* dây gảy: một vòng trễ có lọc. tat: ngân bao lâu (giây), vi: gảy cách ngựa đàn mấy phần, toi: 0 sáng tới 1 tối, mong: móng gảy sáng tới hoạ âm thứ mấy, hoi: phần tiếng sột của móng */
  function day(f, { d = 3, tat = 3, vi = .13, toi = .3, mong = 4, hoi = .5, hat = 1 } = {}) {
    const y = moi(d), R = xuc(hat * 97 + f * 3 | 0), b = toi * .5, g = pow(10, -3 / (f * tat)), D = SR / f - b, N = Math.floor(D - .3), fr = D - N, al = (1 - fr) / (1 + fr), L = new Float32Array(N); let l = 0, tb = 0; const c = 1 - exp(-TAU * mong * f / SR); for (let v = 0; v < 3; v++) for (let i = 0; i < N; i++) { l += ((i ? 0 : N * .5) + (R() * 2 - 1) * hoi - l) * c; L[i] = l; } const E = L.slice(), v = max(1, N * vi | 0); for (let i = 0; i < N; i++) { L[i] = E[i] - E[(i + N - v) % N]; tb += L[i]; } tb /= N; for (let i = 0; i < N; i++) L[i] -= tb;
    let p = 0, x1 = 0, f1 = 0, a1 = 0; const c0 = g * (1 - b), c1 = g * b; for (let i = 0; i < y.length; i++) { const o = L[p], w = c0 * o + c1 * x1; x1 = o; const a = al * w + f1 - al * a1; f1 = w; a1 = a; L[p] = a; if (++p === N) p = 0; y[i] = o; } return em(bot(y, 70, 1), .001, min(.4, d * .2));
  }
  const tranh = f => chuan(dinh(dinh(dinh(day(f, { d: 3.2, tat: kep(5.2 - f / 260, 1.5, 4.4), vi: .13, toi: .14, mong: 5, hoi: .7 }), 300, 4, 1), 1100, 2, .9), 5600, -3, .7));
  const nguyet = f => chuan(bot(dinh(dinh(day(f, { d: 1.9, tat: kep(2.4 - f / 500, .7, 1.9), vi: .25, toi: .45, mong: 3, hoi: .5, hat: 2 }), 330, 5, 1.4), 900, 3, 1), 5200));
  const tram = f => chuan(bot(dinh(day(f, { d: 1.7, tat: 1.9, vi: .3, toi: .8, mong: 2, hoi: .3, hat: 3 }), 180, 3, 1), 1500));
  // đường rung và độ nở của tiếng ngân, tính thưa 32 mẫu một lần
  const rungDuoc = (f, lam) => { const n = 32; let q = f / SR, a = 0, b = 0; return i => { if (i % n === 0) [q, a, b] = lam(i / SR); return [q, a, b]; }; };
  // đàn bầu: gần như một tiếng sin ngân dài, rung chậm dần vào
  function bau(f) { const y = moi(3.6), H = [[1, 1, 3.2], [2, .42, 2], [3, .2, 1.3], [4, .09, .8], [5, .05, .5]].map(([k, a, T]) => ({ k, a, r: tut(T / 2.4) })), R = xuc(f | 0), rn = tut(.006); let ph = 0, q = f / SR, e = .125; for (let i = 0; i < y.length; i++) { if (i % 32 === 0) { const t = i / SR; q = f * (1 + .0075 * kep((t - .25) * 2, 0, 1) * sin(TAU * 5.1 * t)) / SR; } ph += q; let s = (R() - .5) * 2 * e; e *= rn; for (const h of H) { s += h.a * doc(SIN, h.k * ph); h.a *= h.r; } y[i] = s; } return chuan(em(y, .004, .5)); }
  // sáo trúc: hoà âm thưa, hơi thở, đầu nốt có tiếng gió. Hai bảng sóng: tối và sáng, rung thì trộn qua lại
  function sao(f) { const cat = H => H.map((a, k) => f * (k + 1) < 14000 ? a : 0), A = bang(cat([1, .2, .1, .025, .015])), B = bang(cat([1, .4, .24, .075, .045])), y = moi(3.6), R = xuc(f * 7 | 0), L = new Loc(min(9000, f * 2), 1.6); let ph = 0, q = f / SR, m = .5, to = 0, w0 = .57; for (let i = 0; i < y.length; i++) { if (i % 32 === 0) { const t = i / SR, r = kep((t - .28) * 2, 0, 1), v = sin(TAU * 5.3 * t); q = f * (1 - .012 * exp(-t / .03) + .006 * r * v) / SR; m = .5 - .3 * r * v; to = (1 - exp(-t / .028)) * (1 + .07 * r * v); w0 = .07 + .5 * exp(-t / .035); } ph += q; const a = doc(A, ph), b = doc(B, ph); y[i] = (a + (b - a) * m) * to + L.buoc(R() * 2 - 1).bp * w0; } return chuan(em(y, .012, .3)); }
  // kèn bầu: răng cưa qua hai cộng hưởng mũi, chỉ dùng ở trận trùm
  function ken(f) { const n = min(24, 9000 / f | 0), A = bang(Array.from({ length: n }, (_, k) => 1 / pow(k + 1, .9))), y = moi(2.6); let ph = 0, q = f / SR, to = 0; for (let i = 0; i < y.length; i++) { if (i % 32 === 0) { const t = i / SR; q = f * (1 - .02 * exp(-t / .025) + .008 * kep((t - .2) * 3.3, 0, 1) * sin(TAU * 5.8 * t)) / SR; to = 1 - exp(-t / .02); } ph += q; y[i] = doc(A, ph) * to; } return chuan(em(bot(dinh(dinh(y, 1150, 7, 1.6), 2500, 3, 1.8), 4200), .01, .2)); }
  // cộng một chùm tiếng tắt dần: P = [tần số, độ lớn, hằng số tắt, nở]; tu: từ giây nào; ha: đầu nốt cao hơn bao nhiêu phần
  function chum(y, P, tu = 0, ha = 0, tha = .05) { const i0 = tu * SR | 0; for (const [f, a, T, no] of P) { const r = tut(T), n = min(y.length, i0 + T * 7 * SR | 0), rh = tut(tha), rn = no ? tut(no) : 0; let A = a, h = ha, ph = 0, k = 1; const q = f / SR; if (f < SR * .45) for (let i = i0; i < n; i++) { ph += q * (1 + h); h *= rh; k *= rn; y[i] += A * (1 - k) * doc(SIN, ph); A *= r; } } return y; }
  // thêm một cú ồn tắt dần: loai lp, bp, hp
  function on(y, { f = 1000, f1 = f, q = 1, a = 1, T = .05, tu = 0, d = 0, vao = 0, loai = 'bp', hat = 1 }) { const R = xuc(hat * 131 + f | 0), L = new Loc(f, q), i0 = tu * SR | 0, n = min(y.length, i0 + (d || T * 7) * SR | 0), r = tut(T), dl = d || T * 7; let A = a; for (let i = i0; i < n; i++) { const u = (i - i0) / SR; if (f1 !== f && (i - i0) % 32 === 0) L.dat(f * pow(f1 / f, min(1, u / dl)), q); L.buoc(R() * 2 - 1); y[i] += A * L[loai] * (vao ? min(1, u / vao) : 1); if (!vao || u > vao) A *= r; } return y; }
  // tiếng quét cao độ: f tới f1 trong d giây
  function quet(y, { f = 400, f1 = f, d = .2, a = 1, T = d, tu = 0, vao = .004, song = SIN, rung = 0, nr = 6, cong = 1 }) { const i0 = tu * SR | 0, n = min(y.length, i0 + d * SR | 0); let ph = 0, q = f / SR, A = 0; for (let i = i0; i < n; i++) { if ((i - i0) % 16 === 0) { const u = (i - i0) / SR, k = u / d; q = f * pow(f1 / f, pow(k, cong)) * (1 + rung * sin(TAU * nr * u)) / SR; A = a * min(1, u / vao) * exp(-u / T) * min(1, (d - u) / .012); } ph += q; y[i] += A * doc(song, ph); } return y; }
  // đàn t'rưng: ống tre
  function trung(f) { const y = moi(.9), T = kep(.36 - f / 5200, .12, .34); chum(y, [[f, 1, T], [f * 2.01, .1, T / 3], [f * 3.9, .22, .045]]); on(y, { f: 3000, q: .7, a: .6, T: .003, hat: f | 0 }); return chuan(em(y, .0008, .1)); }
  // chuông nhỏ mùa đông: trong, sáng ấm, ngân chừng 1,5 giây
  function chuong(f) { const y = moi(2.2), T = kep(1.65 - f / 4600, .9, 1.65); chum(y, [[f, 1, T], [f * 2.005, .44, T * .64], [f * 2.985, .22, T * .38], [f * 4.18, .12, T * .22], [f * 5.42, .06, T * .14]]); on(y, { f: min(7600, f * 3.1), q: 1.5, a: .24, T: .004, hat: f * 13 | 0 }); return chuan(em(bot(y, 180, 1), .001, .28)); }
  // cồng: các hoạ âm lệch nhau, chùm cao nở sau
  function cong(f) { return chuan(em(chum(moi(5), [[1, 1, 2.6, .006], [1.004, .5, 2.4, .006], [1.5, .55, 1.9, .006], [1.98, .5, 1.6, .02], [2.44, .3, 1.2, .05], [2.95, .24, .9, .05], [3.61, .16, .7, .06], [4.2, .1, .5, .06]].map(([k, a, T, n]) => [f * k, a, T, n]), 0, .012, .12), .002, .9)); }
  // tiếng nền ngân mãi: mọi tần số khít một vòng 4 giây nên lặp không vấp
  function nen(f) { const n = 4 * SR, y = new Float32Array(n), A = bang([1, .31, .154, .095, .065, .048]), g = round(f * 4) / 4; for (const [d, a] of [[-.25, .5], [0, 1], [.25, .5]]) { const q = (g + d) / SR; for (let i = 0; i < n; i++) y[i] += a * doc(A, q * i); } return chuan(y); }
  // ---- bộ gõ ----
  const trongDa = (f0, f1, T, d, o, sang) => { const y = chum(moi(d), [[f1, 1, T], [f1 * 1.59, .5, T / 1.6], [f1 * 2.3, .22, T / 3]], 0, f0 / f1 - 1, .035); return chuan(em(on(y, { f: sang, q: .8, a: o * 1.6, T: .018, loai: 'lp', hat: f0 | 0 }), .0008, .1)); };
  const goKho = (P, o, f, d) => chuan(em(on(chum(moi(d), P), { f, q: 1.5, a: o * 1.5, T: .006, hat: f | 0 }), .0006, .03));
  const xeng = (n, f, T, d, tan) => { const y = moi(d), R = xuc(n * 31 + f | 0); for (let h = 0; h < n; h++) chum(y, [0, 1, 2].map(() => [f * (1 + R() * 1.1), (h ? .3 + R() * .5 : 1) * (.4 + R() * .6), T * (.6 + R() * .8)]), h ? R() * tan : 0); return chuan(em(y, .0008, .04)); };
  const xuyt = (f, T, d, vao = 0) => chuan(em(on(moi(d), { f, q: .9, T, d, vao, loai: 'hp', hat: T * 1e4 | 0 }), .0005, .05));
  // ---- tiếng nơi chốn, lặp vòng ---- khúc cuối trộn dần sang khúc đầu cho liền
  function vong(d, hat, lam) { const y = moi(d + 1.2), n = d * SR | 0, m = y.length - n, f = lam(xuc(hat)); for (let i = 0; i < y.length; i++) y[i] = f(i / SR, i); const o = y.slice(0, n); for (let i = 0; i < m; i++) { const k = i / m; o[i] = y[i] * sqrt(k) + y[n + i] * sqrt(1 - k); } return chuan(o); }
  // vang của một sân làng nhỏ (giữ nguyên cho nhạc): hai tai khác nhau, tiếng cao tắt trước
  function vang(d = 1.7) { return [1, 2].map(s => { const y = on(moi(d), { f: 5700, f1: 900, q: .6, T: d * .15, d, vao: .012, loai: 'lp', hat: s * 733 }); for (const [t, a] of [[.017 + s * .004, .5], [.031 + s * .006, .35], [.052 - s * .003, .28]]) y[t * SR | 0] += a; return bot(y, 170, 1); }); }
  // vang sân đình riêng cho hiệu ứng tiếng: chừa 16 ms đầu cho cú chạm bật sắc giòn, sau đó mở 7 cặp phản xạ tường hai tai lệch nhau và đuôi hai tầng sáng lấp lánh + ngân sâu rộng, cắt trầm dưới 290 Hz khỏi đục
  function vangTieng(d = 2.65) {
    const som = [
      [[.016, .62], [.026, -.52], [.039, .45], [.054, -.38], [.071, .31], [.089, -.24], [.106, .18]],
      [[.019, -.60], [.031, .50], [.045, -.44], [.061, .37], [.079, -.30], [.097, .23], [.115, -.17]],
    ];
    return [0, 1].map(s => {
      const y = moi(d), e = moi(d);
      for (const [t, a] of som[s]) e[t * SR | 0] += a;
      bot(e, 8200);
      for (let i = 0; i < y.length; i++) y[i] = e[i];
      on(y, { f: 10500, f1: 3400, q: .65, a: .85, T: .48, d: min(d, 2.1), tu: .018, vao: .02, loai: 'lp', hat: (s + 1) * 919 });
      on(y, { f: 3400, f1: 1050, q: .6, a: .72, T: .86, d, tu: .034, vao: .048, loai: 'lp', hat: (s + 1) * 1367 });
      return chuan(em(bot(y, 290, 1), .001, .32), .9);
    });
  }
  return { SR, TAU, moi, xuc, bang, doc, SIN, Loc, dinh, bot, em, chuan, toVua, day, tranh, nguyet, tram, bau, sao, ken, trung, chuong, cong, nen, chum, on, quet, trongDa, goKho, xeng, xuyt, vong, vang, vangTieng, kep };
}
// bộ nhạc cụ. lam: có cao độ, lấy mẫu cách nhau 3 nửa cung; go: bộ gõ; vong: tiếng nơi chốn lặp vòng. ngan: ngân thêm bao lâu sau khi hết nốt; hoi: giữ hơi tới hết nốt mới tắt
function taoNhacCu(D) {
  const { trongDa, goKho, xeng, xuyt, vong, Loc, TAU } = D, { sin, pow, PI } = Math;
  return {
    tranh: { lam: D.tranh, ngan: 1.1 }, nguyet: { lam: D.nguyet, ngan: .25 }, tram: { lam: D.tram, ngan: .12 }, bau: { lam: D.bau, ngan: .5 }, sao: { lam: D.sao, hoi: 1, ngan: .09 }, ken: { lam: D.ken, hoi: 1, ngan: .07 }, trung: { lam: D.trung, ngan: .6 }, chuong: { lam: D.chuong, ngan: 1.45 }, cong: { lam: D.cong, ngan: 4 }, nen: { lam: D.nen, lap: 1, hoi: 1, ngan: .9, vao: .7 },
    t_cai: { go: () => trongDa(200, 88, .24, .9, .9, 1100) }, t_de: { go: () => trongDa(290, 172, .11, .5, .8, 2200) }, t_com: { go: () => trongDa(210, 118, .19, .7, .45, 1300) }, mo: { go: () => goKho([[760, 1, .034], [1190, .5, .02]], .5, 1500, .2) }, phach: { go: () => goKho([[1850, .8, .014], [2700, .5, .009]], .9, 2600, .12) }, tang: { go: () => goKho([[520, .9, .02], [1330, .6, .012]], .8, 1900, .14) },
    senh: { go: () => xeng(4, 4300, .05, .3, .05) }, luclac: { go: () => D.chuan(D.em(D.on(xeng(5, 5800, .036, .2, .028), { f: 8200, q: .9, a: .18, T: .022, loai: 'hp', hat: 583 }), .0008, .04)) }, chum: { go: () => xuyt(6200, .22, .8) }, lac: { go: () => xuyt(7000, .03, .14, .008) }, suot: { go: () => xuyt(4200, .4, 1.6, .25) },
    song: { vong: () => vong(9, 11, R => { const L = new Loc(400, .6), M = new Loc(2600, .7); let a = 0, b = 0; return (t, i) => { if (i % 64 === 0) { a = pow(sin(PI * t / 9), 2); b = pow(sin(PI * (t / 9 + .42)), 2); L.dat(380 + 700 * a, .6); } const x = R() * 2 - 1; return L.buoc(x).lp * (.25 + a) + M.buoc(x).bp * b * b * .22; }; }) },
    gio: { vong: () => vong(9, 12, R => { const L = new Loc(500, 2.2); let v = 0; return (t, i) => { if (i % 64 === 0) { const a = .5 + .5 * sin(TAU * t / 9), b = .5 + .5 * sin(TAU * t / 4.5 + 1); L.dat(320 + 420 * a + 160 * b, 2.2); v = .35 + .65 * a * b; } return L.buoc(R() * 2 - 1).bp * v; }; }) },
    lua: { vong: () => vong(8, 15, R => { const L = new Loc(210, .75), M = new Loc(2700, 1.6), P = new Loc(5400, 1.6); let p1 = 0, p2 = 0; return (t, i) => { if (i % 48 === 0) { const a = .55 + .45 * sin(TAU * t / 4 + .7 * sin(TAU * t / 8)); L.dat(165 + 130 * a, .75); if (R() < .024) { p1 = .4 + R() * .6; M.dat(2200 + R() * 2400, 1.8); } if (R() < .042) p2 = .25 + R() * .5; } p1 *= .992; p2 *= .984; const x = R() * 2 - 1; return L.buoc(x).lp * .42 + M.buoc(x).bp * p1 * .75 + P.buoc(x).hp * p2 * .42; }; }) },
    de: { vong: () => vong(6, 13, R => { let g1 = 0, g2 = 0; const g = (t, n, le) => { const u = (t * n + le) % 1; return u < .42 ? pow(sin(PI * (t * 28 % 1)), 2) * sin(PI * u / .42) : 0; }; return (t, i) => { if (i % 32 === 0) { g1 = g(t, 1.5, 0); g2 = .5 * g(t, 1, .4); } return g1 * D.doc(D.SIN, 4180 * t) + g2 * D.doc(D.SIN, 4620 * t) + (R() - .5) * .015; }; }) },
    ech: { vong: () => vong(8, 14, () => { const A = D.bang([1, .6, .1, .4]), K = [[.6, 210, 1], [.95, 210, .8], [3.1, 168, .7], [3.5, 168, .6], [5.2, 236, .5], [5.5, 236, .5], [5.8, 236, .4]]; return t => { let s = 0; for (const [t0, f, a] of K) { const u = t - t0; if (u > 0 && u < .2) s += a * sin(PI * u / .2) * (.5 + .5 * sin(TAU * 38 * u)) * D.doc(A, f * u); } return s; }; }) },
  };
}
const DSP = taoDSP(), NHAC_CU = taoNhacCu(DSP);

const Am = {
  ac: null, kho: new Map(), cho: new Set(), hang: [], dang: 0, viec: null, tv: 0, boTho: null, w: undefined, hoat: 0, hong: 0, loi: '', lai: 0, dh: null, soan: 0, maCu: '', doi: new Map(), nang: 0, NANG: 64e6, // cho: khoá đang chờ làm; w: luồng phụ; hoat: số tiếng đang kêu
  gio() { return this.ac.currentTime; },
  // mức người chơi chọn, 0 tới 10. Bản lưu cũ chưa có thì theo nút Tiếng cũ
  mucNhac() { const o = typeof S !== 'undefined' && S && S.opt || {}; return o.nh == null ? 6 : clamp(+o.nh || 0, 0, 10); },
  mucTieng() { const o = typeof S !== 'undefined' && S && S.opt || {}; return o.tg == null ? 8 : clamp(+o.tg || 0, 0, 10); },
  tat() { return !this.mucNhac() && !this.mucTieng(); },
  // ghi lại lỗi gần nhất của phần âm thanh, soi() chép vào bản lưu
  ghiLoi(o, e) { const m = o + ': ' + String(e && e.message || e).slice(0, 90); if (this.loi !== m) { this.loi = m; console.warn('âm thanh', m); } },
  // mở đường tiếng. Hỏng thì bỏ hẳn cái dở dang, lần chạm sau thử lại, tối đa ba lần
  mo() {
    if (this.ac) return true; if (this.hong > 2) return false; const K = window.AudioContext || window.webkitAudioContext; if (!K) { this.hong = 9; this.ghiLoi('mở', 'không có AudioContext'); return false; }
    let c = null; try { try { c = new K({ latencyHint: 'interactive' }); } catch (e) { c = new K(); } this.dung(c); return true; } catch (e) { this.hong++; this.ghiLoi('mở', e); this.ac = null; try { if (c && c.close) c.close().catch(() => {}); } catch (_) {} return false; }
  },
  // dựng đường tiếng: nhạc giữ nguyên một nhánh độc lập, hiệu ứng tiếng đi nhánh riêng (lọc sạch đục 380 Hz, nâng sắc nét 3.3 kHz + thoáng leng keng 7.2 kHz, nén vừa giữ lực chạm, vang sân đình đi thẳng vào chốt chặn mềm để ngân rộng mà không vỡ). Phần nào máy không chịu thì bỏ riêng phần đó, nhạc và tiếng vẫn ra loa
  dung(c) {
    this.ac = c; this._nhoDen = 0; this._nhoMuc = 1;
    const g = v => { const n = c.createGain(); n.gain.value = v; return n; }, ra = this.ra = g(.82), tiengRa = this.tiengRa = g(.82);
    let cong = c.destination;
    try {
      const nen = c.createDynamicsCompressor(); nen.threshold.value = -11; nen.knee.value = 9; nen.ratio.value = 7; nen.attack.value = .004; nen.release.value = .2; // nhạc giữ đúng bộ nén cũ
      const nenT = c.createDynamicsCompressor(); nenT.threshold.value = -8.5; nenT.knee.value = 10; nenT.ratio.value = 3.8; nenT.attack.value = .016; nenT.release.value = .13; // tiếng nén chậm 16 ms để cú chạm bật sắc giòn mà vẫn gọn sạch
      const cat = c.createWaveShaper(), cu = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = (i / 1024 - 1) * 2, a = Math.abs(x); cu[i] = Math.sign(x) * (a < .7 ? a : .7 + .24 * Math.tanh((a - .7) / .24)); } cat.curve = cu; const nua = g(.5); nen.connect(nua); nenT.connect(nua); nua.connect(cat); cat.connect(c.destination); ra.connect(nen); tiengRa.connect(nenT); cong = nua;
    } catch (e) { this.ghiLoi('nén', e); ra.connect(c.destination); tiengRa.connect(c.destination); }
    this.ep = g(1); this.nhac = g(0); this.nhac.connect(this.ep); this.ep.connect(ra); this.nhacV = g(0); this.epV = g(1); this.nhacV.connect(this.epV);
    this.tieng = g(0); this.tiengV = g(0);
    // làm sạch phần trầm đục (380 Hz) và đẩy độ sắc giòn (3.3 kHz) + độ leng keng thoáng (7.2 kHz) cho loa điện thoại
    let okLoc = 0;
    if (c.createBiquadFilter) try {
      const e0 = c.createBiquadFilter(); e0.type = 'highpass'; e0.frequency.value = 65; e0.Q.value = .7;
      const e1 = c.createBiquadFilter(); e1.type = 'peaking'; e1.frequency.value = 380; e1.Q.value = .95; e1.gain.value = -3;
      const e2 = c.createBiquadFilter(); e2.type = 'peaking'; e2.frequency.value = 3300; e2.Q.value = .85; e2.gain.value = 2.4;
      const e3 = c.createBiquadFilter(); e3.type = 'highshelf'; e3.frequency.value = 7200; e3.gain.value = 2.2;
      this.tieng.connect(e0); e0.connect(e1); e1.connect(e2); e2.connect(e3); e3.connect(tiengRa); okLoc = 1;
    } catch (e) { this.ghiLoi('lọc tiếng', e); }
    if (!okLoc) this.tieng.connect(tiengRa);
    // tiếng vang bắt buộc phải đúng tốc độ mẫu của máy: máy tính hay chạy 44100, điện thoại phần lớn 48000, sai là trình duyệt báo lỗi ngay
    const taoVang = l => { const v = c.createConvolver(), R = c.sampleRate, k = DSP.SR / R, n = Math.floor((l[0].length - 1) / k), im = c.createBuffer(2, n, R); l.forEach((a, i) => { const y = im.getChannelData(i); for (let q = 0; q < n; q++) { const u = q * k, j = u | 0; y[q] = a[j] + (a[j + 1] - a[j]) * (u - j); } }); v.buffer = im; return v; };
    try { const v = taoVang(DSP.vang()), vr = g(.5); this.epV.connect(v); v.connect(vr); vr.connect(ra); } catch (e) { this.ghiLoi('vang', e); }
    try { const vT = taoVang(DSP.vangTieng()), vrT = g(.68); this.tiengV.connect(vT); vT.connect(vrT); vrT.connect(cong); } catch (e) { this.ghiLoi('vang', e); }
    this.chinh(1);
  },
  chinh(ngay) { if (!this.ac) return; const t = this.gio(), k = v => Math.pow(v / 10, 1.6), d = (n, v) => { n.gain.cancelScheduledValues(t); if (ngay) n.gain.setValueAtTime(v, t); else n.gain.setTargetAtTime(v, t, .05); }; const a = k(this.mucNhac()) * 2, b = k(this.mucTieng()) * 1.62; d(this.nhac, a); d(this.nhacV, a); d(this.tieng, b); d(this.tiengV, b); },
  // ép nhạc nhỏ xuống một lúc cho tiếng quan trọng nghe rõ; không cho cú ép nhẹ đè lên cú ép sâu đang chạy
  nho(k = .4, giay = 1, vao = .02, ra = .28) { if (!this.ac || !this.mucTieng()) return; const t = this.gio(); if (t < (this._nhoDen || 0) && k > (this._nhoMuc || 1)) return; this._nhoMuc = k; this._nhoDen = t + giay; for (const n of [this.ep, this.epV]) { n.gain.cancelScheduledValues(t); n.gain.setTargetAtTime(k, t, vao); n.gain.setTargetAtTime(1, t + giay, ra); } },
  // gọi ở mỗi lần chạm: trình duyệt chỉ cho mở tiếng sau khi người chơi chạm
  dat(k, v) { S.opt[k] = clamp(Math.round(v), 0, 10); S.opt.snd = this.tat() ? 0 : 1; this.day(); this.chinh(); if (this.tat()) setTimeout(() => { if (this.tat()) this.an(1); }, 800); },
  day() {
    if (this.tat()) return; this.hen(); if (!this.mo()) return; const c = this.ac, n = Date.now();
    // máy báo đang chạy mà đồng hồ tiếng đứng im giữa hai lần chạm: đường tiếng đã chết (hay gặp sau cuộc gọi, đổi tai nghe), dựng lại
    if (c.state === 'closed' || c.state === 'running' && this.dh && n - this.dh[1] > 1500 && c.currentTime === this.dh[0]) { this.lai++; this.dh = null; this.ac = null; this.hoat = 0; Nhac.dang = null; Nhac.cu = []; Nhac.ten = ''; if (typeof NhacThu !== 'undefined') NhacThu.xoa(); if (typeof AmbThu !== 'undefined') AmbThu.xoa(); TG.cuoi = {}; try { if (c.state !== 'closed') c.close().catch(() => {}); } catch (e) {} if (!this.mo()) return; } else this.dh = c.state === 'running' ? [c.currentTime, n] : null;
    if (this.ac.state !== 'running' && !(typeof document !== 'undefined' && document.hidden)) try { this.ac.resume().catch(e => this.ghiLoi('chạy', e)); } catch (e) { this.ghiLoi('chạy', e); } Nhac.chay();
  },
  // ---- sổ tình trạng ---- vài giây sau lần chạm đầu, đo xem nhạc có thật sự ra loa không rồi ghi một dòng vào S.nk.am; không đổi thì không ghi lại
  hen() { if (this.soan) return; this.soan = 1; for (const t of [4000, 12000, 40000]) setTimeout(() => this.soi().catch(e => this.ghiLoi('soi', e)), t); },
  async soi() {
    if (!S || !S.nk || document.hidden) return; if (this.ac && this.ac.state !== 'running') { await new Promise(f => setTimeout(f, 1500)); if (document.hidden) return; } const c = this.ac, D = Nhac.dang, ten = Nhac.muon, b = ten ? Nhac.dich(ten) : null; let a = 0, z = 0, d = 0;
    if (c && c.state === 'running') { const t0 = c.currentTime, y = new Float32Array(2048), n = [this.nhac, this.ra].map(q => { const k = c.createAnalyser(); k.fftSize = 2048; q.connect(k); return [q, k]; }), dinh = k => { k.getFloatTimeDomainData(y); let m = 0; for (const v of y) m = Math.max(m, Math.abs(v)); return m; }; for (let i = 0; i < 10; i++) { await new Promise(f => setTimeout(f, 90)); a = Math.max(a, dinh(n[0][1])); z = Math.max(z, dinh(n[1][1])); } for (const [q, k] of n) try { q.disconnect(k); } catch (e) {} d = c.currentTime - t0; }
    const ma = [c ? c.state : 'không mở', c ? c.sampleRate : 0, this.w ? 'phụ' : 'chính', D ? D.ten : 'chưa có bài', a > .002 ? 'có nhạc' : 'nhạc im', d > .3 || !c ? '' : 'đồng hồ đứng', this.loi || ''].join('|'); if (ma === this.maCu) return; this.maCu = ma;
    S.nk.am = [ma, 'nhạc ' + a.toFixed(3) + ' ra ' + z.toFixed(3), 'lúc ' + new Date().toTimeString().slice(0, 5), 'mức ' + this.mucNhac() + '/' + this.mucTieng(), b ? 'mẫu ' + b.mau.filter(k => this.co(k)).length + '/' + b.mau.length : '', 'chờ ' + this.hang.length, 'dựng lại ' + this.lai, 'gói tiếng ' + Object.keys(TiengThu.TEP).filter(g => TiengThu.cho[g] && !TiengThu.loiG[g]).join(' ')].join('; ').slice(0, 320); writeLocal(); if (cloud.st === 'ok' && !cloud.pend) cloudSoon();
  },
  // ẩn trang thì ngừng, hiện lại thì chạy tiếp. Máy có khi lờ lệnh chạy lúc vừa hiện, nên nhắc thêm vài lần rồi đo lại
  an(an) { this.dh = null; if (!an && this.ac && !this.tat()) for (const t of [500, 1500, 3500]) setTimeout(() => { const c = this.ac; if (!c || document.hidden || this.tat()) return; if (c.state === 'suspended' || c.state === 'interrupted') try { c.resume().then(() => { if (typeof Nhac !== 'undefined' && Nhac.may) try { Nhac.buoc(); } catch (_) {} }).catch(() => {}); } catch (e) {} if (t > 3000) this.soi().catch(() => {}); }, t); if (!this.ac || this.ac.state === 'closed') return; try { if (an) this.ac.suspend().catch(() => {}); else if (!this.tat()) this.ac.resume().then(() => { if (typeof Nhac !== 'undefined' && Nhac.may) try { Nhac.buoc(); } catch (_) {} }).catch(() => {}); } catch (e) {} },

  // ---- kho mẫu ---- khoá của mẫu: 'nc tên sốnốt' là nhạc cụ, 'tg tên' là tiếng tổng hợp, 'tt tên' là tiếng thu
  nguon(k) { const [l, ten, m] = k.split(' '); if (l === 'tg') return TIENG_LAM.lam(ten); const c = NHAC_CU[ten]; return c.lam ? c.lam(440 * Math.pow(2, (m - 69) / 12)) : (c.go || c.vong)(); },
  goi(y) { const l = Array.isArray(y) ? y : [y], b = this.ac.createBuffer(l.length, l[0].length, DSP.SR); l.forEach((k, i) => b.getChannelData(i).set(k)); return b; },
  // lấy ngay, chưa có thì làm tại chỗ
  lay(k) { if (!this.kho.has(k)) this.cat(k, this.nguon(k)); return this.kho.get(k); },
  co(k) { return this.kho.has(k); },
  // có mẫu k thì chạy f ngay, chưa có thì nhờ làm gấp rồi chạy f lúc xong
  khi(k, f) { const b = this.kho.get(k); if (b) return f(b); const l = this.doi.get(k); if (l) l.push(f); else this.doi.set(k, [f]); if (this.cho.has(k)) { const i = this.hang.indexOf(k); if (i > 0) { this.hang.splice(i, 1); this.hang.unshift(k); } this.day_(); } else this.xep([k], 1); },
  // cất một mẫu mới làm. Kho quá NANG byte thì bỏ bớt mẫu cũ nhất mà bài đang phát không cần, sau này cần thì làm lại
  cat(k, y) { if (this.kho.has(k)) return; const b = y.getChannelData ? y : this.goi(y); this.kho.set(k, b); this.nang += b.length * b.numberOfChannels * 4; if (this.nang > this.NANG) { const giu = Nhac.giu(); for (const [q, c] of this.kho) { if (this.nang <= this.NANG * .8) break; if (q === k || giu.has(q) || !/^(nc|tg keu_|tt (tu|trung|cuoi|ky)_)/.test(q)) continue; this.kho.delete(q); this.nang -= c.length * c.numberOfChannels * 4; } } const l = this.doi.get(k); if (l) { this.doi.delete(k); for (const f of l) try { f(b); } catch (e) {} } },
  // nhờ luồng phụ làm trước; máy không cho mở luồng phụ thì làm dần trên luồng chính, mỗi lượt một mẫu
  xep(l, truoc) { const m = l.filter(k => !this.kho.has(k) && !this.cho.has(k)); if (!m.length) return this.day_(); for (const k of m) this.cho.add(k); if (truoc) this.hang.unshift(...m); else this.hang.push(...m); this.day_(); },
  // luồng phụ ôm một mẫu quá năm giây là coi như chết, chuyển về luồng chính
  day_() {
    if (this.viec && Date.now() - this.tv > 5000) return this.boTho(); if (this.dang || !this.hang.length) return; this.dang = 1; const w = this.tho(); if (w) { const k = this.hang.shift(); this.viec = k; this.tv = Date.now(); w.postMessage(k); return; } const ranh = f => window.requestIdleCallback ? window.requestIdleCallback(f, { timeout: 90 }) : setTimeout(f, 0); ranh(() => { const k = this.hang.shift(); this.dang = 0; if (!k) return; try { if (this.ac) this.lay(k); } catch (e) { this.ghiLoi('mẫu ' + k, e); } this.cho.delete(k); if (this.hang.length) setTimeout(() => this.day_(), 20); });
  },
  tho() {
    if (this.w !== undefined) return this.w; this.w = null; try {
      const ma = `const DSP=(${taoDSP})(),NHAC_CU=(${taoNhacCu})(DSP),TIENG_LAM=(${taoTieng})(DSP);const nguon=function ${String(this.nguon).replace(/^nguon/, '')};onmessage=e=>{let y=[];try{y=nguon(e.data);if(!Array.isArray(y))y=[y]}catch(_){}postMessage([e.data,y],y.map(k=>k.buffer))}`;
      const w = new Worker(URL.createObjectURL(new Blob([ma], { type: 'text/javascript' }))), bo = this.boTho = () => { if (this.w !== w) return; this.w = null; try { w.terminate(); } catch (e) {} if (this.viec) this.hang.unshift(this.viec); this.viec = null; this.dang = 0; this.day_(); }; w.onerror = e => { if (e && e.preventDefault) e.preventDefault(); bo(); };
      w.onmessage = e => { const [k, y] = e.data; this.viec = null; this.dang = 0; this.cho.delete(k); try { if (y.length) this.cat(k, y); else { this.doi.delete(k); this.ghiLoi('luồng phụ', k); } } catch (e) { this.ghiLoi('cất ' + k, e); } this.day_(); }; setTimeout(() => { if (this.viec && !this.kho.size) bo(); }, 2500); this.w = w; // luồng phụ im re thì thôi, làm trên luồng chính
    } catch (e) { this.w = null; } return this.w;
  },
  // mẫu gần nhất của một nhạc cụ ở cao độ m (số nốt MIDI): [khoá, nhanh chậm]
  mau(ten, m) { if (!NHAC_CU[ten].lam) return ['nc ' + ten, 1]; const g = Math.round(m / 3) * 3; return ['nc ' + ten + ' ' + g, Math.pow(2, (m - g) / 12)]; },

  // ---- phát một tiếng ---- o: v to nhỏ, pan -1..1, nhanh, t lúc phát, tu bắt đầu từ giây nào trong mẫu, vao mờ vào bao lâu, het tắt sau bao lâu kể từ bây giờ, vang 0..1, uu ưu tiên (không bị bỏ khi quá đông)
  keu(b, o = {}) {
    const c = this.ac, t = o.t || this.gio(); if (this.hoat > 28 && !o.uu) return null; const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = o.nhanh || 1; const v = o.v == null ? 1 : o.v; g.gain.value = v; if (o.vao) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + o.vao); } if (o.het) g.gain.setTargetAtTime(0, Math.max(t, this.gio() + o.het - .16), .05); s.connect(g); let r = g; if (o.pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = clamp(o.pan, -1, 1); g.connect(p); r = p; } r.connect(this.tieng); if (o.vang !== 0) { const w = c.createGain(); w.gain.value = o.vang == null ? .34 : o.vang; r.connect(w); w.connect(this.tiengV); }
    this.hoat++; s.onended = () => { this.hoat = Math.max(0, this.hoat - 1); try { r.disconnect(); } catch (e) {} }; if (o.tu > 0) s.start(t, o.tu); else s.start(t); return s;
  },
};
