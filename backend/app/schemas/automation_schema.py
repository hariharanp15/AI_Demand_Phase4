from pydantic import BaseModel

class AutomationCreate(BaseModel):
    name: str
    interval_type: str
    interval_value: int

class AutomationResponse(BaseModel):
    id: int
    name: str
    interval_type: str
    interval_value: int

    class Config:
        from_attributes = True