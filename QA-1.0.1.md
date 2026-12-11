# QA — Batch 12 / v1.0 release candidate

The exact v0.11 ZIP was recovered and all 13 prior JS/CSS files were confirmed byte-for-byte unchanged. App changes are the HTML release label and description plus documentation. All 7,524 rounds are therefore preserved. The standalone preview embeds the same runtime assets. Node syntax checks passed for all JavaScript files. The ZIP's file paths were checked.

Chromium release tests used the assembled HTML and simulated localStorage. An attempt at separate-file HTTPS-origin testing with intercepted requests failed with ERR_BLOCKED_BY_ADMINISTRATOR. No claim of real persistent storage or hosted app operation. Results in release-test-results.json:

- 7,524/7,524 round-completion tests invoked the actual game handlers; no content/answer correctness certification implied.
- 72/72 activity/grade banks covered; 2,508 daily rotation days, 72 complete practice rotations including boundary-repeat prevention, and 2,160 weekday rotation days checked with no repeated round IDs within the tested cycles.
- Teacher save (simulated storage), mixed five-round assignment, timer pause/restart, summary, desktop mouse drag-and-drop, click-to-place, fullscreen and display settings passed. Category browse and Spanish search also passed.
- Zero page errors during the completed harness. Prior v0.11 responsive and teacher tests are preserved in QA-11.md; not independently repeated for every viewport in this batch.

Physical Chromebook/iPad/mobile touch testing, actual hosted navigation, persistent storage, clipboard permissions, real file import/export permissions, screen-reader testing and independent content review are outstanding. Test these after Pages deploys and before a broad school rollout. The 7,524 rounds include authored, mixed review and procedural variants, not distinct learning objectives.
