"""Stage 20 offline/browser qualification smoke test.

This is automation, not physical-device, accessibility, educational or medical certification.
Run against the exact locally built Stage 19 standalone. Does not use QA shortcuts.
"""
from __future__ import annotations
import hashlib, json, os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

P=Path(__file__).resolve().parent
HTML=Path(os.getenv("AQ_STAGE19_HTML",str(P.parent/"Ally_Quest_300.html"))).resolve()
OUT=Path(os.getenv("AQ_STAGE20_OUT",str(P/"qa-stage20")))
OUT.mkdir(parents=True,exist_ok=True)
pack=json.loads((P/"ally-quest-300.json").read_text())
results={"artifact_sha256":hashlib.sha256(HTML.read_bytes()).hexdigest(),"browser_checks":[],"failures":[],"limitations":["Headless browser emulation is not physical-device validation","Passing browser smoke tests are not WCAG, medical or educational approval"]}
profiles=[("desktop",1280,720),("phone-portrait",390,844),("small-phone",320,568),("phone-landscape",844,390)]
with sync_playwright() as pw:
 for browser_name in ("chromium","firefox","webkit"):
  engine=getattr(pw,browser_name)
  browser=engine.launch(headless=True)
  try:
   for profile,width,height in profiles:
    ctx=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce",service_workers="block",accept_downloads=True)
    page=ctx.new_page()
    errors=[];requests=[]
    page.on("pageerror",lambda exc:errors.append(str(exc)))
    page.on("request",lambda req:requests.append(req.url) if req.url.startswith(("http://","https://")) else None)
    check={"browser":browser_name,"profile":profile,"viewport":[width,height]}
    try:
     page.goto(HTML.as_uri(),wait_until="load",timeout=60000)
     page.locator("#home-play").wait_for(state="visible",timeout=20000)
     assert page.evaluate('typeof ALLY_DEBUG==="undefined" && typeof ALLY_ROOM_QA==="undefined"'),"production QA hooks exposed"
     assert not errors,errors
     assert not requests,requests
     page.screenshot(path=str(OUT/f"{browser_name}-{profile}-title.png"))
     # Persist preferences using native storage, rather than a mocked storage object.
     key="allyquest.stage20.qualify"
     page.evaluate("key=>localStorage.setItem(key,'persisted')",key)
     page.reload(wait_until="load",timeout=60000)
     assert page.evaluate("key=>localStorage.getItem(key)",key)=="persisted","storage lost across reload"
     assert page.locator("#home-play").is_visible(),"title failed to recover after reload"
     page.locator("#home-play").click(timeout=10000)
     assert not errors,errors
     assert not requests,requests
     page.screenshot(path=str(OUT/f"{browser_name}-{profile}-start.png"))
     assert page.locator("#map").is_visible(), "Play must open world map"
     if profile!="desktop":
      page.locator("#map-settings").click()
      expect(page.locator("#aq23-save-open")).to_be_visible()
      assert page.locator("#overlay .panel").evaluate("(e)=>e.scrollWidth<=e.clientWidth+2"),"settings panel has horizontal overflow"
      page.locator("#aq23-save-open").scroll_into_view_if_needed()
      page.screenshot(path=str(OUT/f"{browser_name}-{profile}-settings.png"))
      page.locator("[data-close]").click()
      assert page.locator("#map").is_visible()
      pin=page.locator("[data-world19=\"welcome\"]")
      pin.scroll_into_view_if_needed()
      # Confirm actual hit testing: no click-through or forced DOM activation.
      assert pin.evaluate("(e)=>{const r=e.getBoundingClientRect();return e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}"),"Welcome Street pin obscured by toolbar"
      page.screenshot(path=str(OUT/f"{browser_name}-{profile}-map-usable.png"))
      pin.click()
      assert page.locator(".map-play:enabled").count()==1
      page.locator(".map-play:enabled").first.click()
      page.locator("#settings-button").click()
      expect(page.locator("#aq23-save-open")).to_be_visible()
      page.locator("[data-close]").click()
      assert page.locator("#hud").is_visible()
     if profile=="desktop":
      # A forged numeric counter must never unlock a world.
      page.evaluate("""()=>localStorage.setItem('allyquest.welcome.five.v1',JSON.stringify({unlocked:301,selected:'ari',completed:{}}))""")
      page.reload(wait_until="load",timeout=60000)
      assert page.evaluate("""()=>JSON.parse(localStorage.getItem('allyquest.welcome.five.v1')).unlocked""")==1,"forged unlock counter bypassed earned progression"
      # Legitimately completed prior-world records migrate and survive reload.
      valid={"unlocked":25,"selected":"ari","totalStars":125,"completed":{level["id"]:{"complete":True,"stars":5} for level in pack["levels"][:25]}}
      valid["completed"][pack["levels"][0]["id"]].update({"bestTime":123.4,"plays":2,"badges":["Star Collector"]})
      page.evaluate("""v=>localStorage.setItem('allyquest.welcome.five.v1',JSON.stringify(v))""",valid)
      page.reload(wait_until="load",timeout=60000)
      assert page.evaluate("""()=>JSON.parse(localStorage.getItem('allyquest.welcome.five.v1')).unlocked""")==26,"earned save migration failed"
      page.locator("#home-play").click(timeout=10000)
      assert page.locator('#map').is_visible(), 'Continue bypassed the world map'
      page.locator('[data-world19="maplewood"]').click()
      page.locator('.map-play:enabled').first.click()
      assert "WORLD 2" in page.locator("#hud-number").inner_text(),"Earned Maplewood progression not available"
      page.screenshot(path=str(OUT/f"{browser_name}-desktop-restore.png"))
      page.locator("#settings-button").click()
      expect(page.locator("#aq23-save-open")).to_be_visible()
      assert page.locator("#overlay .panel").evaluate("(e)=>e.scrollWidth<=e.clientWidth+2"),"desktop settings overflow"
      page.screenshot(path=str(OUT/f"{browser_name}-desktop-settings.png"))
      page.locator("#aq23-save-open").click()
      expect(page.locator("#aq23-import")).to_be_disabled()
      with page.expect_download() as saved:
       page.locator("#aq23-export").click()
      backup=json.loads(Path(saved.value.path()).read_text())
      assert backup["app"]=="AllyQuest" and backup["version"]==1
      assert len(backup["progress"]["completed"])==25,"backup lost completed adventures"
      assert backup["progress"]["completed"][pack["levels"][0]["id"]]["bestTime"]==123.4
      page.locator("#aq23-close").click()
      page.locator("#overlay [data-map]").click()
      page.locator("#aq23-chapter-settings").click()
      page.locator("#aq23-save-open").click()
      page.locator("#aq23-advanced summary").click()
      page.locator("#aq23-backup-text").fill("{}")
      page.locator("#aq23-import").click()
      expect(page.locator("#aq23-save-status")).to_contain_text("not an Ally Quest")
      assert page.evaluate("""()=>JSON.parse(localStorage.getItem('allyquest.welcome.five.v1')).unlocked""")==26
      page.locator("#aq23-file").set_input_files({"name":"restore.json","mimeType":"application/json","buffer":json.dumps(backup).encode()})
      expect(page.locator("#aq23-save-status")).to_contain_text("File ready")
      page.locator("#aq23-import").click()
      expect(page.locator("#aq23-save-status")).to_contain_text("25 adventures restored")
      page.locator("#aq23-close").click()
      assert page.evaluate("""()=>JSON.parse(localStorage.getItem('allyquest.welcome.five.v1')).unlocked""")==26
      assert page.evaluate("""()=>JSON.parse(localStorage.getItem('allyquest.welcome.five.v1')).selected""")=="ari"
      record=page.evaluate("""id=>JSON.parse(localStorage.getItem('allyquest.welcome.five.v1')).completed[id]""",pack["levels"][0]["id"])
      assert record["bestTime"]==123.4 and record["plays"]==2 and record["badges"]==["Star Collector"],"recovery lost earned statistics"
     assert not errors,errors
     assert not requests,requests
     check["status"]="pass"
    except Exception as exc:
     check["status"]="fail";check["error"]=str(exc)
     results["failures"].append(check.copy())
     page.screenshot(path=str(OUT/f"{browser_name}-{profile}-failure.png"))
    finally:
     results["browser_checks"].append(check)
     ctx.close()
  finally:browser.close()
(OUT/"results.json").write_text(json.dumps(results,indent=2))
print(json.dumps({"sha256":results["artifact_sha256"],"passed":sum(x["status"]=="pass" for x in results["browser_checks"]),"total":len(results["browser_checks"]),"failures":results["failures"]},indent=2))
assert not results["failures"],"Stage 20 browser qualification failed"
