from fastapi import APIRouter
from fastapi import Depends
from fastapi import HTTPException
from fastapi.security import OAuth2PasswordRequestForm

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.schemas.user import (
    UserRegister,
    UserResponse
)

from app.schemas.token import Token

from app.services.auth_service import AuthService

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post(
    "/register",
    response_model=UserResponse,
    status_code=201
)
def register(
    user: UserRegister,
    db: Session = Depends(get_db)
):

    created = AuthService.register(
        db,
        user
    )

    if created is None:

        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )

    return created


@router.post(
    "/login",
    response_model=Token
)
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):

    token = AuthService.login(
        db,
        form_data.username,
        form_data.password
    )

    if token is None:

        raise HTTPException(
            status_code=401,
            detail="Invalid Credentials"
        )

    return token