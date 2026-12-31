# Community Reflections — deployment

This adds a Cloudflare Worker and D1 alongside the existing **GitHub Pages** website. It does not move the website, add visitor accounts or restore the removed sync feature. The service and both database migrations are deployed. The owner still needs to publish the rebuilt website and complete a real visitor submission check; see [DEPLOYMENT-STATUS.md](DEPLOYMENT-STATUS.md) for deployment evidence and remaining steps. No notification email has been sent.

## What is included

- Moderated public comments across ordinary website pages, retaining existing story/dua thread IDs. Site builds regenerate `threads.mjs` and the allowed page registry `pages.mjs`; redeploy the Worker when either registry changes. Contact, moderation, privacy, personal-reading and offline pages do not host public discussions.
- Private email fields, reviewed visitor replies, clearly marked team replies, reports, pagination and abuse limits.
- A static owner dashboard at `/moderate-reflections.html`. Its API requires a verified Cloudflare Access JWT **and** an authorised moderator email. A forged identity header alone never grants access.
- A privacy/participation page, scheduled retention cleanup and optional owner notifications.
- Separate private feedback/correction forms across the website and direct browser submission on Contact Us. Private messages are stored separately and can never be approved or published. The authenticated dashboard includes a private inbox with review status, moderator notes and permanent deletion.
- Public/administrative API responses are `no-store`; comments and moderation data are not included in the offline app shell. Local reading tools still work offline.

## 1. Prepare the account and private database

Use Node.js 22+ with npm. From this folder:

```sh
npm ci
npx wrangler login
npx wrangler d1 create reflections
```

Copy the returned D1 database ID into `wrangler.jsonc`. Review the project's current Cloudflare plan/limits before deploying. Leave `COMMENTS_ENABLED` false until the rest is ready.

```sh
npm run migrate:remote
```

Apply both migrations in order. `migrations/0001_reflections.sql` creates comments, reports, rate limits and moderation audit records. `migrations/0002_private_submissions.sql` adds the separate private inbox and its audit log. For an existing installation, apply the pending second migration **before deploying the updated Worker**, then publish the rebuilt website after the service is ready. All application queries bind values separately from SQL text.

## 2. Protect the moderation API

In Cloudflare Zero Trust / Access, create a **self-hosted application** for:

`muslimduas.com/api/reflections/admin/*`

Use a policy allowing only the owner's/moderators' email addresses. Do not use a public bypass policy or allow everyone. Keep the application path restricted to `/admin/*`; the public comments endpoints must remain public.

Set `ACCESS_TEAM_DOMAIN` to the team's hostname, for example `your-team.cloudflareaccess.com`, and `ACCESS_AUD` to the Access application's audience tag. These are public identifiers, not credentials. The Worker verifies the token's RS256 signature, issuer, audience, required claims and expiry using `jose` and Cloudflare's rotating signing keys.

Set the moderator allowlist as a Worker secret (comma-separated addresses):

```sh
npx wrangler secret put ADMIN_EMAILS
```

Sign in through the dashboard's **Sign in to moderation** link. Access handles authentication; visitor comments do not require accounts.

## 3. Configure spam protection

Create a Cloudflare Turnstile widget for **muslimduas.com**. Put its public site key into `TURNSTILE_SITE_KEY`. Keep the secret out of the website/repository:

```sh
npx wrangler secret put TURNSTILE_SECRET
npx wrangler secret put IP_SALT
```

For `IP_SALT`, supply a randomly generated secret of at least 32 characters. This keys a daily hash used for abuse limits; raw IP addresses are not written to the application database. Do not use a real visitor's network address in test fixtures.

The server checks Turnstile's result, hostname and action (`reflection`, `report` or `private_submission`). It does not trust a successful browser widget alone. The visitor form also includes a honeypot, length limits and explicit participation consent. Default rate limits are 5 reflection attempts per 10 minutes per daily network hash, 15 per day per daily email hash, and 10 reports per hour per daily network hash. Private forms have separate limits of 5 attempts per 10 minutes per daily network hash and 15 per day per daily email hash. Shared networks can hit these limits; adjust them deliberately in `worker.mjs` if needed.

