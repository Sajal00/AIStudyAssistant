from langchain_ollama import OllamaLLM
from app.services.memory import memory


def generate_answer(query, context):

    llm = OllamaLLM(
        model="tinyllama"
    )

    chat_history = memory.load_memory_variables({})

    prompt = f"""
You are an AI Study Assistant.

Use ONLY the provided context to answer.

If answer is not available in context, say:
"I could not find the answer in the document."

Do not make assumptions.
Do not add extra information.
Keep answers short and accurate.

Previous Conversation:
{chat_history}

Context:
{context}

Question:
{query}

Short Answer:
"""

    response = llm.invoke(prompt)

    # SAVE CHAT MEMORY
    memory.save_context(
        {"input": query},
        {"output": response}
    )

    return response
