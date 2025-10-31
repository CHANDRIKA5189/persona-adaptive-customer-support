from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import utils
import kb
import persona

app = FastAPI()

# Allow frontend to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class UserQuery(BaseModel):
    message: str

@app.get("/")
def home():
    return {"message": "Server running successfully"}

@app.post("/chat")
def chat(query: UserQuery):
    try:
        msg = query.message

        # Step 1: Detect user persona
        user_persona = persona.detect_persona(msg)

        # Step 2: Find intent from the message
        intent = kb.find_intent(msg)

        # Step 3: Generate a reply based on intent and persona
        reply = utils.generate_reply(intent, user_persona)

        return {
            "persona": user_persona,
            "intent": intent,
            "reply": reply
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
