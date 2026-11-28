"""Mobile and landscape verification of actual walkable interior entry.
Only the initial save boundary is seeded via opt-in QA; hero movement, talk,
door use, canvas layout and hit regions remain the production implementation.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json,hashlib
P=Path(__file__).resolve().parent
HTML=Path(os.getenv('AQ_STAGE19_HTML',str(P.parent/'Ally_Quest_300.html')))
PACK=json.loads((P/'ally-quest-300.json').read_text())
OUT=P/'qa-stage20'/'mobile-rooms';OUT.mkdir(parents=True,exist_ok=True)
results=[]
profiles=[('phone-small',320,568),('phone',390,844),('landscape',844,390)]
representative=[25,75,100,175,250] # school, bakery, sports, station, fair
with sync_playwright() as pw:
 b=pw.chromium.launch(headless=True)
 for profile,width,height in profiles:
  for index in representative:
   page=b.new_page(viewport={'width':width,'height':height},device_scale_factor=1,reduced_motion='reduce')
   page.set_default_timeout(16000)
   errors=[]
   page.on('pageerror',lambda e:errors.append(str(e)))
   info={'profile':profile,'viewport':[width,height],'level':index+1,'room':PACK['levels'][index]['id']}
   try:
    page.add_init_script("window.__ALLY_ENABLE_QA=true;")
    page.goto(HTML.resolve().as_uri(),wait_until='load',timeout=60000)
    page.evaluate('i=>ALLY_JOURNEY_QA.seedBoundary(i)',index)
    page.evaluate('i=>ALLY_DEBUG.startLevel(i)',index)
    page.wait_for_timeout(130)
    lev=PACK['levels'][index]
    def walk(x):
     page.evaluate('ALLY_DEBUG.manual(true)')
     try:
      for _ in range(460):
       s=page.evaluate('ALLY_DEBUG.getState()')
       if abs(s['x']-x)<25 or s['paused']:break
       page.evaluate('right=>ALLY_DEBUG.tick(.09,{right,left:!right})',s['x']<x)
      else:raise AssertionError('Walk exceeded 460 real physics ticks')
     finally:page.evaluate('ALLY_DEBUG.manual(false)')
    walk(lev['tasks'][0]['x']-25)
    page.keyboard.press('KeyE')
    for _ in range(9):
     if not page.evaluate('ALLY_DEBUG.getState().dialog'):break
     page.locator('#comic-actions button').first.click()
    assert page.evaluate('id=>ALLY_DEBUG.getWorld().state.done.has(id)',lev['tasks'][0]['id'])
    walk(lev['tasks'][1]['x']-20)
    page.keyboard.press('KeyE')
    page.wait_for_function('()=>!!ALLY_ROOM_QA.graph()',timeout=16000)
    page.wait_for_timeout(160)
    assert page.evaluate('ALLY_STAGE20_VENUE_QA.active()'),'No venue environment loaded'
    assert page.evaluate('ALLY_ROOM_QA.spatial().valid'),'Character inside wall geometry'
    assert page.evaluate('ALLY_ROOM_QA.architecture().fixtureCount')>0,'Missing physical fixtures'
    dims=page.evaluate("""()=>{const canvas=document.querySelector('#aq-room-canvas').getBoundingClientRect(),goal=document.querySelector('.aq-room-goal').getBoundingClientRect(),btn=document.querySelector('#aq-room-action').getBoundingClientRect();return{canvas:[canvas.width,canvas.height],goal:[goal.left,goal.top,goal.right,goal.bottom],button:[btn.left,btn.top,btn.right,btn.bottom]}}""")
    assert abs(dims['canvas'][0]-width)<=2 and abs(dims['canvas'][1]-height)<=2,('Canvas not full-screen',dims)
    assert 0<=dims['goal'][0]<dims['goal'][2]<=width+2 and 0<=dims['goal'][1]<dims['goal'][3]<=height+2,('Goal clipped',dims)
    assert 0<=dims['button'][0]<dims['button'][2]<=width+2 and 0<=dims['button'][1]<dims['button'][3]<=height+2,('Action button clipped',dims)
    assert not errors,errors
    page.screenshot(path=str(OUT/f'{profile}-world-{(index//25)+1:02}.png'))
    info.update(status='pass',geometry=dims)
   except Exception as exc:
    info.update(status='fail',error=str(exc),page_errors=errors)
    page.screenshot(path=str(OUT/f'{profile}-world-{(index//25)+1:02}-FAILED.png'))
   finally:
    results.append(info);page.close()
 b.close()
report={'artifact_sha256':hashlib.sha256(HTML.read_bytes()).hexdigest(),'checks':results,'passed':sum(r['status']=='pass' for r in results),'total':len(results)}
(OUT/'results.json').write_text(json.dumps(report,indent=2))
print(json.dumps({'passed':report['passed'],'total':report['total'],'failures':[r for r in results if r['status']=='fail']},indent=2))
assert report['passed']==report['total'],'Mobile room verification failed'
