// ===== Cửa vào phần trận 3D =====
// Chỉ tải khi cần, từng file nhỏ trong thư mục 3d/ nằm cạnh trang. Máy không có WebGL2, mạng hỏng hoặc người chơi chọn 2D thì trận chạy đúng như bản 2D.
// Bên ngoài chỉ gọi: tranMoi(at) thay cho new Fight(at); S.opt.b3 = 0 là đánh 2D, không ghi gì là 3D.
const Tran3D = window.Tran3D = {
  TEP: {"thu/chung":[98938,"f2a4b055"],"thu/chung1":[121104,"1debbe09"],"thu/chung2":[113766,"22e7899b"],"thu/chuoi":[143762,"c32a2dd1"],"thu/chuoi1":[146886,"14878013"],"thu/chuoi2":[141823,"5c3aa330"],"thu/co":[92650,"70989f54"],"thu/co1":[115018,"379cd149"],"thu/co2":[111550,"c4f539da"],"thu/coc":[279136,"7e7c8748"],"thu/coc1":[147240,"3235110a"],"thu/coc2":[143478,"7bf36295"],"thu/coi":[121410,"61337889"],"thu/coi1":[139863,"dd0b2d3a"],"thu/coi2":[149704,"9556da0f"],"thu/cualo":[169036,"ce9eb8cd"],"thu/cualo1":[147158,"1714cffd"],"thu/cualo2":[139493,"a8dd938f"],"thu/culi":[121990,"2db792b0"],"thu/culi1":[127412,"09b7c50f"],"thu/culi2":[124862,"b3e96016"],"thu/de":[113036,"562dc304"],"thu/de1":[114334,"bbb276b3"],"thu/de2":[115809,"d15e49fc"],"thu/den":[75056,"101ff3a7"],"thu/den1":[89597,"07ffe13b"],"thu/den2":[79237,"1094055a"],"thu/dieu":[136852,"51a0f8d2"],"thu/dieu1":[144065,"f78e79ae"],"thu/dieu2":[138974,"e56cc585"],"thu/gieng":[92672,"4dddce45"],"thu/heo":[234303,"d62cee29"],"thu/heo1":[136675,"07bac8c4"],"thu/heo2":[135152,"38270c2d"],"thu/kemdao":[74905,"c88ff28a"],"thu/kemdao1":[80146,"fcefdb48"],"thu/kemdao2":[98400,"40f81527"],"thu/lac":[105539,"b617a431"],"thu/lac1":[113631,"5f70055c"],"thu/lac2":[102810,"00601b93"],"thu/loa":[89347,"1a406d67"],"thu/loa1":[114181,"20f5133f"],"thu/loa2":[110937,"6f232ca1"],"thu/mang":[274356,"3834f23e"],"thu/mang1":[131487,"1924be4f"],"thu/mang2":[137320,"d2bae642"],"thu/matna":[96472,"02333f94"],"thu/matna1":[119811,"683139c2"],"thu/matna2":[113190,"086d44ab"],"thu/mocau":[108683,"1e70b4e7"],"thu/mocau1":[107122,"0ea4ae33"],"thu/mocau2":[110296,"c5ef35c8"],"thu/muc":[166187,"71bc8c7a"],"thu/muc1":[171398,"d22748c0"],"thu/muc2":[147558,"e02ee2b8"],"thu/nghe":[227478,"1827bad0"],"thu/nghe1":[129818,"d316e1f2"],"thu/nghe2":[132880,"733b97a5"],"thu/ngheo":[126188,"57674127"],"thu/ngheo1":[124146,"c063e266"],"thu/ngheo2":[124307,"c32b7533"],"thu/nieu":[192385,"960d8b38"],"thu/nieu1":[134470,"b331fd83"],"thu/nieu2":[136212,"c4eb5c22"],"thu/phich":[80403,"54b981af"],"thu/phoi":[103288,"d6768f17"],"thu/phongdat":[72433,"dc220d28"],"thu/phongdat1":[98355,"6d912dca"],"thu/phongdat2":[88833,"7b90abce"],"thu/roinuoc":[86466,"5c3c8d5c"],"thu/roinuoc1":[102201,"31706276"],"thu/roinuoc2":[87814,"af39201d"],"thu/rom":[101811,"2bfbf146"],"thu/rua":[116962,"ccd6d4bf"],"thu/rua1":[109877,"697c5423"],"thu/rua2":[119851,"a1191b2f"],"thu/sieuthuoc":[78459,"b2a93006"],"thu/sieuthuoc1":[95222,"05d91512"],"thu/sieuthuoc2":[91112,"426dfcae"],"thu/taudien":[86194,"669dcbf6"],"thu/taudien1":[94282,"6eeea4e2"],"thu/taudien2":[78439,"acacc683"],"thu/thoiloi":[122826,"c012a963"],"thu/thoiloi1":[127499,"1571376a"],"thu/thoiloi2":[132608,"58444771"],"thu/thung":[100827,"e4d1cf58"],"thu/thung1":[100270,"28200372"],"thu/thung2":[116548,"a289730c"],"thu/tivi":[103383,"dce8636c"],"thu/trau":[107648,"51ae0d05"],"thu/trau1":[111217,"eb41d8c8"],"thu/trau2":[126272,"6b662c02"],"thu/vere":[87049,"afa36ce3"],"thu/vere1":[104984,"49f909f5"],"thu/vere2":[77602,"a1dbf3df"],"thu/voi":[100398,"4f2dec66"],"dc":[5478534,"e97b351e"],"san/da":[255894,"de9418a2"],"san/suong":[237494,"ddcbfd26"],"san/nom":[244870,"c63fda9b"],"san/sam":[224406,"68e54f74"],"ma":[1698642,"9b71e948"]}, // tên file: [byte, mã nội dung], build_ghep.py điền
  goc: '3d/', da: new Set(), cu: new Set(), cho: new Map(), hang: [], M: null, loi: 0, gl: null, viec: Promise.resolve(), CHO: 20000,
  // máy có mở được WebGL2 không, thử một lần
  coGL() { if (this.gl === null) try { const g = mkCanvas(4, 4).getContext('webgl2'); this.gl = !!g; const x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) { this.gl = false; } return this.gl; },
  // trận sắp vào có đánh 3D không
  duoc() { return S.opt.b3 !== 0 && this.loi < 2 && !!this.TEP.ma && this.coGL(); },
  // chữ nhỏ dưới nút bật tắt ở Cài đặt
  chu() { return !this.coGL() ? 'Máy này không mở được 3D' : this.loi > 1 ? 'Đang tắt vì tải mãi không được' : 'Tắt nếu máy nóng hoặc giật'; },

  // ---- các file 3D gọi vào đây ----
  // file tới nơi thì báo tên và mã. Bản cũ còn trong bộ nhớ đệm hoặc tới lần hai thì không dùng
  nhan(ten, ma) { const t = this.TEP[ten]; if (t && t[1] !== ma) { this.cu.add(ten); return false; } if (this.da.has(ten)) return false; this.da.add(ten); return true; },
  them(f) { if (this.M) f(this.M); else this.hang.push(f); },
  mo(M) { this.M = M; for (const f of this.hang.splice(0)) f(M); },

  // ---- tải ----
  tep(ten) {
    if (this.da.has(ten)) return Promise.resolve(); if (this.cho.has(ten)) return this.cho.get(ten);
    const thu = lan => new Promise((ok, hong) => { const s = document.createElement('script'); let h = 0; const xong = () => { clearTimeout(h); s.onload = s.onerror = null; if (s.remove) s.remove(); if (this.da.has(ten)) ok(); else hong(new Error('không tải được ' + ten)); }; h = setTimeout(xong, this.CHO); s.async = true; s.onload = s.onerror = xong; s.src = this.goc + ten + '.js' + (lan && this.cu.has(ten) ? '?v=' + this.TEP[ten][1] : ''); document.head.appendChild(s); });
    const p = thu(0).catch(() => thu(1)); this.cho.set(ten, p); const bo = () => this.cho.delete(ten); p.then(bo, bo); return p;
  },
  // cảnh 2D của trận ứng với sân nào: [sân, có phải ban đêm]
  sanCua(sc) { const m = /^(suong|nom|sam)(_d)?$/.exec(sc); return m ? [m[1], m[2] ? 1 : 0] : ['da', /_d$/.test(sc) ? 1 : 0]; },
  // những file một trận cần. Con nào chưa có bản nặn thì thôi, trong trận nó là hình đất cắt
  can(sc, units) { const s = 'san/' + this.sanCua(sc)[0], l = ['ma', this.TEP[s] ? s : 'san/da']; if (this.TEP.dc) l.push('dc'); for (const u of units) { const k = 'thu/' + u.id + (+u.evo || ''); if (this.TEP[k] && !l.includes(k)) l.push(k); } return l; },
  // tải đủ file rồi dựng sẵn mọi thứ cho trận f. bao(phần đã xong, 0 tới 1)
  async sanSang(f, bao) {
    const T = this.TEP, l = this.can(f.sc, f.tran && f.tran.dots ? [...f.b.units, ...f.tran.dots.flat()] : f.b.units), tong = l.reduce((a, k) => a + T[k][0], 0); let co = 0; const them = k => { co += T[k][0]; bao(co / tong * .8); };
    await Promise.all(l.map(k => this.tep(k).catch(e => { if (k.startsWith('thu/')) return; if (k !== 'ma' && k !== 'san/da') return this.tep('san/da'); throw e; }).then(() => them(k))));
    const v = this.viec.then(() => f.bo3 ? 0 : this.M.chuan(f, this.sanCua(f.sc), p => bao(.8 + p * .2))); this.viec = v.catch(() => {}); return v;
  },
  // lúc rảnh ở ngoài menu: tải trước file của trận kế tiếp, từng file một, chưa chạy gì nên không làm giật menu
  async truoc() {
    const n = navigator.connection; if (n && (n.saveData || n.effectiveType && n.effectiveType !== '4g')) return; if (!this.duoc()) return; const at = Math.min(S.clear, STAGES.length - 1), l = this.can(scOf(at), (() => { const f2 = foesFor(at); return [...S.team.map(id => ({ id, evo: S.own[id].evo })), ...f2, ...doiTruoc(S, at, f2).flat()]; })());
    for (const k of l) { if (this.da.has(k) || this.cho.has(k)) continue; if (scr.name === 'battle') return; await new Promise(ok => { const a = document.createElement('link'); a.rel = 'preload'; a.as = 'script'; a.href = this.goc + k + '.js'; a.onload = a.onerror = ok; document.head.appendChild(a); setTimeout(ok, 30000); }); }
  },
  rinh() { let n = 0; const h = setInterval(() => { try { if (S && S.team && S.team.length === 3 && scr.name !== 'title' && scr.name !== 'boot' && scr.name !== 'battle' && !document.hidden && ++n >= 3) { clearInterval(h); this.truoc().catch(() => {}); } } catch (e) { clearInterval(h); } }, 1200); },
};

