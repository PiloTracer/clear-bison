# HANDOFF — session boundary

**Closed:** 2026-12-04 — News page serves the cybersecurity desk from a local cache; production cache-write failure found and fixed
**Updated:** 2026-12-04
**Open:** —
**Pick-up:** `.work/plans/NEXT.md`

## Repository state

Marketing site plus thin API, with `/news` and `GET /api/news`. The page reads a local cache. A background thread refreshes the HeraldFox cybersecurity desk. Private `.env.dev` / `.env.prd` stay untracked.

The production image now creates a writable `/app/data` owned by `nobody`. Without it the refresh daemon could never persist a fetch: every cycle failed with a `PermissionError` that was retried and swallowed, while the read path kept returning HTTP 200 with an empty list, so the public page looked permanently broken with nothing useful in the logs. App log records below `WARNING` were also being dropped, because uvicorn configures only its own loggers; `clearbison_api` now carries a handler. Committed in `0fbf430` on `origin/main`.

The public host still needs `./bin/start.sh prd rebuild api`. A `restart` reuses the old image and will not pick the fix up, and the `web` container needs no rebuild because no frontend file changed.

## What this cycle produced

| Item | Where |
|------|-------|
| News page on the dev stack | `frontend/src/app/news/page.tsx`, `GET /api/news` |
| Cybersecurity desk check | `.work/plans/foundation/20261204-02-heraldfox-news.md` |
| News behaviour | `.work/features/news/20261204-SPEC.md` |
| Writable cache dir in the production image | `backend/Dockerfile.prd` |
| Refresh logging, per-write temp file, dev `ops` field | `backend/src/clearbison_api/news/cache.py`, `backend/src/clearbison_api/main.py` |
| Desk error detail | `backend/src/clearbison_api/news/desk.py` |
| News cache tests, 8 passing | `backend/tests/test_news_cache.py` |

## Explicit unknowns

- HeraldFox returned no Spanish stories for `cybersecurity` on 2026-12-04, so the Spanish page shows the empty state. The owner chose on 2026-12-04 to keep that behaviour rather than fall back to English; `resolveInitialLocale()` still picks `es` from a Spanish browser, so those visitors land on the empty page.
- Founder calendar URL is still unset.

## Owner blockers

1. Confirm calendar URL for the founder CTA
2. Counsel U7 before taking payment
3. `./bin/start.sh prd rebuild api` when this News page should go public

## Notes

- No public USD
- Do not commit `.env.dev`, `.env.prd`, or `frontend/public/reel/`
- Customer logo: leave the existing mask; do not restyle
- No Cursor / agent attribution on commits
- Production runs `--workers 2`, so two refresh daemons hit HeraldFox per TTL and each writes the cache; temp filenames are now unique per writer
- The cache has no volume, so it is empty for a few seconds after each rebuild until the first refresh lands
- Plan-master-ready: no. Foundation docs for this page are drafts.
