"""Visual and gameplay regression for unobstructed Ally Quest room lighting.

Captures the real, interactive Canvas scene. Opt-in QA navigation starts each
room without changing persistent progress or bypassing any live player gate.
"""

from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import json
import os

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
HTML = Path(os.getenv("AQ_LIGHTING_HTML", ROOT / "public/index.html")).resolve()
OUT = Path(
    os.getenv("AQ_LIGHTING_OUT", ROOT / "verification/clear-room-lighting")
).resolve()
OUT.mkdir(parents=True, exist_ok=True)


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


rooms = [
    ("welcome-studio", 4, "welcome"),
    ("classroom", 26, "w02-02"),
    ("school-records", 19, "substitute-teacher"),
    ("library", 7, "library-club"),
    ("market", 50, "w03-01"),
]

server = ThreadingHTTPServer(
    ("127.0.0.1", 0), partial(QuietHandler, directory=str(HTML.parent))
)
Thread(target=server.serve_forever, daemon=True).start()
evidence = []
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
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.add_init_script("window.__ALLY_ENABLE_QA=true")
        page.goto(
            f"http://127.0.0.1:{server.server_port}/{HTML.name}",
            wait_until="load",
            timeout=90000,
        )
        page.wait_for_function(
            "!document.documentElement.classList.contains('aq-booting')"
        )
        assert page.locator("#home-play").is_visible()
        page.locator("#home-play").click()

        for label, index, room_id in rooms:
            page.evaluate(
                """index=>{
                  ALLY_JOURNEY_QA.seedBoundary(index);
                  ALLY_DEBUG.startLevel(index);
                  ALLY_DEBUG.manual(false);
                }""",
                index,
            )
            page.evaluate(
                """id=>{
                  const w=ALLY_DEBUG.getWorld(),door=w.tasks.find(t=>t.id===id);
                  if(!door)throw Error('Missing door '+id);
                  for(const t of w.tasks)if(t.x<door.x)w.state.done.add(t.id);
                  ALLY_DEBUG.forcePosition(door.x-52,567);
                  ALLY_DEBUG.frame(0);
                }""",
                room_id,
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
            active = page.evaluate("ALLY_LIVING_ROOMS_QA.current()")
            assert active is not None and active["id"] == room_id, (room_id, active)
            assert page.locator("#aq-room-goal").is_visible()
            # Test the actual cached room artwork: environmental decoration
            # must not paint dark bands on the entire walking surface.
            page.wait_for_function(
                "() => ALLY_LIVING_ROOMS_QA.floorClear() !== null",
                timeout=10000,
            )
            assert page.evaluate("ALLY_LIVING_ROOMS_QA.floorClear()"), label
            physical = page.evaluate("""() => ALLY_ROOM_QA.spatial?.() || null""")
            assert physical and physical["valid"], (label, physical)
            graph = page.evaluate("ALLY_ROOM_QA.graph?.() || null")
            if graph:
                assert not graph["complete"], (label, graph)
            page.screenshot(path=str(OUT / f"{label}-1280x720.png"))
            evidence.append(
                {
                    "room": room_id,
                    "world": active["world"],
                    "layout": active["family"],
                    "validFootprint": physical["valid"],
                    "collisionCount": len(physical["solids"]),
                    "unfinishedStory": not graph["complete"] if graph else True,
                }
            )
            # Use the actual door control, not a simulated state skip, to exit.
            page.locator("#aq-room-exit").click()
            page.wait_for_function(
                "() => ALLY_DEBUG.getState().mode==='playing' && !ALLY_STAGE22_QA.input().busy",
                timeout=15000,
            )
            print("PASS real room", label, room_id, flush=True)

        assert not errors, errors
        browser.close()
finally:
    server.shutdown()

(OUT / "results.json").write_text(json.dumps(evidence, indent=2))
print(
    "PASS five real rooms; door entry/exit, render, collisions, goals, and zero JS errors"
)
