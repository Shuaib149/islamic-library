# Direct passage search, bookmark alignment and matching Back icons

Upload the following files into the existing Synology website folder, keeping their names:

- passage-search.js (new)
- site-shell.js
- site-shell.css
- go-top.js
- morning-evening.js
- All eleven updated HTML files: index.html, books.html, duas.html, dua-collection.html, fortress.html, dhikr.html, morning-evening.html, morning-evening-review.html, quran.html, prophetic-medicine.html, reader.html.

Refresh your browser after uploading. The existing search-index.json is still required and is unchanged.

Search results now include the search phrase in the destination link. The destination opens the specific entry, highlights matching words and scrolls the first match into view below the sticky menu. Matching collapsed text is expanded. Quran searches can reveal the matching optional translation. “Clear highlights” removes the temporary marks.

Scanned book images are preserved. Al-Lu’lu’ wal-Marjān matches appear in a separate, clearly labelled OCR reading-aid panel alongside the scan; Prophetic Medicine matches appear in its existing OCR panel. OCR is not an exact transcription and should be checked against the scan.

The homepage bookmark backup/restore section is a separate aligned card. In-page Back links now use the same SVG arrow as the floating Back button.

Verified: live search click-through and highlights in Books, Duas, Fortress, Adkhar and Quran; preservation of collection/session parameters; hidden translations revealed; clearing highlights; the new In Salah collection; Prophetic Medicine OCR; bookmark expansion and matching icons; mobile passage positioning without horizontal overflow. Existing theme/font retained. No ZIP created.
