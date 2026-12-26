# The New Muslim Guide

Added as the eighth library book at `book-new-muslim-guide.html`.

The user supplied the 26-page Deen2u October 2026 edition. Its cover explicitly permits copying, printing and redistribution. The MuslimDuas reading edition retains source credit, original Arabic artwork, teaching passages and references. Navigation and resource descriptions were adapted to the features available on MuslimDuas. The original source's service promises were removed where they do not apply to this website.

The PDF has a MuslimDuas cover mark and page stamps. Its QR code and all active links use `https://muslimduas.com/`. Resource links also appear as accessible, clickable links beneath the relevant page images in the website reader.

## Maintenance

Public files include the PDF, cover, 26 page images and page index under `publications/`. The reader uses the existing chapter navigation, bookmarks, notes, recent reading, search and selected-page offline downloads. Existing book IDs and bookmark storage remain unchanged.

English search text is provided. The original Arabic font does not extract reliably, so Arabic remains in the original page artwork rather than being reconstructed from unreliable extracted text. The reader explains this limitation.

To regenerate the stamped edition from the supplied source:

```sh
python3 scripts/prepare-new-muslim-guide.py /path/to/new-muslim-guide.pdf
node scripts/build-site.cjs
```

The preparation script requires PyMuPDF, ReportLab, Pillow and the Arial font files identified in the script. It checks the source edition before applying layout-specific navigation edits. Review the rendered pages if the source changes.

Deploy the generated HTML, PDF, cover, all page images and index JSON together with the updated shared assets. The site build produces 42 canonical sitemap URLs and an eight-book search catalogue. Changes have not been pushed.

## Verification

- Reviewed a contact sheet of all 26 stamped pages and individual resource pages.
- Compared 17 unchanged body regions against the source at twice the PDF resolution; the rendered pixels match, including the Arabic prayer pages.
- Decoded the new QR code and checked that PDF link targets are internal website URLs.
- Checked chapter links, search, Next/Previous, full screen, landscape fit width, bookmarks, notes and Continue reading in browser emulation at 320, 390, 844 and 1440 pixel widths, in light and dark themes. No horizontal overflow or runtime errors were observed.
- With the preview server stopped and ordinary browser cache cleared, opened a downloaded guide page, chapter list and saved note successfully.
- Rebuilt the site and checked modified JavaScript syntax and whitespace.

These are browser emulation checks, not physical-device testing or a scholarly review of the original guide.
