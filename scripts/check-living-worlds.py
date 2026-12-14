"""Stage 25 full visual / navigation audit of the actual built browser game.

Uses opt-in QA navigation only to reach locations; draws and enters real scenes.
No progress is written to a user's real save or counted as an educational test.
"""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
import os

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
HTML = Path(os.getenv("AQ_STAGE25_HTML", ROOT / "public/index.html")).resolve()
OUT = Path(os.getenv("AQ_STAGE25_OUT", ROOT / "verification/living-worlds")).resolve()
OUT.mkdir(parents=True, exist_ok=True)


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(
    ("127.0.0.1", 0), partial(QuietHandler, directory=str(HTML.parent))
)
Thread(target=server.serve_forever, daemon=True).start()
url = "http://127.0.0.1:%d/%s" % (server.server_port, HTML.name)
screens = []
try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.getenv("AQ_CHROMIUM") or pw.chromium.executable_path,
            args=["--no-sandbox", "--disable-dev-shm-usage"],
        )
        page = browser.new_page(
            viewport={"width": 1280, "height": 720}, device_scale_factor=1
        )
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.add_init_script("window.__ALLY_ENABLE_QA=true")
        page.goto(url, wait_until="load", timeout=90000)
        page.wait_for_function(
            "!document.documentElement.classList.contains('aq-booting')"
        )
        catalog = page.evaluate("""() => ({
          outdoors: ALLY_LIVING_OUTDOOR_QA.catalog(),
          interiors: ALLY_LIVING_ROOMS_QA.catalog(),
          interactions: ALLY_LIVING_ACTIVITY_QA.available()
        })""")
        assert catalog == {
            "outdoors": {"adventures": 300, "compositions": 60},
            "interiors": {"rooms": 306, "families": 36},
            "interactions": 12,
        }, catalog
        page.locator("#home-play").click()
        for index in range(0, 300, 5):
            page.evaluate(
                """i => {
              ALLY_JOURNEY_QA.seedBoundary(i);
              ALLY_DEBUG.startLevel(i);
              ALLY_DEBUG.manual(true);
              ALLY_DEBUG.frame(0);
            }""",
                index,
            )
            page.wait_for_function(
                "document.querySelector('#scene') && !document.querySelector('#scene').classList.contains('hidden')"
            )
            active = page.evaluate("ALLY_LIVING_OUTDOOR_QA.active()")
            assert active["id"] and active["chapter"] == (index % 25) // 5, active
            assert page.evaluate("ALLY_LIVING_OUTDOOR_QA.cache()") <= 2
            if index in [0, 5, 25, 30, 50, 75, 100, 125, 150, 175, 200, 225, 250, 275]:
                path = OUT / ("outdoor-%03d.png" % (index + 1))
                page.screenshot(path=str(path))
                screens.append(
                    {
                        "level": index + 1,
                        "type": "outdoor",
                        "file": path.name,
                        "environment": active["composition"],
                    }
                )
            # Pixel buffer coverage on all five distinct chapter compositions.
            assert page.evaluate("""() => {
              const c=document.querySelector('#scene'),g=c.getContext('2d');
              return [0,Math.floor(c.width/2),c.width-1].every(x =>
                [0,Math.floor(c.height/2),c.height-1].every(y =>
                  g.getImageData(x,y,1,1).data[3]===255));
            }"""), index
        print("PASS 60 chapter compositions and opaque full-frame scenery", flush=True)
        page.evaluate("ALLY_DEBUG.manual(false)")
        # One interior of each of the 36 style families: three per world.
        families = set()
        for wi in range(12):
            for variant in range(3):
                index = [5, 6, 7][variant] if wi == 0 else wi * 25 + variant
                page.evaluate(
                    "i => {ALLY_JOURNEY_QA.seedBoundary(i);ALLY_DEBUG.startLevel(i);ALLY_DEBUG.manual(false)}",
                    index,
                )
                # A real door, not a drawing-only room shortcut.
                task = page.evaluate("""() => {
                  const t=ALLY_DEBUG.getWorld().tasks.find(q=>q.kind==='choice' && q.id!==undefined);
                  return t && ({id:t.id,x:t.x});
                }""")
                assert task, (wi, variant)
                page.evaluate(
                    """id=>{const w=ALLY_DEBUG.getWorld(),door=w.tasks.find(q=>q.id===id);for(const q of w.tasks)if(q.x<door.x)w.state.done.add(q.id);ALLY_DEBUG.forcePosition(door.x-52,567);ALLY_DEBUG.frame(0)}""",
                    task["id"],
                )
                page.wait_for_function(
                    "() => document.querySelector('#hud-prompt').textContent.includes('Enter')",
                    timeout=15000,
                )
                page.keyboard.press("KeyE")
                page.wait_for_function(
                    "() => ALLY_DEBUG.getState().mode==='room' && !ALLY_STAGE22_QA.input().busy",
                    timeout=15000,
                )
                design = page.evaluate("ALLY_LIVING_ROOMS_QA.current()")
                assert design and design["id"] == task["id"], (design, task)
                families.add(design["family"])
                page.wait_for_function("ALLY_LIVING_ROOMS_QA.floorClear() === true", timeout=15000)
                assert page.evaluate("ALLY_LIVING_ROOMS_QA.cache()") <= 4
                if variant == 0 or wi in (0, 1, 3, 6, 8, 10, 11):
                    path = OUT / ("interior-%02d-%d.png" % (wi + 1, variant))
                    page.screenshot(path=str(path))
                    screens.append(
                        {
                            "world": wi + 1,
                            "type": "interior",
                            "file": path.name,
                            "family": design["family"],
                        }
                    )
                page.locator("#aq-room-exit").click()
                page.wait_for_function(
                    "() => ALLY_DEBUG.getState().mode==='playing' && !ALLY_STAGE22_QA.input().busy",
                    timeout=15000,
                )
            print("PASS world", wi + 1, "real room entry, 3 families", flush=True)
        assert len(families) == 36, (len(families), families)
        assert not errors, errors
        browser.close()
finally:
    server.shutdown()
(OUT / "results.json").write_text(
    json.dumps(
        {"catalog": catalog, "roomFamilies": sorted(families), "screens": screens},
        indent=2,
    )
)
print(
    "PASS 36 real room families, 60 chapter compositions, zero JS exceptions",
    flush=True,
)
