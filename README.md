# Daily Spark v1.0 — release candidate

Small challenges. Daily progress. Static, no-account classroom bell ringers for grades 5–12. All 24 activities, 72 activity/grade banks, 7,524 rounds and teacher tools are retained from v0.11. No runtime JS or CSS has changed. This package prepares the first public release; hosting and physical Chromebook verification have not been completed.

## Install the app

Create public repository `jkramer-cloud/daily-spark`. Suggested description: `Daily classroom bell ringers for grades 5–12: 24 interactive activities, rotating practice, and customizable teacher assignments.` Extract the full app ZIP and upload its contents at the repository root (index.html and all companion JS/CSS files at the same level). Do not upload the ZIP itself or only index.html. Settings → Pages → Deploy from a branch → main → /(root) → Save. Open https://jkramer-cloud.github.io/daily-spark/ after Pages deploys. Check Back to PlayForge, activity launch, a full daily challenge, Teacher setup, assignment links and preset backup. Keep the standalone preview for local testing; local-file links are not shareable classroom links.

Use `teacher-guide.html` or `TEACHER-QUICKSTART.md` for teacher training. See QA.md for actual release tests, README-10.md for teacher feature details, README-11.md for display options, and README-9C.md for question bank details. Prior QA notes are included. NOTICE.md describes asset provenance.

## PlayForge listing

Use the separate PlayForge 32.16 update ONLY after the app is hosted and its link works. It contains the complete replacement catalog and the cumulative release-date controller from 32.15 plus one new card. It does not replace the homepage, CSS, Living World or other applications. See its own README. Nothing has been published or pushed from this session.

## Important limitations

See teacher guide and QA. No accounts, cloud sync, authenticated grading, or automatic Classroom submissions. Browser-local storage may be unavailable. Visual exercises are not fully accessible without alternatives. Grade bands are approximate; independent teacher review and school-device testing remain outstanding. Do not enter private student information into custom questions, presets or links.
