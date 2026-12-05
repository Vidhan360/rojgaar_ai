from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.repositories.job_repository import JobRepository
from app.repositories.candidate_profile_repository import (
    CandidateProfileRepository,
)

from app.ai.recommendation_engine import RecommendationEngine
from app.ai.index_manager import IndexManager
from app.ai.hybrid_engine import HybridRecommendationEngine


class RecommendationService:

    @staticmethod
    def get_recommendations(
        db: Session,
        user_id: int,
    ):

        profile = CandidateProfileRepository.get_by_user_id(
            db=db,
            user_id=user_id,
        )

        if profile is None:
            raise HTTPException(
                status_code=404,
                detail="Candidate profile not found.",
            )

        jobs = JobRepository.get_all(db).all()

        if not jobs:
            return []

        IndexManager.build(jobs)

        recommendations = RecommendationEngine.recommend(
            candidate_profile=profile,
            jobs=jobs,
        )

        return HybridRecommendationEngine.combine(
            recommendations,
            profile,
        )