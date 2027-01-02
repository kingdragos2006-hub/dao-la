// ===== Bộ não đánh tối ưu cho Đảo Lá (bot.js) =====

// Trọng số nền cho đủ 18 hiệu ứng trong bảng FX (dương: lợi, âm: hại)
const botFx = {
  te: -46, ngu: -36, hen: -24, nut: -22, cham: -24, cay: -20,
  nghen: -16, bong: -14, khoa: -10, doc: -12, uot: -6,
  ne: 26, hang: 22, nhanh: 22, hoi: 14, gai: 13, che: 13, gong: 7
};

const BOT_GAY_W = { bong: 0.45, doc: 0.52, uot: 0.3, te: 2.2, ngu: 2, cham: 0.6, nut: 1.1, cay: 0.5, nghen: 0.8 };
const BOT_TU_W = { hang: 1.7, gong: 0.7, ne: 1.4, gai: 1, nhanh: 0.4 };

// Hàm rỗng để chặn ghi log/ev/tạo chuỗi nhật ký trên bản sao
function botNoop() {}
function botRong() { return ''; }

// Đo thời gian chạy được cả trên trình duyệt lẫn Node
function botGio() {
  return (typeof performance !== 'undefined' && typeof performance.now === 'function')
    ? performance.now()
    : Date.now();
}

// Tạo hạt ngẫu nhiên tất định từ trạng thái hiện tại, không gọi b.rnd()
function botHat(b) {
  let h = Math.imul((b.luotSo || 0) + 1, 0x9E3779B1);
  if (b.cur) h ^= ((b.cur.side << 4) + (b.cur.i | 0));
  const ds = b.units || [];
  for (let i = 0; i < ds.length; i++) {
    const u = ds[i];
    h = Math.imul(h ^ ((u.hp | 0) * 31 + (u.no | 0) * 7 + (u.shield | 0)), 0x85EBCA6B);
    h = Math.imul(h ^ ((u.soLuot | 0) * 13 + ((u.con * 1000) | 0)), 0xC2B2AE35);
  }
  return (h ^ (h >>> 16)) >>> 0 || 1;
}

function botHasXau(v) { for (const k in v.fx) if (v.fx[k] > 0 && FX[k].xau) return true; return false; }
function botHasTot(v) { for (const k in v.fx) if (v.fx[k] > 0 && !FX[k].xau) return true; return false; }
function botHasTotNoChe(v) { for (const k in v.fx) if (v.fx[k] > 0 && !FX[k].xau && k !== 'che') return true; return false; }
function botXauDuocCount(v) {
  let n = 0;
  for (const k in v.fx) if (v.fx[k] > 0 && FX[k].xau && k !== 'te' && k !== 'ngu' && k !== 'hen' && k !== 'khoa') n++;
  return n;
}

// Tính sát thương trung bình khớp 100% Battle.prototype.calc nhưng không cấp phát mảng F hay chuỗi
function botCalcFastD(b, u, v, d, k, loa1, tau2, culi2, pd2, sieu2, vAlive) {
  if (!d || !d.suc) return 0;
  const el = heKN(d, u), m = elMul(el, v.el, v.el2);
  if (m === 0) return 0;
  const A = d.theo ? b.sucGop(u, d) : (d.k === 'c' ? u.atk : u.mag);
  const D0 = d.k === 'c' ? v.def : v.res;
  const xp0 = d.xuyen || 0;
  const xp = Math.min(Math.max(80, xp0), xp0 + (u.nk.xuyen ? u.nk.xuyen(b, u, v) : 0));
  const D = Math.round(D0 * (1 - mucOf(v, 'nut') / 100) * (1 - xp / 100));
  let val = (!d.theo && !d.them ? Math.round((d.k === 'c' ? u.atk : u.mag) * d.suc / 100) : b.goc(u, d, v)) * r2(A / (A + D)) * m;
  let tang = 1;
  const mul = x => { val *= x; if (x > 1) tang *= x; };

  if (el === 'dien' && v.fx.uot) mul(1.3);
  if (u.fx.hang) mul(r2(1 + mucOf(u, 'hang') / 100));
  if (u.fx.cay) mul(r2(1 - mucOf(u, 'cay') / 100));
  if (d.neu && v.fx[d.neu[0]]) mul(r2(1 + d.neu[1] / 100));
  if (d.no_xau) { const n = xauDem(v); if (n) mul(r2(1 + n * d.no_xau / 100)); }
  if (d.ket && v.hp < v.max * 0.5) mul(r2(1 + d.ket / 100));
  if (u.nk.ra) { const x = u.nk.ra(b, u, v, d); if (x !== 1) mul(r2(x)); }
  if (v.nk.vao) { const x = v.nk.vao(b, u, v, d); if (x !== 1) mul(r2(x)); }
  if (u.fx.cay && nhieuDich(d) && culi2) mul(0.6);
  if (loa1 && b.speed(u) > b.speed(v)) mul(1.1);
  if (tau2 && u.no > 80) mul(1.12);
  if (v.fx.doc && v.docLop > 0 && sieu2) mul(r2(1 + 0.05 * v.docLop));
  if (d.to === 'e' && vAlive > 1 && pd2) mul(0.91);
  if (u.set.rom >= 2) mul(1 + SETS.rom.v2 / 100);
  if (u.set.rom >= 3 && u.soLuot <= 2) mul(1 + SETS.rom.v3 / 100);
  if (u.set.suong >= 3 && botHasXau(v)) mul(1 + SETS.suong.v3 / 100);
  if (v.giam) mul(Math.round(1000 - v.giam * 10) / 1000);

  const l = b.luat;
  if (l) {
    if (l.el && l.el === el) mul(1.25);
    if (l.elM && el && l.elM[el]) mul(r2(1 + l.elM[el] / 100));
    if (l.k) mul(d.k === l.k ? 1.35 : 0.65);
    if (l.nau && d.n) mul(l.nau);
    if (l.o23 && (k === u.kn[1] || k === u.kn[2])) mul(l.o23);
    if (l.nhieu && (d.to === 'E' || d.to === '2' || d.to[0] === 'r')) mul(l.nhieu);
  }
  if (b.nuaCuoi && d.ult) mul(0.5);
  if (tang > TANG_TRAN) val *= Math.round(TANG_TRAN / tang * 1000) / 1000;
  if (b.luotSo >= HOT) val *= nangGat(b.luotSo);
  return val;
}

