"""Channel and preview message publishing helpers."""

from __future__ import annotations

import logging
from pathlib import Path
from typing import Any

from telegram import Bot, Message
from telegram.constants import ParseMode

from config import Config
from database import BotSettings, Database, PostRecord
from formatter import (
    TELEGRAM_CAPTION_LIMIT,
    build_cta_markup,
    format_channel_html,
    resolve_media_source,
)

logger = logging.getLogger(__name__)


async def send_post_to_chat(
    bot: Bot,
    chat_id: int | str,
    post: PostRecord,
    settings: BotSettings,
    media_dir: Path,
) -> Message:
    """Send a PostRecord (text, photo, or video) to a target Telegram chat/channel."""
    html_text = format_channel_html(post)
    reply_markup = build_cta_markup(post, settings)
    media_type, media_src = resolve_media_source(post, media_dir)

    if media_type == "none" or media_src is None:
        return await bot.send_message(
            chat_id=chat_id,
            text=html_text,
            parse_mode=ParseMode.HTML,
            reply_markup=reply_markup,
            disable_web_page_preview=settings.disable_web_page_preview,
        )

    # Check Telegram's 1024-char caption limit for media messages
    raw_len = len(post.body.strip())
    caption_fits = raw_len <= TELEGRAM_CAPTION_LIMIT and len(html_text) <= TELEGRAM_CAPTION_LIMIT

    async def _send_media(caption: str | None, markup: Any) -> Message:
        if isinstance(media_src, Path):
            with media_src.open("rb") as fh:
                if media_type == "photo":
                    return await bot.send_photo(
                        chat_id=chat_id,
                        photo=fh,
                        caption=caption,
                        parse_mode=ParseMode.HTML if caption else None,
                        reply_markup=markup,
                    )
                return await bot.send_video(
                    chat_id=chat_id,
                    video=fh,
                    caption=caption,
                    parse_mode=ParseMode.HTML if caption else None,
                    reply_markup=markup,
                )
        if media_type == "photo":
            return await bot.send_photo(
                chat_id=chat_id,
                photo=media_src,
                caption=caption,
                parse_mode=ParseMode.HTML if caption else None,
                reply_markup=markup,
            )
        return await bot.send_video(
            chat_id=chat_id,
            video=media_src,
            caption=caption,
            parse_mode=ParseMode.HTML if caption else None,
            reply_markup=markup,
        )

    if caption_fits:
        return await _send_media(html_text, reply_markup)

    # Fallback when caption exceeds 1024 chars: send media first, then full text
    await _send_media(None, None)
    return await bot.send_message(
        chat_id=chat_id,
        text=html_text,
        parse_mode=ParseMode.HTML,
        reply_markup=reply_markup,
        disable_web_page_preview=settings.disable_web_page_preview,
    )


async def publish_day_to_channel(
    bot: Bot,
    db: Database,
    config: Config,
    day: int,
    advance_next_day: bool = True,
) -> tuple[Message, int]:
    """Publish a day's post to the configured Telegram channel and record the result."""
    post = db.get_post(day)
    if post is None:
        raise ValueError(f"Konten untuk Hari {day} tidak ditemukan.")

    settings = db.get_settings()
    try:
        msg = await send_post_to_chat(
            bot=bot,
            chat_id=config.target_chat,
            post=post,
            settings=settings,
            media_dir=config.media_dir,
        )
    except Exception as exc:
        db.log_failure(day, str(config.target_chat), str(exc))
        logger.exception("Gagal memposting Hari %s ke channel %s", day, config.target_chat)
        raise

    next_day = db.mark_posted(
        day=day,
        channel_id=str(config.target_chat),
        message_id=msg.message_id,
        advance_next_day=advance_next_day,
    )
    logger.info(
        "Berhasil memposting Hari %s ke channel %s (message_id=%s, next_day=%s)",
        day,
        config.target_chat,
        msg.message_id,
        next_day,
    )
    return msg, next_day
