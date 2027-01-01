// ===== Cửa vào phần trận 3D =====
// Chỉ tải khi cần, từng file nhỏ trong thư mục 3d/ nằm cạnh trang. Máy không có WebGL2, mạng hỏng hoặc người chơi chọn 2D thì trận chạy đúng như bản 2D.
// Bên ngoài chỉ gọi: tranMoi(at) thay cho new Fight(at); S.opt.b3 = 0 là đánh 2D, không ghi gì là 3D.
const Tran3D = window.Tran3D = {
  TEP: {"thu/chung":[77832,"a5216ce9"],"thu/chung1":[100002,"f4a767fc"],"thu/chung2":[92664,"d4bf6c23"],"thu/chuoi":[105659,"5a68344f"],"thu/chuoi1":[108779,"3a065b30"],"thu/chuoi2":[103723,"a831d2c3"],"thu/co":[80471,"0182dd17"],"thu/co1":[102834,"6143686f"],"thu/co2":[99369,"f3a86948"],"thu/coc":[249931,"b8bb8fed"],"thu/coc1":[118035,"86c5c4bf"],"thu/coc2":[114273,"a087066c"],"thu/coi":[92858,"6c734d54"],"thu/coi1":[111313,"8ac4da44"],"thu/coi2":[101293,"d7cf6fdc"],"thu/cualo":[257143,"2cf305cc"],"thu/cualo1":[123868,"77f3eb10"],"thu/cualo2":[117094,"c92d3902"],"thu/culi":[101799,"6fb1f408"],"thu/culi1":[107222,"203efe5c"],"thu/culi2":[104672,"61cbcda6"],"thu/de":[107509,"26384eba"],"thu/de1":[108910,"0e5e25d7"],"thu/de2":[110224,"f5d7bf60"],"thu/den":[54279,"3baec152"],"thu/den1":[68828,"5d857040"],"thu/den2":[58468,"7ae075a0"],"thu/dieu":[132824,"342e52a4"],"thu/dieu1":[140037,"6bcaf374"],"thu/dieu2":[134946,"d66f4894"],"thu/gieng":[82566,"548b4907"],"thu/heo":[225341,"8a441004"],"thu/heo1":[127709,"e1ac8137"],"thu/heo2":[126190,"7ffafeac"],"thu/kemdao":[41189,"e05e734d"],"thu/kemdao1":[47110,"a62d1c25"],"thu/kemdao2":[65669,"56d4efed"],"thu/lac":[90665,"fac775b9"],"thu/lac1":[98757,"df7b49f4"],"thu/lac2":[87936,"79477cc8"],"thu/loa":[53385,"ef0bb3a7"],"thu/loa1":[78217,"ddc241cc"],"thu/loa2":[74973,"412bf71c"],"thu/mang":[255796,"edc6599f"],"thu/mang1":[112924,"79391635"],"thu/mang2":[118757,"08afffb5"],"thu/matna":[58446,"49c996ec"],"thu/matna1":[78697,"5049e70c"],"thu/matna2":[74176,"1aec0a37"],"thu/mocau":[94303,"dcf547a9"],"thu/mocau1":[92742,"4f0e9b11"],"thu/mocau2":[95916,"53dc61fd"],"thu/muc":[131621,"0fd2906e"],"thu/muc1":[136832,"0f337111"],"thu/muc2":[111925,"dade77aa"],"thu/nghe":[221242,"5a86ec53"],"thu/nghe1":[123587,"f42d0e3f"],"thu/nghe2":[126644,"07a70b0c"],"thu/ngheo":[118582,"87fa8d29"],"thu/ngheo1":[116540,"daa20d70"],"thu/ngheo2":[116698,"871e8d90"],"thu/nieu":[167323,"819ae9ef"],"thu/nieu1":[109408,"9a9b0563"],"thu/nieu2":[111152,"d2da8cab"],"thu/phich":[72109,"f89c467e"],"thu/phoi":[93407,"ef3f5109"],"thu/phongdat":[46791,"7ecdf86f"],"thu/phongdat1":[72713,"3805f64a"],"thu/phongdat2":[63193,"1130dec1"],"thu/roinuoc":[60346,"e2c13625"],"thu/roinuoc1":[76078,"c9aad423"],"thu/roinuoc2":[61692,"81988de8"],"thu/rom":[88977,"7da50df0"],"thu/rua":[107647,"6f527bb5"],"thu/rua1":[100564,"ece4a4fd"],"thu/rua2":[110538,"91a011ca"],"thu/sieuthuoc":[41779,"25ed170a"],"thu/sieuthuoc1":[59381,"18f1f00d"],"thu/sieuthuoc2":[55391,"a7b51be3"],"thu/taudien":[57933,"7cffac3f"],"thu/taudien1":[66023,"9fc2df95"],"thu/taudien2":[50180,"63881cba"],"thu/thoiloi":[101520,"a22d720e"],"thu/thoiloi1":[106192,"5a298ef7"],"thu/thoiloi2":[111304,"dd8665a1"],"thu/thung":[73146,"d08f485e"],"thu/thung1":[72587,"73603613"],"thu/thung2":[88867,"1bf088e5"],"thu/tivi":[92597,"6f7d6504"],"thu/trau":[82256,"6470d70d"],"thu/trau1":[85827,"d6f2bdd0"],"thu/trau2":[100882,"6834720e"],"thu/vere":[79254,"d16961d4"],"thu/vere1":[97189,"5d6e32dd"],"thu/vere2":[69807,"ce04a66e"],"thu/voi":[86762,"bf7c1e3e"],"dc":[1635952,"1462d5e7"],"san/da":[255867,"4971510c"],"san/suong":[237399,"4c169159"],"san/nom":[244780,"09ed1f85"],"san/sam":[224222,"5b8ad748"],"ma":[1452677,"d6589683"]}, // tên file: [byte, mã nội dung], build_ghep.py điền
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
