# ClearBison - HeraldFox news integration

**Doc:** foundation 02 · **Created:** 2026-12-04
**Status:** Draft · **Needs:** nothing. The slug was checked live.

## What it is

ClearBison copies LogicBison's reader. It does not scrape publisher sites. It reads the public HeraldFox desk and stores one local cache.

## Source

| Item | Value | Tag |
|------|--------|-----|
| Base | `https://heraldfox.com` | confirmed, `LogicBison/api/src/news/desk.py` `_DEFAULT_BASE` |
| Industry | `cybersecurity` | **measured** HTTP 200, 2026-12-04 |
| Display name | Cybersecurity & Threat Intelligence | **measured** |
| Auth | none | confirmed, `desk.py` module doc |
| Locales | `en`, `es` | confirmed, `desk.py` `_LOCALES` |
| Read | `GET /v1/industries/{industry}`, `GET /v1/topics`, `GET /v1/news` | confirmed, `desk.py` `_build` |
| Env overrides | `NEWS_DESK_API_BASE`, `NEWS_DESK_INDUSTRY`, `NEWS_DESK_TTL_MINUTES`, `NEWS_CACHE_PATH` | confirmed, LogicBison |

## Rules for this repo

1. `GET /api/news` on ClearBison never calls HeraldFox.
2. The background thread is the only caller of the desk.
3. A failed walk leaves the cache file as it was.
4. No API key is stored or sent.

## Next action

none — recorded. Behaviour is in `.work/features/news/20261204-SPEC.md`.
