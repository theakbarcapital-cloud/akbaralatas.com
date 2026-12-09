"""Unit tests for Akbaralatas Telegram Channel Bot."""

from __future__ import annotations

import asyncio
from pathlib import Path
from unittest.mock import AsyncMock, MagicMock

import pytest

from config import Config, validate_time_str
from database import Database
from formatter import (
    TELEGRAM_CAPTION_LIMIT,
    build_cta_markup,
    format_channel_html,
    resolve_media_source,
)
from poster import publish_day_to_channel, send_post_to_chat
from seed_data import DEFAULT_POSTS


def test_seed_data_completeness_and_limits() -> None:
    assert len(DEFAULT_POSTS) == 30
    days = [p.day for p in DEFAULT_POSTS]
    assert days == list(range(1, 31))

    promo_posts = [p for p in DEFAULT_POSTS if p.post_type == "PROMO"]
    value_posts = [p for p in DEFAULT_POSTS if p.post_type == "VALUE"]
    assert len(promo_posts) == 16
    assert len(value_posts) == 14

    for post in promo_posts:
        assert post.cta_url.startswith("https://akbaralatas.com/")
        assert post.cta_url in post.body

    for post in DEFAULT_POSTS:
        assert len(post.body) <= TELEGRAM_CAPTION_LIMIT, (
            f"Hari {post.day} terlalu panjang ({len(post.body)} chars)"
        )


def test_validate_time_str() -> None:
    assert validate_time_str("09:00") == (9, 0)
    assert validate_time_str("23:59") == (23, 59)
    with pytest.raises(ValueError):
        validate_time_str("24:00")
    with pytest.raises(ValueError):
        validate_time_str("09-00")
    with pytest.raises(ValueError):
        validate_time_str("ab:cd")


def test_database_seed_and_progression(tmp_path: Path) -> None:
    db = Database(tmp_path / "test.db")
    db.init_and_seed("09:00", "Asia/Jakarta")
    # Calling again must be idempotent
    db.init_and_seed("10:00", "Asia/Jakarta")

    settings = db.get_settings()
    assert settings.post_time == "09:00"
    assert settings.next_day == 1
    assert settings.auto_post_enabled is True
    assert settings.loop_after_30 is True

    posts = db.list_posts()
    assert len(posts) == 30
    assert len(db.list_posts("PROMO")) == 16
    assert len(db.list_posts("VALUE")) == 14

    # Test edit & reset
    assert db.update_post_body(1, "Teks baru <tes> & promo")
    edited = db.get_post(1)
    assert edited is not None
    assert edited.body == "Teks baru <tes> & promo"
    assert format_channel_html(edited) == "Teks baru &lt;tes&gt; &amp; promo"

    assert db.reset_post(1)
    reset = db.get_post(1)
    assert reset is not None
    assert "Master Claude Ads" in reset.body

    # Test day progression 1 -> 2 and 30 -> 1 (loop on)
    next_after_1 = db.mark_posted(1, "-1001272016305", 101, advance_next_day=True)
    assert next_after_1 == 2
    next_after_30 = db.mark_posted(30, "-1001272016305", 130, advance_next_day=True)
    assert next_after_30 == 1

    # Test loop_after_30 = off stops auto_post at day 30
    db.set_setting("loop_after_30", "0")
    next_stopped = db.mark_posted(30, "-1001272016305", 131, advance_next_day=True)
    assert next_stopped == 30
    assert db.get_settings().auto_post_enabled is False


def test_media_resolution_and_cta(tmp_path: Path) -> None:
    db = Database(tmp_path / "media.db")
    db.init_and_seed("09:00", "Asia/Jakarta")
    media_dir = tmp_path / "media"
    media_dir.mkdir()

    post_1 = db.get_post(1)
    assert post_1 is not None
    assert resolve_media_source(post_1, media_dir) == ("none", None)

    # Local file discovery
    local_img = media_dir / "day_01.jpg"
    local_img.write_bytes(b"fake-jpg")
    m_type, m_src = resolve_media_source(post_1, media_dir)
    assert m_type == "photo"
    assert m_src == local_img

    # Explicit Telegram file_id overrides local file
    db.update_post_media(1, "video", "FILE_ID_VIDEO_123")
    post_1_updated = db.get_post(1)
    assert post_1_updated is not None
    assert resolve_media_source(post_1_updated, media_dir) == ("video", "FILE_ID_VIDEO_123")

    # CTA markup respects show_cta_button
    settings = db.get_settings()
    markup = build_cta_markup(post_1_updated, settings)
    assert markup is not None
    assert markup.inline_keyboard[0][0].url == "https://akbaralatas.com/produk/master-claude-ads"

    db.set_setting("show_cta_button", "0")
    assert build_cta_markup(post_1_updated, db.get_settings()) is None


def test_publish_day_text_and_photo(tmp_path: Path) -> None:
    db = Database(tmp_path / "pub.db")
    db.init_and_seed("09:00", "Asia/Jakarta")
    media_dir = tmp_path / "media"
    media_dir.mkdir()

    cfg = Config(
        bot_token="123:abc",
        channel_id="-1001272016305",
        channel_username="@akbaralatass",
        admin_ids={111},
        default_post_time="09:00",
        timezone="Asia/Jakarta",
        db_path=tmp_path / "pub.db",
        media_dir=media_dir,
    )
    assert cfg.target_chat == -1001272016305

    fake_msg = MagicMock()
    fake_msg.message_id = 777
    fake_bot = MagicMock()
    fake_bot.send_message = AsyncMock(return_value=fake_msg)
    fake_bot.send_photo = AsyncMock(return_value=fake_msg)

    async def _run() -> None:
        # Day 2 (VALUE, text only)
        msg, nxt = await publish_day_to_channel(fake_bot, db, cfg, day=2)
        assert msg.message_id == 777
        assert nxt == 3
        fake_bot.send_message.assert_awaited_once()

        # Day 1 with Telegram photo file_id
        db.update_post_media(1, "photo", "PHOTO_ID_999")
        post_1 = db.get_post(1)
        assert post_1 is not None
        await send_post_to_chat(fake_bot, cfg.target_chat, post_1, db.get_settings(), media_dir)
        fake_bot.send_photo.assert_awaited_once()

    asyncio.run(_run())