## 4. Optional owner notifications

Notifications are **off by default**. If desired, onboard the sending domain to Cloudflare Email Service, verify the owner's destination address and add a restricted binding:

```jsonc
"send_email": [{ "name": "EMAIL", "destination_address": "YOUR_VERIFIED_OWNER_EMAIL" }]
```

Set `NOTIFY_FROM` to a permitted sender on that domain, `NOTIFY_TO` to the verified owner destination, and `NOTIFICATIONS_ENABLED` to `true`. These messages go only to that owner address, never to visitors. They contain a moderation link and reference ID, not the visitor's private email or message. Notification failure does not lose a submission; the dashboard remains the review queue. No live email test was performed during implementation.

## 5. Deploy alongside GitHub Pages

The route in `wrangler.jsonc` is:

`muslimduas.com/api/reflections*`

Cloudflare Worker routes require the site's DNS record to be **proxied** through Cloudflare. Check the current DNS/proxy and GitHub Pages HTTPS setup before changing it. Keep the existing GitHub Pages record and canonical hostname. Do not point the whole website at this Worker or add a wildcard route over `muslimduas.com/*`.

When configuration is complete, set `COMMENTS_ENABLED` to `true` and deploy:

```sh
npm run check
npm run build
npm run deploy
```

Then change the public `reflections-config.js` to `enabled:true`, run `node scripts/build-site.cjs` from the website root and publish through the normal GitHub Pages workflow. The public file contains only an enable flag and same-origin API path. Turnstile secrets, IP salts and Cloudflare credentials must never be added to HTML/JS.

Before enabling the public form, test a real guest submission from the website, verify it is absent from public responses until approved, approve/reject it through Access, test a report and confirm a non-moderator account cannot access the API. Local automated tests use fake security responses and test-only signing keys; they do not prove the Cloudflare account's live Access policy, DNS, widget or email configuration is correct.

## Retention and operations

The scheduled job runs daily at 03:17 UTC. It clears rate-limit records, removes reports older than 90 days and audit entries older than one year, erases private emails after 90 days, and removes stale pending/rejected message text after 90 days. Private feedback, corrections and contact messages are removed after 90 days, including resolved messages; their action logs are removed after one year. Approved comments remain public until removed. Provider backups and security logs follow the hosting account's settings; review those separately. A permanent delete blanks the chosen message, display name and email and makes it impossible to approve again. Replies to an unpublished parent do not appear publicly.

No HTML/Markdown is rendered from visitor text. Moderators should still check relevance, personal details, promotional content and religious claims before approval. Visitors' comments are not religious rulings. New pages/topics require a site rebuild and Worker redeploy to update the allowed thread registry.

## Tests

`npm run check` exercises the schema, approved-only reads, private email exclusion, parameterised writes, pagination, reviewed replies, reports, abuse limits, consent, Turnstile hostname/action failures, idempotent retry, valid/forged/wrong-audience Access tokens, moderator allowlisting, permanent deletion and scheduled retention. It also checks private/public separation, rejection of private publishing actions, private inbox authorisation, safe page context, Unicode message limits, notes, deletion, pagination and retention. It uses an isolated in-memory SQLite database and mocked external services; no real messages are sent.

`npm run build` makes a local Worker bundle without publishing it. The site itself still rebuilds without npm using `node scripts/build-site.cjs`.

Official references: [Worker routes](https://developers.cloudflare.com/workers/configuration/routing/routes/), [D1 batch transactions](https://developers.cloudflare.com/d1/worker-api/d1-database/#batch), [Turnstile server validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/), [Access JWT validation](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/), [email binding restrictions](https://developers.cloudflare.com/email-service/configuration/send-bindings/).
