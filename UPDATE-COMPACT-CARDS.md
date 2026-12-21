# Compact cards throughout MuslimDuas

Added compact-cards.css as the last shared stylesheet on all 19 root HTML pages. It reduces outer padding, inter-card gaps, paragraph and heading margins, source/detail spacing and excess ornamental whitespace. It covers Quranic/Arabic duas, all dua collections, Duas for Every Feeling, Urdu prayers, Fortress entries, the Adhkar directory and morning/evening reading sessions. Collection choices, homepage cards, story choices, book/search cards and story section panels use leaner spacing too.

Reading fonts, text sizes, Arabic line heights, vowel marks, font-size sliders, counters and navigation button sizes are retained. Card heights remain content-driven so long prayers and enlarged text can expand. Existing palette and border accents are preserved.

Checked that the stylesheet is included exactly once and last on every root page, that it covers each reading-card family and that it introduces no fixed reading-card heights, clipping, reading font or line-height changes. git diff --check passed. Visual browser checks were unavailable because the browser helper could not start.

Upload compact-cards.css and the changed HTML pages. No prayer content, JavaScript behavior or deployment settings were changed; no ZIP was created.
