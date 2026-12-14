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
import base64
from io import BytesIO
from PIL import Image, ImageDraw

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

        catalog = page.evaluate("ALLY_WALL_AUDIT.catalog()")
        assert len(catalog) == 306, len(catalog)
        templates = {entry["template"] for entry in catalog}
        families = {entry["family"] for entry in catalog}
        assert len(templates) == 31 and len(families) == 36, (templates, families)
        walls = {}
        audits = []
        for entry in catalog:
            data = page.evaluate("id => ALLY_WALL_AUDIT.preview(id)", entry["id"])
            e = data["evidence"]
            assert e == {"width": 1280, "height": 306, "opaque": True, "wallOnly": True}, (entry, e)
            wall = Image.open(BytesIO(base64.b64decode(data["image"].split(",", 1)[1]))).convert("RGB")
            assert wall.size == (1280, 306)
            walls[entry["id"]] = wall.resize((640, 153))
            audits.append({**entry, **e})
        def sheets(entries, prefix, columns=2, per_sheet=16):
            for offset in range(0, len(entries), per_sheet):
                chunk = entries[offset:offset+per_sheet]
                sheet = Image.new("RGB", (columns*650, ((len(chunk)+columns-1)//columns)*177), "#f7f5ee")
                draw = ImageDraw.Draw(sheet)
                for j, entry in enumerate(chunk):
                    x, y = (j%columns)*650+5, (j//columns)*177+5
                    sheet.paste(walls[entry["id"]], (x,y))
                    draw.text((x+4,y+155), entry["id"]+" / "+entry["template"]+" / "+str(entry["family"]), fill="#173a3d")
                sheet.save(OUT / f"{prefix}-{offset//per_sheet+1:02}.jpg", quality=88)
        bases = [e for e in catalog if e["id"] == e["template"]]
        assert len(bases) == 31
        sheets(bases, "base-wall-designs")
        representatives = {}
        for entry in catalog:
            representatives.setdefault(entry["family"], entry)
        sheets(list(representatives.values()), "room-family-walls")
        sheets(catalog, "all-room-walls", columns=3, per_sheet=24)
        (OUT / "wall-catalog-audit.json").write_text(json.dumps(audits, indent=2))
        print("PASS 306 rendered wall designs; 31 base templates; 36 design families; all opaque and floor-bounded", flush=True)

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
            design = page.evaluate("ALLY_LIVING_ROOMS_QA.wallDesign()")
            assert design["rendered"]["opaque"] and design["rendered"]["wallOnly"], design
            assert design["overlayCount"] == 0, design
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
