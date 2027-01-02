# Comments activation status

Latest registration update: Part 10, Worker version `b544b83f-6a53-4f1d-9aa8-4ea096f8c876`. Four new chapter threads and private page contexts bring the service to 110 discussion threads. All nine local test groups passed. Read-only live checks confirmed HTTP 200 for the four discussions, comments/private submissions enabled and HTTP 302 to sign-in for unauthenticated moderator session/inbox requests. No database migration, website publication, real submission or notification was performed for this update.

Latest registration update: Part 9, Worker version `92dc645d-3e3b-4e5b-91e6-161795d74f62`. Four new Seerah chapter threads and private page contexts are registered, bringing the service to 106 discussion threads. All nine local test groups passed. Read-only live checks confirmed the four discussions respond with HTTP 200, comments/private submissions remain enabled, and unauthenticated moderator session/inbox requests redirect to sign-in (HTTP 302). No database migration, website publication, real submission or notification was performed for this update.

- Cloudflare sign-in approved with limited Worker Scripts, Worker Routes, D1 and read-only account/zone scopes.
- Production D1 database configured; `0001_reflections.sql` applied successfully.
- `muslimduas-reflections` Worker code uploaded and `muslimduas.com/api/reflections*` route added.
- Scheduled cleanup is registered successfully: `17 3 * * *` (03:17 UTC daily). The Worker keeps workers.dev and preview URLs disabled.
- `ADMIN_EMAILS` and a generated `IP_SALT` are configured as Cloudflare secrets. No secret values are stored here.
- The owner added `TURNSTILE_SECRET` directly in Cloudflare; its encrypted binding name was verified without reading the value.
- The owner enabled proxying on all four apex A records. Public DNS now returns Cloudflare addresses. Direct HTTPS checks through the new addresses confirm: `/api/reflections/config` returns HTTP 200 with `{"enabled":false,"siteKey":null}`; `/api/reflections/admin/session` redirects to the configured Cloudflare Access login; the website root returns HTTP 200. Local cached DNS still reached GitHub during the initial check. The owner subsequently confirmed a successful moderator sign-in and queue refresh in a screenshot. A live Turnstile challenge remains untested.
- The Worker is now enabled. Live checks return HTTP 200 with `enabled:true` and the public Turnstile site key; an approved-comments request returns an empty list. Unauthenticated moderator requests still redirect to Access (HTTP 302).
- Local `reflections-config.js` is enabled and ready for the owner to publish through GitHub. The live website configuration still has `enabled:false`; public forms will remain closed until that file is published.
- All six Worker test suites pass. After publishing, complete one real Turnstile submission and confirm it stays pending until the owner approves it.
- No website changes have been pushed by the assistant.

Previous Worker version: `01de6504-83e2-4e5c-b887-638bd2ba8908`.

- The owner reported an invalid-sitekey widget error and supplied the copied public key. Corrected its final character from digit zero to uppercase O (`0x4AAAAAAHFsechDz-kYndpO`), redeployed, and confirmed the live config endpoint serves the corrected key. A successful real challenge/submission still needs confirmation.


## Site-wide comments and private inbox — deployed 31 December 2026

The owner authorised the production database update and comments service deployment. The website publishing step remains with the owner.

- Applied `0002_private_submissions.sql` successfully to the existing production D1 database. Metadata-only checks confirmed both `private_submissions` and `private_submission_log`, plus the recorded migration. Existing public comments were not modified.
- Deployed the updated `muslimduas-reflections` Worker with 81 public discussion threads and the allowed page registry, private feedback/corrections, and Contact Us submission support.
- Worker version at private-inbox launch: `29a95e35-3cbf-4ec0-90c5-6ef4adc4d60d`.
- The existing route `muslimduas.com/api/reflections*` and daily cleanup schedule `17 3 * * *` remain registered. Private messages expire after 90 days; private action logs after one year.
- Live `/api/reflections/config` returns HTTP 200, `enabled:true`, `privateSubmissions:true` and `Cache-Control: no-store`.
- Live comments for the newly registered first-revelation chapter return HTTP 200 with an empty public list.
- Unauthenticated `/api/reflections/admin/session` and `/api/reflections/admin/inbox` both redirect to the configured Cloudflare Access sign-in. GET `/api/reflections/private` returns HTTP 404; private submissions have no public read endpoint or publishing operation.
- All nine local Worker test groups passed before deployment. No real visitor submissions or notification emails were sent during deployment verification.
- No website files were pushed or published by the assistant. After the owner publishes the rebuilt website, complete one real security challenge and confirm a private message appears only in the authenticated inbox. This live visitor check remains outstanding.


## Part 4 chapter registrations

- Updated the previously authorised comments service with the four Part 4 Seerah chapter registrations. There are now 85 public discussion threads and the corresponding allowed private page contexts.
- Part 4 Worker version: `f70e8400-d4e2-49de-a62d-58ba776fe6d6`.
- No database migration or website deployment was performed for this registration update.
- Live read-only checks confirmed all four chapter discussions return HTTP 200, private submissions remain enabled, and unauthenticated private inbox access still redirects to Cloudflare Access.
- No real messages or notifications were sent. The owner retains the website publishing step.


## Part 5 chapter registrations

- Updated the previously authorised comments service with the four Part 5 Seerah chapter registrations. There are now 89 public discussion threads and the corresponding allowed private page contexts.
- Part 5 Worker version: `04735c50-74aa-4394-b6d7-bee34a6c8c90`.
- No database migration or website deployment was performed for this registration update.
- Live read-only checks confirmed all four new chapter discussions respond with empty public lists, comments and private submissions remain enabled, and unauthenticated moderator inbox access redirects to Cloudflare Access (HTTP 302).
- All nine local Worker test groups passed. No real messages or notifications were sent. The owner retains the website publishing step.


## The People of the Cave story registration

- Registered `story:people-of-the-cave` and the allowed private page context for `the-people-of-the-cave.html` in the previously authorised comments service. There are now 90 discussion threads.
- People of the Cave Worker version: `29dc1b90-4778-4d79-aa92-2189234ffa19`.
- All nine local Worker test groups passed. No database migration or website deployment was performed. No real messages or notifications were sent.


## Part 6 chapter registrations

- Registered the four new Part 6 Seerah chapter discussions and their allowed private page contexts. There are now 94 public discussion threads.
- Current deployed Worker version: `a9180efb-39d9-4bb5-90d8-b087402043f7`.
- All nine local Worker test groups passed. Live read-only checks confirmed all four discussions respond, comments and private feedback remain enabled, and unauthenticated moderator inbox access redirects to sign-in (HTTP 302).
- No database migration or website deployment was performed. No real visitor messages or notifications were sent. The website publishing step remains with the owner.
