# Stage 23 production polish — engineering candidate
Baseline bf7390d, all 9 PR and 3 main workflows passed. Inspect actual screenshot evidence before declaring a release. This is a targeted refinement, not a new character rig or all 300 individually remastered scenes.
- A/H: native browser QA includes title, settings, backup, storage reload, clubhouse and three optional outdoor routes; inherited full regressions remain enabled.
- B: preserve existing identity-safe sprites. More independently rigged poses remain a limitation.
- C: three optional outdoor spatial play variants after mandatory quest tasks, no timers, no new unlocks or emergency puzzles.
- D: narrowly scoped plain-language replacements, preserving safety meaning and exact ingredient/choice data.
- E: music and effects sliders, old global mute, separate synthesis gain, no added network assets.
- F: preserve version-1 backup format; merge existing achievements, reject gaps, recompute unlocked from contiguous records, maintain local recovery copy for corrupt primary, preserve clubhouse and volume settings. Local backups are not signed achievement certificates. Partial in-level state is not exported.
- G: cache static clubhouse art rather than reconstructing it each frame. No unsupported claim of a measured startup speedup.
Research: https://learn.microsoft.com/en-us/xbox/accessibility/xbox-accessibility-guidelines/109 (objective clarity); https://gameaccessibilityguidelines.com/basic/ (clear language, volume); https://www.w3.org/TR/WCAG22/ (focus, target size, keyboard and alternative input); https://doi.org/10.1080/10508406.2010.508029 (intrinsic integration in mathematics games, not validation of Ally Quest); https://developer.mozilla.org/en-US/docs/Web/API/Page_Visibility_API (suspend unnecessary background activity). Clinical, educator, child usability, rights and real hardware reviews remain independent release gates.

Second iteration: simplified recovery modal (advanced text collapsed, sticky close), chapter-level Settings, matching scene-native guidance during opt-in exploration, shorter direct nonmedical physical steps for classroom, science, painting and fairground. Required choices, final adult reviews and emergency exclusions remain unchanged. Backup now includes existing field notes, with no campaign gating based on them.

Third iteration: core character room animation uses approved whole-character frames only, upright carrying and a bounded work bend, with reduced-motion behavior. The clubhouse background cache is lazily allocated and its pixel storage released on close. QA reports standalone bytes, headless navigation load time and cache reuse/release counters; these are not physical-device speed guarantees.

Fourth iteration: independent audio sliders now also govern legacy room foley and rhythm-station sounds; zero-volume checks inspect actual Web Audio gain-node creation. Carrying artwork is positioned closer to the upright core hero.
