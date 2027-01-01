// ===== Cửa vào phần trận 3D =====
// Chỉ tải khi cần, từng file nhỏ trong thư mục 3d/ nằm cạnh trang. Máy không có WebGL2, mạng hỏng hoặc người chơi chọn 2D thì trận chạy đúng như bản 2D.
// Bên ngoài chỉ gọi: tranMoi(at) thay cho new Fight(at); S.opt.b3 = 0 là đánh 2D, không ghi gì là 3D.
const Tran3D = window.Tran3D = {
  TEP: {"thu/chung":[90244,"cc527c02"],"thu/chung1":[112410,"6bcbcf83"],"thu/chung2":[105072,"a2a04267"],"thu/chuoi":[119190,"4817a869"],"thu/chuoi1":[122314,"cbae2557"],"thu/chuoi2":[117251,"6cf93865"],"thu/co":[80523,"ba27a815"],"thu/co1":[102886,"b4965ac8"],"thu/co2":[99421,"b6999ec6"],"thu/coc":[266950,"5d7ee5bd"],"thu/coc1":[135054,"59c1f071"],"thu/coc2":[131292,"c267f6f1"],"thu/coi":[105391,"bb95998e"],"thu/coi1":[123844,"b81af5f2"],"thu/coi2":[113824,"73e8fe84"],"thu/cualo":[271578,"76b34245"],"thu/cualo1":[138303,"52965759"],"thu/cualo2":[131529,"47f2c58a"],"thu/culi":[114768,"162a305c"],"thu/culi1":[120193,"e4ff445b"],"thu/culi2":[117643,"456b7583"],"thu/de":[107532,"c4a34b31"],"thu/de1":[108933,"331e4a18"],"thu/de2":[110245,"b62053cf"],"thu/den":[66785,"c1e3adab"],"thu/den1":[81328,"a09256f1"],"thu/den2":[70968,"47eaa2aa"],"thu/dieu":[132935,"4bf05e38"],"thu/dieu1":[140148,"0b307cfb"],"thu/dieu2":[135057,"05766b7b"],"thu/gieng":[88201,"05c9d230"],"thu/heo":[225458,"f34fce2b"],"thu/heo1":[127826,"88d9bcc1"],"thu/heo2":[126307,"b30c45dd"],"thu/kemdao":[55039,"5f8dbd0c"],"thu/kemdao1":[60958,"e87472a3"],"thu/kemdao2":[79517,"cb48d6ad"],"thu/lac":[90684,"2dd8d1bc"],"thu/lac1":[98776,"d2a928fc"],"thu/lac2":[87955,"876d1874"],"thu/loa":[68732,"8918721c"],"thu/loa1":[93566,"36e94604"],"thu/loa2":[90322,"c752c959"],"thu/mang":[267011,"19716b4a"],"thu/mang1":[124142,"94abd8fd"],"thu/mang2":[129975,"1500f86e"],"thu/matna":[73148,"8c658a5f"],"thu/matna1":[93401,"df0a9c3c"],"thu/matna2":[88882,"02e4dd8c"],"thu/mocau":[94358,"92dc1cbc"],"thu/mocau1":[92797,"879a2176"],"thu/mocau2":[95971,"d22efb85"],"thu/muc":[151063,"baff5e34"],"thu/muc1":[156274,"13d8e9d9"],"thu/muc2":[131367,"0804a104"],"thu/nghe":[221312,"6dce6e12"],"thu/nghe1":[123657,"b3739bcf"],"thu/nghe2":[126714,"9ef10651"],"thu/ngheo":[118597,"72bba949"],"thu/ngheo1":[116555,"19f8ac24"],"thu/ngheo2":[116713,"db81293b"],"thu/nieu":[180680,"2db61b67"],"thu/nieu1":[122765,"ce513e07"],"thu/nieu2":[124506,"a69236f5"],"thu/phich":[76844,"11dcd495"],"thu/phoi":[93430,"4d78d388"],"thu/phongdat":[59312,"7f7d7411"],"thu/phongdat1":[85232,"6a1766f2"],"thu/phongdat2":[75712,"af5a26b3"],"thu/roinuoc":[74568,"30a2288b"],"thu/roinuoc1":[90300,"5bfc23de"],"thu/roinuoc2":[75916,"8dadf281"],"thu/rom":[95684,"518adada"],"thu/rua":[107678,"849e4f13"],"thu/rua1":[100595,"53d3e8fd"],"thu/rua2":[110569,"d9b3a55b"],"thu/sieuthuoc":[57332,"46ec44cc"],"thu/sieuthuoc1":[74934,"fb817267"],"thu/sieuthuoc2":[70940,"6d870cb6"],"thu/taudien":[73321,"979299f6"],"thu/taudien1":[81413,"36473c6a"],"thu/taudien2":[65568,"d05d4e14"],"thu/thoiloi":[117717,"d66dc15d"],"thu/thoiloi1":[122389,"ef82fe52"],"thu/thoiloi2":[127501,"48c5b6c1"],"thu/thung":[93826,"66af6011"],"thu/thung1":[93267,"c2b8fe46"],"thu/thung2":[109547,"f7fa2b86"],"thu/tivi":[98207,"a516804d"],"thu/trau":[94142,"426ca2c8"],"thu/trau1":[97711,"ee0da6b9"],"thu/trau2":[112766,"60c6e2df"],"thu/vere":[79280,"3d20f3ac"],"thu/vere1":[97215,"d578e9ac"],"thu/vere2":[69833,"79e5f96c"],"thu/voi":[91957,"23760ef7"],"dc":[1635958,"3ade78e5"],"san/da":[255873,"c5895700"],"san/suong":[237423,"59ad7c04"],"san/nom":[244809,"9e1958cc"],"san/sam":[224258,"e905f3fb"],"ma":[1458079,"93ad79f6"]}, // tên file: [byte, mã nội dung], build_ghep.py điền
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
