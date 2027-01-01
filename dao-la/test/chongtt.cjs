// Phép thử trạng thái chồng nhau: bật từng bộ 2, 3, 5 và cả 18 trạng thái trên con to, nhỏ, bay, thân ngang rồi đo trên hình thật.
// Luật: mắt luôn lộ từ phía trước, da chỉ một lớp màu, hình không đâm vào nhau, không tràn kho hình, không nhấp nháy, gỡ hết thì sân sạch.
// node test/chongtt.cjs [đủ] [phần] [số phần] : thêm "đủ" thì chạy cả 36 loài 3 dạng
const fs = require('fs'), { moGame } = require('../../dao-la-3d/test/ghep_gia.cjs'), [, , du, ph, sp] = process.argv;
let hong = 0, ok = 0; const T = (ten, d, ct = '') => { if (d) ok++; else { hong++; if (hong < 40) console.log('HỎNG:', ten, ct); } };
const K = ['bong', 'cham', 'hang', 'uot', 'te', 'ngu', 'nut', 'nhanh', 'gong', 'ne', 'hoi', 'gai', 'nghen', 'cay', 'doc', 'khoa', 'hen', 'khien'];
const cap = []; for (let i = 0; i < K.length; i++) for (let j = i + 1; j < K.length; j++) cap.push([K[i], K[j]]);
const bo = [['nghen', 'hoi', 'bong'], ['nghen', 'hang', 'bong', 'doc'], ['khien', 'gong', 'hen', 'ngu', 'te'], ['gong', 'nut', 'khoa', 'nghen'], ['khien', 'nghen', 'bong', 'hoi', 'gai'], ['cham', 'hang', 'nhanh', 'ne', 'uot'], K.slice(0, 9), K];
(async () => {
  const t = await moGame({ w: 844, h: 390, dpr: 1, seed: 5, ve: 'khong' }); await t.nhip(600); const L = s => t.lay(s);
  let doi = [['cualo:0', 'dieu:0', 'nghe:0'], ['mang:0', 'rua:0', 'ngheo:2']];
  if (du) { const ids = JSON.parse(L('JSON.stringify(SP_IDS)')), D = [0, 1, 2].flatMap(e => ids.map(i => i + ':' + e)); doi = []; for (let i = 0; i < D.length; i += 3) doi.push(D.slice(i, i + 3)); if (sp) doi = doi.filter((_, i) => i % sp === +ph); }
  for (const [iD, d3] of doi.entries()) {
    const D = d3.map(x => x.split(':'));
    L(`{S=newSave();for(const i of SP_IDS)addThu(S,i,26,0);${D.map(([i, e]) => `S.own['${i}'].evo=${e};`).join('')}S.team=${JSON.stringify(D.map(x => x[0]))};S.clear=12;S.tang=24;S.dem=STAGES.map(()=>7);S.opt.snd=0;S.tut={kn:1,x3:1};S=cleanSave(packSave(S));commit();go(new MapScr(1))}`); await t.nhip(500);
    L('vaoTran(2)'); await t.doi('scr instanceof Fight&&!trans', 30000); await t.doi('scr.mine||scr.het3', 40000);
    L(`scr.step=function(){};window.BAT=l=>{scr.b.units.forEach(u=>{u.hp=u.max;u.fx={};u.shield=0;for(const k of l)if(k==='khien')u.shield=u.max*.3|0;else u.fx[k]=3});for(const c of SAN_.cons)SAN_.tt.dongBo(c)};
      window.DO=()=>{const S=SAN_.tt,H=SAN_.hieu,R={mat:[],da:[],dam:[],nan:0,tran:[]},V=SAN_.cons[0].g.position.clone(),Q=V.clone(),dem={};
        for(const m of H.mi)if(m.a>0&&!m.chet)dem[m.k]=(dem[m.k]||0)+1;for(const k in dem)if(H.kho[k]&&dem[k]>H.kho[k].max)R.tran.push(k+' '+dem[k]+'/'+H.kho[k].max);
        for(const [c,o] of S.m){const b=c.luoi(c.u).xuong.findIndex(x=>x[0]==='mat'),ym=V.setFromMatrixPosition(c.B[b].matrixWorld).y,cao=c.diem.cao*c.to,p=c.g.position,P=[];
          if(Object.values(o).filter(x=>x.dk>.05).length>1)R.da.push(c.u.id);
          for(const k in o){const x=o[k];for(const n in x.K||{})for(const m of x.K[n].l){const r=Math.max(m.a,m.b,m.c);if(!isFinite(m.x+m.y+m.z+r)){R.nan++;continue}if(r<.05)continue;
            if(n!=='tk')P.push([k,m.x,m.y,m.z,r]);
            if(['gong','nghen','khoa','nut','khien'].includes(k)||n==='tk'){const g=Math.atan2(m.x-p.x,m.z-p.z)-c.yaw*Math.PI/180,l=Math.abs(Math.atan2(Math.sin(g),Math.cos(g)));if(l<.6){const e=H.kho[m.k].geometry||H.kho[m.k].m.geometry;e.boundingBox||e.computeBoundingBox();const B=e.boundingBox;let t=-9;for(let i=0;i<8;i++){Q.set((i&1?B.max:B.min).x*m.a,(i&2?B.max:B.min).y*m.b,(i&4?B.max:B.min).z*m.c).applyQuaternion(m.q);t=Math.max(t,m.y+Q.y)}if(t>ym+(o.ngu?.25:.02)*cao)R.mat.push(c.u.id+c.u.evo+' '+k+(n==='tk'?'*':'')+' '+((t-ym)/cao).toFixed(2))}}}}
          for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j];if(a[0]!==b[0]&&Math.hypot(a[1]-b[1],a[2]-b[2],a[3]-b[3])<(a[4]+b[4])*.2)R.dam.push([a[0],b[0]].sort().join('+'))}}
        R.mat=[...new Set(R.mat)];const d={};R.dam.forEach(x=>d[x]=(d[x]||0)+1);R.dam=d;return JSON.stringify(R)}`);
    for (const b of du ? bo : iD ? bo : bo.concat(cap)) {
      L(`BAT(${JSON.stringify(b)})`); await t.nhip(1300); const r = JSON.parse(L('DO()')), ten = b.length > 9 ? 'cả 18' : b.join('+');
      T('mắt lộ: ' + ten, !r.mat.length, r.mat.slice(0, 8).join(', ')); T('một lớp màu da: ' + ten, !r.da.length, r.da.join()); T('số hỏng: ' + ten, !r.nan, r.nan); T('tràn kho: ' + ten, !r.tran.length, r.tran.join(', '));
      const n = Object.entries(r.dam).filter(x => x[1] > 12); T('đâm nhau: ' + ten, !n.length, n.map(x => x.join(':')).join(', '));
    }
    L('BAT([])'); await t.nhip(2500); const con = +L('[...SAN_.tt.m.values()].reduce((a,o)=>a+Object.keys(o).length,0)'); T('gỡ hết thì sạch ' + d3, !con, con);
  }
  const loi = t.D.loi.filter(x => !/WebGL|Precision/.test(x)); T('không lỗi', !loi.length, String(loi[0]).slice(0, 300));
  console.log(ok + ' đạt, ' + hong + ' hỏng'); process.exit(hong ? 1 : 0);
})().catch(e => { console.error(String(e.stack).slice(0, 900)); process.exit(1); });
