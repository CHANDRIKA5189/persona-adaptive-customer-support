# Generates response based on intent and persona
def generate_reply(intent: str, persona: str) -> str:
    """
    Combines detected intent and persona to craft a dynamic response.
    """

    # Default generic responses
    responses = {
        "payment_issue": "I'm sorry to hear about your payment issue. Let me help you resolve it.",
        "order_status": "Sure! Please provide your order ID so I can check the status.",
        "refund_request": "I understand your concern. I’ll check your refund details right away.",
        "subscription_query": "We have several plans available. Would you like me to explain them?",
        "greeting": "Hello there! How can I assist you today?",
        "general_query": "Can you please elaborate a bit more so I can assist you better?"
    }

    base_reply = responses.get(intent, responses["general_query"])

    # Modify tone based on persona
    if persona == "Frustrated Customer":
        tone_prefix = "I completely understand how frustrating that can be. "
    elif persona == "Happy Customer":
        tone_prefix = "I'm so glad to hear from you! "
    elif persona == "Curious Customer":
        tone_prefix = "Great question! Let me explain. "
    elif persona == "Urgent Customer":
        tone_prefix = "No worries, I'll handle this right away. "
    else:
        tone_prefix = ""

    return tone_prefix + base_reply
