from sqlalchemy.orm import Session
from sqlalchemy import or_

from app.models.job import Job


class JobRepository:

    @staticmethod
    def create(db: Session, job: Job):
        db.add(job)
        db.commit()
        db.refresh(job)
        return job

    @staticmethod
    def get_all(db: Session):
        return db.query(Job).order_by(Job.created_at.desc())

    @staticmethod
    def get_by_id(db: Session, job_id: int):
        return db.query(Job).filter(Job.id == job_id).first()

    @staticmethod
    def update(db: Session):
        db.commit()

    @staticmethod
    def delete(db: Session, job: Job):
        db.delete(job)
        db.commit()

    @staticmethod
    def search(
        db: Session,
        keyword: str | None = None,
        location: str | None = None,
        skip: int = 0,
        limit: int = 10
    ):

        query = db.query(Job)

        if keyword:

            query = query.filter(
                or_(
                    Job.title.ilike(f"%{keyword}%"),
                    Job.company.ilike(f"%{keyword}%")
                )
            )

        if location:

            query = query.filter(
                Job.location.ilike(f"%{location}%")
            )

        return (
            query
            .order_by(Job.created_at.desc())
            .offset(skip)
            .limit(limit)
            .all()
        )