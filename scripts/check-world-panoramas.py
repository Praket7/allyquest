"""Audit the actual canvas panorama draw: one image, positive transform,
bounded aspect-correct crop, full scenery coverage, no camera mutation."""
from pathlib import Path
import hashlib, json, os
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
HTML = Path(os.getenv("AQ_PANORAMA_HTML", ROOT / "public/index.html")).resolve()
OUT = Path(os.getenv("AQ_PANORAMA_OUT", ROOT / "verification/world-panoramas"))
OUT.mkdir(parents=True, exist_ok=True)
MANIFEST = json.loads((ROOT / "stage16/Source/world-panoramas/manifest.json").read_text())
assert len(MANIFEST) == len({x["sha256"] for x in MANIFEST.values()}) == 11
for entry in MANIFEST.values():
    assert hashlib.sha256((ROOT / "stage16/Source/world-panoramas" / entry["file"]).read_bytes()).hexdigest() == entry["sha256"]

profiles = [(1280, 720), (390, 844), (2560, 720), (320, 1600)]
records = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.getenv("AQ_CHROMIUM") or pw.chromium.executable_path,
        args=["--no-sandbox", "--disable-dev-shm-usage"])
    page = browser.new_page(viewport={"width":1280,"height":720},device_scale_factor=1)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.add_init_script("window.__ALLY_ENABLE_QA=true")
    page.goto(HTML.as_uri(), wait_until="load", timeout=90000)
    page.wait_for_function("!document.documentElement.classList.contains('aq-booting')")
    page.wait_for_function("Object.keys(ALLY_ILLUSTRATIONS).filter(k=>k.startsWith('w19-bg-')).every(k=>ALLY_ILLUSTRATIONS[k].complete&&ALLY_ILLUSTRATIONS[k].naturalWidth>0)")
    page.locator("#home-play").click()
    page.evaluate("""()=>{
      const ctx=document.querySelector('#scene').getContext('2d'), original=ctx.drawImage;
      const images=new Map(Object.entries(ALLY_ILLUSTRATIONS).filter(([k])=>k.startsWith('w19-bg-')).map(([k,v])=>[v,k]));
      window.panoramaDraws=[];
      ctx.drawImage=function(im,...a){
        if(images.has(im)){
          const m=this.getTransform();
          window.panoramaDraws.push({asset:images.get(im),args:a,scaleX:m.a,scaleY:m.d,det:m.a*m.d-m.b*m.c});
        }
        return original.call(this,im,...a);
      };
    }""")
    for width,height in profiles:
        page.set_viewport_size({"width":width,"height":height})
        for index in range(25,300,25):
            page.evaluate("""i=>{
              ALLY_JOURNEY_QA.seedBoundary(i);ALLY_DEBUG.startLevel(i);
              ALLY_DEBUG.manual(true);
              ALLY_DEBUG.frame(0);
            }""",index)
            # Test the production crop for every chapter and both finite ends.
            edge=page.evaluate("""()=>{
              const r=ALLY_PANORAMA_QA.last(),v=ALLY_DEBUG.getView();
              const [iw,ih]=r.source,[,,vw,vh]=r.destination;
              const cases=[];
              for(let c=0;c<5;c++)for(let p of [0,.5,1]) {
                const q=ALLY_PANORAMA_QA.crop(iw,ih,vw,vh,p,c,4);
                cases.push({ok:q.sx>=-1e-6&&q.sy>=-1e-6&&q.sx+q.sw<=iw+1e-6&&q.sy+q.sh<=ih+1e-6&&Math.abs(q.sw/q.sh-vw/vh)<1e-7,position:q.position});
              }
              return cases;
            }""")
            assert all(q["ok"] for q in edge), (index,width,height,edge)
            for frac in [0,.5,.85]:
                actual=page.evaluate("""f=>{
                  const w=ALLY_DEBUG.getWorld();
                  for(const t of w.tasks)w.state.done.add(t.id);
                  ALLY_DEBUG.forcePosition(Math.max(95,Math.min(w.width-480,w.width*f)),567);
                  // Use the real draw camera; do not change the renderer transform.
                  for(let n=0;n<6;n++)ALLY_DEBUG.frame(.12);
                  window.panoramaDraws=[];
                  ALLY_DEBUG.frame(0);
                  return {draws:window.panoramaDraws,info:ALLY_PANORAMA_QA.last(),view:ALLY_DEBUG.getView(),mode:ALLY_DEBUG.getState().mode};
                }""",frac)
                info=actual["info"]
                assert actual["mode"]=="playing" and info, (index,frac,actual)
                assert len(actual["draws"])==1,(index,width,height,actual)
                draw=actual["draws"][0]
                assert draw["asset"]==info["asset"] and draw["det"]>0 and draw["scaleX"]>0 and draw["scaleY"]>0,(index,actual)
                assert len(draw["args"])==8 and all(abs(a-b)<1e-7 for a,b in zip(draw["args"],info["crop"]+info["destination"])),actual
                iw,ih=info["source"];sx,sy,sw,sh=info["crop"];x,y,vw,vh=info["destination"]
                assert sx>=-1e-6 and sy>=-1e-6 and sx+sw<=iw+1e-6 and sy+sh<=ih+1e-6,info
                assert abs(sw/sh-vw/vh)<1e-7 and abs(x)<1e-6 and abs(y+actual["view"]["verticalPad"])<1e-6,info
                assert abs(y+vh-567)<1e-6 and abs(vw-actual["view"]["cw"])<1e-6,info
                assert info["camera"]==actual["view"]["cam"],actual
                records.append({"world":index//25+1,"viewport":[width,height],"fraction":frac,**info})
                if width==1280 and frac in [0,.85]:
                    page.screenshot(path=str(OUT/f"world-{index//25+1:02}-{int(frac*100):02}.png"))
                if width==390 and frac==0 and index in [25,100,125,175,275]:
                    page.screenshot(path=str(OUT/f"portrait-{index//25+1:02}.png"))
            print(f"PASS world {index//25+1} {width}x{height}: three real frames, 15 bounded crop cases",flush=True)
    assert len(records)==132 and not errors,(len(records),errors)
    assert {r["asset"] for r in records}==set(MANIFEST)
    browser.close()
(OUT/"results.json").write_text(json.dumps({"build_sha256":hashlib.sha256(HTML.read_bytes()).hexdigest(),"frames":len(records),"records":records,"errors":errors},indent=2))
print("PASS 132 real canvas frames; 660 finite crop cases; 11 distinct world assets; zero mirror transforms or repeated draws",flush=True)
