from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.api.dependencies import get_current_user

from app.schemas.application import (
    ApplicationCreate,
    ApplicationResponse
)

from app.services.application_service import (
    ApplicationService
)

router = APIRouter(
    prefix="/applications",
    tags=["Applications"]
)


@router.post(
    "",
    response_model=ApplicationResponse,
    status_code=201
)
def apply_job(

    data: ApplicationCreate,

    db: Session = Depends(get_db),

    current_user=Depends(get_current_user)

):

    application = ApplicationService.apply(
        db,
        data,
        current_user.id
    )

    if application is None:

        raise HTTPException(
            status_code=400,
            detail="Already applied."
        )

    return application


@router.get(
    "/me",
    response_model=list[ApplicationResponse]
)
def my_applications(

    db: Session = Depends(get_db),

    current_user=Depends(get_current_user)

):

    return ApplicationService.my_applications(
        db,
        current_user.id
    )


@router.get(
    "/job/{job_id}",
    response_model=list[ApplicationResponse]
)
def job_applications(

    job_id: int,

    db: Session = Depends(get_db),

    current_user=Depends(get_current_user)

):

    if current_user.role != "recruiter":

        raise HTTPException(
            status_code=403,
            detail="Recruiter only."
        )

    return ApplicationService.job_applications(
        db,
        job_id
    )


@router.put(
    "/{application_id}/status",
    response_model=ApplicationResponse
)
def update_status(

    application_id: int,

    status: str,

    db: Session = Depends(get_db),

    current_user=Depends(get_current_user)

):

    if current_user.role != "recruiter":

        raise HTTPException(
            status_code=403,
            detail="Recruiter only."
        )

    application = ApplicationService.update_status(
        db,
        application_id,
        status
    )

    if application is None:

        raise HTTPException(
            status_code=404,
            detail="Application not found."
        )

    return application