from apscheduler.schedulers.background import BackgroundScheduler
from app.services.automation_service import AutomationService

scheduler = BackgroundScheduler()

def run_automation():
    AutomationService.run_full_workflow()

scheduler.add_job(
    run_automation,
    trigger="interval",
    hours=1,
    id="forecast_automation"
)

scheduler.start()