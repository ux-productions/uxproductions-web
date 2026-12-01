from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
OUT=__import__('os').path.dirname(__import__('os').path.abspath(__file__))
A=__import__('os').path.join(OUT,'..','..','src','assets')+'/'
W,H=2048,1152
GROUND=(31,29,27); TEXT=(242,238,230); MUTED=(163,155,142); ACC=(242,169,59)
img=Image.new('RGB',(W,H),GROUND)
# Faint drafting grid across the whole banner, like the site's ground.
d=ImageDraw.Draw(img)
for x in range(0,W,64): d.line([(x,0),(x,H)],fill=(38,35,33))
for y in range(0,H,64): d.line([(0,y),(W,y)],fill=(38,35,33))
caps=[('../the-perfect-robot/store-assets/steam/main_capsule.png',None),
      (A+'part/key-art.jpg',None),
      ('../the-perfect-fight/store-assets/steam/main_capsule.png',None),
      (A+'quest/key-art.jpg',None),
      (A+'murder/card.jpg',None),
      (A+'race/card.jpg',None)]
# Mobile safe area: 1235x338 centred.
sx0,sy0,sw,sh=(W-1235)//2,(H-338)//2,1235,338
gap=14; ch=(sh-gap)//2; cw=int(ch*16/9)
def tile(path):
    im=Image.open(path).convert('RGB')
    r=cw/ch; iw,ih=im.size
    if iw/ih>r: nw=int(ih*r); im=im.crop(((iw-nw)//2,0,(iw-nw)//2+nw,ih))
    else: nh=int(iw/r); im=im.crop((0,(ih-nh)//2,iw,(ih-nh)//2+nh))
    im=im.resize((cw,ch),Image.LANCZOS)
    m=Image.new('L',(cw,ch),0); ImageDraw.Draw(m).rounded_rectangle((0,0,cw-1,ch-1),radius=10,fill=255)
    return im,m
rows=[caps[:3],caps[3:]]
for ri,row in enumerate(rows):
    tw=len(row)*cw+(len(row)-1)*gap
    x=sx0+(sw-tw)//2; y=sy0+ri*(ch+gap)
    for p,_ in row:
        im,m=tile(p)
        # soft shadow
        sh_=Image.new('L',(cw+40,ch+40),0); ImageDraw.Draw(sh_).rounded_rectangle((20,26,cw+20,ch+26),radius=12,fill=150)
        sh_=sh_.filter(ImageFilter.GaussianBlur(10))
        img.paste((10,9,8),(x-20,y-20),sh_)
        img.paste(im,(x,y),m)
        d.rounded_rectangle((x,y,x+cw-1,y+ch-1),radius=10,outline=(90,84,77),width=1)
        x+=cw+gap
f=ImageFont.truetype(A+'fonts/saira-condensed-700-caps.woff',54)
fs=ImageFont.truetype(A+'fonts/saira-condensed-700-caps.woff',30)
def block(lines,cx,cy,col):
    hs=[d.textbbox((0,0),t,font=fo) for t,fo,_ in lines]
    total=sum(b[3]-b[1] for b in hs)+16*(len(lines)-1); y=cy-total//2
    for (t,fo,c),b in zip(lines,hs):
        w=b[2]-b[0]; d.text((cx-w//2-b[0],y-b[1]),t,font=fo,fill=c); y+=b[3]-b[1]+16
cx_l=300; cx_r=W-cx_l
block([('INDIE GAMES',f,TEXT),('FROM SWEDEN',f,TEXT),('UX PRODUCTIONS',fs,ACC)],cx_l,H//2,None)
block([('STEAM',f,TEXT),('IPHONE · ANDROID',f,TEXT),('UXPRODUCTIONS.SE',fs,ACC)],cx_r,H//2,None)
img.save(OUT+'/yt_banner_2048x1152.png')
img.convert('RGB').save(OUT+'/yt_banner_2048x1152.jpg',quality=92)
# Previews: desktop (2048x423 middle), mobile safe (1546x423 middle), whole TV.
top=(H-423)//2
img.crop((0,top,W,top+423)).save(OUT+'/preview_desktop.jpg',quality=90)
img.crop(((W-1546)//2,top,(W+1546)//2,top+423)).save(OUT+'/preview_tablet_phone.jpg',quality=90)
print(os.path.getsize(OUT+'/yt_banner_2048x1152.png'))
