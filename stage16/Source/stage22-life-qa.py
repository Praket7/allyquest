"""Stage 22B-G integrated browser qualification. Isolated earned prefix is
only used to unlock the workshops; every workshop action uses real input.
This is not an uninterrupted campaign or educational effectiveness study."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,hashlib,json
P=Path(__file__).parent; H=Path(os.getenv('AQ_STAGE19_HTML',str(P.parent/'Ally_Quest_300.html')))
Q=P/'qa-stage22-life';Q.mkdir(exist_ok=True);html=H.read_text()
pack=json.JSONDecoder().raw_decode(html.split('const compiledPack=',1)[1])[0]
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('AQ_CHROMIUM') or pw.chromium.executable_path,args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':1280,'height':720});p.set_default_timeout(15000)
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.evaluate("""()=>{window.__ALLY_ENABLE_QA=true;for(const k of ['localStorage','sessionStorage']){const m=new Map;Object.defineProperty(window,k,{value:{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}})}localStorage.setItem('allyquest.five.preferences.v1',JSON.stringify({mute:true,reducedMotion:false}));}""")
 p.set_content(html,wait_until='load',timeout=60000)
 p.wait_for_function("()=>!document.documentElement.classList.contains('aq-booting')")
 assert p.evaluate('ALLY_STAGE22_LIFE_QA.arcs().length')==12
 assert p.evaluate('ALLY_STAGE22_LIFE_QA.arcs().every(a=>a.chapters===5)')
 assert p.evaluate('new Set(ALLY_STAGE22_LIFE_QA.music()).size')==12
 assert p.evaluate('ALLY_DEBUG.getState().unlocked')==1
 p.locator('#home-play').click();p.locator('#aq22-club-open').click()
 p.wait_for_function('()=>!!ALLY_STAGE22_LIFE_QA.club()')
 assert p.locator('#aq22-club [data-activity]:enabled').count()==1
 assert p.locator('#aq22-club').evaluate('(e)=>e.scrollHeight<=e.clientHeight+3')
 assert p.evaluate('ALLY_STAGE22_LIFE_QA.earned().length')==0
 p.screenshot(path=str(Q/'01-fresh-clubhouse.png'))
 # Reproduce pointer capture release outside and keyboard focus-loss cases.
 p.locator('#aq22-club [data-activity=build]').click()
 cv=p.locator('#aq22-club canvas')
 start=p.evaluate('ALLY_STAGE22_LIFE_QA.club()')
 r=cv.bounding_box()
 p.mouse.move(r['x']+r['width']*.3,r['y']+r['height']*.7)
 p.mouse.down();p.mouse.move(r['x']-10,r['y']+r['height']*.7);p.mouse.up()
 p.wait_for_timeout(450)
 after=p.evaluate('ALLY_STAGE22_LIFE_QA.club()')
 assert abs(start['x']-after['x'])<2 and abs(start['y']-after['y'])<2 and after['carry'] is None
 cv.focus();p.keyboard.down('ArrowRight');p.wait_for_timeout(200)
 p.locator('#aq22-club-action').focus();p.wait_for_timeout(100)
 after=p.evaluate('ALLY_STAGE22_LIFE_QA.club()');p.wait_for_timeout(350)
 final=p.evaluate('ALLY_STAGE22_LIFE_QA.club()');p.keyboard.up('ArrowRight')
 assert after['x']>start['x'] and abs(final['x']-after['x'])<2
 p.locator('#aq22-club button',has_text='Stop activity').click()
 results.append('Cancelled release outside canvas and keyboard focus loss do not move player')
 def target():return p.evaluate('ALLY_STAGE22_LIFE_QA.club().target')
 def state():return p.evaluate('ALLY_STAGE22_LIFE_QA.club()')
 def tap(x,y):
  r=p.locator('#aq22-club canvas').bounding_box()
  p.mouse.click(r['x']+r['width']*x/900,r['y']+r['height']*y/500)
 def play(name,mode='pointer'):
  p.locator('#aq22-club [data-activity='+name+']').click()
  for i in range(3):
   t=target()
   if t['kind']=='pick':
    if mode=='pointer':tap(t['x'],t['y'])
    else:p.locator('#aq22-club-action').click()
    p.wait_for_function('()=>!!ALLY_STAGE22_LIFE_QA.club().carry')
    if i==0:p.screenshot(path=str(Q/(name+'-carrying.png')))
    t=target()
   assert t
   if mode=='pointer':tap(t.get('aimX',t['x']),t.get('aimY',t['y']))
   else:p.locator('#aq22-club-action').click()
   p.wait_for_function('n=>ALLY_STAGE22_LIFE_QA.club().step===n',arg=i+1)
   p.wait_for_timeout(690 if name=='sport' else 150)
  assert name in p.evaluate('ALLY_STAGE22_LIFE_QA.projects()')
  p.screenshot(path=str(Q/(name+'-complete.png')))
  p.locator('#aq22-club-action').click()
 play('build')
 assert p.evaluate('ALLY_DEBUG.getState().unlocked')==1
 p.locator('#aq22-club-close').click();p.wait_for_function('()=>!ALLY_STAGE22_LIFE_QA.club()')
 results.append('Fresh clubhouse, physical construction, no campaign unlock')
 # Existing QA boundary seeds earned prior levels only, not tested projects.
 p.evaluate('ALLY_JOURNEY_QA.seedBoundary(25)')
 p.locator('#aq22-club-open').click()
 assert p.evaluate('ALLY_STAGE22_LIFE_QA.earned()')==[0]
 p.locator('#aq22-club button',has_text='Show / hide keepsake').click()
 assert p.evaluate('ALLY_STAGE22_LIFE_QA.decor()')==[0]
 p.locator('#aq22-club button',has_text='Change room color').click()
 assert p.evaluate('ALLY_STAGE22_LIFE_QA.finish()')==1
 p.screenshot(path=str(Q/'02-earned-clubhouse.png'))
 for name in ['delivery','trail','sport','coop']:play(name)
 assert len(p.evaluate('ALLY_STAGE22_LIFE_QA.projects()'))==5
 p.locator('#aq22-club [data-activity=build]').click()
 tap(target()['x'],target()['y']);p.wait_for_function('()=>!!ALLY_STAGE22_LIFE_QA.club().carry')
 p.locator('#aq22-club button',has_text='Stop activity').click()
 assert state()['carry'] is None and state()['activity'] is None
 p.locator('#aq22-club-close').click();p.wait_for_function('()=>!ALLY_STAGE22_LIFE_QA.club()')
 p.locator('#aq22-club-open').click()
 assert p.evaluate('ALLY_STAGE22_LIFE_QA.finish()')==1
 assert p.evaluate('ALLY_STAGE22_LIFE_QA.decor()')==[0]
 assert len(p.evaluate('ALLY_STAGE22_LIFE_QA.projects()'))==5
 for w,h in [(390,844),(320,568),(844,390)]:
  p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(150)
  assert p.locator('#aq22-club').evaluate('(e)=>e.scrollWidth<=e.clientWidth+2')
  assert p.locator('#aq22-club-close').is_visible()
  p.screenshot(path=str(Q/f'club-{w}x{h}.png'))
 p.set_viewport_size({'width':320,'height':568});play('build','access')
 p.locator('#aq22-club-close').click();p.wait_for_function('()=>!ALLY_STAGE22_LIFE_QA.club()')
 results.append('Five physical workshop routes, earned customization, cancel/reopen and portrait alternative')
 p.set_viewport_size({'width':1280,'height':720})
 # Exercise actual room entry, then verify the graph selects the guide target.
 p.evaluate('ALLY_DEBUG.startLevel(25)')
 p.wait_for_timeout(300)
 p.evaluate("""()=>{const w=ALLY_DEBUG.getWorld(),t=w.tasks.find(t=>t.id==='w02-01');for(const q of w.tasks)if(q.x<t.x)w.state.done.add(q.id);ALLY_DEBUG.forcePosition(t.x-40,567);ALLY_DEBUG.frame(0)}""")
 p.wait_for_timeout(200);p.keyboard.press('KeyE')
 p.wait_for_function('()=>!!ALLY_ROOM_QA.graph()')
 p.wait_for_function('()=>ALLY_STAGE22_LIFE_QA.target()!==null')
 g=p.evaluate('ALLY_ROOM_QA.graph()');assert p.evaluate('ALLY_STAGE22_LIFE_QA.target()')=='adult';assert any(e['id']=='adult' and e['kind']=='consult' for e in g['edges'])
 assert p.locator('#aq22-bonus').is_hidden()
 p.wait_for_timeout(8200)
 assert p.locator('#aq22-help-hint').is_visible()
 p.screenshot(path=str(Q/'03-guided-room.png'))
 p.locator('#aq-room-exit').click();p.wait_for_function('()=>!ALLY_ROOM_QA.state()')
 results.append('Graph-derived target and progressive hint after 8 seconds; optional workshop not available before review')
 assert not errors,errors
 b.close()
(Q/'results.json').write_text(json.dumps({'sha256':hashlib.sha256(H.read_bytes()).hexdigest(),'results':results,'errors':errors},indent=2))
print(results,flush=True)