// Phiên bản tăng tốc khớp 100% Battle.prototype.think(), dùng trên bản sao mô phỏng.
// noise === -1: bỏ nhiễu ngẫu nhiên để giảm phương sai chạy thử; nếu truyền mảng out sẽ ghi điểm mọi nước
function botThinkNhanh(noise = 0, out = null) {
  const b = this, u = b.cur;
  if (!u) return { s: 0, i: -1, v: null };
  const us = b.units, uSide = u.side;
  const own = [], foes = [];
  let loa1 = 0, tau2 = 0, culi2 = 0, pd2 = 0, sieu2 = 0, lac1 = 0, ownHasXauDuoc = 0, ownSieu2 = 0;
  let yeu = null, yeuR = 2, yeuMe = 0;
  for (let i = 0; i < us.length; i++) {
    const x = us[i];
    if (x.hp <= 0) continue;
    if (x.side === uSide) {
      own.push(x);
      if (x.ntK === 'loa1') loa1 = 1;
      if (x.nt === 'taudien2') tau2 = 1;
      if (x.nt === 'sieuthuoc2') { sieu2 = 1; ownSieu2 = 1; }
      if (x.ntK === 'lac1') lac1 = 1;
      if (!ownHasXauDuoc && botXauDuocCount(x) > 0) ownHasXauDuoc = 1;
      const r = x.hp / x.max;
      if (r < yeuR) { yeuR = r; yeu = x; }
      if (!yeuMe && (r < 0.55 || botHasXau(x))) yeuMe = 1;
    } else {
      foes.push(x);
      if (x.nt === 'culi2') culi2 = 1;
      if (x.nt === 'phongdat2') pd2 = 1;
    }
  }
  const con = foes.length, nOwn = own.length;
  const l = b.luat;
  const fxXauL = (l && l.fxXau) || 0, fxTotL = (l && l.fxTot) || 0;
  const hoiK = l && l.hoi != null ? l.hoi : 1;
  const khK = l && l.khien != null ? l.khien : 1;
  const uMax = u.max || 1;
  const canNoU = b.canNo(u);
  const gongFoes = foes.filter(f => f.fx.gong);
  const eTargets = gongFoes.length ? gongFoes : foes;
  let best = null;

  for (let i = 0; i < u.kn.length; i++) {
    if (!b.can(u, i)) continue;
    const k = u.kn[i], d0 = knEff(k, u.dang);
    if (!d0) continue;
    const to = d0.to;
    const ts = to === 'e' ? eTargets : (to === 'a' || to === 'A') ? own : to === 's' ? [u] : foes;
    if (!ts.length) continue;
    const single = to === 'e' || to === 'a';
    const nOpt = single ? ts.length : 1;
    const simpleD = !d0.chep && !d0.sau && !d0.khi && !d0.xa;

    for (let j = 0; j < nOpt; j++) {
      const v = ts[j];
      const d = simpleD ? d0 : b.effD(u, k, v);
      let s = 0;
      const pHoi = d.hoiT ? b.phanCS(u, d.hoiT) : 0;
      const pKh = d.khienT ? b.phanCS(u, d.khienT) : 0;
      const critU = r2(u.crit + (d.chi || 0) + (u.nk.chi ? u.nk.chi(b, u) : 0) + (u.fx.hang && lac1 ? 15 : 0));
      const critF = 1 + Math.min(80, critU) / 200;
      const lan = d.lan || 1;
      const de2F = u.nt === 'de2' && d.to === 'e' ? 1.2 : 1;
      const elD = d.suc ? heKN(d, u) : null;
      let haDuoc = false;
      let voHet = !!d.suc;

      if (d.suc) {
        const listT = single ? [v] : ts;
        let tot = 0;
        for (let q = 0; q < listT.length; q++) {
          const x = listT[q];
          if (elMul(elD, x.el, x.el2) === 0) continue;
          voHet = false;
          const dx = (single || simpleD) ? d : b.effD(u, k, x);
          const rawDg = botCalcFastD(b, u, x, dx, k, loa1, tau2, culi2, pd2, sieu2, con) * lan;
          const hp = x.hp + (d.pha || d.xkhien ? 0 : x.shield);
          if (rawDg >= hp) haDuoc = true;
          const dg = rawDg * de2F * critF;
          let r = Math.min(dg, hp) / uMax * 10;
          if (dg >= hp) r += 2.2 + (b.kipDi(x, u) ? 1.1 : 0.3) + x.no / 100;
          else r += (1 - hp / x.max) * 0.8;
          if (d.gay) {
            for (let g = 0; g < d.gay.length; g++) {
              const ef = d.gay[g], f = ef[0], p = ef[1], n = ef[2];
              if ((f === 'te' || f === 'ngu') && x.immune) continue;
              const bw = (f === 'bong' || f === 'doc' || f === 'cay') ? BOT_GAY_W[f] * (n + fxXauL) : (BOT_GAY_W[f] || 0.5);
              r += bw * p / 100 * (x.fx[f] ? (f === 'doc' && (x.docLop || 1) < 3 ? 0.85 : 0.2) : 1);
            }
          }
          if (d.day && !x.daDay) r += 0.6;
          if (d.pha && x.shield > x.max * 0.1) r += 0.8;
          if (d.hut) r += Math.min(uMax - u.hp, Math.min(dg, hp) * d.hut / 100) / uMax * 8;
          if (d.cuop) r += Math.min(x.no, d.cuop) / 22;
          if (x.fx.ne) r *= d.lan ? 0.7 : 0.3;
          if (x.fx.gai && u.hp < uMax * 0.25) r *= 0.6;
          if (x.bay && dg < hp) { r *= 0.45; r -= 1.2; }
          if (dg < hp) {
            const xd = (d.keo || d.lan_xau) ? botXauDuocCount(x) : 0;
            if (d.keo) r += 0.45 * d.keo * xd;
            if (d.lan_xau && con > 1) r += (xd || (d.gay && d.gay.length) ? 0.55 : 0) * (con - 1);
            if (d.chuyen && ownHasXauDuoc) r += 1.1;
            if (d.cuop_tot && botHasTotNoChe(x)) r += 1.4 * d.cuop_tot / 100;
            if (d.khoa && x.oVua != null) r += 0.9 * d.khoa / 100;
            if (d.hen && !x.fx.hen) {
              const h = Object.assign({ k: d.k, theo: d.theo, to: 'e' }, d.hen[1]);
              r += (h.suc ? Math.min(botCalcFastD(b, u, x, h, null, loa1, tau2, culi2, pd2, sieu2, con), x.hp + x.shield) / uMax * 7 : 0) + (h.gay ? h.gay.length * 0.5 : 0);
            }
          }
          tot += r;
        }
        s = single ? tot : d.to === 'E' ? tot : tot / ts.length * (d.to === '2' ? Math.min(2, ts.length) : +d.to[1]);
      } else if (to === 'e' || to === 'E' || to === '2' || to[0] === 'r') {
        const listT = single ? [v] : ts;
        for (let q = 0; q < listT.length; q++) {
          const x = listT[q];
          let r = 0;
          if (d.gay) {
            for (let g = 0; g < d.gay.length; g++) {
              const ef = d.gay[g], f = ef[0], p = ef[1], n = ef[2];
              if ((f === 'te' || f === 'ngu') && x.immune) continue;
              const bw = (f === 'bong' || f === 'cay') ? BOT_GAY_W[f] * n : (BOT_GAY_W[f] || 0.5);
              r += bw * p / 100 * (x.fx[f] ? 0.2 : 1);
            }
          }
          if (d.cuop) r += Math.min(x.no, d.cuop) / 14 + (x.no >= 50 ? 0.9 : 0);
          if (d.day) r += x.daDay ? 0 : b.kipDi(x, u) ? 0.9 : 0.4;
          if (d.pha && x.shield > x.max * 0.1) r += 0.8;
          if (d.tan && botHasTot(x)) r += 0.7;
          const xd = (d.keo || d.lan_xau) ? botXauDuocCount(x) : 0;
          if (d.keo) r += 0.45 * d.keo * xd;
          if (d.lan_xau && con > 1) r += (xd || (d.gay && d.gay.length) ? 0.55 : 0) * (con - 1);
          if (d.chuyen && ownHasXauDuoc) r += 1.1;
          if (d.cuop_tot && botHasTotNoChe(x)) r += 1.4 * d.cuop_tot / 100;
          if (d.khoa && x.oVua != null) r += 0.9 * d.khoa / 100;
          if (d.hen && !x.fx.hen) {
            const h = Object.assign({ k: d.k, theo: d.theo, to: 'e' }, d.hen[1]);
            r += (h.suc ? Math.min(botCalcFastD(b, u, x, h, null, loa1, tau2, culi2, pd2, sieu2, con), x.hp + x.shield) / uMax * 7 : 0) + (h.gay ? h.gay.length * 0.5 : 0);
          }
          s += r;
        }
      }

      const grp = to === 'A' ? ts : to === 'a' ? [v] : [u];
      const hv = (x, pc, t) => Math.min(x.max - x.hp, gocMau(x) * pc / 100 + t) / x.max * 9 * hoiK * (x.hp / x.max < 0.35 ? 1.5 : 1);
      if (d.hoi || (pHoi && !d.suc)) {
        for (let q = 0; q < grp.length; q++) {
          const x = grp[q];
          s += hv(x, d.hoi || 0, pHoi);
          if (x.hp >= x.max * 0.92 && (u.nt === 'sieuthuoc' || ownSieu2)) s += 0.55;
        }
      }
      if (d.hoiM != null) s += hv(u, d.hoiM, pHoi);
      if (d.hoiY != null && yeu) s += hv(yeu, d.hoiY, d.hoiM != null ? 0 : pHoi);
      if (d.hoiA != null) for (let q = 0; q < nOwn; q++) s += hv(own[q], d.hoiA, pHoi);
      if (d.khien || pKh) {
        const kg = d.suc ? [u] : grp;
        for (let q = 0; q < kg.length; q++) {
          const x = kg[q];
          s += ((d.khien || 0) / 100 + pKh / gocMau(x)) * 6.5 * khK * (x.shield > x.max * 0.2 ? 0.2 : 1) * (x.hp / x.max < 0.6 ? 1.2 : 0.9);
        }
      }
      if (d.cho) {
        for (let g = 0; g < d.cho.length; g++) {
          const ef = d.cho[g], f = ef[0], n = ef[1], m = ef[2] != null ? ef[2] : FX[f].muc;
          const bw = f === 'hang' ? 0.6 * (n + fxTotL) : f === 'nhanh' ? 0.25 * (n + fxTotL) : f === 'hoi' ? 0.35 * (n + fxTotL) : 0.4;
          for (let q = 0; q < grp.length; q++) {
            const x = grp[q];
            s += (m ? (Math.min(FX[f].tran, mucOf(x, f) + m) - mucOf(x, f)) / FX[f].muc : 1) * bw * (x.fx[f] ? 0.2 : 1);
          }
        }
      }
      if (d.tu) {
        for (let g = 0; g < d.tu.length; g++) {
          const ef = d.tu[g], f = ef[0], m = ef[2] != null ? ef[2] : FX[f].muc;
          s += (m ? m / FX[f].muc : 1) * (BOT_TU_W[f] || 0) * (u.fx[f] ? 0.1 : 1) * (f === 'gong' && nOwn < 2 ? 0 : 1);
        }
      }
      if (d.sach || (u.nt === 'trau' && pHoi && !d.suc)) {
        for (let q = 0; q < grp.length; q++) if (botHasXau(grp[q])) s += (grp[q].fx.te || grp[q].fx.ngu) ? 2 : 0.7;
      }
      if (d.che && v !== u && !v.fx.che) s += u.hp > uMax * 0.45 ? 1.2 * d.che / 50 * (v.hp < v.max * 0.6 ? 1.4 : 1) : -0.5;
      if (d.rutB) for (let q = 0; q < grp.length; q++) if (Math.max(0, grp[q].cd[0], grp[q].cd[1], grp[q].cd[2]) >= 2) s += 0.5 * d.rutB;
      if (d.nhanh && v !== u) s += v.con > 0.05 ? 0.2 + 0.7 * Math.min(1, v.con) : -0.3;
      if (d.no) {
        const ng = to === 'a' ? [v] : own;
        for (let q = 0; q < ng.length; q++) s += Math.min(d.no, 100 - ng[q].no) / 45;
      }
      if (d.noM) s += Math.min(d.noM, i === 3 ? 100 : 75 - Math.min(75, u.no)) / 32;
      if (i === 3) s = s * 1.02 - (con === 1 && to !== 'e' && d.suc ? 0.4 : 0);
      if (l) {
        if (l.lun && i > 0 && u.nt !== 'coi2') s -= 0.4;
        if (l.lunU && i === 3 && u.nt !== 'coi2') {
          const cuu = (pHoi || pKh || d.hoi || d.khien) && own.some(x => x.hp < x.max * 0.4);
          if (!haDuoc && !cuu) s -= u.soLuot <= 2 ? 1.4 : 0.8;
        }
        if (l.setNo && i === 3) s += 0.35;
      }
      if (d.tich) { const curD = u.dau[d.tich[0]] || 0; if (curD < DAU_MAX) s += Math.min(d.tich[1], DAU_MAX - curD) * (curD < 3 ? 0.95 : 0.4); }
      if (d.xa) { const curD = u.dau[d.xa[0]] || 0; if (!haDuoc && u.hp / uMax > 0.25) { if (curD === 0) s -= 2.4; else if (curD === 1) s -= 1.2; else if (curD >= 3) s += 0.7; } }
      if (d.gia && d.gia.mau) { if (u.hp / uMax < 0.3 && !(haDuoc && con === 1)) s -= 12; else s -= d.gia.mau / 100 * (u.hp / uMax < 0.5 ? 6 : 2.5); }
      if (d.gia && d.gia.no) { s -= Math.max(0, d.gia.no - NO_DUNG) / 28; if (u.no >= canNoU - 15 && !haDuoc) s -= 0.9; }
      if (u.suat && u.suat[i]) {
        const st = u.suat[i];
        if (!d.suc && (d.hoi || pHoi)) { if (!(v && (v.hp / v.max < 0.65 || botHasXau(v)))) s -= 2.6; }
        else if (st.co === 1 && st.nap >= 4 && !haDuoc) {
          if (d.gay && v && d.gay.some(([f]) => v.fx[f])) s -= 1.3;
          else if (u.soLuot === 1 && con > 1) s -= 0.4;
        }
      }
      if (d.dang) {
        const k2 = u.kn[2], dKhac = k2 ? knEff(k2, u.dang === 1 ? 2 : 1) : null;
        if (yeuMe && dKhac && !dKhac.suc && (dKhac.hoi || dKhac.hoiT || dKhac.khien || dKhac.khienT || dKhac.sach)) s += 1.4;
        else if (!yeuMe && dKhac && dKhac.suc) s += 1.1;
        else s -= 0.6;
      }
      if (d.bay) {
        if (u.bay) s -= 3.2;
        else if (d.bay.khi === 'bi_danh') s += 1.7 + (foes.some(x => b.kipDi(x, u)) ? 0.6 : 0);
        else if (d.bay.khi === 'dich_cuoi') s += foes.some(x => x.no >= 70) ? 2.5 : 0.7;
        else s += 1.0;
      }
      if (d.rut) {
        let mCd = 0;
        for (let z = 0; z < 3; z++) if (z !== i && u.cd[z] > mCd) mCd = u.cd[z];
        if (mCd >= 2) s += 1.4 * d.rut;
      }
      if (d0.sau && d0.sau[0] !== 'khac' && !b.duSau(u, k, v) && !haDuoc) s -= 1.5;
      for (let z = 0; z < u.kn.length; z++) {
        const dj = knEff(u.kn[z], u.dang);
        if (dj && dj.sau && dj.sau[0] !== 'khac' && gocKN(dj.sau[0]) === gocKN(k) && u.cd[z] <= 1 && (!u.truoc || u.truoc.k !== k)) { s += 0.85; break; }
      }
      if (voHet) s -= 6;
      if (s > 0 && noise !== -1) s *= 1 + ((b.pvp ? Math.random() : b.rnd()) - 0.5) * (0.12 + noise * 1.6);
      if (out) out.push({ s, i, v });
      if (!best || s > best.s) best = { s, i, v };
    }
  }
  return best || { s: 0, i: -1, v: null };
}

