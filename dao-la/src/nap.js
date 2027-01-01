// ===== Cửa vào phần trận 3D =====
// Chỉ tải khi cần, từng file nhỏ trong thư mục 3d/ nằm cạnh trang. Máy không có WebGL2, mạng hỏng hoặc người chơi chọn 2D thì trận chạy đúng như bản 2D.
// Bên ngoài chỉ gọi: tranMoi(at) thay cho new Fight(at); S.opt.b3 = 0 là đánh 2D, không ghi gì là 3D.
const Tran3D = window.Tran3D = {
  TEP: {"thu/chung":[90602,"94d7a2dc"],"thu/chung1":[112768,"9f21472f"],"thu/chung2":[105428,"7162c23e"],"thu/chuoi":[119455,"94f8807c"],"thu/chuoi1":[122579,"473d7927"],"thu/chuoi2":[117516,"2e88bbd4"],"thu/co":[90852,"7cc88e6d"],"thu/co1":[113217,"b3dba511"],"thu/co2":[109752,"863014be"],"thu/coc":[266767,"d1c118ff"],"thu/coc1":[134869,"622ace6d"],"thu/coc2":[131109,"4b47b900"],"thu/coi":[118562,"4412c1a0"],"thu/coi1":[137015,"2decc8ad"],"thu/coi2":[146856,"35b6871e"],"thu/cualo":[165261,"37426196"],"thu/cualo1":[143383,"4d289da5"],"thu/cualo2":[135718,"24dc1205"],"thu/culi":[120626,"c1619734"],"thu/culi1":[126051,"3c02521d"],"thu/culi2":[123501,"e1b00cca"],"thu/de":[112640,"949f0a67"],"thu/de1":[113938,"45eb7d79"],"thu/de2":[115413,"b0b6e422"],"thu/den":[67416,"af8a6e06"],"thu/den1":[81959,"9c9f3e6d"],"thu/den2":[71599,"5632321b"],"thu/dieu":[136463,"3b83c5e9"],"thu/dieu1":[143676,"1f2fa8b8"],"thu/dieu2":[138585,"743ba29c"],"thu/gieng":[88753,"c90d2c7a"],"thu/heo":[226276,"ab7f26a1"],"thu/heo1":[128648,"219e6337"],"thu/heo2":[127125,"bc16ba19"],"thu/kemdao":[56179,"57c2c7f7"],"thu/kemdao1":[62098,"cc86f2b2"],"thu/kemdao2":[80661,"ba544910"],"thu/lac":[91002,"264967ea"],"thu/lac1":[99096,"0ebbb4fb"],"thu/lac2":[88273,"2587722d"],"thu/loa":[70145,"4c72b7c1"],"thu/loa1":[94979,"683addeb"],"thu/loa2":[91735,"31bb6b3d"],"thu/mang":[270572,"27a0af54"],"thu/mang1":[127703,"c6a99dcf"],"thu/mang2":[133536,"7d0723b5"],"thu/matna":[74387,"83afe0b0"],"thu/matna1":[94644,"bd03688c"],"thu/matna2":[90121,"546f24d1"],"thu/mocau":[95055,"6308b60d"],"thu/mocau1":[93494,"09bb61d5"],"thu/mocau2":[96671,"f88f19ce"],"thu/muc":[151334,"89d3c9fc"],"thu/muc1":[156543,"654d37a1"],"thu/muc2":[131636,"a86f2470"],"thu/nghe":[226412,"8b9e2433"],"thu/nghe1":[128755,"a98b22a2"],"thu/nghe2":[131814,"ddc2ee91"],"thu/ngheo":[125713,"b423f560"],"thu/ngheo1":[123671,"23a4e650"],"thu/ngheo2":[123829,"b97c1b0a"],"thu/nieu":[181813,"f458fdf2"],"thu/nieu1":[123898,"28ad6085"],"thu/nieu2":[125640,"987da786"],"thu/phich":[77193,"caadf86c"],"thu/phoi":[93530,"62c341d0"],"thu/phongdat":[59131,"28e72c50"],"thu/phongdat1":[85051,"09a930c4"],"thu/phongdat2":[75531,"ee53370e"],"thu/roinuoc":[74528,"629d2961"],"thu/roinuoc1":[90263,"25c38cfd"],"thu/roinuoc2":[75876,"4e9e865b"],"thu/rom":[95769,"dd641ced"],"thu/rua":[108331,"5f9489b0"],"thu/rua1":[101246,"69084f49"],"thu/rua2":[111220,"aa3a8857"],"thu/sieuthuoc":[57612,"c5ade2d7"],"thu/sieuthuoc1":[75216,"844a40b6"],"thu/sieuthuoc2":[71224,"467b2941"],"thu/taudien":[74148,"d36f1f1d"],"thu/taudien1":[82238,"5a6cd389"],"thu/taudien2":[66395,"a9459add"],"thu/thoiloi":[121504,"3f53c686"],"thu/thoiloi1":[126177,"e6dc6ad8"],"thu/thoiloi2":[131286,"4f3e2084"],"thu/thung":[93374,"cf861d04"],"thu/thung1":[92815,"52a8012d"],"thu/thung2":[109093,"2483418c"],"thu/tivi":[99167,"e42aaf33"],"thu/trau":[94664,"97cc174b"],"thu/trau1":[98233,"70fccfd2"],"thu/trau2":[113288,"bfd6e734"],"thu/vere":[84966,"9be63b97"],"thu/vere1":[102901,"037a73ab"],"thu/vere2":[75519,"920d1a00"],"thu/voi":[92310,"19c76670"],"dc":[3625693,"48c766db"],"san/da":[255891,"63a9fc4c"],"san/suong":[237481,"4d5a3d09"],"san/nom":[244857,"3e4512e4"],"san/sam":[224384,"939be7e4"],"ma":[1695845,"16a1045b"]}, // tên file: [byte, mã nội dung], build_ghep.py điền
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
