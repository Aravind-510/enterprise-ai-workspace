from pathlib import Path

from app.rag.document_processor import process_document
from app.rag.embedding_service import EmbeddingService


def main():

    documents_folder = Path("../storage/documents")

    files = list(documents_folder.glob("*"))

    if not files:

        print("No documents found.")

        return

    document = files[0]

    print(f"Processing: {document.name}")

    result = process_document(str(document))

    service = EmbeddingService("MiniLM")

    embedding_result = service.generate_embeddings(
        result["chunks"]
    )

    print()

    print("Model:", embedding_result["model"])

    print("Dimension:", embedding_result["dimension"])

    print("Chunks:", embedding_result["chunk_count"])

    print("Processing Time:", embedding_result["processing_time"])


if __name__ == "__main__":

    main()