// Màn mới của đợt ba: node test/shots6.cjs phone|pad|small|padp
const env=require('./env.cjs'),fs=require('fs'),path=require('path');const mode=process.argv[2]||'phone';const V={phone:[361,740,2],small:[360,600,2],pad:[1357,870,1.1],padp:[960,1250,1]}[mode];
(async()=>{const e=env({w:V[0],h:V[1],dpr:V[2],seed:11,save:JSON.parse(fs.readFileSync(path.join(__dirname,'v1/save_het.json')))});const X=e.X,P=n=>e.shot(`/tmp/n_${mode}_${n}.png`);
 await e.tick(500);await e.tap('go');await e.tick(1600);P('00moi');if(e.zone('cgm'))await e.tap('cgm');await e.tick(300);
 const S=X.S;for(const i of ['chung','muc','mocau','thung'])X.addThu(S,i,15,0);X.addThu(S,'tivi',14);S.cd={tivi:2,phoi:1};S.ho=40;S.dem[0]=7;S.dem[1]=3;S.dem[4]=1;S.moc=0;
 await e.tap('dem');await e.tick(700);P('01dem');await e.tap('san');await e.tick(300);P('02an');await e.tap('mx');await e.tick(200);if(e.zone('meo')){await e.tap('meo');await e.tick(300);P('03meo');await e.tap('mx');await e.tick(200)}
 X.go(new X.MapScr(11,1));await e.tick(700);P('04dem3');X.go(new X.MapScr(9,1));await e.tick(700);P('05dem2');
 X.go(new X.ThuScr());await e.tick(700);X.scr.sc.y=9999;await e.tick(60);P('06thu');
 X.doSheet('phich');await e.tick(300);P('07do');await e.tap('dgoi');await e.tick(200);P('08goi');await e.tap('mx');await e.tick(200);X.doSheet('phoi');await e.tick(300);P('09giai');await e.tap('mx');await e.tick(200);
 for(const id of ['chung','muc','thung']){X.go(new X.Nhanh(id));await e.tick(700);P('10nh_'+id)}
 await e.tap('nh2');await e.tick(300);P('11hoi');await e.tap('yes');await e.tick(2600);P('12evo');await e.until(()=>e.zone('k'));await e.tick(900);P('13evo');await e.tap('k');await e.tick(700);P('14det');
 X.go(new X.Detail('mocau'));await e.tick(700);P('15det0');X.go(new X.Detail('tivi'));await e.tick(700);P('16tivi');
 S.team=['cualo','mang','tivi'].filter(i=>S.own[i]);for(const i of Object.keys(S.own))if(S.team.length<3&&!S.team.includes(i))S.team.push(i);for(const i of S.team)S.own[i].lv=20;
 X.vaoTran({do:'phoi'});await e.tick(1400);P('17do');await e.tick(1200);P('18do');
 await e.until(()=>X.scr.mine);await e.tick(400);P('19do');X.scr.quit();await e.tick(800);
 X.vaoTran({dem:10});await e.tick(1500);P('20dem');await e.until(()=>X.scr.mine);await e.tick(400);P('21dem');await e.tap('lt');await e.tick(300);P('22luat');await e.tap('mx');await e.tick(100);
 X.scr.dead=true;let o=X.settle(S,{dem:5},true,X.demFoes(5),[],Math.random,{guc:0,vong:4,gia:1,nang:7,koBong:0,te:0});X.go(new X.Result({dem:5},o));await e.tick(2400);P('23res');await e.tick(1600);P('24res');if(e.zone('mx'))await e.tap('mx');
 o=X.settle(S,{do:'phoi'},true,X.doFoes(S,'phoi'),[],Math.random,{guc:0,vong:4,gia:3,nang:1,koBong:0,te:0});X.go(new X.Result({do:'phoi'},o));await e.tick(2400);P('25res');
 S.team=[S.team[0],'phoi','tivi'];X.go(new X.ThuScr());await e.tick(700);P('26thu');X.help();await e.tick(300);X.modals[0];P('27help');
 console.log(mode,'xong, loi',e.errs.slice(0,3));
})().catch(x=>{console.error('HONG',mode,x);process.exit(1)});
