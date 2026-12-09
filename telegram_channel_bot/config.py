"""Configuration loader for Akbaralatas Telegram Channel Bot."""

from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path
from zoneinfo import ZoneInfo

from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent


def _parse_admin_ids(raw: str) -> set[int]:
    ids: set[int] = set()
    for part in raw.split(","):
        cleaned = part.strip()
        if not cleaned:
            continue
        try:
            ids.add(int(cleaned))
        except ValueError as exc:
            raise ValueError(f"Invalid ADMIN_IDS entry: {cleaned!r}") from exc
    return ids


def validate_time_str(value: str) -> tuple[int, int]:
    """Validate and parse HH:MM 24-hour time string."""
    parts = value.strip().split(":")
    if len(parts) != 2:
        raise ValueError("Format jam harus HH:MM (contoh: 09:00)")
    try:
        hour = int(parts[0])
        minute = int(parts[1])
    except ValueError as exc:
        raise ValueError("Jam dan menit harus berupa angka (contoh: 09:00)") from exc
    if not (0 <= hour <= 23 and 0 <= minute <= 59):
        raise ValueError("Jam harus 00-23 dan menit 00-59")
    return hour, minute


@dataclass(frozen=True)
class Config:
    bot_token: str
    channel_id: str
    channel_username: str
    admin_ids: set[int]
    default_post_time: str
    timezone: str
    db_path: Path
    media_dir: Path

    @property
    def tzinfo(self) -> ZoneInfo:
        return ZoneInfo(self.timezone)

    @property
    def target_chat(self) -> int | str:
        """Return numeric chat_id if channel_id is numeric, else string username."""
        raw = self.channel_id.strip()
        try:
            return int(raw)
        except ValueError:
            return raw or self.channel_username


def load_config(env_path: Path | None = None) -> Config:
    load_dotenv(env_path or (BASE_DIR / ".env"))

    bot_token = os.getenv("BOT_TOKEN", "").strip()
    channel_id = os.getenv("CHANNEL_ID", "-1001272016305").strip()
    channel_username = os.getenv("CHANNEL_USERNAME", "@akbaralatass").strip()
    admin_ids = _parse_admin_ids(os.getenv("ADMIN_IDS", ""))
    default_post_time = os.getenv("DEFAULT_POST_TIME", "09:00").strip()
    validate_time_str(default_post_time)

    timezone = os.getenv("TIMEZONE", "Asia/Jakarta").strip()
    # Validate timezone early
    ZoneInfo(timezone)

    db_raw = os.getenv("DB_PATH", "data/bot_data.db").strip()
    db_path = Path(db_raw)
    if not db_path.is_absolute():
        db_path = BASE_DIR / db_path

    media_raw = os.getenv("MEDIA_DIR", "media").strip()
    media_dir = Path(media_raw)
    if not media_dir.is_absolute():
        media_dir = BASE_DIR / media_dir

    return Config(
        bot_token=bot_token,
        channel_id=channel_id,
        channel_username=channel_username,
        admin_ids=admin_ids,
        default_post_time=default_post_time,
        timezone=timezone,
        db_path=db_path,
        media_dir=media_dir,
    )
