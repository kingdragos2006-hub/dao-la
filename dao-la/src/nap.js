// ===== Cửa vào phần trận 3D =====
// Chỉ tải khi cần, từng file nhỏ trong thư mục 3d/ nằm cạnh trang. Máy không có WebGL2, mạng hỏng hoặc người chơi chọn 2D thì trận chạy đúng như bản 2D.
// Bên ngoài chỉ gọi: tranMoi(at) thay cho new Fight(at); S.opt.b3 = 0 là đánh 2D, không ghi gì là 3D.
const Tran3D = window.Tran3D = {
  TEP: {"thu/chung":[109116,"ed07433d"],"thu/chung1":[131292,"21e8ba1b"],"thu/chung2":[123955,"bed06c76"],"thu/chuoi":[158038,"1278dea6"],"thu/chuoi1":[161162,"4cc49b30"],"thu/chuoi2":[156095,"1f3d4fa9"],"thu/co":[102343,"ca7164fe"],"thu/co1":[124714,"bc0ece1b"],"thu/co2":[121245,"d4400479"],"thu/coc":[297298,"0436f6e6"],"thu/coc1":[165417,"2e66a678"],"thu/coc2":[161646,"a4be4131"],"thu/coi":[134150,"10854251"],"thu/coi1":[152602,"006198c3"],"thu/coi2":[162464,"7f87ebe6"],"thu/cualo":[186248,"45ffa9cb"],"thu/cualo1":[164367,"45ee87c9"],"thu/cualo2":[156701,"39d95c1c"],"thu/culi":[130986,"5148747e"],"thu/culi1":[136421,"bc1c2ff8"],"thu/culi2":[133863,"b3986650"],"thu/de":[120207,"96905f14"],"thu/de1":[121504,"5e400441"],"thu/de2":[122978,"eafb433d"],"thu/den":[92483,"7bfb0d60"],"thu/den1":[107024,"8342aec0"],"thu/den2":[96646,"8bfbb846"],"thu/dieu":[153580,"86af95ae"],"thu/dieu1":[160793,"d04707fd"],"thu/dieu2":[155701,"f76dd573"],"thu/gieng":[98186,"403a9dfb"],"thu/heo":[250612,"030b1e32"],"thu/heo1":[152987,"bec6385a"],"thu/heo2":[151462,"70571766"],"thu/kemdao":[91167,"c9f858dd"],"thu/kemdao1":[96407,"7685672a"],"thu/kemdao2":[114661,"61f769f3"],"thu/lac":[126553,"a253bb19"],"thu/lac1":[134651,"247c3a58"],"thu/lac2":[123828,"bf5a5185"],"thu/loa":[103513,"76dc3274"],"thu/loa1":[128349,"3c261c34"],"thu/loa2":[125108,"1bc43b50"],"thu/mang":[286495,"800097ad"],"thu/mang1":[143623,"7d54efc1"],"thu/mang2":[149459,"e73833b6"],"thu/matna":[116050,"96d60c56"],"thu/matna1":[139391,"57a3565c"],"thu/matna2":[132769,"44a5122d"],"thu/mocau":[119798,"482d0af1"],"thu/mocau1":[118235,"403cef6e"],"thu/mocau2":[121416,"f5562a9c"],"thu/muc":[217384,"bae3c658"],"thu/muc1":[222601,"e2350583"],"thu/muc2":[198756,"ec7ee935"],"thu/nghe":[241014,"24e60676"],"thu/nghe1":[143351,"fe58f4dc"],"thu/nghe2":[146415,"3091d65d"],"thu/ngheo":[136792,"9c757d59"],"thu/ngheo1":[134745,"a5c58c0b"],"thu/ngheo2":[134905,"f99d572e"],"thu/nieu":[211115,"844f1cad"],"thu/nieu1":[153204,"e955c804"],"thu/nieu2":[154942,"a9540d1a"],"thu/phich":[84882,"32bf7672"],"thu/phoi":[109309,"2081eabc"],"thu/phongdat":[87242,"8977e2ca"],"thu/phongdat1":[113163,"ce37d942"],"thu/phongdat2":[103640,"470f4667"],"thu/roinuoc":[102867,"959c67d4"],"thu/roinuoc1":[118601,"ee58df40"],"thu/roinuoc2":[177881,"6c3d77a9"],"thu/rom":[107991,"e7164edb"],"thu/rua":[126588,"5060b357"],"thu/rua1":[119502,"dfcb1d47"],"thu/rua2":[129476,"995da0b0"],"thu/sieuthuoc":[95431,"06077cd7"],"thu/sieuthuoc1":[112190,"a8af9e59"],"thu/sieuthuoc2":[108084,"0686c25f"],"thu/taudien":[103216,"a97f6c2a"],"thu/taudien1":[111304,"beb8e612"],"thu/taudien2":[95460,"ad30e4b4"],"thu/thoiloi":[132039,"ce21d4d4"],"thu/thoiloi1":[136712,"f5250b79"],"thu/thoiloi2":[141823,"2780686d"],"thu/thung":[115876,"27f66976"],"thu/thung1":[115313,"876f28dc"],"thu/thung2":[131597,"99b6203c"],"thu/tivi":[108431,"6edb97d6"],"thu/trau":[130200,"9bd5bfa8"],"thu/trau1":[133768,"4ea99725"],"thu/trau2":[148826,"9d7a3e3d"],"thu/vere":[95375,"569783e2"],"thu/vere1":[113317,"f00ecaae"],"thu/vere2":[85925,"d9e2b980"],"thu/voi":[106164,"d8e40db2"],"dc":[6596701,"547f99a7"],"dao":[1022309,"0dd5c83c"],"san/da":[256059,"1a1f26d8"],"san/suong":[239869,"b6d17d25"],"san/nom":[247946,"81f8be86"],"san/sam":[228178,"aea8e198"],"ma":[1881091,"cb97d441"]}, // tên file: [byte, mã nội dung], build_ghep.py điền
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
