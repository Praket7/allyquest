"""Reproducible Stage 19 build derived from the verified 25-level build.
The original Stage 18 artifact and its CI remain independent.
"""

from pathlib import Path
import json, sys, subprocess, hashlib, gzip, tempfile, base64, os
from stage22_stability import apply_stability

P = Path(__file__).resolve().parent
out = (
    Path(sys.argv[1]).resolve()
    if len(sys.argv) > 1
    else P.parent / "Ally_Quest_300.html"
)
with tempfile.TemporaryDirectory() as d:
    base = Path(d) / "stage18.html"
    subprocess.run(
        [sys.executable, str(P / "build-stage18.py"), str(base)],
        check=True, env={**os.environ, "AQ_FULL_CAMPAIGN_WALLS": "1"},
    )
    subprocess.run(
        [
            sys.executable,
            str(P / "stage19-campaign.py"),
            str(P / "welcome-street-25.json"),
            str(P / "ally-quest-300.json"),
        ],
        check=True,
    )
    subprocess.run(["node", str(P / "stage19-tests.cjs")], check=True)
    s = base.read_text()
    pack = json.loads((P / "ally-quest-300.json").read_text())
    # Block legacy UI from first paint until the final UI and title artwork are ready.
    s = s.replace('<html lang="en">', '<html lang="en" class="aq-booting">', 1)
    s = s.replace(
        "<head>",
        '<head><style>html.aq-booting #game{visibility:hidden!important}html.aq-booting:after{content:"Loading Ally Quest…";position:fixed;inset:0;display:grid;place-items:center;color:#fff4d4;font:700 24px system-ui;z-index:99999;background:#253e46}</style>',
        1,
    )
    a = s.index("const compiledPack=")
    b = s.index(";\nconst checkedPack=", a)
    s = (
        s[:a]
        + "const compiledPack="
        + json.dumps(pack, ensure_ascii=True, separators=(",", ":"))
        + s[b:]
    )

    def patch(old, new):
        global s
        assert s.count(old) == 1, (old[:120], s.count(old))
        s = s.replace(old, new, 1)

    patch(
        "if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();closeCase()}else e.stopPropagation()",
        "if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();const z=dlg.querySelector('.aq19-product-art[data-zoom=true] .aq-photo-zoom');if(z){z.click();return}closeCase()}else e.stopPropagation()",
    )
    patch(
        "let progress=loadJSON(storeKey,{unlocked:1,completed:{},selected:null,totalStars:0});let preferences=",
        "let progress=loadJSON(storeKey,{unlocked:1,completed:{},selected:null,totalStars:0});if(!progress.completed||typeof progress.completed!=='object'||Array.isArray(progress.completed))progress.completed={};let preferences=",
    )
    patch(
        " function openCase(r,o,c){",
        (P / "stage21-kid-investigation.js").read_text()
        + "\n function openCase(r,o,c){",
    )
    # Store the generated art in one compressed source asset or ordered binary parts.
    art = P / "stage19-art.js"
    if art.exists():
        asset = art.read_bytes()
    else:
        gz = P / "stage19-art.js.gz"
        zipped = (
            gz.read_bytes()
            if gz.exists()
            else b"".join(
                x.read_bytes()
                for x in sorted((P / "stage19-art.js.gz.parts").iterdir())
                if x.is_file()
            )
        )
        asset = gzip.decompress(zipped)
    assert (
        hashlib.sha256(asset).hexdigest()
        == (P / "stage19-art.sha256").read_text().strip()
    ), "Generated world asset checksum mismatch"
    # One distinct, checksum-verified landscape per affected world. Replace
    # the old world keys before images are constructed, preserving all other
    # original illustration, sprite and interface assets.
    panorama_dir = P / "world-panoramas"
    panorama_manifest = json.loads((panorama_dir / "manifest.json").read_text())
    expected = {w["backdrop"] for w in pack["worlds"] if w.get("character")}
    assert set(panorama_manifest) == expected
    panorama_urls = {}
    for key, entry in panorama_manifest.items():
        image = (panorama_dir / entry["file"]).read_bytes()
        assert image[:4] == b"RIFF" and image[8:12] == b"WEBP"
        assert hashlib.sha256(image).hexdigest() == entry["sha256"]
        panorama_urls[key] = "data:image/webp;base64," + base64.b64encode(image).decode("ascii")
    assert len(set(panorama_urls.values())) == len(expected)
    panorama_script = "Object.assign(window.ALLY_ASSETS," + json.dumps(panorama_urls,separators=(",",":")) + ");"
    i = s.index("<script>(()=>{'use strict';\nconst $=s=>document.querySelector(s)")
    s = s[:i] + "<script>" + asset.decode("utf-8") + "\n" + panorama_script + "</script>\n" + s[i:]
    patch(
        "const roomArt=()=>sceneProfiles[room?.task.id];",
        "for(const [id,base] of Object.entries(compiledPack.roomTemplates||{})){const a=sceneProfiles[base];if(a)sceneProfiles[id]=[...a.slice(0,6),compiledPack.rooms[id].meta[0].toUpperCase()];}\nconst roomArt=()=>sceneProfiles[room?.task.id];",
    )
    journey_encoded = "".join(
        x.read_text().strip()
        for x in sorted((P / "stage19-journey-art.parts").glob("*.b64"))
    )
    journey_art = base64.b64decode(journey_encoded, validate=True)
    assert (
        hashlib.sha1(
            ("blob " + str(len(journey_art)) + "\0").encode() + journey_art
        ).hexdigest()
        == "20f73166e0be29ae9c59447f167d31a19ac4066d"
    ), "Journey art checksum mismatch"
    patch(
        "setup();\n})();",
        (P / "stage19-runtime.js").read_text()
        + "\n"
        + (P / "stage19-premium-ui.js").read_text()
        + '\nconst AQ_JOURNEY_ART="data:image/webp;base64,'
        + journey_encoded
        + '";\n'
        + (P / "world-journey.js").read_text()
        + "\n"
        + (P / "world-journey-navigation.js").read_text()
        + "\n"
        + (P / "stage19-cinematic-art.js").read_text()
        + "\n"
        + (P / "stage19-cinematic.js").read_text()
        + "\n"
        + (P / "stage19-reference-art.js").read_text()
        + "\n"
        + (P / "stage19-reference-ui.js").read_text()
        + "\n"
        + (P / "stage19-live-reference.js").read_text()
        + "\n"
        + (P / "stage19-scenic-assets.js").read_text()
        + "\n"
        + (P / "stage19-scene-finish.js").read_text()
        + "\n"
        + (P / "stage19-retail-packshots.js").read_text()
        + "\n"
        + (P / "stage19-inspection-studio.js").read_text()
        + "\n"
        + (P / "stage19-inspection-refine.js").read_text()
        + "\n"
        + (P / "progress-backup.js").read_text()
        + "\n"
        + (P / "stage20-flagship-scenes.js").read_text()
        + "\n"
        + (P / "stage20-venue-richness.js").read_text()
        + "\n"
        + (P / "venue-architecture.js").read_text()
        + "\n"
        + (P / "character-animation.js").read_text()
        + "\n"
        + (P / "physical-interactions.js").read_text()
        + "\n"
        + (P / "stage21-usability.js").read_text()
        + "\n"
        + (P / "stage22-stability.js").read_text()
        + "\n"
        + (P / "adventure-life.js").read_text()
        + "\n"
        + (P / "release-polish.js").read_text()
        + "\n"
        + (P / "touch-controls.js").read_text()
        + "\n"
        + (P / "responsive-viewport.js").read_text()
        + "\n"
        + (P / "living-worlds.js").read_text()
        + "\n"
        + (P / "living-rooms.js").read_text()
        + "\n"
        + (P / "living-activities.js").read_text()
        + "\nsetup();\nfinishBoot21();\n})();",
    )
    patch(
        "progress.unlocked=Math.max(progress.unlocked,i+1);startLevel(i,true)",
        "progress.unlocked=Math.max(progress.unlocked,i+1);startLevel(i,true,true)",
    )
    patch(
        "world.id!=='emergency-rehearsal'&&timeElapsed<=190",
        "!compiledPack.rooms[world.id]?.education?.emergency&&timeElapsed<=190",
    )
    patch(
        "world.id==='emergency-rehearsal'?' · Practice only — no time score'",
        "compiledPack.rooms[world.id]?.education?.emergency?' · Practice only — no time score'",
    )
    s = (
        s.replace(
            "25 adventures. One big celebration. Every friend belongs.",
            "12 worlds. 300 adventures. Every friend belongs.",
        )
        .replace("25 adventures.", "300 adventures.")
        .replace("/31 notes", "/306 notes")
        .replace("/31 charms", "/306 charms")
    )
    s = apply_stability(s)
    # Extend only rendering, not physical terrain or collision bounds.
    patch(
        "const span=640,start=Math.max(0,Math.floor(cam/span)-1),end=Math.ceil((cam+cw+span)/span);",
        "const span=640,start=Math.max(0,Math.floor(cam/span)-1),end=Math.ceil((cam+cw+span)/span);\n const tr=c.getTransform(),visibleBottom=(c.canvas.height-tr.f)/tr.d,groundHeight=Math.max(500,visibleBottom-groundY+4);",
    )
    patch(
        "if(x<-span||x>cw+span||x>world.width+80)continue;",
        "if(x<-span||x>cw+span)continue;",
    )
    patch("groundY,span,500);", "groundY,span,groundHeight);")
    patch(
        "round(c,x,549,g.w,550,0,",
        "round(c,x,549,g.w,Math.max(550,visibleBottom-549+4),0,",
    )
    # A separate thumb may hold the joystick while a second finger taps an object.
    patch(
        "if(!room||roomBusy||roomPointer||e.button!==0||!e.isPrimary||document.querySelector('dialog[open]'))return;",
        "if(!room||roomBusy||roomPointer||e.button!==0||document.querySelector('dialog[open]'))return;",
    )
    # Keep recovery alongside the legacy save key, without changing the older builds.
    s = s.replace(
        "let progress=loadJSON(storeKey,",
        "try{const raw=localStorage.getItem(storeKey);if(raw){const v=JSON.parse(raw);if(!v||typeof v.completed!=='object'||!v.completed||Array.isArray(v.completed))throw Error('invalid save')}}catch{try{const backup=localStorage.getItem('allyquest.progress.recovery.v1'),v=JSON.parse(backup||'null');if(v&&v.completed&&typeof v.completed==='object'&&!Array.isArray(v.completed))localStorage.setItem(storeKey,backup)}catch{}}\nlet progress=loadJSON(storeKey,",
        1,
    )
    s = s.replace(
        "localStorage.setItem(storeKey,JSON.stringify(progress));aq22SaveFailed=false",
        "localStorage.setItem(storeKey,JSON.stringify(progress));aq22SaveFailed=false;try{localStorage.setItem('allyquest.progress.recovery.v1',JSON.stringify(progress))}catch{}",
        1,
    )
    # Legacy effects remain on the effects channel; never change other builds.
    patch(
        "g.gain.exponentialRampToValueAtTime(kind==='foot'?.014:.035,n+.012)",
        "g.gain.exponentialRampToValueAtTime(Math.max(.0001,(kind==='foot'?.014:.035)*preferences.effectsVolume/100),n+.012)",
    )
    patch(
        "g.gain.exponentialRampToValueAtTime(.045,t+.01)",
        "g.gain.exponentialRampToValueAtTime(Math.max(.0001,.045*preferences.effectsVolume/100),t+.01)",
    )
    # Carry artwork stays closer to the approved upright sprite's hands.
    patch(
        "r.face*h*(walking?.20:.29)",
        "r.face*h*((walking||aq21Core.includes(r.hero))?.20:.29)",
    )
    s = s.replace(
        "gain.gain.exponentialRampToValueAtTime(kind==='bounce'?.065:.026,now+.02)",
        "gain.gain.exponentialRampToValueAtTime(Math.max(.0001,(kind==='bounce'?.065:.026)*(Number.isFinite(preferences.effectsVolume)?preferences.effectsVolume/100:1)),now+.02)",
        1,
    )
    out.write_text(s)
    print(out, hashlib.sha256(out.read_bytes()).hexdigest())
