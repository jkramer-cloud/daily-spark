# Daily Spark — Batch 9C (v0.9c)

Small challenges. Daily progress. A standalone PlayForge classroom bell-ringer app.

## Run / publish

Keep `index.html`, `style.css`, `bank.js`, `expansion.js`, `expansion-9b.js`, `expansion-9c.js`, `music.js`, `design.js`, `health.js`, `practical.js`, and `app.js` together. Open index.html in a browser that allows local HTML files, or host the folder on a static web server. For GitHub Pages, create a separate repository named `daily-spark`, upload these files to its root, and select Settings → Pages → Deploy from a branch → main → / (root). Intended URL: https://jkramer-cloud.github.io/daily-spark/ (not deployed by this package). Do not overwrite the PlayForge homepage or activities catalog with these files. The app includes a Back to PlayForge link.

## Classroom features

- Grammar Detective: identify the erroneous word or phrase, then choose a correction, with an explanation.
- Timeline Challenge: arrange four events from earliest to latest; dates appear after positions are confirmed.
- Science Sequence: arrange four stages along a specified path or process.
- Vocabulary Connections: match four cross-curricular terms to shuffled definitions, with correct matches locked.
- Geography Challenge: multiple-choice practice in physical and human geography, map skills, and Washington/Pacific Northwest geography. This release uses text-based questions, not interactive maps.
- Graph Detective: interpret rendered bar and line graphs, with labeled simulated data and an optional accessible data table.
- Paragraph Builder: arrange four sentences into a coherent paragraph using sequence, transitions, evidence, counterarguments, and conclusions; read the completed paragraph after solving.
- Variable Detective: identify independent, dependent, and explicitly controlled variables in hypothetical experiments.
- Digital Detective: scenario-based practice in phishing, account security, privacy, file formats, spreadsheets, source evaluation, AI literacy and digital citizenship.
- Rhythm Builder: choose the single missing note or rest in rendered measures, including simple, compound and irregular meters; correct answers fill the missing symbol. This is duration arithmetic, not free-form composition or performance timing.
- Note Recognition: identify natural note letters on treble, bass and alto staves, including ledger lines, staff positions and exact pitches at higher levels.
- Music Terminology: interpret tempo, dynamics, articulation, repeats and other notation/performance terms.
- Color Connections: rendered traditional RYB wheel, palettes, RGB and idealized CMY mixing, saturation, lightness and contrast.
- Typography Detective: compare rendered type specimens, type families, weight, tracking, kerning, leading and alignment.
- Visual Hierarchy: compare paired mini-posters for scale, weight, alignment, contrast, proximity and whitespace.
- Anatomy Detective: identify organs, tissues, organ systems, and physiological functions, with simplified organ location diagrams.
- Muscle Match: identify major superficial muscle regions, their actions, movement terminology and contraction physiology.
- Nutrition Sort: match nutrient roles, digestion, food science, label vocabulary and metabolism. No calorie targets, weight advice or good/bad food rankings.
- Career Detective: identify careers from workplace tasks and recognize transferable planning skills; no wage or credential claims.
- Budget Builder: calculate costs, savings, unit prices, discounts, hypothetical tax and fictional gross earnings with visual budget ledgers.
- Measurement Challenge: read rendered metric and fractional-inch rulers, including offset starts, plus questions on conversions, area, volume, scale, tolerance, resolution and cutting loss. Rulers are not physical measuring tools; use their marked intervals. Text marker descriptions are available.
- Spanish Vocabulary: match four Spanish words or phrases with English meanings across themed and mixed-review rounds.
- Translation Tiles: assemble model Spanish sentences from shuffled phrases; capitalization and punctuation guide the intended sequence. Other valid Spanish word orders or translations are not automatically recognized.
- Conversation Builder: choose an appropriate Spanish response in everyday, academic, and workplace scenarios and identify the English meaning of questions.
- Grades 5–6, 7–8, 9–12: 90–204 rounds per activity per band; 7,524 total across twenty-four activities.
- Daily: three rounds, deterministic per local calendar date and selected activity/grade. The expanded banks cycle after 30–68 consecutive calendar days, including weekends, depending on activity and grade band. The selected bank count and cycle length appear on the setup screen.
- Practice: shuffled rounds without repeats within each full bank cycle; the remaining queue is stored locally when storage is available. An immediately repeated item at a cycle boundary is prevented. Separate tabs can have independent in-memory state.
- Correct positions remain locked even when resetting other positions. Use click/tap cards and numbered slots, or desktop drag-and-drop. Hint and retry feedback are available.
- Teacher-shareable links select subject, grade and mode; use the deployed HTTPS page when sharing with students. Projector mode enlarges the activity on larger displays.
- Daily completion history is stored in browser localStorage only. No sign-in, remote gradebook, data sync or tracking. Clearing site data resets history. In-progress rounds are not saved. Practice session statistics are session-only; the question queue is saved separately.

## Content and limitations

Content is authored for a general middle/high-school audience; the grade bands are broad and not a certified curriculum alignment. `bank.js`, `expansion.js`, `expansion-9b.js`, and `expansion-9c.js` contain the answer keys, explanations, and timeline dates for teacher review. The bank was checked for structure and playable answers, not independently source-verified or reviewed by subject teachers. Scientific processes use simplified, explicitly framed sequences. All assets are local; selected Noto Music glyph outlines are acknowledged in NOTICE.md. No font file is bundled. Music notation is rendered using SVG. No audio or rhythm playback is included.  no external libraries or account services are used. Browser navigation in the test environment was restricted; see QA.md for actual test scope.

