from sqlalchemy.orm import Session

from app.models.application import Application


class ApplicationRepository:

    @staticmethod
    def create(
        db: Session,
        application: Application
    ):

        db.add(application)
        db.commit()
        db.refresh(application)

        return application

    @staticmethod
    def already_applied(
        db: Session,
        user_id: int,
        job_id: int
    ):

        return (
            db.query(Application)
            .filter(
                Application.user_id == user_id,
                Application.job_id == job_id
            )
            .first()
        )

    @staticmethod
    def my_applications(
        db: Session,
        user_id: int
    ):

        return (
            db.query(Application)
            .filter(Application.user_id == user_id)
            .all()
        )

    @staticmethod
    def get_by_job(
        db: Session,
        job_id: int
    ):

        return (
            db.query(Application)
            .filter(Application.job_id == job_id)
            .all()
        )

    @staticmethod
    def get_by_id(
        db: Session,
        application_id: int
    ):

        return (
            db.query(Application)
            .filter(Application.id == application_id)
            .first()
        )

    @staticmethod
    def update(
        db: Session
    ):

        db.commit()