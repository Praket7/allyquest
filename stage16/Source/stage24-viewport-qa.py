"""Responsive scenery regression. Test real rendered game at extreme as well
as common sizes. These are browser viewport profiles, not Apple hardware."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json,hashlib
P=Path(__file__).parent;H=Path(os.getenv('AQ_STAGE19_HTML',str(P.parent/'Ally_Quest_300.html'))).resolve()
Q=Path(os.getenv('AQ_VIEWPORT_OUT',str(P/'qa-stage24-viewport')));Q.mkdir(exist_ok=True,parents=True)
profiles=[(320,568),(390,844),(1024,1366),(1366,1024),(844,390),(2560,720),(320,1600)]
results=[]
with sync_playwright() as pw:
 engine=os.getenv('AQ_TOUCH_BROWSERS','chromium')
 options={'args':['--no-sandbox','--disable-dev-shm-usage']} if engine=='chromium' else {}
 if engine=='chromium' and os.getenv('AQ_CHROMIUM'):options['executable_path']=os.getenv('AQ_CHROMIUM')
 b=getattr(pw,engine).launch(**options)
 p=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=1)
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_default_timeout(15000)
 if os.getenv('AQ_TOUCH_SET_CONTENT'):
  p.evaluate("""()=>{window.__ALLY_ENABLE_QA=true;for(const k of ['localStorage','sessionStorage']){const m=new Map;Object.defineProperty(window,k,{value:{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}})}}""")
  p.set_content(H.read_text(),wait_until='load',timeout=60000)
 else:
  p.add_init_script('window.__ALLY_ENABLE_QA=true');p.goto(H.as_uri(),wait_until='load',timeout=60000)
 p.wait_for_function("()=>!document.documentElement.classList.contains('aq-booting')")
 def full(sel,w,h):
  p.wait_for_function("([sel,w,h])=>{const r=document.querySelector(sel)?.getBoundingClientRect();return r&&Math.abs(r.x)<2&&Math.abs(r.y)<2&&Math.abs(r.width-w)<2&&Math.abs(r.height-h)<2}",arg=[sel,w,h]);box=p.locator(sel).bounding_box();assert box and abs(box['x'])<2 and abs(box['y'])<2 and abs(box['width']-w)<2 and abs(box['height']-h)<2,(sel,w,h,box)
 def cover(sel):
  assert 'cover' in p.locator(sel).evaluate("e=>getComputedStyle(e).backgroundSize"),sel
 def shot(name):
  p.wait_for_timeout(150);p.screenshot(path=str(Q/(name+'.png')))
 for w,h in profiles:
  p.set_viewport_size({'width':w,'height':h});full('#home-stage',w,h)
  if w/h<=.8:cover('.cin-home-art')
  if (w,h) in [(390,844),(1024,1366),(844,390)]:shot(f'title-{w}x{h}')
 p.set_viewport_size({'width':390,'height':844});p.locator('#home-play').tap()
 p.locator('[data-world19=welcome]').click();cover('#map .aqj-adventure');full('#map .aqj-adventure',390,844);shot('chapter-portrait')
 assert p.locator('.map-play:enabled').count()==1
 # All 12 exterior themes at a representative portrait/landscape resolution,
 # plus tall split-screen and ultrawide stress cases. QA seeds progression only.
 for w,h in [(390,844),(1366,1024),(2560,720),(320,1600)]:
  p.set_viewport_size({'width':w,'height':h})
  for i in range(0,300,25):
   p.evaluate('i=>ALLY_JOURNEY_QA.seedBoundary(i)',i);p.evaluate('i=>ALLY_DEBUG.startLevel(i)',i)
   p.wait_for_timeout(150);full('#scene',w,h)
   report=p.evaluate("""()=>{const c=document.querySelector('#scene'),g=c.getContext('2d'),xs=[0,Math.floor(c.width/2),c.width-1],ys=[0,Math.floor(c.height/2),c.height-1];return {alpha:xs.flatMap(x=>ys.map(y=>g.getImageData(x,y,1,1).data[3])),width:c.width,height:c.height}}""")
   assert min(report['alpha'])==255,(i,w,h,report)
   if w==390 or i in [0,50,275]:shot(f'world-{i//25+1}-{w}x{h}')
   results.append({'level':i+1,'viewport':[w,h],'edgeAlphaMin':min(report['alpha'])})
 # The old alpha-only checks could pass a solid sky band. Inspect actual
 # image geometry on every Welcome Street painted backdrop (levels 6–25),
 # including the reported level 8 and desktop viewport.
 artwork=[]
 p.evaluate("""()=>{const g=document.querySelector('#scene').getContext('2d'),orig=g.drawImage;window.aq24Draws=[];g.drawImage=function(im,...a){if((a.length===4&&im.naturalWidth>0)||(a.length===8&&im.width>0)){const m=this.getTransform(),crop=a.length===8,[x,y,w,h]=crop?a.slice(4):a,ratio=crop?a[2]/a[3]:im.naturalWidth/im.naturalHeight;window.aq24Draws.push({x:m.a*x+m.e,y:m.d*y+m.f,right:m.a*(x+w)+m.e,bottom:m.d*(y+h)+m.f,aspect:w/h,native:ratio})}return orig.call(this,im,...a)}}""")
 for w,h in [(1525,780),(1280,720),(390,844),(1024,1366),(844,390),(2560,720)]:
  p.set_viewport_size({'width':w,'height':h})
  for i in range(5,25):
   p.evaluate('i=>ALLY_JOURNEY_QA.seedBoundary(i)',i);p.evaluate('i=>ALLY_DEBUG.startLevel(i)',i)
   p.wait_for_timeout(90)
   p.evaluate("ALLY_DEBUG.manual(true)")
   p.wait_for_function("""()=>{window.aq24Draws=[];ALLY_DEBUG.frame(0);return window.aq24Draws.length>0}""")
   report=p.evaluate("""()=>{const c=document.querySelector('#scene'),v=ALLY_DEBUG.getView(),a=window.aq24Draws[0];return {draw:a,width:c.width,ground:(567+v.verticalPad)*c.height/v.ch}}""")
   a=report['draw'];assert a['y']<=1 and a['x']<=1 and a['right']>=report['width']-1 and abs(a['bottom']-report['ground'])<=2 and abs(a['aspect']-a['native'])<.001,(i+1,w,h,report)
   artwork.append({'level':i+1,'viewport':[w,h],**report})
   if i==7:shot(f'library-level8-{w}x{h}')
   p.evaluate("ALLY_DEBUG.manual(false)")
 # The interior renderer fills the same viewport; verify actual room entry,
 # then rotate without changing the physical world or quest state.
 p.set_viewport_size({'width':1366,'height':1024});p.evaluate('ALLY_JOURNEY_QA.seedBoundary(25)');p.evaluate('ALLY_DEBUG.startLevel(25)')
 p.evaluate("""()=>{const w=ALLY_DEBUG.getWorld(),t=w.tasks.find(q=>q.id==='w02-01');for(const q of w.tasks)if(q.x<t.x)w.state.done.add(q.id);ALLY_DEBUG.forcePosition(t.x-55,567);ALLY_DEBUG.frame(0)}""")
 # Relocation is a QA setup operation; wait for the next live physics step to
 # discover the nearby door before pressing the actual interaction key.
 p.wait_for_function("()=>document.querySelector('#hud-prompt').textContent.includes('Enter')")
 p.keyboard.press('KeyE');p.wait_for_function('()=>!!ALLY_ROOM_QA.graph()&&!ALLY_STAGE22_QA.input().busy')
 node=p.evaluate('ALLY_ROOM_QA.graph().node')
 for w,h in [(1366,1024),(1024,1366),(844,390),(390,844)]:
  p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(200);full('#aq-room-canvas',w,h)
  assert p.evaluate('ALLY_ROOM_QA.graph().node')==node
  assert p.locator('#aq24-room-stick').is_visible();shot(f'interior-{w}x{h}')
 p.locator('#aq-room-exit').tap();p.wait_for_function("()=>ALLY_DEBUG.getState().mode==='playing'&&!ALLY_STAGE22_QA.input().busy")
 assert not errors,errors
 b.close()
(Q/'results.json').write_text(json.dumps({'sha256':hashlib.sha256(H.read_bytes()).hexdigest(),'browser':engine,'exteriorSamples':results,'artworkCoverage':artwork,'errors':errors},indent=2))
print(f'{len(results)} exterior viewport samples passed',flush=True)
