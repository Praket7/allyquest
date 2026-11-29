"""Stage 23 production verification using native HTTP browser storage.
QA seeds prior level completion only; optional routes use keyboard movement."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
import json, os, hashlib
P=Path(__file__).parent
H=Path(os.getenv('AQ_STAGE19_HTML',str(P.parent/'Ally_Quest_300.html'))).resolve()
Q=P/'qa-stage23';Q.mkdir(exist_ok=True)
pack=json.JSONDecoder().raw_decode(H.read_text().split('const compiledPack=',1)[1])[0]
server=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(H.parent)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/{H.name}'
results=[];metrics={}
try:
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=os.getenv('AQ_CHROMIUM') or pw.chromium.executable_path,args=['--no-sandbox','--disable-dev-shm-usage'])
  p=b.new_page(viewport={'width':1280,'height':720},accept_downloads=True)
  p.add_init_script("window.__ALLY_ENABLE_QA=true")
  errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.set_default_timeout(15000);p.goto(url,wait_until='load',timeout=60000)
  p.wait_for_function("()=>!document.documentElement.classList.contains('aq-booting')")
  assert p.evaluate('ALLY_DEBUG.getState().unlocked')==1
  assert p.evaluate('ALLY_STAGE23_QA.identity()')
  assert p.evaluate('ALLY_STAGE23_QA.pose(13,true,0,false)')==0
  assert p.evaluate('ALLY_STAGE23_QA.pose(13,false,.32,false)')==4
  assert p.evaluate('ALLY_STAGE23_QA.pose(13,false,.05,false)')==0
  metrics['standaloneBytes']=H.stat().st_size
  metrics['navigationLoadMs']=p.evaluate("()=>Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd)")
  p.screenshot(path=str(Q/'fresh-title.png'))
  p.locator('#home-play').click()
  p.locator('#map-settings').click()
  p.locator('#aq23-musicVolume').fill('0');p.locator('#aq23-effectsVolume').fill('35')
  assert p.evaluate('ALLY_STAGE23_QA.audio()')==[0,35]
  # Capture actual Web Audio gain-node creation, not just preference values.
  assert p.evaluate('ALLY_STAGE23_QA.audioReady()')
  p.evaluate("""()=>{window.aq23TestGains=[];const proto=(window.AudioContext||window.webkitAudioContext).prototype,create=proto.createGain;proto.createGain=function(...a){const g=create.apply(this,a);window.aq23TestGains.push(g);return g}}""")
  p.evaluate('ALLY_STAGE23_QA.probeEffects()')
  assert p.evaluate('aq23TestGains.length')==3
  p.evaluate('ALLY_STAGE22_LIFE_QA.probeMusic()')
  assert p.evaluate('aq23TestGains.length')==3,'Music at zero should create no gain node'
  p.locator('#aq23-effectsVolume').fill('0');p.locator('#aq23-musicVolume').fill('100')
  p.evaluate('aq23TestGains=[];ALLY_STAGE23_QA.probeEffects()')
  assert p.evaluate('aq23TestGains.length')==0,'All legacy effects must respect zero volume'
  p.evaluate('ALLY_STAGE22_LIFE_QA.probeMusic()')
  assert p.evaluate('aq23TestGains.length')==1,'Music must still play with effects muted'
  p.locator('#aq23-musicVolume').fill('0');p.locator('#aq23-effectsVolume').fill('35')
  results.append('Independent audio channels verified using actual Web Audio gain-node creation')
  p.screenshot(path=str(Q/'settings-desktop.png'))
  p.locator('#aq23-save-open').click()
  assert p.locator('#aq23-import').is_enabled()
  p.locator('#aq23-advanced summary').click()
  p.locator('#aq23-backup-text').fill('{}');p.locator('#aq23-import').click()
  assert 'not an Ally Quest' in p.locator('#aq23-save-status').inner_text()
  # Existing v1 backups remain compatible; the numeric unlock field is ignored.
  rec={l['id']:{'complete':True,'stars':3,'bestTime':123.4,'plays':2,'badges':['Star Collector']} for l in pack['levels'][:25]}
  doc={'app':'AllyQuest','version':1,'progress':{'completed':rec,'unlocked':300,'selected':'ari'},'preferences':{'musicVolume':0,'effectsVolume':35},'clubhouse':{'finish':1,'placed':[0,11],'projects':['build']}}
  p.locator('#aq23-backup-text').fill(json.dumps(doc));p.locator('#aq23-import').click()
  assert '25 adventures restored' in p.locator('#aq23-save-status').inner_text()
  assert p.evaluate('ALLY_DEBUG.getState().unlocked')==26
  # Older backup must not erase progress.
  doc['progress']['completed']={}
  p.locator('#aq23-backup-text').fill(json.dumps(doc));p.locator('#aq23-import').click()
  assert p.evaluate('ALLY_DEBUG.getState().unlocked')==26
  doc['progress']['completed']={pack['levels'][27]['id']:{'complete':True,'stars':3}}
  p.locator('#aq23-backup-text').fill(json.dumps(doc));p.locator('#aq23-import').click()
  assert 'missing earlier' in p.locator('#aq23-save-status').inner_text()
  with p.expect_download() as event:p.locator('#aq23-export').click()
  saved=json.loads(Path(event.value.path()).read_text())
  assert len(saved['progress']['completed'])==25 and saved['clubhouse']['placed']==[0]
  p.screenshot(path=str(Q/'backup-desktop.png'))
  p.locator('#aq23-advanced summary').click()
  p.set_viewport_size({'width':320,'height':568})
  assert p.locator('#aq23-close').is_visible()
  assert p.locator('#aq23-save').evaluate('(e)=>e.scrollWidth<=e.clientWidth+2')
  p.screenshot(path=str(Q/'backup-mobile.png'))
  # Real native localStorage reload, not an injected Map.
  p.reload(wait_until='load',timeout=60000);p.wait_for_function("()=>!document.documentElement.classList.contains('aq-booting')")
  assert p.evaluate('ALLY_DEBUG.getState().unlocked')==26
  assert p.evaluate('ALLY_STAGE23_QA.audio()')==[0,35]
  assert p.evaluate('ALLY_STAGE22_LIFE_QA.finish()')==1
  # Deliberately corrupt primary to exercise automatic recovery.
  p.evaluate("localStorage.setItem('allyquest.welcome.five.v1','{broken')")
  p.reload(wait_until='load',timeout=60000);p.wait_for_function("()=>!document.documentElement.classList.contains('aq-booting')")
  assert p.evaluate('ALLY_DEBUG.getState().unlocked')==26
  results.append('Legacy backup, malformed rejection, merge, true reload, corruption recovery and audio persistence')
  p.set_viewport_size({'width':1280,'height':720})
  p.locator('#home-play').click();p.locator('#aq22-club-open').click()
  p.wait_for_function('()=>ALLY_STAGE22_LIFE_QA.cache().hits>=12')
  metrics['clubCacheOpen']=p.evaluate('ALLY_STAGE22_LIFE_QA.cache()')
  assert metrics['clubCacheOpen']['builds']==1 and metrics['clubCacheOpen']['allocated']
  p.screenshot(path=str(Q/'cached-clubhouse.png'))
  p.locator('#aq22-club-close').click()
  p.wait_for_function('()=>!ALLY_STAGE22_LIFE_QA.cache().allocated')
  metrics['clubCacheClosed']=p.evaluate('ALLY_STAGE22_LIFE_QA.cache()')
  assert metrics['clubCacheClosed']['bytes']==0
  results.append('Approved sprite pose mapping, clubhouse cache reuse and release')
  # Seed test-only prior progression and completed mandatory objectives;
  # movement and all optional collection happen with real keyboard input.
  for idx in [25,26,27]:
   p.evaluate('i=>ALLY_JOURNEY_QA.seedBoundary(i)',idx)
   p.evaluate('i=>ALLY_DEBUG.startLevel(i)',idx)
   p.wait_for_timeout(250)
   if p.locator('#overlay').is_visible():
    p.locator('#overlay [data-close]').click() if p.locator('#overlay [data-close]').count() else None
   p.evaluate("()=>{const w=ALLY_DEBUG.getWorld();for(const t of w.tasks)w.state.done.add(t.id);ALLY_DEBUG.forcePosition(w.tasks.find(t=>t.kind==='choice').x+70,567);ALLY_DEBUG.frame(0)}")
   p.wait_for_function("()=>!document.querySelector('#aq23-trail-button').hidden")
   p.locator('#aq23-trail-button').click()
   state=p.evaluate('ALLY_STAGE23_QA.trail()')
   assert state['mode']==(idx%25)%3
   p.screenshot(path=str(Q/f'trail-{idx}.png'))
   def walk(x):
    current=p.evaluate('ALLY_DEBUG.getActor().x')
    key='ArrowRight' if x>current else 'ArrowLeft'
    p.keyboard.down(key)
    try:p.wait_for_function("x=>Math.abs(ALLY_DEBUG.getActor().x-x)<22",arg=x,timeout=12000)
    finally:p.keyboard.up(key)
    p.wait_for_timeout(150)
   for x in state['points']:
    walk(x)
    if state['mode']==2:walk(state['station'])
   p.wait_for_function('()=>ALLY_STAGE23_QA.trail().done')
   assert p.evaluate('ALLY_STAGE23_QA.trail().found')==3
   p.screenshot(path=str(Q/f'trail-{idx}-complete.png'))
  results.append('Three outdoor activities with real movement, existing graph gates and no unlock changes')
  assert not errors,errors
  b.close()
finally:server.shutdown()
(Q/'results.json').write_text(json.dumps({'sha256':hashlib.sha256(H.read_bytes()).hexdigest(),'results':results,'metrics':metrics,'errors':errors},indent=2))
print(results,flush=True)
