# ClearBison - Initial scope

**Doc:** foundation 01 (P0 product intent) · **Created:** 2026-12-04
**Status:** Draft · **Needs:** nothing for the product statement. Implementation still needs a go-ahead.

## Audience and document purpose

Engineers use this file to see what the existing site already is and what this cycle adds. The News page is the only new behaviour.

## Assumption ledger

### Founder intent (verbatim - P0 capture)

> add "News" page, it must use the same integration as Logicbison at "/mnt/work/Projects/LogicBison" but instead it must pull the "cybersecurity" channel's news. It must always use cache, and have a background process update the cache the same way logicbison does.
>
> this is about adding the News page to the current project/repo

Source: this session, 2026-12-04. The product that already ships is in `README.md` and `frontend/src/i18n/messages.ts`.

### Confirmed facts (repository evidence)

- This repo is `/mnt/work/Projects/ClearBison`. It is the public site for authorized scans, agreed fixes, and a load-and-browser testing pilot. `README.md:L3`, `frontend/src/i18n/messages.ts:L105`.
- The site is Next.js. The API is FastAPI with `/health` and `/api/contact`. No database. `DOCS_TECH_STACK.md:L11`.
- Copy is English and Spanish through a client locale switch, not a locale path. `frontend/src/i18n/LocaleProvider.tsx`.
- LogicBison `/news` reads a local cache only. A daemon refreshes that cache from `https://heraldfox.com/v1`. `LogicBison/api/src/news/aggregator.py` `get_news_bundle`, `LogicBison/api/src/news/desk.py`.
- HeraldFox industry slug `cybersecurity` returned HTTP 200 on 2026-12-04. Name: Cybersecurity & Threat Intelligence. **measured**

### Inferences

- The News page uses the same client locale switch as the rest of ClearBison. **Inference**

### Unknowns

None that block the News page. Calendar URL and counsel review stay in `.work/context/HANDOFF.md` and do not block this page.

## Product scope (this cycle)

### In scope

- A public `/news` page on the current ClearBison site.
- Stories from the HeraldFox cybersecurity industry only.
- The page and `GET /api/news` read the local cache only.
- One background thread refreshes that cache.

### Out of scope (this cycle)

- Rebuilding scan, contact, or pricing behaviour.
- Publishing dollar amounts.
- Admin refresh, reset, or algorithm routes.
- A new database or a second news channel.

## Non-functional expectations

| Area | Requirement |
|------|-------------|
| Read path | A page read does not call HeraldFox. **stated** |
| Freshness | Same daemon pattern as LogicBison. Default TTL 5 minutes. `desk.py` `ttl_seconds` |
| Failure | A failed refresh keeps the previous cache. |
| Privacy | Public publisher headlines and summaries. No customer PII in the cache. |

## Traceability

| Artifact | Path |
|----------|------|
| Integration | `.work/plans/foundation/20261204-02-heraldfox-news.md` |
| Architecture | `.work/plans/foundation/20261204-04-foundation-architecture.md` |
| Behaviour | `.work/features/news/20261204-SPEC.md` |

## Next action

`@code-implementation` stays blocked until you approve building this SPEC.
