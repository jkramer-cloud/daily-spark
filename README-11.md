# Daily Spark — v0.11 / Batch 11

Cumulative, static classroom bell-ringer application for grades 5–12. Contains 24 activities and 7,524 existing challenge rounds. No account, server, or external artwork download required. The new illustrated activity browser has nine subject categories, an All activities view, keyword search, selected-activity launch panel, and a secondary launch bar which floats only after the primary button scrolls above the viewport. The initial category follows the activity in a direct link (otherwise Language Arts). The selected activity is retained when filtering.

## Display preferences
Use Display settings in the header to choose larger interface text, high-contrast controls, reduced motion and compact cards. Preferences are browser-local if storage is available. Original instructional illustrations remain unchanged; these are interface enhancements rather than a full nonvisual alternative to visual questions. Explicit feedback labels supplement correct/incorrect colors. Keyboard focus, a skip link, and Escape-to-close behavior were added. No changes to scoring or question content.

## Classroom setup and deployment
All Batch 10 teacher features remain available: mixed activities, keyword filtering, grade presets, adjustable lengths, weekday/calendar/fixed/random rotation, nonpunitive timers, hints, assignment links, custom questions, presets, JSON import/export and self-reported completion summaries. See README-10.md for details and README-9C.md for the question library.

For a local preview use the separate self-contained HTML. For eventual GitHub Pages hosting, upload the full contents of this ZIP together at the same level (including polish.css and polish.js). Do not deploy just index.html. No repository or live PlayForge update has been made. Existing Back to PlayForge link retained from v0.10; verify its destination during Batch 12.

## Testing and limitations
See QA.md. Actual physical Chromebook, hosted URLs, persistent storage, native touch gestures, clipboard/file permissions, fullscreen, screen-reader and subject-teacher validation remain outstanding. The vector artwork is original subject-category illustration shared among cards in each category, not 24 individual illustrations. The daily cycles and 7,524-round content remain unchanged. All artwork is inline SVG and no font or external asset files were added.
