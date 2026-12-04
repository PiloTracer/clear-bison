"""Local news cache. Page reads never call the desk."""

from __future__ import annotations

import json
import logging
import os
import threading
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

logger = logging.getLogger(__name__)

_DEFAULT_LANGUAGE = "en"
_CACHE_LANGUAGES = ("en", "es")
_REFRESH_RETRY_SECONDS = 60.0

_lock = threading.Lock()
_refresh_lock = threading.Lock()
_memory_cache: dict[str, Any] | None = None
_refresh_stop = threading.Event()
_refresh_thread: threading.Thread | None = None


def cache_path() -> Path:
    raw = (os.getenv("NEWS_CACHE_PATH") or "/app/data/news_cache.json").strip()
    return Path(raw)


def reset_state() -> None:
    """Drop the in-memory copy. Tests use this between cases."""
    global _memory_cache
    with _lock:
        _memory_cache = None


def public_payload(language: str | None) -> dict[str, Any]:
    """Return one language from the local cache. Does not call the desk."""
    lang = language if language in _CACHE_LANGUAGES else _DEFAULT_LANGUAGE
    cached = _load()
    bundles = cached.get("bundles") if isinstance(cached, dict) else None
    if not isinstance(bundles, dict):
        return _empty(lang)
    bundle = bundles.get(lang)
    if not isinstance(bundle, dict):
        lang = _DEFAULT_LANGUAGE
        bundle = bundles.get(lang)
    if not isinstance(bundle, dict):
        return _empty(lang)
    return _public(bundle, lang)


def refresh_news(*, get_json: Any = None) -> dict[str, Any]:
    """Replace the cache from the desk. On failure the previous file stays."""
    from clearbison_api.news.desk import build_language_bundles

    with _refresh_lock:
        logger.info("news refresh started")
        bundles = build_language_bundles(get_json=get_json)
        cache = {
            "version": 2,
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "source": "system-news",
            "bundles": bundles,
        }
        _store(cache)
        logger.info("news refresh stored: %s", _counts_text(bundles))
        return cache


def cache_stats() -> dict[str, Any]:
    """Where the cache lives, whether it is writable, and what it holds. Dev only."""
    path = cache_path()
    cached = _load()
    bundles = cached.get("bundles") if isinstance(cached, dict) else None
    counts = (
        {
            lang: len(bundle.get("items") or [])
            for lang, bundle in sorted(bundles.items())
            if isinstance(bundle, dict)
        }
        if isinstance(bundles, dict)
        else {}
    )
    return {
        "path": str(path),
        "present": isinstance(cached, dict),
        "directory_writable": os.access(path.parent, os.W_OK),
        "generated_at": cached.get("generated_at") if isinstance(cached, dict) else None,
        "age_seconds": _age_seconds(cached) if isinstance(cached, dict) else None,
        "counts": counts,
    }


def _counts_text(bundles: dict[str, Any]) -> str:
    return " ".join(
        f"{lang}={len(bundle.get('items') or [])}"
        for lang, bundle in sorted(bundles.items())
        if isinstance(bundle, dict)
    )


def start_background_refresh() -> None:
    global _refresh_thread
    if _refresh_thread is not None and _refresh_thread.is_alive():
        return
    _refresh_stop.clear()
    _refresh_thread = threading.Thread(
        target=_background_refresh_loop,
        name="news-desk-refresh",
        daemon=True,
    )
    _refresh_thread.start()


def stop_background_refresh() -> None:
    global _refresh_thread
    _refresh_stop.set()
    thread = _refresh_thread
    if thread is not None and thread is not threading.current_thread():
        thread.join(timeout=1)
    _refresh_thread = None


def _background_refresh_loop() -> None:
    while not _refresh_stop.is_set():
        try:
            delay = _refresh_once()
        except Exception as exc:
            logger.warning("background desk refresh stopped a cycle: %s: %s", type(exc).__name__, exc)
            delay = _REFRESH_RETRY_SECONDS
        if _refresh_stop.wait(delay):
            return


