"""Check that both title-art screens use one proportional, shared background."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import base64
import hashlib
import json
import os
import re
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
HTML = Path(os.environ.get("AQ_TITLE_HTML", str(ROOT / "public/index.html"))).resolve()
OUT = Path(os.environ.get("AQ_TITLE_OUT", str(ROOT / "verification/unified-title")))
OUT.mkdir(parents=True, exist_ok=True)
EXPECTED = "a6e0ec80b9a5103eadb6f8989702d410bae0ee990091bd5a2cdc0a6789b2e033"
server = ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(HTML.parent)))
Thread(target=server.serve_forever, daemon=True).start()
url = os.environ.get("AQ_TITLE_URL", f"http://127.0.0.1:{server.server_port}/{HTML.name}")
results = []
try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("AQ_CHROMIUM") or pw.chromium.executable_path, args=["--no-sandbox"])
        for width, height in [(1440, 810), (1280, 720), (390, 844), (844, 390), (1024, 1366), (320, 568)]:
            page = browser.new_page(viewport={"width": width, "height": height}, has_touch=width <= 1024)
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.goto(url, wait_until="load", timeout=60000)
            page.wait_for_function("!document.documentElement.classList.contains('aq-booting')")
            def check(selector, name):
                locator = page.locator(selector)
                locator.wait_for(state="visible")
                style = locator.evaluate("""e => {const s=getComputedStyle(e), r=e.getBoundingClientRect(); return {image:s.backgroundImage,size:s.backgroundSize,x:r.x,y:r.y,width:r.width,height:r.height,after:getComputedStyle(e,'::after').display}}""")
                images = re.findall(r'url\("?(data:image/webp;base64,[A-Za-z0-9+/=]+)"?\)', style.pop("image"))
                assert len(images) == 1, (name, len(images), style)
                digest = hashlib.sha256(base64.b64decode(images[0].split(",", 1)[1])).hexdigest()
                assert digest == EXPECTED, (name, digest)
                assert "cover" in style["size"], (name, style)
                assert abs(style["x"]) < 2 and abs(style["y"]) < 2 and abs(style["width"]-width) < 2 and abs(style["height"]-height) < 2, (name, style)
                page.wait_for_timeout(350)
                page.screenshot(path=str(OUT / f"{name}-{width}x{height}.png"), animations="disabled")
                results.append({"screen": name, "viewport": [width, height], "art": digest, **style})
            page.wait_for_timeout(500)
            check("#home-stage .cin-home-art", "title")
            buttons = page.locator("#home .cin-home-menu .home-hotspot")
            assert buttons.count() >= 4
            for button in buttons.all():
                assert button.is_visible()
                box = button.bounding_box()
                assert box and box["x"] >= -1 and box["y"] >= -1 and box["x"]+box["width"] <= width+1 and box["y"]+box["height"] <= height+1, (width,height,button.inner_text(),box)
            page.locator("#home-play").click()
            page.locator("[data-world19=welcome]").click()
            check("#map .aqj-adventure.cin-welcome", "welcome-street")
            assert page.locator(".map-play:enabled").count() == 1
            assert not errors, errors
            page.close()
            print("PASS", width, height, "title and Welcome Street", flush=True)
        browser.close()
finally:
    server.shutdown()
(OUT / "results.json").write_text(json.dumps(results, indent=2))
print(f"{len(results)} screen checks passed")