// 1. Chép nhanh trận Battle không đụng tới trận thật, giữ nguyên prototype và mọi liên kết đơn vị
function saoTran(b, seed) {
  const us = b.units, nU = us.length;
  const cu = new Array(nU);
  for (let i = 0; i < nU; i++) {
    const u = us[i];
    const x = Object.assign({}, u);
    x.cd = u.cd.slice();
    x.fx = Object.assign({}, u.fx);
    x.dau = Object.assign({}, u.dau);
    if (u.suat) {
      const st = new Array(u.suat.length);
      for (let j = 0; j < st.length; j++) {
        const s = u.suat[j];
        st[j] = s ? { co: s.co, max: s.max, nap: s.nap, dem: s.dem } : null;
      }
      x.suat = st;
    }
    if (u.bay) x.bay = Object.assign({}, u.bay);
    if (u.vuaHoi) x.vuaHoi = { t: u.vuaHoi.t };
    cu[i] = x;
  }

  const mapU = v => {
    if (!v) return v;
    for (let i = 0; i < nU; i++) if (us[i] === v) return cu[i];
    return v;
  };

  for (let i = 0; i < nU; i++) {
    const u = us[i], x = cu[i];
    if (u.cheBoi) x.cheBoi = mapU(u.cheBoi);
    if (u.mt) x.mt = mapU(u.mt);
    if (u.hen) x.hen = { u: mapU(u.hen.u), d: u.hen.d };
    if (u.truoc) x.truoc = { k: u.truoc.k, v: mapU(u.truoc.v) };
    const tg = {};
    if (u.tang) {
      for (const f in u.tang) {
        const l = u.tang[f];
        if (!l || !l.length) continue;
        const nl = new Array(l.length);
        for (let j = 0; j < l.length; j++) {
          const e = l[j];
          nl[j] = { ai: mapU(e.ai), m: e.m, n: e.n, moi: e.moi };
        }
        tg[f] = nl;
      }
    }
    x.tang = tg;
  }

  const c = Object.create(Object.getPrototypeOf(b));
  Object.assign(c, b);
  c.units = cu;
  c.q = new Array(b.q.length);
  for (let i = 0; i < b.q.length; i++) c.q[i] = mapU(b.q[i]);
  c.dang = mapU(b.dang);
  c.cuaU = mapU(b.cuaU);
  c.tinh = mapU(b.tinh);
  c.vuaDi = [mapU(b.vuaDi[0]), mapU(b.vuaDi[1])];
  c.vuaDanh = [null, null];
  for (let s = 0; s < 2; s++) {
    const vd = b.vuaDanh && b.vuaDanh[s];
    if (vd) {
      const ds = new Set();
      for (const v of vd.ds) ds.add(mapU(v));
      c.vuaDanh[s] = { u: mapU(vd.u), ds, t: vd.t };
    }
  }
  c.vuaKN = [null, null];
  for (let s = 0; s < 2; s++) {
    const vk = b.vuaKN && b.vuaKN[s];
    if (vk) c.vuaKN[s] = { u: mapU(vk.u), k: vk.k, d: vk.d };
  }
  c.moi = new Set(b.moi);
  c.noPool = [b.noPool[0], b.noPool[1]];
  c.bau2 = [
    b.bau2 && b.bau2[0] ? Object.assign({}, b.bau2[0]) : null,
    b.bau2 && b.bau2[1] ? Object.assign({}, b.bau2[1]) : null
  ];
  c.bau = c.bau2[c.mySide];
  c.qua2 = [
    b.qua2 && b.qua2[0] ? b.qua2[0].slice() : [],
    b.qua2 && b.qua2[1] ? b.qua2[1].slice() : []
  ];
  c.qua = c.qua2[c.mySide];
  c.tk = Object.assign({}, b.tk);
  c.log = [];
  c.ev = [];
  c.rnd = rngFrom(seed != null ? seed : botHat(b));
  c.ghi = botNoop;
  c.push = botNoop;
  c.net = botNoop;
  c.goi = botRong;
  c.ketQua = botRong;
  c.cachTinh = botRong;
  c.think = botThinkNhanh;
  return c;
}

