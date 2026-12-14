# Living Worlds

The neighborhoods in Ally Quest should feel like places people really use. A cafeteria needs a serving area and room to sit together. A park needs paths, shelter, and somewhere to play. A station has a different rhythm from an art studio. The purpose of this update is to give those environments their own visual character and make the objects in them matter to the adventure.

[Play the game](https://allyquest.netlify.app) · [Source and tests](../stage16/Source/) · [Safety boundaries](educational-safety.md)

## The environments

The campaign contains 12 worlds and 300 adventures. Each world has a deliberate color palette, three architectural treatments, five chapter compositions, and five episode-level variations within each chapter. The environment catalog covers all 306 existing interiors.

The detailed, illustrated panoramas from the approved game are still the foundation. The environment renderer introduces spatial reframing, atmospheric color grading, venue-specific scenery, and gentle environmental motion. It does not replace those illustrations with flat procedural facades.

| World | In-game scene |
| --- | --- |
| Welcome Street | ![Welcome Street](gameplay/living-worlds/world-01.jpg) |
| Maplewood School | ![Maplewood School](gameplay/living-worlds/world-02.jpg) |
| Riverside Market | ![Riverside Market](gameplay/living-worlds/world-03.jpg) |
| Baker's Row | ![Baker's Row](gameplay/living-worlds/world-04.jpg) |
| Cedar Sports Park | ![Cedar Sports Park](gameplay/living-worlds/world-05.jpg) |
| Discovery Campus | ![Discovery Campus](gameplay/living-worlds/world-06.jpg) |
| Arts Quarter | ![Arts Quarter](gameplay/living-worlds/world-07.jpg) |
| Crossroads Station | ![Crossroads Station](gameplay/living-worlds/world-08.jpg) |
| Willow Nature Park | ![Willow Nature Park](gameplay/living-worlds/world-09.jpg) |
| Helping Hands Center | ![Helping Hands Center](gameplay/living-worlds/world-10.jpg) |
| Lantern Fairgrounds | ![Lantern Fairgrounds](gameplay/living-worlds/world-11.jpg) |
| Friendship Festival | ![Friendship Festival](gameplay/living-worlds/world-12.jpg) |

These are actual browser screenshots from the source build. The automated harness isolated representative adventures using opt-in test progression; these images are not evidence of one uninterrupted human playthrough.

## Inside the buildings

The room system adds 36 architectural *presentation* families, from classroom shelving and market displays to greenhouse planting bays, theater banners, transit panels, and laboratory cabinetry. They are combined with existing real furniture, collision geometry, navigation and interactive objects. The catalog assigns a palette, material language, activity, and architectural style to every room.

| School and community | Other facilities |
| --- | --- |
| ![Classroom activity room](gameplay/living-worlds/interior-02.jpg) | ![Bakery interior](gameplay/living-worlds/interior-04.jpg) |
| ![Arts Quarter interior](gameplay/living-worlds/interior-07.jpg) | ![Willow Nature Park interior](gameplay/living-worlds/interior-09.jpg) |

**Scope boundary:** 36 visual architecture families are not 36 newly engineered floorplan-and-collision families. The campaign still uses its 20 underlying physical room templates with authored fixture variation. We preserve those tested floorplans rather than insert unvalidated obstacles into children's movement paths.

## Clearer room lighting

The walkable room renderer now keeps the floor's actual wood and tile surfaces visible instead of overlaying nine oversized dark trapezoids. Decorative wall piers no longer cut across classroom boards or other notices, and the overall vignette is softer. Furniture retains its local contact shadows, so objects still read as physically grounded.

| Welcome Studio — updated | Maplewood classroom — updated |
| --- | --- |
| ![Welcome Studio with unobstructed wood floor](gameplay/living-worlds/room-lighting-welcome.jpg) | ![Classroom with clear board lettering and gentle floor lighting](gameplay/living-worlds/room-lighting-classroom.jpg) |

These images were captured from the **actual playable Canvas renderer**, not generated illustrations. The lighting change does not alter pathfinding, collision footprints, adventure objectives, personal progress or the adult-review graph.

## Unified interior wall architecture

The updated renderer paints a single opaque wall, with material and palette selection before signs, windows and fitted wall furniture. Former independent decoration passes have been retired. The wall is confined to a 1280 × 306 raster, so its architecture cannot obscure the walkable floor. World-specific floor accents and furniture rendering remain separate.

The classroom has one teaching board, an unobstructed notice and dedicated window and bookshelf bays. Welcome Studio retains the original safety message in its consolidated header. Other venues keep their characteristic wall fittings without competing legacy overlays. The original safety wording and physical room layouts are unchanged.

