"""Telegram admin bot command, callback, and media handlers."""

from __future__ import annotations

import html
import logging
from typing import Any

from telegram import InlineKeyboardButton, InlineKeyboardMarkup, Update
from telegram.constants import ChatMemberStatus, ParseMode
from telegram.ext import ContextTypes

from config import Config, validate_time_str
from database import BotSettings, Database, PostRecord
from formatter import format_post_metadata_line, resolve_media_source
from poster import publish_day_to_channel, send_post_to_chat
from scheduler import schedule_daily_job

logger = logging.getLogger(__name__)

LIST_PAGE_SIZE = 10


def _get_deps(context: ContextTypes.DEFAULT_TYPE) -> tuple[Database, Config]:
    return context.application.bot_data["db"], context.application.bot_data["config"]


async def _ensure_admin(update: Update, context: ContextTypes.DEFAULT_TYPE) -> bool:
    """Verify the sender is in ADMIN_IDS. Always replies helpfully if not configured."""
    user = update.effective_user
    if user is None:
        return False
    _, config = _get_deps(context)

    if not config.admin_ids:
        msg = (
            "⚠️ <b>ADMIN_IDS belum diatur di file .env</b>\n\n"
            f"User ID Telegram kamu adalah: <code>{user.id}</code>\n"
            "Masukkan ke file <code>.env</code>:\n"
            f"<code>ADMIN_IDS={user.id}</code>\n"
            "Lalu restart bot."
        )
        if update.effective_message:
            await update.effective_message.reply_text(msg, parse_mode=ParseMode.HTML)
        elif update.callback_query:
            await update.callback_query.answer("ADMIN_IDS belum diisi di .env", show_alert=True)
        return False

    if user.id not in config.admin_ids:
        if update.callback_query:
            await update.callback_query.answer("⛔ Akses ditolak (khusus admin).", show_alert=True)
        elif update.effective_message:
            await update.effective_message.reply_text("⛔ Kamu tidak memiliki akses admin untuk bot ini.")
        return False

    return True


def _parse_day_arg(args: list[str] | None) -> int | None:
    if not args:
        return None
    try:
        day = int(args[0])
    except ValueError:
        return None
    return day if 1 <= day <= 30 else None


def _build_dashboard_text(db: Database, config: Config) -> str:
    s = db.get_settings()
    next_post = db.get_post(s.next_day)
    posts = db.list_posts()
    promo_with_media = sum(
        1
        for p in posts
        if p.post_type == "PROMO" and resolve_media_source(p, config.media_dir)[0] != "none"
    )
    total_promo = sum(1 for p in posts if p.post_type == "PROMO")
    total_posted = sum(1 for p in posts if p.posted_count > 0)

    auto_status = "🟢 AKTIF" if s.auto_post_enabled else "🔴 PAUSE"
    loop_status = "🔁 ON (ulang dari Hari 1)" if s.loop_after_30 else "⏹️ OFF (berhenti di Hari 30)"
    cta_status = "🔘 ON" if s.show_cta_button else "➖ OFF"
    next_title = html.escape(next_post.title) if next_post else "-"
    next_type = next_post.post_type if next_post else "-"

    return (
        "🤖 <b>Akbaralatas Channel Bot</b>\n"
        f"📢 Channel: <b>{html.escape(config.channel_username)}</b> (<code>{html.escape(str(config.target_chat))}</code>)\n\n"
        f"• Status Auto-Post: {auto_status}\n"
        f"• Jam Posting Harian: <b>{html.escape(s.post_time)}</b> ({html.escape(s.timezone)})\n"
        f"• Giliran Berikutnya: <b>Hari {s.next_day}/30</b> ({next_type} · {next_title})\n"
        f"• Mode Loop 30 Hari: {loop_status}\n"
        f"• Tombol CTA Promo: {cta_status}\n"
        f"• Konten Pernah Terposting: <b>{total_posted}/30</b>\n"
        f"• Promo Sudah Ada Media: <b>{promo_with_media}/{total_promo}</b>\n\n"
        "<i>Gunakan tombol di bawah atau ketik /help untuk daftar command.</i>"
    )