// 2. Liệt kê mọi nước đi hợp lệ { i, v } của b.cur giống hệt think()
function nuocDi(b) {
  if (!b || b.over || !b.cur) return [];
  const u = b.cur;
  const out = [];
  for (let i = 0; i < u.kn.length; i++) {
    if (!b.can(u, i)) continue;
    const k = u.kn[i];
    const d0 = knEff(k, u.dang);
    if (!d0) continue;
    const ts = b.targets(u, k);
    if (!ts.length) continue;
    if (d0.to === 'e' || d0.to === 'a') {
      for (let j = 0; j < ts.length; j++) out.push({ i, v: ts[j] });
    } else {
      out.push({ i, v: ts[0] });
    }
  }
  if (!out.length) out.push({ i: -1, v: null });
  return out;
}

// Chấm điểm riêng một phe theo thước đo chung (cập nhật đủ 18 FX, tầng cộng dồn, cơ chế v2.6)
function botDiemBen(b, s, dichCoDien, dichCoCua, dichCoPhich) {
  const ds = b.live(s);
  const nLive = ds.length;
  let diem = 0;
  const chung = b.noChung(s);
  if (chung) {
    const can = b.canNo(chung) || 100;
    diem += 58 * Math.min(1.5, chung.no / can) + (chung.no >= can ? 20 : 0);
  }

  for (let idx = 0; idx < nLive; idx++) {
    const u = ds[idx];
    const mx = u.max || 1;
    const hpR = clamp(u.hp / mx, 0, 1);
    const shR = clamp(u.shield / mx, 0, 0.5);

    // Quân số nặng nhất; đường cong máu ưu tiên dứt điểm địch thấp máu & cứu đồng đội nguy kịch
    diem += 270 + 135 * hpR + 35 * Math.sqrt(hpR) + 92 * shR;

    // Bắp Chuối chưa nổ gượng dậy một lần
    if (u.nt === 'chuoi' && !u.day1) diem += u.nk && u.nk.song ? 58 : 40;

    // Nộ riêng từng con (nếu không dùng nộ chung)
    const canU = b.canNo(u) || 100;
    if (!chung) {
      const ratio = Math.min(1.25, u.no / canU);
      diem += 40 * ratio + (u.no >= canU ? 18 : 0);
    }

    const luotUu = 1 - clamp(u.con, -0.5, 1.5);

    // Hiệu ứng tốt & xấu, tính đúng mức cộng dồn mucOf và số lớp Độc
    let dotPc = 0;
    for (const f in u.fx) {
      const n = u.fx[f];
      if (n <= 0) continue;
      let w = f in botFx
        ? botFx[f]
        : (typeof FX !== 'undefined' && FX[f] && FX[f].xau ? -10 : 10);

      if (f === 'te' || f === 'ngu') {
        const sapDi = 0.85 + 0.35 * Math.max(0, luotUu) + (u.no >= canU ? 0.25 : 0);
        w *= sapDi;
      } else if (f === 'uot') {
        w = dichCoDien ? -14 : -5;
      } else if (f === 'gong') {
        w = nLive > 1 ? (hpR > 0.35 ? 10 : -8) : 0;
      } else if (f === 'che') {
        w = (u.cheBoi && u.cheBoi.hp > 0) ? 14 * (u.chePc || 30) / 35 : 0;
      } else if (f === 'hoi') {
        const m = mucOf(u, 'hoi') || 8;
        w = 14 * (m / 8) * (hpR > 0.92 ? 0.35 : 1);
      } else if (f === 'bong') {
        const m = (mucOf(u, 'bong') || 6) + (dichCoPhich ? 3 : 0);
        dotPc += m;
        w = -14 * (m / 6) * (dichCoCua ? 1.25 : 1);
      } else if (f === 'doc') {
        const lop = Math.max(1, u.docLop || 1);
        dotPc += 4 * lop;
        w = -12 * lop;
      } else if (f === 'hen') {
        w = n <= 1 ? -34 : -22;
      } else if (f === 'cham' || f === 'nut' || f === 'cay' || f === 'hang' || f === 'nhanh' || f === 'gai') {
        const defM = (typeof FX !== 'undefined' && FX[f] && FX[f].muc) || 30;
        const m = mucOf(u, f) || defM;
        w *= (m / defM);
      }

      const he = (f === 'te' || f === 'ngu' || f === 'hen' || f === 'ne' || f === 'khoa')
        ? 1
        : (0.65 + 0.35 * Math.min(3, n));
      diem += w * he;
    }

    // Cảnh báo sắp gục vì Bỏng/Độc cuối lượt (xuyên khiên)
    if (dotPc > 0) {
      const capDot = Math.min(15, dotPc);
      const dotDmg = Math.max(1, Math.round(gocMau(u) * capDot / 100));
      if (dotDmg >= u.hp) diem -= 95;
    }

    // Lượt chờ kỹ năng, suất nạp và vị trí trong hàng chờ (lượt sớm rất quý)
    for (let i = 1; i < 3; i++) {
      if (u.cd[i] > 0) diem -= 3.5 * Math.min(4, u.cd[i]);
      const st = u.suat && u.suat[i];
      if (st && st.co < st.max) diem -= 4.5 * (st.max - st.co);
    }
    diem += 20 * luotUu * (u.fx.te || u.fx.ngu ? 0.15 : 1);

    // Bẫy, dấu tích, và chỉ số tăng dần theo trận
    if (u.bay) diem += 18;
    for (const d in u.dau) {
      if (u.dau[d] > 0) diem += Math.min(DAU_MAX, u.dau[d]) * 5.5;
    }
    if (u.lon) diem += u.lon * 4;
    if (u.stk) diem += u.stk * 4;
    if (u.tocT) diem += u.tocT * 4;
  }

  if (b.bau2 && b.bau2[s]) diem += b.bau2[s].n * 3;
  return diem;
}

