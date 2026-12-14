# יוצר תמונת פוסט 1080x1350 בעיצוב Flyvo מתוך content.json
import json,sys,os
from PIL import Image,ImageDraw,ImageFont
c=json.load(open(sys.argv[1]));out=sys.argv[2]
W,H=1080,1350;PLUM=(46,34,56);TERRA=(224,108,79);SAFF=(242,165,65);SAND=(251,227,212);CREAM=(255,248,242);TEAL=(63,143,134)
im=Image.new('RGB',(W,H),SAND);d=ImageDraw.Draw(im)
def font(sz,w=800):
  for f in [os.environ.get('FONT',''),'fonts/Rubik.ttf','/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
    if f and os.path.exists(f):
      F=ImageFont.truetype(f,sz)
      try:F.set_variation_by_axes([w])
      except Exception:pass
      return F
  return ImageFont.load_default()
# שמש ומסלול טיסה
d.ellipse((640,90,1000,450),fill=SAFF)
for i in range(16):
  x=90+i*50;y=700-int(i*i*1.6)
  d.ellipse((x-7,y-7,x+7,y+7),fill=TERRA)
import math
cx,cy=900,262;ang=math.radians(-40)
pts=[(0,-38),(26,30),(0,18),(-26,30)]
d.polygon([(cx+px*math.cos(ang)-py*math.sin(ang),cy+px*math.sin(ang)+py*math.cos(ang)) for px,py in pts],fill=TERRA)
# כרטיס תוכן
d.rounded_rectangle((60,760,1020,1290),radius=48,fill=PLUM)
d.text((110,800),c['month'].upper()+' · '+c['kind'].upper(),font=font(34,600),fill=SAFF)
city=c['city'];sz=120
while d.textlength(city,font=font(sz))>860 and sz>60:sz-=6
d.text((110,850),city,font=font(sz),fill=CREAM)
d.text((110,1010),f"{c['lo']}°–{c['hi']}°C",font=font(64),fill=CREAM)
d.text((110,1090),f"from ${c['price']} round trip*",font=font(46,600),fill=SAFF)
d.text((110,1170),"One search. Every flight site.",font=font(36,500),fill=(216,203,216))
d.text((110,1230),"*estimate per person",font=font(24,400),fill=(170,150,170))
# לוגו
d.rounded_rectangle((60,60,180,180),radius=30,fill=PLUM)
s=120/48
def P(x,y):return (60+x*s,60+y*s)
w=int(5.5*s)
d.line([P(16,37),P(16,13),P(31,13)],fill=CREAM,width=w,joint="curve");d.line([P(16,25),P(27,25)],fill=CREAM,width=w)
for (x,y) in [(16,37),(31,13),(27,25),(16,13)]:
  a,b=P(x,y);r=w/2;d.ellipse((a-r,b-r,a+r,b+r),fill=CREAM)
for (x,y) in [(33,25),(38.5,25)]:
  a,b=P(x,y);r=2*s;d.ellipse((a-r,b-r,a+r,b+r),fill=SAFF)
d.polygon([P(44.0,13.0),P(34.8,17.4),P(36.8,13.0),P(34.8,8.6)],fill=TERRA)
d.text((200,82),"flyvo",font=font(78),fill=PLUM)
im.save(out,quality=92)
print(out)
