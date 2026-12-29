import json
from playwright.sync_api import sync_playwright
U="file:///C:/Users/Docker/Windfall/Cat%20and%20cucumbers%20game/Cat%20and%20cucumbers.html"
P=json.load(open("plans.json"))
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge"); g=b.new_page(viewport=dict(width=1280,height=720)); g.on("pageerror",lambda e:print("ERR",e)); g.goto(U); g.wait_for_timeout(1000)
    # whole game, level after level, through the game's own flow
    g.evaluate("""()=>{window.requestAnimationFrame=()=>0;window.whole=(P)=>{const A=[[0,0,0],[1,0,0],[0,1,0],[1,0,1],[0,1,1],[0,0,1]],log=[];press('play');for(let i=0;i<6;i++){for(let k=0;k<200&&(old||grow);k++)adv(1/60);
      const n=S.i;for(const a of P[i].plan)for(let q=0;q<22&&S.mode=='play';q++){if(q==0&&A[a][2]&&S.cat.on)S.cat.held=0;const ev=[];step(S,{l:A[a][0],r:A[a][1],j:A[a][2],d:0},1/120,ev);ev.forEach(handle)}log.push([n+1,S.mode]);for(let k=0;k<175;k++)adv(1/60)}draw();return[log,scene,mem.get('open'),mem.get('done')]}}""")
    print(g.evaluate("P=>whole(P)",P)); g.screenshot(path="f_end.png")
    g.evaluate("press('title');for(let i=0;i<60;i++)adv(1/60);press('play')"); print("play again starts level",g.evaluate("S.i+1"))
    g.evaluate("for(let i=0;i<200;i++)adv(1/60)")
    g.evaluate("""()=>{touch=true;size();draw();const f=(t,id,x,y)=>cv.dispatchEvent(new PointerEvent(t,{pointerId:id,pointerType:'touch',bubbles:true,clientX:x*K/DPR,clientY:(y+OY)*K/DPR}));f('pointerdown',1,172,590);f('pointerdown',2,W-76,590)}""")
    print("two fingers",g.evaluate("JSON.stringify(I)")); g.evaluate("dispatchEvent(new PointerEvent('pointerup',{pointerId:1}));dispatchEvent(new PointerEvent('pointerup',{pointerId:2}))"); print("lifted",g.evaluate("JSON.stringify(I)"))
    g.evaluate("touch=false;size();begin(0,0);grow=0;I.r=1;for(let i=0;i<57;i++)adv(1/60);draw()"); g.screenshot(path="f_hit.png")
    b.close()
