"""Compare browser render costs on an identical Mac Chromium test profile.

This is not physical phone or school Chromebook qualification. It captures
relative render performance, not children's experience or educational efficacy.
"""

from pathlib import Path
import hashlib
import json
import os
import statistics
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
NEW = Path(os.environ.get("AQ_STAGE25_HTML", ROOT / "public/index.html")).resolve()
OLD = Path(
    os.environ.get(
        "AQ_STAGE25_BASELINE", ROOT / "verification/original-game-comparison.html"
    )
).resolve()
OUT = Path(
    os.environ.get(
        "AQ_STAGE25_PERFORMANCE", ROOT / "verification/living-performance.json"
    )
).resolve()
levels = [0, 25, 50, 75, 100, 125, 150, 175, 200, 225, 250, 275]
report = {}
with sync_playwright() as pw:
    browser = pw.chromium.launch(
        executable_path=os.getenv("AQ_CHROMIUM") or pw.chromium.executable_path,
        args=["--no-sandbox"],
    )
    for name, html in (("baseline", OLD), ("living_worlds", NEW)):
        if not html.exists():
            continue
        page = browser.new_page(
            viewport={"width": 1280, "height": 720}, device_scale_factor=1
        )
        page.add_init_script("window.__ALLY_ENABLE_QA=true")
        page.goto(html.as_uri(), wait_until="load", timeout=90000)
        page.wait_for_function(
            "!document.documentElement.classList.contains('aq-booting')"
        )
        page.locator("#home-play").click()
        results = []
        for index in levels:
            result = page.evaluate(
                """index=>{
              ALLY_JOURNEY_QA.seedBoundary(index);ALLY_DEBUG.startLevel(index);
              ALLY_DEBUG.manual(true);
              ALLY_DEBUG.frame(0);
              const times=[];
              for(let n=0;n<25;n++){const a=performance.now();ALLY_DEBUG.frame(0);times.push(performance.now()-a)}
              return {index,times,heap:performance.memory?.usedJSHeapSize??null};
            }""",
                index,
            )
            results.append(result)
        all_ms = sorted(x for r in results for x in r["times"])
        report[name] = {
            "html_sha256": hashlib.sha256(html.read_bytes()).hexdigest(),
            "html_bytes": html.stat().st_size,
            "samples": len(all_ms),
            "median_draw_ms": round(statistics.median(all_ms), 3),
            "p95_draw_ms": round(all_ms[int((len(all_ms) - 1) * 0.95)], 3),
            "heap_bytes_after_each_world": [r["heap"] for r in results],
        }
        print(name, report[name], flush=True)
        page.close()
    browser.close()
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(report, indent=2))
