# NEXT — backlog

**Updated:** 2026-12-04

## Done

| Item | Where |
|------|-------|
| Landing + API + compose | `frontend/`, `backend/`, `bin/start.sh` |
| Security marketing + stress pilot refresh | whole-tree 2026-11-29 |
| Landing a11y A1/A2 | whole-tree 2026-12-01 |
| News page, cybersecurity cache | `frontend/src/app/news/page.tsx` |
| Production news cache fix: writable `/app/data`, visible refresh logs, per-writer temp file | whole-tree 2026-12-04, `0fbf430` |

## Recommended next

| P | Item |
|---|------|
| **0** | `./bin/start.sh prd rebuild api` to publish the News page. API only — a `restart` reuses the old image, and `web` needs no rebuild. |

## AI change risk summary

- AI-assisted: yes
- Boundaries crossed: 2 — `frontend/`, `backend/`; the 2026-12-04 production fix stayed inside `backend/`
- New cross-boundary deps: the page calls `GET /api/news`; the API daemon calls HeraldFox
- Test isolation: ok — `python -m unittest discover -s /tmp/tests -t /tmp/tests` in the API container, 8 tests OK
- Human architectural review: optional — you approved this two-layer SPEC on 2026-12-04
- Blast radius: a bad news read can show an empty list or stale headlines, and still returns HTTP 200 rather than an error. Contact and the landing page stay on their existing routes. The failure reason now reaches `docker logs`, so an empty page is diagnosable instead of silent. `estimated`

## Recommendation

merge_with_conditions — the dev page works and the production write failure is fixed in `origin/main`. It is not on the public host until the production API is rebuilt.

## Blocked on owner

| Item | Why |
|------|-----|
| `./bin/start.sh prd rebuild api` on the production host | Only step left before `/news` is public |
| Founder calendar URL | CTA destination |
| Counsel U7 | Before taking payment |
