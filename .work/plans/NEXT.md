# NEXT — backlog

**Updated:** 2026-12-04

## Done

| Item | Where |
|------|-------|
| Landing + API + compose | `frontend/`, `backend/`, `bin/start.sh` |
| Security marketing + stress pilot refresh | whole-tree 2026-11-29 |
| Landing a11y A1/A2 | whole-tree 2026-12-01 |
| News page, cybersecurity cache | `frontend/src/app/news/page.tsx` |

## Recommended next

| P | Item |
|---|------|
| **0** | `./bin/start.sh prd rebuild` to publish the News page |

## AI change risk summary

- AI-assisted: yes
- Boundaries crossed: 2 — `frontend/`, `backend/`
- New cross-boundary deps: the page calls `GET /api/news`; the API daemon calls HeraldFox
- Test isolation: ok — `python -m unittest discover -s /tests` in the API container, 4 tests OK
- Human architectural review: optional — you approved this two-layer SPEC on 2026-12-04
- Blast radius: a bad news read can show an empty list or stale headlines. Contact and the landing page stay on their existing routes. `estimated`

## Recommendation

merge_with_conditions — the dev page works. It is not on the public host until the production stack is rebuilt.

## Blocked on owner

| Item | Why |
|------|-----|
| Founder calendar URL | CTA destination |
| Counsel U7 | Before taking payment |
