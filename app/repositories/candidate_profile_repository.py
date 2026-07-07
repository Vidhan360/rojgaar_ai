from sqlalchemy.orm import Session

from app.models.candidate_profile import CandidateProfile


class CandidateProfileRepository:

    @staticmethod
    def create(
        db: Session,
        profile: CandidateProfile
    ):
        db.add(profile)
        db.commit()
        db.refresh(profile)
        return profile

    @staticmethod
    def get_by_user_id(
        db: Session,
        user_id: int
    ):
        return (
            db.query(CandidateProfile)
            .filter(CandidateProfile.user_id == user_id)
            .first()
        )

    @staticmethod
    def get_by_id(
        db: Session,
        profile_id: int
    ):
        return (
            db.query(CandidateProfile)
            .filter(CandidateProfile.id == profile_id)
            .first()
        )

    @staticmethod
    def update(
        db: Session,
        profile: CandidateProfile
    ):
        db.commit()
        db.refresh(profile)
        return profile

    @staticmethod
    def delete(
        db: Session,
        profile: CandidateProfile
    ):
        db.delete(profile)
        db.commit()