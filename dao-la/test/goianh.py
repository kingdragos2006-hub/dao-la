# Gói ảnh do chup3d.cjs chụp thành 3d/anh/0.js, 1.js, 2.js (theo bước lớn) và ghi cỡ, mã vào src/mo3d.js. python3 test/goianh.py [thư mục ảnh=/tmp/anh3d]
import base64,glob,hashlib,io,json,os,re,sys
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));D=sys.argv[1] if len(sys.argv)>1 else '/tmp/anh3d';p=R+'/src/mo3d.js';s=open(p,encoding='utf8').read();Z=int(re.search(r'\bCO: (\d+)',s)[1]);os.makedirs(R+'/3d/anh',exist_ok=True);G={}
for n in (0,1,2):
    a={}
    for f in sorted(glob.glob(f'{D}/*{n}.png')):
        im=Image.open(f).convert('RGBa').resize((Z,Z),Image.LANCZOS).convert('RGBA');b=io.BytesIO();im.save(b,'WEBP',quality=80,method=6,alpha_quality=88);a[os.path.basename(f)[:-5]]=base64.b64encode(b.getvalue()).decode()
    j=json.dumps(a,separators=(',',':'));m=hashlib.sha1(j.encode()).hexdigest()[:8];t=f'Tran3D.nhan("anh/{n}","{m}")&&Thu3D.nhan({n},{j});\n';open(f'{R}/3d/anh/{n}.js','w').write(t);G[f'anh/{n}']=[len(t),m];print(n,len(a),'ảnh',len(t)//1024,'KB')
s,k=re.subn(r'  GOI: \{.*?\},\n','  GOI: '+json.dumps(G,separators=(', ',': ')).replace('"',"'")+',\n',s);assert k==1;open(p,'w',encoding='utf8',newline='\n').write(s)
