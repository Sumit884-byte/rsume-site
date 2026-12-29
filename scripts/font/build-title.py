import numpy as np,sys
from PIL import Image,ImageDraw,ImageFilter
from scipy import ndimage as nd
import importlib; shape = importlib.import_module("build-font").shape
O=sys.argv[1]; S=1.0; P=70; SS=2; DEP=46
COL=dict(S='#ff6f61',U='#ffc53d',M='#5cc98a',I='#4fa8f0',T='#a987ee')
rng=np.random.default_rng(7); W=[]
for c in 'SUMIT':
    wt=164 if c=='S' else 200; sh,w=shape(c,wt); x0,y0,x1,y1=sh.bounds; k=.62*SS
    X=int((x1-x0)*k)+2*P*SS; Y=int((y1-y0)*k)+2*P*SS; m=Image.new('L',(X,Y)); d=ImageDraw.Draw(m)
    for p in (sh.geoms if hasattr(sh,'geoms') else [sh]):
        t=lambda r:[((x-x0)*k+P*SS,Y-P*SS-(y-y0)*k) for x,y in r.coords]
        d.polygon(t(p.exterior),fill=255); [d.polygon(t(r),fill=0) for r in p.interiors]
    a=np.asarray(m)>127; D=nd.distance_transform_edt(a); Rr=wt*k/2
    h=np.sqrt(np.clip(Rr**2-(Rr-np.minimum(D,Rr))**2,0,None))*.8; h=nd.gaussian_filter(h,5*SS)
    n=nd.gaussian_filter(rng.normal(size=a.shape),7*SS); h=h+n/n.std()*.24*SS            # faint hand-moulded dents
    gy,gx=np.gradient(h); N=np.dstack([-gx,-gy,np.ones_like(h)]); N/=np.linalg.norm(N,axis=2,keepdims=True)
    l=np.array([-.45,-.62,.72]); l/=np.linalg.norm(l); dif=np.clip(N@l,0,1); hv=l+np.array([0,0,1]); hv/=np.linalg.norm(hv)
    sp=np.clip(N@hv,0,1)**38; rim=(1-N[...,2])**2
    base=np.array([int(COL[c][i:i+2],16) for i in(1,3,5)])/255
    rgb=base*(.60+.52*dif)[...,None]+.34*sp[...,None]+rim[...,None]*np.array([.10,.05,.10])*np.clip(N[...,1:2],0,1)
    face=Image.fromarray((np.clip(rgb,0,1)*255).astype('uint8')).convert('RGBA'); al=Image.fromarray((a*255).astype('uint8')); face.putalpha(al)
    im=Image.new('RGBA',(X,Y+DEP*SS))
    for z in range(DEP*SS,0,-1):                                                          # extruded side
        f=.74-.26*z/(DEP*SS); im.paste(tuple(int(v*255*f) for v in base)+(255,),(0,z),al)
    im.alpha_composite(face); im=im.resize((im.width//SS,im.height//SS),Image.LANCZOS); im=im.crop((P-6,P-6,im.width-P+6,im.height-P+6)); im.save(f'{O}/title-{c.lower()}.webp',quality=90,method=6); W.append(im); print(c,im.size)
