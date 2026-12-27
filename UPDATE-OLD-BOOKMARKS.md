# Old bookmarks: homepage fallback

Every missing-page address now redirects to the homepage, as requested. There is no attempt to choose a replacement article from the old URL. Existing valid pages and their reading links continue to work normally.

## Deploy

Include `404.html` in the published site root, alongside `index.html`. GitHub Pages serves this file for missing URLs. The inline script immediately replaces the old browser-history entry with `/`, avoiding a Back-button redirect loop. A zero-delay meta refresh also works when JavaScript is disabled, with a visible homepage link as a manual fallback. The page has no external dependencies, so deep old paths do not break its redirect.

The build excludes `404.html` from normal page generation, the sitemap and search. Deploy the changed build script with the fallback page. No changes were pushed.

This is browser navigation from the custom 404 response, not a server-side HTTP 301 rule. It handles missing pages on the deployed website; it does not change domain or DNS settings.

GitHub Pages setup reference: [Creating a custom 404 page](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site).

## Verification

Used a local server that returns this page with an actual HTTP 404 status for missing addresses. Tested old dated paths, category/tag paths, nested paths, missing HTML files, query strings, hashes and direct visits to `404.html`. They reach `/` at mobile and desktop widths. The meta-refresh fallback also reaches the homepage with JavaScript disabled. Saved bookmark notes and theme preferences remain intact. Existing book, dua and Fortress links retain their paths and reading anchors. Rebuilding preserves the fallback and keeps it out of the sitemap and search index.
