// Diễn từng chiêu trong trận 3D giả rồi ghi lại tiếng nào kêu lúc nào. Không có loa: chỉ ghi giờ, độ to, chỗ vào của từng mẫu.
// Chạy: node chay.cjs <phần> <số phần> <tệp ra> [con,con]   CU=1: tắt tiếng cảnh, ghi bộ tiếng cũ để so.   SPD=.35|1|1.9
// Mốc mới cho dong_canh.cjs: thêm MOC=<thư mục>, khi đó chỉ ghi mốc của cảnh.
const fs=require('fs'),path=require('path'),G=path.resolve(__dirname,'../..');process.env.GAME=process.env.GAME||G;const {moGame}=require('../../../dao-la-3d/test/ghep_gia.cjs');const [,,ph,sp,raTep,loc]=process.argv;
(async()=>{const t=await moGame({w:844,h:390,dpr:1,seed:5,ve:'khong'});await t.nhip(600);const L=s=>t.lay(s),J=s=>JSON.parse(L('JSON.stringify('+s+')'));
let D=J('SP_IDS').flatMap(i=>[0,1,2].map(e=>[i,e]));if(loc)D=D.filter(d=>loc.split(',').includes(d[0]));D=D.filter((_,i)=>i%sp===+ph);const RA=[],roi=new Set();
L(`globalThis.__k=[];globalThis.__c=[];TiengThu.mo=async ten=>({ten,dau:0,moc:TiengThu.tho[ten][1]/1e3,length:48000,duration:3,numberOfChannels:1,getChannelData:()=>[]});
Am.mo=()=>true;Am.day=()=>{};Am.hen=()=>{};Am.xep=()=>{};Am.khi=(k,f)=>{};Am.nho=(k,g)=>__k.push([performance.now(),'~nho',k,g,0,0,0]);Nhac.chay=()=>{};Nhac.buoc=()=>{};
Am.gio=()=>performance.now()/1e3;Am.ac={state:'running',get currentTime(){return performance.now()/1e3}};
Am.keu=(b,o={})=>{__k.push([(o.t==null?Am.gio():o.t)*1e3,b.ten,o.v==null?1:o.v,o.nhanh||1,o.tu||0,o.pan||0,o.vang==null?.34:o.vang,o.het||0])};
{const m=TC.moc;TC.moc=function(ten,id,p){if(TC.L)__c.push([performance.now(),ten,id||'']);return m.call(this,ten,id,p)}}
${process.env.CU?'TC.chieu=()=>undefined;':''}`);
for(const [id,evo] of D){const phu=['mang','nghe','cualo'].filter(x=>x!==id).slice(0,2);
L(`{S=newSave();for(const i of SP_IDS){addThu(S,i,26,0);S.own[i].tm=400}S.own['${id}'].evo=${evo};S.team=['${phu[0]}','${id}','${phu[1]}'];S.clear=12;S.tang=24;S.dem=STAGES.map(()=>7);S.opt.snd=1;S.opt.nh=6;S.opt.tg=8;S.opt.spd=${process.env.SPD||1};S.tut={kn:1,x3:1};S=cleanSave(packSave(S));commit();go(new MapScr(1))}`);await t.nhip(400);
L('vaoTran(2)');await t.doi('scr instanceof Fight&&!trans',30000);await t.doi('scr.mine||scr.het3',40000);
for(const k of J(`scr.b.units.find(u=>u.side===0&&u.id==='${id}').kn`)){if(roi.has(k))continue;roi.add(k);
L(`for(const u of scr.b.units){u.hp=u.max;u.fx={};u.shield=0;u.no=60}scr.b.over=0;for(const c of SAN_.cons){c.song=true;c.nghiK=1;c.nhamGiu=0;SAN_.bien.dongBo(c)}`);
L(`TC.san([{id:'${id}',evo:${evo},kn:['${k}']}]);for(const t of TiengThu.TEP.tran[2].split(' '))TiengThu.xin(t)`);await t.nhip(200);try{await t.doi(`!TiengThu.hang.length&&!TiengThu.dangGiai&&(${process.env.CU?1:0}||TC.sanSang('${k}',{id:'${id}',evo:${evo}}))`,12000)}catch(e){console.log('chưa đủ tiếng',k)}
L(`{const b=scr.b,u=b.units.find(u=>u.side===0&&u.id==='${id}'),k='${k}';u.kn[0]=k;b.q=[u,...b.units.filter(x=>x!==u)];b.cuaU=u;u.cd=[0,0,0,0];u.no=100;b.over=0;let ev;try{const ts=b.targets(u,k);b.play(0,ts[ts[0]&&ts[0].side===0?0:Math.min(1,ts.length-1)]);ev=b.take()}catch(e){ev=[]}ev=ev.filter(e=>!['turn','round','end','ko'].includes(e.t));for(const e of ev)if(e.t==='hit')e.d=Math.min(e.d,50);window.__x=0;__k.length=0;__c.length=0;globalThis.__t=performance.now();SAN_.dien(ev).then(()=>__x=1,e=>{__x=1})}`);
let T=0;for(;T<16000&&!L('__x');T+=16.7)await t.khung(16.7);
RA.push({id,evo,k,T:Math.round(T),canh:L("__c.length>0"),l:J('__k.map(a=>[Math.round(a[0]-__t),a[1],...a.slice(2).map(x=>Math.round(x*1e3)/1e3)])'),c:J('__c.map(a=>[Math.round(a[0]-__t),a[1]+(a[2]?":"+a[2]:"")])'),d:J(`{ten:KN['${k}'].ten,to:KN['${k}'].to,ult:KN['${k}'].ult||0,suc:KN['${k}'].suc||0}`)})}
L('go(new MapScr(1))');await t.nhip(300)}
fs.writeFileSync(raTep,JSON.stringify(RA));console.log(ph,RA.length,'chiêu; theo cảnh',RA.filter(r=>r.canh).length,'; lỗi',t.D.loi.length,(t.D.loi[0]||'').slice(0,400),'; Am.loi',L('Am.loi'));process.exit()})().catch(e=>{console.log(e.stack.slice(0,900));process.exit(1)})
