"""Daily JobQueue scheduler for Akbaralatas Telegram Channel Bot."""

from __future__ import annotations

import logging
from datetime import time

from telegram.ext import Application, ContextTypes

from config import Config, validate_time_str
from database import Database
from poster import publish_day_to_channel

logger = logging.getLogger(__name__)

DAILY_JOB_NAME = "akbaralatas_daily_channel_post"


async def daily_post_job(context: ContextTypes.DEFAULT_TYPE) -> None:
    """Callback executed daily by python-telegram-bot JobQueue."""
    db: Database = context.application.bot_data["db"]
    config: Config = context.application.bot_data["config"]

    settings = db.get_settings()
    if not settings.auto_post_enabled:
        logger.info("Auto-post sedang PAUSE, melewati jadwal hari ini.")
        return

    day = settings.next_day
    post = db.get_post(day)
    if post is None:
        logger.error("Hari %s tidak ditemukan di database.", day)
        return

    try:
        msg, new_next = await publish_day_to_channel(
            bot=context.bot,
            db=db,
            config=config,
            day=day,
            advance_next_day=True,
        )
        notice = (
            f"✅ <b>Auto-Post Berhasil!</b>\n"
            f"Hari {day}/30 · {post.post_type} — <b>{post.title}</b>\n"
            f"Channel: {config.channel_username} (msg_id: <code>{msg.message_id}</code>)\n"
            f"Jadwal berikutnya: <b>Hari {new_next}/30</b>"
        )
    except Exception as exc:
        notice = (
            f"❌ <b>Auto-Post GAGAL</b> untuk Hari {day}/30 ({post.title})\n"
            f"Error: <code>{exc}</code>\n"
            f"Pastikan bot sudah jadi Admin di channel {config.channel_username} dengan izin Post Messages."
        )

    for admin_id in config.admin_ids:
        try:
            await context.bot.send_message(
                chat_id=admin_id,
                text=notice,
                parse_mode="HTML",
            )
        except Exception:
            logger.warning("Gagal mengirim notifikasi ke admin %s", admin_id)


def schedule_daily_job(application: Application, post_time_str: str, timezone_str: str) -> time:
    """Remove any existing daily job and schedule a new one at HH:MM in the configured timezone."""
    if application.job_queue is None:
        raise RuntimeError(
            "JobQueue tidak tersedia. Install dengan `pip install \"python-telegram-bot[job-queue]\"`."
        )

    for existing in application.job_queue.get_jobs_by_name(DAILY_JOB_NAME):
        existing.schedule_removal()

    hour, minute = validate_time_str(post_time_str)
    from zoneinfo import ZoneInfo

    run_time = time(hour=hour, minute=minute, second=0, tzinfo=ZoneInfo(timezone_str))
    application.job_queue.run_daily(
        daily_post_job,
        time=run_time,
        name=DAILY_JOB_NAME,
    )
    logger.info("Jadwal harian diset ke %02d:%02d (%s)", hour, minute, timezone_str)
    return run_time
