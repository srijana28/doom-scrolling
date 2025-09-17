from textblob import TextBlob
from typing import Optional, Tuple


def analyze_sentiment(text: Optional[str]) -> Optional[float]:
    if not text:
        return None
    try:
        return float(TextBlob(text).sentiment.polarity)
    except Exception:
        return None


def classify_mood(sentiment: Optional[float]) -> Optional[str]:
    if sentiment is None:
        return None
    if sentiment > 0.2:
        return "positive"
    if sentiment < -0.2:
        return "negative"
    return "neutral"


def generate_nudge(pattern: Optional[str], mood: Optional[str]) -> Tuple[str, str]:
    # Simple rule-based nudges; later can be replaced by LLM call
    if pattern == "doomscrolling":
        return (
            "Quick breather? Try a 30-second pause or a short stretch.",
            "Frequent scroll events detected indicating possible doomscrolling",
        )
    if pattern == "compulsive_checking":
        return (
            "How about batching notifications? Silence for 15 minutes?",
            "Repeated short visits suggest compulsive checking",
        )
    if mood == "negative":
        return (
            "You're not alone. Want a grounding exercise or a music break?",
            "Recent content shows negative sentiment",
        )
    return (
        "Ready for a focus sprint? Set a 10-minute timer and pick one task.",
        "Default productivity nudge",
    )


