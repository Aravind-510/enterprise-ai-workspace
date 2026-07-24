from typing import List, Optional

from pydantic import BaseModel


class RAGChatRequest(BaseModel):

    question: str

    department: str = "General"

    top_k: int = 5


class SourceCitation(BaseModel):

    document: str

    chunk: int

    page: Optional[int] = None


class RAGChatResponse(BaseModel):

    question: str

    answer: str

    confidence: float

    sources: List[SourceCitation]