| Actual Welcome Studio gameplay | Actual Maplewood classroom gameplay |
| --- | --- |
| ![Unified Welcome Studio](gameplay/living-worlds/coherent-welcome-studio.jpg) | ![Unified classroom](gameplay/living-worlds/coherent-classroom.jpg) |

Rendered wall audit: [31 base designs, sheet 1](gameplay/living-worlds/coherent-base-wall-designs-01.jpg) and [sheet 2](gameplay/living-worlds/coherent-base-wall-designs-02.jpg); [36 presentation families, sheet 1](gameplay/living-worlds/coherent-room-family-walls-01.jpg), [sheet 2](gameplay/living-worlds/coherent-room-family-walls-02.jpg), and [sheet 3](gameplay/living-worlds/coherent-room-family-walls-03.jpg).

The browser audit renders every one of the 306 catalog entries using the production wall-painting functions, verifies full pixel coverage and the wall boundary, and saves all-room contact sheets. Live room entry is tested independently of those previews. The 36-family gameplay test checks the actual room render and the 11 activity tests retain adult review. This is a presentation consolidation, not new collision geometry, clinical validation, or 306 individually illustrated scenes.

## Playing with the environment

World-specific practice exercises are integrated with real room interaction instead of existing only as decorative prompts. These include arranging classroom materials, organizing delivery records, reviewing fictional bakery changes, setting up non-food sports activities, assembling paper models, painting murals, preparing a station route, organizing picnic spaces, choosing respectful discussion arrangements, playing ring toss, and arranging a festival stage. Welcome Street's established physical tasks remain intact.

Where the new practices are available, the player interacts with the actual highlighted room object first. The activity uses a canvas-based work area with pointer movement or tapping and a keyboard-accessible equivalent. Completing the practice applies the existing graph action and still requires the responsible adult's final review.

The game never asks a child to determine whether a food is medically safe. Emergency practice remains immediate, untimed and free of any added puzzle or delay.

![Actual physical classroom activity on a landscape phone viewport](gameplay/living-worlds/practice-landscape.jpg)

The workbench scales proportionally on smaller screens, and the action button remains visible even in short landscape orientations. [Portrait gameplay capture](gameplay/living-worlds/practice-portrait.jpg) is also included.

## Source of truth

| File | Responsibility |
| --- | --- |
| [living_environments.py](../stage16/Source/living_environments.py) | Campaign-specific design catalog |
| [living-worlds.js](../stage16/Source/living-worlds.js) | Exterior composition and atmospheric set dressing |
| [learning.js](../stage16/Source/learning.js) and [stage18-interiors.js](../stage16/Source/stage18-interiors.js) | Unified wall material, architecture and authored venue renderers |
| [living-rooms.js](../stage16/Source/living-rooms.js) | Furniture accents, pacing and live rendering evidence |
| [check-room-lighting.py](../scripts/check-room-lighting.py) | All 306 wall renders and five targeted live room checks |
| [living-activities.js](../stage16/Source/living-activities.js) | Physical practice and original graph handoff |
| [living-worlds-tests.cjs](../stage16/Source/living-worlds-tests.cjs) | Completeness and safety invariants |
| [check-living-worlds.py](../scripts/check-living-worlds.py) | Actual 60-composition and 36-family browser navigation |
| [check-living-activities.py](../scripts/check-living-activities.py) | Pointer input, accessible actions and adult-review gate |

The approved title screen, 15 character identities, existing saves, level progression, source art and collision logic are preserved.

## Qualification

The build has automated campaign validation, browser navigation and visual evidence. It must still pass the exact-commit GitHub CI matrix and production deployment verification before a release is accepted. Human visual review, learning effectiveness, clinical wording, accessibility testing with assistive technology, and tests on actual phones and school Chromebooks are separate release gates. Automated browser profiles cannot satisfy those checks.

### Browser performance comparison

An instrumented Chromium test on the development Mac rendered 300 isolated frames across 12 worlds at 1280 × 720, using identical sampling for the original release candidate and this source build. The measured median draw time was **0.1 ms for both**; the measured p95 increased from **0.2 ms to 0.3 ms**. The standalone HTML increased from approximately **17.39 MB to 17.42 MB**. These values are coarse browser-timer measurements in a QA-controlled renderer, not a prediction of real device performance, full frame-time budgets, startup latency or memory pressure. Physical-device profiling remains pending.

The current plan deliberately avoids inventing 300 unrelated illustrations or turning each fictional room into a medically certified facility. Additional individually authored environments and independent educational review remain valid future improvements.
