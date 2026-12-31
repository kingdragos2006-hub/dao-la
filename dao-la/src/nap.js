// ===== Cửa vào phần trận 3D =====
// Chỉ tải khi cần, từng file nhỏ trong thư mục 3d/ nằm cạnh trang. Máy không có WebGL2, mạng hỏng hoặc người chơi chọn 2D thì trận chạy đúng như bản 2D.
// Bên ngoài chỉ gọi: tranMoi(at) thay cho new Fight(at); S.opt.b3 = 0 là đánh 2D, không ghi gì là 3D.
const Tran3D = window.Tran3D = {
  TEP: {"thu/chung":[77817,"33ab06d6"],"thu/chung1":[99987,"e55dee53"],"thu/chung2":[92649,"d52f118a"],"thu/chuoi":[105649,"755286b7"],"thu/chuoi1":[108771,"835c752f"],"thu/chuoi2":[103710,"715ca7f2"],"thu/co":[71790,"8db22740"],"thu/co1":[94153,"6ceacf0a"],"thu/co2":[90686,"658dc7d2"],"thu/coc":[249894,"a6123c20"],"thu/coc1":[117998,"d43eeb69"],"thu/coc2":[114236,"3966107e"],"thu/coi":[92831,"43028243"],"thu/coi1":[111286,"0e4072ee"],"thu/coi2":[101266,"905ec98a"],"thu/cualo":[257025,"096e93b6"],"thu/cualo1":[123750,"15c76c71"],"thu/cualo2":[116976,"6e44fde9"],"thu/culi":[101780,"52b28a65"],"thu/culi1":[107206,"7a4c3436"],"thu/culi2":[104656,"dab293d6"],"thu/de":[97541,"d5c3dd42"],"thu/de1":[98942,"44bf020c"],"thu/de2":[100256,"30a7ac3a"],"thu/den":[54270,"42461118"],"thu/den1":[68818,"53fedd01"],"thu/den2":[58455,"9518de53"],"thu/dieu":[94939,"1264ee16"],"thu/dieu1":[102152,"16aa8f4c"],"thu/dieu2":[97061,"54c9f985"],"thu/gieng":[82523,"db0ce08b"],"thu/heo":[214639,"23759535"],"thu/heo1":[117007,"c6282725"],"thu/heo2":[115488,"e9671542"],"thu/kemdao":[41175,"0cad90f0"],"thu/kemdao1":[47096,"b132ba3c"],"thu/kemdao2":[65655,"521e802e"],"thu/lac":[81187,"76559765"],"thu/lac1":[89281,"8ce96186"],"thu/lac2":[78456,"1f3f827e"],"thu/loa":[53313,"0f8e049d"],"thu/loa1":[78145,"f23e7e9a"],"thu/loa2":[74901,"bbd40fdc"],"thu/mang":[255755,"399e58ee"],"thu/mang1":[112886,"82ab58bb"],"thu/mang2":[118719,"fd959c60"],"thu/matna":[58432,"1111a1e9"],"thu/matna1":[78683,"4762e225"],"thu/matna2":[74162,"57208389"],"thu/mocau":[82448,"97e3208e"],"thu/mocau1":[80885,"96951828"],"thu/mocau2":[84061,"b6d12a27"],"thu/muc":[131441,"9f0ce1da"],"thu/muc1":[136652,"f4ea6d69"],"thu/muc2":[111742,"aa274fb0"],"thu/nghe":[210266,"423f8034"],"thu/nghe1":[112608,"0ac66285"],"thu/nghe2":[115668,"4e7eb76a"],"thu/ngheo":[107296,"5262bf30"],"thu/ngheo1":[105256,"79650bcb"],"thu/ngheo2":[105414,"c697358a"],"thu/nieu":[167230,"695d9390"],"thu/nieu1":[109315,"d772e62b"],"thu/nieu2":[111056,"a2a885cd"],"thu/phich":[72061,"22755b72"],"thu/phoi":[90106,"81e98674"],"thu/phongdat":[46783,"8a6d4bd3"],"thu/phongdat1":[72705,"a28df2d2"],"thu/phongdat2":[63183,"e8e5343f"],"thu/roinuoc":[60332,"d03642a0"],"thu/roinuoc1":[76064,"23019b48"],"thu/roinuoc2":[61680,"e7696325"],"thu/rom":[88967,"3885a2b1"],"thu/rua":[95785,"f19105a7"],"thu/rua1":[88704,"1dffa1b2"],"thu/rua2":[98680,"26ce08b7"],"thu/sieuthuoc":[41763,"52170851"],"thu/sieuthuoc1":[59363,"c49935c7"],"thu/sieuthuoc2":[55373,"9f554f16"],"thu/taudien":[57921,"01fbeebb"],"thu/taudien1":[66009,"62c9e1f3"],"thu/taudien2":[50168,"61cbcd75"],"thu/thoiloi":[101468,"691eded6"],"thu/thoiloi1":[106140,"9a47f041"],"thu/thoiloi2":[111249,"fe4343c8"],"thu/thung":[73132,"1da28f0e"],"thu/thung1":[72575,"688f24da"],"thu/thung2":[88853,"146fdf55"],"thu/tivi":[92589,"9266e9f3"],"thu/trau":[82182,"4646c98b"],"thu/trau1":[85753,"983768e2"],"thu/trau2":[100808,"2c531846"],"thu/vere":[68122,"267d573f"],"thu/vere1":[86064,"5902f1c7"],"thu/vere2":[58677,"a3e4ffbb"],"thu/voi":[86747,"8cf6a3cc"],"dc":[1286115,"45076bd6"],"san/da":[255861,"51a0ff52"],"san/suong":[237349,"9b3948f5"],"san/nom":[244743,"4bec0d4f"],"san/sam":[224148,"8da5fdfe"],"ma":[1282458,"0e124922"]}, // tên file: [byte, mã nội dung], build_ghep.py điền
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
    const T = this.TEP, l = this.can(f.sc, f.tran && f.tran.dot === 1 && f.tran.dich2 ? [...f.b.units, ...f.tran.dich2] : f.b.units), tong = l.reduce((a, k) => a + T[k][0], 0); let co = 0; const them = k => { co += T[k][0]; bao(co / tong * .8); };
    await Promise.all(l.map(k => this.tep(k).catch(e => { if (k.startsWith('thu/')) return; if (k !== 'ma' && k !== 'san/da') return this.tep('san/da'); throw e; }).then(() => them(k))));
    const v = this.viec.then(() => f.bo3 ? 0 : this.M.chuan(f, this.sanCua(f.sc), p => bao(.8 + p * .2))); this.viec = v.catch(() => {}); return v;
  },
  // lúc rảnh ở ngoài menu: tải trước file của trận kế tiếp, từng file một, chưa chạy gì nên không làm giật menu
  async truoc() {
    const n = navigator.connection; if (n && (n.saveData || n.effectiveType && n.effectiveType !== '4g')) return; if (!this.duoc()) return; const at = Math.min(S.clear, STAGES.length - 1), l = this.can(scOf(at), (() => { const f2 = foesFor(at); return [...S.team.map(id => ({ id, evo: S.own[id].evo })), ...f2, ...(tranOf(S, at).haiDot ? doiDot1(S, at, f2) : [])]; })());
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
