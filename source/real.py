import json
from playwright.sync_api import sync_playwright
U="file:///C:/Users/Docker/Windfall/Cat%20and%20cucumbers%20game/Cat%20and%20cucumbers.html"
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",args=["--autoplay-policy=no-user-gesture-required"])
    g=b.new_page(viewport=dict(width=1920,height=1080)); g.on("pageerror",lambda e:print("ERR",e)); g.goto(U); g.wait_for_timeout(1500)
    g.mouse.click(1920/2+80,122*1080/648); g.wait_for_timeout(1300); print("after click on Play:",g.evaluate("[scene,S.i,ac&&ac.state]"))
    g.evaluate("()=>{window.an=ac.createAnalyser();an.fftSize=2048;out.connect(an);window.pk=0;window.clip=0;const d=new Float32Array(2048);setInterval(()=>{an.getFloatTimeDomainData(d);for(const v of d)pk=Math.max(pk,Math.abs(v))},20)}")
    g.wait_for_timeout(1500); print("music peak",g.evaluate("[pk,pk=0][0]"))
    g.keyboard.down("ArrowRight"); g.wait_for_timeout(1500); print("scream peak",g.evaluate("[pk,pk=0][0]"),"hearts",g.evaluate("S.hearts")); g.keyboard.up("ArrowRight")
    print("frame work ms",g.evaluate("(()=>{const t=performance.now();for(let i=0;i<60;i++)draw();return (performance.now()-t)/60})()"))
    print("fps",g.evaluate("new Promise(r=>{let n=0,t=performance.now();const f=()=>{n++;performance.now()-t<2000?requestAnimationFrame(f):r(n/2)};f()})"))
    g.keyboard.press("m"); g.wait_for_timeout(200); g.evaluate("pk=0"); g.wait_for_timeout(600); print("muted peak",g.evaluate("pk"))
    g.keyboard.press("Escape"); g.wait_for_timeout(200); print("paused",g.evaluate("paused")); g.screenshot(path="f_pause.png"); g.keyboard.press("Enter")
    # lose all hearts with real keys -> level starts again
    g.evaluate("S.hearts=1;S.cat.inv=0;S.cat.x=200;S.cat.y=GY"); g.keyboard.down("ArrowRight"); g.wait_for_timeout(1200); g.keyboard.up("ArrowRight"); print("mode",g.evaluate("S.mode")); g.wait_for_timeout(2200); print("again",g.evaluate("[S.mode,S.hearts,S.i]"))
    g.reload(); g.wait_for_timeout(1000); print("remembered",g.evaluate("[mute,best]"))
    b.close()
