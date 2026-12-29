from PIL import Image
from collections import Counter
im=Image.open(r"C:\Users\Docker\Pictures\Cat and cucumbers.png").convert("RGB")
print(im.size, Counter(im.getdata()).most_common(14))
S=Image.new("RGB",(1240,1300),"#ff00ff")
def put(b,x,y,k): S.paste(im.crop(b).resize(((b[2]-b[0])*k,(b[3]-b[1])*k),0),(x,y))
put((10,365,200,580),0,0,3)
put((505,260,680,360),590,0,3)
put((340,495,505,580),590,320,3)
put((915,410,1130,580),0,660,3)
put((535,185,625,235),660,660,3)
S.save("zoom.png")
