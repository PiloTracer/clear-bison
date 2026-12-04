# ClearBison - Architecture foundation

**Doc:** foundation 04 · **Created:** 2026-12-04
**Status:** Draft · **Needs:** owner go-ahead before code. This is not the master plan.

**References:** doc 01, doc 02, doc 03, `DOCS_TECH_STACK.md`

## 1. Binding points

1. The News read path serves the local cache only.
2. The existing marketing site and contact API stay as they are.
3. One public site. No tenant model.

## 2. Bounded contexts

| Context | Responsibility | Owns | Talks via |
|---------|----------------|------|-----------|
| `clearbison_api` | Health, contact email, news cache | settings, cache file | HTTP |
| `web` | Marketing page and `/news` | React pages | `GET /api/news` |

## 3. Highest-risk path

A request must not wait on HeraldFox. If the desk is down, the last good cache stays. If no cache exists yet, the page shows an empty list.

## 4. Stack already in the repo

| Layer | Choice | Evidence |
|-------|--------|----------|
| API | FastAPI, Python 3.12 | `DOCS_TECH_STACK.md:L13` |
| Web | Next.js 15 | `DOCS_TECH_STACK.md:L16` |
| Data | JSON file cache for news. No database. | `DOCS_TECH_STACK.md:L17` |
| Async | One daemon thread in the API process | LogicBison `start_background_refresh` |

## 5. Layout for the new files

```
backend/src/clearbison_api/news/     reader, cache, daemon
frontend/src/app/news/page.tsx       page
frontend/src/components/             news list, same visual language as the site
```

## 13. Decisions

| ADR | Status |
|-----|--------|
| `.work/decisions/20261204-001-existing-stack.md` | Decided by the running repo |
| `.work/decisions/20261204-002-news-cache.md` | Decided by the session goal |

## 14. Gate

Not foundation-complete. Plan-master integrity has not been run. **plan-master-ready: no**.

## Next action

Approve building `.work/features/news/20261204-SPEC.md`, or run `@plan-foundation certify plan-master-ready` after integrity.
