from fastapi import (
    APIRouter,
    Depends,
    UploadFile,
    File,
)

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.api.dependencies import (
    get_current_user,
)

from app.services.resume_service import (
    ResumeService,
)

router = APIRouter(
    prefix="/resume",
    tags=["Resume"],
)


@router.post("/upload")
def upload_resume(

    file: UploadFile = File(...),

    db: Session = Depends(get_db),

    current_user=Depends(
        get_current_user
    ),

):

    return ResumeService.upload_resume(
        db=db,
        user_id=current_user.id,
        file=file,
    )