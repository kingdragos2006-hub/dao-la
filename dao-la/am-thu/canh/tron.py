# Trộn lại từng chiêu qua đúng đường tiếng của trò chơi (lọc, vang, nén, chặn) rồi đo. python3 tron.py <json...> ; xuất bảng
import sys,json,numpy as np
from scipy.signal import lfilter,fftconvolve
SR=48000;P=__import__('os').environ.get('TAM','/tmp/canh')+'/pcm/';DO=json.load(open(P+'do.json'));C={}
def mau(t):
    if t not in C: c,n,dau,moc=DO[t]; C[t]=np.fromfile(P+t+'.f32','<f4').reshape(c,n)
    return C[t]
def bq(kind,f,q,g=0):
    w=2*np.pi*f/SR;A=10**(g/40);al=np.sin(w)/2/(10**(q/20) if kind=='hp' else q);c=np.cos(w)
    if kind=='hp': b=[(1+c)/2,-(1+c),(1+c)/2];a=[1+al,-2*c,1-al]
    elif kind=='pk': b=[1+al*A,-2*c,1-al*A];a=[1+al/A,-2*c,1-al/A]
    else:
        al=np.sin(w)/2*np.sqrt(2);s=2*np.sqrt(A)*al;b=[A*((A+1)+(A-1)*c+s),-2*A*((A-1)+(A+1)*c),A*((A+1)+(A-1)*c-s)];a=[(A+1)-(A-1)*c+s,2*((A-1)-(A+1)*c),(A+1)-(A-1)*c-s]
    return np.array(b)/a[0],np.array(a)/a[0]
LOC=[bq('hp',65,.7),bq('pk',380,.95,-3),bq('pk',3300,.85,2.4),bq('hs',7200,1,2.2)]
V=[np.fromfile(P+f'vang{i}.f32','<f4') for i in (0,1)];V=[np.interp(np.arange(int(len(v)*48000/44100))*44100/48000,np.arange(len(v)),v) for v in V];E=np.sqrt(sum((v**2).sum() for v in V)/2/len(V[0]));VS=.00125/max(E,.000125)*(44100/SR)  # ConvolverNode normalize như trình duyệt
def nen(x,th,knee,ra,at,re):  # bộ nén gần giống DynamicsCompressor, có bù âm lượng như trình duyệt
    d=np.abs(x).max(0);B=32;n=len(d)//B+1;d=np.pad(d,(0,n*B-len(d))).reshape(n,B).max(1);g=np.zeros(n);e=0.;ca=np.exp(-B/SR/at);cr=np.exp(-B/SR/re)
    L=20*np.log10(d+1e-6);o=L-th;gr=np.where(o<=0,0,np.where(o<knee,(1/ra-1)*o*o/(2*knee),(1/ra-1)*(o-knee/2)))
    for i in range(n):
        c=ca if gr[i]<e else cr;e=gr[i]+(e-gr[i])*c;g[i]=e
    full=(1/ra-1)*max(0,(0-th)-knee/2);bu=-full*.6
    return x*10**((np.interp(np.arange(x.shape[1]),np.arange(n)*B+B/2,g)+bu)/20)
