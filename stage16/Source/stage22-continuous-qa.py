"""Stage 22A continuous native session: actual menu, keyboard movement,
same room graph after leave/reentry, cancellation and actual earned Next.
QA flag permits read-only navigation observations; seed prior 25 records
once to isolate Maplewood, not the adventures under test.
"""
import importlib.util,os,json,hashlib
from pathlib import Path
from playwright.sync_api import sync_playwright
P=Path(__file__).resolve().parent
os.environ['AQ_STAGE19_QA']=str(P/'qa-stage22')
os.environ['AQ_CAPTURE']='1'
spec=importlib.util.spec_from_file_location('route',P/'stage19-playthrough.py')
route=importlib.util.module_from_spec(spec);spec.loader.exec_module(route)
H=route.H.resolve();Q=route.Q;pack=route.PACK
results=[];errors=[]
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.getenv('AQ_CHROMIUM','/usr/bin/chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce')
 p.add_init_script('window.__ALLY_ENABLE_QA=true')
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(H.as_uri(),wait_until='load',timeout=60000)
 p.locator('#home-play').wait_for(state='visible')
 assert 'Play' in p.locator('#home-play').inner_text()
 p.evaluate('document.activeElement.blur()')
 p.keyboard.press('Enter')
 assert p.locator('#map').is_visible()
 assert p.locator('[data-world19]').count()==12
 p.screenshot(path=str(Q/'keyboard-world-map.png'))
 # Fixture of legitimate prior completions; exactly once for this session.
 p.evaluate('ALLY_JOURNEY_QA.seedBoundary(25)')
 p.evaluate("""()=>localStorage.setItem('allyquest.five.preferences.v1',JSON.stringify({mute:true,reducedMotion:true}))""")
 p.reload(wait_until='load',timeout=60000)
 p.locator('#home-play').wait_for(state='visible')
 assert 'Continue' in p.locator('#home-play').inner_text()
 p.locator('#home-play').click()
 p.locator('[data-world19="maplewood"]').click()
 p.locator('.map-play:enabled').first.click()
 for idx in range(25,28):
  r=route.run((idx,'access'),shared=(b,p));results.append(r)
  assert r['passed'] and not r['errors'],r
  record=p.evaluate("""id=>JSON.parse(localStorage.getItem('allyquest.welcome.five.v1')).completed[id]""",pack['levels'][idx]['id'])
  assert record['complete'] is True
  if idx<27:
   p.locator('[data-end-next]').click()
   assert p.evaluate('ALLY_DEBUG.getState().level')==idx+1
 p.reload(wait_until='load',timeout=60000)
 p.locator('#home-play').wait_for(state='visible')
 save=p.evaluate("""()=>JSON.parse(localStorage.getItem('allyquest.welcome.five.v1'))""")
 assert save['unlocked']==29 and len(save['completed'])==28,(save['unlocked'],len(save['completed']))
 # Damaged optional stats must not destroy a genuine completion or break menus.
 p.evaluate("""id=>{let k='allyquest.welcome.five.v1',s=JSON.parse(localStorage.getItem(k));s.completed[id].badges=7;s.completed[id].bestTime='bad';localStorage.setItem(k,JSON.stringify(s))}""",pack['levels'][25]['id'])
 p.reload(wait_until='load',timeout=60000);p.locator('#home-play').wait_for(state='visible')
 repaired=p.evaluate("""id=>JSON.parse(localStorage.getItem('allyquest.welcome.five.v1')).completed[id]""",pack['levels'][25]['id'])
 assert repaired['complete'] is True and 'badges' not in repaired and 'bestTime' not in repaired
 p.locator('#home-play').click();p.locator('[data-world19="maplewood"]').click()
 assert p.locator('.map-play:enabled').count()==4
 p.screenshot(path=str(Q/'earned-next-after-reload.png'))
 assert not errors,errors
 b.close()
(Q/'continuous-results.json').write_text(json.dumps({'sha256':hashlib.sha256(H.read_bytes()).hexdigest(),'results':results,'native_reload':True,'errors':errors},indent=2))
print('PASS: three consecutive earned adventures, native reload, cancel/reenter, keyboard map, modal isolation and malformed metadata recovery',flush=True)
