"""Produce a new map and room entirely from JSON data, with no room-ID runtime branch."""

import json, copy
from pathlib import Path

p = Path(__file__).parent
pack = json.loads((p / "demo-content.json").read_text())
# Replace the Stage 16 demonstration's reused mural room with a new, data-only archetype.
rid = "reunion-lab"
room = {
    "meta": ["Reunion planning lab", "reunion-lab-theme", "teacher"],
    "look": ["#e0e8e3", "#cddbd6", "#3d7475", "REUNION PLANNING LAB", "custom"],
    "lesson": {
        "title": "Check, ask, include",
        "theme": "Reunion planning lab",
        "why": "A new visitor may need individual allergy support. Do not assume unfamiliar supplies are suitable. Ask the responsible adult.",
        "end": "Check the current information, keep uncertain supplies separate, and let everyone join without pressure.",
    },
    "story": [
        "A plan for everyone",
        "A reunion needs an accessible, adult-reviewed activity plan. A delivery has incomplete ingredient information.",
        "The group can now share a non-food activity.",
        "Plan card",
        "Bring the plan card to the activity area.",
        "Offer ways to participate without pressure.",
        "desk",
    ],
    "charm": "Reunion compass",
    "kit": None,
    "education": {
        "objective": "uncertain-materials-and-inclusion",
        "adultReview": True,
        "emergency": False,
        "reviewStatus": "pending-specialist",
        "source": "https://www.cdc.gov/school-health-conditions/food-allergies/",
    },
    "steps": [],
    "incident": None,
}


# No specialized object or room constructor: normal renderer primitives, explicitly placed.
def obj(id, label, t, x, z, **kw):
    return {
        "id": id,
        "label": label,
        "type": t,
        "x": x,
        "y": 485,
        "ox": x,
        "oy": 485,
        "wx": x,
        "wz": z,
        "surface": None,
        **kw,
    }


room["objects"] = [
    obj("adult", "Ms. Rivera", "npc", 1120, 142),
    obj("delivery", "Incomplete label", "package", 300, 110, surface=0, slot=0),
    obj("record", "Delivery record", "paper", 410, 110, surface=0, slot=1),
    obj("hold", "Adult review bin", "bin", 795, 110),
    obj("plan", "Activity plan card", "paper", 315, 285, surface=1, slot=0),
    obj("desk", "Shared activity table", "table", 850, 285, surface=2, fixture=True),
    obj("board", "Planning board", "board", 550, 72),
    obj("charm", "Reunion compass", "charm", 1160, 350, optional=True),
]
room["shelves"] = [
    {
        "name": "Delivery review",
        "x": 355,
        "z": 110,
        "w": 230,
        "d": 68,
        "style": "lab",
        "items": ["delivery", "record"],
        "anchor": None,
    },
    {
        "name": "Plan supplies",
        "x": 315,
        "z": 285,
        "w": 230,
        "d": 76,
        "style": "desk",
        "items": ["plan"],
        "anchor": None,
    },
    {
        "name": "Activity layout",
        "x": 850,
        "z": 285,
        "w": 250,
        "d": 76,
        "style": "craft",
        "items": [],
        "anchor": "desk",
    },
]
room["solids"] = (
    [
        {
            "x1": f["x"] - f["w"] / 2,
            "x2": f["x"] + f["w"] / 2,
            "z1": f["z"] - f["d"] / 2,
            "z2": f["z"] + f["d"] / 2,
            "ref": ["shelf", i],
        }
        for i, f in enumerate(room["shelves"])
    ]
    + [{"x1": 260, "x2": 1075, "z1": 0, "z2": 42, "back": True, "ref": None}]
    + [
        {"x1": x - 24, "x2": x + 24, "z1": z - 17, "z2": z + 17, "ref": ["object", i]}
        for i, x, z in [("adult", 1120, 142), ("hold", 795, 110), ("board", 550, 72)]
    ]
)


def edge(kind, id, next, label, lesson, **extra):
    return dict(kind=kind, id=id, next=next, label=label, lesson=lesson, **extra)


def node(prompt, *edges, complete=False):
    return dict(
        prompt=prompt, edges=list(edges), **({"complete": True} if complete else {})
    )


