# Local Lora and Noto Sans typography

Lora now styles headings and the MuslimDuas wordmark. Noto Sans styles Latin reading text, translations, menus, forms and other controls. Noto Sans Tamil and Noto Sans Devanagari provide the matching Tamil and Hindi reading faces. Existing type sizes, reading-size preferences, colours and layout structure are retained.

## Implementation

- `typography.css` defines the local font faces and shared `--font-heading`, `--font-reading` and `--font-ui` families.
- Existing stylesheet family declarations use those variables, so individual page components no longer switch between Georgia and Arial for Latin text.
- Arabic font declarations, shaping settings, direction and source text are preserved. Arabic and Urdu elements retain legacy family variables so the new Latin typography does not replace their reading fonts.
- Font files are unmodified variable WOFF2 subsets from the Google Fonts CSS API. Local files cover Latin/extended Latin, Tamil and Devanagari; normal and italic Latin faces are included. Ten files total approximately 706 KiB. Font URLs, sizes and checksums are recorded in `fonts/typography-manifest.json`; each family's SIL Open Font License is included in `fonts/OFL-*.txt`.
- The two normal Latin faces are preloaded. Other subsets and italic faces load when needed. There are no external font requests at runtime.
- The existing site builder inserts a single typography block on every root reading/application page and updates stylesheet versions. The redirect fallback uses a root-relative stylesheet link so nested old URLs remain safe.
- Offline dependency discovery follows the local font URLs in the stylesheet; the installable app shell also includes all ten fonts. The shell cache version is updated without deleting saved bookmark records or offline reading records.

## Maintenance

Run `node scripts/build-site.cjs` after editing templates. Keep `typography.css`, the font files and their notices together when publishing. Font changes affect HTML text; images of original printed book pages keep their original typography.

## Validation

Layout checks cover all 45 sitemap destinations plus Saved Bookmarks, Offline and the legacy reader at 320px, 390px, 844px landscape and 1440px desktop widths. Further checks cover both themes, font rendering, preserved Arabic/Urdu families, translation selection, reader controls and downloaded readings with the network disconnected. These checks use browser emulation; they do not represent physical-device certification.

No changes have been pushed.
