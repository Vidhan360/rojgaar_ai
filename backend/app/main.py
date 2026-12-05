from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.base import Base
from app.database.database import engine

from app.api.v1.auth import router as auth_router
from app.api.v1.users import router as user_router
from app.api.v1.jobs import router as jobs_router
from app.api.v1.applications import router as applications_router
from app.api.v1.candidate_profiles import (
    router as candidate_profile_router,
)
from app.api.v1.recommendations import (
    router as recommendation_router,
)
from app.api.v1.resume import (
    router as resume_router,
)

from app.core.startup import build_faiss_index
from app.core.logger import logger


Base.metadata.create_all(bind=engine)


@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Building FAISS Index...")
    build_faiss_index()
    logger.info("FAISS Index Built Successfully")

    yield

    logger.info("Shutting Down RojgaarAI Backend...")


app = FastAPI(
    title="RojgaarAI Backend",
    version="1.0.0",
    description="AI Powered Career Intelligence Platform",
    lifespan=lifespan,
)

# -----------------------------
# CORS Configuration
# -----------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:8081",
        "http://127.0.0.1:8081",
        "http://localhost:19006",
        "http://127.0.0.1:19006",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------
# API Routes
# -----------------------------
app.include_router(auth_router)
app.include_router(user_router)
app.include_router(jobs_router)
app.include_router(applications_router)
app.include_router(candidate_profile_router)
app.include_router(recommendation_router)
app.include_router(resume_router)

logger.info("RojgaarAI Backend Started Successfully")


@app.get("/")
def home():
    return {
        "message": "RojgaarAI Backend Running"
    }