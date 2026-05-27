from app.services.pdf_loader import load_pdf
from fastapi import APIRouter, UploadFile, File
from app.services.text_chunker import chunk_documents
from app.services.vector_store import create_vector_store

import shutil
import os
router = APIRouter()
UPLOAD_DIR = "data/uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):
    try:
        file_path = os.path.join(UPLOAD_DIR, file.filename)

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        documents = load_pdf(file_path)
        chunks = chunk_documents(documents)

        vector_store = create_vector_store(chunks)

        return {
            "filename": file.filename,
            "total_pages": len(documents),
            "total_chunks": len(chunks),
            "message": "Vector store created successfully"
        }

    except Exception as e:
        return {
            "error": str(e),
            "message": "Upload failed"
        }
