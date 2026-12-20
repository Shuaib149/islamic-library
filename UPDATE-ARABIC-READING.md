# Arabic Duas reading update

Upload/replace into your existing Synology `web/muslim_duas` folder:

- `duas.html`, `index.html`.
- `duas.css`, `duas.js`, `duas-data.js`, `arabic-duas-data.js`, `catalog.js`, `library.js`.
- `sources/arabic-only-duas-supplied.txt`, `sources/TANZIL-NOTICE.txt`.
- `reviews/QURAN-70-REVIEW.md` (updated record).

Keep the existing King Fahd fonts and all remaining assets. Refresh after upload; the changed page assets use cache version 15. No ZIP was created.

## Changes

- Arabic Duas text: 36px on desktop, 32px on narrow screens, with generous line spacing. Existing theme, colors, cards and King Fahd faces retained.
- Praise cards: removed English headings, group labels, reference footers and commentary. The disputed narration retains a clear Arabic label; source/review metadata remains available in the files and review record.
- English introduction and narration text use the available width rather than a 75-character maximum.
- Added the 70 attached passages as Arabic-only readings, bringing Arabic Duas to 86 entries. They have no English meanings or transliteration blocks. The corresponding previously reviewed Arabic is used to avoid broken font clusters caused by Persian/Indo-Pak letter codes and paste artifacts. Original supplied text remains archived and in the data. The longer supplied 35:34 reading is included in this Arabic-only view. The separately reviewed Quranic page and its English meanings are retained.
- Quranic page: the requested عَلَيۡنَا display form is used in 2:128, 2:250, 2:286, 7:126 and 20:45, retaining any following maddah. This form is present in the official King Fahd Hafs Quran document. Canonical source fields and all English meanings remain unchanged.
- Arabic-only search and global search include the added readings. The new readings are not falsely labelled as having newly verified references. Entry links wait for fonts before positioning the selected passage.

Validation: exact preservation of all 70 supplied originals; reviewed display readings; unchanged English meanings; Arabic-only praise presentation and Arabic dispute label; all new Quranic display characters supported by the Hafs face; browser checks of full-width introduction, enlarged cards, new Arabic-only readings and the requested word form.
