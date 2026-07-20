import asyncio

from fastapi import APIRouter
from fastapi.responses import JSONResponse

from sse_starlette.sse import EventSourceResponse

router = APIRouter(
    prefix="/api/chat",
    tags=["Streaming"]
)


# ==========================================
# Fake AI Generator
# Replace with LLMService later
# ==========================================

async def generate_tokens(prompt: str):

    words = (
        f"AI Response: {prompt}"
    ).split()

    for word in words:

        await asyncio.sleep(0.3)

        yield word + " "


# ==========================================
# Server Sent Events
# ==========================================

@router.get("/stream")

async def stream(prompt: str):

    async def event_generator():

        try:

            yield {
                "event": "typing",
                "data": "AI is typing..."
            }

            async for token in generate_tokens(prompt):

                yield {
                    "event": "message",
                    "data": token
                }

            yield {
                "event": "complete",
                "data": "Finished"
            }

        except asyncio.CancelledError:

            yield {
                "event": "cancelled",
                "data": "Generation cancelled"
            }

        except Exception as e:

            yield {
                "event": "error",
                "data": str(e)
            }

    return EventSourceResponse(
        event_generator()
    )


# ==========================================
# Cancel Generation
# ==========================================

@router.post("/cancel")

async def cancel():

    return JSONResponse(
        {
            "status": "Generation Cancelled"
        }
    )


# ==========================================
# Health Check
# ==========================================

@router.get("/stream/health")

async def health():

    return {
        "status": "Streaming Engine Running"
    }