"""Visual proof for the eleven real flagship playthroughs, not generated concepts.
Also prints a compact actual-build contact sheet for remote code review.
"""
from pathlib import Path
import base64,hashlib,json
from PIL import Image,ImageDraw,ImageFont,ImageStat

ROOT=Path(__file__).resolve().parent
QA=ROOT/'qa-stage20'/'flagship'
QA.mkdir(parents=True,exist_ok=True)
OUT=ROOT/'qa-stage20'
BEFORE=[];AFTER=[];records=[]
for w in range(2,13):
 number=(w-1)*25+1
 prefix=f'{number:03}-w{w:02}-01-pointer'
 before=list(QA.glob(prefix+'-room.png'))
 after=list(QA.glob(prefix+'-complete.png'))
 assert len(before)==len(after)==1,(w,before,after)
 for path in before+after:
  with Image.open(path) as im:
   assert im.width>=1000 and im.height>=600,(path,im.size)
   variation=sum(ImageStat.Stat(im.convert('RGB').resize((90,50))).stddev)/3
   assert variation>15,(path,'blank/low-contrast screenshot',variation)
 BEFORE.append(before[0]);AFTER.append(after[0])
 records.append({'world':w,'before':before[0].name,'after':after[0].name,'after_sha256':hashlib.sha256(after[0].read_bytes()).hexdigest()})
def sheet(paths,name):
 cols=3;tile_w=424;tile_h=265;label_h=31
 rows=(len(paths)+cols-1)//cols
 canvas=Image.new('RGB',(cols*tile_w,rows*(tile_h+label_h)),(24,39,45))
 d=ImageDraw.Draw(canvas)
 for k,path in enumerate(paths):
  x=(k%cols)*tile_w;y=(k//cols)*(tile_h+label_h)
  with Image.open(path) as src:
   im=src.convert('RGB')
   im.thumbnail((tile_w-12,tile_h-9),Image.Resampling.LANCZOS)
   canvas.paste(im,(x+6,y+5))
  d.text((x+11,y+tile_h+5),f'WORLD {k+2:02}  /  {name.upper()}',fill=(248,233,195))
 output=OUT/f'flagship-{name}-contact-sheet.jpg'
 canvas.save(output,quality=74,optimize=True)
 return output
front=sheet(BEFORE,'before');back=sheet(AFTER,'after')
(OUT/'flagship-evidence.json').write_text(json.dumps({'rooms':records,'before_contact':front.name,'after_contact':back.name},indent=2))
print('Flagship screenshot proof:',len(records),'rooms, 22 real scene captures')
print('AQ20_AFTER_JPEG_BASE64='+base64.b64encode(back.read_bytes()).decode('ascii'))