def tron(r,tg=8):
    l=[a for a in r['l'] if a[1][0]!='~'];T=max([r['T']/1e3]+[a[0]/1e3+1.8 for a in l])+1.2;n=int(T*SR);X=np.zeros((2,n));W=np.zeros((2,n));soluong=[]
    for a in l:
        t,ten,v,nh,tu,pan,vg,het=a
        if ten not in DO: continue
        y=mau(ten);i0=(tu+DO[ten][2])*SR;m=int((y.shape[1]-i0)/nh)
        if m<=0: continue
        p=i0+np.arange(m)*nh;p=p[p<y.shape[1]-1];z=np.stack([np.interp(p,np.arange(y.shape[1]),c) for c in y])*v
        if het: k=np.arange(len(p))/SR;z=z*np.where(k>het-.16,np.exp(-(k-het+.16)/.05),1)
        x=max(-1,min(1,pan))
        if z.shape[0]==1: g=(x+1)/2*np.pi/2;z=np.stack([z[0]*np.cos(g),z[0]*np.sin(g)]) if pan else np.stack([z[0],z[0]])
        elif pan:
            if x<=0: g=(x+1)*np.pi/2;z=np.stack([z[0]+z[1]*np.cos(g),z[1]*np.sin(g)])
            else: g=x*np.pi/2;z=np.stack([z[0]*np.cos(g),z[1]+z[0]*np.sin(g)])
        s=max(0,int(t/1e3*SR));e=min(n,s+z.shape[1]);X[:,s:e]+=z[:,:e-s];W[:,s:e]+=z[:,:e-s]*vg;soluong.append((t/1e3,t/1e3+len(p)/SR))
    b=(tg/10)**1.6*1.62;X*=b;W*=b
    for B,A in LOC: X=lfilter(B,A,X)
    X=nen(X*.82,-8.5,10,3.8,.016,.13);R=np.stack([fftconvolve(W[i],V[i]*VS)[:n] for i in (0,1)])*.68;Y=(X+R)*.5;raw=np.abs(Y).max();a=np.abs(Y);Y=np.sign(Y)*np.where(a<.7,a,.7+.24*np.tanh((a-.7)/.24))
    nh_=max([sum(1 for q in soluong if q[0]<=p[0]<q[1]) for p in soluong] or [0]);return Y,raw,nh_
K1=(np.array([1.53512485958697,-2.69169618940638,1.19839281085285]),np.array([1,-1.69065929318241,.73248077421585]));K2=(np.array([1,-2,1]),np.array([1,-1.99004745483398,.99007225036621]))
def lufs(Y):  # độ to cảm nhận: cả chiêu (cổng -10) và khúc 400 ms to nhất
    Z=lfilter(*K2,lfilter(*K1,Y));h=4800;e=(Z**2).sum(0);m=e[:len(e)//h*h].reshape(-1,h).mean(1);q=np.convolve(m,np.ones(4)/4,'valid') if len(m)>4 else m;L=-.691+10*np.log10(q+1e-12);k=q[L>-60]
    if not len(k): return -70,-70
    g=k[-.691+10*np.log10(k)>-.691+10*np.log10(k.mean())-10];return -.691+10*np.log10(g.mean()),L.max()
if __name__=='__main__':
    import concurrent.futures as cf
    ds=[r for f in sys.argv[2:] for r in json.load(open(f))]
    def lam(r): Y,raw,nh=tron(r);I,M=lufs(Y);S=np.abs(np.fft.rfft(Y.mean(0)))**2;f=np.fft.rfftfreq(Y.shape[1],1/SR);b=lambda a,c:S[(f>=a)&(f<c)].sum()/S[f>40].sum()*100;return dict(k=r['k'],id=r['id'],evo=r['evo'],canh=r['canh'],ult=r['d']['ult'],suc=r['d']['suc'],I=round(I,1),M=round(M,1),pk=round(float(raw),2),nh=nh,n=len([a for a in r['l'] if a[1][0]!='~']),b=[round(b(*x)) for x in ((40,200),(200,2000),(2000,6000),(6000,24000))])
    with cf.ProcessPoolExecutor(3) as ex: R=list(ex.map(lam_:=lam,ds,chunksize=8)) if False else [lam(r) for r in ds]
    json.dump(R,open(sys.argv[1],'w'));a=lambda k:np.array([r[k] for r in R]);print(len(R),'chiêu I tb %.1f [%.1f %.1f] | M tb %.1f [%.1f %.1f] | đỉnh tb %.2f max %.2f | cùng lúc max %d | dải %s'%(a('I').mean(),a('I').min(),a('I').max(),a('M').mean(),a('M').min(),a('M').max(),a('pk').mean(),a('pk').max(),a('nh').max(),a('b').mean(0).round()))