// 3. Chấm thế trận cho phe side: thắng/thua lớn nhất, chưa xong lấy hai bên trừ nhau
function chamDiem(b, side) {
  const ta = b.live(side);
  const dich = b.live(1 - side);
  const nTa = ta.length, nDich = dich.length;
  if (b.over === side + 1 || (!nDich && nTa > 0)) return 10000 - b.luotSo * 2 + nTa * 30;
  if (b.over === 2 - side || (!nTa && nDich > 0)) return -10000 + b.luotSo * 2 - nDich * 30;
  if (!nTa && !nDich) return 0;

  let taDien = 0, taCua = 0, taPhich = 0;
  for (let i = 0; i < nTa; i++) {
    const u = ta[i];
    if (u.el === 'dien' || u.el2 === 'dien') taDien = 1;
    if (u.nt === 'cualo') taCua = 1;
    if (u.nt === 'phich') taPhich = 1;
  }
  let diDien = 0, diCua = 0, diPhich = 0;
  for (let i = 0; i < nDich; i++) {
    const u = dich[i];
    if (u.el === 'dien' || u.el2 === 'dien') diDien = 1;
    if (u.nt === 'cualo') diCua = 1;
    if (u.nt === 'phich') diPhich = 1;
  }
  return botDiemBen(b, side, diDien, diCua, diPhich) - botDiemBen(b, 1 - side, taDien, taCua, taPhich);
}

