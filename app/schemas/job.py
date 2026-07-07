from datetime import datetime
from typing import List

from pydantic import BaseModel
from pydantic import ConfigDict


class JobCreate(BaseModel):

    title: str

    company: str

    description: str

    location: str

    salary_min: int

    salary_max: int

    experience_min: int

    experience_max: int

    required_skills: List[str]

    job_type: str


class JobUpdate(JobCreate):
    pass


class JobResponse(JobCreate):

    id: int

    status: str

    created_by: int

    created_at: datetime

    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )