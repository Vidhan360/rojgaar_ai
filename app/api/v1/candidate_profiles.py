from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.api.dependencies import get_current_user

from app.schemas.candidate_profile import (
    CandidateProfileCreate,
    CandidateProfileUpdate,
    CandidateProfileResponse,
)

from app.services.candidate_profile_service import (
    CandidateProfileService,
)

router = APIRouter(
    prefix="/candidate-profile",
    tags=["Candidate Profile"]
)


# -----------------------------
# CREATE PROFILE
# -----------------------------
@router.post(
    "",
    response_model=CandidateProfileResponse,
    status_code=201
)
def create_profile(
    profile: CandidateProfileCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    return CandidateProfileService.create_profile(
        db=db,
        user_id=current_user.id,
        profile_data=profile,
    )


# -----------------------------
# GET MY PROFILE
# -----------------------------
@router.get(
    "/me",
    response_model=CandidateProfileResponse
)
def get_my_profile(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    return CandidateProfileService.get_profile(
        db=db,
        user_id=current_user.id,
    )


# -----------------------------
# UPDATE MY PROFILE
# -----------------------------
@router.put(
    "/me",
    response_model=CandidateProfileResponse
)
def update_my_profile(
    profile: CandidateProfileUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    return CandidateProfileService.update_profile(
        db=db,
        user_id=current_user.id,
        profile_data=profile,
    )


# -----------------------------
# DELETE MY PROFILE
# -----------------------------
@router.delete("/me")
def delete_my_profile(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):

    return CandidateProfileService.delete_profile(
        db=db,
        user_id=current_user.id,
    )