// Cảnh giữa trận với nết mới, kết quả trên cây, hướng dẫn, thú mới từng con
const env=require('./env.cjs'),fs=require('fs'),path=require('path');const mode=process.argv[2]||'phone';const V={phone:[361,740,2],pad:[1357,870,1.1]}[mode];
(async()=>{const e=env({w:V[0],h:V[1],dpr:V[2],seed:11,save:JSON.parse(fs.readFileSync(path.join(__dirname,'v1/save_het.json')))});const X=e.X,P=n=>e.shot(`/tmp/m_${mode}_${n}.png`);X.S.tut.v2=1;
 await e.tick(500);await e.tap('go');await e.tick(700);for(const i of ['coc','muc','mocau','chuoi','trau','thung','coi','nieu','heo'])X.addThu(X.S,i,15,1);X.S.team=['coc','mocau','trau'];X.S.tang=12;X.S.la=9;
 X.help();await e.tick(300);P('0help');const z=e.zone('mbd');await e.tap('mx');await e.tick(200);
 for(const [id,n] of [['coc','1coc'],['trau','2trau']]){X.go(new X.Detail(id));await e.tick(700);P(n)}
 X.go(new X.Fight({canh:13}));const seen={};await e.tick(300);const f=()=>X.scr;let k=0;while(X.scr.name!=='result'&&k<900){k++;await e.tick(60,30);const s=X.scr;if(s.name!=='battle')continue;for(const t of X.floats||[]){}if(s.mine){await e.tick(260);if(!s.mine)continue;const b=s.b,m=b.think(0);if(!m){await e.tap('gt');continue}const cd=X.CARDS[b.cur.hand[m.hi]],need=cd.to==='e'||cd.to==='a';if((cd.keo||cd.trom||cd.fxs&&cd.fxs[0]==='gai'||cd.hut)&&!seen[cd.ten]){seen[cd.ten]=1;await e.tap('h'+m.hi);await e.tick(200);P('3sel'+Object.keys(seen).length);if(need)await e.tap('u'+m.v.side+m.v.i);else await e.tap('h'+m.hi);await e.tick(700);P('4act'+Object.keys(seen).length);continue}await e.tap('h'+m.hi);await e.tick(60);if(need)await e.tap('u'+m.v.side+m.v.i);else await e.tap('h'+m.hi)}else if(k%9===0&&k<120)P('5mid'+(k/9%6))}
 await e.tick(2500);P('6res');console.log(mode,X.scr.name,Object.keys(seen),'loi',e.errs.slice(0,3));
 const st=X.S;const o=X.settle(st,{canh:st.tang+1},false,[],[],Math.random);X.go(new X.Result({canh:st.tang+1},o));await e.tick(2500);P('7thua');
 X.S.team=['mang','vere','nghe'];X.go(new X.ThuScr());await e.tick(700);P('8thu');
})().catch(x=>{console.error('HONG',x);process.exit(1)});
