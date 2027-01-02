// Chạy nguyên mã trang trong Node, vẽ bằng Skia (cùng bộ vẽ với Chrome), giả lập chạm
const fs=require('fs'),vm=require('vm'),path=require('path');const {createCanvas,Path2D,GlobalFonts}=require('@napi-rs/canvas');
const S0=process.env.SRC?path.resolve(process.env.SRC)+'/':path.join(__dirname,'../src/'),F=path.join(__dirname,'../fonts/');
GlobalFonts.registerFromPath(F+'DelaGothicOne-Regular.sub.ttf','Dela');GlobalFonts.registerFromPath(F+'BeVietnamPro-SemiBold.sub.ttf','Be Vi');GlobalFonts.registerFromPath(F+'BeVietnamPro-ExtraBold.sub.ttf','Be Vi');
const FILES=['data','data2','data3','skills','van','van_lua','van_nuoc','van_co','van_dien','van_dat','van_gio','kit','kit26','engine','bot','progress','art','art2','art3','icons','icons2','icons3','icons4','icons5','icons6','icons7','icons8','art4','scenes','ui','tet','tet2','bt','save','cards','nk','noi','battle','nap','mo3d','am','tiengthu','tieng','tiengcanh_bang','tiengcanh','nhac','nhac_dg','bat','fab','menu','map','thu','trang','do','kq','duyen','hanh','cho','pvp','tet3','capnhat','game'];
// nhe: bút vẽ giả, chỉ giữ phép biến đổi và đo chữ (đo bằng bút thật, nhớ lại). Nhanh hơn cả chục lần, dùng cho các phép thử chỉ đọc chữ và bấm nút; không chụp ảnh được.
// Chữ vẽ vào ảnh đệm được nhớ theo ảnh, lúc dán ảnh lên màn thì e.docAnh báo lại, nên nhãn vẽ sẵn trên thẻ cũng đọc được
const THAT=createCanvas(4,4).getContext('2d'),DO=new Map();
class NheCtx{
  constructor(c){this.canvas=c;c.chu=[];this.m=[1,0,0,1,0,0];this.kho=[];this.globalAlpha=1;this.font='10px sans-serif'}
  save(){this.kho.push([this.m.slice(),this.globalAlpha,this.font,this.textAlign,this.fillStyle,this.strokeStyle,this.lineWidth])}
  restore(){const k=this.kho.pop();if(k)[this.m,this.globalAlpha,this.font,this.textAlign,this.fillStyle,this.strokeStyle,this.lineWidth]=k}
  transform(a,b,c,d,e,f){const m=this.m;this.m=[m[0]*a+m[2]*b,m[1]*a+m[3]*b,m[0]*c+m[2]*d,m[1]*c+m[3]*d,m[0]*e+m[2]*f+m[4],m[1]*e+m[3]*f+m[5]]}
  translate(x,y){this.transform(1,0,0,1,x,y)} scale(x,y){this.transform(x,0,0,y,0,0)} rotate(r){const c=Math.cos(r),s=Math.sin(r);this.transform(c,s,-s,c,0,0)}
  setTransform(a,b,c,d,e,f){this.m=typeof a==='object'?[a.a,a.b,a.c,a.d,a.e,a.f]:[a,b,c,d,e,f]} resetTransform(){this.m=[1,0,0,1,0,0]} getTransform(){const [a,b,c,d,e,f]=this.m;return{a,b,c,d,e,f}}
  bao(s,x,y,w){const [a,b,c,d,e,f]=this.m,X=a*x+c*y+e,Y=b*x+d*y+f;if(this.nghe)this.nghe(s,X,Y,w*Math.hypot(a,b));else if(!this.chinh&&this.canvas.chu.length<99)this.canvas.chu.push([s,X,Y,w*Math.hypot(a,b)])}
  fillText(s,x,y){s=String(s);if(NheCtx.moi)NheCtx.moi(s);if(this.chinh)return;const w=this.measureText(s).width;this.bao(s,this.textAlign==='center'?x-w/2:this.textAlign==='right'?x-w:x,y,w)}
  drawImage(c,...a){if(!c||!c.chu||!c.chu.length||this.chinh&&!this.nghe)return;const [sx,sy,sw,sh,x,y,w,h]=a.length>4?a:[0,0,c.width,c.height,a[0],a[1],a.length>2?a[2]:c.width,a.length>2?a[3]:c.height],p=w/sw,q=h/sh;for(const [s,X,Y,l] of c.chu)if(X>=sx-1&&X<=sx+sw&&Y>=sy-1&&Y<=sy+sh)this.bao(s,x+(X-sx)*p,y+(Y-sy)*q,l*p)}
  measureText(s){const k=this.font+'|'+s;let w=DO.get(k);if(w===undefined){THAT.font=this.font;w=THAT.measureText(String(s)).width;DO.set(k,w)}return{width:w}}
}
for(const k of ['fill','stroke','fillRect','strokeRect','clearRect','strokeText','clip','beginPath','closePath','moveTo','lineTo','arc','arcTo','ellipse','rect','roundRect','bezierCurveTo','quadraticCurveTo','setLineDash','putImageData'])NheCtx.prototype[k]=function(){};
for(const k of ['createLinearGradient','createRadialGradient','createConicGradient','createPattern'])NheCtx.prototype[k]=()=>({addColorStop(){},setTransform(){}});
function env({w=780,h=360,dpr=2,save=null,claude=null,seed=null,diu=0,nhe=0}={}){
  const errs=[],L={},store={};if(save)store['daola.save.v1']=JSON.stringify(save);
  const cv={n:0};const mk=()=>{cv.n++;const c=nhe?{width:4,height:4,getContext(k){if(/^webgl/.test(k))return null;return this.but||(this.but=new NheCtx(this))}}:createCanvas(4,4);c.style={};c.addEventListener=(k,f)=>{L[k]=f};c.setPointerCapture=()=>{};c.getBoundingClientRect=()=>({left:0,top:0,width:w,height:h});return c};
  const main=mk(),live={textContent:''};if(nhe)main.getContext('2d').chinh=1;let raf=null,T=0,tid=1;const timers=new Map();
  const document={hidden:false,getElementById:id=>id==='game'?main:id==='live'?live:null,createElement:()=>mk(),addEventListener(){},fonts:{load:()=>Promise.resolve([])}};
  const win={};const g={window:win,document,innerWidth:w,innerHeight:h,console:{...console,error:(...a)=>{errs.push(a.map(x=>x&&x.stack||x).join(' '))}},Path2D,Math:Object.create(Math),JSON,Date:Object.assign(function(...a){return new Date(...a)},{now:()=>1.8e12+T}),performance:{now:()=>T},
    localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},requestAnimationFrame:f=>{raf=f;return 1},addEventListener:(k,f)=>{L['win:'+k]=f},
    setTimeout:(f,ms=0)=>{timers.set(tid,{at:T+ms,f});return tid++},clearTimeout:i=>timers.delete(i),setInterval:(f,ms)=>{const i=tid++,q=()=>timers.set(i,{at:T+ms,f:()=>{q();f()}});q();return i},clearInterval:i=>timers.delete(i),matchMedia:q=>({matches:!!diu&&/reduced-motion/.test(q)}),Promise,Map,Set,Object,Array,Uint8Array,Number,String,parseInt,isFinite,WeakMap};
  for(const k of Object.getOwnPropertyNames(Math))try{g.Math[k]=Math[k]}catch(e){}
  if(seed!=null){let s=seed;g.Math.random=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
  Object.assign(win,{devicePixelRatio:dpr,claude});win.requestAnimationFrame=g.requestAnimationFrame;
  vm.createContext(g);
  // nạp từng tệp thành từng mẩu riêng theo đúng thứ tự như trang ghép (build.py): dùng thứ của tệp sau ngay lúc nạp thì hỏng ở đây luôn, đừng gộp lại một mẩu
  for(const f of FILES)vm.runInContext(fs.readFileSync(S0+f+'.js','utf8'),g,{filename:f+'.js'});const src=`;this.X={_ev:s=>eval(s),lay:s=>{try{return eval(s)}catch(e){return undefined}},get fab(){return typeof fab==='undefined'?null:fab},get oFab(){return typeof oFab==='function'?oFab:null},get MUC(){return typeof MUC==='undefined'?[]:MUC},get DAU_MUC(){return typeof DAU_MUC==='undefined'?[]:DAU_MUC},get scrollers(){return scrollers},zoneAt,closeModal,get toastS(){return toastS},get S(){return S},set S(v){S=v},get scr(){return scr},get zones(){return zones},get modals(){return modals},go,get W(){return W},get H(){return H},get U(){return U},get OX(){return OX},get OY(){return OY},get ROT(){return ROT},get DOC(){return DOC},datXoay,cloud,EL,STAGES,SPECIES,SP_IDS,KN,NET,FX,knOf,dongKN,moTa,ganKN,Fight,MapScr,ThuScr,BatScr,Tron,TIENG,tronDu,tronAi,settleTron,Detail,DoScr,ChoScr,PvpScr,choGiaDo,choBoMo,choMuaQua,choMuaDo,choBanNhieu,choRaNhieu,Result,Evo,Nhanh,DaScr,DEM,DO_IDS,CAU_DO,doSheet,demSheet,DuyenScr,HanhScr,thanSheet,tongSheet,hanhSheet,hoTro,sucBo,sucCua,sucDoi,lucDoiMinh,moCua,get sucSheet(){return typeof sucSheet==='function'?sucSheet:null},DUYEN,D_IDS,QUA,Q_IDS,BAU,B_IDS,SUU_LOAI,suuCua,suuTong,moSuu,VAI_TRO,VT_IDS,vaiTroOf,vtBT,mucDuyen,bacDuyen,soTim,choAn,chupBo,moiBo,tuiQua,moHT,luatTron,dichSheet,moKN,coGiMoi,vaoTran,demMo,soAn,tranOf,teamFor,doFoes,demFoes,get P(){return P},vuong,buong,netOf,netK,tenThu,Battle,rngFrom,ultOf,Title,Starter,newSave,addThu,rollGear,equip,settle,help,settings,openUnit,ren,boDo,commit,resize,get trans(){return trans},cleanSave,packSave,get anims(){return anims},autoEquip,canEvo,evolve,upCost,wornBy,audit(f){const kep=()=>scrollNow?{y:scrollNow.y,y0:scrollNow.y0,vh:scrollNow.vh,x0:scrollNow.x0,vw:scrollNow.vw}:null;const o=tx;tx=(s,x,y,size,col,op={})=>{const g=op.g||G;g.font=FONT[op.f||'x'](size);let w=g.measureText(String(s)).width,z=size;if(op.max&&w>op.max){z=size*op.max/w;w=op.max}if(!op.g||op.g===G){const m=G.getTransform(),q=DPR*U,k=m.a/q;if(ROT){const k=m.b/q;if(Math.abs(m.a)<.01)f(String(s),z*k,m.f/q+x*k-OX,w*k,op.al,(innerWidth*DPR-m.e)/q+y*k-OY,kep(),op,G.globalAlpha)}else if(Math.abs(m.b)<.01)f(String(s),z*k,m.e/q+x*k-OX,w*k,op.al,m.f/q+y*k-OY,kep(),op,G.globalAlpha)}o(s,x,y,size,col,op)}}}`;
  vm.runInContext(src,g,{filename:'thu_x.js'});const X=g.X;
  const flush=()=>new Promise(r=>setImmediate(r));
  const e={timers,cv,X,main,errs,store,live,get T(){return T},
    // f(chữ) được gọi với MỌI chữ vẽ ra, kể cả chữ vẽ vào ảnh đệm (chỉ khi nhe), và mọi câu đọc cho người khiếm thị
    moiChu(f){NheCtx.moi=f;let t=live.textContent;Object.defineProperty(live,'textContent',{configurable:true,get:()=>t,set(s){t=s;if(s)f(String(s),1)}})},
    async tick(ms,st=+process.env.STEP||16){const end=T+ms;while(T<end){T+=st;for(const [i,t] of [...timers])if(t.at<=T){timers.delete(i);t.f()}await flush();if(raf){const f=raf;raf=null;f(T)}await flush()}},
    ev(k,x,y){const f=L[k],a=(x+X.OX)*X.U,b=(y+X.OY)*X.U;f({clientX:X.ROT?w-b:a,clientY:X.ROT?a:b,pointerId:1,type:k,cancelable:true,preventDefault(){}})},
    tay(k,cx,cy,id){L[k]({clientX:X.ROT?w-cy:cx,clientY:X.ROT?cx:cy,pointerId:id,type:k,cancelable:true,preventDefault(){}})},
    async tapXY(x,y){e.ev('pointerdown',x,y);await e.tick(48);e.ev('pointerup',x,y);await e.tick(32)},
    // coi như đã xem mọi tờ báo cái mới và lời nhắc, để không bảng nào tự bung ra giữa phép thử. Tờ mới thêm sau này (v8, v9...) cũng nằm trong đây
    daXem(S=X.S){for(let i=2;i<30;i++)S.tut['v'+i]=1;S.tut.tron=S.tut.ht=S.tut.da=1;const cn=X._ev('typeof CAP_NHAT!=="undefined"&&CAP_NHAT[0]&&CAP_NHAT[0].ma');if(cn)S.tut.cn=cn},
    zone:id=>[...X.zones].reverse().find(z=>z.id===id),
    async tap(id){const z=e.zone(id);if(!z)throw new Error('khong thay nut '+id+' o man '+X.scr.name+' co: '+X.zones.map(z=>z.id).join(','));await e.tapXY(z.x+z.w/2,z.y+z.h/2);return true},
    // sang mục khác bằng nút tròn: bung hàng, chờ hàng mở hết, chạm mục. Đang ở mục đó rồi thì thôi. Màn con thì lùi ra trước
    TEN:{map:'map',bat:'bat',da:'da',pvp:'pvp',thu:'thu',duyen:'duyen',do:'do',cho:'cho'},
    async moHang(max=1500){if(!X.fab||!X.fab.mo)await e.tap('fab');const t0=T;while(!(X.zones.some(z=>/^nv/.test(z.id))&&(!X.fab||X.fab.k>=.999))){await e.tick(32);if(T-t0>max)throw new Error('hang muc khong bung o man '+X.scr.name)}},
    async nav(id,ms=700){for(let i=0;i<4&&!e.zone('fab')&&!e.zone('nv'+id)&&e.zone('bk');i++){await e.tap('bk');await e.tick(ms)}if(id==='map'||id==='da'||id==='pvp'){if(X.scr.name===e.TEN[id])return false;if(!e.zone('nvdau')&&!e.zone('nv'+id))await e.moHang();if(!e.zone('nv'+id)){await e.tap('nvdau');await e.tick(80)}await e.tap('nv'+id);await e.tick(ms);if(X.scr.name!==e.TEN[id])throw new Error('cham muc '+id+' ma ra man '+X.scr.name);return true}const cur=X.fab?X.fab.cur:null;if(id!=='st'&&(cur?cur===id:X.scr.name===e.TEN[id]))return false;if(!e.zone('nv'+id))await e.moHang();await e.tap('nv'+id);await e.tick(ms);if(id!=='st'&&X.scr.name!==e.TEN[id])throw new Error('cham muc '+id+' ma ra man '+X.scr.name);return true},
    // về mục id: có nút lùi thì bấm lùi, không thì đi bằng nút tròn
    async ve(id,ms=700){if(e.zone('bk')){await e.tap('bk');await e.tick(ms)}if(X.scr.name!==e.TEN[id])await e.nav(id,ms)},
    // cuộn cho nút id lộ ra và không bị nút khác đè, trả về nút đó
    async cuon(id){let z=e.zone(id);if(!z)return null;const thay=()=>{z=e.zone(id);if(!z)return false;const x=z.x+z.w/2,y=z.y+z.h/2,a=X.zoneAt(x,y);return a&&a.id===id};if(thay())return z;const sc=z&&z.clip;if(!sc)return z;sc.y=Math.max(0,Math.min(sc.max,sc.y+z.y+z.h/2-(sc.y0+sc.vh/2)));await e.tick(60);for(const d of [0,60,-120,180]){if(thay())return z;sc.y=Math.max(0,Math.min(sc.max,sc.y+d));await e.tick(48)}return thay()?z:null},
    async tapCuon(id){const z=await e.cuon(id);if(!z)throw new Error('khong cham toi duoc '+id+' o man '+X.scr.name);return e.tap(id)},
    async drag(x0,y0,x1,y1){e.ev('pointerdown',x0,y0);for(let i=1;i<=8;i++){e.ev('pointermove',x0+(x1-x0)*i/8,y0+(y1-y0)*i/8);await e.tick(16)}e.ev('pointerup',x1,y1);await e.tick(32)},
    async until(f,max=60000){const t0=T;while(!f()){await e.tick(48);if(T-t0>max)throw new Error('cho qua lau: '+f)}},
    // nghe chữ nằm trong các ảnh đệm được dán lên màn (chỉ khi nhe): f(chữ, trái, phải, y) theo đơn vị của game
    docAnh(f){const g=main.getContext('2d');g.nghe=f&&((s,x,y,l)=>{const q=main.width/w*X.U,a=X.ROT?y:x,b=X.ROT?main.width-x:y;f(s,a/q-X.OX,(a+l)/q-X.OX,b/q-X.OY)})},
    shot(p){if(process.env.OUT)p=p.replace('/tmp/',process.env.OUT+'/');fs.writeFileSync(p,main.toBuffer('image/png'))},resize(w2,h2){w=w2;h=h2;g.innerWidth=w2;g.innerHeight=h2;L['win:resize']()},key(k){L['win:keydown']({key:k})}};
  return e;
}
module.exports=env;