def _refresh_once() -> float:
    from clearbison_api.news.desk import ttl_seconds

    ttl = ttl_seconds()
    cached = _load()
    if cached is not None and not _is_stale(cached, ttl):
        age = _age_seconds(cached) or 0.0
        return max(1.0, ttl - age)
    try:
        refresh_news()
    except Exception as exc:
        logger.warning("news refresh failed, keeping the previous cache: %s: %s", type(exc).__name__, exc)
        return _REFRESH_RETRY_SECONDS
    return ttl


def _load() -> dict[str, Any] | None:
    global _memory_cache
    with _lock:
        if _memory_cache is not None:
            return _memory_cache
    path = cache_path()
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except FileNotFoundError:
        return None
    except (OSError, json.JSONDecodeError) as exc:
        logger.warning("news cache load failed: %s: %s", type(exc).__name__, exc)
        return None
    if not isinstance(data, dict):
        return None
    with _lock:
        if _memory_cache is None:
            _memory_cache = data
        else:
            data = _memory_cache
    return data


def _store(cache: dict[str, Any]) -> None:
    global _memory_cache
    path = cache_path()
    path.parent.mkdir(parents=True, exist_ok=True)
    # Uvicorn runs several workers, each with its own daemon: a shared temp name lets one
    # writer truncate the file another is about to publish.
    temporary = path.with_name(f"{path.name}.{os.getpid()}.{uuid.uuid4().hex}.tmp")
    try:
        temporary.write_text(json.dumps(cache, ensure_ascii=False), encoding="utf-8")
        temporary.replace(path)
    except OSError:
        temporary.unlink(missing_ok=True)
        raise
    with _lock:
        _memory_cache = cache


def _empty(language: str) -> dict[str, Any]:
    return {
        "language": language,
        "generated_at": None,
        "items": [],
        "desk": {
            "industry": "cybersecurity",
            "name": "",
            "tagline": "",
            "disclaimer": "",
        },
    }


def _public(bundle: dict[str, Any], language: str) -> dict[str, Any]:
    items: list[dict[str, Any]] = []
    for raw in bundle.get("items") or []:
        if not isinstance(raw, dict):
            continue
        url = raw.get("url")
        title = raw.get("title")
        summary = raw.get("summary")
        if not isinstance(url, str) or not isinstance(title, str) or not isinstance(summary, str):
            continue
        items.append(
            {
                "id": str(raw.get("id") or url),
                "title": title,
                "url": url,
                "source": raw.get("source") if isinstance(raw.get("source"), str) else "",
                "published": raw.get("published") if isinstance(raw.get("published"), str) else None,
                "summary": summary,
            }
        )
    desk = bundle.get("desk") if isinstance(bundle.get("desk"), dict) else {}
    return {
        "language": language,
        "generated_at": bundle.get("generated_at") if isinstance(bundle.get("generated_at"), str) else None,
        "items": items,
        "desk": {
            "industry": desk.get("industry") if isinstance(desk.get("industry"), str) else "cybersecurity",
            "name": desk.get("name") if isinstance(desk.get("name"), str) else "",
            "tagline": desk.get("tagline") if isinstance(desk.get("tagline"), str) else "",
            "disclaimer": desk.get("disclaimer") if isinstance(desk.get("disclaimer"), str) else "",
        },
    }


def _age_seconds(cache: dict[str, Any]) -> float | None:
    raw = cache.get("generated_at")
    if not isinstance(raw, str):
        return None
    try:
        stamp = datetime.fromisoformat(raw)
    except ValueError:
        return None
    if stamp.tzinfo is None:
        stamp = stamp.replace(tzinfo=timezone.utc)
    return (datetime.now(timezone.utc) - stamp).total_seconds()


def _is_stale(cache: dict[str, Any], ttl: float) -> bool:
    age = _age_seconds(cache)
    if age is None:
        return True
    return age >= ttl
