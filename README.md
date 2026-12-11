# Daily Spark — Showtime v1.1

Student-first redesign of v1.0.1. Upload every extracted file to the root of the existing `daily-spark` repository, replacing matching files. No main PlayForge catalog update required. Existing data and teacher configuration formats are unchanged.

- Play today’s challenge: a deterministic three-round mixed-subject session for the chosen grade and local date.
- Surprise me: a fresh randomized three-round mixed-subject session (repeat avoidance is within a session, not across surprise sessions).
- All 24 activity cards appear by default; clicking a card launches it. Expand Play options to choose grade (default 5–6) and daily/practice mode. Featured sessions always have three rounds.
- Teacher Setup, display preferences, projector, fullscreen, shared assignment links, and existing local progress remain available. A subject-specific link still shows the selected challenge with a Start button.
- The scoreboard counts solved rounds and first-try wins (without hints), not competitive points. Sound is optional, off on a fresh browser. It plays a short generated chime, not music. Reduced motion preferences remain respected.
- Mixed sessions have copyable completion summaries but do not add to individual subject daily-completion history. Existing individual daily/practice rules are unchanged.

No accounts, server tracking, or verified grades. Use the included teacher guide for the existing configuration tools. See QA.md for this release's test scope.
