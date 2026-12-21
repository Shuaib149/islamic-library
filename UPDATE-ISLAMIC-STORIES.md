# Stories update

The Stories section now uses the three supplied illustrated HTML pages, adapted to the existing MuslimDuas header, navigation, fonts, emerald/gold palette, theme settings and footer.

The parent stories.html page contains three equal-height choices and a small closing note explaining the adaptations for children and young people and referring readers to the cited hadith or Quran ayah for exact wording. Each choice opens one story only, including its illustrations, narration, moral, lessons, reflection questions and supplied references. Previous stories.html#… bookmarks redirect to the corresponding new page, preserving search highlights.

“Islamic Stories” is now labelled “Stories” throughout the website and shared search. The searchable story text and links have been refreshed.

New files to include when uploading:
- the-three-men-and-the-test-of-gratitude.html
- the-man-and-the-thirsty-dog.html
- the-prophet-and-the-sick-young-boy.html
- stories.js
- story-art/ (three local WebP illustrations)

Also upload all changed root HTML files, stories.css, stories-data.js, catalog.js, site-shell.js, library.js and search-index.json, along with any earlier uncommitted website updates. No ZIP is needed.

Content and source links are carried over from the supplied HTML. They are labelled as retellings and educational reflections, rather than verbatim hadith translations.

## Illustrated cards and vertical contents menus

All story contents menus stack vertically on desktop and mobile. Every parent-page story card has a related illustration from that story, with equal image proportions.

For every future story, add its local illustration to story-art/ and its image metadata to stories-data.js: image.src, image.alt and image.position. Position selects a quadrant of the supplied four-panel illustration (0 0, 100% 0, 0 100%, or 100% 100%). Then run `python3 scripts/build-story-cards.py`. This builds the card grid for all stories and refuses to build if a story lacks its image or description. Keep the existing theme and include the new page in the search index when adding its story data.

## Added: The Three Men Trapped in a Cave

The fourth story uses the newly supplied HTML and illustration, preserving the narration, morals, lessons, reflection questions and references. It shares the existing theme, vertical contents menu and responsive story layout. Its illustrated card is on the parent Stories page and its text is included in the search index. Include the new HTML file and story-art/the-three-men-trapped-in-a-cave.webp when uploading, as well as the changed story data, parent page, search index and shared search cache references.

Checked that the supplied story content and image are preserved, local links and section anchors resolve, and all four illustrated cards and search entries are present. Browser preview was unavailable in this session.

## Added: The Thousand Dinars Across the Sea

The fifth story uses the supplied HTML and illustration, preserving the narration, morals, lessons, reflection questions and Sahih al-Bukhari 2291 reference. It follows the existing shared theme, favicon and vertical contents menu. The parent Stories page now has five illustrated cards, and all five stories are included in search.

Include the new the-thousand-dinars-across-the-sea.html and story-art/the-thousand-dinars-across-the-sea.webp files when uploading, together with the changed story data, parent page, search index and shared search cache references. Story text, local assets, anchors, card count and search records passed checks. Browser preview was unavailable in this session.

## Added: The Cloud That Watered a Garden

Added the sixth story using the supplied narration, morals, lessons, reflection questions, Sahih Muslim 2984a reference and four-panel illustration. It uses the shared vertical menu, compact styling, favicon and one Cloudflare analytics snippet. Its related image card appears on the parent Stories page and its text is included in search. Upload the new the-cloud-that-watered-a-garden.html and story-art/the-cloud-that-watered-a-garden.webp along with the changed story data, parent page, search index and HTML cache references. Local links, anchors, assets, analytics configuration, story card count, search records and JavaScript syntax passed checks.
