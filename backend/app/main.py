from fastapi import FastAPI
from app.routes.upload_routes import router as upload_router
from app.routes.query_routes import router as query_router

app = FastAPI()
app.include_router(upload_router)
app.include_router(query_router)


@app.get("/")
def home():
    return {"message": "AI Study Assistant Backend Running"}
