# The Jar of Gold and the Two Honest Men

Added `the-jar-of-gold-and-the-two-honest-men.html` from the supplied HTML. Its narration, subheadings, moral, lessons, reflection questions and source note are preserved. The maintained story-page shell supplies current navigation, search, sharing, related reading, correction reporting and recent-reading support.

Four illustrations were created with the built-in `image_gen` tool. Existing story artwork was used as a style reference, followed by each preceding scene as a character reference. The buyer wears indigo and cream, the seller ochre and rust, and the adviser ivory and olive. The setting and earthenware jar are consistent. The last scene depicts advice being given, without adding a completed marriage or charity distribution to the narration.

## Saved artwork and prompts

- `story-art/the-jar-of-gold-and-the-two-honest-men/01-discovery.webp`
- `story-art/the-jar-of-gold-and-the-two-honest-men/02-honest-men.webp`
- `story-art/the-jar-of-gold-and-the-two-honest-men/03-fair-decision.webp`
- `story-art/the-jar-of-gold-and-the-two-honest-men/04-wise-advice.webp`

All four are 1672 × 941 pixels, converted to WebP for the website. Exact final prompts and generation mode are recorded in `sources/jar-of-gold-image-prompts.json`. Generated PNG originals remain in the image-generation output folder.

## Integration

The Stories listing now has seven entries. Its card uses the discovery scene. The home-page count derives from the updated story data. The new story is included in search, the 44-URL sitemap, recent reading and reviewed topic connections. Existing story URLs remain unchanged.

The site build now regenerates the Stories card grid directly from `stories-data.js`, supporting both existing four-panel illustrations and new separate images. New story images use native image elements with alternative descriptions, explicit dimensions and lazy loading after the cover. Story metadata uses the correct title and artwork.

Run `node scripts/build-site.cjs` after editing story content. Deploy the new HTML, four WebP files and all regenerated/shared files together. No changes were pushed.

## Checks

- Compared all supplied prose sections against the compiled page; the writing is preserved.
- Compared the narration with the linked Sahih al-Bukhari 3472 report.
- Reviewed each generated scene for character, jar, style and narrative consistency.
- Verified seven story cards, the home-page count, new search result, search highlighting, canonical/social metadata, source reference, section links and recent-reading entry.
- Browser emulation at 320, 390, 844 and 1440 pixels passed in light and dark themes. All four images loaded without distortion or horizontal overflow; keyboard section links worked.
- Repeat build is stable; JavaScript syntax and whitespace checks passed.

These are browser emulation checks rather than physical-device tests.
