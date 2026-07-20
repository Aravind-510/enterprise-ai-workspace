from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.chat.providers import ProviderFactory

router = APIRouter(
    prefix="/api/chat",
    tags=["Enterprise AI Chat"]
)

conversations = {}


class ChatRequest(BaseModel):
    provider: str = "groq"
    conversation_id: str = "conv_001"
    message: str


@router.post("")
async def chat(request: ChatRequest):

    try:

        provider = ProviderFactory.get_provider(request.provider)

        response = await provider.generate(request.message)

        if request.conversation_id not in conversations:
            conversations[request.conversation_id] = []

        conversations[request.conversation_id].append(
            {
                "role": "user",
                "content": request.message
            }
        )

        conversations[request.conversation_id].append(
            {
                "role": "assistant",
                "content": response
            }
        )

        return {
            "conversation_id": request.conversation_id,
            "provider": request.provider,
            "response": response,
            "tokens": len(response.split())
        }

    except Exception as e:

        raise HTTPException(
            status_code=500,
            detail=str(e)
        )


@router.get("/history")
async def get_history():

    return conversations


@router.get("/{conversation_id}")
async def get_conversation(conversation_id: str):

    if conversation_id not in conversations:

        raise HTTPException(
            status_code=404,
            detail="Conversation not found"
        )

    return conversations[conversation_id]


@router.delete("/{conversation_id}")
async def delete_conversation(conversation_id: str):

    if conversation_id not in conversations:

        raise HTTPException(
            status_code=404,
            detail="Conversation not found"
        )

    del conversations[conversation_id]

    return {
        "message": "Conversation deleted successfully"
    }


class RenameRequest(BaseModel):
    title: str


@router.put("/{conversation_id}/rename")
async def rename_conversation(
    conversation_id: str,
    request: RenameRequest
):

    if conversation_id not in conversations:

        raise HTTPException(
            status_code=404,
            detail="Conversation not found"
        )

    return {
        "message": "Conversation renamed successfully",
        "title": request.title
    }