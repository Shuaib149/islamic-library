# Translations, review notes and collection control alignment

- Moved the Fortress collection-wide “Reference & transliteration review” below all reading entries, styled as a small 12px note with its existing expandable explanation.
- Renamed “Meaning as supplied” to “Translation” throughout the Duas views; the Quranic Duas translation heading also uses “Translation”.
- Removed the repeated “Reference as supplied · see text notes” footer from every individual dua collection entry. Actual source and narration sections remain available.
- Recovered nine supplied translation paragraphs that had been grouped incorrectly with reference/narration text. These include the full English translation of al-Baqarah 2:285–286 in Before Sleep #3 and Ruqyah #3.
- Added the missing Surah al-Ikhlas translation after Salah, a translation of the displayed Sajdah/Mulk opening excerpts (full translations remain at the Quran links), and the omitted opening praise in In Salah #24. Every one of the 102 entries now has a Translation section.
- Added collapsed Translation sections to the previously untranslated Arabic Duas entries. Reused 70 exact matching local Quranic Duas/Quran translations and added 14 English translations of the displayed Arabic excerpts. All 86 Arabic Duas entries now have English translations. Existing Arabic display, original source text and disputed-narration warning are preserved. See `reviews/dua-translations-review.md` for provenance.
- Corrected the individual collection filter layout explicitly: the search field and section selector have equal 44px heights and identical top/bottom edges on desktop. Labels have matching spacing. This applies to After Salah, In Salah, Before Sleep and Ruqyah; mobile layouts stack the controls consistently.
- Updated local collection search, Duas hub search, library search and the global index to include added translations. Refreshed asset versions for browsers that cached the earlier controls.

## Validation

JavaScript syntax and whitespace checks passed. Data checks confirmed unchanged supplied originals and Arabic text. Browser checks confirmed 13/13, 52/52, 18/18 and 19/19 collection entries have Translation sections; 86/86 Arabic entries have translations; the full Baqarah translation is visible under the correct heading; the repeated reference label is absent; the Fortress review is below the entries; and matching-word links expand and highlight a newly added translation. All four collection pages have 44px controls and no horizontal overflow at 390px mobile width. No browser console errors were observed.

## Upload

Upload all changed application files together, including all changed root HTML files, `form-controls.css`, `fortress.css`, `duas.js`, `duas-hub.js`, `dua-collection.js`, `dua-collections-data.js`, `arabic-duas-data.js`, `catalog.js`, `site-shell.js`, and `search-index.json`. Include the review note if desired. Exclude `.DS_Store`.

Changes are local; no commit, push or ZIP was created.
