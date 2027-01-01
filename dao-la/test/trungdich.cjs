// Phép đo lúc ra đòn: đúng khung trừ máu, đồ vật (hoặc tay chân, miếng đất bay) có thật sự chạm con bị trừ máu không, chạm bằng cái gì, đang lao theo hướng nào, có chọc xuống đất không.
// Chiêu nhiều địch thì đo riêng từng con. node test/trungdich.cjs [con,con|het] [json] [phần] [số phần]
const { moGame } = require('../../dao-la-3d/test/ghep_gia.cjs'), [, , loc = 'het', inra, ph, sp] = process.argv, XA = .35;
// chiêu không chạm bằng đồ vật (tiếng, hơi lạnh, lời nguyền...) thì ghi ["MIEN", "lý do"] trong test/dung/<con>.json, phải nói rõ lý do mới được miễn
// đồ phải dùng đúng cách: [đồ hay khớp nào phải chạm, lúc chạm nó đang đi hướng nào]. xuong: từ trên nện xuống; toi: lao về phía địch; '' chỉ cần chạm. Nguồn đối chiếu: bảng ảnh thật trong dao-la-3d/DO-VAT-THAT.md
const DUNG = Object.assign({
  'coi.nghienhat_2': ['^chayT', 'xuong'], 'coi.coi_giadeu': ['^chay', 'xuong'], 'coi.coi_dapchay': ['^chay', 'xuong'], 'coi.giatoi': ['^chay', 'xuong'], 'coi.xayhai': ['dc_thot', ''], 'coi.dethot': ['dc_thot', 'xuong'], 'coi.coi_cuoi': ['dc_thot', 'xuong'], 'coi.nghienhat': ['^thot', '']
}, ...require('fs').readdirSync(__dirname + '/dung').filter(f => f.endsWith('.json')).map(f => JSON.parse(require('fs').readFileSync(__dirname + '/dung/' + f, 'utf8'))));
let hong = 0, ok = 0; const RA = [], du_ = (u, l) => `${l}: ${u[1] || 'không thấy đồ'} cách ${u[0]}, xuống ${-u[2]}, tới ${u[3]}`;
(async () => {
  const t = await moGame({ w: 844, h: 390, dpr: 1, seed: 5, ve: 'khong' }); await t.nhip(600); const L = s => t.lay(s), J = s => JSON.parse(L('JSON.stringify(' + s + ')'));
  let D = J('SP_IDS').flatMap(i => [0, 1, 2].map(e => [i, e])); if (loc !== 'het') D = D.filter(d => loc.split(',').some(x => x === d[0] || x === d[0] + d[1])); if (sp) D = D.filter((_, i) => i % sp === +ph);
  const roi = new Set();
  for (const [id, evo] of D) {
    const phu = ['mang', 'nghe', 'cualo'].filter(x => x !== id).slice(0, 2);
    L(`{S=newSave();for(const i of SP_IDS){addThu(S,i,26,0);S.own[i].tm=400}S.own['${id}'].evo=${evo};S.team=['${phu[0]}','${id}','${phu[1]}'];S.clear=12;S.tang=24;S.dem=STAGES.map(()=>7);S.opt.snd=0;S.opt.spd=1;S.tut={kn:1,x3:1};S=cleanSave(packSave(S));commit();go(new MapScr(1))}`); await t.nhip(400);
    L('vaoTran(2)'); await t.doi('scr instanceof Fight&&!trans', 30000); await t.doi('scr.mine||scr.het3', 40000);
    L(`if(!window.DO_){window.DO_={on:0,V:[],ho:[]};const v=new (SAN_.cam.c.position.constructor)(),
      luoi=(m,n,ten,ra)=>{const A=m.geometry.attributes.position;if(!A)return;const b=Math.max(1,Math.ceil(A.count/n)),si=m.isSkinnedMesh&&m.geometry.attributes.skinIndex,sw=si&&m.geometry.attributes.skinWeight;for(let i=0;i<A.count;i+=b){if(si){m.getVertexPosition(i,v);let k=0,w=-1;for(let j=0;j<4;j++){const x=sw.getComponent(i,j);if(x>w){w=x;k=si.getComponent(i,j)}}ra.push(v.clone().applyMatrix4(m.matrixWorld).toArray().concat(ten+m.skeleton.bones[k].ten_))}else{v.fromBufferAttribute(A,i).applyMatrix4(m.matrixWorld);ra.push([v.x,v.y,v.z,ten])}}};
      const MAT=new Map(),mat=(m,n,ten,ra)=>{const G=m.geometry;let S=MAT.get(G.uuid);if(!S){const A=G.attributes.position,I=G.index,N=(I?I.count:A.count)/3,T=[],a=v.clone(),b=v.clone(),c=v.clone(),g=i=>I?I.getX(i):i;let s=0;for(let i=0;i<N;i++){a.fromBufferAttribute(A,g(i*3));b.fromBufferAttribute(A,g(i*3+1)).sub(a);c.fromBufferAttribute(A,g(i*3+2)).sub(a);s+=b.cross(c).length();T.push(s)}S=[];let j=0;for(let i=0;i<n;i++){const x=(i+.5)/n*s;while(T[j]<x)j++;let u=(i*.618034)%1,w=(i*.381966*1.7)%1;if(u+w>1){u=1-u;w=1-w}a.fromBufferAttribute(A,g(j*3));b.fromBufferAttribute(A,g(j*3+1)).sub(a);c.fromBufferAttribute(A,g(j*3+2)).sub(a);S.push(a.clone().addScaledVector(b,u).addScaledVector(c,w))}MAT.set(G.uuid,S)}for(const q of S){v.copy(q).applyMatrix4(m.matrixWorld);ra.push([v.x,v.y,v.z,ten])}};
      DO_.chup=()=>{const a=SAN_.conDanh,R=[];if(!a)return R;if(!a.daTen){for(const k in a.k)a.B[a.k[k]].ten_=k;a.daTen=1}a.g.updateMatrixWorld(true);luoi(a.mesh,420,'',R);for(const m of SAN_.vatTam||[]){if(!m.geometry||m.visible===false)continue;m.updateMatrixWorld(true);if(!m.parent||m.scale.x<.02||m.isInstancedMesh)continue;mat(m,500,'vat:'+(m.name||'?')+'#'+m.id,R);m.children.forEach(c=>c.geometry&&!c.isInstancedMesh&&!c.isPoints&&c.geometry.attributes.position&&mat(c,200,'vat:'+(m.name||'?')+'#'+m.id,R))}
        for(const h of SAN_.hieu.hat)if(h.t>50||h.t==null)R.push([h.x,h.y,h.z,'hat:'+h.k]);for(const h of SAN_.HX.diem)if(h.t>50)R.push([h.p.x,h.p.y,h.p.z,'bot:'+h.oi]);return R};
      DO_.foe=q=>{const R=[];q.g.updateMatrixWorld(true);for(const k in q.k)q.B[q.k[k]].ten_=k;luoi(q.mesh,520,'',R);return R};
      DO_.gan=(P,F)=>{const g={};let x0=9,x1=-9,y1=-9,z0=9,z1=-9;for(const f of F){x0=Math.min(x0,f[0]);x1=Math.max(x1,f[0]);y1=Math.max(y1,f[1]);z0=Math.min(z0,f[2]);z1=Math.max(z1,f[2])}for(const p of P){const l=p[3][0]==='v'?'vat':p[3][0]==='h'&&p[3][3]===':'?'hat':p[3].startsWith('bot')?'bot':'than';const o=g[l]||(g[l]={d:9});if(p[0]<x0-o.d||p[0]>x1+o.d||p[1]>y1+o.d||p[2]<z0-o.d||p[2]>z1+o.d)continue;for(const f of F){const d=Math.hypot(p[0]-f[0],p[1]-f[1],p[2]-f[2]);if(d<o.d){o.d=d;o.p=p;}}}return g};
      const m0=SAN_.mot;SAN_.mot=function(e,o){if(DO_.on&&e.t==='hit'){const q=this.con(e.v),F=DO_.foe(q);{const o={};for(const p of DO_.chup())if(p[3][0]==='v'){const x=o[p[3]]||(o[p[3]]=[0,0]);x[0]+=p[1];x[1]++}for(const k in o)if(o[k][0]/o[k][1]<DO_.day){DO_.day=o[k][0]/o[k][1];DO_.dayT=k}}DO_.ho.push({v:e.v.side+':'+e.v.i,F,truoc:DO_.V.slice(),sau:[DO_.chup()]})}return m0.call(this,e,o)};
      DO_.khung=()=>{const P=DO_.chup();DO_.V.push(P);if(DO_.V.length>5)DO_.V.shift();for(const h of DO_.ho)if(h.sau.length<5)h.sau.push(P);}}`);
    const kn = J(`scr.b.units.find(u=>u.side===0&&u.id==='${id}').kn`);
    for (const k of kn) {
      if (roi.has(id + k)) continue; roi.add(id + k); let kq = null;
      for (let lan = 0; lan < 3 && !(kq && kq.length); lan++) {
        L(`for(const u of scr.b.units){u.hp=u.max;u.fx={};u.shield=0;u.no=60}scr.b.over=0;for(const c of SAN_.cons){c.song=true;c.nghiK=1;c.nhamGiu=0;SAN_.bien.dongBo(c)}`); await t.nhip(200);
        L(`{const b=scr.b,u=b.units.find(u=>u.side===0&&u.id==='${id}'),k='${k}';u.kn[0]=k;b.q=[u,...b.units.filter(x=>x!==u)];b.cuaU=u;u.cd=[0,0,0,0];u.no=100;b.over=0;let ev;try{const ts=b.targets(u,k);b.play(0,ts[ts[0]&&ts[0].side===0?0:Math.min(1,ts.length-1)]);ev=b.take()}catch(e){ev=[]}ev=ev.filter(e=>!['turn','round','end','ko'].includes(e.t));for(const e of ev)if(e.t==='hit')e.d=Math.min(e.d,50);window.__x=0;DO_.on=1;DO_.V=[];DO_.ho=[];DO_.day=9;SAN_.dien(ev).then(()=>__x=1,e=>{__x=1})}`);
        for (let T = 0; T < 14000 && !L('__x'); T += 16.7) { await t.khung(16.7); L('DO_.khung()'); }
        L('DO_.on=0'); const du0 = DUNG[id + '.' + k], mien = du0 && du0[0] === 'MIEN', du = mien ? null : du0; kq = J(`DO_.ho.map(h=>{const r={v:h.v},l=[...h.truoc.slice(-4),...h.sau].map(P=>DO_.gan(P,h.F)),i0=Math.min(4,h.truoc.length);for(const k of ['than','vat','hat','bot']){let b=9,w='',i1=-1,p;l.forEach((g,i)=>{if(g[k]&&g[k].d<b){b=g[k].d;w=g[k].p[3];i1=i;p=g[k].p}});if(b<9)r[k]=[+b.toFixed(2),w,i1-i0]}
          const du=${JSON.stringify(du || null)};if(du){const re=new RegExp(du[0]),Ps=[...h.truoc.slice(-4),...h.sau],F=h.F,tam=F.reduce((a,f)=>[a[0]+f[0]/F.length,a[1]+f[1]/F.length,a[2]+f[2]/F.length],[0,0,0]);let b=9,ten='';for(const P of Ps.slice(0,i0+3)){const Q=P.filter(p=>re.test(p[3].replace('vat:',''))),g=DO_.gan(Q,F);for(const k in g)if(g[k].d<b&&g[k].p){b=g[k].d;ten=g[k].p[3]}}const tb=P=>{const Q=P.filter(p=>p[3]===ten);return Q.length?[0,1,2].map(j=>Q.reduce((a,p)=>a+p[j],0)/Q.length):null},A=tb(Ps[0]),B=tb(Ps[i0-1]||Ps[0]);r.du=[+b.toFixed(2),ten,A&&B?+(B[1]-A[1]).toFixed(2):0,A&&B?+(Math.hypot(A[0]-tam[0],A[1]-tam[1],A[2]-tam[2])-Math.hypot(B[0]-tam[0],B[1]-tam[1],B[2]-tam[2])).toFixed(2):0]}return r})`);
      }
      const day = J('[+DO_.day.toFixed(2),DO_.dayT||""]'), x = { k: id + evo + '.' + k, hit: kq, day: day[0] < -.1 ? day : 0 }; RA.push(x);
      for (const h of kq) { const c = Math.min((h.than || [9])[0], (h.vat || [9])[0], (h.hat || [9])[0], (h.bot || [9])[0]); h.c = c; const u = h.du, sai = u && (u[0] > .25 ? du_(u, 'chưa chạm') : DUNG[id + '.' + k][1] === 'xuong' && u[2] > -.08 ? du_(u, 'không nện xuống') : DUNG[id + '.' + k][1] === 'toi' && u[3] < .05 ? du_(u, 'không lao tới địch') : 0); if (sai) { hong++; console.log('HỎNG:', x.k, sai); } else if (c <= XA || (DUNG[id + '.' + k] || [])[0] === 'MIEN') ok++; else { hong++; if (!inra) console.log('HỎNG:', x.k, 'trừ máu', h.v, 'mà không có gì chạm tới, gần nhất', c); } }
      if (x.day) { hong++; console.log('HỎNG:', x.k, 'lúc trúng đòn đồ nằm dưới đất', x.day.join(' ')); }
      if (inra) console.log(JSON.stringify(x));
    }
    L('go(new MapScr(1))'); await t.nhip(300);
  }
  const loi = t.D.loi.filter(x => !/getShaderPrecision/.test(x)); if (loi.length) { hong++; console.log('HỎNG: lỗi chạy', loi[0].slice(0, 300)); }
  console.log(`${ok} nhát trúng thật, ${hong} hỏng`); process.exit(hong ? 1 : 0);
})().catch(e => { console.error(String(e.stack).slice(0, 800)); process.exit(1); });
