# Stage 22A — Stability and continuous play

Scope: retain the 300-adventure campaign, approved art, character identities, existing save keys, graph and adult-review rules. No clinical or educational approval is asserted.

Research translated into engineering requirements:
- MDN Pointer Events and pointercancel / lostpointercapture: https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events ; https://developer.mozilla.org/en-US/docs/Web/API/Element/pointercancel_event — release commits once, lost input cancels, reject simultaneous primary pointer replacement.
- MDN visibilitychange: https://developer.mozilla.org/en-US/docs/Web/API/Document/visibilitychange_event — cancel stale movement when tab is hidden and clear state after focus loss.
- MDN showModal: https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/showModal — native modal inertness must be respected by custom document capture handlers; Escape cancels the active task instead of leaving the building.
- WCAG 2.2 2.5.2 and 2.5.7: https://www.w3.org/TR/WCAG22/ — permit pointer cancellation and retain equivalent non-drag controls.
- MDN localStorage: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage — file origin behavior is not standardized; write failure must be disclosed rather than silently claiming persistence. Existing completion records are preserved, malformed optional statistics are repaired.
- Playwright best practices: https://playwright.dev/docs/best-practices — verify user-visible behavior; isolated routes are useful but not substitutes for continuous play.

Prior Stage 20 failure: nine mobile tests used the in-game settings locator after Play was intentionally changed to open the world map. The corrected test requires the actual map, opens map settings, selects earned Level 1 and independently opens in-game settings.

Acceptance checks: keyboard title entry opens world map; invalid/cancelled room pointer inputs do not progress graph; modal keyboard input never escapes into room movement; cancelled practice reopens; room exit/reentry preserves committed graph and position; stale input cleared on blur; original valid saves retained; cross-browser 12 profiles; complete campaign regressions. Actual physical-device, human usability, clinical/educator and hosting gates remain open.

## Screenshot-driven mobile correction
The 320×568 native map after Settings had the Welcome Street pin at y≈119 while the fixed toolbar covered y=0–147. Actual pointer clicks were intercepted. Reserve a mobile toolbar and destination-control region outside the pannable map; preserve world artwork and all route pins. The regression checks elementFromPoint at the real pin center, then performs a normal click and verifies the first level. No forced click.

## Post-practice pointer transaction correction
The World 11 pointer route failed once immediately after completing ring toss, at the required adult review; the same access route passed. Inspection identified a delayed native dialog close callback that could clear a new room pointer transaction. The repair leaves newly started input alone and only restores focus when there is no active transaction and focus is absent or still in the closed dialog. Stationary taps also keep their pointer-down target if a moving sprite changes hit testing before release; genuine drags retain destination checks. The pointer route now explicitly dispatches a delayed close callback between actual mouse-down and mouse-up on the final adult review and requires the original graph transition. This exercises the race rather than retrying or bypassing the interaction.
