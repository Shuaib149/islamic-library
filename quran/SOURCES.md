# Quran sources and page mapping

The four supplied text files are reproduced unchanged in this folder. Their original notices are retained; Arabic source/usage notices are also embedded in the searchable catalogue. Quran text is from the [Tanzil Project](https://tanzil.net). English meanings: Mohammed Marmaduke William Pickthall. Urdu meanings: Fateh Muhammad Jalandhry. Transliteration: supplied en.transliteration file. Source checksums are recorded in source-manifest.json.

All four layers contain exactly the same 6,236 (surah, ayah) keys across 114 surahs. The digital reader does not use OCR as its Quran text. Arabic and translation strings are taken directly from the supplied files. The transliteration’s supplied bold/underline markup is rendered using only those allowed elements; its spelling is not silently rewritten. The supplied Arabic includes opening basmalahs inside the first ayah text where provided, so the reader does not generate an additional basmalah.

## Reference edition

The later supplied 15-Line-Standard-Quran-PDF.pdf supersedes Saudi-Quran-PDF.pdf. It contains 612 PDF pages: cover at PDF page 1, Quran content at PDF pages 2–611, and a closing supplication at PDF page 612. PDF page 611 also has closing supplication material below the final Quran verses; this is not included in the Quran text.

Reading pages 1–610 correspond to PDF pages 2–611. These are edition-specific page groups, not a claim that the file uses a 604-page Madinah layout. The reader always shows the corresponding PDF page number. page-map.json provides first and last verse references for every reading page.

The map was derived with local Arabic recognition and aligned to the supplied text. Low-confidence boundary cases were inspected against rendered scans. Four boundary corrections are documented below. Every supplied verse is included in at least one group, all groups remain in source order, and no verse is skipped between groups.

- Reading page 112 / PDF 113 starts at 5:23.
- Reading page 480 / PDF 481 starts at 41:25.
- Reading page 533 / PDF 534 starts at 55:39.
- Reading page 534 / PDF 535 starts at 55:67.

Some reference pages overlap in verse content, and some verses continue across page breaks. Complete verse text is shown on both relevant reading pages. Overlapping source ranges were retained, including 34:31–32 and 41:25–28; they were not forced into an assumed standard map.

## Responsive layout

The digital reader uses the existing local Scheherazade New font and original emerald/gold theme with gold arabesque border artwork. It follows the reference’s verse grouping while reflowing lines for the available screen width. It is not a facsimile or a promise of exactly 15 rendered text lines on every device. Open the linked original PDF for the exact printed line arrangement, typography and marginal marks. Source numbering is the supplied Uthmani verse numbering.

All scripts, fonts, source files and decorative artwork are local. External links are optional source citations; no internet connection is needed while the NAS is reachable. No audio or new religious commentary has been generated.

## Additional supplied translations

Six further translations are stored unchanged in `translations/source/`: Talal Itani and Saheeh International (English), Muhammad Farooq Khan and Muhammad Ahmed (Hindi), Einar Berg (Norwegian), Knut Bernström (Swedish), and the Tamil file credited to Jan Turst Foundation. The two supplied Hindi files were byte-identical; only one is imported. Source footers and SHA-256 checksums are retained in `quran-translations-data.js`.

Every imported translation is validated against all 6,236 original verse references. Only translation rows are extracted into the reader JSON files; their wording is preserved. These additions do not alter the original Arabic, Pickthall, Jalandhry, transliteration or reference page mapping. See [Tanzil’s translation collection](https://tanzil.net/trans/) for source information.

## Optional Tajweed colours

The reader can decorate the existing Arabic with published Hafs Tajweed annotations from [cpfair/quran-tajweed](https://github.com/cpfair/quran-tajweed), used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MuslimDuas adapts the annotation positions and assigns the display palette; the source dataset is not an independently reviewed MuslimDuas recitation edition. Every one of the 6,236 source verse references is mapped to the unchanged supplied text through explicitly enumerated character-representation differences. Any unknown mismatch stops generation. No replacement Arabic, alternate page map or new bookmark identifiers are introduced.

The colours are enabled by default, can be switched off, and have a colour guide and rule-name tooltips. A load failure falls back to the original readable text. The 610 reading-page ranges, all original characters and existing bookmarks are preserved. See [the full mapping policy, attribution and limits](./tajweed/README.md), [source manifest](./tajweed/source-manifest.json) and [alignment report](./tajweed/alignment-report.json). Rebuild locally with `node scripts/build-quran-tajweed.cjs`.
