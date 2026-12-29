# Retired website addresses

This separate Worker provides HTTP 301 redirects in front of GitHub Pages:

| Retired path (optional trailing slash) | Destination |
| --- | --- |
| `/home` | `https://muslimduas.com/` |
| `/duas/dua-from-quran` | `https://muslimduas.com/quranic-duas.html` |
| `/duas/dua-from-quran/page-N` (positive page number) | `https://muslimduas.com/quranic-duas.html` |
| `/duas/all-dua-in-urdu` | `https://muslimduas.com/urdu-duas.html` |

Old query parameters are dropped. Other paths and non-GET/HEAD requests retain
the origin response. Unknown pages stay 404 and use the website's `404.html`.
The Worker uses no secrets, storage or scheduled tasks. Its three route prefixes
do not overlap the reflections API. No DNS records need changing. The existing
www-to-apex redirect brings www addresses to these routes.

From the repository root, using the existing local Wrangler installation:

```sh
node --test cloudflare/legacy-redirects/test/*.test.mjs
cloudflare/reflections/node_modules/.bin/wrangler deploy --dry-run --config cloudflare/legacy-redirects/wrangler.jsonc --outdir /tmp/muslimduas-legacy-redirects-build
cloudflare/reflections/node_modules/.bin/wrangler deploy --config cloudflare/legacy-redirects/wrangler.jsonc
```

Redirect deployment is separate from GitHub Pages publication. Publish `404.html`
through the usual GitHub push for the updated page-not-found message to go live.
Keep the old addresses out of the sitemap; it already lists the destinations.

## Deployment status

- Published Worker version: `d39d89d6-6c99-4675-ab33-4c497bdce889`.
- Live checks confirmed HTTP 301 for `/home`, `/home/`, Quran pages 1 and 7
  (including a trailing slash and old query parameters), and the Urdu dua path.
- Final destinations return HTTP 200. Existing www/HTTP redirects also reach
  the intended pages. Unrelated paths remain HTTP 404, and the reflections
  configuration endpoint still returns HTTP 200.
- Updated `404.html` is tested locally at 320, 390 and 1440 pixels in light and
  dark mode, with no automatic navigation. Its publication awaits the owner's
  usual GitHub push; the assistant has not committed or pushed these files.