def _build_dashboard_keyboard(settings: BotSettings) -> InlineKeyboardMarkup:
    toggle_auto_label = "⏸️ Pause Auto-Post" if settings.auto_post_enabled else "▶️ Aktifkan Auto-Post"
    toggle_cta_label = "🔘 Tombol CTA: ON" if settings.show_cta_button else "🔘 Tombol CTA: OFF"
    toggle_loop_label = "🔁 Loop 30→1: ON" if settings.loop_after_30 else "🔁 Loop 30→1: OFF"

    return InlineKeyboardMarkup(
        [
            [
                InlineKeyboardButton("👁️ Preview Hari Berikutnya", callback_data="cb:preview_next"),
                InlineKeyboardButton("🚀 Posting Sekarang", callback_data="cb:confirm_post_next"),
            ],
            [
                InlineKeyboardButton("📋 Daftar 30 Konten", callback_data="cb:list:ALL:0"),
                InlineKeyboardButton("📊 Refresh Status", callback_data="cb:status"),
            ],
            [
                InlineKeyboardButton(toggle_auto_label, callback_data="cb:toggle_autopost"),
                InlineKeyboardButton(toggle_cta_label, callback_data="cb:toggle_cta"),
            ],
            [
                InlineKeyboardButton(toggle_loop_label, callback_data="cb:toggle_loop"),
                InlineKeyboardButton("🔌 Test Channel", callback_data="cb:test_channel"),
            ],
            [
                InlineKeyboardButton("📜 Riwayat Posting", callback_data="cb:logs"),
            ],
        ]
    )


