"""
Document Processing Service
Sprint 3 - Task 3

Workflow
--------
Upload
    ↓
Read File
    ↓
Extract Text
    ↓
Clean Text
    ↓
Split into Chunks
    ↓
Extract Metadata
    ↓
Return processed data
"""

from pathlib import Path
import re
from typing import Dict, List

from pypdf import PdfReader
from docx import Document
from langchain_text_splitters import RecursiveCharacterTextSplitter


# ==========================================================
# PDF Reader
# ==========================================================

def read_pdf(file_path: str) -> str:
    """
    Extract text from PDF.
    """

    reader = PdfReader(file_path)

    pages = []

    for page in reader.pages:

        text = page.extract_text()

        if text:
            pages.append(text)

    return "\n".join(pages)


# ==========================================================
# DOCX Reader
# ==========================================================

def read_docx(file_path: str) ->str:
    """
    Extract text from DOCX.
    """

    document = Document(file_path)

    paragraphs = []

    for paragraph in document.paragraphs:

        if paragraph.text.strip():

            paragraphs.append(paragraph.text)

    return "\n".join(paragraphs)


# ==========================================================
# TXT Reader
# ==========================================================

def read_txt(file_path: str) ->str:
    """
    Read TXT file.
    """

    with open(
        file_path,
        "r",
        encoding="utf-8"
    ) as file:

        return file.read()


# ==========================================================
# Markdown Reader
# ==========================================================

def read_markdown(file_path: str) ->str:
    """
    Read Markdown file.
    """

    with open(
        file_path,
        "r",
        encoding="utf-8"
    ) as file:

        return file.read()


# ==========================================================
# Extract Text
# ==========================================================

def extract_text(file_path: str) ->str:
    """
    Automatically detect
    document type.
    """

    extension = Path(file_path).suffix.lower()

    if extension == ".pdf":
        return read_pdf(file_path)

    if extension == ".docx":
        return read_docx(file_path)

    if extension == ".txt":
        return read_txt(file_path)

    if extension == ".md":
        return read_markdown(file_path)

    raise ValueError(
        f"Unsupported document type: {extension}"
    )


# ==========================================================
# Clean Text
# ==========================================================

def clean_text(text: str) ->str:
    """
    Remove unnecessary spaces.
    """

    text = re.sub(r"\s+", " ", text)

    text = text.replace("\x00", "")

    return text.strip()


# ==========================================================
# Metadata
# ==========================================================

def extract_metadata(file_path: str) ->Dict:

    path = Path(file_path)

    metadata = {

        "filename": path.name,

        "extension": path.suffix,

        "size": path.stat().st_size,

        "stem": path.stem

    }

    return metadata


# ==========================================================
# Chunking
# ==========================================================

def split_chunks(
        text: str,
        chunk_size: int = 512,
        overlap: int = 50
) ->List[str]:
    """
    Split text into chunks.
    """

    splitter = RecursiveCharacterTextSplitter(

        chunk_size=chunk_size,

        chunk_overlap=overlap,

        separators=[
            "\n\n",
            "\n",
            ". ",
            " ",
            ""
        ]
    )

    chunks = splitter.split_text(text)

    cleaned_chunks = []

    for chunk in chunks:

        chunk = chunk.strip()

        if len(chunk) > 0:

            cleaned_chunks.append(chunk)

    return cleaned_chunks


# ==========================================================
# Chunk Statistics
# ==========================================================

def chunk_statistics(chunks: List[str]) ->Dict:

    if not chunks:

        return {

            "chunk_count": 0,

            "average_chunk_length": 0,

            "largest_chunk": 0,

            "smallest_chunk": 0

        }

    lengths = [len(chunk) for chunk in chunks]

    return {

        "chunk_count": len(chunks),

        "average_chunk_length": sum(lengths) // len(lengths),

        "largest_chunk": max(lengths),

        "smallest_chunk": min(lengths)

    }
    
    # ==========================================================
# Preview Chunks
# ==========================================================

def preview_chunks(
        chunks: List[str],
        limit: int = 5
) -> List[Dict]:
    """
    Return a preview of the first few chunks.
    """

    preview = []

    for index, chunk in enumerate(chunks[:limit], start=1):

        preview.append(
            {
                "chunk_number": index,
                "length": len(chunk),
                "text": chunk[:300]
            }
        )

    return preview


# ==========================================================
# Process Document
# ==========================================================

def process_document(
        file_path: str,
        chunk_size: int = 512,
        overlap: int = 50
) -> Dict:
    """
    Complete processing pipeline.

    Upload
        ↓
    Extract Text
        ↓
    Clean Text
        ↓
    Chunk Text
        ↓
    Metadata
        ↓
    Statistics
    """

    # Check file exists
    path = Path(file_path)

    if not path.exists():

        raise FileNotFoundError(
            f"Document not found: {file_path}"
        )

    # Extract text
    raw_text = extract_text(file_path)

    if not raw_text.strip():

        raise ValueError(
            "No text could be extracted from document."
        )

    # Clean text
    cleaned_text = clean_text(raw_text)

    # Split into chunks
    chunks = split_chunks(
        cleaned_text,
        chunk_size=chunk_size,
        overlap=overlap
    )

    # Metadata
    metadata = extract_metadata(file_path)

    # Statistics
    statistics = chunk_statistics(chunks)

    return {

        "metadata": metadata,

        "statistics": statistics,

        "chunk_count": len(chunks),

        "chunks": chunks

    }


# ==========================================================
# Standalone Test
# ==========================================================

if __name__ == "__main__":

    SAMPLE_FILE = "storage/documents/sample.pdf"

    try:

        result = process_document(SAMPLE_FILE)

        print("=" * 60)
        print("DOCUMENT PROCESSOR")
        print("=" * 60)

        print("\nMetadata\n")

        for key, value in result["metadata"].items():

            print(f"{key}: {value}")

        print("\nStatistics\n")

        for key, value in result["statistics"].items():

            print(f"{key}: {value}")

        print("\nFirst 3 Chunks\n")

        for index, chunk in enumerate(
                result["chunks"][:3],
                start=1
        ):

            print("-" * 60)

            print(f"Chunk {index}")

            print("-" * 60)

            print(chunk[:500])

            print()

    except Exception as error:

        print()

        print("Document Processing Failed")

        print(error)