# Scheherazade New font update

The Arabic font is now Scheherazade New 4.500, matching the user's identified reference. It is used consistently across Arabic Duas, Quranic Duas, Daily Dhikr, other editable Arabic, search excerpts and the correction review.

The official regular and bold webfonts and their SIL Open Font License are bundled locally. No external font connection is required. Existing font sizes (36px desktop / 32px phone), line spacing, theme, colors, structure, religious text and English meanings are unchanged. Printed book scans retain their original type. No site ZIP was created.

Upload/replace into your existing Synology `web/muslim_duas` folder:

- All seven root `.html` pages.
- `reviews/quran-70-review.html`.
- `arabic-font.css`.
- `fonts/ScheherazadeNew-Regular.woff2`.
- `fonts/ScheherazadeNew-Bold.woff2`.
- `fonts/OFL-ScheherazadeNew.txt`.

Keep all remaining assets. Refresh after upload; the font stylesheet uses cache version 17.

Validation: the font covers all 76 Arabic characters/marks in the three content datasets. The 2:128 comparison verse was checked in the browser at the existing reading size. Font files are official unmodified SIL release assets; checksums are recorded in FONT-NOTE.md.

Official source and licensing information: https://software.sil.org/scheherazade/download/ .
