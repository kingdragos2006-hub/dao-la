// ===== Cửa vào phần trận 3D =====
// Chỉ tải khi cần, từng file nhỏ trong thư mục 3d/ nằm cạnh trang. Máy không có WebGL2, mạng hỏng hoặc người chơi chọn 2D thì trận chạy đúng như bản 2D.
// Bên ngoài chỉ gọi: tranMoi(at) thay cho new Fight(at); S.opt.b3 = 0 là đánh 2D, không ghi gì là 3D.
const Tran3D = window.Tran3D = {
  TEP: {"thu/chung":[90489,"865e3af9"],"thu/chung1":[112655,"ab4bf49f"],"thu/chung2":[105315,"462a2ffc"],"thu/chuoi":[119391,"05752eab"],"thu/chuoi1":[122515,"2a4a8b82"],"thu/chuoi2":[117452,"5a32df7d"],"thu/co":[90745,"eb8880ee"],"thu/co1":[113110,"76cfb9ef"],"thu/co2":[109645,"0f5c474f"],"thu/coc":[266614,"0badd438"],"thu/coc1":[134716,"479c483e"],"thu/coc2":[130956,"f838cde4"],"thu/coi":[113157,"a63a3614"],"thu/coi1":[131610,"b9179995"],"thu/coi2":[141451,"2883bd8b"],"thu/cualo":[165057,"06deb9ba"],"thu/cualo1":[143179,"53f8b844"],"thu/cualo2":[135514,"dd83d1c5"],"thu/culi":[120520,"5735eb34"],"thu/culi1":[125945,"4c7c04e6"],"thu/culi2":[123395,"fc08b7c5"],"thu/de":[112570,"87e725cb"],"thu/de1":[113868,"9744193f"],"thu/de2":[115343,"3710c0d4"],"thu/den":[67310,"7b1e0835"],"thu/den1":[81853,"350f84dc"],"thu/den2":[71493,"44775d24"],"thu/dieu":[136210,"049eca33"],"thu/dieu1":[143423,"939b8682"],"thu/dieu2":[138332,"b336b9ca"],"thu/gieng":[88701,"7d29aace"],"thu/heo":[226065,"156e94a3"],"thu/heo1":[128437,"a2f7f0b2"],"thu/heo2":[126914,"e3cda1e2"],"thu/kemdao":[56066,"e08de278"],"thu/kemdao1":[61985,"0a8bfe3d"],"thu/kemdao2":[80546,"c8457b8f"],"thu/lac":[90976,"18242524"],"thu/lac1":[99068,"9d1a8f55"],"thu/lac2":[88245,"b41de401"],"thu/loa":[70043,"de1eba9c"],"thu/loa1":[94877,"a4f86a2e"],"thu/loa2":[91633,"eb185be3"],"thu/mang":[270459,"842c5a05"],"thu/mang1":[127590,"bcf1e7f6"],"thu/mang2":[133423,"e3e00013"],"thu/matna":[74242,"155dc93a"],"thu/matna1":[94497,"96a25df0"],"thu/matna2":[89974,"ab66f627"],"thu/mocau":[94991,"ec65c7f2"],"thu/mocau1":[93430,"e2a3cc73"],"thu/mocau2":[96604,"71b6af9a"],"thu/muc":[151039,"50bafabe"],"thu/muc1":[156248,"a8e2c52c"],"thu/muc2":[131341,"da5f82d0"],"thu/nghe":[226228,"e0d07fa5"],"thu/nghe1":[128571,"cdb9a96c"],"thu/nghe2":[131630,"45e7b832"],"thu/ngheo":[125612,"89f666d1"],"thu/ngheo1":[123570,"bf20ed0d"],"thu/ngheo2":[123728,"aaf12981"],"thu/nieu":[181602,"e828bee6"],"thu/nieu1":[123687,"c53d633a"],"thu/nieu2":[125426,"3f728c46"],"thu/phich":[77161,"78258545"],"thu/phoi":[93501,"5188f71a"],"thu/phongdat":[59030,"d20d793f"],"thu/phongdat1":[84950,"8fa915b6"],"thu/phongdat2":[75430,"dde5db4f"],"thu/roinuoc":[74393,"c26a85de"],"thu/roinuoc1":[90125,"ef95e2a2"],"thu/roinuoc2":[75741,"5809abed"],"thu/rom":[95702,"826f7691"],"thu/rua":[108251,"7333df20"],"thu/rua1":[101166,"717389e8"],"thu/rua2":[111140,"499baa5b"],"thu/sieuthuoc":[57482,"a6e4ec42"],"thu/sieuthuoc1":[75084,"ee4c55bd"],"thu/sieuthuoc2":[71092,"a13a9bba"],"thu/taudien":[74005,"52ca54eb"],"thu/taudien1":[82097,"a0eee4f2"],"thu/taudien2":[66252,"c5715709"],"thu/thoiloi":[121332,"5411c9d1"],"thu/thoiloi1":[126002,"a622c035"],"thu/thoiloi2":[131114,"7542f31f"],"thu/thung":[93254,"1cde0cbe"],"thu/thung1":[92695,"45781483"],"thu/thung2":[108973,"652a28c6"],"thu/tivi":[99124,"dd2b7a64"],"thu/trau":[94595,"d4fb6007"],"thu/trau1":[98164,"8a429ab0"],"thu/trau2":[113219,"70219044"],"thu/vere":[84862,"75edf4b6"],"thu/vere1":[102797,"c41170ff"],"thu/vere2":[75415,"ccb494db"],"thu/voi":[92278,"a0e2cbdc"],"dc":[3587252,"1dace948"],"san/da":[255881,"c5df8ea2"],"san/suong":[237437,"97c9f17b"],"san/nom":[244816,"e33ced01"],"san/sam":[224305,"1714c594"],"ma":[1690296,"7cd9f8ab"]}, // tên file: [byte, mã nội dung], build_ghep.py điền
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
