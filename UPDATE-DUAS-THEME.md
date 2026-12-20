# Duas collections, Adkhar name and appearance update

Upload the following files into the existing Synology website folder, keeping the names and folder paths. No ZIP is needed.

New files:

- theme.js
- theme.css
- dua-collection.html
- dua-collection.js
- dua-collections-data.js
- duas-hub.js
- sources/after-salah-supplied.txt
- sources/in-salah-supplied.txt
- sources/before-sleep-supplied.txt
- sources/ruqyah-supplied.txt

Updated files:

- index.html
- books.html
- duas.html
- fortress.html
- dhikr.html
- quran.html
- reader.html
- prophetic-medicine.html
- morning-evening.html
- morning-evening-review.html
- duas.js
- duas.css
- dhikr.js
- catalog.js
- library.js
- app.js
- go-top.css

Keep all other files, fonts, Quran data, scans and scripts. Refresh the browser after upload. The URL dhikr.html remains unchanged; the visible label is now Adkhar. Existing bookmarks, reading positions and custom plans retain their storage keys.

## Duas library

The recreated Duas landing page contains eight collections: Arabic Duas, Quranic Duas, After Salah, In Salah, Before Sleep, Ruqyah & Illness, Duas for the Heart, and Urdu Duas. Search spans the supplied text across existing and new collections. Original Arabic/Quranic entry links continue to open the corresponding section.

The four new collections contain 13, 52, 18 and 19 supplied entries respectively (102 in total). Each collection keeps original order, a table of contents, full-text search, section filters, expandable transliteration/meanings/source notes, and Arabic size control. New bedtime titles and grouping labels are editorial navigation aids and are distinguished from supplied text. Ruqyah titles remain supplied titles; importing a collection does not independently verify its narrations, benefit claims or medical efficacy.

Surah al-Sajdah and Surah al-Mulk shortcuts use the local Quran reader at quran.html#verse-32-1 and quran.html#verse-67-1. No external Quran service is needed.

Duas for the Heart is the new name for the future emotion-related collection. It is empty and explicitly awaits supplied content. Urdu remains pending.

## Source gaps

The After Salah attachment repeats the heading After Salah #8. One entry contains Arabic alone, and the next contains al-Nas Arabic alongside transliterations and meanings for the three Quls. Al-Falaq Arabic is missing from this extract. The text is retained and flagged; links to the local Quran provide the full Surahs without silently modifying the supplied entries.

Several Ruqyah narrations end with an ellipsis. Those gaps are flagged and not reconstructed. The supplied disputed-grading note and the existing dispute surrounding the sevenfold Hasbiyallah report remain labelled. New reference notes are presented as supplied, not certified as independently reviewed. Four exact source attachments are retained in sources/.

## Appearance

Theme options in the header are System, Light and Dark. System is the default and follows device appearance changes. An explicit choice is saved on this browser and carries across the site. The original book reader now uses the same setting. Original book-page scans are not inverted or recoloured. All theme assets are local, and the existing emerald/gold design and Scheherazade New Arabic font are retained.

## Validation

All 102 entry bodies and rendered text blocks were compared with the supplied files (whitespace differences only for display grouping). Collection counts, search and section filters, both local Quran shortcuts, pending content, legacy Arabic/Quranic sections, theme persistence, simulated system-theme changes, book-reader theme integration, and phone widths were checked.
