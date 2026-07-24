from fastapi import APIRouter, HTTPException

from app.rag.rag_service import RAGService
from app.rag.schemas import (
    RAGChatRequest,
    RAGChatResponse
)

router = APIRouter(
    prefix="/api/v1/rag",
    tags=["Enterprise RAG"]
)

rag = RAGService()


# ==========================================================
# Ask Question
# ==========================================================

@router.post(
    "/chat",
    response_model=RAGChatResponse
)
async def rag_chat(
    request: RAGChatRequest
):

    try:

        result = rag.ask(

            question=request.question,

            department=request.department,

            top_k=request.top_k

        )

        return result

    except Exception as error:

        raise HTTPException(

            status_code=500,

            detail=str(error)

        )


# ==========================================================
# Collections
# ==========================================================

@router.get("/collections")
async def collections():

    return {

        "collections":

        rag.vector_store.list_collections()

    }


# ==========================================================
# Statistics
# ==========================================================

@router.get("/stats")
async def stats():

    return rag.vector_store.database_info()