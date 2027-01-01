# Ghép phần trận 3D để cắm vào game chính. Chạy: python3 ghep/build_ghep.py
# Ra: ghep/ra/nap.js (nằm trong index.html của game), ghep/ra/3d/ (đăng cạnh index.html), ghep/ra/tep.json (danh sách file).
import glob,hashlib,json,os,re,shutil,subprocess,sys
Q=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(Q);RA=Q+'/ra';DEM=Q+'/.dem';d=lambda p:open(os.path.join(R,p),encoding='utf8').read()
ten=lambda p:os.path.basename(p)[:-3]
VUNG={'da':'san_gan san_phu san_nen san_xa'.split()} # sân gốc đa; ba vùng kia lấy theo luoi/san_<vùng>_*.js và src/canh_<vùng>.js
LU=[ten(p) for p in sorted(glob.glob(R+'/luoi/*.js'))];DO=[k for k in LU if k.startswith('do_')];DC=[k for k in LU if k.startswith('dc_')];DAO=[k for k in LU if k.startswith('dao_')] # dao_: lưới của bản đồ đảo (bản Tết), đóng riêng thành 3d/dao.js
TROI=[k for k in LU if k=='troi'] ; CAY=[k for k in LU if k=='cay_leo'] # troi: đồ nặn của thời tiết, đóng riêng thành 3d/troi.js, trận và Cây Đa dùng chung
for v in ('suong','nom','sam'):
    l=[k for k in LU if k.startswith('san_'+v+'_')]
    if l and os.path.exists(f'{R}/src/canh_{v}.js'): VUNG[v]=l
THU=[k for k in LU if k not in ('thu','troi','cay_leo') and not k.startswith(('do_','dc_','san_','dao_')) and re.fullmatch(r'[a-z_]+[12]?',k)]
if len(sys.argv)>1: THU=[k for k in THU if k in sys.argv[1].split(',')] # chỉ vài con, để thử cho nhanh

# ---- lưới đã gói, nhớ lại theo giờ sửa file ----
os.makedirs(DEM,exist_ok=True);goc=os.path.getmtime(Q+'/goi.cjs');can=[k for k in DO+DC+DAO+TROI+CAY+THU+[x for v in VUNG.values() for x in v] if not os.path.exists(f'{DEM}/{k}.js') or os.path.getmtime(f'{DEM}/{k}.js')<max(goc,os.path.getmtime(f'{R}/luoi/{k}.js'))]
for i in range(0,len(can),12): subprocess.run(['node',Q+'/goi.cjs',DEM]+can[i:i+12],check=True)
luoi=lambda k:open(f'{DEM}/{k}.js',encoding='utf8').read()

ES=next((p for b in (R+'/node_modules/.bin/esbuild',R+'/../node_modules/.bin/esbuild') for p in ((b+'.cmd',b) if os.name=='nt' else (b,)) if os.path.exists(p)),None)
def gon(s): # bỏ chú thích, khoảng trắng; máy không có esbuild thì để nguyên
    if not ES: return s
    f=f'{DEM}/gon_'+hashlib.md5(s.encode()).hexdigest() # đã gọn lần trước thì lấy lại, khỏi chạy lại esbuild
    if os.path.exists(f): return open(f,encoding='utf8').read()
    r=subprocess.run([ES,'--minify-whitespace','--minify-syntax','--charset=utf8','--log-level=error','--target=chrome80'],input=s,capture_output=True,text=True,encoding='utf8',check=True).stdout
    open(f,'w',encoding='utf8').write(r); return r

# ---- mã chung ----
MA=['src/dat.js',None,'src/canh.js','src/hieu.js','src/sang.js','src/hieu2.js','src/trangthai.js','src/luatsan.js','src/bien.js','src/san3.js','src/hinhcat.js','src/clip26.js','src/hx.js','src/tt26.js','src/mem.js','src/nuoc.js','src/cayphuong.js','src/demtrang.js','src/mua.js','src/dien_chung.js','src/dien_hanhtrang.js','src/chieu2.js','src/cuchi.js','src/hud.js','src/dao_dia.js','src/phao3d.js','src/dao_may.js','src/troi3d.js','src/cay_leo.js','src/bando3d.js','src/san_tet.js','src/thoitiet_san.js','ghep/src/tran_ghep.js']
# đạo cụ từng con dùng tới (đọc chuỗi trong mã cảnh của nó): vào trận thì giải nén sẵn đúng chừng đó
cua={}
for f in sorted(glob.glob(R+'/src/mua_*.js')+glob.glob(R+'/src/nghi_*.js')):
    cua.setdefault(re.sub(r'^(mua|nghi)_','',ten(f)),set()).update(x[3:] for x in DC if re.search("['\"`](dc_)?"+re.escape(x[3:])+"['\"`]",open(f,encoding='utf8').read()))
    if 'demTrang(' in open(f,encoding='utf8').read(): cua[re.sub(r'^(mua|nghi)_','',ten(f))].update(['trang','buitre_dem','caycau_dem','nhatranh_dem'])
