from sqlalchemy import Column, Integer, String, Boolean, DateTime
from app.database import Base
from datetime import datetime

class AutomationSchedule(Base):
    __tablename__ = "automation_schedules"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String, nullable=False)

    interval_type = Column(String, default="daily")
    interval_value = Column(Integer, default=1)

    auto_dataset_processing = Column(Boolean, default=True)
    auto_forecast_generation = Column(Boolean, default=True)
    auto_alert_generation = Column(Boolean, default=True)

    enabled = Column(Boolean, default=True)

    last_run = Column(DateTime, nullable=True)
    next_run = Column(DateTime, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)