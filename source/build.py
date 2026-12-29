import json,base64
r=lambda f:open(f,encoding="utf-8-sig").read()
js=r("rules.js")+r("draw.js")+r("show.js")
js=js.replace("/*SPRITES*/",r("sprites.json")).replace("/*FONT*/",base64.b64encode(open("font.ttf","rb").read()).decode())
h=r("page.html").replace("/*ICON*/",json.loads(r("sprites.json"))["s"]["cat"]["d"]).replace("/*JS*/",js)
open("../Cat and cucumbers.html","w",encoding="utf-8").write(h);print(len(h))
