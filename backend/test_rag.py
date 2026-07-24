from app.rag.document_processor import process_document

from app.rag.embedding_service import EmbeddingService

from app.rag.vector_store import VectorStore

print("=" * 60)

print("Enterprise RAG Test")

print("=" * 60)

document = process_document(
    "storage/documents/sample.pdf"
)

print("Chunks:", len(document["chunks"]))

embedder = EmbeddingService()

embeddings = embedder.embed_chunks(
    document["chunks"]
)

print("Embeddings:", len(embeddings))

store = VectorStore()

store.add_document(
    "General",
    document,
    embeddings
)

print("Stored in ChromaDB")

results = store.search(
    "General",
    "leave policy",
    top_k=3
)

print()

print("Search Results")

print("-" * 60)

for item in results:

    print(item)