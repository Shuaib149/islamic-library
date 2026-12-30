# Tajweed colour layer

This directory adds display annotations to the existing supplied Arabic. It does not contain a replacement Quran, change the 610-page map, or change bookmark identifiers.

## Attribution and reuse

The annotation data is by **cpfair / quran-tajweed**, available at <https://github.com/cpfair/quran-tajweed>, licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). The upstream project is no longer actively maintained. The source manifest records the original download URLs and SHA-256 checksums. Annotation positions have been adapted to the supplied text; display colours are assigned by MuslimDuas. No new recitation rules are generated.

The accompanying reference text is from the [Tanzil Project](https://tanzil.net), under [Tanzil's text usage terms](https://tanzil.net/docs/text_license). It is retained unchanged inside `source/reference.txt.gz`, including its original notice, solely as the coordinate reference for the published annotations. The visible Arabic continues to come from the user's existing supplied text.

Both upstream files are stored as lossless gzip files, with no external fetch needed during a rebuild or reading session. `spans.json` is the generated display layer, about 1 MB. It is included when downloading a Quran favourite for offline reading.

## Mapping policy

`node scripts/build-quran-tajweed.cjs` regenerates the data using only local files. Add `--check` to verify that the checked-in outputs match, without writing files.

Each of the 6,236 source ayahs must match its existing (surah, ayah) reference. The mapper walks both texts in order, preserving every supplied character. It permits only these enumerated edition differences:

- Additional elongation strokes, pause signs, rub markers, sajdah signs and spaces in the supplied edition. These additions are retained and receive no guessed annotation.
- The older standalone hamza versus the supplied elongation-plus-combining-hamza representation.
- The older small ya versus the supplied elongation-plus-small-high-ya representation.
- The exact `صَىٰ` versus `صَـٰ` representation in the word in 12:39 and 12:41 only.

Every other difference stops the build. There is no fuzzy matching or shifting an annotation until it looks right. The original source annotations' start/end points are mapped through these explicit correspondences. Source offsets count Unicode code points; the builder verifies that supplied text uses BMP characters before emitting JavaScript string offsets.

All overlapping source rules are retained in source order. The final rule in an overlapping span supplies its visible colour, and the tooltip lists all rules. This preserves the source's overlapping annotations rather than inventing a new reconciliation of them. `alignment-report.json` records the numbers of annotations, differences and overlapping characters.

## Rendering and limits

The renderer slices the unchanged supplied strings into text nodes and inline spans. It adds no Arabic text, no markup taken from an external API, and no new verse numbers. Separate opening basmalahs use the corresponding beginning of the same original verse. Names are not recoloured by the site's decorative name highlighter while Tajweed is enabled.

The switch is enabled by default and stored with the existing reader settings. Turning it off restores the original display. Colours work in both normal and full-screen readers, with or without translations. A failed or invalid data load leaves the original Arabic readable and reports that colours could not load; retry is available through the switch.

These are the published source dataset's Hafs annotations, adapted for display; successful alignment verifies character placement and source preservation, not an independent scholarly certification of every upstream Tajweed ruling. Madd-at-stop markings come from that dataset; the interface does not infer a reader's chosen stopping points or calculate alternative connected-recitation rules. Colour is a reading aid, with the rule labels and source notes available to the reader.
