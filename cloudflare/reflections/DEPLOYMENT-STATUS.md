# Comments activation status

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

Latest successful Worker version: `01de6504-83e2-4e5c-b887-638bd2ba8908`.

- The owner reported an invalid-sitekey widget error and supplied the copied public key. Corrected its final character from digit zero to uppercase O (`0x4AAAAAAHFsechDz-kYndpO`), redeployed, and confirmed the live config endpoint serves the corrected key. A successful real challenge/submission still needs confirmation.
