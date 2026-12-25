# Ghép nhiều ảnh thành một tờ để soi nhanh: python3 test/ghepanh.py ra.png cột rộng ảnh...
import sys
from PIL import Image, ImageDraw
ra,cot,rong,*fs=sys.argv[1:];cot=int(cot);rong=int(rong);ims=[]
for f in fs:
    i=Image.open(f).convert('RGB');ims.append((f,i.resize((rong,round(i.height*rong/i.width)))))
h=max(i.height for _,i in ims)+16;hang=(len(ims)+cot-1)//cot
o=Image.new('RGB',(cot*(rong+6),hang*h),'#222');d=ImageDraw.Draw(o)
for k,(f,i) in enumerate(ims):
    x,y=k%cot*(rong+6),k//cot*h;o.paste(i,(x,y+14));d.text((x+3,y+1),f.split('/')[-1],fill='#fff')
o.save(ra)
