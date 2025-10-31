# Simple keyword-based intent detection
def find_intent(message: str) -> str:
    """
    Detects user intent using keyword matching.
    You can replace this later with NLP intent classification.
    """
    message = message.lower()

    if "payment" in message or "bill" in message or "failed" in message:
        return "payment_issue"
    elif "order" in message or "track" in message or "status" in message:
        return "order_status"
    elif "refund" in message or "return" in message:
        return "refund_request"
    elif "subscribe" in message or "plan" in message:
        return "subscription_query"
    elif "hello" in message or "hi" in message:
        return "greeting"
    else:
        return "general_query"
