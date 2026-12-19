"""Authored environment direction for the complete Ally Quest campaign.

The first 25 adventure and original room records remain untouched. This index
adds presentation metadata, never changes a quest edge, collision rectangle,
an allergy instruction or a save key.
"""

from __future__ import annotations

THEMES = [
    (
        "Welcome Street",
        "#93C9E2",
        "#FFE1AE",
        "#F0B98F",
        "#6E9C8C",
        "#D89466",
        "#C15B50",
        "#486E7B",
        "#EDE3CE",
        "#527E65",
        "neighborhood",
    ),
    (
        "Maplewood School",
        "#77BFEE",
        "#F7DDB4",
        "#C1E3DA",
        "#57A7C7",
        "#D98156",
        "#F2C34D",
        "#385D87",
        "#F7EEE1",
        "#72B5A3",
        "school",
    ),
    (
        "Riverside Market",
        "#9BCEE0",
        "#FFE2B2",
        "#F1B784",
        "#468F9A",
        "#E35F49",
        "#F1B851",
        "#446C86",
        "#FFF1D8",
        "#6D9E77",
        "market",
    ),
    (
        "Baker's Row",
        "#B7D2E1",
        "#FFE1B5",
        "#ECC9AB",
        "#B56B51",
        "#F0AA75",
        "#92C2AB",
        "#775A5C",
        "#FFF0DC",
        "#789D84",
        "bakery",
    ),
    (
        "Cedar Sports Park",
        "#84CAE9",
        "#E8F1B9",
        "#B5DAB8",
        "#468DB4",
        "#EB8946",
        "#E6C95A",
        "#416E66",
        "#F6F0D6",
        "#53A267",
        "sports",
    ),
    (
        "Discovery Campus",
        "#7EAEDB",
        "#E9C5E5",
        "#AFCEDB",
        "#477BC5",
        "#F0C45C",
        "#6FC0C3",
        "#515B9C",
        "#F5F0DF",
        "#7AB7B3",
        "science",
    ),
    (
        "Arts Quarter",
        "#B9ACDB",
        "#FFCFB9",
        "#E9AAD0",
        "#975DAA",
        "#DF698E",
        "#F0B751",
        "#625B92",
        "#FFF0E4",
        "#7BB6AB",
        "arts",
    ),
    (
        "Crossroads Station",
        "#89BBD9",
        "#F2DEB8",
        "#A6C7CF",
        "#456B93",
        "#C4764E",
        "#DFBC72",
        "#3B516F",
        "#F5EDE1",
        "#659B9C",
        "transit",
    ),
    (
        "Willow Nature Park",
        "#9BCBD3",
        "#F0E5A9",
        "#C1D6A2",
        "#4D8877",
        "#B88655",
        "#81B668",
        "#425F64",
        "#F4EAD2",
        "#5C9A71",
        "park",
    ),
    (
        "Helping Hands Center",
        "#B9D4D0",
        "#F8E0D0",
        "#F0C1B6",
        "#B77878",
        "#8FB6A8",
        "#C99E82",
        "#6A688C",
        "#FFF2E0",
        "#5F9187",
        "community",
    ),
    (
        "Lantern Fairgrounds",
        "#34396C",
        "#DF8E8C",
        "#845D9C",
        "#C64F77",
        "#E6B052",
        "#5AC0C0",
        "#594074",
        "#FBE6D0",
        "#5C9D8E",
        "fair",
    ),
    (
        "Friendship Festival",
        "#8CA5D1",
        "#F7C9A4",
        "#E9A9A7",
        "#C85D61",
        "#F0BA59",
        "#73B7A6",
        "#695AA4",
        "#FFF1D8",
        "#72A67F",
        "festival",
    ),
]

STRUCTURES = (
    ("arched", "clerestory", "portico"),
    ("corridor", "library", "gym"),
    ("bazaar", "warehouse", "grocer"),
    ("oven", "counter", "courtyard"),
    ("arena", "bleachers", "clubhouse"),
    ("lab", "museum", "observatory"),
    ("gallery", "workshop", "theater"),
    ("concourse", "platform", "ticket-hall"),
    ("greenhouse", "pavilion", "forest-center"),
    ("library", "meeting-hall", "workshop"),
    ("arcade", "game-booth", "show-tent"),
    ("main-stage", "festival-hall", "community-plaza"),
)
assert len(THEMES) == len(STRUCTURES) == 12

