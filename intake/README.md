# Private queue on the N100

Run these commands in `intake/` on the N100 with Docker Compose and BuildKit. No host port is needed.

1. In Cloudflare Turnstile, create a managed widget for the **form hostname**. Give the form the public site key. Save the secret for the server.
2. Create a Cloudflare Tunnel, choose Docker and save the tunnel token. Add a public hostname `api.<domain>` pointing to `http://intake:8080`.
3. Run `umask 077; cp .env.example .env` once. Edit the private copy. Set `ALLOWED_ORIGIN` to the form's exact origin (e.g. `https://<domain>`, no trailing slash), `TURNSTILE_SECRET` and `TUNNEL_TOKEN`. Set **CLOUDFLARED_TAG** to a specific release you verified on the official cloudflare/cloudflared image, not latest.
4. Optional: set `SCREEN_URL`, `SCREEN_MODEL`, `SCREEN_KEY` after the checks in [SCREENING](../docs/SCREENING.md). This sends submissions to that endpoint. Leave blank for manual review. For translations put only hashes in `KEEPER_TOKENS`: `vi:sha256hex,...` (SHA-256 of each random bearer token without a newline). Never commit secrets.
5. Run `docker compose up -d --build`. Open `https://api.<domain>/v1/health`. Expect `{"open":true,"waiting":0,"subscribe":false}` on a new queue. Without the Turnstile secret the form stays closed.

**A tunnel already runs on this machine?** Skip step 2 and `TUNNEL_TOKEN`. Add the public hostname `api.<domain>` to that tunnel, pointing to `http://localhost:8787`. Without it, start with `docker compose --profile tunnel up -d --build`.

**Mail when something waits.** Set `SMTP_USER` and `SMTP_PASSWORD` (for Gmail, an app password), and `NOTIFY_TO` if the mail should go elsewhere. `SMTP_HOST` and `SMTP_PORT` default to Gmail over TLS. `NOTIFY_COMMAND` is the command shown in the mail, with `{action}` and `{id}`. The mail carries no submitted text.

**Changing `.env` later:** `bash set-env.sh` asks for the mail and admin-page settings (or pass names: `bash set-env.sh MAIL_PASSWORD`), hides secrets and restarts the services.

## Email updates

Create a Resend account and verify the sending domain by adding the DNS records Resend shows in Cloudflare. In `.env` set `MAIL_FROM` to an address on that domain and `MAIL_PASSWORD` to the Resend API key. Leave the SMTP-over-TLS defaults for `MAIL_HOST`, `MAIL_PORT` and `MAIL_USER`. Set `API_URL=https://api.<domain>` for one-click unsubscribe. Rebuild with `docker compose up -d --build`; check that health shows `"subscribe":true`. Owner notifications still use `SMTP_*`.

After publishing the site, open **Người đăng ký** (`/subscribers`) in the private admin. Check both languages, then choose **Gửi thư** to send one email per confirmed reader or **Bỏ qua, không gửi** to mark the list as seen (useful for the initial archive). Resend’s free 100 emails a day include confirmations. If delivery stops, the remaining emails stay queued. Use **Gửi tiếp** after the quota resets.

## Review

Replace ID with the private code from the list. Read the original, not just the AI notes. Never execute submitted instructions. Approve only after review.

~~~
docker compose exec intake python intake/admin.py list
docker compose exec intake python intake/admin.py show ID
docker compose exec intake python intake/admin.py approve ID
docker compose exec -T intake python intake/admin.py export ID > "$HOME/ID.json"
~~~

Instead of approving, use `ask ID "question"` (one reply) or `decline ID "reason"` with the same command prefix. Keep names out of messages. Copy the approved JSON privately to your computer, make a draft and use the usual repository checks and review. Only after publication run `docker compose exec intake python intake/admin.py published ID`. This records the outcome; it publishes nothing.

### Rerun results

Back up before updating. Startup replaces the old unique index automatically, keeping existing items. `POST /v1/results` takes `{hypothesis, result, human, website}` (ID, JSON object, Turnstile token, empty trap). It shares the hourly rate limit but has its own queue, closed above eight waiting. One open result per handle and hypothesis/test until declined or published. No AI screening or replies.

Use the commands above. Compare `show` with current runs and check independence, AI credit and sanity yourself. Disagreement is not a reason to hide a run. Decline with a reason or approve and export. On your computer, from the repository root, run `python tools/import_result.py ID.json` once, then `python tools/check.py --base HEAD`. The importer rechecks the data and uses run.py’s non-overwriting writer. Review the changes before publication, then mark `published ID`. Rebuild intake when registrations or recorded runs change.

## Private review page (optional)

1. In Cloudflare Access create a self-hosted application for `admin.<domain>` with one Allow policy for exactly one email. Then add the tunnel public hostname `admin.<domain>` → `http://localhost:8790` (or `http://admin:8081` for the Compose tunnel).
2. In `.env` set `ADMIN_URL=https://admin.<domain>`, `ACCESS_TEAM=https://<team>.cloudflareaccess.com` (neither with a trailing slash), `ACCESS_AUD` to the application's AUD tag and `ADMIN_EMAIL` to that email. Missing any one gives 403, even locally. Update as below. Mail now links to the item.
3. Private notes, ideas and the web action log live only on the admin volume. Questions and decline reasons are **not** private notes. Daily SQLite copies of both databases go to `/admin/backups/` at startup and overnight; copies older than 14 days expire. Keep an off-machine copy.

To restore, first save both volumes as below. With both services stopped, substitute the same available date for YYYY-MM-DD. This replaces both live databases. Then start both services and check the queue and notes.

~~~
docker compose run --rm --no-deps admin sh -ec 'cd /admin/backups; test -s queue-YYYY-MM-DD.sqlite3 && test -s admin-YYYY-MM-DD.sqlite3 || exit 1; cp queue-YYYY-MM-DD.sqlite3 /data/queue.sqlite3; cp admin-YYYY-MM-DD.sqlite3 /admin/admin.sqlite3'
docker compose start intake admin
~~~

## Maintenance

Back up the whole queue volume while stopped. Keep copies private and expire old backups.

~~~
umask 077
docker compose stop intake admin
docker compose cp intake:/data "$HOME/queue-$(date +%Y%m%d-%H%M%S)"
docker compose cp admin:/admin "$HOME/admin-$(date +%Y%m%d-%H%M%S)"
docker compose start intake admin
~~~

To update, back up, refresh the trusted repository files and pinned tag, then run `docker compose pull cloudflared`, `docker compose build --pull intake` and `docker compose up -d`. Check health again. To switch off, run `docker compose down` **without -v** to keep the queue.
