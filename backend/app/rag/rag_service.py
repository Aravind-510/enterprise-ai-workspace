"""
RAG Service
Sprint 3 - Task 6

Workflow

User Question
      │
Embedding
      │
Semantic Search
      │
Top-K Results
      │
Context Builder
      │
LLM
      │
Answer + Sources
"""

import asyncio
import os
from typing import Dict, List, Optional
from dotenv import load_dotenv
load_dotenv()

from click import prompt

from app.rag.embedding_service import EmbeddingService
from app.rag.vector_store import VectorStore


# ==========================================================
# RAG SERVICE
# ==========================================================

class RAGService:

    def __init__(
        self,
        embedding_model: str = "MiniLM"
    ):

        self.embedding_service = EmbeddingService(
            embedding_model
        )

        self.vector_store = VectorStore()

    # ======================================================
    # Embed Question
    # ======================================================

    def embed_question(
        self,
        question: str
    ):

        embedding = self.embedding_service.embed_text(
            question
        )

        return embedding

    # ======================================================
    # Semantic Search
    # ======================================================

    def semantic_search(

        self,

        question: str,

        collection_name: str = "General",

        top_k: int = 5,

        metadata_filter: Optional[Dict] = None

    ):

        query_embedding = self.embed_question(
            question
        )

        results = self.vector_store.search(

            collection_name=collection_name,

            query_embedding=query_embedding,

            top_k=top_k,

            metadata_filter=metadata_filter

        )

        return results

    # ======================================================
    # Extract Chunks
    # ======================================================

    def extract_chunks(
        self,
        search_results
    ) -> List[str]:

        if not search_results:

            return []

        documents = search_results.get(
            "documents",
            []
        )

        if len(documents) == 0:

            return []

        return documents[0]

    # ======================================================
    # Extract Metadata
    # ======================================================

    def extract_metadata(
        self,
        search_results
    ) -> List[Dict]:

        if not search_results:

            return []

        metadata = search_results.get(
            "metadatas",
            []
        )

        if len(metadata) == 0:

            return []

        return metadata[0]

    # ======================================================
    # Retrieve Documents
    # ======================================================

    def retrieve(

        self,

        question: str,

        collection_name: str = "General",

        top_k: int = 5,

        metadata_filter: Optional[Dict] = None

    ) -> Dict:

        search_results = self.semantic_search(

            question=question,

            collection_name=collection_name,

            top_k=top_k,

            metadata_filter=metadata_filter

        )

        chunks = self.extract_chunks(
            search_results
        )

        metadata = self.extract_metadata(
            search_results
        )

        return {

            "question": question,

            "chunks": chunks,

            "metadata": metadata,

            "top_k": top_k

        }
        
        # ======================================================
# Build Context
# ======================================================

    def build_context(
        self,
        chunks: List[str]
    ) -> str:
        """
        Combine retrieved chunks into a single context.
        """

        if not chunks:
            return ""

        context = "\n\n".join(chunks)

        return context


# ======================================================
# Prompt Template
# ======================================================

    def build_prompt(
        self,
        question: str,
        context: str
    ) -> str:
        """
        Build the prompt for the LLM.
        """

        prompt = f"""
You are an Enterprise AI Assistant.

Answer ONLY using the provided context.

If the answer is not available in the context,
reply with:

"I couldn't find the answer in the uploaded documents."

-------------------------
Context
-------------------------

{context}

-------------------------
Question
-------------------------

{question}

-------------------------
Answer
-------------------------
"""

        return prompt.strip()


# ======================================================
# LLM Response
# ======================================================
    def generate_response(
        self,
        question: str,
        context: str
    ) -> str:
        """
        Generate a response from the LLM.
        """
        import asyncio
        import os
        from app.chat.llm_service import ( LLMService,GroqProvider,
                                          )
        
        prompt = self.build_prompt( 
            question=question,
            context=context
        )   
        
        try:
            api_key = os.getenv("GROQ_API_KEY")
            if not api_key: 
                raise ValueError("GROQ_API_KEY is not set in the environment variables.")
            provider = GroqProvider(api_key=api_key)
            llm_service = LLMService(provider)
            
            response = asyncio.run(llm_service.generate(prompt))
            return response 
        
        except Exception as e:
            print(f"Error generating response: {e}")
            return "Error generating response."                                         
        
# ====================================================
# Source Citations
# ======================================================

    def build_sources(
        self,
        metadata: List[Dict]
    ) -> List[Dict]:

        sources = []

        for item in metadata:

            sources.append({

                "document": item.get(
                    "filename",
                    "Unknown"
                ),

                "chunk": item.get(
                    "chunk_number",
                    "-"
                ),

                "page": item.get(
                    "page",
                    "-"
                )

            })

        return sources


# ======================================================
# Generate RAG Response
# ======================================================

    def generate_rag_response(
        self,
        question: str,
        collection_name: str = "General",
        top_k: int = 5
    ) -> Dict:

        retrieval = self.retrieve(
            question=question,
            collection_name=collection_name,
            top_k=top_k
        )

        context = self.build_context(
            retrieval["chunks"]
        )

        answer = self.generate_response(
            question,
            context
        )

        sources = self.build_sources(
            retrieval["metadata"]
        )

        return {

            "question": question,

            "context": context,

            "answer": answer,

            "sources": sources

        }
        
        # ======================================================
# Confidence Score
# ======================================================

    def calculate_confidence(
        self,
        search_results
    ) -> float:
        """
        Calculate confidence score from search distances.
        """

        distances = search_results.get("distances", [])

        if not distances or not distances[0]:
            return 0.0

        avg_distance = sum(distances[0]) / len(distances[0])

        confidence = max(0.0, min(1.0, 1 - avg_distance))

        return round(confidence, 2)

    # ======================================================
    # Department Filter
    # ======================================================

    def ask(
        self,
        question: str,
        department: str = "General",
        top_k: int = 5,
        metadata_filter: Optional[Dict] = None
    ) -> Dict:
        """
        Complete RAG workflow.
        """

        search_results = self.semantic_search(
            question=question,
            collection_name=department,
            top_k=top_k,
            metadata_filter=metadata_filter
        )

        chunks = self.extract_chunks(search_results)

        metadata = self.extract_metadata(search_results)

        context = self.build_context(chunks)

        answer = self.generate_response(
            question,
            context
        )

        sources = self.build_sources(metadata)

        confidence = self.calculate_confidence(
            search_results
        )

        return {

            "question": question,

            "answer": answer,

            "confidence": confidence,

            "sources": sources,

            "context": context

        }


# ==========================================================
# Standalone Test
# ==========================================================

if __name__ == "__main__":

    rag = RAGService()

    question = "What is the leave policy?"

    result = rag.ask(
        question=question,
        department="General",
        top_k=3
    )

    print("=" * 60)
    print("QUESTION")
    print("=" * 60)

    print(result["question"])

    print()

    print("=" * 60)
    print("ANSWER")
    print("=" * 60)

    print(result["answer"])

    print()

    print("=" * 60)
    print("CONFIDENCE")
    print("=" * 60)

    print(result["confidence"])

    print()

    print("=" * 60)
    print("SOURCES")
    print("=" * 60)

    for source in result["sources"]:
        print(source)

    print()

    print("=" * 60)
    print("RAG ENGINE READY")
    print("=" * 60)