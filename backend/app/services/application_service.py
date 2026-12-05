from sqlalchemy.orm import Session

from app.models.application import (
    Application,
    ApplicationStatus,
)

from app.schemas.application import ApplicationCreate

from app.repositories.application_repository import (
    ApplicationRepository,
)


class ApplicationService:

    @staticmethod
    def apply(
        db: Session,
        data: ApplicationCreate,
        user_id: int,
    ):
        existing = ApplicationRepository.already_applied(
            db,
            user_id,
            data.job_id,
        )

        if existing:
            return None

        application = Application(
            user_id=user_id,
            job_id=data.job_id,
        )

        return ApplicationRepository.create(
            db,
            application,
        )

    @staticmethod
    def my_applications(
        db: Session,
        user_id: int,
    ):
        return ApplicationRepository.my_applications(
            db,
            user_id,
        )

    @staticmethod
    def job_applications(
        db: Session,
        job_id: int,
    ):
        return ApplicationRepository.get_by_job(
            db,
            job_id,
        )

    @staticmethod
    def update_status(
        db: Session,
        application_id: int,
        status: str,
    ):
        application = ApplicationRepository.get_by_id(
            db,
            application_id,
        )

        if not application:
            return None

        application.status = ApplicationStatus(status)

        ApplicationRepository.update(db)

        return application