from app.services.pdf_loader import load_pdf
from fastapi import APIRouter, UploadFile, File
from app.services.text_chunker import chunk_documents
from app.services.vector_store import create_vector_store

import shutil
import os
router = APIRouter()
UPLOAD_DIR = "data/uploads"


@router.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):
    file_path = os.path.join(UPLOAD_DIR, file.filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

     # Extract PDF text
    documents = load_pdf(file_path)
    chunks = chunk_documents(documents)
    chunk_data = []
    vector_store = create_vector_store(chunks)

    for i, chunk in enumerate(chunks[:5]):
        chunk_data.append({
            "chunk_number": i + 1,
            "characters": len(chunk.page_content),
            "preview": chunk.page_content[:300]
        })

    return {
        "filename": file.filename,
        "total_pages": len(documents),
        "total_chunks": len(chunks),
        "message": "Vector store created successfully"
    }
