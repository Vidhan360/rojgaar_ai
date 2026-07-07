from fastapi import FastAPI

from app.database.base import Base
from app.database.database import engine

from app.models.user import User
from app.models.job import Job
from app.models.application import Application
from app.models.candidate_profile import CandidateProfile

from app.api.v1.jobs import router as jobs_router
from app.api.v1.auth import router as auth_router
from app.api.v1.users import router as user_router
from app.api.v1.applications import router as applications_router
from app.api.v1.candidate_profiles import (
    router as candidate_profile_router
)
from app.api.v1.recommendations import (
    router as recommendation_router,
)

from app.core.logger import logger

Base.metadata.create_all(bind=engine)
print(Base.metadata.tables.keys())
app = FastAPI(
    title="RojgaarAI Backend",
    version="1.0.0",
    description="AI Powered Career Intelligence Platform"
)

app.include_router(auth_router)
app.include_router(user_router)
app.include_router(jobs_router)
app.include_router(applications_router)
app.include_router(candidate_profile_router)
app.include_router(recommendation_router)

logger.info("RojgaarAI Backend Started Successfully")


@app.get("/")
def home():
    return {
        "message": "RojgaarAI Backend Running"
    }