from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import FileResponse
from pathlib import Path
import os
import re
import shutil

router = APIRouter(
    prefix="/api/documents",
    tags=["Knowledge Base"]
)

UPLOAD_DIR = Path("storage/documents")
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

MAX_FILE_SIZE = 20 * 1024 * 1024  # 20 MB

ALLOWED_EXTENSIONS = {
    ".pdf",
    ".docx",
    ".txt",
    ".md"
}


# -----------------------------
# Step 5
# Filename Validation
# -----------------------------
def validate_filename(filename: str):
    if not filename:
        raise HTTPException(status_code=400, detail="Filename is required")

    if not re.match(r'^[A-Za-z0-9_.\- ]+$', filename):
        raise HTTPException(status_code=400, detail="Invalid filename")

    ext = Path(filename).suffix.lower()

    if ext not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail="Unsupported file type")


# -----------------------------
# Step 6
# Duplicate Detection
# -----------------------------
def is_duplicate(filename: str):
    return (UPLOAD_DIR / filename).exists()


# -----------------------------
# Step 7
# Virus Scan Placeholder
# -----------------------------
def virus_scan(file_path):
    # Placeholder
    return True


# -----------------------------
# Step 8
# Upload API
# -----------------------------
@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    validate_filename(file.filename)

    if is_duplicate(file.filename):
        raise HTTPException(status_code=409, detail="File already exists")

    contents = await file.read()

    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="File exceeds 20MB")

    file_path = UPLOAD_DIR / file.filename

    with open(file_path, "wb") as f:
        f.write(contents)

    virus_scan(file_path)

    return {
        "message": "Document uploaded successfully",
        "filename": file.filename
    }


# -----------------------------
# Step 9
# List Documents
# -----------------------------
@router.get("")
def list_documents():
    files = []

    for file in UPLOAD_DIR.iterdir():
        if file.is_file():
            files.append({
                "filename": file.name,
                "size": file.stat().st_size
            })

    return files


# -----------------------------
# Step 10
# Get Document
# -----------------------------
@router.get("/{filename}")
def get_document(filename: str):
    file_path = UPLOAD_DIR / filename

    if not file_path.exists():
        raise HTTPException(status_code=404, detail="Document not found")

    return FileResponse(file_path)


# -----------------------------
# Step 11
# Delete Document
# -----------------------------
@router.delete("/{filename}")
def delete_document(filename: str):
    file_path = UPLOAD_DIR / filename

    if not file_path.exists():
        raise HTTPException(status_code=404, detail="Document not found")

    os.remove(file_path)

    return {
        "message": "Document deleted successfully"
    }