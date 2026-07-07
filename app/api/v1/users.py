from fastapi import APIRouter
from fastapi import Depends

from app.api.dependencies import get_current_user

router = APIRouter(
    prefix="/users",
    tags=["Users"]
)


@router.get("/me")
def me(
    current_user=Depends(get_current_user)
):
    return current_user