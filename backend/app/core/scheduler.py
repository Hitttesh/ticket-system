#backen/app/core/scheduler.py
from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.interval import IntervalTrigger

from app.core.auto_close_job import auto_close_resolved_tickets

scheduler = BackgroundScheduler(timezone="UTC")


def start_scheduler():
    if scheduler.running:
        return

    scheduler.add_job(
        auto_close_resolved_tickets,
        trigger=IntervalTrigger(minutes=10),
        id="auto_close_resolved_tickets",
        replace_existing=True,
        max_instances=1,
        coalesce=True,
    )

    scheduler.start()
