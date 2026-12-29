# Cuts the pieces out of the drawing, smooths Paint's stair-stepped edges, saves at 2x.
import io, json, base64
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
SRC=r"C:\Users\Docker\Pictures\Cat and cucumbers.png"
A=np.array(Image.open(SRC).convert("RGB")).astype(int)
PAL=np.array([(255,255,255),(0,0,0),(185,122,87),(181,230,29),(34,177,76),(255,127,39),(255,201,14),(0,162,232),(237,28,36)])
IDX=((A[:,:,None,:]-PAL[None,None])**2).sum(3).argmin(2)
T=9
def cut(b,erase=(),polys=(),largest=True,only=None,clear=True,K=6,R=2):
    x0,y0,x1,y1=b
    m=IDX[y0:y1,x0:x1].copy()
    im=Image.new("L",(x1-x0,y1-y0),0); d=ImageDraw.Draw(im)
    for e in erase: d.rectangle([e[0]-x0,e[1]-y0,e[2]-x0,e[3]-y0],fill=1)
    for p in polys: d.polygon([(px-x0,py-y0) for px,py in p],fill=1)
    m[np.array(im)>0]=0
    if only is not None: m[~np.isin(m,only)]=0
    # little white specks between a line and its colour
    lab,n=nd.label(m==0)
    sz=nd.sum(m==0,lab,range(1,n+1))
    speck=np.isin(lab,[i+1 for i,s in enumerate(sz) if s<40])
    if speck.any():
        ii=nd.distance_transform_edt(m==0,return_distances=False,return_indices=True)
        m[speck]=m[ii[0],ii[1]][speck]
    if largest:
        f=nd.binary_fill_holes(m!=0); l,n=nd.label(f,np.ones((3,3))); s=nd.sum(f,l,range(1,n+1)); m[l!=(1+int(np.argmax(s)))]=0
    m=np.pad(m,3); x0-=3;y0-=3
    # outside = transparent
    l,n=nd.label(m==0); m[l==l[0,0]]=T
    if not clear: m[m==0]=T
    best=None;out=np.zeros((m.shape[0]*K,m.shape[1]*K),int)
    for c in np.unique(m):
        g=nd.zoom(nd.gaussian_filter((m==c).astype(float),.95),K,order=1,grid_mode=True,mode="nearest")
        if best is None: best=g;out[:]=c
        else:
            w=g>best; out[w]=c; best=np.maximum(best,g)
    pal=np.vstack([PAL,[0,0,0]])
    rgba=np.dstack([pal[out],np.where(out==T,0,255)]).astype(float)
    a=rgba[:,:,3:]/255; pre=np.dstack([rgba[:,:,:3]*a,a])
    h,w=m.shape; pre=pre.reshape(h*R,K//R,w*R,K//R,4).mean((1,3))
    al=pre[:,:,3:]; rgb=np.where(al>0,pre[:,:,:3]/np.maximum(al,1e-6),0)
    return Image.fromarray(np.dstack([rgb,al*255]).round().astype("uint8"),"RGBA"),x0,y0
def z(p,o): return [(o[0]+x/3,o[1]+y/3) for x,y in p]
S={}
S["cat"]=cut((36,366,200,524),erase=[(88,519,95,530),(134,518,141,530)],
   polys=[z([(0,60),(85,60),(100,170),(88,300),(80,330),(100,334),(141,341),(141,362),(120,367),(80,367),(0,367)],(10,365))])
S["fish"]=cut((535,185,625,235))
S["cuke"]=cut((505,262,672,317))
S["giant"]=cut((505,262,672,317),K=12,R=6)
S["p1"]=cut((488,317,682,358))
S["p0"]=cut((255,415,445,466))
S["p2"]=cut((725,400,905,446))
S["box"]=cut((915,410,1130,550),erase=[(915,546,953,551),(1097,546,1130,551)])
S["cloud"]=cut((208,112,372,200))
S["sun"]=cut((998,102,1092,194))
S["rays"]=cut((955,65,1130,235),largest=False,only=[6],polys=[[(1000+44+50*np.cos(t),148+50*np.sin(t)) for t in np.linspace(0,6.28,40)]])
S["grass"]=cut((4,552,1146,576),largest=False,only=[3])
# the heart: red plus the black line round it
sub=IDX[470:525,990:1060]; red=nd.binary_dilation(sub==8,iterations=8)
keep=IDX.copy(); IDX2=IDX; 
IDX=np.zeros_like(keep); IDX[470:525,990:1060]=np.where(red&np.isin(sub,[1,8]),sub,0)
S["heart"]=cut((995,472,1056,524))
IDX=keep
line=[]
for x in range(8,1140,12):
    col=np.where(IDX[540:562,x]==1)[0]
    line.append(round(float(540+col.max()-2.2),1) if len(col) else 551)
out={}
sheet=Image.new("RGB",(1200,1000),"#f7c9f0"); px=py=0; rh=0
for k,(im,x,y) in S.items():
    f=io.BytesIO(); im.save(f,"PNG",optimize=True)
    out[k]=dict(x=x,y=y,w=im.width/(6 if k=="giant" else 2),h=im.height/(6 if k=="giant" else 2),d="data:image/png;base64,"+base64.b64encode(f.getvalue()).decode())
    if k=="giant": continue
    if px+im.width>1200: px=0;py+=rh;rh=0
    sheet.paste(im,(px,py),im); px+=im.width; rh=max(rh,im.height)
json.dump(dict(s=out,line=line),open("sprites.json","w")); sheet.save("sheet.png")
print({k:(v["x"],v["y"],v["w"],v["h"],len(v["d"])) for k,v in out.items()}); print(line[:20])
