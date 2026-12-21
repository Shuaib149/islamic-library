# Search appearance and live-domain check — 21 December 2026

## Live findings

Both muslimduas.com and www.muslimduas.com resolved to the four GitHub Pages addresses (185.199.108.153 through 185.199.111.153). TLS validation succeeded for both hostnames, with a certificate covering both and expiring on 21 March 2027. HTTPS on www redirected to https://muslimduas.com/ and returned the current MuslimDuas Islamic Digital Library homepage. The responses identified GitHub.com as the server. The reported certificate mismatch and old Google Sites homepage were not reproduced.

HTTP remained HTTP after redirects, so HTTPS enforcement is still needed. This is a GitHub Pages setting, not a local HTML or Cloudflare setting. No DNS, Cloudflare or account settings were changed.

## Local updates

- Replaced the homepage meta description with the requested description of duas, daily dhikr, Quran, Fortress and stories.
- Updated the visible homepage introduction to match.
- Set the homepage canonical URL to https://muslimduas.com/, matching the existing live redirect.
- Exported the existing gold four-point brand mark as a square 96 × 96 favicon.png and linked it in every root HTML page. The export can be reproduced with `swift scripts/build-favicon.swift favicon.png` on macOS.

## Finish after uploading

1. Commit and push the changed HTML pages and favicon.png through GitHub Desktop. Include the favicon export script for future maintenance.
2. In https://github.com/Shuaib149/islamic-library/settings/pages, enable **Enforce HTTPS**. Confirm http://muslimduas.com/ redirects to HTTPS and both HTTPS hostnames continue to work.
3. Open https://muslimduas.com/favicon.png and confirm that the icon loads. Check the homepage source for the new description and favicon link.
4. In Google Search Console, inspect https://muslimduas.com/, choose **Test live URL**, then **Request indexing**. Google controls the final snippet and favicon display; updates are not immediate or guaranteed.

Authenticated GitHub/Search Console actions could not be completed because the browser helper was unavailable. The live checks used validated HTTPS requests; no certificate checks were disabled.

References:
- https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
- https://developers.google.com/search/docs/appearance/snippet
- https://developers.google.com/search/docs/appearance/favicon-in-search
