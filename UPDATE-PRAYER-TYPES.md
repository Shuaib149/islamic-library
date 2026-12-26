# Types of Prayer in Islam

Added `prayer-types.html` as an editorial learning page, using the existing library theme, header, article layout and reading links. It summarises the topics in the user-supplied prayer guide using fresh wording. No original publisher branding, author credit, external resource links or source PDF are included on the new page.

The page covers prayer classifications and 15 prayer types or groups. It includes a daily fard-rakah table, an overview table, an on-page contents list and Quran/hadith reference notes. Links open existing Quran passages, in-prayer and after-prayer duas, Tahajjud and Istighfar collections, specific Fortress entries and the beginner guide's voluntary-prayer chapter. Related links are labelled separately from report references.

School differences are made explicit where relevant. Eid is not presented as having one universally agreed classification or takbir count. Prayer during danger is explained as an adaptation of obligatory prayer. The page does not claim to supply live prayer times or a complete practical manual.

Contextual incoming links are available from the Salah pillar in Understanding Islam, the Duas landing page and the Fortress introduction. Global navigation and existing reading URLs are unchanged. The page is included in the 43-URL sitemap, with dedicated metadata and 16 searchable section records.

## Maintenance

- Edit `sources/prayer-types.json` for explanations, local reading links and report-reference notes.
- `scripts/build-prayer-types.cjs` builds the page from the existing learning-page shell and refreshes its entries in `learn-data.js` without duplicating them.
- `prayer-types.css` supplies responsive tables and touch-friendly navigation within the existing theme.
- Run `node scripts/build-site.cjs` to rebuild the page, metadata, related links, sitemap and search index.
- Deploy the page, stylesheet, shared assets and regenerated data together. No changes were pushed.

## Validation

Verified all local destination files and on-page reference anchors, unique IDs, Quran and selected Fortress links, the beginner-guide page link, incoming links, search results and highlighted search passages. Checked keyboard activation of table links. Browser emulation at 320, 390, 844 and 1440 pixels passed in light and dark themes without horizontal overflow; navigation links retain 44-pixel touch targets. Both tables render within the page width. JavaScript syntax, whitespace and repeat-build stability checks passed. This is browser emulation, not physical-device testing or a scholarly certification.
