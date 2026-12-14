"""Play every new activity through the real room graph's physical-action gate.

Test setup moves a room to the reviewed practice step. It does not approve an
allergy or complete the final staff consultation, and is never exposed normally.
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
OUT = Path(
    os.getenv("AQ_ACTIVITY_OUT", ROOT / "verification/living-activities")
).resolve()
OUT.mkdir(exist_ok=True, parents=True)


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = ThreadingHTTPServer(
    ("127.0.0.1", 0), partial(Quiet, directory=str(HTML.parent))
)
Thread(target=server.serve_forever, daemon=True).start()
errors = []
results = []
try:
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.getenv("AQ_CHROMIUM") or pw.chromium.executable_path,
            args=["--no-sandbox", "--disable-dev-shm-usage"],
        )
        page = browser.new_page(
            viewport={"width": 1280, "height": 720}, device_scale_factor=1
        )
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.add_init_script("window.__ALLY_ENABLE_QA=true")
        page.goto(
            f"http://127.0.0.1:{server.server_port}/{HTML.name}",
            wait_until="load",
            timeout=90000,
        )
        page.wait_for_function(
            "!document.documentElement.classList.contains('aq-booting')"
        )
        page.locator("#home-play").click()
        for wi in range(1, 12):
            index = wi * 25 + 1
            page.evaluate(
                """i=>{ALLY_JOURNEY_QA.seedBoundary(i);ALLY_DEBUG.startLevel(i);ALLY_DEBUG.manual(false)}""",
                index,
            )
            task = page.evaluate("""() => {
              const t=ALLY_DEBUG.getWorld().tasks.find(q=>q.kind==='choice');
              return t&&{id:t.id,x:t.x}
            }""")
            assert task, (wi, index)
            page.evaluate(
                """id=>{
              const w=ALLY_DEBUG.getWorld(),t=w.tasks.find(q=>q.id===id);
              for(const q of w.tasks)if(q.x<t.x)w.state.done.add(q.id);
              ALLY_DEBUG.forcePosition(t.x-52,567);
              ALLY_DEBUG.frame(0);
            }""",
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
            assert page.evaluate("ALLY_LIVING_ACTIVITY_QA.openReviewedPractice()"), (
                wi,
                task,
            )
            assert page.evaluate("ALLY_LIVING_ACTIVITY_QA.node()") == "remaster-action"
            mode = page.evaluate("ALLY_LIVING_ACTIVITY_QA.current().mode")
            if wi == 1:
                # The modal must keep the physical scene and action visible on
                # real phone/tablet viewports, including short landscape.
                for width, height in [(390, 844), (844, 390), (320, 568), (1024, 1366)]:
                    page.set_viewport_size({"width": width, "height": height})
                    dialog_box = page.locator("#aq25-practice").bounding_box()
                    action_box = page.locator("#aq25-action").bounding_box()
                    scene_box = page.locator("#aq25-scene").bounding_box()
                    assert dialog_box and action_box and scene_box
                    assert (
                        0 <= action_box["x"]
                        and action_box["x"] + action_box["width"] <= width + 1
                    ), (width, height, action_box)
                    assert (
                        0 <= action_box["y"]
                        and action_box["y"] + action_box["height"] <= height + 1
                    ), (width, height, action_box)
                    assert (
                        action_box["y"] + action_box["height"]
                        <= dialog_box["y"] + dialog_box["height"] + 1
                    ), (width, height, action_box, dialog_box)
                    assert (
                        abs(scene_box["width"] / scene_box["height"] - (18 / 7)) < 0.05
                    ), (width, height, scene_box)
                    page.screenshot(
                        path=str(OUT / f"practice-responsive-{width}x{height}.png")
                    )
                page.set_viewport_size({"width": 1280, "height": 720})
            if wi in (2, 4, 6, 8, 10, 11):
                page.screenshot(path=str(OUT / f"practice-world-{wi + 1}.png"))
            # First interaction uses actual pointer geometry. Steps 2/3 use
            # the equivalent accessible button route.
            canvas = page.locator("#aq25-scene")
            box = canvas.bounding_box()
            assert box, (wi, mode)

            def pointer(x, y):
                return (
                    box["x"] + x * box["width"] / 720,
                    box["y"] + y * box["height"] / 280,
                )

            x, y = pointer(94, 183)
            page.mouse.move(x, y)
            page.mouse.down()
            if mode not in ("tap", "turn"):
                x, y = pointer(510, 190)
                page.mouse.move(x, y, steps=8)
            page.mouse.up()
            page.wait_for_function(
                "()=>ALLY_LIVING_ACTIVITY_QA.current() && ALLY_LIVING_ACTIVITY_QA.current().step===1",
                timeout=9000,
            )
            for step in (1, 2):
                assert page.locator("#aq25-action").is_visible()
                page.locator("#aq25-action").click()
            page.wait_for_function(
                "()=>!ALLY_LIVING_ACTIVITY_QA.active()", timeout=15000
            )
            node = page.evaluate("ALLY_LIVING_ACTIVITY_QA.node()")
            assert node == "remaster-review", (wi, mode, node)
            assert not page.evaluate("ALLY_ROOM_QA.graph().complete"), (wi, node)
            results.append(
                {
                    "world": wi + 1,
                    "mode": mode,
                    "nodeAfterPractice": node,
                    "adultReviewRequired": True,
                }
            )
            page.locator("#aq-room-exit").click()
            page.wait_for_function(
                "()=>ALLY_DEBUG.getState().mode==='playing'&&!ALLY_STAGE22_QA.input().busy"
            )
            print("PASS world", wi + 1, mode, "adult review still required", flush=True)
        assert not errors, errors
        browser.close()
finally:
    server.shutdown()
(OUT / "results.json").write_text(json.dumps({"activities": results}, indent=2))
assert len(results) == 11
print("PASS 11 physically entered venue activities; no safety edge bypass", flush=True)
