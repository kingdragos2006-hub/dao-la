// tạo bản lưu mạnh để máy chơi thử đảo đêm và thú câu đố
const env=require('./env.cjs'),fs=require('fs');const e=env({seed:21});const X=e.X;const S=X.newSave();X.S=S;const r=X.rngFrom(7);
for(const id of ['coc','rua','muc','de','mang','cualo','nghe','dieu','loa','chuoi','heo','thung'])X.addThu(S,id,21,1+Math.floor(r()*2));S.team=['coc','rua','muc'];S.clear=12;S.tang=9;S.wins=60;S.ho=30;S.xu=3000;S.mai=60;S.cd={phich:1,phoi:1,voi:1};
for(let i=0;i<14;i++)S.bag.push(X.rollGear(S,r,3,2));for(const g of S.bag)g.lv=7;X.autoEquip(S);S.tut={v2:1};delete S.k;fs.writeFileSync(__dirname+'/v3/save_manh.json',JSON.stringify(X.packSave(S)));console.log('ok');
