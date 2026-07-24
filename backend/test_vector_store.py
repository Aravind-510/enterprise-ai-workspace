from app.rag.document_processor import process_document
from app.rag.embedding_service import EmbeddingService
from app.rag.vector_store import VectorStore

DOCUMENT = "../storage/documents/sample.pdf"

result = process_document(DOCUMENT)

service = EmbeddingService()

embeddings = service.generate_embeddings(
    result["chunks"]
)

store = VectorStore()

response = store.add_document(
    collection_name="General",
    chunks=result["chunks"],
    embeddings=embeddings["embeddings"],
    metadata=result["metadata"]
)

print(response)

print()

print(store.database_info())