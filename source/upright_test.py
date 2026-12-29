import json,sys,os
from playwright.sync_api import sync_playwright
exec(open("upright_look.py",encoding="utf-8-sig").read().split("with sync_playwright")[0])
eng=sys.argv[1] if len(sys.argv)>1 else "edge"
with sync_playwright() as p:
    b=p.webkit.launch() if eng=="webkit" else p.chromium.launch(channel="msedge",args=["--autoplay-policy=user-gesture-required"])
    d=dict(p.devices["iPhone 13"]); d.pop("default_browser_type",None); print(eng,d["viewport"])
    c=b.new_context(**d); g=c.new_page(); g.on("pageerror",lambda e:print("ERR",e)); g.goto(U); g.wait_for_timeout(1200)
    w,h=g.evaluate("[innerWidth,innerHeight]")
    print("canvas fills screen",g.evaluate("(()=>{const r=cv.getBoundingClientRect();return[r.x,r.y,r.width,r.height,innerWidth,innerHeight,document.documentElement.scrollHeight]})()"))
    css="(id)=>{const b=btns.find(b=>b[0]==id);return[b[1]*K/DPR,(b[2]+OY)*K/DPR,b[3]*K/DPR,b[4]*K/DPR]}"
    print("link",g.evaluate("(()=>{const r=made.getBoundingClientRect();return[made.href,made.target,r.x,r.y,r.right,r.bottom]})()"))
    x,y,bw,bh=g.evaluate(css,"play"); print("play button px",round(bw),round(bh)); g.touchscreen.tap(x,y); g.wait_for_timeout(1300)
    print("after tap:",g.evaluate("[scene,S.i,touch,ac&&ac.state,made.style.display]"))
    print("pad areas px",{k:[round(v) for v in g.evaluate(css,k)] for k in "lrj"})
    print("icons px",{k:[round(v) for v in g.evaluate(css,k)] for k in("pause","home","mute")})
    if eng=="edge":
        s=c.new_cdp_session(g); P1=lambda t,pts:s.send("Input.dispatchTouchEvent",dict(type=t,touchPoints=[dict(x=a,y=q,id=i) for a,q,i in pts]))
        R=g.evaluate(css,"r");Lf=g.evaluate(css,"l");Jm=g.evaluate(css,"j"); x0=g.evaluate("S.cat.x")
        P1("touchStart",[(R[0],R[1],0)]); g.wait_for_timeout(250); print("hold right",g.evaluate("[JSON.stringify(I),S.cat.x]"),"from",x0)
        P1("touchStart",[(R[0],R[1],0),(Jm[0],Jm[1],1)]); g.wait_for_timeout(60); print("right + jump",g.evaluate("[JSON.stringify(I),S.cat.on]"))
        P1("touchEnd",[(R[0],R[1],0)]); g.wait_for_timeout(60); print("jump lifted",g.evaluate("JSON.stringify(I)"))
        P1("touchMove",[(Lf[0],Lf[1],0)]); g.wait_for_timeout(60); print("slid to left",g.evaluate("JSON.stringify(I)"))
        P1("touchEnd",[]); g.wait_for_timeout(60); print("all lifted",g.evaluate("JSON.stringify(I)"))
    x,y,_,_=g.evaluate(css,"pause"); g.touchscreen.tap(x,y); g.wait_for_timeout(150); print("paused",g.evaluate("paused")); x,y,_,_=g.evaluate(css,"go"); g.touchscreen.tap(x,y); g.wait_for_timeout(150); print("paused",g.evaluate("paused"))
    print("fps",g.evaluate("new Promise(r=>{let n=0,t=performance.now();const f=()=>{n++;performance.now()-t<2000?requestAnimationFrame(f):r(n/2)};f()})"))
    g.set_viewport_size(dict(width=h,height=w)); g.wait_for_timeout(500); g.screenshot(path=f"r1_{eng}.png"); print("turned",g.evaluate("[TALL,W,S.cat.x-camx]"))
    g.set_viewport_size(dict(width=w,height=h)); g.wait_for_timeout(500); g.screenshot(path=f"r2_{eng}.png"); print("turned back",g.evaluate("[TALL,W,S.cat.x-camx]"))
    # the whole game through its own flow, watching what can be seen
    g.evaluate("title(0);old=null"); g.evaluate(HELP)
    r=g.evaluate("""P=>{const log=[];press('play');for(let i=0;i<6;i++){for(let k=0;k<300&&(old||grow);k++)adv(1/60);acc=0;let ahead=1e9,behind=1e9,top=1e9;
      for(const a of P[i].plan)for(let q=0;q<22&&S.mode=='play';q++){if(q==0&&A[a][2]&&S.cat.on)S.cat.held=0;const ev=[];step(S,{l:A[a][0],r:A[a][1],j:A[a][2],d:0},1/120,ev);ev.forEach(handle);
        LEAD+=(leadGoal()-LEAD)*Math.min(1,2.8/120);camx+=(camGoal()-camx)*6/120;const x=S.cat.x-camx;if(camx<L[i].w-W+15)ahead=Math.min(ahead,W-x);behind=Math.min(behind,x);top=Math.min(top,S.cat.y-125*CS+OY)}
      log.push([S.i+1,S.mode,'hearts',S.hearts,'ahead',Math.round(ahead),'behind',Math.round(behind),'cat top from screen top',Math.round(top)]);for(let k=0;k<175;k++)adv(1/60)}for(let k=0;k<90;k++)adv(1/60);draw();return[log,scene]}""",P)
    for q in r[0]: print(q)
    print(r[1]); g.wait_for_timeout(200); g.screenshot(path=f"r3_{eng}.png"); print("link at end",g.evaluate("made.style.display"))
    print("link hit",g.evaluate("(()=>{const r=made.getBoundingClientRect(),e=document.elementFromPoint((r.x+r.right)/2,(r.y+r.bottom)/2);return[e.id,r.x,r.y,r.right,r.bottom]})()"))
    c.route("**/*",lambda q:q.fulfill(body="x") if q.request.url.startswith("http") else q.continue_())
    with c.expect_page() as n:
        r=g.evaluate("(()=>{const r=made.getBoundingClientRect();return[(r.x+r.right)/2,(r.y+r.bottom)/2]})()"); g.touchscreen.tap(*r)
    print("link opens",n.value.url)
    c.close(); fs=[f"r1_{eng}.png",f"r2_{eng}.png",f"r3_{eng}.png"]
    # first page in this engine and the wide versions
    for i,(w,h,m) in enumerate([(390,664,1),(1280,720,0),(844,390,1),(1040,1000,0),(800,1000,0)]):
        c=b.new_context(viewport=dict(width=w,height=h),has_touch=bool(m),is_mobile=bool(m)) ; g=c.new_page(); g.on("pageerror",lambda e:print("ERR",e)); g.goto(U); g.wait_for_timeout(900)
        g.evaluate(HELP); g.evaluate("best=3;draw()"); f=f"w{i}_{eng}.png"; g.screenshot(path=f); fs.append(f)
        if i: 
            g.evaluate("begin(1,0);go(1)"); g.screenshot(path="g"+f); fs.append("g"+f)
            g.evaluate(f"play(5,{json.dumps(P['5']['plan'])},99);S.mode='win';S.cat.wx=4400;S.cat.wy=549;S.mt=0;go(4.5)"); g.screenshot(path="e"+f); fs.append("e"+f)
        c.close()
    k=len(fs)//2; sheet(fs[:k],f"v1_{eng}.png",420); sheet(fs[k:],f"v2_{eng}.png",420); b.close()
