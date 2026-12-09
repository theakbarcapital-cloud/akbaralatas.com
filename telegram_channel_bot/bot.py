"""Entry point for Akbaralatas Telegram Channel Auto-Poster & Admin Bot."""

from __future__ import annotations

import logging
import sys

from telegram import BotCommand
from telegram.ext import (
    Application,
    CallbackQueryHandler,
    CommandHandler,
    MessageHandler,
    filters,
)

from config import Config, load_config
from database import Database
from handlers import (
    cmd_cancel,
    cmd_clearmedia,
    cmd_cta,
    cmd_edit,
    cmd_help,
    cmd_list,
    cmd_loop,
    cmd_myid,
    cmd_next,
    cmd_pause,
    cmd_post,
    cmd_preview,
    cmd_reset,
    cmd_resume,
    cmd_setday,
    cmd_setmedia,
    cmd_settime,
    cmd_start,
    cmd_status,
    cmd_testchannel,
    handle_admin_input,
    handle_callback,
)
from scheduler import schedule_daily_job

logging.basicConfig(
    format="%(asctime)s | %(levelname)-8s | %(name)s | %(message)s",
    level=logging.INFO,
)
logging.getLogger("httpx").setLevel(logging.WARNING)
logger = logging.getLogger(__name__)


async def _post_init(application: Application) -> None:
    db: Database = application.bot_data["db"]
    settings = db.get_settings()

    schedule_daily_job(application, settings.post_time, settings.timezone)

    commands = [
        BotCommand("start", "Buka dashboard kontrol bot"),
        BotCommand("status", "Lihat status jadwal & antrian"),
        BotCommand("list", "Daftar 30 konten harian"),
        BotCommand("next", "Preview konten berikutnya"),
        BotCommand("preview", "Preview konten hari tertentu"),
        BotCommand("post", "Posting konten ke channel sekarang"),
        BotCommand("settime", "Ubah jam auto-post (HH:MM)"),
        BotCommand("setday", "Ubah giliran hari berikutnya (1-30)"),
        BotCommand("setmedia", "Pasang foto/video promo ke hari tertentu"),
        BotCommand("edit", "Edit teks konten hari tertentu"),
        BotCommand("pause", "Jeda auto-post harian"),
        BotCommand("resume", "Lanjutkan auto-post harian"),
        BotCommand("testchannel", "Cek koneksi & izin bot di channel"),
        BotCommand("help", "Panduan lengkap command"),
    ]
    await application.bot.set_my_commands(commands)


def build_application(config: Config, db: Database) -> Application:
    """Create and configure the Telegram Application instance."""
    app = Application.builder().token(config.bot_token).post_init(_post_init).build()
    app.bot_data["config"] = config
    app.bot_data["db"] = db

    private_only = filters.ChatType.PRIVATE

    app.add_handler(CommandHandler("myid", cmd_myid, filters=private_only))
    app.add_handler(CommandHandler(["start", "menu"], cmd_start, filters=private_only))
    app.add_handler(CommandHandler("help", cmd_help, filters=private_only))
    app.add_handler(CommandHandler("status", cmd_status, filters=private_only))
    app.add_handler(CommandHandler("list", cmd_list, filters=private_only))
    app.add_handler(CommandHandler("next", cmd_next, filters=private_only))
    app.add_handler(CommandHandler("preview", cmd_preview, filters=private_only))
    app.add_handler(CommandHandler("post", cmd_post, filters=private_only))
    app.add_handler(CommandHandler("setday", cmd_setday, filters=private_only))
    app.add_handler(CommandHandler("settime", cmd_settime, filters=private_only))
    app.add_handler(CommandHandler("pause", cmd_pause, filters=private_only))
    app.add_handler(CommandHandler("resume", cmd_resume, filters=private_only))
    app.add_handler(CommandHandler("loop", cmd_loop, filters=private_only))
    app.add_handler(CommandHandler("cta", cmd_cta, filters=private_only))
    app.add_handler(CommandHandler("edit", cmd_edit, filters=private_only))
    app.add_handler(CommandHandler("setmedia", cmd_setmedia, filters=private_only))
    app.add_handler(CommandHandler("clearmedia", cmd_clearmedia, filters=private_only))
    app.add_handler(CommandHandler("reset", cmd_reset, filters=private_only))
    app.add_handler(CommandHandler("testchannel", cmd_testchannel, filters=private_only))
    app.add_handler(CommandHandler("cancel", cmd_cancel, filters=private_only))

    app.add_handler(CallbackQueryHandler(handle_callback))
    app.add_handler(
        MessageHandler(
            private_only & ((filters.TEXT & ~filters.COMMAND) | filters.PHOTO | filters.VIDEO),
            handle_admin_input,
        )
    )

    return app


def main() -> None:
    config = load_config()
    if not config.bot_token or config.bot_token == "your_telegram_bot_token_here":
        logger.error(
            "BOT_TOKEN belum diisi! Salin .env.example menjadi .env lalu isi BOT_TOKEN dari @BotFather."
        )
        sys.exit(1)

    config.media_dir.mkdir(parents=True, exist_ok=True)
    db = Database(config.db_path)
    db.init_and_seed(config.default_post_time, config.timezone)

    logger.info(
        "Memulai bot untuk channel %s (%s)...",
        config.channel_username,
        config.target_chat,
    )
    app = build_application(config, db)
    app.run_polling(drop_pending_updates=True)


if __name__ == "__main__":
    main()
