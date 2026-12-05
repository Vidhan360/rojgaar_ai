from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.api.dependencies import get_current_user

from app.services.recommendation_service import (
    RecommendationService,
)

router = APIRouter(
    prefix="/recommendations",
    tags=["AI Recommendations"],
)


@router.get("")
def get_recommendations(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):

    return RecommendationService.get_recommendations(
        db=db,
        user_id=current_user.id,
    )