"""Stage 24: native browser touch qualification; iOS-like viewport profiles,
not actual Apple hardware. Chromium uses genuine CDP multi-contact input;
WebKit uses true touchscreen taps and pointer dragging on a touch profile.
QA starts levels/sets prerequisite state to isolate the input controller."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json,hashlib,math
P=Path(__file__).parent
H=Path(os.getenv('AQ_STAGE19_HTML',str(P.parent/'Ally_Quest_300.html'))).resolve()
Q=Path(os.getenv('AQ_TOUCH_OUT',str(P/'qa-stage24')));Q.mkdir(parents=True,exist_ok=True)
profiles=[('iphone-small',320,568),('iphone-portrait',390,844),('iphone-landscape',844,390),('ipad-portrait',768,1024),('ipad-landscape',1180,820),('ipad-pro-portrait',1024,1366),('ipad-pro-landscape',1366,1024)]
results=[]
def center(locator):
 r=locator.bounding_box();assert r
 return (r['x']+r['width']/2,r['y']+r['height']/2)
def hit(p,x,y):
 return p.evaluate("([x,y])=>document.elementFromPoint(x,y)?.id", [x,y])
def point(p,id):
 return p.evaluate("id=>{const t=ALLY_DEBUG.getWorld().tasks.find(q=>q.id===id),v=ALLY_DEBUG.getView(),b=document.querySelector('#scene').getBoundingClientRect();return {x:b.left+(t.x-v.cam)*v.scale,y:b.top+((t.y??567)-85+v.verticalPad)*v.scale}}",id)
def settle_camera(p):
 p.wait_for_function("""()=>{const v=ALLY_DEBUG.getView(),a=ALLY_DEBUG.getActor(),w=ALLY_DEBUG.getWorld();const look=Math.max(-58,Math.min(75,a.vx*.23)),want=Math.max(0,Math.min(w.width-v.cw,a.x-v.cw*(v.cw<780?.24:.34)+look));return Math.abs(v.cam-want)<4}""")
def release(p):
 p.wait_for_function("()=>ALLY_TOUCH_QA.stick().every(s=>s.id===null)")
 assert not p.evaluate("ALLY_DEBUG.getInputs().touch.left || ALLY_DEBUG.getInputs().touch.right")
def input_sequence(p,ctx,browser,name,w,h):
 p.wait_for_function("()=>!document.documentElement.classList.contains('aq-booting')")
 assert p.evaluate('ALLY_TOUCH_QA.capable()')
 assert p.evaluate('ALLY_DEBUG.getState().unlocked')==1
 p.locator('#home-play').tap();p.locator('#map').wait_for(state='visible')
 assert not p.locator('#touch-controls').is_visible()
 p.evaluate('ALLY_DEBUG.startLevel(0)');p.wait_for_timeout(250)
 stick=p.locator('#aq24-outdoor-stick');jump=p.locator('[data-control=jump]');use=p.locator('[data-control=talk]')
 assert stick.is_visible() and jump.is_visible() and use.is_visible(),(name,'controls invisible')
 for n in [stick,jump,use]:
  box=n.bounding_box();assert box['width']>=44 and box['height']>=44 and box['x']>=0 and box['y']>=0 and box['x']+box['width']<=w+1 and box['y']+box['height']<=h+1,(name,box)
 sx,sy=center(stick);jx,jy=center(jump);r=stick.bounding_box()['width']*.36
 p.screenshot(path=str(Q/f'{browser}-{name}-outdoor.png'))
 initial=p.evaluate('ALLY_DEBUG.getState().x')
 cdp=ctx.new_cdp_session(p) if browser=='chromium' else None
 def send(kind,points):
  cdp.send('Input.dispatchTouchEvent',{'type':kind,'touchPoints':[{'x':x,'y':y,'id':i} for i,x,y in points]})
 def down(x,y):
  if cdp:send('touchStart',[(0,x,y)])
  else:p.mouse.move(x,y);p.mouse.down()
 def move(x,y):
  if cdp:send('touchMove',[(0,x,y)])
  else:p.mouse.move(x,y)
 def up():
  if cdp:send('touchEnd',[])
  else:p.mouse.up()
 # Stick moves by physical events, not by QA state injection.
 down(sx,sy);move(sx+r,sy)
 p.wait_for_function("x=>ALLY_DEBUG.getState().x>x+45",arg=initial)
 assert p.evaluate('ALLY_DEBUG.getInputs().touch.right')
 if cdp:
  # Second finger presses Jump while steering remains held.
  send('touchStart',[(0,sx+r,sy),(1,jx,jy)])
  p.wait_for_function("()=>ALLY_DEBUG.getState().y<520")
  assert p.evaluate('ALLY_DEBUG.getInputs().touch.right')
  assert p.evaluate('ALLY_TOUCH_QA.stick()[0].id!==null')
  p.screenshot(path=str(Q/f'{browser}-{name}-run-jump.png'))
  send('touchEnd',[])
 else:
  up();release(p);jump.tap();p.wait_for_function("()=>ALLY_DEBUG.getState().y<535")
 release(p);p.wait_for_function("()=>ALLY_DEBUG.getActor().grounded")
 # Cancel while held, including capture loss and orientation resize.
 sx,sy=center(stick);down(sx,sy);move(sx-r,sy)
 assert p.evaluate('ALLY_DEBUG.getInputs().touch.left')
 if cdp:send('touchCancel',[])
 else:p.evaluate("window.dispatchEvent(new Event('blur'))");p.mouse.up()
 release(p)
 # Real direct NPC tap; isolate at reachable distance to avoid unrelated
 # platforming and confirm it opens the actual story, not a debug dialog.
 p.evaluate("()=>{ALLY_DEBUG.forcePosition(350,567);ALLY_DEBUG.frame(0)}");settle_camera(p)
 pt=point(p,'maya');assert 0<pt['x']<w and 0<pt['y']<h,(name,pt)
 assert hit(p,pt['x'],pt['y'])=='scene',(name,'NPC obscured',pt,hit(p,pt['x'],pt['y']))
 p.touchscreen.tap(pt['x'],pt['y']);p.wait_for_function('()=>ALLY_DEBUG.getState().dialog')
 p.screenshot(path=str(Q/f'{browser}-{name}-talk.png'))
 # Real Use button route (same task after re-entering level).
 p.evaluate('ALLY_DEBUG.startLevel(0)');p.evaluate("()=>{ALLY_DEBUG.forcePosition(350,567);ALLY_DEBUG.frame(0)}");p.wait_for_timeout(120)
 use.tap();p.wait_for_function('()=>ALLY_DEBUG.getState().dialog')
 # Door: direct scene tap must enter via actual proximity gate.
 p.evaluate('ALLY_JOURNEY_QA.seedBoundary(25)');p.evaluate('ALLY_DEBUG.startLevel(25)')
 p.evaluate("""()=>{const w=ALLY_DEBUG.getWorld(),t=w.tasks.find(q=>q.id==='w02-01');for(const q of w.tasks)if(q.x<t.x)w.state.done.add(q.id);ALLY_DEBUG.forcePosition(t.x-55,567);ALLY_DEBUG.frame(0)}""")
 settle_camera(p)
 # QA relocation is instantaneous, but the real camera eases toward the hero.
 # Wait for the actual rendered door to be visible instead of using a stale
 # camera coordinate from a fixed-duration sleep (especially in WebKit).
 p.wait_for_function("""()=>{const q=ALLY_ROOM_QA.door('w02-01');return q&&q.x>12&&q.x<innerWidth-12&&document.elementFromPoint(q.x,q.y)?.id==='scene'}""")
 pt=point(p,'w02-01');assert hit(p,pt['x'],pt['y'])=='scene',(name,'door obscured',pt)
 p.touchscreen.tap(pt['x'],pt['y'])
 p.wait_for_function('()=>!!ALLY_ROOM_QA.graph()&&!ALLY_STAGE22_QA.input().busy')
 roomstick=p.locator('#aq24-room-stick');assert roomstick.is_visible()
 p.screenshot(path=str(Q/f'{browser}-{name}-interior.png'))
 # Room joystick four-direction movement, collision-valid path.
 pos=p.evaluate('ALLY_STAGE22_QA.position()');sx,sy=center(roomstick);r=roomstick.bounding_box()['width']*.35
 down(sx,sy);move(sx,sy+r)
 p.wait_for_function("z=>ALLY_STAGE22_QA.position().z>z+35",arg=pos['z'])
 up();release(p)
 assert p.evaluate('ALLY_ROOM_QA.spatial().valid')
 pos=p.evaluate('ALLY_STAGE22_QA.position()')
 down(sx,sy);move(sx+r,sy)
 p.wait_for_function("x=>ALLY_STAGE22_QA.position().x>x+35",arg=pos['x'])
 up();release(p)
 assert p.evaluate('ALLY_ROOM_QA.spatial().valid')
 # For landscape all of the room is visible, so tap actual adult.
 # For portrait, navigate to an on-screen valid quest object using floor taps.
 graph=p.evaluate('ALLY_ROOM_QA.graph()')
 assert graph['node']=='arrived'
 def visible_edge():
  for e in graph['edges']:
   pt=p.evaluate('id=>ALLY_ROOM_QA.point(id)',e['id'])
   if pt and 6<pt['x']<w-6 and 6<pt['y']<h-6 and hit(p,pt['x'],pt['y'])=='aq-room-canvas':
    audit=p.evaluate('ALLY_ROOM_QA.crewHitAudit()')
    if any(a['id']==e['id'] and a['selects']==e['id'] for a in audit['core']):return (e,pt)
  return None
 target=visible_edge()
 if not target:
  # Walk in the clear front corridor using a sequence of visible ground taps.
  for j in range(16):
   cur=p.evaluate('ALLY_STAGE22_QA.position()')
   found=False
   for delta in [130,100,70]:
    tx=min(1190,cur['x']+delta)
    pt=p.evaluate('([x,z])=>ALLY_ROOM_QA.floor(x,z)',[tx,320])
    if 10<pt['x']<w-10 and 10<pt['y']<h-10 and hit(p,pt['x'],pt['y'])=='aq-room-canvas':
     p.touchscreen.tap(pt['x'],pt['y']);p.wait_for_timeout(750);found=True;break
   target=visible_edge()
   if target or not found:break
 # Assert real object tap opens/advances existing graph, no injected answer.
 assert target,(name,'no visible actionable room object after navigation')
 edge,pt=target
 if cdp:
  # Held neutral thumb must not prevent a second contact selecting object.
  sx,sy=center(roomstick);send('touchStart',[(0,sx,sy)])
  send('touchStart',[(0,sx,sy),(1,pt['x'],pt['y'])])
  send('touchEnd',[(0,sx,sy)]);send('touchEnd',[])
 else:p.touchscreen.tap(pt['x'],pt['y'])
 p.wait_for_function("n=>ALLY_ROOM_QA.graph()?.node!==n||!!document.querySelector('dialog[open]')",arg=graph['node'],timeout=12000)
 p.screenshot(path=str(Q/f'{browser}-{name}-item.png'))
 if p.locator('dialog[open]').count():p.keyboard.press('Escape')
 p.wait_for_function("()=>!document.querySelector('dialog[open]')")
 p.locator('#aq-room-exit').tap();p.wait_for_function("()=>ALLY_DEBUG.getState().mode==='playing'&&!ALLY_STAGE22_QA.input().busy")
 stick.wait_for(state='visible')
 # Rotation clears held contacts and redisplays controls in the other layout.
 sx,sy=center(stick);down(sx,sy);move(sx+stick.bounding_box()['width']*.3,sy)
 p.set_viewport_size({'width':h,'height':w})
 p.wait_for_timeout(180)
 up();release(p);stick.wait_for(state='visible')
 # Button-based accessibility alternative and its existing movement code.
 p.locator('#settings-button').tap();p.locator('#aq24-touch-buttons').check()
 assert p.evaluate('ALLY_TOUCH_QA.buttons()')
 p.locator('#overlay [data-close]').tap()
 stick.wait_for(state='hidden');left=p.locator('[data-control=left]');left.wait_for(state='visible')
 x0=p.evaluate('ALLY_DEBUG.getActor().x');lx,ly=center(left);down(lx,ly)
 p.wait_for_function('x=>ALLY_DEBUG.getActor().x<x-20',arg=x0);up();release(p)
 assert not stick.is_visible() and left.is_visible()
 p.screenshot(path=str(Q/f'{browser}-{name}-buttons.png'))
 assert p.evaluate('ALLY_DEBUG.getState().unlocked')==26
 return {'profile':name,'browser':browser,'multitouch':bool(cdp),'directOutdoor':True,'directIndoor':True,'rotation':True,'fallback':True}
with sync_playwright() as pw:
 for browser in os.getenv('AQ_TOUCH_BROWSERS','chromium,webkit').split(','):
  engine=getattr(pw,browser)
  options={'args':['--no-sandbox','--disable-dev-shm-usage']} if browser=='chromium' else {}
  if browser=='chromium' and os.getenv('AQ_CHROMIUM'):options['executable_path']=os.getenv('AQ_CHROMIUM')
  b=engine.launch(**options)
  try:
   for name,w,h in profiles:
    if os.getenv('AQ_TOUCH_PROFILE') and name!=os.getenv('AQ_TOUCH_PROFILE'):continue
    ctx=b.new_context(viewport={'width':w,'height':h},is_mobile=True,has_touch=True,device_scale_factor=1)
    p=ctx.new_page();p.set_default_timeout(15000);errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
    if os.getenv('AQ_TOUCH_SET_CONTENT'):
     p.evaluate("""()=>{window.__ALLY_ENABLE_QA=true;for(const k of ['localStorage','sessionStorage']){const m=new Map;Object.defineProperty(window,k,{value:{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}})}}""")
     p.set_content(H.read_text(),wait_until='load',timeout=60000)
    else:
     p.add_init_script('window.__ALLY_ENABLE_QA=true');p.goto(H.as_uri(),wait_until='load',timeout=60000)
    try:
     r=input_sequence(p,ctx,browser,name,w,h)
     assert not errors,errors
     results.append(r);print(r,flush=True)
    except Exception:
     p.screenshot(path=str(Q/f'{browser}-{name}-failure.png'));print('ERRORS',errors,flush=True);raise
    finally:ctx.close()
  finally:b.close()
(Q/'results.json').write_text(json.dumps({'sha256':hashlib.sha256(H.read_bytes()).hexdigest(),'profiles':results},indent=2))
print(f'{len(results)} input profiles passed',flush=True)
