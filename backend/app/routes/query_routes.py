from fastapi import APIRouter
from pydantic import BaseModel

from app.services.retriever import search_query
from app.services.generator import generate_answer

router = APIRouter()


class QueryRequest(BaseModel):
    query: str


@router.post("/ask")
async def ask_question(request: QueryRequest):

    # Retrieve relevant chunks
    results = search_query(request.query)

    # Combine chunks into context
    context = "\n\n".join(
        [doc.page_content for doc in results]
    )

    # Generate AI answer
    answer = generate_answer(
        request.query,
        context
    )

    return {
        "query": request.query,
        "answer": answer
    }
