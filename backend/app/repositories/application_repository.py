from sqlalchemy.orm import Session, joinedload

from app.models.application import Application


class ApplicationRepository:

    @staticmethod
    def create(
        db: Session,
        application: Application,
    ):
        db.add(application)
        db.commit()
        db.refresh(application)

        return application

    @staticmethod
    def already_applied(
        db: Session,
        user_id: int,
        job_id: int,
    ):
        return (
            db.query(Application)
            .filter(
                Application.user_id == user_id,
                Application.job_id == job_id,
            )
            .first()
        )

    @staticmethod
    def my_applications(
        db: Session,
        user_id: int,
    ):
        return (
            db.query(Application)
            .options(joinedload(Application.job))
            .filter(Application.user_id == user_id)
            .order_by(Application.created_at.desc())
            .all()
        )

    @staticmethod
    def get_by_job(
        db: Session,
        job_id: int,
    ):
        return (
            db.query(Application)
            .options(joinedload(Application.job))
            .filter(Application.job_id == job_id)
            .all()
        )

    @staticmethod
    def get_by_id(
        db: Session,
        application_id: int,
    ):
        return (
            db.query(Application)
            .options(joinedload(Application.job))
            .filter(Application.id == application_id)
            .first()
        )

    @staticmethod
    def update(
        db: Session,
    ):
        db.commit()