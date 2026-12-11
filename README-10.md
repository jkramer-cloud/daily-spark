# Daily Spark — v0.10 / Batch 10

Cumulative standalone PlayForge bell-ringer app. All 24 built-in activities, 72 activity/grade banks and 7,524 rounds remain available. No account, server, analytics or classroom roster required. Earlier release notes are retained as README-9C.md.

## Run or publish

Open `index.html` with its companion files in the same folder or use the separate standalone preview HTML. For student use, publish the complete ZIP contents at the root of a static HTTPS site (such as GitHub Pages). Do not share a local-file URL with students. No PlayForge catalog or repository has been changed. The existing Back to PlayForge target is retained from v0.9c.

## Teacher workflow

1. Choose Teacher setup at the top of the app.
2. Enter an assignment title, select the grade band, 1/3/5/10 rounds, rotation, timer and hints.
3. Select one or more activities. Optional keywords match all entered whitespace-separated terms against the full question record, including answers and explanations. Counts update as you type; broaden the keywords if no matches. Grade bands provide difficulty presets; there is no separate difficulty rating or curated topic taxonomy yet.
4. Optionally write up to 12 multiple-choice questions with distinct choices and an explanation. They form an additional bank within the mixed assignment. Select no built-in activities to use custom questions exclusively. Choose a length no larger than the available pool.
5. Preview/play. Save a named preset on this browser, export a JSON backup, or import a previously exported JSON file. Saving a preset with the same title replaces that preset. Up to 30 local presets are supported.
6. Create a classroom link from the hosted app and post it in Google Classroom. Students open it and choose Start assigned challenge. A link embeds the configuration and any custom questions, including answers. It is a practice link, not a secure assessment or access control. Link length is capped at 12,000 characters; some browsers, networks or classroom platforms may impose smaller limits. Do not include sensitive or identifiable student data.
7. At completion, students can copy a summary of rounds solved, first-try answers without hints, hints and incorrect attempts. Summaries are self-reported, not authenticated grades. There is no automatic submission, central dashboard or student tracking.

## Rotation and timer

- Weekdays: deterministic rotation based on local Monday–Friday dates; Saturdays and Sundays reuse Friday. Holidays, school breaks, and district-specific calendars are not excluded.
- Calendar: deterministic daily rotation on all dates.
- Fixed: same question set each day; answer choices may be shuffled.
- Random: a fresh shuffled set per session, without duplicates within that session; it does not use the standard practice-mode history.
- Mixed assignments cycle between selected banks; small filtered banks can wrap sooner, and unequal banks may cycle at different rates. All unfiltered single-activity banks support at least 30 weekday challenges at three rounds per session. The regular student daily and unlimited practice modes retain their original behavior.
- Countdown is optional, with pause, resume and restart. Time expiration does not end the assignment, deduct points or prevent completion.
- Projector mode reduces header clutter and enlarges challenge content; a separate Full screen control uses browser support where available.

## Privacy and limitations

Local presets and standard progress use browser-local storage when available; export presets to move between devices. No accounts or cloud sync. Teacher setup is not password-protected. Custom question and link data are visible to anyone with the link; never treat these links as tests with secret answers. Keyword filters are literal text searches, not guaranteed curriculum tags. Existing subject matter has not received independent teacher review. Real storage, hosted URL navigation, clipboard permissions, fullscreen permissions, file download/import UI and physical Chromebook behavior require follow-up testing. See QA.md.
