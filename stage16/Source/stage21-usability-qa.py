"""Regression for owner-reported bugs, using actual browser input.
No QA mutations of graph state, room completion, or player position after entry.
Initial boundary seeding is only used for isolated later-world test fixtures.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,os,hashlib
P=Path(__file__).parent
H=Path(os.getenv('AQ_STAGE19_HTML',str(P.parent/'Ally_Quest_300.html')))
Q=P/'qa-stage21-usability';Q.mkdir(exist_ok=True)
html=H.read_text()
pack=json.JSONDecoder().raw_decode(html.split('const compiledPack=',1)[1])[0]
assert 'class="aq-booting"' in html[:300]
assert 'html.aq-booting #game' in html[:1200]
assert 'const oldSceneCharacter18=sceneCharacter' not in html
assert 'rx.quadraticCurveTo(startX+dir*11' not in html
results=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('AQ_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':1280,'height':720})
 errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.set_default_timeout(15000)
 p.evaluate("""()=>{for(const k of ['localStorage','sessionStorage']){let m=new Map;Object.defineProperty(window,k,{value:{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}})}window.__ALLY_ENABLE_QA=true;localStorage.setItem('allyquest.five.preferences.v1',JSON.stringify({mute:true,reducedMotion:false}));}""")
 p.set_content(html,wait_until='load',timeout=60000)
 p.wait_for_function("()=>!document.documentElement.classList.contains('aq-booting')")
 assert 'Play' in p.locator('#home-play').inner_text()
 assert 'Continue' not in p.locator('#home-play').inner_text()
 assert p.evaluate('ALLY_DEBUG.getState().unlocked')==1
 p.screenshot(path=str(Q/'fresh-title.png'))
 p.locator('#home-play').click()
 assert p.locator('#map').is_visible()
 assert p.locator('[data-world19]').count()==12
 p.screenshot(path=str(Q/'fresh-world-map.png'))
 p.locator('[data-world19="welcome"]').click()
 assert p.locator('.map-play:enabled').count()==1
 p.screenshot(path=str(Q/'fresh-level-map.png'))
 p.locator('.map-play:enabled').first.click()
 assert p.evaluate('ALLY_DEBUG.getState().level')==0
 assert p.evaluate('ALLY_STAGE21_FIX_QA.guide()')
 assert p.evaluate('ALLY_STAGE21_FIX_QA.identity()')
 results.append('Fresh title Play; world map; only adventure 1; tutorial and identity aliases')
 # Enter via original exterior game, not by fabricating a room graph.
 def enter(rid):
  idx=next(i for i,l in enumerate(pack['levels']) if l['id']==rid)
  p.evaluate('i=>ALLY_JOURNEY_QA.seedBoundary(i)',idx)
  p.evaluate('i=>ALLY_DEBUG.startLevel(i)',idx)
  p.wait_for_timeout(300)
  assert not p.evaluate('ALLY_STAGE21_FIX_QA.guide()')
  assert p.locator('#help-button').is_hidden()
  p.evaluate("""id=>{const w=ALLY_DEBUG.getWorld(),t=w.tasks.find(t=>t.id===id);for(const q of w.tasks)if(q.x<t.x)w.state.done.add(q.id);ALLY_DEBUG.forcePosition(t.x-40,567);ALLY_DEBUG.frame(0)}""",rid)
  p.wait_for_timeout(250)
  p.keyboard.press('KeyE')
  p.wait_for_function('()=>!!ALLY_ROOM_QA.graph()')
  p.wait_for_timeout(350)
 def act(obj):
  p.locator('#aq17-objects').click()
  p.locator(f'[data-aq17-object="{obj}"]').click()
  p.wait_for_function('()=>!ALLY_ROOM_QA.state()?.moving')
  p.wait_for_timeout(150)
 enter('w02-01')
 prior=p.evaluate('ALLY_STAGE21_FIX_QA.returnPosition()')
 assert p.evaluate('ALLY_STAGE21_FIX_QA.nearExit()')
 assert 'LEAVE' in p.locator('#aq-room-action').inner_text()
 p.screenshot(path=str(Q/'room-entry-exit-tip.png'))
 p.keyboard.press('KeyE')
 p.wait_for_function('()=>!ALLY_ROOM_QA.state()')
 st=p.evaluate('ALLY_DEBUG.getState()')
 assert abs(st['x']-prior['x'])<3,(st,prior)
 assert abs(st['y']-prior['y'])<10,(st,prior)
 assert st['mode']=='playing'
 results.append('E exits near doorway to exact exterior entry coordinates')
 # Exercise real source-backed investigation with wrong answer and correct evidence.
 for rid in ['recipe-revision','bakery-order','market-stall']:
  enter(rid);act('adult');act('label')
  assert p.locator('#aq-label-detective').is_visible()
  assert p.locator('.kid-body').count()==1
  assert p.locator('[data-answer=candidate]').is_disabled()
  p.screenshot(path=str(Q/(rid+'-front.png')))
  p.locator('[data-side=back]').click()
  c=p.evaluate('ALLY_ROOM_QA.labelCase()');before=p.evaluate('ALLY_ROOM_QA.graph().node')
  for w,h in [(1280,720),(390,844),(320,568),(844,390)]:
   p.set_viewport_size({'width':w,'height':h});p.wait_for_timeout(120)
   foot=p.locator('#aqd-next').bounding_box()
   assert foot['y']>=0 and foot['y']+foot['height']<=h+1,(w,h,foot)
   assert p.locator('.kid-body').evaluate('(e)=>e.scrollWidth<=e.clientWidth+2')
   p.screenshot(path=str(Q/(rid+f'-{w}x{h}.png')))
  p.set_viewport_size({'width':390,'height':844})
  for i,x in enumerate(c['products']):
   if i:p.locator('[data-receipt='+x['id']+']').click();p.locator('[data-side=back]').click()
   wrong=next(k for k in ('candidate','conflict','hold') if k!=x['expected'])
   p.locator('[data-answer='+wrong+']').click()
   assert 'Not quite' in p.locator('#aq-label-detective [role=status]').inner_text()
   assert x['id'] not in p.evaluate('ALLY_ROOM_QA.labelCase().filed')
   for clue in x['clues']:p.locator('[data-clue='+clue+']').click()
   p.locator('[data-answer='+x['expected']+']').click()
   assert x['id'] in p.evaluate('ALLY_ROOM_QA.labelCase().filed')
   assert p.evaluate('ALLY_ROOM_QA.graph().node')==before
  p.locator('#aqd-next').click();p.screenshot(path=str(Q/(rid+'-report.png')));p.locator('#aqd-submit').click()
  assert p.evaluate('ALLY_ROOM_QA.graph().node')!=before
  p.locator('#aq-room-exit').click();p.wait_for_function('()=>!ALLY_ROOM_QA.state()')
  p.set_viewport_size({'width':1280,'height':720})
  results.append(rid+' evidence route, wrong answer, full clue validation, four viewports')
 assert not errors,errors
 b.close()
(Q/'results.json').write_text(json.dumps({'sha256':hashlib.sha256(H.read_bytes()).hexdigest(),'results':results,'errors':errors},indent=2))
print(results,flush=True)
