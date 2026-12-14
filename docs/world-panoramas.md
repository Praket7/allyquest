# Non-mirrored world panoramas

The former scrolling algorithm reflected alternating copies of the same artwork. This created artificial symmetry and visible repetition in Worlds 2–12. The replacement draws one bounded, aspect-correct crop from a distinct, checksum-verified image for each affected world. Chapter and camera movement adjust that crop without modifying world coordinates, objectives, collision geometry, or save data. Welcome Street and the approved title retain their existing artwork.

![Actual browser captures](gameplay/world-panoramas/overview.jpg)

| World | Location | Artwork provenance | Screenshot |
| --- | --- | --- | --- |
| 2 | Maplewood School | Fresh generated illustration | [Actual gameplay](gameplay/world-panoramas/world-02.jpg) |
| 3 | Riverside Market | Original unique illustration retained | [Actual gameplay](gameplay/world-panoramas/world-03.jpg) |
| 4 | Baker’s Row | Original unique illustration retained | [Actual gameplay](gameplay/world-panoramas/world-04.jpg) |
| 5 | Cedar Sports Park | Fresh generated illustration | [Actual gameplay](gameplay/world-panoramas/world-05.jpg) |
| 6 | Discovery Campus | Fresh generated illustration | [Actual gameplay](gameplay/world-panoramas/world-06.jpg) |
| 7 | Arts Quarter | Original unique illustration retained | [Actual gameplay](gameplay/world-panoramas/world-07.jpg) |
| 8 | Crossroads Station | Fresh generated illustration | [Actual gameplay](gameplay/world-panoramas/world-08.jpg) |
| 9 | Willow Nature Park | Original unique illustration retained | [Actual gameplay](gameplay/world-panoramas/world-09.jpg) |
| 10 | Helping Hands Center | Original unique illustration retained | [Actual gameplay](gameplay/world-panoramas/world-10.jpg) |
| 11 | Lantern Fairgrounds | Original unique illustration retained | [Actual gameplay](gameplay/world-panoramas/world-11.jpg) |
| 12 | Friendship Festival | Original unique illustration retained | [Actual gameplay](gameplay/world-panoramas/world-12.jpg) |

Four worlds have newly generated high-resolution standalone artwork. Seven retain the earlier, distinct generated illustrations; the new renderer no longer reflects or repeats any of them. These retained assets are not newly generated art.

The source is stored in `stage16/Source/world-panoramas/`, and the asset manifest pins each image hash. The standalone build embeds the images directly so runtime play remains offline-capable.

The browser regression observes the actual Canvas draw calls and checks 132 frames over all 11 worlds and four viewport profiles. It verifies one image per frame, positive transforms, source bounds, proportional crops, and no camera mutation. Another 660 crop cases cover chapter and endpoint combinations.

The existing wall consolidation is kept for the full campaign; the independently verified historical builds continue to select their own original wall source. This preserves their baseline rather than weakening their visual or gameplay regression checks. Browser QA is not clinical, educational, or physical-device validation.
