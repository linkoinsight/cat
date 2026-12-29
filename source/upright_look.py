import json,sys
from playwright.sync_api import sync_playwright
from PIL import Image
U="file:///C:/Users/Docker/Windfall/Cat%20and%20cucumbers%20game/Cat%20and%20cucumbers.html"
P=json.load(open("plans.json"))
HELP="""()=>{window.requestAnimationFrame=()=>0;window.A=[[0,0,0],[1,0,0],[0,1,0],[1,0,1],[0,1,1],[0,0,1]];window.play=(i,plan,upto)=>{begin(i,0);old=null;grow=0;for(const a of plan){for(let q=0;q<22;q++){if(q==0&&A[a][2]&&S.cat.on)S.cat.held=0;I.l=A[a][0];I.r=A[a][1];I.j=A[a][2];adv(1/120);if(S.t>=upto||S.mode!='play'){draw();return S.mode}}}draw();return S.mode};window.go=(s,k)=>{for(let t=0;t<s;t+=1/60){if(k)Object.assign(I,k);adv(1/60)}draw()}}"""
SZ=[(390,844),(390,664),(375,553),(360,640),(412,915),(820,1180)]
def sheet(fs,out,h=640):
    ims=[Image.open(f).convert("RGB") for f in fs]; ims=[i.resize((round(i.width*h/i.height),h)) for i in ims]
    S=Image.new("RGB",(sum(i.width+10 for i in ims),h),"#888"); x=0
    for i in ims: S.paste(i,(x,0)); x+=i.width+10
    S.save(out)
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge")
    def page(w,h):
        c=b.new_context(viewport=dict(width=w,height=h),device_scale_factor=2,has_touch=True,is_mobile=True); g=c.new_page(); g.on("pageerror",lambda e:print("ERR",e)); g.goto(U); g.wait_for_timeout(900); g.evaluate(HELP); return g
    A=[];B=[]
    for w,h in SZ:
        g=page(w,h)
        g.evaluate("draw()"); n=f"u_t_{w}x{h}.png"; g.screenshot(path=n); A.append(n)
        g.evaluate(f"play(0,{json.dumps(P['0']['plan'])},1.0)"); n=f"u_g_{w}x{h}.png"; g.screenshot(path=n); B.append(n)
        if (w,h) in((390,664),(375,553)): 
            g.evaluate("title(0);best=3;old=null;draw()"); n=f"u_tl_{w}x{h}.png"; g.screenshot(path=n); A.append(n)
    sheet(A,"u1.png",560); sheet(B,"u2.png",560)
    for tag,(w,h) in(("a",(390,844)),("b",(390,664))):
        g=page(w,h); C=[]
        for i,t in [(0,2.9),(1,4),(2,5),(3,3),(4,3.5),(5,3),(5,8)]:
            g.evaluate(f"play({i},{json.dumps(P[str(i)]['plan'])},{t})"); n=f"u_{tag}_{i+1}_{t}.png"; g.screenshot(path=n); C.append(n)
        sheet(C,f"u3{tag}.png",560); C=[]
        g.evaluate("I.l=I.r=I.j=0;begin(0,0);grow=0;go(.95,{r:1})"); g.screenshot(path="u_h.png"); C.append("u_h.png")
        g.evaluate("begin(5,0);old=null;go(2.3,{r:1});go(1.9,{r:0})"); g.screenshot(path="u_big.png"); C.append("u_big.png")
        g.evaluate("paused=true;draw()"); g.screenshot(path="u_p.png"); C.append("u_p.png"); g.evaluate("paused=false")
        g.evaluate(f"play(0,{json.dumps(P['0']['plan'])},99);go(1.4)"); g.screenshot(path="u_w.png"); C.append("u_w.png")
        g.evaluate(f"play(5,{json.dumps(P['5']['plan'])},99);go(4.5)"); g.screenshot(path="u_e.png"); C.append("u_e.png")
        sheet(C,f"u4{tag}.png",560)
    b.close()
