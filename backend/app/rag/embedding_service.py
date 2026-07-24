"""
Embedding Service
Sprint 3 - Task 4

Generates embeddings for document chunks using
Sentence Transformers.
"""

import time
from typing import Dict, List

import numpy as np
from sentence_transformers import SentenceTransformer


# ==========================================================
# Supported Models
# ==========================================================

SUPPORTED_MODELS = {

    "MiniLM": "sentence-transformers/all-MiniLM-L6-v2",

    "BGE": "BAAI/bge-small-en-v1.5",

    "E5": "intfloat/e5-base-v2"

}


# ==========================================================
# Embedding Service
# ==========================================================

class EmbeddingService:

    def __init__(self, model_name: str = "MiniLM"):

        if model_name not in SUPPORTED_MODELS:

            raise ValueError(
                f"Unsupported model: {model_name}"
            )

        self.model_name = model_name

        self.model_path = SUPPORTED_MODELS[model_name]

        print(f"Loading model: {self.model_path}")

        self.model = SentenceTransformer(
            self.model_path
        )

        print("Model loaded successfully.")

    # ======================================================
    # Single Embedding
    # ======================================================

    def embed_text(
        self,
        text: str
    ) -> np.ndarray:

        embedding = self.model.encode(
            text,
            convert_to_numpy=True
        )

        return embedding

    # ======================================================
    # Batch Embeddings
    # ======================================================

    def embed_chunks(
        self,
        chunks: List[str]
    ) -> List[np.ndarray]:

        embeddings = self.model.encode(

            chunks,

            convert_to_numpy=True,

            show_progress_bar=True

        )

        return embeddings

    # ======================================================
    # Generate Embeddings
    # ======================================================

    def generate_embeddings(
        self,
        chunks: List[str]
    ) -> Dict:

        if len(chunks) == 0:

            raise ValueError(
                "No chunks provided."
            )

        start_time = time.time()

        embeddings = self.embed_chunks(
            chunks
        )

        end_time = time.time()

        processing_time = round(
            end_time - start_time,
            3
        )

        dimension = len(
            embeddings[0]
        )

        return {

            "model": self.model_name,

            "model_path": self.model_path,

            "dimension": dimension,

            "processing_time": processing_time,

            "chunk_count": len(chunks),

            "embeddings": embeddings

        }

    # ======================================================
    # Vector Information
    # ======================================================

    def vector_info(
        self,
        embeddings
    ) -> Dict:

        return {

            "vector_dimension": len(
                embeddings[0]
            ),

            "vector_count": len(
                embeddings
            )

        }
        
            # ======================================================
    # Model Information
    # ======================================================

    def get_model_info(self) -> Dict:
        """
        Return information about the loaded model.
        """

        dimension = len(
            self.model.encode(
                "test",
                convert_to_numpy=True
            )
        )

        return {

            "model_name": self.model_name,

            "model_path": self.model_path,

            "vector_dimension": dimension

        }

    # ======================================================
    # Benchmark
    # ======================================================

    def benchmark(
        self,
        chunks: List[str]
    ) -> Dict:
        """
        Benchmark embedding generation.
        """

        result = self.generate_embeddings(chunks)

        return {

            "Model": result["model"],

            "Vector Dimension": result["dimension"],

            "Chunk Count": result["chunk_count"],

            "Processing Time (seconds)": result["processing_time"]

        }

    # ======================================================
    # Similarity
    # ======================================================

    def cosine_similarity(
        self,
        embedding1: np.ndarray,
        embedding2: np.ndarray
    ) -> float:
        """
        Compute cosine similarity.
        """

        similarity = np.dot(
            embedding1,
            embedding2
        ) / (

            np.linalg.norm(embedding1)

            *

            np.linalg.norm(embedding2)

        )

        return float(similarity)


# ==========================================================
# Standalone Test
# ==========================================================

if __name__ == "__main__":

    sample_chunks = [

        "Enterprise AI Workspace is an internal platform.",

        "Knowledge Base stores company documents.",

        "RAG retrieves relevant document chunks.",

        "Embeddings are stored inside ChromaDB."

    ]

    service = EmbeddingService("MiniLM")

    print()

    print("=" * 60)
    print("MODEL INFORMATION")
    print("=" * 60)

    info = service.get_model_info()

    for key, value in info.items():

        print(f"{key}: {value}")

    print()

    print("=" * 60)
    print("GENERATING EMBEDDINGS")
    print("=" * 60)

    result = service.generate_embeddings(
        sample_chunks
    )

    print(f"Model            : {result['model']}")
    print(f"Dimension        : {result['dimension']}")
    print(f"Chunk Count      : {result['chunk_count']}")
    print(f"Processing Time  : {result['processing_time']} sec")

    print()

    print("=" * 60)
    print("VECTOR INFORMATION")
    print("=" * 60)

    vector_info = service.vector_info(
        result["embeddings"]
    )

    for key, value in vector_info.items():

        print(f"{key}: {value}")

    print()

    print("=" * 60)
    print("BENCHMARK")
    print("=" * 60)

    benchmark = service.benchmark(
        sample_chunks
    )

    for key, value in benchmark.items():

        print(f"{key}: {value}")

    print()

    print("=" * 60)
    print("COSINE SIMILARITY")
    print("=" * 60)

    similarity = service.cosine_similarity(
        result["embeddings"][0],
        result["embeddings"][1]
    )

    print(f"Similarity: {similarity:.4f}")

    print()

    print("=" * 60)
    print("Embedding Service Test Completed Successfully")
    print("=" * 60)