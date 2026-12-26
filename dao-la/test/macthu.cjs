// Mặc thử, đeo đồ tốt nhất và xem trước đổi thú: số xem trước phải đúng bằng số sau khi làm thật
const fs=require('fs'),e=require('./env.cjs')({w:800,h:360,dpr:1,save:JSON.parse(fs.readFileSync(__dirname+'/v4/save_het.json')),seed:9});
(async()=>{const X=e.X,J=s=>JSON.parse(X._ev('JSON.stringify('+s+')'));let hong=0;const T=(t,ok,x='')=>{if(!ok){hong++;console.log('HỎNG:',t,x);}};
await e.tick(400);if(e.daXem)e.daXem();X.modals.length=0;
X._ev("go(new DoScr())");for(let i=0;i<8;i++)await e.tick(100);
const truoc=J('S.own');X._ev("(()=>{const m=scr;m.con=S.team[0];for(const o of Object.keys(SLOT)){const k=S.bag.find(q=>q.o===o&&wornBy(S,q.id)!==m.con);if(k){m.thu[o]=k.id;m.sel=k.id}}})()");await e.tick(100);
T('có món để thử',X._ev('Object.keys(scr.thu).length')>0);T('mặc thử chưa đổi bản lưu',JSON.stringify(J('S.own'))===JSON.stringify(truoc));
const du=X._ev("lucThuDo(S,scr.con,Object.keys(SLOT).map((o,i)=>S.bag.find(k=>k.id===scr.thu[o])||gearOf(S,scr.con)[i]))"),con=X._ev('scr.con');
await e.tap('bt');T('bỏ thử thì sạch, bản lưu y nguyên',X._ev('Object.keys(scr.thu).length')===0&&JSON.stringify(J('S.own'))===JSON.stringify(truoc));
X._ev("(()=>{const m=scr;for(const o of Object.keys(SLOT)){const k=S.bag.find(q=>q.o===o&&wornBy(S,q.id)!==m.con);if(k){m.thu[o]=k.id;m.sel=k.id}}})()");await e.tick(100);await e.tap('eqb');await e.tick(100);
T('số xem trước bằng số sau khi đeo',X._ev(`lucChienThu(S,'${con}')`)===du,du);
const r=X._ev(`(()=>{let xau=[];const R=(s=>()=>(s=s*16807%2147483647)/2147483647)(77);const ids=Object.keys(S.own);for(let n=0;n<60;n++){S.team=ids.slice().sort(()=>R()-.5).slice(0,3);S.bag=[];for(const id of ids)S.own[id].g={};for(let i=0;i<4+n%26;i++){const g=rollGear(S,R,1+(R()*3|0),1+(R()*3|0));g.lv=R()*8|0;S.bag.push(g);if(R()<.4)equip(S,ids[R()*ids.length|0],g)}const a=S.team.reduce((t,id)=>t+lucChienThu(S,id),0),p=autoEquipPlan(S),n0=autoEquip(S),b=S.team.reduce((t,id)=>t+lucChienThu(S,id),0),deo=S.team.flatMap(id=>Object.values(S.own[id].g));if(b<a||b!==p.tong1||new Set(deo).size!==deo.length)xau.push([n,a,b,p.tong1])}return JSON.stringify(xau)})()`);
T('đeo đồ tốt nhất không bao giờ làm giảm lực, số báo trước đúng',r==='[]',r);
const d=X._ev(`(()=>{let xau=[];for(const id of Object.keys(S.own)){for(let i=0;i<3;i++){if(S.team.includes(id))continue;const p=soDoi(S,i,id),cu=S.team[i];S.team[i]=id;const l=lucChienDoi(teamUnits(S),sucDoi(S));S.team[i]=cu;if(l!==p.lc1)xau.push([id,i,l,p.lc1])}}return JSON.stringify(xau)})()`);
T('xem trước đổi thú đúng bằng lực sau khi đổi',d==='[]',d);
console.log(hong?hong+' phép hỏng':'mặc thử: đạt hết');process.exit(hong?1:0)})().catch(x=>{console.log(x.stack);process.exit(1)});
