# Illustrated Hanafi wudu and Salah guide

Added `hanafi-prayer-guide.html`, clearly labelled **Hanafi school** in the banner, scope note, section headings and illustration captions. Links from Understanding Islam and Types of Prayer introduce it as a Hanafi guide. Other recognised schools are not presented as incorrect.

The guide has eight wudu steps and an eight-stage example of a two-rakah prayer performed alone. Wudu's four obligatory acts are distinguished from the fuller recommended sequence. The prayer section distinguishes the two-rakah example from longer fard prayers, Witr and following an imam. Existing Arabic, transliteration and meanings are reused from the In-Salah and Fortress collections with links back to their context; al-Fatihah and al-Ikhlas link to the Quran reader.

Hanafi teaching sources are linked in the guide, covering the wudu sequence, head wiping, prayer method, men's/women's postures and recitation behind an imam. This is an introductory editorial guide, not a claim of a new scholarly certification.

## Illustrations

Created using the built-in `image_gen` tool, with targeted edits after visual review and the user's correction of the men's seated legs. The rejected raised-knee draft is not used on the website. Seated male figures now show both knees down, the left foot laid flat underneath and the right foot upright behind the body. The bowing and first-salam pictures were also adjusted.

Six 1254 × 1254 WebP sheets contain 24 panels:

- `guide-art/hanafi/wudu-a.webp`: hands, mouth, nose and face.
- `guide-art/hanafi/wudu-b.webp`: arms, head, ears and feet.
- `guide-art/hanafi/men-a.webp`: opening takbir, standing, bowing and standing after bowing.
- `guide-art/hanafi/men-b.webp`: prostration, sitting between prostrations, final sitting and salam.
- `guide-art/hanafi/women-a.webp`: corresponding women's standing-stage postures.
- `guide-art/hanafi/women-b.webp`: corresponding women's prostration and seated postures.

Exact generation and correction prompts are retained in `sources/hanafi-image-prompts.json`. The page uses labelled quadrants with descriptive accessible image names; the written instructions remain independently readable.

## Behaviour and maintenance

- Optional step-by-step controls, Previous/Next and Show all. Direct step links reveal the correct step even after filtering.
- Men's/women's illustration selector. Without JavaScript, all instructions and both labelled posture sets remain visible.
- Reading preferences apply to Arabic size, meanings/transliteration visibility and line spacing. Notes, saved folders, recent reading and explicit offline saving support the guide's stable URL and anchors.
- Offline dependency discovery now includes local images and inline background artwork so the guide's six illustration sheets are downloaded with the selected guide. This also covers other selected pages' local illustration assets.
- Included in the 45-URL sitemap, metadata, related reading and search. Existing content IDs, book links, bookmark keys and the homepage 404 fallback are unchanged.
- Edit instructions and references in `sources/hanafi-guide.json`; render logic is in `scripts/build-hanafi-guide.cjs`. Run `node scripts/build-site.cjs` to regenerate the guide and search entries without duplication.
- Deploy the guide, all six illustration files and changed/generated shared files together. No changes were pushed.

## Verification

Checked all guided steps, end-of-sequence controls, posture switching, hash links, Arabic disclosures, existing collection links, saved bookmark notes, search and offline illustration downloads. Browser emulation at 320, 390, 844 and 1440 pixels passed in light and dark themes. Maximum Arabic/translation sizes, spacious leading and hidden translation/transliteration settings were checked at 320 pixels. Without JavaScript all steps and both posture sets remained available. With networking disabled and ordinary HTTP cache cleared, the guide, all six illustration sheets and saved notes opened offline. Repeat builds, local links/IDs, syntax and whitespace checks passed. These checks do not constitute physical-device testing or a qualified teacher's review of each illustration.
