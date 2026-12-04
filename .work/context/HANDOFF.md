# HANDOFF — session boundary

**Closed:** 2026-12-04 — News page serves the cybersecurity desk from a local cache  
**Updated:** 2026-12-04  
**Open:** —  
**Pick-up:** `.work/plans/NEXT.md`

## Repository state

Marketing site plus thin API, with `/news` and `GET /api/news`. The page reads a local cache. A background thread refreshes the HeraldFox cybersecurity desk. Private `.env.dev` / `.env.prd` stay untracked. The public host still needs a production rebuild.

## What this cycle produced

| Item | Where |
|------|-------|
| News page on the dev stack | `frontend/src/app/news/page.tsx`, `GET /api/news` |
| Cybersecurity desk check | `.work/plans/foundation/20261204-02-heraldfox-news.md` |
| News behaviour | `.work/features/news/20261204-SPEC.md` |

## Explicit unknowns

- HeraldFox returned no Spanish stories for `cybersecurity` on 2026-12-04. The Spanish page shows the empty state.
- Founder calendar URL is still unset.

## Owner blockers

1. Confirm calendar URL for the founder CTA
2. Counsel U7 before taking payment
3. `./bin/start.sh prd rebuild` when this News page should go public

## Notes

- No public USD
- Do not commit `.env.dev`, `.env.prd`, or `frontend/public/reel/`
- Customer logo: leave the existing mask; do not restyle
- No Cursor / agent attribution on commits
- Plan-master-ready: no. Foundation docs for this page are drafts.
