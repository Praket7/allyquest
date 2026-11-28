"""Stage 20 offline/browser qualification smoke test.

This is automation, not physical-device, accessibility, educational or medical certification.
Run against the exact locally built Stage 19 standalone. Does not use QA shortcuts.
"""
from __future__ import annotations
import hashlib, json, os
from pathlib import Path
from playwright.sync_api import sync_playwright

P=Path(__file__).resolve().parent
HTML=Path(os.getenv("AQ_STAGE19_HTML",str(P.parent/"Ally_Quest_300.html"))).resolve()
OUT=Path(os.getenv("AQ_STAGE20_OUT",str(P/"qa-stage20")))
OUT.mkdir(parents=True,exist_ok=True)
results={"artifact_sha256":hashlib.sha256(HTML.read_bytes()).hexdigest(),"browser_checks":[],"failures":[],"limitations":["Headless browser emulation is not physical-device validation","Passing browser smoke tests are not WCAG, medical or educational approval"]}
profiles=[("desktop",1280,720),("phone-portrait",390,844),("small-phone",320,568),("phone-landscape",844,390)]
with sync_playwright() as pw:
 for browser_name in ("chromium","firefox","webkit"):
  engine=getattr(pw,browser_name)
  browser=engine.launch(headless=True)
  try:
   for profile,width,height in profiles:
    ctx=browser.new_context(viewport={"width":width,"height":height},reduced_motion="reduce",service_workers="block")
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