# Each chapter has an individually authored compositional direction, not a
# random color choice. Episodes create smaller variations within this identity.
COMPOSITIONS = (
    "opening plaza",
    "winding street",
    "courtyard cluster",
    "landmark approach",
    "community gathering",
)
SKIES = ("morning", "clear noon", "golden afternoon", "blue hour", "festival evening")
WEATHER = ("sunny", "breezy", "partly cloudy", "clear", "light leaves")
ACTIVITIES = (
    "welcome-assembly",
    "classroom-layout",
    "delivery-sorting",
    "recipe-revision",
    "equipment-relay",
    "paper-model-assembly",
    "mural-painting",
    "station-routing",
    "picnic-planning",
    "listening-circle",
    "non-food-ring-toss",
    "festival-stage-setup",
)


def decorate(pack):
    """Index every environment without rewriting existing playable content."""
    assert len(pack["worlds"]) == 12 and len(pack["levels"]) == 300
    assert len(pack["rooms"]) == 306
    worlds = []
    exterior = []
    interiors = {}
    for wi, (
        name,
        sky,
        horizon,
        haze,
        mid,
        wall,
        accent,
        roof,
        paper,
        plant,
        kind,
    ) in enumerate(THEMES):
        worlds.append(
            {
                "id": pack["worlds"][wi]["id"],
                "name": name,
                "kind": kind,
                "palette": [sky, horizon, haze, mid, wall, accent, roof, paper, plant],
                "activity": ACTIVITIES[wi],
                "architectures": list(STRUCTURES[wi]),
            }
        )
    for index, level in enumerate(pack["levels"]):
        wi, within = divmod(index, 25)
        chapter, episode = divmod(within, 5)
        world = worlds[wi]
        exterior.append(
            {
                "id": level["id"],
                "world": wi,
                "chapter": chapter,
                "episode": episode,
                "composition": f"{world['id']}-{chapter + 1}",
                "scene": COMPOSITIONS[chapter],
                "time": SKIES[(chapter + wi // 3) % len(SKIES)],
                "weather": WEATHER[(episode + wi + chapter) % len(WEATHER)],
                "landmark": pack["worlds"][wi]["chapters"][chapter],
                "architecture": world["architectures"][(chapter + episode) % 3],
                "seed": 1009 + wi * 439 + chapter * 97 + episode * 23,
                "variant": episode,
                "palette": world["palette"],
            }
        )
    original_ids = [id for id in pack["rooms"] if id not in pack["roomTemplates"]]
    for n, (rid, room) in enumerate(pack["rooms"].items()):
        if rid in pack["roomTemplates"]:
            wi = int(rid[1:3]) - 1
            episode_no = int(rid[4:]) - 1
            chapter, episode = divmod(episode_no, 5)
        else:
            wi = 0
            chapter, episode = divmod(original_ids.index(rid), 5)
        world = worlds[wi]
        family = (chapter + episode) % 3
        # The underlying room plan, graph, solids and adult decision remain
        # authoritative. This data describes the visible architecture.
        interiors[rid] = {
            "id": rid,
            "world": wi,
            "chapter": chapter,
            "episode": episode,
            "family": f"{world['id']}-{family + 1}",
            "structure": world["architectures"][family],
            "architecturalSeed": 9001 + n * 71 + chapter * 11 + wi * 193,
            "palette": world["palette"],
            "venue": room["meta"][0],
            "activity": world["activity"],
            "materials": [
                "painted wood",
                "polished stone",
                "warm ceramic",
                "brushed metal",
                "fabric and cork",
            ][(chapter + wi) % 5],
            "lighting": SKIES[(chapter + wi // 3) % len(SKIES)],
            "fixtureCount": len(room.get("shelves", [])),
        }
    assert len(exterior) == 300 and len(interiors) == 306
    assert len({x["composition"] for x in exterior}) == 60
    assert len({x["family"] for x in interiors.values()}) == 36
    assert len({x["id"] for x in exterior}) == 300
    assert len(set(interiors)) == 306
    pack["livingWorlds"] = {
        "schema": 1,
        "worlds": worlds,
        "outdoor": exterior,
        "interiors": interiors,
        "sceneCount": 60,
        "familyCount": 36,
    }
    return pack
