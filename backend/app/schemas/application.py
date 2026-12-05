from datetime import datetime
from typing import Optional

from pydantic import BaseModel
from pydantic import ConfigDict


class ApplicationCreate(BaseModel):
    job_id: int


class JobSummary(BaseModel):
    id: int
    title: str
    company: str
    location: str
    salary_min: Optional[int] = None
    salary_max: Optional[int] = None
    experience_min: Optional[int] = None
    experience_max: Optional[int] = None
    job_type: str

    model_config = ConfigDict(
        from_attributes=True
    )


class ApplicationResponse(BaseModel):
    id: int
    user_id: int
    job_id: int
    status: str
    created_at: datetime

    job: JobSummary

    model_config = ConfigDict(
        from_attributes=True
    )