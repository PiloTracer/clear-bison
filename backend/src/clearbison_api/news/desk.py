"""Read the public HeraldFox cybersecurity desk. No API key is sent."""

from __future__ import annotations

import json
import os
import re
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from typing import Any, Callable

_DEFAULT_BASE = "https://heraldfox.com"
_DEFAULT_INDUSTRY = "cybersecurity"
_LOCALES = ("en", "es")
_PAGE_LIMIT = 50
_MAX_PAGES = 40
_USER_AGENT = "ClearBisonNews/1.0 (+https://clearbison.com/news)"
_DEFAULT_LAYOUT = {
    "splash_count": 4,
    "column_count": 3,
    "per_column": 14,
    "max_items": 60,
}
_URLISH = re.compile(r"https?://|www\.|Article URL:", re.IGNORECASE)

GetJson = Callable[[str, dict[str, Any]], dict[str, Any]]


class DeskError(RuntimeError):
    """The desk could not be read. Callers keep the previous cache."""


def desk_settings() -> tuple[str, str]:
    base = (os.getenv("NEWS_DESK_API_BASE") or _DEFAULT_BASE).strip().rstrip("/")
    industry = (os.getenv("NEWS_DESK_INDUSTRY") or _DEFAULT_INDUSTRY).strip()
    if not base.startswith("https://") and not _local_base(base):
        raise DeskError("NEWS_DESK_API_BASE must be https, or http on localhost.")
    if not industry:
        raise DeskError("NEWS_DESK_INDUSTRY is empty.")
    return base, industry


def ttl_seconds() -> float:
    raw = (os.getenv("NEWS_DESK_TTL_MINUTES") or "5").strip()
    try:
        minutes = float(raw)
    except ValueError:
        minutes = 5.0
    return max(60.0, minutes * 60.0)


def build_language_bundles(
    *,
    get_json: GetJson | None = None,
    base: str | None = None,
    industry: str | None = None,
    locales: tuple[str, ...] = _LOCALES,
) -> dict[str, dict[str, Any]]:
    if base is None or industry is None:
        base, industry = desk_settings()
    layout = _layout()
    if get_json is None:
        return _build(base, industry, locales, _http_get(base), layout)
    return _build(base, industry, locales, get_json, layout)


def _layout() -> dict[str, int]:
    return dict(_DEFAULT_LAYOUT)


def _build(
    base: str,
    industry: str,
    locales: tuple[str, ...],
    get_json: GetJson,
    layout: dict[str, int],
) -> dict[str, dict[str, Any]]:
    bundles: dict[str, dict[str, Any]] = {}
    for locale in locales:
        industry_doc = _data_object(
            get_json(f"{base}/v1/industries/{industry}", {"locale": locale}),
            "industry",
        )
        topic_rows = _data_list(
            get_json(f"{base}/v1/topics", {"industry": industry, "locale": locale}),
            "topics",
        )
        stories, stats = _walk_news(
            get_json,
            base,
            industry,
            locale,
            summary_limit=layout["max_items"],
        )
        bundles[locale] = _bundle(
            stories,
            topic_rows,
            industry_doc,
            industry=industry,
            locale=locale,
            stats=stats,
            layout=layout,
        )
    return bundles


def _walk_news(
    get_json: GetJson,
    base: str,
    industry: str,
    locale: str,
    *,
    summary_limit: int,
) -> tuple[list[dict[str, Any]], dict[str, Any]]:
    rows: list[dict[str, Any]] = []
    seen_cursors: set[str] = set()
    cursor: str | None = None
    pages = 0
    fallback = False
    while pages < _MAX_PAGES:
        params: dict[str, Any] = {
            "industry": industry,
            "locale": locale,
            "limit": _PAGE_LIMIT,
        }
        if cursor:
            params["cursor"] = cursor
        body = get_json(f"{base}/v1/news", params)
        meta = body.get("meta") if isinstance(body.get("meta"), dict) else {}
        if meta.get("fallback") is True:
            fallback = True
            rows = []
            break
        page = _data_list(body, "news")
        rows.extend(item for item in page if isinstance(item, dict))
        pages += 1
        if sum(1 for row in rows if _proper_summary(row.get("summary"))) >= summary_limit:
            break
        cursor = meta.get("next_cursor")
        if not cursor:
            break
        if not isinstance(cursor, str) or cursor in seen_cursors:
            raise DeskError("desk cursor did not advance.")
        seen_cursors.add(cursor)
    else:
        raise DeskError("desk news walk exceeded 40 pages.")
    return rows, {"pages": pages, "fallback": fallback, "received": len(rows)}


