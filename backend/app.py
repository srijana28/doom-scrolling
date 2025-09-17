from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from typing import List

from settings import settings
from db import get_session, init_db
from models import Event
from schemas import EventCreate, EventOut, NudgeRequest, NudgeResponse, StatsResponse
from nlp import analyze_sentiment, classify_mood, generate_nudge


app = FastAPI(title=settings.app_name, debug=settings.debug)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def on_startup() -> None:
    await init_db()


@app.get("/health")
async def health() -> dict:
    return {"status": "ok"}


@app.post("/events", response_model=EventOut)
async def create_event(payload: EventCreate, session: AsyncSession = Depends(get_session)):
    sentiment = analyze_sentiment(payload.content)
    event = Event(
        user_id=payload.user_id,
        event_type=payload.event_type,
        url=payload.url,
        content=payload.content,
        sentiment=sentiment,
        intervention=payload.intervention,
    )
    session.add(event)
    await session.commit()
    await session.refresh(event)
    return event


@app.get("/events", response_model=List[EventOut])
async def list_events(session: AsyncSession = Depends(get_session)):
    result = await session.execute(select(Event).order_by(Event.created_at.desc()).limit(200))
    return list(result.scalars())


@app.post("/nudge", response_model=NudgeResponse)
async def nudge(req: NudgeRequest, session: AsyncSession = Depends(get_session)):
    sentiment = analyze_sentiment(req.recent_text)
    mood = classify_mood(sentiment)
    message, reason = generate_nudge(req.pattern, mood)

    # Log intervention event
    intervention_event = Event(
        user_id=req.user_id,
        event_type="nudge",
        url=None,
        content=req.recent_text,
        sentiment=sentiment,
        intervention=reason,
    )
    session.add(intervention_event)
    await session.commit()

    return NudgeResponse(message=message, reason=reason, mood=mood, sentiment=sentiment)


@app.get("/stats", response_model=StatsResponse)
async def stats(session: AsyncSession = Depends(get_session)):
    total_events = (await session.execute(select(func.count(Event.id)))).scalar_one()
    avg_sent = (await session.execute(select(func.avg(Event.sentiment)))).scalar()

    # naive patterns: count of event types indicating patterns in last 24h could be added
    patterns: List[str] = []
    if total_events and total_events > 50:
        patterns.append("high_activity")
    if avg_sent is not None and avg_sent < -0.2:
        patterns.append("negative_mood_trend")

    return StatsResponse(total_events=int(total_events or 0), avg_sentiment=avg_sent, patterns=patterns)


