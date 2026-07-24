from dotenv import load_dotenv

# Load environment variables from backend/.env
load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.rag.document_upload import router as document_router
from app.chat.chat_api import router as chat_router
from app.api.v1.auth import router as auth_router
from app.chat.streaming import router as streaming_router
from app.prompts.prompt_api import router as prompt_router
from app.rag.rag_api import router as rag_router

app = FastAPI(
    title="Enterprise AI Workspace",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(chat_router)
app.include_router(document_router)
app.include_router(streaming_router)
app.include_router(prompt_router)
app.include_router(rag_router)


@app.get("/")
def root():
    return {
        "status": "running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }