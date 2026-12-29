import sys,json,time
from playwright.sync_api import sync_playwright
U="file:///C:/Users/Docker/Windfall/Cat%20and%20cucumbers%20game/Cat%20and%20cucumbers.html"
out={}
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge")
    g=b.new_page(); g.goto(U); g.wait_for_timeout(800); g.add_script_tag(content=open("solve.js",encoding="utf-8-sig").read()); g.set_default_timeout(0)
    for i in ([int(x) for x in sys.argv[1:]] or range(6)):
        t=time.time(); r=g.evaluate(f"solve({i})"); out[i]=r; print(i+1,{k:v for k,v in r.items() if k!='plan'},round(time.time()-t),"s",flush=True)
        json.dump(out,open("plans.json","w"))
