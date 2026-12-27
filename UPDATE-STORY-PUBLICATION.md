# Newest stories first, with publication dates

The Stories shelf now sorts automatically by each entry's `publishedAt` timestamp, newest first. A same-time tie puts the later-added registry entry first. Sorting affects the shelf only; existing story URLs, anchors, story text, artwork and bookmarks are unchanged.

Each card has one compact footer: “Read story → · N min” at the left and a small date at the right. Dates use semantic `<time>` elements with a full accessible publication-date label. Reading time is an estimate based on narration, moral, lessons and reflection text at 200 words per minute.

## Existing dates

Existing entries were backfilled from the first Git addition of their story HTML page. These are the recorded library-addition dates; the repository does not separately record the original public deployment time. The displayed calendar date follows the timezone in the stored timestamp and does not change with the visitor's timezone.

## Adding or editing a story

- Set `publishedAt` to the actual initial publication timestamp, including a timezone, e.g. `2026-12-27T18:00:00+01:00`.
- Keep this timestamp unchanged for subsequent edits. An edit should not make an older story appear newly published.
- Add the story normally to `stories-data.js`; its array position does not control publication order except for identical timestamps.
- Run `node scripts/build-site.cjs`. Missing or invalid publication dates stop the card build rather than silently displaying the story in the wrong position.
- The full site build and `python3 scripts/build-story-cards.py` compatibility command share `scripts/story-cards.cjs`, so both produce the same ordering and footer.

Checks cover all seven cards at 320px, 390px, 844px and 1440px in both themes: no page/footer overflow, dates aligned at the right, one-line metadata, correct newest-first order and preserved links. A simulated future addition verifies that a newly published story sorts first. Source HTML contains the sorted cards and dates, so no client-side script is required for this behavior.

Nothing has been pushed.
