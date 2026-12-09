"""Formatting helpers for channel posts and admin views."""

from __future__ import annotations

import html
from pathlib import Path

from telegram import InlineKeyboardButton, InlineKeyboardMarkup

from database import BotSettings, PostRecord

TELEGRAM_TEXT_LIMIT = 4096
TELEGRAM_CAPTION_LIMIT = 1024

PHOTO_EXTENSIONS = (".jpg", ".jpeg", ".png", ".webp")
VIDEO_EXTENSIONS = (".mp4", ".mov", ".m4v")


def format_channel_html(post: PostRecord) -> str:
    """Escape body text for safe Telegram HTML parse_mode."""
    return html.escape(post.body.strip())


def build_cta_markup(
    post: PostRecord, settings: BotSettings
) -> InlineKeyboardMarkup | None:
    """Build inline URL button for promo posts when enabled."""
    if not settings.show_cta_button:
        return None
    if not post.cta_url:
        return None
    label = post.cta_label.strip() or "👉 Lihat Selengkapnya"
    return InlineKeyboardMarkup([[InlineKeyboardButton(text=label, url=post.cta_url)]])


def resolve_media_source(
    post: PostRecord, media_dir: Path
) -> tuple[str, str | Path | None]:
    """Resolve media type ('none' | 'photo' | 'video') and source (Telegram file_id or Path).

    Explicit DB attachment takes priority; otherwise checks `media/day_XX.*` files.
    """
    if post.media_type in ("photo", "video") and post.media_ref:
        candidate = Path(post.media_ref)
        if not candidate.is_absolute():
            rel_candidate = media_dir / post.media_ref
            if rel_candidate.exists():
                return post.media_type, rel_candidate
        if candidate.exists():
            return post.media_type, candidate
        # Assume Telegram file_id
        return post.media_type, post.media_ref

    if media_dir.exists():
        stems = (f"day_{post.day:02d}", f"day_{post.day}")
        for stem in stems:
            for ext in PHOTO_EXTENSIONS:
                path = media_dir / f"{stem}{ext}"
                if path.exists():
                    return "photo", path
            for ext in VIDEO_EXTENSIONS:
                path = media_dir / f"{stem}{ext}"
                if path.exists():
                    return "video", path

    return "none", None


def format_post_metadata_line(post: PostRecord, media_dir: Path) -> str:
    """Return human-readable summary metadata for admin preview."""
    media_type, media_src = resolve_media_source(post, media_dir)
    if media_type == "photo":
        media_badge = "🖼️ Foto" + (" (file lokal)" if isinstance(media_src, Path) else " (Telegram)")
    elif media_type == "video":
        media_badge = "🎬 Video" + (" (file lokal)" if isinstance(media_src, Path) else " (Telegram)")
    else:
        media_badge = "➖ Tanpa media"

    type_badge = "🟠 PROMO" if post.post_type == "PROMO" else "🔵 VALUE"
    posted_info = (
        f"Sudah diposting {post.posted_count}x"
        if post.posted_count > 0
        else "Belum pernah diposting"
    )
    return (
        f"<b>Hari {post.day}/30</b> · Minggu {post.week} · {type_badge}\n"
        f"📌 <b>{html.escape(post.title)}</b>\n"
        f"📎 Media: {html.escape(media_badge)} · 📊 {posted_info}"
    )
