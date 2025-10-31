# Simple rule-based persona detection
def detect_persona(message: str) -> str:
    """
    Detects the user's persona type based on keywords in their message.
    You can expand this logic with NLP or ML models later.
    """
    message = message.lower()

    if any(word in message for word in ["angry", "frustrated", "worst", "bad", "fail", "refund"]):
        return "Frustrated Customer"
    elif any(word in message for word in ["happy", "great", "thanks", "good", "awesome"]):
        return "Happy Customer"
    elif any(word in message for word in ["confused", "not sure", "help", "question"]):
        return "Curious Customer"
    elif any(word in message for word in ["urgent", "immediately", "asap"]):
        return "Urgent Customer"
    else:
        return "Neutral Customer"