DC_CUA='const DC_CUA = '+json.dumps({k:sorted(v) for k,v in cua.items() if v},separators=(',',':'))+';\n'
than=DC_CUA+'\n'.join('\n'.join(luoi(k) for k in DO) if f is None else d(f) for f in MA)
# tên khai ở ngoài cùng của mã chung: các file thú, file sân dùng tên nào thì được đưa tên đó
TEN={'THREE'}
for f in ['ghep/src/dau.js']+[f for f in MA if f]:
    for l in d(f).split('\n'):
        m=re.match(r'(?:async )?function\s+(\w+)|class\s+(\w+)',l)
        if m: TEN.add(m[1] or m[2])
        elif re.match(r'(const|let|var)\s',l): TEN.update(re.findall(r'(?:^(?:const|let|var)\s+|,\s*)([A-Za-z_$][\w$]*)\s*=(?![=>])',l))
TU=re.compile(r'(?<![\w$])(?:(?<!\.)|(?<=\.\.\.))[A-Za-z_$][\w$]*')
dung=lambda s:sorted(TEN&set(TU.findall(s)))
ma=lambda s:hashlib.sha1(s.encode()).hexdigest()[:8]

ra={}; kho=set() # ra: tên file -> nội dung chưa có mã; kho: tên mà các file con cần
def con(k,s):
    t=dung(s);kho.update(t);ra[k]=gon("if (Tran3D.nhan('"+k+"', '%%MA%%')) Tran3D.them(function (M) { const { "+', '.join(t)+' } = M; {\n'+s+'\n} });\n')
dien=lambda k:[f'src/{x}_{k}.js' for x in ('dien','nghi','mua') if (x,k)!=('dien','chung') and os.path.exists(f'{R}/src/{x}_{k}.js')] # dien_chung.js là bộ động tác chung, không phải của Bánh Chưng
for k in THU:
    id=k if k in LU and not k[-1] in '12' else k[:-1]; con('thu/'+k,luoi(k)+'\n'.join(d(f) for f in dien(id)))
# ---- đạo cụ chia gói theo chủ: mỗi con thú, mỗi món Hành trang một gói 3d/dc/<chủ>.js, trận có ai thì tải gói của người đó ----
# dc_dung.json: món nào lúc diễn thật được con nào, món nào hỏi tới (ghi bằng tools/ghi_dc.cjs). Cộng thêm tên đọc thấy trong mã cảnh riêng của từng con.
# Món hai chủ trở lên thì chép vào gói của từng chủ; món to mà nhiều chủ thì đứng riêng một gói, sổ DC_KEM ghi ai cần kèm gói nào. Món không ai dùng nằm ở dc/le, trận không tải.
motlan=lambda s:re.sub(r'^LUOI\["(\w+)"\] = ',r'LUOI["\1"] = LUOI["\1"] || ',s,flags=re.M) # hai gói cùng có một món thì giữ bản tới trước
if DC:
    so=json.load(open(Q+'/dc_dung.json',encoding='utf8'));chu={k[3:]:set() for k in DC};KEM={}
    for k,v in so.items():
        if k in chu: chu[k]|=set(v)
    tinh={k:set() for k in chu}
    for f in sorted(glob.glob(R+'/src/mua_*.js')+glob.glob(R+'/src/nghi_*.js')+glob.glob(R+'/src/dien_*.js')):
        c=re.sub(r'^(mua|nghi|dien)_','',ten(f))
        if c in ('chung','hanhtrang') and ten(f).startswith('dien_'): continue
        s_=open(f,encoding='utf8').read()
        for k in chu:
            if re.search("['\"`](dc_)?"+re.escape(k)+"['\"`]",s_): tinh[k].add(c)
        if 'demTrang(' in s_:
            for k in ('trang','buitre_dem','caycau_dem','nhatranh_dem'): chu[k].add(c)
    for k,v in tinh.items():
        if len(v)<8: chu[k]|=v # nhiều hơn thế là chữ trùng tên khớp, tên hạt chứ không phải đạo cụ
    for k in list(chu): # một họ đánh số (socdai0, socdai1...) thì đi cùng nhau
        m=re.fullmatch(r'(\D+)\d',k)
        if m: chu[k]=set().union(*(chu[x] for x in chu if re.fullmatch(re.escape(m[1])+r'\d',x)))
    for k in ('non',): chu[k]={'chung_'} # trạng thái, con nào cũng dính được
    for k in ('trongdong','trongle','denlong'): chu[k].add('luat_') # đồ bày theo luật sân
    GOI={}
    for k,v in chu.items():
        to=os.path.getsize(f'{DEM}/dc_{k}.js')
        if len(v)>=3 and to>18000 or len(v)==2 and to>45000:
            GOI['k_'+k]=[k]
            for c in v: KEM.setdefault(c,[]).append('k_'+k)
        else:
            for c in v or ['le_']: GOI.setdefault(c,[]).append(k)
    for c in sorted(GOI): con('dc/'+c,motlan('\n'.join(luoi('dc_'+k) for k in sorted(GOI[c]))))
