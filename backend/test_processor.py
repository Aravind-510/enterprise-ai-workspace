from pathlib import Path

from app.rag.document_processor import process_document


def main():
    """
    Test the document processing pipeline.
    Automatically finds the first supported document
    in the storage/documents folder.
    """

    # Current file -> backend/test_processor.py
    BASE_DIR = Path(__file__).resolve().parent

    # enterprise-ai-workspace/storage/documents
    DOCUMENTS_DIR = BASE_DIR.parent / "storage" / "documents"

    print("=" * 60)
    print("Document Processor Test")
    print("=" * 60)
    print(f"Looking in: {DOCUMENTS_DIR}")
    print()

    if not DOCUMENTS_DIR.exists():
        print("❌ storage/documents folder not found.")
        return

    supported_extensions = {".pdf", ".docx", ".txt", ".md"}

    documents = [
        file
        for file in DOCUMENTS_DIR.iterdir()
        if file.is_file() and file.suffix.lower() in supported_extensions
    ]

    if not documents:
        print("❌ No supported documents found.")
        print("Add a PDF, DOCX, TXT, or MD file into:")
        print(DOCUMENTS_DIR)
        return

    document = documents[0]

    print(f"Processing: {document.name}")
    print()

    try:

        result = process_document(str(document))

        print("=" * 60)
        print("METADATA")
        print("=" * 60)

        for key, value in result["metadata"].items():
            print(f"{key}: {value}")

        print()

        print("=" * 60)
        print("STATISTICS")
        print("=" * 60)

        for key, value in result["statistics"].items():
            print(f"{key}: {value}")

        print()

        print("=" * 60)
        print("FIRST 5 CHUNKS")
        print("=" * 60)

        for index, chunk in enumerate(result["chunks"][:5], start=1):
            print(f"\nChunk {index}")
            print("-" * 60)
            print(chunk[:300])

        print()
        print("=" * 60)
        print("✅ Document processed successfully.")
        print("=" * 60)

    except Exception as error:

        print()
        print("❌ Processing Failed")
        print(error)


if __name__ == "__main__":
    main()