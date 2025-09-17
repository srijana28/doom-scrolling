# CalmScroll - Digital Wellbeing Hackathon Prototype

A minimal, working prototype with three parts:
- Backend: FastAPI with async SQLite for events, simple TextBlob sentiment, and nudge generation.
- Web Dashboard: React (Vite + TS) to visualize stats and test nudges.
- Chrome Extension: Detects doomscrolling heuristics and requests a backend nudge.

## Quick Start

### 1) Backend (FastAPI)
- Open a terminal:
```bash
cd backend
set PYTHONPATH=%cd%
.venv\Scripts\python.exe -m uvicorn app:app --host 0.0.0.0 --port 8000 --reload
```
- Health check: http://localhost:8000/health
- Docs: http://localhost:8000/docs

### 2) Web Dashboard (React)
- Open a new terminal:
```bash
cd web
npm install
npm run dev
```
- App runs at http://localhost:5173 by default
- Configure API base and user ID under /settings if needed

### 3) Chrome Extension
- Go to Chrome: chrome://extensions
- Enable Developer Mode
- Click "Load unpacked" and select the extension folder
- Optional: Add a 48x48 icon named icon48.png in extension/ for notifications

## How It Works

### Pattern detection
- The extension content.js counts scroll events and dwell time. If high-frequency scrolling persists (>200 scrolls, >60s) it flags potential doomscrolling.
- On trigger, the background worker calls backend /nudge with a short sample of visible text.

### Strategic disruption
- Backend uses simple sentiment (TextBlob polarity) and rules to craft a gentle nudge (e.g., pause, grounding exercise, focus sprint).
- The extension shows a notification (or you can see it in the popup). The dashboard can request a test nudge.

### AI/NLP usage
- Sentiment analysis via TextBlob to infer mood (positive/neutral/negative).
- Rule-based nudge generation now; this can be swapped for an LLM endpoint for personalization.

### Privacy & ethics
- All data is local to your machine (SQLite file in backend dir). No PII required; use pseudonymous user_id.
- Interventions are opt-in and adjustable (API base and user in extension popup and web settings).
- Minimal content sampling (first few headers/paragraphs, 400 chars max) and only to compute sentiment.
- Personalization: theme selection, quiet hours, nudge cooldown periods to respect user preferences.

## API Summary
- POST /events log any event (type, url, content, intervention)  sentiment auto-computed
- GET /events list recent events
- POST /nudge generate a nudge: { user_id, recent_text?, pattern? }
- GET /stats returns { total_events, avg_sentiment, patterns }


## Required Features ✅
- **Pattern detection**: AI/NLP monitors behavioral cues (scroll frequency + dwell time) to identify unhealthy usage
- **Strategic disruption**: Interventions like reminders, friendly nudges, conversation starters, suggested activities
- **Privacy & ethics**: Non-intrusive design, respecting user data and autonomy
- **Personalization**: Adapt timing and content to individual needs using sentiment analysis

## Bonus Features ✅
- **Data visualization**: Progress tracking with sentiment gauge and event counts
- **Customizable schedules**: Quiet hours and intervention themes
- **Personalization**: Theme selection, cooldown periods, user preferences

## Future Roadmap
- **Wearables integration**: Heart rate or breathing rate cues to trigger supportive nudges
- **LLM enhancement**: Empathetic chat and context-aware suggestion generator
- **Advanced patterns**: Trend lines, daily streaks, intervention outcome tracking

## Tech Stack
- Python FastAPI, SQLAlchemy (async), aiosqlite
- React + Vite + TypeScript, Recharts
- Chrome Extension MV3

## Notes
- If notifications fail, ensure icon48.png exists in extension/ and Chrome has notifications permission.
- CORS is open for local development.
