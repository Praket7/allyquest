# Stage 20 — production qualification evidence and release gates

This is a Stage 20 engineering pass, **not** final product approval. It leaves the approved title, all 300 adventures, authored educational decisions and existing art unchanged. A new optional Settings tool backs up and restores saved progression without network access.

## What was implemented
- `stage20-save-tools.js`: optional offline JSON export/import in the existing Settings panel. Imports require a deliberate second confirmation, reject malformed files, recompute unlocked progress from a contiguous sequence of completed adventures, and do not trust a numeric unlock counter. Selected hero and basic preferences are preserved. Old player saves remain untouched until an explicit import; no cloud upload or new account is introduced.
- `stage20-qualification.py`: exercises the compiled real `file://` game with Chromium, Firefox, WebKit at 1280×720, 390×844, 320×568 and 844×390. Verifies native offline load, production QA-hook absence, local-storage survival after reload, Play leading to gameplay, forged unlock rejection, genuine Stage 18 save migration, backup download, invalid import rejection, confirmed restoration, no page errors or external requests; captures title and gameplay screens and writes hash-linked results.
- `.github/workflows/stage20.yml`: builds from canonical source, runs original Stage 19 content validation and pinned three-engine browser qualification in GitHub Actions; uploads screenshots, results and exact standalone.
- `stage20-release-gates.json` and `stage20-release-gates.py`: explicitly track ten outstanding independent review and physical-device qualification gates. The script checks integrity but does not fabricate gate completion.

## Running locally
From `stage16/Source` with Python 3.12 and Node 22:
```bash
python build-stage19.py
node stage19-tests.cjs
python -m pip install playwright==1.51.0 pillow==11.2.1
python -m playwright install chromium firefox webkit
python stage20-qualification.py
python stage20-release-gates.py
```
The built standalone defaults to `stage16/Ally_Quest_300.html`. Override with `AQ_STAGE19_HTML`; results default to `qa-stage20/`.

## Distinguish automated checks from product validation
A Playwright WebKit run is **not** an actual iPad/iPhone Safari test. Screenshots are real automated browser output, not proof of premium game quality, child comprehension or user satisfaction. The optional QA helpers are not enabled. The offline build makes no production network calls in these checks.

Before public distribution, release owners must collect signed medical/school-health approval, educator review, consented age-appropriate usability evidence, physical-device performance and accessibility review, rights for retail images, privacy review, and K12Allergies deployment/rollback approval. See the release-gate manifest. Do not assume a green CI job clears these blockers. Existing product photos may have insufficient resolution and unclear redistribution rights.

## Inherited regression requirements
PR #6 → PR #7 → PR #8 remains an intentional stack. This branch is stacked on the exact latest verified #8 head, **not main**. Preserve the original Stage 13/16/17/18 suites and Stage 19 eleven-world playthrough shards. The existing Stage 19 native migration test verifies Stage 18 save progression; Stage 20 checks reload persistence with actual browser storage. Manual physical-device verification of backup file pickers/downloads, comprehensive cross-browser interaction parity and physical hardware qualification remain future work.

## Release decision
Release status: **BLOCKED — pending independent human/clinical/device/privacy/rights review**. Do not publish and do not claim learning efficacy, food safety or WCAG conformance. Automated CI is a development check.