def _bundle(
    stories: list[dict[str, Any]],
    topic_rows: list[Any],
    industry_doc: dict[str, Any],
    *,
    industry: str,
    locale: str,
    stats: dict[str, Any],
    layout: dict[str, int],
) -> dict[str, Any]:
    items: list[dict[str, Any]] = []
    for story in stories:
        mapped = _map_story(story, locale)
        if mapped is None or not mapped.get("summary"):
            continue
        items.append(mapped)
    items = items[: layout["max_items"]]
    name = industry_doc.get("name") or industry
    tagline = industry_doc.get("tagline")
    disclaimer = industry_doc.get("disclaimer")
    return {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "language": locale,
        "total": len(items),
        "items": items,
        "desk": {
            "industry": industry,
            "name": name if isinstance(name, str) else industry,
            "tagline": tagline if isinstance(tagline, str) else "",
            "disclaimer": disclaimer if isinstance(disclaimer, str) else "",
        },
        "fetch_stats": {
            "pages": stats["pages"],
            "received": stats["received"],
            "mapped": len(items),
            "topics": len(topic_rows),
            "fallback": stats["fallback"],
        },
    }


def _map_story(story: dict[str, Any], locale: str) -> dict[str, Any] | None:
    title = _clean(story.get("title"))
    url = story.get("url")
    if not title or not isinstance(url, str) or not url.strip():
        return None
    summary = _proper_summary(story.get("summary"))
    if summary is None:
        return None
    publisher = _clean(story.get("publisher")) or "Cybersecurity"
    published = story.get("published_at")
    return {
        "id": str(story.get("id") or url.strip()),
        "title": title,
        "url": url.strip(),
        "source": publisher,
        "published": published if isinstance(published, str) else None,
        "summary": summary,
        "language": story.get("language") if story.get("language") in _LOCALES else locale,
    }


def _data_list(body: dict[str, Any], what: str) -> list[Any]:
    data = body.get("data")
    if not isinstance(data, list):
        raise DeskError(f"desk {what} response has no data list.")
    return data


def _data_object(body: dict[str, Any], what: str) -> dict[str, Any]:
    data = body.get("data")
    if not isinstance(data, dict):
        raise DeskError(f"desk {what} response has no data object.")
    return data


def _proper_summary(value: Any) -> str | None:
    text = _clean(value)
    if not text or _URLISH.search(text):
        return None
    return text


def _clean(value: Any) -> str:
    if not isinstance(value, str):
        return ""
    return " ".join(value.split())


def _local_base(base: str) -> bool:
    if not base.startswith("http://"):
        return False
    host = base.removeprefix("http://").split("/", 1)[0].split(":", 1)[0]
    return host in {"localhost", "127.0.0.1"}


def _http_get(base: str) -> GetJson:
    def get_json(url: str, params: dict[str, Any]) -> dict[str, Any]:
        if not url.startswith(base + "/"):
            raise DeskError("desk URL escaped the configured base.")
        query = urllib.parse.urlencode({key: value for key, value in params.items() if value is not None})
        target = f"{url}?{query}" if query else url
        request = urllib.request.Request(
            target,
            headers={"User-Agent": _USER_AGENT, "Accept": "application/json"},
        )
        try:
            payload = _read_with_one_backoff(request)
        except DeskError:
            raise
        except Exception as exc:
            raise DeskError(f"desk request failed: {type(exc).__name__}: {exc}") from exc
        try:
            body = json.loads(payload)
        except json.JSONDecodeError as exc:
            raise DeskError("desk response was not JSON.") from exc
        if not isinstance(body, dict):
            raise DeskError("desk response was not an object.")
        return body

    return get_json


def _read_with_one_backoff(request: urllib.request.Request) -> bytes:
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            return response.read()
    except urllib.error.HTTPError as exc:
        if exc.code != 429:
            raise DeskError(f"desk returned HTTP {exc.code}.") from exc
        time.sleep(_retry_after(exc.headers.get("Retry-After")))
        try:
            with urllib.request.urlopen(request, timeout=20) as response:
                return response.read()
        except urllib.error.HTTPError as retry_exc:
            raise DeskError(f"desk returned HTTP {retry_exc.code}.") from retry_exc


def _retry_after(raw: str | None) -> float:
    try:
        seconds = float(raw or "")
    except ValueError:
        seconds = 1.0
    return min(max(seconds, 0.0), 5.0)
