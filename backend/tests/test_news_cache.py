"""News cache rules. The read path must not call the desk."""

from __future__ import annotations

import json
import os
import tempfile
import unittest
import urllib.error
import urllib.request
from pathlib import Path
from unittest.mock import patch

from clearbison_api.news.cache import _refresh_once, cache_stats, public_payload, refresh_news, reset_state
from clearbison_api.news.desk import DeskError


class NewsCacheTests(unittest.TestCase):
    def setUp(self) -> None:
        self._tmpdir = tempfile.TemporaryDirectory()
        self._path = Path(self._tmpdir.name) / "news_cache.json"
        self._env = patch.dict(os.environ, {"NEWS_CACHE_PATH": str(self._path)})
        self._env.start()
        reset_state()

    def tearDown(self) -> None:
        reset_state()
        self._env.stop()
        self._tmpdir.cleanup()

    def test_read_does_not_call_the_network(self) -> None:
        def explode(*_args, **_kwargs):
            raise AssertionError("desk called")

        with patch.object(urllib.request, "urlopen", explode):
            payload = public_payload("en")
        self.assertEqual(payload["language"], "en")
        self.assertEqual(payload["items"], [])
        self.assertEqual(payload["generated_at"], None)

    def test_unknown_language_returns_english(self) -> None:
        self.assertEqual(public_payload("fr")["language"], "en")
        self.assertEqual(public_payload(None)["language"], "en")

    def test_failed_refresh_keeps_the_previous_file(self) -> None:
        original = {"version": 2, "generated_at": "2026-12-04T00:00:00+00:00", "bundles": {"en": _bundle("kept")}}
        self._path.write_text(json.dumps(original), encoding="utf-8")

        def fail_json(_url: str, _params: dict) -> dict:
            raise DeskError("down")

        with self.assertRaises(DeskError):
            refresh_news(get_json=fail_json)

        self.assertEqual(json.loads(self._path.read_text(encoding="utf-8")), original)
        reset_state()
        payload = public_payload("en")
        self.assertEqual(payload["items"][0]["title"], "kept")

    def test_refresh_then_read_uses_the_cache_only(self) -> None:
        calls = {"n": 0}

        def get_json(url: str, params: dict) -> dict:
            calls["n"] += 1
            if url.endswith("/v1/news"):
                return {"data": [_story()], "meta": {}}
            if "/v1/industries/" in url:
                return {"data": {"name": "Cybersecurity & Threat Intelligence", "tagline": "Desk", "disclaimer": "Sources"}}
            if url.endswith("/v1/topics"):
                return {"data": []}
            raise DeskError(url)

        refresh_news(get_json=get_json)
        calls["n"] = 0

        def explode(*_args, **_kwargs):
            raise AssertionError("desk called on read")

        with patch.object(urllib.request, "urlopen", explode):
            payload = public_payload("es")
        self.assertEqual(calls["n"], 0)
        self.assertEqual(payload["language"], "es")
        self.assertEqual(payload["items"][0]["url"], "https://example.com/story")
        self.assertEqual(payload["desk"]["name"], "Cybersecurity & Threat Intelligence")

    def test_refresh_logs_item_counts(self) -> None:
        with self.assertLogs("clearbison_api.news.cache", level="INFO") as logs:
            refresh_news(get_json=_desk_json())
        joined = "\n".join(logs.output)
        self.assertIn("news refresh started", joined)
        self.assertIn("en=1 es=1", joined)

    def test_daemon_logs_why_a_refresh_failed(self) -> None:
        def deny(*_args, **_kwargs):
            raise urllib.error.URLError("no route to host")

        with patch.object(urllib.request, "urlopen", deny):
            with self.assertLogs("clearbison_api.news.cache", level="WARNING") as logs:
                self.assertEqual(_refresh_once(), 60.0)
        joined = "\n".join(logs.output)
        self.assertIn("desk request failed", joined)
        self.assertIn("no route to host", joined)

    def test_unwritable_cache_dir_logs_the_reason_and_keeps_reads_empty(self) -> None:
        def deny_mkdir(*_args, **_kwargs):
            raise PermissionError(13, "Permission denied", "/app/data")

        with patch.object(Path, "mkdir", deny_mkdir):
            with self.assertLogs("clearbison_api.news.cache", level="WARNING") as logs:
                self.assertEqual(_refresh_once(), 60.0)
            self.assertIn("Permission denied", "\n".join(logs.output))
            self.assertEqual(public_payload("en")["items"], [])
            self.assertFalse(cache_stats()["present"])

    def test_cache_stats_reports_counts_after_a_refresh(self) -> None:
        refresh_news(get_json=_desk_json())
        stats = cache_stats()
        self.assertTrue(stats["present"])
        self.assertTrue(stats["directory_writable"])
        self.assertEqual(stats["counts"], {"en": 1, "es": 1})
        self.assertIsNotNone(stats["generated_at"])
        self.assertGreaterEqual(stats["age_seconds"], 0.0)


def _desk_json():
    def get_json(url: str, params: dict) -> dict:
        if url.endswith("/v1/news"):
            return {"data": [_story()], "meta": {}}
        if "/v1/industries/" in url:
            return {"data": {"name": "Cybersecurity & Threat Intelligence", "tagline": "Desk", "disclaimer": "Sources"}}
        if url.endswith("/v1/topics"):
            return {"data": []}
        raise DeskError(url)

    return get_json


def _story() -> dict:
    return {
        "id": "s1",
        "title": "Patch the gate",
        "url": "https://example.com/story",
        "publisher": "Example",
        "published_at": "2026-12-04T12:00:00Z",
        "summary": "A short original summary.",
    }


def _bundle(title: str) -> dict:
    return {
        "generated_at": "2026-12-04T00:00:00+00:00",
        "language": "en",
        "items": [
            {
                "id": "s1",
                "title": title,
                "url": "https://example.com/story",
                "source": "Example",
                "published": "2026-12-04T12:00:00Z",
                "summary": "Kept summary.",
            }
        ],
        "desk": {"industry": "cybersecurity", "name": "Cyber", "tagline": "", "disclaimer": ""},
    }


if __name__ == "__main__":
    unittest.main()