// một trận mới: 3D được thì qua màn chờ, không thì vẫn là trận 2D cũ
function tranMoi(at) { const f = new Fight(at); if (Tran3D.duoc()) return new Cho3D(f); if (S.opt.b3 !== 0 && !Tran3D.noi && (!Tran3D.coGL() || Tran3D.loi > 1)) { Tran3D.noi = 1; setTimeout(() => toast(Tran3D.coGL() ? 'Phần 3D tải không được nên đánh 2D. Tải lại trang để thử lại' : 'Máy này không mở được 3D nên trận đánh 2D'), 700); } return f; }

// màn chờ: hai đội đứng sẵn hai bên, thanh nạp ở giữa. File có sẵn rồi thì chưa kịp hiện đã vào trận
class Cho3D {
  constructor(f) {
    this.name = 'battle'; this.f = f; this.at = f.at; this.t = 0; this.p = 0; this.d = 0; this.xg = 0;
    Tran3D.sanSang(f, p => { this.d = Math.max(this.d, p); nudge(400); }).then(() => { Tran3D.loi = 0; this.vao(); }, e => { console.warn('trận 3D', e); if (this.xg) return; Tran3D.loi++; if (e && e.gl) Tran3D.gl = false; this.vao(e && e.gl ? 'Máy không mở được 3D, trận này đánh 2D' : 'Chưa tải được phần 3D, trận này đánh 2D'); });
  }
  // vào trận: màn lá đang khép dở thì đổi luôn đích, còn đang ở màn chờ thì khép lá lần nữa
  vao(loi) { if (this.xg) return; this.xg = 1; if (loi) toast(loi); if (trans && !trans.done && trans.next === this) trans.next = this.f; else if (scr === this) go(this.f); }
  bo(x) { if (this.xg) return; this.xg = 1; this.f.bo3 = 1; go(x); }
  danh2D() { this.bo(this.f); }
  draw(dt) {
    this.t += dt; nudge(300); this.p += (Math.max(this.d, .06 + .06 * Math.min(1, this.t / 2500)) - this.p) * Math.min(1, dt / 180); drawScene(G, this.f.sc, 0, 0, W, H); G.fillStyle = 'rgba(12,30,38,.62)'; G.fillRect(0, 0, W, H); const L = this.f.b.units, y = H * .4, z = Math.min(76, W * .085), cy = y - z / 2;
    tx(this.f.st.ten + (this.f.tr.kieu === 'dem' ? ' ban đêm' : ''), W / 2, H * .17, 26, PAPER, { f: 'd', al: 'center', out: INK, max: W - 120 });
    for (const u of L) { const s = u.side ? 1 : -1, k = clamp((this.t - 60 * u.i) / 260, 0, 1), to = u.boss ? 1.3 : 1, b = z * to, x = W / 2 + s * (46 + z / 2 + (L.filter(v => v.side === u.side).length > 1 ? u.i : 0) * (z + 10)) - b / 2; G.save(); G.globalAlpha = k; mat(u.id, u.evo, x, cy - (b - z) / 2 + (1 - EASE.back(k)) * 18 + (calm() ? 0 : Math.sin(this.t * .004 + u.i * 1.6 + u.side) * 2), b); G.restore(); }
    tx('gặp', W / 2, y, 17, '#ffe9a3', { f: 'd', al: 'center', out: INK }); const w = Math.min(330, W * .5), x = (W - w) / 2, q = H * .62; bar(x, q, w, 16, clamp(this.p, 0, 1), GOLD); tx(this.d < .8 ? 'Đang chuyển thú và sân tới' : 'Đang bày sân', W / 2, q + 32, 13.5, '#dfeeee', { al: 'center', f: 'b' });
    ibtn('bk', 9, 6, 32, 'la-chay', () => this.bo(veScr(this.at))); if (this.t > 2600) btn('c2d', W / 2 - 80, H - 58, 160, 42, 'Đánh 2D luôn', () => this.danh2D(), { size: 14.5, c: '#2b6a78' });
  }
}
Tran3D.rinh();
