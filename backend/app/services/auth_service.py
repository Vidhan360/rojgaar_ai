from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.user import UserRegister
from app.repositories.user_repository import UserRepository

from app.core.security import (
    hash_password,
    verify_password,
    create_access_token
)


class AuthService:

    @staticmethod
    def register(
        db: Session,
        user: UserRegister
    ):

        existing = UserRepository.get_by_email(
            db,
            user.email
        )

        if existing:
            return None

        new_user = User(
            full_name=user.full_name,
            email=user.email,
            password=hash_password(user.password)
        )

        return UserRepository.create_user(
            db,
            new_user
        )

    @staticmethod
    def login(
        db: Session,
        email: str,
        password: str
    ):

        user = UserRepository.get_by_email(
            db,
            email
        )

        if not user:
            return None

        if not verify_password(
            password,
            user.password
        ):
            return None

        token = create_access_token(
            {
                "sub": user.email
            }
        )

        return {
            "access_token": token,
            "token_type": "bearer"
        }