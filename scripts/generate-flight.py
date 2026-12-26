from PIL import Image,ImageDraw
import subprocess, math
S=2
def xy(coords): return tuple(round(x*S) for x in coords)
def scene(exam):
 im=Image.new('RGB',(600*S,400*S),'#c6e6eb')
 d=ImageDraw.Draw(im)
 def oval(bounds,c):d.ellipse(xy(bounds),fill=c)
 def poly(p,c):d.polygon(xy(p),fill=c)
 def rect(p,c):d.rectangle(xy(p),fill=c)
 for i in range(400):
  d.line(xy((0,i,600,i)),fill=(min(247,155+i//3),min(246,209+i//7),min(243,221+i//14)),width=S)
 oval((415,40,490,115),'#fff3bd')
 for x,y in [(25,60),(185,120),(510,155)]:
  for a,b,r in [(0,3,13),(17,-4,18),(36,1,14),(50,5,10)]:
   oval((x+a-r,y+b-r,x+a+r,y+b+r),'#f6faf1')
 poly((0,245,65,175,95,196,185,109,305,239,382,171,465,227,542,133,600,184,600,400,0,400),'#85b7af')
 poly((132,161,185,109,232,160,204,146,181,160,166,147),'#e3ece0')
 poly((0,225,90,255,175,199,275,274,385,209,539,260,600,196,600,400,0,400),'#4f9688')
 for i in range(32):
  x=(i*79)%615
  y=312+(i*39)%32
  h=30+(i*7)%49
  rect((x-2,y-h,x+2,y),'#325a55')
  for j in range(3):
   top=y-h-15+j*13
   poly((x,top,x-14-j*2,top+29,x+14+j*2,top+29),['#26675c','#19504a','#2c7264'][i%3])
 rect((0,331,600,400),'#79b9b1')
 for i in range(57):
  x=(i*57)%600;y=338+(i*37)%65
  rect((x,y,x+9+i%21,y+1),'#b4d7bf')
 return im
for exam in [False,True]:
 output='lib/academy-media/'+('flight-b' if exam else 'flight-a')+'.mp4'
 p=subprocess.Popen(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','600x400','-r','12','-i','-','-an','-vcodec','libx264','-crf','18','-g','12','-pix_fmt','yuv420p','-movflags','+faststart',output],stdin=subprocess.PIPE)
 bg=scene(exam)
 for frame in range(61):
  im=bg.copy(); d=ImageDraw.Draw(im)
  for alt in [True,False]:
   t=frame/60
   x=(490-380*t if exam else 100+400*t)
   y=(251-143*math.sin(math.pi*t) if exam else 253-107*math.sin(math.pi*t))
   if alt:x,y=600-x,77+116*math.sin(math.pi*t) if exam else 82+131*math.sin(math.pi*t)
   def o(bounds,c):d.ellipse(xy([v+(x if j%2==0 else y) for j,v in enumerate(bounds)]),fill=c)
   def line(bounds,c,w):d.line(xy([v+(x if j%2==0 else y) for j,v in enumerate(bounds)]),fill=c,width=w*S)
   line((-18,22,-8,41,8,41,18,22),'#253d38',2)
   d.rectangle(xy((x-9,y+38,x+9,y+49)),fill='#834227')
   o((-35,-35,35,35),'#163c40' if alt else '#c44123')
   o((-32,-32,32,32),'#22748a' if alt else '#f77934')
   o((-19,-32,19,32),'#7fc1c5' if alt else '#ffd36b')
   o((-8,-32,8,32),'#1d6481' if alt else '#ee632b')
   o((-5,-5,5,5),'#182f3d')
   o((-2,-2,2,2),'#ffffff')
  p.stdin.write(im.resize((600,400),Image.Resampling.LANCZOS).tobytes())
 p.stdin.close()
 assert p.wait()==0