// Chạy thử một nước đi trên bản sao rồi cho hai bên tự đi tiếp bằng botThinkNhanh(-1) (không nhiễu, nhanh hơn)
function botThu(b, side, i, vi, seed, sau) {
  const c = saoTran(b, seed);
  c.play(i, vi >= 0 ? c.units[vi] : null);
  for (let t = 0; t < sau && !c.over; t++) {
    if (!c.next() || c.over || !c.cur) break;
    c.auto(-1);
  }
  return chamDiem(c, side);
}

// 4. Sàng lọc CRN đồng cặp linh hoạt: gom top think(-1) + top 1-ply, thu hẹp về top 2 khi gần hết giờ để không phí ms
function* botTinh(b, han) {
  if (!b || b.over || !b.cur) return { s: 0, i: -1, v: null };
  const ds = nuocDi(b);
  if (!ds.length) return { s: 0, i: -1, v: null };
  if (ds.length === 1) return { s: 0, i: ds[0].i, v: ds[0].v };

  const side = b.cur.side;
  const goc = botHat(b);
  const seed0 = (goc ^ 0x517CC1B7) >>> 0 || 1;
  const muc = new Array(ds.length);

  // Vòng 0: đánh thử 1 nước (~0.06 ms/nước) để phát hiện đòn thắng ngay & chấm điểm mở đầu
  for (let j = 0; j < ds.length; j++) {
    const m = ds[j];
    const vi = m.v ? b.units.indexOf(m.v) : -1;
    const c = saoTran(b, seed0);
    c.play(m.i, vi >= 0 ? c.units[vi] : null);
    if (c.over === side + 1) return { s: 10000, i: m.i, v: m.v };
    muc[j] = { i: m.i, v: m.v, vi, s0: chamDiem(c, side), sum: 0, n: 0 };
    if (j > 0 && (j & 1) === 1) yield;
  }

  // Hợp nhất top 2 nước chiến thuật của think(-1) (chạy trên bản sao, không gọi b.rnd()) với top 1-ply chamDiem
  let cand;
  if (muc.length <= 4) {
    muc.sort((a, c) => c.s0 - a.s0);
    cand = muc.slice();
  } else {
    const ct = saoTran(b, seed0);
    const tList = [];
    ct.think(-1, tList);
    tList.sort((a, c) => c.s - a.s);
    muc.sort((a, c) => c.s0 - a.s0);
    cand = [];
    const them = m => { if (m && !cand.includes(m)) cand.push(m); };
    for (let j = 0; j < Math.min(2, tList.length); j++) {
      const mt = tList[j];
      const mvi = mt.v ? ct.units.indexOf(mt.v) : -1;
      them(muc.find(m => m.i === mt.i && m.vi === mvi));
    }
    for (let j = 0; j < muc.length && cand.length < 4; j++) them(muc[j]);
    yield;
  }

  const song = b.live(0).length + b.live(1).length;
  const sau = song <= 3 ? 8 : (song === 4 ? 7 : 6);
  const maxK = 9;
  let rollMs = 1.1; // ước lượng động thời gian 1 lần chạy thử

  let active = cand;
  for (let k = 0; k < maxK; k++) {
    // Nếu không đủ giờ chạy trọn 1 hạt cho cả nhóm active, thu hẹp về top 2 tranh ngôi để tận dụng nốt thời gian
    const conLai = han - botGio();
    if (k > 0 && active.length > 2 && conLai < active.length * rollMs * 0.88) {
      active.sort((a, c) => (c.sum / c.n) - (a.sum / a.n));
      active = active.slice(0, 2);
    }
    if (k > 0 && han - botGio() < active.length * rollMs * 0.62) break;

    const seed = (goc + Math.imul(k + 1, 0x9E3779B9)) >>> 0 || (k + 1);
    const tam = new Array(active.length);
    const tSeed = botGio();
    let du = true;
    for (let j = 0; j < active.length; j++) {
      if ((k > 0 || j > 0) && botGio() >= han) { du = false; break; }
      const m = active[j];
      tam[j] = botThu(b, side, m.i, m.vi, seed, sau);
      yield;
    }
    if (!du) break;
    rollMs = (botGio() - tSeed) / active.length;
    for (let j = 0; j < active.length; j++) {
      active[j].sum += tam[j];
      active[j].n++;
    }
  }

  if (!active[0].n) return { s: muc[0].s0, i: muc[0].i, v: muc[0].v };

  let tot = active[0];
  for (let j = 1; j < active.length; j++) {
    if (active[j].sum / active[j].n > tot.sum / tot.n) tot = active[j];
  }
  return { s: tot.sum / tot.n, i: tot.i, v: tot.v };
}

// Nghĩ liền một mạch trong hạn ms
function botNghi(b, { ms = 12 } = {}) {
  try {
    const g = botTinh(b, botGio() + (ms > 4 ? ms - 1.4 : ms * 0.7));
    for (;;) { const r = g.next(); if (r.done) return r.value; }
  } catch (_) { return b.think(0); }
}

// Nghĩ rải qua nhiều khung hình: mỗi khung tối đa `khung` ms, cả lượt tối đa `tong` ms. Máy yếu vẫn khôn như máy mạnh, chỉ nghĩ lâu hơn
async function botNghiDan(b, { khung = 3.5, tong = 240, nghi = () => new Promise(r => setTimeout(r, 0)) } = {}) {
  try {
    const g = botTinh(b, botGio() + tong);
    for (;;) {
      const t = botGio();
      do { const r = g.next(); if (r.done) return r.value; } while (botGio() - t < khung);
      await nghi();
    }
  } catch (_) { return b.think(0); }
}
