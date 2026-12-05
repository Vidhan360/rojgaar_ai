from sqlalchemy.orm import Session
from fastapi import HTTPException, status

from app.models.candidate_profile import CandidateProfile
from app.repositories.candidate_profile_repository import (
    CandidateProfileRepository,
)
from app.schemas.candidate_profile import (
    CandidateProfileCreate,
    CandidateProfileUpdate,
)


class CandidateProfileService:

    @staticmethod
    def create_profile(
        db: Session,
        user_id: int,
        profile_data: CandidateProfileCreate,
    ):
        existing_profile = CandidateProfileRepository.get_by_user_id(
            db=db,
            user_id=user_id,
        )

        if existing_profile:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Candidate profile already exists.",
            )

        profile = CandidateProfile(
            user_id=user_id,
            headline=profile_data.headline,
            bio=profile_data.bio,
            skills=profile_data.skills,
            education=profile_data.education,
            experience_years=profile_data.experience_years,
            preferred_location=profile_data.preferred_location,
            expected_salary=profile_data.expected_salary,
            resume_url=str(profile_data.resume_url)
            if profile_data.resume_url
            else "",
            linkedin_url=str(profile_data.linkedin_url)
            if profile_data.linkedin_url
            else "",
            github_url=str(profile_data.github_url)
            if profile_data.github_url
            else "",
            portfolio_url=str(profile_data.portfolio_url)
            if profile_data.portfolio_url
            else "",
            certifications=profile_data.certifications,
            projects=profile_data.projects,
        )

        return CandidateProfileRepository.create(
            db=db,
            profile=profile,
        )

    @staticmethod
    def get_profile(
        db: Session,
        user_id: int,
    ):
        profile = CandidateProfileRepository.get_by_user_id(
            db=db,
            user_id=user_id,
        )

        if not profile:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Candidate profile not found.",
            )

        return profile

    @staticmethod
    def update_profile(
        db: Session,
        user_id: int,
        profile_data: CandidateProfileUpdate,
    ):
        profile = CandidateProfileRepository.get_by_user_id(
            db=db,
            user_id=user_id,
        )

        if not profile:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Candidate profile not found.",
            )

        update_data = profile_data.model_dump(exclude_unset=True)

        for key, value in update_data.items():
            if value is not None:
                if key.endswith("_url"):
                    value = str(value)
                setattr(profile, key, value)

        return CandidateProfileRepository.update(
            db=db,
            profile=profile,
        )

    @staticmethod
    def delete_profile(
        db: Session,
        user_id: int,
    ):
        profile = CandidateProfileRepository.get_by_user_id(
            db=db,
            user_id=user_id,
        )

        if not profile:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Candidate profile not found.",
            )

        CandidateProfileRepository.delete(
            db=db,
            profile=profile,
        )

        return {
            "message": "Candidate profile deleted successfully."
        }