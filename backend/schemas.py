from typing import Optional, List
from pydantic import BaseModel, Field
from datetime import datetime


class EventCreate(BaseModel):
    user_id: str = Field(...)
    event_type: str = Field(..., description="e.g., page_view, scroll, time_spent, social_open")
    url: Optional[str] = None
    content: Optional[str] = None
    intervention: Optional[str] = None


class EventOut(BaseModel):
    id: int
    user_id: str
    event_type: str
    url: Optional[str]
    content: Optional[str]
    sentiment: Optional[float]
    intervention: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


class NudgeRequest(BaseModel):
    user_id: str
    recent_text: Optional[str] = None
    pattern: Optional[str] = Field(None, description="detected pattern like doomscrolling, compulsive_checking")


class NudgeResponse(BaseModel):
    message: str
    reason: str
    mood: Optional[str] = None
    sentiment: Optional[float] = None


class StatsResponse(BaseModel):
    total_events: int
    avg_sentiment: Optional[float]
    patterns: List[str]


