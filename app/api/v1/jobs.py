from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.api.dependencies import get_current_user

from app.schemas.job import (
    JobCreate,
    JobUpdate,
    JobResponse,
)

from app.services.job_service import JobService

router = APIRouter(
    prefix="/jobs",
    tags=["Jobs"]
)


# -----------------------------
# CREATE JOB
# -----------------------------
@router.post(
    "",
    response_model=JobResponse,
    status_code=201
)
def create_job(
    job: JobCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    if current_user.role != "recruiter":
        raise HTTPException(
            status_code=403,
            detail="Only recruiters can create jobs."
        )

    return JobService.create_job(
        db,
        job,
        current_user.id
    )


# -----------------------------
# GET ALL JOBS
# -----------------------------
@router.get(
    "",
    response_model=list[JobResponse]
)
def get_jobs(
    db: Session = Depends(get_db)
):

    return JobService.get_jobs(db)


# -----------------------------
# SEARCH JOBS
# -----------------------------
@router.get("/search")
def search_jobs(

    keyword: str | None = None,

    location: str | None = None,

    skip: int = Query(0, ge=0),

    limit: int = Query(10, ge=1, le=100),

    db: Session = Depends(get_db)

):

    return JobService.search_jobs(
        db,
        keyword,
        location,
        skip,
        limit
    )


# -----------------------------
# GET SINGLE JOB
# -----------------------------
@router.get(
    "/{job_id}",
    response_model=JobResponse
)
def get_job(
    job_id: int,
    db: Session = Depends(get_db)
):

    job = JobService.get_job(
        db,
        job_id
    )

    if job is None:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    return job


# -----------------------------
# UPDATE JOB
# -----------------------------
@router.put(
    "/{job_id}",
    response_model=JobResponse
)
def update_job(

    job_id: int,

    job: JobUpdate,

    db: Session = Depends(get_db),

    current_user=Depends(get_current_user)

):

    existing = JobService.get_job(
        db,
        job_id
    )

    if existing is None:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    if existing.created_by != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="You cannot edit this job."
        )

    return JobService.update_job(
        db,
        job_id,
        job
    )


# -----------------------------
# DELETE JOB
# -----------------------------
@router.delete("/{job_id}")
def delete_job(

    job_id: int,

    db: Session = Depends(get_db),

    current_user=Depends(get_current_user)

):

    existing = JobService.get_job(
        db,
        job_id
    )

    if existing is None:
        raise HTTPException(
            status_code=404,
            detail="Job not found"
        )

    if existing.created_by != current_user.id:
        raise HTTPException(
            status_code=403,
            detail="You cannot delete this job."
        )

    JobService.delete_job(
        db,
        job_id
    )

    return {
        "message": "Job deleted successfully."
    }