## Next batch

Batch 10 (teacher customization) is the next planned phase. This 9C release brings every activity and grade band to at least 30 consecutive calendar days. PlayForge hub integration is intentionally deferred; no hub files are changed.

Design specimens are original HTML/CSS/SVG. Color swatches are illustrative, not pigment-mixing or print-calibration tools. Activities emphasize visual recognition rather than full design editing. Exact type appearance depends on installed browser fonts. A full nonvisual equivalent for visual tasks and independent teacher review remain outstanding.

Batch 6 illustrations are original, simplified front/back schematic regions, not anatomical atlases or medical guidance. Content is general education, not individualized health advice. Independent health/science teacher review and full nonvisual accessibility equivalents remain needed.

Batch 7 budgets use fictional values and stated assumptions, not personalized financial advice or current prices/tax rates. Career descriptions are illustrative, not exhaustive job profiles. Rulers are original SVG diagrams with exact tick positions and a text equivalent.

Batch 8 uses Spanish as the initial world language, with broad grade bands rather than formal proficiency levels. Activities are text-based and focus on reading, vocabulary, grammar and dialogue choices; no microphone, audio, translation service, or speech assessment. Regional vocabulary varies. Independent Spanish-teacher review remains needed.


## Batch 9B expansion

All 4,518 prior rounds are preserved byte-for-byte in bank.js and expansion.js. expansion-9b.js appends 1,908 rounds, including new subject content, mixed retrieval, and procedural variants. They are playable rounds, not 1,908 distinct curriculum concepts. Note Recognition adds adjacent staff-step exercises; typography uses different text specimens; color adds calculated luminance contrast comparisons; graph, budget, and measurement add new operations. All activities keep their original modes, controls, and local storage keys. Installing the expanded bank changes date-to-round mapping and initializes the practice queue when its saved size differs. Prior completion records retain their key.

| Activity | Grades 5–6 | Grades 7–8 | Grades 9–12 | New rounds |
|---|---:|---:|---:|---:|
| grammar | 60 | 57 | 60 | 33 |
| timeline | 90 | 90 | 90 | 90 |
| science | 78 | 78 | 78 | 54 |
| vocabulary | 84 | 84 | 84 | 72 |
| geography | 72 | 69 | 69 | 66 |
| graph | 168 | 168 | 168 | 144 |
| paragraph | 57 | 57 | 69 | 27 |
| variable | 72 | 72 | 72 | 72 |
| digital | 54 | 54 | 54 | 18 |
| rhythm | 156 | 162 | 168 | 144 |
| notes | 72 | 102 | 204 | 189 |
| musicterms | 69 | 72 | 72 | 69 |
| color | 72 | 72 | 69 | 69 |
| typography | 54 | 54 | 54 | 36 |
| hierarchy | 84 | 84 | 84 | 108 |
| anatomy | 72 | 72 | 72 | 72 |
| muscle | 72 | 72 | 69 | 69 |
| nutrition | 84 | 84 | 84 | 72 |
| career | 72 | 72 | 72 | 72 |
| budget | 168 | 168 | 168 | 144 |
| measurement | 168 | 168 | 168 | 144 |
| spanishvocab | 84 | 81 | 84 | 72 |
| translation | 57 | 57 | 57 | 27 |
| conversation | 63 | 63 | 63 | 45 |

See QA.md for test scope and outstanding review. Source data and counts are included for teacher review. No repository creation, publication, or PlayForge integration has occurred.


## Batch 9C release details

Added 1,098 rounds across 55 grade banks in 19 activities. All 6,426 earlier records are unchanged. New questions include authored scenarios and terminology, controlled contextual variants, cross-grade foundational review, and visual recognition variations. Different grade banks may share content, and some topics recur in different tasks. The total is a count of playable records, not unique concepts. The daily rotation is 30–68 consecutive calendar days (including weekends), and exact daily date mapping changes when a bank grows. Practice queues for expanded banks reinitialize.

| Activity | Added | Total | Daily cycle (days) |
|---|---:|---:|---:|
| grammar | 93 | 270 | 30 |
| timeline | 0 | 270 | 30 |
| science | 36 | 270 | 30 |
| vocabulary | 18 | 270 | 30 |
| geography | 60 | 270 | 30 |
| graph | 0 | 504 | 56 |
| paragraph | 87 | 270 | 30 |
| variable | 54 | 270 | 30 |
| digital | 108 | 270 | 30 |
| rhythm | 0 | 486 | 52–56 |
| notes | 18 | 396 | 30–68 |
| musicterms | 57 | 270 | 30 |
| color | 57 | 270 | 30 |
| typography | 108 | 270 | 30 |
| hierarchy | 18 | 270 | 30 |
| anatomy | 54 | 270 | 30 |
| muscle | 57 | 270 | 30 |
| nutrition | 18 | 270 | 30 |
| career | 54 | 270 | 30 |
| budget | 0 | 504 | 56 |
| measurement | 0 | 504 | 56 |
| spanishvocab | 21 | 270 | 30 |
| translation | 99 | 270 | 30 |
| conversation | 81 | 270 | 30 |
| **Total** | **1,098** | **7,524** | **30–68** |

Next: Batch 10, teacher customization. No repository or PlayForge hub changes are needed yet.
