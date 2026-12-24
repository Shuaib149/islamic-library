# Added publications

Four supplied PDFs remain unchanged, with original cover thumbnails and author/publisher credits. The shared reader now displays all 451 original pages with chapter navigation, whole-book search, previous/next and jump controls, zoom, reading resume and page bookmarks. Direct Open PDF and Download PDF links remain in About this book & credits. Bookmarks also appear in Saved Bookmarks.

| Title | Author | Translator | Publisher | PDF pages |
| --- | --- | --- | --- | --- |
| Qur’an 30 for 30: Thematic Tafsir | Dr. Omar Suleiman and Sh. Ismail Kamdar | — | Yaqeen Institute for Islamic Research | 246 |
| Changed by the Qur’an | Mohammad Elshinawy | — | Yaqeen Institute for Islamic Research | 104 |
| A Dua Away: A Companion Journal | Dr. Omar Suleiman | — | Yaqeen Institute for Islamic Research | 53 |
| 40 Prophetic Hadiths on Health & Well-being | Professor Dr. Ḥasan al-Shāfiʿī | Dr. Hatem al-Haj | Yaqeen Institute for Islamic Research | 48 |

Credits and edition years were verified from the PDFs’ cover and publication pages. Design, typesetting and illustration credits are included on the reading pages. Source PDFs retain their original publication and copyright pages.

Book metadata is searchable through the shared library search. Each reader searches the extracted text across every page of that book. Extraction can contain errors, particularly in Arabic; original page images remain the reading reference.

Validation: exact SHA-256 comparison of all four supplied PDFs against website copies; cover inspection; browser checks of shelf covers at 390px/1440px and each book page at 390px; author/publisher/translator credits; PDF response and download links; JavaScript syntax; git diff --check.

## Reader and Stories verification

Browser checks passed for all four readers: chapter destinations, search, page controls, bookmarks, Saved Bookmarks integration, contained zoom, direct page links and dark theme. Stories cards were checked for clipping, text wrapping and page overflow at 320px, 390px, 768px and 1440px. All 451 image assets and navigation destinations exist.

To regenerate book assets on macOS, run `swift scripts/build-publication-pages.swift`, then `python3 scripts/build-publication-chapters.py`. This preserves the source PDFs. The chapter mappings follow the supplied contents pages and hadith headings.