TET=set(re.findall(r"'(dao_\w+)'",d('src/san_tet.js')))
if DAO:
    con('dao','\n'.join(motlan(luoi(k)) if k=='dao_tet' else luoi(k) for k in DAO)+d('src/dao_so.js'))
    con('tet',motlan('\n'.join(l for l in luoi('dao_tet').split('\n') if re.match(r'LUOI\["(\w+)"\]',l) and re.match(r'LUOI\["(\w+)"\]',l)[1] in TET))) # đồ Tết bày quanh sân trận, khỏi phải tải cả hòn đảo
if TROI: con('troi','\n'.join(luoi(k) for k in TROI))
if CAY: con('cay','\n'.join(luoi(k) for k in CAY)+d('src/cay_so.js')) # Cây Đa để leo
for v,l in VUNG.items(): con('san/'+v,'\n'.join(luoi(k) for k in l)+('' if v=='da' else d(f'src/canh_{v}.js')))
ra['ma']="if (Tran3D.nhan('ma', '%%MA%%')) (function () {\nconst GOC_TW = tw;\n(function () {\n"+d('lib/three.min.js').rstrip()+'\n'+gon('(function () {\n'+d('ghep/src/dau.js')+than+'\nconst M3 = { '+', '.join(f"{k}: typeof {k} === 'undefined' ? undefined : {k}" for k in sorted(kho|{'SAN','H3','Fight3','CU','taoSan','dongSan','canhCua','nutGoc','dienHanhTrang','Bando3D','DAO_AI','DAO_DAC','DAO_VUNG','DAO_BAI','DAO_KHUNG','daoCao','daoTroi','Troi3D','TR_CANH'}))+', chuan: (f, v, bao) => chuan(v, f, bao) }; Tran3D.mo(M3);\n})();')+'})();\n})();\n'

# ---- ghi ----
shutil.rmtree(RA+'/3d',ignore_errors=True);TEP={}
for k,s in ra.items():
    m=ma(s);s=s.replace('%%MA%%',m);assert '</script' not in s.lower() and '<!--' not in s,k
    p=f'{RA}/3d/{k}.js';os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w',encoding='utf8',newline='\n').write(s);TEP[k]=[len(s.encode()),m]
nap=d('ghep/src/nap.js').replace('{/*TEP*/}',json.dumps(TEP,separators=(',',':'))).replace('{/*KEM*/}',json.dumps({k:sorted(v) for k,v in sorted(KEM.items())},separators=(',',':')));assert '</script' not in nap.lower() and '<!--' not in nap
open(RA+'/nap.js','w',encoding='utf8',newline='\n').write(nap);json.dump({'nap':len(nap.encode()),'tep':{f'3d/{k}.js':v[0] for k,v in TEP.items()}},open(RA+'/tep.json','w'),indent=1)
kb=lambda n:f'{n/1024:.0f}';t=[TEP[k][0] for k in TEP if k.startswith('thu/')]
print('nap.js',kb(len(nap.encode())),'KB, ma.js',kb(TEP['ma'][0]),'KB;','sân:',', '.join(f"{k[4:]} {kb(TEP[k][0])}" for k in TEP if k.startswith('san/')))
print(len(t),'dáng thú, mỗi dáng',kb(min(t)),'tới',kb(max(t)),'KB, tổng',kb(sum(t)),'KB:',', '.join(f"{k[4:]} {kb(TEP[k][0])}" for k in sorted(TEP) if k.startswith('thu/')))
print('cả thư mục 3d:',kb(sum(v[0] for v in TEP.values())),'KB; một trận nặng nhất ngoài ma.js:',kb(sum(sorted(t)[-6:])+max(TEP[k][0] for k in TEP if k.startswith('san/'))),'KB')
