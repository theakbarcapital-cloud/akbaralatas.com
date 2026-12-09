"""SQLite persistence layer for Akbaralatas Telegram Channel Bot."""

from __future__ import annotations

import sqlite3
from contextlib import contextmanager
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Iterator

from seed_data import DEFAULT_POSTS, SEED_BY_DAY


def _utc_now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


@dataclass(frozen=True)
class PostRecord:
    day: int
    week: int
    post_type: str
    title: str
    body: str
    cta_url: str
    cta_label: str
    media_type: str  # "none" | "photo" | "video"
    media_ref: str
    posted_count: int
    last_posted_at: str | None
    updated_at: str


@dataclass(frozen=True)
class BotSettings:
    post_time: str
    timezone: str
    auto_post_enabled: bool
    next_day: int
    loop_after_30: bool
    show_cta_button: bool
    disable_web_page_preview: bool


@dataclass(frozen=True)
class PostLogRecord:
    id: int
    day: int
    channel_id: str
    message_id: int | None
    status: str
    error: str
    sent_at: str


class Database:
    """Thread-safe lightweight SQLite wrapper for bot state and 30-day posts."""

    def __init__(self, db_path: Path) -> None:
        self.db_path = db_path
        self.db_path.parent.mkdir(parents=True, exist_ok=True)

    @contextmanager
    def _connect(self) -> Iterator[sqlite3.Connection]:
        conn = sqlite3.connect(self.db_path, timeout=15.0)
        conn.row_factory = sqlite3.Row
        try:
            yield conn
            conn.commit()
        except Exception:
            conn.rollback()
            raise
        finally:
            conn.close()

    def init_and_seed(self, default_post_time: str, default_timezone: str) -> None:
        """Create schema and populate default settings and 30-day posts if missing."""
        with self._connect() as conn:
            conn.executescript(
                """
                CREATE TABLE IF NOT EXISTS settings (
                    key TEXT PRIMARY KEY,
                    value TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS posts (
                    day INTEGER PRIMARY KEY,
                    week INTEGER NOT NULL,
                    post_type TEXT NOT NULL,
                    title TEXT NOT NULL,
                    body TEXT NOT NULL,
                    cta_url TEXT NOT NULL DEFAULT '',
                    cta_label TEXT NOT NULL DEFAULT '',
                    media_type TEXT NOT NULL DEFAULT 'none',
                    media_ref TEXT NOT NULL DEFAULT '',
                    posted_count INTEGER NOT NULL DEFAULT 0,
                    last_posted_at TEXT,
                    updated_at TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS post_logs (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    day INTEGER NOT NULL,
                    channel_id TEXT NOT NULL,
                    message_id INTEGER,
                    status TEXT NOT NULL,
                    error TEXT NOT NULL DEFAULT '',
                    sent_at TEXT NOT NULL
                );
                """
            )

            default_settings = {
                "post_time": default_post_time,
                "timezone": default_timezone,
                "auto_post_enabled": "1",
                "next_day": "1",
                "loop_after_30": "1",
                "show_cta_button": "1",
                "disable_web_page_preview": "0",
            }
            for key, value in default_settings.items():
                conn.execute(
                    "INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)",
                    (key, value),
                )

            now = _utc_now_iso()
            for post in DEFAULT_POSTS:
                conn.execute(
                    """
                    INSERT OR IGNORE INTO posts (
                        day, week, post_type, title, body, cta_url, cta_label,
                        media_type, media_ref, posted_count, last_posted_at, updated_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, 'none', '', 0, NULL, ?)
                    """,
                    (
                        post.day,
                        post.week,
                        post.post_type,
                        post.title,
                        post.body,
                        post.cta_url,
                        post.cta_label,
                        now,
                    ),
                )

    def get_settings(self) -> BotSettings:
        with self._connect() as conn:
            rows = conn.execute("SELECT key, value FROM settings").fetchall()
        data = {row["key"]: row["value"] for row in rows}
        return BotSettings(
            post_time=data.get("post_time", "09:00"),
            timezone=data.get("timezone", "Asia/Jakarta"),
            auto_post_enabled=data.get("auto_post_enabled", "1") == "1",
            next_day=int(data.get("next_day", "1")),
            loop_after_30=data.get("loop_after_30", "1") == "1",
            show_cta_button=data.get("show_cta_button", "1") == "1",
            disable_web_page_preview=data.get("disable_web_page_preview", "0") == "1",
        )

    def set_setting(self, key: str, value: str) -> None:
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO settings (key, value) VALUES (?, ?)
                ON CONFLICT(key) DO UPDATE SET value = excluded.value
                """,
                (key, value),
            )

    def _row_to_post(self, row: sqlite3.Row) -> PostRecord:
        return PostRecord(
            day=row["day"],
            week=row["week"],
            post_type=row["post_type"],
            title=row["title"],
            body=row["body"],
            cta_url=row["cta_url"],
            cta_label=row["cta_label"],
            media_type=row["media_type"],
            media_ref=row["media_ref"],
            posted_count=row["posted_count"],
            last_posted_at=row["last_posted_at"],
            updated_at=row["updated_at"],
        )

    def get_post(self, day: int) -> PostRecord | None:
        with self._connect() as conn:
            row = conn.execute("SELECT * FROM posts WHERE day = ?", (day,)).fetchone()
        return self._row_to_post(row) if row else None

    def list_posts(self, post_type: str | None = None) -> list[PostRecord]:
        with self._connect() as conn:
            if post_type in ("VALUE", "PROMO"):
                rows = conn.execute(
                    "SELECT * FROM posts WHERE post_type = ? ORDER BY day ASC",
                    (post_type,),
                ).fetchall()
            else:
                rows = conn.execute("SELECT * FROM posts ORDER BY day ASC").fetchall()
        return [self._row_to_post(r) for r in rows]

    def update_post_body(self, day: int, body: str) -> bool:
        with self._connect() as conn:
            cur = conn.execute(
                "UPDATE posts SET body = ?, updated_at = ? WHERE day = ?",
                (body, _utc_now_iso(), day),
            )
        return cur.rowcount > 0

    def update_post_media(self, day: int, media_type: str, media_ref: str) -> bool:
        if media_type not in ("none", "photo", "video"):
            raise ValueError(f"Unsupported media_type: {media_type}")
        with self._connect() as conn:
            cur = conn.execute(
                "UPDATE posts SET media_type = ?, media_ref = ?, updated_at = ? WHERE day = ?",
                (media_type, media_ref, _utc_now_iso(), day),
            )
        return cur.rowcount > 0

    def reset_post(self, day: int) -> bool:
        seed = SEED_BY_DAY.get(day)
        if not seed:
            return False
        with self._connect() as conn:
            cur = conn.execute(
                """
                UPDATE posts
                SET title = ?, body = ?, cta_url = ?, cta_label = ?,
                    media_type = 'none', media_ref = '', updated_at = ?
                WHERE day = ?
                """,
                (seed.title, seed.body, seed.cta_url, seed.cta_label, _utc_now_iso(), day),
            )
        return cur.rowcount > 0

    def mark_posted(
        self,
        day: int,
        channel_id: str,
        message_id: int | None,
        advance_next_day: bool = True,
    ) -> int:
        now = _utc_now_iso()
        with self._connect() as conn:
            conn.execute(
                """
                UPDATE posts
                SET posted_count = posted_count + 1, last_posted_at = ?
                WHERE day = ?
                """,
                (now, day),
            )
            conn.execute(
                """
                INSERT INTO post_logs (day, channel_id, message_id, status, error, sent_at)
                VALUES (?, ?, ?, 'SUCCESS', '', ?)
                """,
                (day, channel_id, message_id, now),
            )

            settings_rows = conn.execute("SELECT key, value FROM settings").fetchall()
            settings_map = {r["key"]: r["value"] for r in settings_rows}
            current_next = int(settings_map.get("next_day", "1"))
            loop_after_30 = settings_map.get("loop_after_30", "1") == "1"

            if advance_next_day:
                if day < 30:
                    new_next = day + 1
                elif loop_after_30:
                    new_next = 1
                else:
                    new_next = 30
                    conn.execute(
                        """
                        INSERT INTO settings (key, value) VALUES ('auto_post_enabled', '0')
                        ON CONFLICT(key) DO UPDATE SET value = '0'
                        """
                    )
                conn.execute(
                    """
                    INSERT INTO settings (key, value) VALUES ('next_day', ?)
                    ON CONFLICT(key) DO UPDATE SET value = excluded.value
                    """,
                    (str(new_next),),
                )
                return new_next
            return current_next

    def log_failure(self, day: int, channel_id: str, error: str) -> None:
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO post_logs (day, channel_id, message_id, status, error, sent_at)
                VALUES (?, ?, NULL, 'ERROR', ?, ?)
                """,
                (day, channel_id, error, _utc_now_iso()),
            )

    def get_recent_logs(self, limit: int = 10) -> list[PostLogRecord]:
        with self._connect() as conn:
            rows = conn.execute(
                "SELECT * FROM post_logs ORDER BY id DESC LIMIT ?",
                (limit,),
            ).fetchall()
        return [
            PostLogRecord(
                id=r["id"],
                day=r["day"],
                channel_id=r["channel_id"],
                message_id=r["message_id"],
                status=r["status"],
                error=r["error"],
                sent_at=r["sent_at"],
            )
            for r in rows
        ]
