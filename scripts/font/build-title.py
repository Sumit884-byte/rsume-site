"""Render the SUMIT letters as matte clay, coloured from the site's own background art."""
import importlib,sys
import numpy as np
from PIL import Image,ImageDraw
from scipy import ndimage as nd
shape=importlib.import_module("build-font").shape
BG,O=sys.argv[1:3]; P,SS,DEP=60,2,20
bg=np.asarray(Image.open(BG).convert('RGB')).astype(float)/255
def pick(x,y,sat=1.0,r=14):
    c=np.median(bg[y-r:y+r,x-r:x+r].reshape(-1,3),0); g=c.mean(); return np.clip(g+(c-g)*sat,0,1)
COL=dict(S=pick(760,800,1.9)*.98,U=pick(180,215,1.0),M=pick(560,900,1.35),I=pick(1230,830,1.45))  # horizon, sun, near hill, far hill
COL['T']=(COL['S']*.5+COL['U']*.5)*.97  # between the sun and the horizon
print({k:'#%02x%02x%02x'%tuple(int(v*255) for v in c) for k,c in COL.items()})
rng=np.random.default_rng(3)
for c in 'SUMIT':
    wt=166 if c=='S' else 196; sh,_=shape(c,wt); x0,y0,x1,y1=sh.bounds; k=.62*SS
    X=int((x1-x0)*k)+2*P*SS; Y=int((y1-y0)*k)+2*P*SS; m=Image.new('L',(X,Y)); d=ImageDraw.Draw(m)
    for p in (sh.geoms if hasattr(sh,'geoms') else [sh]):
        t=lambda r:[((x-x0)*k+P*SS,Y-P*SS-(y-y0)*k) for x,y in r.coords]
        d.polygon(t(p.exterior),fill=255); [d.polygon(t(r),fill=0) for r in p.interiors]
    a=np.asarray(m)>127; D=nd.distance_transform_edt(a); R=wt*k/2
    h=np.sqrt(np.clip(R**2-(R-np.minimum(D,R))**2,0,None))*.62; h=nd.gaussian_filter(h,8*SS)
    gy,gx=np.gradient(h); N=np.dstack([-gx,-gy,np.ones_like(h)]); N/=np.linalg.norm(N,axis=2,keepdims=True)
    l=np.array([-.42,-.60,.68]); l/=np.linalg.norm(l); w=np.clip((N@l+.55)/1.55,0,1)                     # wrapped, so shadows stay soft
    w=(w-.35)/.65; lo,hi=np.clip(COL[c]*np.array([.86,.74,.74]),0,1),COL[c]*.62+.38*np.array([1,.985,.93])  # warm shade, creamy light
    s=np.clip(w,0,1)[...,None]; rgb=np.where(s<.62,lo+(COL[c]-lo)*(s/.62),COL[c]+(hi-COL[c])*((s-.62)/.38))
    grain=nd.gaussian_filter(rng.normal(size=a.shape),1.6*SS); rgb=rgb+(grain/grain.std()*.007)[...,None]
    face=Image.fromarray((np.clip(rgb,0,1)*255).astype('uint8')).convert('RGBA'); al=Image.fromarray((a*255).astype('uint8')); face.putalpha(al)
    im=Image.new('RGBA',(X,Y+DEP*SS))
    for z in range(DEP*SS,0,-1): im.paste(tuple(int(v*255*(1-.10*z/(DEP*SS))) for v in lo)+(255,),(0,z),al)
    im.alpha_composite(face); im=im.resize((im.width//SS,im.height//SS),Image.LANCZOS); im=im.crop((P-6,P-6,im.width-P+6,im.height-P+6))
    im.save(f'{O}/title-{c.lower()}.webp',quality=92,method=6); print(c,im.size)
