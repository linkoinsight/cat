import sys
from playwright.sync_api import sync_playwright
U="file:///C:/Users/Docker/Windfall/Cat%20and%20cucumbers%20game/Cat%20and%20cucumbers.html"
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",args=["--autoplay-policy=no-user-gesture-required"])
    g=b.new_page(viewport=dict(width=1280,height=720)); g.on("pageerror",lambda e:print("ERR",e)); g.on("console",lambda m:print("LOG",m.text))
    g.goto(U); g.wait_for_timeout(1500); g.screenshot(path="s_title.png")
    g.keyboard.press("Enter"); g.wait_for_timeout(1700); g.keyboard.down("ArrowRight"); g.wait_for_timeout(420); g.keyboard.up("ArrowRight"); g.wait_for_timeout(300); g.screenshot(path="s_play.png")
    for i in range(1,6):
        g.evaluate(f"begin({i},0);old=null;for(let k=0;k<30;k++)adv(.05)"); g.wait_for_timeout(150); g.screenshot(path=f"s_l{i+1}.png")
    b.close()
