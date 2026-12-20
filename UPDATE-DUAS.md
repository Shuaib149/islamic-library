# Approved Quranic corrections and mark placement

The approved Arabic reference excerpts are now applied to all 70 Quranic Duas. All existing English meanings and verse references are unchanged. Only the two approved non-Quranic prefixes were removed from the Quran-excerpt transliterations. Their original invocations remain identified separately. The short 35:34 excerpt remains short.

Durood Ibrahim now cites Sahih al-Bukhari 3370. Its wording and English meaning are unchanged. Tirmidhi 3477 remains attached to the introductory etiquette narration. Disputed narrations keep their labels.

## Quranic marks

The existing King Fahd Naskh font remains for general Arabic. Whole Quran quotations now use the Complex's dedicated Unicode Hafs v3.0 font. This corrects the misplaced superscript-alif/shadda/fatha stack, including the example in 23:94, without deleting marks, changing the source text, or positioning individual marks by hand. Both font files are unmodified and bundled locally. The Hafs face covers all Arabic characters in the 70 approved excerpts. Theme, page structure and reading-size CSS are unchanged.

## Upload into Synology

Copy these from this folder into your existing `web/muslim_duas` folder, preserving the relative paths:

- All seven root `.html` pages.
- `duas-data.js`, `arabic-duas-data.js`, `duas.js`, `catalog.js`, `library.js`, `dhikr.js`, `arabic-font.css`.
- New `fonts/KFGQPC-Hafs-v3.ttf` and `fonts/KFGQPC-Hafs-LICENSE.txt`.
- `sources/TANZIL-NOTICE.txt`.
- `reviews/quran-70-review.html`, `reviews/QURAN-70-REVIEW.md`, and `reviews/QURAN-70-PREAPPROVAL.md`.

Keep the original King Fahd Naskh font, fallback fonts, scans, bookmark files, and other assets. Refresh the browser after upload. No site ZIP has been created. The vendor font archive was used only to obtain the official font; it is not part of the site deliverable.

## Validation

All 70 applied Arabic excerpts match the approved proposals and their source ranges. All 70 English meanings and references compare unchanged against the pre-correction snapshot. Arabic character coverage, original Naskh font integrity, script syntax, unique global search records, and local file links were checked. Browser checks confirmed 23:94 rendering, the Bukhari 3370 citation, the disputed-attribution label, and the updated applied-corrections review.
