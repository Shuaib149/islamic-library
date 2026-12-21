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
