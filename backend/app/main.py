from fastapi import FastAPI
from app.routes.upload_routes import router as upload_router
from app.routes.query_routes import router as query_router
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# ✅ FIRST: middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ THEN: routers
app.include_router(upload_router)
app.include_router(query_router)
