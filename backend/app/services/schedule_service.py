from apscheduler.schedulers.background import BackgroundScheduler

scheduler = BackgroundScheduler()

def update_interval(hours):

    scheduler.remove_all_jobs()

    scheduler.add_job(
        lambda: print("Forecast generated"),
        trigger="interval",
        hours=hours
    )

    scheduler.start()

    return {
        "interval_hours": hours
    }