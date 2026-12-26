# Dedicated pages and search metadata

The existing design and readers are shared by all pages. Dedicated HTML is
checked into the site, so the current GitHub Pages publishing setup still works.

## Rebuild after a content change

Run from the site folder (Node.js is the only requirement):

    node scripts/build-site.cjs

Commit the generated HTML, `page-routes.js`, `site-pages.json`,
`search-index.json`, `sitemap.xml` and `robots.txt` with the content change.
No browser, package installation, server build or external service is required.

- Edit collection text in the existing data files, and layout in the existing
  templates (`dua-collection.html`, `duas.html`, `publication.html`, etc.).
- Generated pages are marked with `meta[name=muslimduas-generated]`; edit their
  data or template rather than editing the generated copies.
- `scripts/seo-renderers.cjs` mirrors the existing reading cards for initial HTML.
  Keep it aligned if the interactive card markup changes.
- New collection/book records are picked up when this command runs. New story
  pages and their metadata are included from the HTML files and `STORIES_DATA`.

## Compatibility

Original query-string and fragment links remain supported. `page-routes.js`
resolves them to dedicated pages without changing bookmark IDs, folder storage,
reading positions or repetition counters. Generic reader pages are kept.

Books use dedicated introduction/reader URLs; their existing `#page-N` reading
positions remain intact. This does not create thousands of indexable scan pages.
Quran reading links and existing surah/ayah bookmarks are unchanged.

The collections include their supplied text in the initial HTML. JavaScript
keeps the existing filters and More controls. A no-script fallback displays the
full text. Publication pages include original credits, chapter links and the
initial original page. Personal progress is always read locally.

## Search engines

Canonical URLs and social metadata use `https://muslimduas.com/`.
The sitemap contains preferred public URLs, without query strings or fragments.
Private bookmark/offline pages and generic reader wrappers are omitted. Bookmark
and offline pages have `noindex,follow`; JavaScript and CSS remain crawlable.
No artificial priority, change frequency, modification dates or review ratings
are generated.

After publishing, verify ownership in Google Search Console and submit
`https://muslimduas.com/sitemap.xml`. Inspect representative dedicated pages there.
Publishing a sitemap does not guarantee indexing or a particular ranking.