def _build_list_keyboard(
    posts: list[PostRecord],
    filter_type: str,
    page: int,
    config: Config,
) -> tuple[str, InlineKeyboardMarkup]:
    total = len(posts)
    total_pages = max(1, (total + LIST_PAGE_SIZE - 1) // LIST_PAGE_SIZE)
    page = max(0, min(page, total_pages - 1))
    start = page * LIST_PAGE_SIZE
    chunk = posts[start : start + LIST_PAGE_SIZE]

    lines = [
        f"📋 <b>Daftar Konten ({html.escape(filter_type)})</b> — Halaman {page + 1}/{total_pages}",
        "Klik salah satu hari untuk preview / edit / tambah media:\n",
    ]

    buttons: list[list[InlineKeyboardButton]] = [
        [
            InlineKeyboardButton(
                f"{'• ' if filter_type == 'ALL' else ''}Semua",
                callback_data="cb:list:ALL:0",
            ),
            InlineKeyboardButton(
                f"{'• ' if filter_type == 'VALUE' else ''}🔵 Value",
                callback_data="cb:list:VALUE:0",
            ),
            InlineKeyboardButton(
                f"{'• ' if filter_type == 'PROMO' else ''}🟠 Promo",
                callback_data="cb:list:PROMO:0",
            ),
        ]
    ]

    for post in chunk:
        media_type, _ = resolve_media_source(post, config.media_dir)
        media_icon = "🖼️" if media_type == "photo" else ("🎬" if media_type == "video" else "")
        type_icon = "🟠" if post.post_type == "PROMO" else "🔵"
        done_icon = "✅" if post.posted_count > 0 else "⏳"
        short_title = post.title[:28] + ("…" if len(post.title) > 28 else "")
        lines.append(
            f"{done_icon} <b>H{post.day:02d}</b> {type_icon} {html.escape(post.title)} {media_icon}"
        )
        buttons.append(
            [
                InlineKeyboardButton(
                    f"H{post.day:02d} · {type_icon} {short_title} {media_icon}".strip(),
                    callback_data=f"cb:view:{post.day}",
                )
            ]
        )

    nav_row: list[InlineKeyboardButton] = []
    if page > 0:
        nav_row.append(
            InlineKeyboardButton("⬅️ Prev", callback_data=f"cb:list:{filter_type}:{page - 1}")
        )
    nav_row.append(InlineKeyboardButton("🏠 Menu", callback_data="cb:status"))
    if page < total_pages - 1:
        nav_row.append(
            InlineKeyboardButton("Next ➡️", callback_data=f"cb:list:{filter_type}:{page + 1}")
        )
    buttons.append(nav_row)

    return "\n".join(lines), InlineKeyboardMarkup(buttons)


def _build_day_actions_keyboard(post: PostRecord, has_media: bool) -> InlineKeyboardMarkup:
    rows: list[list[InlineKeyboardButton]] = [
        [
            InlineKeyboardButton("🚀 Post ke Channel", callback_data=f"cb:ask_post:{post.day}"),
            InlineKeyboardButton("🎯 Set Giliran Next", callback_data=f"cb:set_next:{post.day}"),
        ],
        [
            InlineKeyboardButton("🖼️ Set Foto/Video", callback_data=f"cb:ask_media:{post.day}"),
            InlineKeyboardButton("✏️ Edit Teks", callback_data=f"cb:ask_edit:{post.day}"),
        ],
    ]
    third_row: list[InlineKeyboardButton] = []
    if has_media:
        third_row.append(
            InlineKeyboardButton("🗑️ Hapus Media", callback_data=f"cb:clear_media:{post.day}")
        )
    third_row.append(
        InlineKeyboardButton("↩️ Reset Default", callback_data=f"cb:reset_day:{post.day}")
    )
    rows.append(third_row)
    rows.append(
        [
            InlineKeyboardButton("📋 Kembali ke Daftar", callback_data="cb:list:ALL:0"),
            InlineKeyboardButton("🏠 Menu", callback_data="cb:status"),
        ]
    )
    return InlineKeyboardMarkup(rows)


async def _send_day_preview(
    context: ContextTypes.DEFAULT_TYPE,
    chat_id: int,
    day: int,
) -> None:
    db, config = _get_deps(context)
    post = db.get_post(day)
    if post is None:
        await context.bot.send_message(chat_id=chat_id, text=f"❌ Hari {day} tidak ditemukan.")
        return

    settings = db.get_settings()
    meta = format_post_metadata_line(post, config.media_dir)
    media_type, _ = resolve_media_source(post, config.media_dir)

    await context.bot.send_message(
        chat_id=chat_id,
        text=f"👁️ <b>PREVIEW KONTEN</b>\n{meta}\n\n<i>Di bawah ini tampilan persis di channel:</i>",
        parse_mode=ParseMode.HTML,
    )
    await send_post_to_chat(
        bot=context.bot,
        chat_id=chat_id,
        post=post,
        settings=settings,
        media_dir=config.media_dir,
    )
    await context.bot.send_message(
        chat_id=chat_id,
        text=f"⚙️ Aksi untuk <b>Hari {day}/30</b>:",
        parse_mode=ParseMode.HTML,
        reply_markup=_build_day_actions_keyboard(post, has_media=(media_type != "none")),
    )


async def _check_channel_connection(context: ContextTypes.DEFAULT_TYPE) -> str:
    _, config = _get_deps(context)
    try:
        chat = await context.bot.get_chat(config.target_chat)
        me = await context.bot.get_me()
        member = await context.bot.get_chat_member(chat.id, me.id)
        can_post = getattr(member, "can_post_messages", None)
        is_admin = member.status in (ChatMemberStatus.ADMINISTRATOR, ChatMemberStatus.OWNER)

        if is_admin and (can_post is None or can_post):
            return (
                "✅ <b>Koneksi Channel OK!</b>\n"
                f"Nama Channel: <b>{html.escape(chat.title or '-')}</b>\n"
                f"Username: @{html.escape(chat.username or '-')}\n"
                f"Chat ID: <code>{chat.id}</code>\n"
                "Status Bot: Admin (siap posting 🚀)"
            )
        return (
            "⚠️ <b>Bot sudah di channel, tapi izin belum lengkap!</b>\n"
            f"Status: <code>{member.status}</code> · can_post_messages=<code>{can_post}</code>\n"
            "Jadikan bot sebagai <b>Administrator</b> dan aktifkan izin <b>Post Messages</b>."
        )
    except Exception as exc:
        return (
            "❌ <b>Gagal terhubung ke channel!</b>\n"
            f"Target: <code>{html.escape(str(config.target_chat))}</code>\n"
            f"Error: <code>{html.escape(str(exc))}</code>\n\n"
            "Pastikan bot sudah ditambahkan sebagai <b>Admin</b> di channel "
            f"{html.escape(config.channel_username)}."
        )


# ---------------------------------------------------------------------------
# Command Handlers
# ---------------------------------------------------------------------------


async def cmd_myid(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    user = update.effective_user
    if user and update.effective_message:
        await update.effective_message.reply_text(
            f"🆔 User ID Telegram kamu: <code>{user.id}</code>",
            parse_mode=ParseMode.HTML,
        )


async def cmd_start(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    db, config = _get_deps(context)
    settings = db.get_settings()
    if update.effective_message:
        await update.effective_message.reply_text(
            _build_dashboard_text(db, config),
            parse_mode=ParseMode.HTML,
            reply_markup=_build_dashboard_keyboard(settings),
        )


async def cmd_help(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    help_text = (
        "📖 <b>Panduan Command Bot Akbaralatas</b>\n\n"
        "• /start atau /menu — Buka dashboard kontrol\n"
        "• /status — Lihat status jadwal & antrian hari ini\n"
        "• /list [all|value|promo] — Daftar 30 status harian\n"
        "• /next — Preview status yang akan diposting berikutnya\n"
        "• /preview &lt;1-30&gt; — Preview status hari tertentu\n"
        "• /post &lt;1-30&gt; — Posting manual ke channel (pakai konfirmasi)\n"
        "• /setday &lt;1-30&gt; — Atur giliran hari berikutnya\n"
        "• /settime &lt;HH:MM&gt; — Ubah jam auto-post harian (WIB)\n"
        "• /pause / /resume — Jeda atau lanjutkan auto-post\n"
        "• /loop &lt;on|off&gt; — Ulang ke Hari 1 setelah Hari 30\n"
        "• /cta &lt;on|off&gt; — Aktif/nonaktifkan tombol link di bawah promo\n"
        "• /setmedia &lt;1-30&gt; — Upload foto/video untuk hari tertentu\n"
        "• /clearmedia &lt;1-30&gt; — Hapus foto/video dari hari tertentu\n"
        "• /edit &lt;1-30&gt; — Ubah teks status hari tertentu\n"
        "• /reset &lt;1-30&gt; — Kembalikan teks &amp; media ke default PDF\n"
        "• /testchannel — Cek apakah bot sudah admin di channel\n"
        "• /cancel — Batalkan mode edit/upload yang sedang aktif\n"
        "• /myid — Cek User ID Telegram"
    )
    if update.effective_message:
        await update.effective_message.reply_text(help_text, parse_mode=ParseMode.HTML)


async def cmd_status(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    db, config = _get_deps(context)
    settings = db.get_settings()
    if update.effective_message:
        await update.effective_message.reply_text(
            _build_dashboard_text(db, config),
            parse_mode=ParseMode.HTML,
            reply_markup=_build_dashboard_keyboard(settings),
        )


async def cmd_list(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    db, config = _get_deps(context)
    arg = context.args[0].upper() if context.args else "ALL"
    filter_type = arg if arg in ("ALL", "VALUE", "PROMO") else "ALL"
    posts = db.list_posts(None if filter_type == "ALL" else filter_type)
    text, markup = _build_list_keyboard(posts, filter_type, 0, config)
    if update.effective_message:
        await update.effective_message.reply_text(
            text, parse_mode=ParseMode.HTML, reply_markup=markup
        )


async def cmd_next(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    db, _ = _get_deps(context)
    settings = db.get_settings()
    if update.effective_chat:
        await _send_day_preview(context, update.effective_chat.id, settings.next_day)


async def cmd_preview(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    day = _parse_day_arg(context.args)
    if day is None:
        if update.effective_message:
            await update.effective_message.reply_text("Format: <code>/preview 1</code> (hari 1-30)", parse_mode=ParseMode.HTML)
        return
    if update.effective_chat:
        await _send_day_preview(context, update.effective_chat.id, day)


async def cmd_post(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    db, config = _get_deps(context)
    day = _parse_day_arg(context.args)
    if day is None:
        day = db.get_settings().next_day
    post = db.get_post(day)
    if post is None or not update.effective_message:
        return

    kb = InlineKeyboardMarkup(
        [
            [
                InlineKeyboardButton(
                    f"✅ Ya, Kirim Hari {day} ke Channel",
                    callback_data=f"cb:do_post:{day}",
                ),
                InlineKeyboardButton("❌ Batal", callback_data="cb:cancel_msg"),
            ]
        ]
    )
    await update.effective_message.reply_text(
        f"🚀 Yakin mau posting <b>Hari {day}/30 ({html.escape(post.title)})</b> ke <b>{html.escape(config.channel_username)}</b> sekarang?",
        parse_mode=ParseMode.HTML,
        reply_markup=kb,
    )


async def cmd_setday(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    day = _parse_day_arg(context.args)
    if day is None:
        if update.effective_message:
            await update.effective_message.reply_text("Format: <code>/setday 5</code> (hari 1-30)", parse_mode=ParseMode.HTML)
        return
    db, _ = _get_deps(context)
    db.set_setting("next_day", str(day))
    post = db.get_post(day)
    title = html.escape(post.title) if post else ""
    if update.effective_message:
        await update.effective_message.reply_text(
            f"🎯 Giliran posting berikutnya diset ke <b>Hari {day}/30</b> ({title}).",
            parse_mode=ParseMode.HTML,
        )


async def cmd_settime(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    if not context.args:
        if update.effective_message:
            await update.effective_message.reply_text(
                "Format: <code>/settime 09:00</code> (24 jam WIB)",
                parse_mode=ParseMode.HTML,
            )
        return
    raw_time = context.args[0].strip()
    try:
        hour, minute = validate_time_str(raw_time)
    except ValueError as exc:
        if update.effective_message:
            await update.effective_message.reply_text(f"❌ {exc}")
        return

    normalized = f"{hour:02d}:{minute:02d}"
    db, _ = _get_deps(context)
    settings = db.get_settings()
    db.set_setting("post_time", normalized)
    schedule_daily_job(context.application, normalized, settings.timezone)
    if update.effective_message:
        await update.effective_message.reply_text(
            f"⏰ Jam auto-post harian diubah ke <b>{normalized}</b> ({html.escape(settings.timezone)}).",
            parse_mode=ParseMode.HTML,
        )


async def cmd_pause(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    db, _ = _get_deps(context)
    db.set_setting("auto_post_enabled", "0")
    if update.effective_message:
        await update.effective_message.reply_text("⏸️ Auto-post harian <b>DIJEDA</b>. Ketik /resume untuk mengaktifkan lagi.", parse_mode=ParseMode.HTML)


async def cmd_resume(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    db, _ = _get_deps(context)
    db.set_setting("auto_post_enabled", "1")
    settings = db.get_settings()
    if update.effective_message:
        await update.effective_message.reply_text(
            f"▶️ Auto-post harian <b>AKTIF</b> kembali pada jam <b>{html.escape(settings.post_time)}</b> ({html.escape(settings.timezone)}).",
            parse_mode=ParseMode.HTML,
        )


async def _handle_toggle_flag(
    update: Update,
    context: ContextTypes.DEFAULT_TYPE,
    setting_key: str,
    label: str,
    usage: str,
) -> None:
    if not await _ensure_admin(update, context):
        return
    if not context.args or context.args[0].lower() not in ("on", "off"):
        if update.effective_message:
            await update.effective_message.reply_text(usage, parse_mode=ParseMode.HTML)
        return
    enabled = context.args[0].lower() == "on"
    db, _ = _get_deps(context)
    db.set_setting(setting_key, "1" if enabled else "0")
    if update.effective_message:
        await update.effective_message.reply_text(
            f"✅ {label} diset ke <b>{'ON' if enabled else 'OFF'}</b>.",
            parse_mode=ParseMode.HTML,
        )


async def cmd_loop(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await _handle_toggle_flag(
        update, context, "loop_after_30", "Loop Hari 30 → 1", "Format: <code>/loop on</code> atau <code>/loop off</code>"
    )


async def cmd_cta(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await _handle_toggle_flag(
        update, context, "show_cta_button", "Tombol CTA Promo", "Format: <code>/cta on</code> atau <code>/cta off</code>"
    )


async def cmd_edit(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    day = _parse_day_arg(context.args)
    if day is None:
        if update.effective_message:
            await update.effective_message.reply_text("Format: <code>/edit 1</code> (hari 1-30)", parse_mode=ParseMode.HTML)
        return
    if context.user_data is not None:
        context.user_data["pending_action"] = ("edit_text", day)
    if update.effective_message:
        await update.effective_message.reply_text(
            f"✏️ Mode edit teks untuk <b>Hari {day}/30</b> aktif.\n"
            "Kirim teks baru sekarang sebagai balasan, atau ketik /cancel untuk membatalkan.",
            parse_mode=ParseMode.HTML,
        )


async def cmd_setmedia(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    day = _parse_day_arg(context.args)
    if day is None:
        if update.effective_message:
            await update.effective_message.reply_text("Format: <code>/setmedia 1</code> (hari 1-30)", parse_mode=ParseMode.HTML)
        return
    if context.user_data is not None:
        context.user_data["pending_action"] = ("set_media", day)
    if update.effective_message:
        await update.effective_message.reply_text(
            f"🖼️ Mode upload media untuk <b>Hari {day}/30</b> aktif.\n"
            "Kirim <b>Foto</b> atau <b>Video</b> promo sekarang, atau ketik /cancel untuk membatalkan.",
            parse_mode=ParseMode.HTML,
        )


async def cmd_clearmedia(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    day = _parse_day_arg(context.args)
    if day is None:
        if update.effective_message:
            await update.effective_message.reply_text("Format: <code>/clearmedia 1</code> (hari 1-30)", parse_mode=ParseMode.HTML)
        return
    db, _ = _get_deps(context)
    db.update_post_media(day, "none", "")
    if update.effective_message:
        await update.effective_message.reply_text(f"🗑️ Media untuk Hari {day} dihapus.")


async def cmd_reset(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    day = _parse_day_arg(context.args)
    if day is None:
        if update.effective_message:
            await update.effective_message.reply_text("Format: <code>/reset 1</code> (hari 1-30)", parse_mode=ParseMode.HTML)
        return
    db, _ = _get_deps(context)
    db.reset_post(day)
    if update.effective_message:
        await update.effective_message.reply_text(f"↩️ Konten Hari {day} dikembalikan ke default PDF.")


async def cmd_testchannel(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    result = await _check_channel_connection(context)
    if update.effective_message:
        await update.effective_message.reply_text(result, parse_mode=ParseMode.HTML)


async def cmd_cancel(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    if context.user_data is not None:
        context.user_data.pop("pending_action", None)
    if update.effective_message:
        await update.effective_message.reply_text("❌ Aksi dibatalkan.")


# ---------------------------------------------------------------------------
# Callback Query Handler
# ---------------------------------------------------------------------------


async def handle_callback(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    if not await _ensure_admin(update, context):
        return
    query = update.callback_query
    if query is None or query.data is None:
        return
    await query.answer()

    db, config = _get_deps(context)
    data = query.data

    if data == "cb:status":
        settings = db.get_settings()
        await query.edit_message_text(
            _build_dashboard_text(db, config),
            parse_mode=ParseMode.HTML,
            reply_markup=_build_dashboard_keyboard(settings),
        )
        return

    if data == "cb:preview_next" and query.message:
        settings = db.get_settings()
        await _send_day_preview(context, query.message.chat_id, settings.next_day)
        return

    if data == "cb:confirm_post_next":
        s = db.get_settings()
        post = db.get_post(s.next_day)
        title = html.escape(post.title) if post else "-"
        kb = InlineKeyboardMarkup(
            [
                [
                    InlineKeyboardButton(
                        f"✅ Ya, Kirim Hari {s.next_day}",
                        callback_data=f"cb:do_post:{s.next_day}",
                    ),
                    InlineKeyboardButton("❌ Batal", callback_data="cb:status"),
                ]
            ]
        )
        await query.edit_message_text(
            f"🚀 Konfirmasi posting <b>Hari {s.next_day}/30 ({title})</b> ke <b>{html.escape(config.channel_username)}</b>?",
            parse_mode=ParseMode.HTML,
            reply_markup=kb,
        )
        return

    if data == "cb:toggle_autopost":
        s = db.get_settings()
        db.set_setting("auto_post_enabled", "0" if s.auto_post_enabled else "1")
        new_s = db.get_settings()
        await query.edit_message_text(
            _build_dashboard_text(db, config),
            parse_mode=ParseMode.HTML,
            reply_markup=_build_dashboard_keyboard(new_s),
        )
        return

    if data == "cb:toggle_cta":
        s = db.get_settings()
        db.set_setting("show_cta_button", "0" if s.show_cta_button else "1")
        new_s = db.get_settings()
        await query.edit_message_text(
            _build_dashboard_text(db, config),
            parse_mode=ParseMode.HTML,
            reply_markup=_build_dashboard_keyboard(new_s),
        )
        return

    if data == "cb:toggle_loop":
        s = db.get_settings()
        db.set_setting("loop_after_30", "0" if s.loop_after_30 else "1")
        new_s = db.get_settings()
        await query.edit_message_text(
            _build_dashboard_text(db, config),
            parse_mode=ParseMode.HTML,
            reply_markup=_build_dashboard_keyboard(new_s),
        )
        return

    if data == "cb:test_channel":
        result = await _check_channel_connection(context)
        kb = InlineKeyboardMarkup([[InlineKeyboardButton("🏠 Menu", callback_data="cb:status")]])
        await query.edit_message_text(result, parse_mode=ParseMode.HTML, reply_markup=kb)
        return

    if data == "cb:logs":
        logs = db.get_recent_logs(10)
        if not logs:
            text = "📜 <b>Riwayat Posting</b>\n\nBelum ada riwayat posting."
        else:
            lines = ["📜 <b>10 Riwayat Posting Terakhir</b>\n"]
            for log in logs:
                icon = "✅" if log.status == "SUCCESS" else "❌"
                err = f" — {html.escape(log.error[:60])}" if log.error else ""
                lines.append(
                    f"{icon} Hari {log.day:02d} · <code>{html.escape(log.sent_at)}</code>{err}"
                )
            text = "\n".join(lines)
        kb = InlineKeyboardMarkup([[InlineKeyboardButton("🏠 Menu", callback_data="cb:status")]])
        await query.edit_message_text(text, parse_mode=ParseMode.HTML, reply_markup=kb)
        return

    if data == "cb:cancel_msg":
        await query.edit_message_text("❌ Dibatalkan.")
        return

    if data.startswith("cb:list:"):
        _, _, filter_type, page_str = data.split(":")
        page = int(page_str)
        posts = db.list_posts(None if filter_type == "ALL" else filter_type)
        text, markup = _build_list_keyboard(posts, filter_type, page, config)
        await query.edit_message_text(text, parse_mode=ParseMode.HTML, reply_markup=markup)
        return

    if data.startswith("cb:view:") and query.message:
        day = int(data.split(":")[2])
        await _send_day_preview(context, query.message.chat_id, day)
        return

    if data.startswith("cb:ask_post:"):
        day = int(data.split(":")[2])
        post = db.get_post(day)
        title = html.escape(post.title) if post else "-"
        kb = InlineKeyboardMarkup(
            [
                [
                    InlineKeyboardButton(
                        f"✅ Ya, Kirim Hari {day}", callback_data=f"cb:do_post:{day}"
                    ),
                    InlineKeyboardButton("❌ Batal", callback_data=f"cb:view:{day}"),
                ]
            ]
        )
        await query.edit_message_text(
            f"🚀 Konfirmasi kirim <b>Hari {day}/30 ({title})</b> ke channel <b>{html.escape(config.channel_username)}</b>?",
            parse_mode=ParseMode.HTML,
            reply_markup=kb,
        )
        return

    if data.startswith("cb:do_post:"):
        day = int(data.split(":")[2])
        try:
            msg, new_next = await publish_day_to_channel(
                bot=context.bot,
                db=db,
                config=config,
                day=day,
                advance_next_day=True,
            )
            kb = InlineKeyboardMarkup([[InlineKeyboardButton("🏠 Menu", callback_data="cb:status")]])
            await query.edit_message_text(
                f"✅ <b>Hari {day}/30 berhasil diposting ke {html.escape(config.channel_username)}!</b>\n"
                f"Message ID: <code>{msg.message_id}</code>\n"
                f"Giliran berikutnya: <b>Hari {new_next}/30</b>",
                parse_mode=ParseMode.HTML,
                reply_markup=kb,
            )
        except Exception as exc:
            await query.edit_message_text(
                f"❌ <b>Gagal memposting Hari {day}:</b>\n<code>{html.escape(str(exc))}</code>",
                parse_mode=ParseMode.HTML,
            )
        return

    if data.startswith("cb:set_next:"):
        day = int(data.split(":")[2])
        db.set_setting("next_day", str(day))
        await query.edit_message_text(
            f"🎯 Giliran posting berikutnya diset ke <b>Hari {day}/30</b>.",
            parse_mode=ParseMode.HTML,
            reply_markup=InlineKeyboardMarkup(
                [[InlineKeyboardButton("🏠 Menu", callback_data="cb:status")]]
            ),
        )
        return

    if data.startswith("cb:ask_media:") and query.message:
        day = int(data.split(":")[2])
        if context.user_data is not None:
            context.user_data["pending_action"] = ("set_media", day)
        await context.bot.send_message(
            chat_id=query.message.chat_id,
            text=(
                f"🖼️ Silakan kirim <b>Foto</b> atau <b>Video</b> untuk <b>Hari {day}/30</b> sekarang.\n"
                "Ketik /cancel jika ingin batal."
            ),
            parse_mode=ParseMode.HTML,
        )
        return

    if data.startswith("cb:ask_edit:") and query.message:
        day = int(data.split(":")[2])
        if context.user_data is not None:
            context.user_data["pending_action"] = ("edit_text", day)
        await context.bot.send_message(
            chat_id=query.message.chat_id,
            text=(
                f"✏️ Silakan kirim teks baru untuk <b>Hari {day}/30</b> sekarang.\n"
                "Ketik /cancel jika ingin batal."
            ),
            parse_mode=ParseMode.HTML,
        )
        return

    if data.startswith("cb:clear_media:"):
        day = int(data.split(":")[2])
        db.update_post_media(day, "none", "")
        await query.edit_message_text(
            f"🗑️ Media untuk <b>Hari {day}/30</b> sudah dihapus.",
            parse_mode=ParseMode.HTML,
            reply_markup=InlineKeyboardMarkup(
                [[InlineKeyboardButton("👁️ Lihat Preview", callback_data=f"cb:view:{day}")]]
            ),
        )
        return

    if data.startswith("cb:reset_day:"):
        day = int(data.split(":")[2])
        db.reset_post(day)
        await query.edit_message_text(
            f"↩️ Konten <b>Hari {day}/30</b> dikembalikan ke default PDF.",
            parse_mode=ParseMode.HTML,
            reply_markup=InlineKeyboardMarkup(
                [[InlineKeyboardButton("👁️ Lihat Preview", callback_data=f"cb:view:{day}")]]
            ),
        )


# ---------------------------------------------------------------------------
# Interactive Input Handlers (Edit Text / Attach Photo or Video)
# ---------------------------------------------------------------------------


async def handle_admin_input(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    """Handle pending text edits or media uploads from an admin."""
    if not await _ensure_admin(update, context):
        return
    if update.effective_message is None or context.user_data is None:
        return

    pending: tuple[str, int] | None = context.user_data.get("pending_action")
    if not pending:
        return

    action, day = pending
    db, _ = _get_deps(context)
    msg = update.effective_message

    if action == "edit_text":
        new_text = (msg.text or msg.caption or "").strip()
        if not new_text:
            await msg.reply_text("❌ Teks tidak boleh kosong. Kirim ulang teks atau ketik /cancel.")
            return
        db.update_post_body(day, new_text)
        context.user_data.pop("pending_action", None)
        await msg.reply_text(
            f"✅ Teks untuk <b>Hari {day}/30</b> berhasil diperbarui!",
            parse_mode=ParseMode.HTML,
            reply_markup=InlineKeyboardMarkup(
                [[InlineKeyboardButton("👁️ Lihat Preview", callback_data=f"cb:view:{day}")]]
            ),
        )
        return

    if action == "set_media":
        media_type: str | None = None
        file_id: str | None = None
        if msg.photo:
            media_type = "photo"
            file_id = msg.photo[-1].file_id
        elif msg.video:
            media_type = "video"
            file_id = msg.video.file_id
        else:
            await msg.reply_text(
                "❌ Kirim berupa <b>Foto</b> atau <b>Video</b> (bukan dokumen/stiker), atau ketik /cancel.",
                parse_mode=ParseMode.HTML,
            )
            return

        db.update_post_media(day, media_type, file_id)
        context.user_data.pop("pending_action", None)
        label = "Foto" if media_type == "photo" else "Video"
        await msg.reply_text(
            f"✅ {label} berhasil dipasang untuk <b>Hari {day}/30</b>!",
            parse_mode=ParseMode.HTML,
            reply_markup=InlineKeyboardMarkup(
                [[InlineKeyboardButton("👁️ Lihat Preview", callback_data=f"cb:view:{day}")]]
            ),
        )
