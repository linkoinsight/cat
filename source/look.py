import json
from playwright.sync_api import sync_playwright
from PIL import Image
U="file:///C:/Users/Docker/Windfall/Cat%20and%20cucumbers%20game/Cat%20and%20cucumbers.html"
P=json.load(open("plans.json"))
BOT="""(i)=>{// simple player: runs right, jumps late, reacts slowly, ignores fish
 const S=fresh(i),l=L[i];let I={l:0,r:1,j:0,d:0},gapMin=1e9,q=[],n=0;const ev=[];
 while(S.mode=='play'&&S.t<60){const c=S.cat;const ck=dangers(S,l).some(([x,y])=>x-c.x>0&&x-c.x<190&&y-60<c.y&&y+10>c.y-90),g=!l.ground.some(g=>c.x+45>g[0]&&c.x+45<g[1]);
  q.push(ck||g?1:0);const w=q.length>18?q.shift():0;if(w&&c.on&&!I.j)n=30;I.j=n-->0?1:0;step(S,I,1/120,ev);if(S.big&&S.big.v>0)gapMin=Math.min(gapMin,c.x-S.big.x)}
 return [i+1,S.mode,'hearts',S.hearts,'t',+S.t.toFixed(1),'closest',Math.round(gapMin),'x',Math.round(S.cat.x)]}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge")
    g=b.new_page(viewport=dict(width=1280,height=720)); g.on("pageerror",lambda e:print("ERR",e)); g.goto(U); g.wait_for_timeout(900)
    for i in range(6): print(g.evaluate(BOT,i))
    g.evaluate("""()=>{window.requestAnimationFrame=()=>0;window.play=(i,plan,upto)=>{begin(i,0);old=null;grow=0;const A=[[0,0,0],[1,0,0],[0,1,0],[1,0,1],[0,1,1],[0,0,1]];let n=0,k=0;for(const a of plan){for(let q=0;q<22;q++){if(q==0&&A[a][2]&&S.cat.on)S.cat.held=0;const ev=[];step(S,{l:A[a][0],r:A[a][1],j:A[a][2],d:0},1/120,ev);ev.forEach(handle);parts=parts.filter(p=>{p.t+=1/120;p.x+=(p.vx||0)/120;p.y+=(p.vy||0)/120;return p.t<p.l});clock+=1/120;BF=clock*6|0;camx+=(camGoal()-camx)*6/120;if(S.t>=upto){draw();return S.mode}}}draw();return S.mode};window.go=(s,k)=>{for(let t=0;t<s;t+=1/60){if(k)Object.assign(I,k);adv(1/60)}draw()}}""")
    fr=[]
    def shot(n): g.screenshot(path=n); fr.append(n)
    for i,t in [(0,.8),(0,1.6),(1,4),(2,5),(3,4),(4,3.5),(5,3),(5,8)]:
        g.evaluate(f"play({i},{json.dumps(P[str(i)]['plan'])},{t})"); shot(f"f_{i+1}_{t}.png")
    g.evaluate("begin(0,0);grow=0;go(.95,{r:1})"); shot("f_hit.png")
    g.evaluate("begin(5,0);old=null;go(2.3,{r:1});go(1.9,{r:0})"); shot("f_big.png")
    g.evaluate(f"I.r=0;play(0,{json.dumps(P['0']['plan'])},99);go(.35)"); shot("f_win1.png")
    g.evaluate("go(1.2)"); shot("f_win2.png")
    g.evaluate(f"play(5,{json.dumps(P['5']['plan'])},99);go(4)"); shot("f_end.png")
    g.evaluate("title(0);best=3;old=null;draw()"); shot("f_title2.png")
    g.set_viewport_size(dict(width=844,height=390)); g.evaluate("touch=true;size();begin(0,0);grow=0;go(1)"); shot("f_phone.png")
    g.set_viewport_size(dict(width=800,height=1000)); g.evaluate("touch=false;size();begin(1,0);old=null;go(1)"); shot("f_tall.png")
    b.close()
S=Image.new("RGB",(1300,2000),"#888")
for k,n in enumerate(fr[:14]):
    im=Image.open(n); im.thumbnail((640,360)); S.paste(im,((k%2)*650,(k//2)*285*1 if False else (k//2)*365))
S.crop((0,0,1300,1465)).save("strip1.png")
S=Image.new("RGB",(1300,1465),"#888")
for k,n in enumerate(fr[8:]):
    im=Image.open(n); im.thumbnail((640,360)); S.paste(im,((k%2)*650,(k//2)*365))
S.save("strip2.png")