room["graph"] = {
    "start": "arrived",
    "nodes": {
        "arrived": node(
            "Inspect the delivery record, or ask Ms. Rivera to guide you.",
            edge(
                "use",
                "record",
                "evidence",
                "Inspect record",
                "The current delivery has incomplete ingredient information.",
            ),
            edge(
                "consult",
                "adult",
                "guided",
                "Ask first",
                "I will review the delivery. Keep uncertain materials in the review area.",
            ),
        ),
        "evidence": node(
            "Look at the current package, or take your concern to the adult.",
            edge(
                "use",
                "delivery",
                "confirmed",
                "Read package",
                "The fictional label is incomplete. Never guess about ingredients.",
            ),
            edge(
                "consult",
                "adult",
                "guided",
                "Report missing details",
                "Thank you for reporting the incomplete record. Let us keep the delivery separate.",
            ),
        ),
        "confirmed": node(
            "Show the incomplete information to Ms. Rivera.",
            edge(
                "consult",
                "adult",
                "guided",
                "Report evidence",
                "Do not offer this package. Keep it in the designated review area.",
            ),
        ),
        "guided": node(
            "Carry the unopened practice package to the adult review bin.",
            edge(
                "move",
                "delivery",
                "separated",
                "Separate delivery",
                "The practice package is set aside for adult review.",
                to="hold",
            ),
        ),
        "separated": node(
            "Arrange the non-food activity plan on the shared table.",
            edge(
                "move",
                "plan",
                "arranged",
                "Arrange activity",
                "The plan provides a way to join without eating.",
                to="desk",
            ),
        ),
        "arranged": node(
            "Review the plan at the board, or ask Ms. Rivera for final review.",
            edge(
                "use",
                "board",
                "reflection",
                "Reflect",
                "Listen and include friends without requiring them to eat.",
            ),
            edge(
                "consult",
                "adult",
                "done",
                "Adult final review",
                "Thanks. I will handle all food decisions and check the activity plan.",
            ),
        ),
        "reflection": node(
            "Ask the adult to review your completed activity plan.",
            edge(
                "consult",
                "adult",
                "done",
                "Adult final review",
                "We can include everyone and follow individual allergy plans.",
            ),
        ),
        "done": node(
            "The adult reviewed this practice activity. Return outside.", complete=True
        ),
    },
}
room["crew"] = {
    "jobs": ["Check the reunion plan", "Organize non-food supplies"],
    "favor": ["activity note", "Invite friends without pressure."],
    "routine": ["organize", "check supplies", "visit a friend", "rest"],
    "profiles": {
        "peer": {
            "goals": [
                {
                    "id": "records",
                    "mode": "organize",
                    "target": "record",
                    "weight": 4,
                    "speed": 90,
                    "dwell": 1.6,
                },
                {
                    "id": "board",
                    "mode": "check supplies",
                    "target": "board",
                    "weight": 2,
                    "speed": 80,
                    "dwell": 2,
                },
                {"id": "rest", "mode": "rest", "weight": 1, "speed": 70, "dwell": 1.2},
            ]
        },
        "helper": {
            "goals": [
                {
                    "id": "visit",
                    "mode": "visit a friend",
                    "weight": 2,
                    "speed": 75,
                    "dwell": 2.2,
                },
                {
                    "id": "plan",
                    "mode": "organize",
                    "target": "plan",
                    "weight": 3,
                    "speed": 85,
                    "dwell": 1.8,
                },
                {"id": "rest", "mode": "rest", "weight": 1, "speed": 60, "dwell": 1},
            ]
        },
    },
}
pack["rooms"][rid] = room
pack["archetypes"] = {
    "reunion-lab-theme": {
        "theme": {
            "wall": "#e1e9e5",
            "tile": "#cfdcd6",
            "floor": ["#d4d8cf", "#e2e4da", "#c9d6d1", "#e8e2d4"],
            "wood": "#718c83",
            "side": "#436966",
            "top": "#d1ded6",
            "trim": "#37686b",
            "accent": "#e4ba70",
            "name": "REUNION PLANNING LAB",
        },
        "wall": [
            {"kind": "window", "x": 260, "y": 48, "w": 210, "h": 132},
            {
                "kind": "panel",
                "x": 506,
                "y": 48,
                "w": 278,
                "h": 142,
                "title": "CHECK • ASK • INCLUDE",
                "lines": [
                    "Read current information",
                    "Ask a responsible adult",
                    "Choose an inclusive activity",
                ],
            },
            {"kind": "shelf", "x": 825, "y": 73, "w": 335, "h": 78},
            {"kind": "plant", "x": 1050, "y": 172, "w": 100, "h": 95},
        ],
    }
}
pack["levels"][-1]["tasks"][-1].update(
    id=rid, title="Reunion planning lab", prompt="E · Enter Reunion planning lab"
)
(p / "branch-demo-content.json").write_text(
    json.dumps(pack, indent=2, ensure_ascii=False) + "\n"
)
