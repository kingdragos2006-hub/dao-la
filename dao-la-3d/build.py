# Ghép thành một trang index.html duy nhất. Chạy: python3 build.py (nặn lại lưới: node models/<tên>.mjs)
import base64,glob,os
R=os.path.dirname(os.path.abspath(__file__));b=lambda n:base64.b64encode(open(os.path.join(R,'fonts',n),'rb').read()).decode();d=lambda p:open(os.path.join(R,p),encoding='utf8').read()
t=d('src/index.tpl.html')
for k,n in {'DELA':'DelaGothicOne-Regular.woff2','BE6':'BeVietnamPro-SemiBold.woff2','BE8':'BeVietnamPro-ExtraBold.woff2'}.items(): t=t.replace('%%'+k+'%%',b(n))
G=['data','data2','data3','skills','engine','art','art2','art3','icons','icons2','icons3','icons4','icons5','scenes','ui','cards'];THU=['coc','cualo','heo','mang','nghe','nieu'] # THU: trang thử chỉ có sáu con này và sân gốc đa; các con, các sân khác đi theo ghep/build_ghep.py
L=sorted(p for p in glob.glob(R+'/luoi/*.js') if os.path.basename(p)[:-3] in THU+['san_gan','san_phu','san_nen','san_xa'] or os.path.basename(p).startswith('do_'))
F=[f'goc/{f}.js' for f in G]+['lib/three.min.js','src/dat.js']+[os.path.relpath(p,R) for p in L]+['src/canh.js','src/hieu.js','src/bien.js','src/san3.js','src/hinhcat.js','src/dien_chung.js']+[f'src/dien_{k}.js' for k in THU]+['src/cuchi.js','src/khung.js','src/hud.js','src/tran.js','src/chay.js']
for f in F: assert '</script' not in d(f).lower() and '<!--' not in d(f), f
s='\n'.join(f'<script>\n{d(f).rstrip()}\n</script>' for f in F)
os.makedirs(R+'/dist',exist_ok=True);open(R+'/dist/index.html','w',encoding='utf8',newline='\n').write(t.replace('%%SCRIPTS%%',s));print(len(F),'file',os.path.getsize(R+'/dist/index.html')//1024,'KB')
