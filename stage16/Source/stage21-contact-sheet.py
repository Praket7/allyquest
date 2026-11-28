"""Stage21 physical-game screenshot contact sheet from actual Chromium play.
No synthetic game illustrations or gameplay are substituted for captures.
"""
from pathlib import Path
from PIL import Image, ImageOps, ImageDraw
import json
P=Path(__file__).resolve().parent
ROOT=P/'qa-stage21'
WORLD_IDS=[f'w{w:02}-01' for w in range(2,13)]
RESULT={}
def sheet(directory,mode,label):
    frames=[]
    for i,rid in enumerate(WORLD_IDS,2):
        level=(i-1)*25+1
        p=directory/f'{level:03}-{rid}-{mode}-physical.png'
        assert p.is_file(),f'Missing actual playable screenshot: {p}'
        im=Image.open(p).convert('RGB')
        assert im.width>=360 and im.height>=640 if mode=='access' else im.width>=1000 and im.height>=600
        assert im.getbbox(),f'Blank gameplay screenshot: {p}'
        frames.append((rid,im))
    width=1200 if mode=='pointer' else 880
    cellw=width//2;cellh=360 if mode=='pointer' else 360
    canvas=Image.new('RGB',(width,((len(frames)+1)//2)*cellh),'#e9ebdf')
    draw=ImageDraw.Draw(canvas)
    for i,(rid,im) in enumerate(frames):
        x=i%2*cellw;y=i//2*cellh
        draw.rounded_rectangle((x+5,y+6,x+cellw-5,y+cellh-6),10,fill='#fff9eb')
        thumb=ImageOps.contain(im,(cellw-16,cellh-36))
        canvas.paste(thumb,(x+(cellw-thumb.width)//2,y+24))
        draw.text((x+15,y+9),rid,fill='#254a51')
    out=ROOT/(label+'-activity-contact-sheet.jpg')
    canvas.save(out,quality=85,optimize=True)
    return str(out.relative_to(P))
dir=ROOT/'desktop'
RESULT['desktop']=sheet(dir,'pointer','stage21-desktop')
# Mobile checks run on a representative subset, covering both handwash and ring toss.
mobile=ROOT/'phone';found=sorted(mobile.glob('*-physical.png'))
assert len(found)>=4,f'Expected at least four real portrait interactions, found {len(found)}'
tiles=[]
for p in found:
    im=Image.open(p).convert('RGB')
    assert im.width>=360 and im.height>=640,(p,im.size)
    tiles.append((p.name,im))
canvas=Image.new('RGB',(390*len(tiles),860),'#e9ebdf')
draw=ImageDraw.Draw(canvas)
for i,(name,im) in enumerate(tiles):
    small=ImageOps.contain(im,(390,820))
    canvas.paste(small,(390*i+(390-small.width)//2,30))
    draw.text((390*i+6,8),name[:21],fill='#254a51')
out=ROOT/'stage21-phone-activity-contact-sheet.jpg'
canvas.save(out,quality=86,optimize=True)
RESULT['phone']=str(out.relative_to(P))
(ROOT/'contact-sheet-evidence.json').write_text(json.dumps(RESULT,indent=2))
print(json.dumps(RESULT,indent=2))
