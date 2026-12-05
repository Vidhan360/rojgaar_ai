from sqlalchemy.orm import Session

from app.models.job import Job
from app.models.job import JobType

from app.schemas.job import JobCreate
from app.schemas.job import JobUpdate

from app.repositories.job_repository import JobRepository


class JobService:

    @staticmethod
    def create_job(db: Session, data: JobCreate, user_id: int):

        job = Job(
            title=data.title,
            company=data.company,
            description=data.description,
            location=data.location,
            salary_min=data.salary_min,
            salary_max=data.salary_max,
            experience_min=data.experience_min,
            experience_max=data.experience_max,
            required_skills=data.required_skills,
            job_type=JobType(data.job_type),
            created_by=user_id
        )

        return JobRepository.create(db, job)

    @staticmethod
    def get_jobs(db: Session):
        return JobRepository.get_all(db).all()

    @staticmethod
    def get_job(db: Session, job_id: int):
        return JobRepository.get_by_id(db, job_id)

    @staticmethod
    def update_job(db: Session, job_id: int, data: JobUpdate):

        job = JobRepository.get_by_id(db, job_id)

        if not job:
            return None

        for key, value in data.model_dump().items():
            setattr(job, key, value)

        JobRepository.update(db)

        return job

    @staticmethod
    def delete_job(db: Session, job_id: int):

        job = JobRepository.get_by_id(db, job_id)

        if not job:
            return False

        JobRepository.delete(db, job)

        return True

    @staticmethod
    def search_jobs(
        db: Session,
        keyword,
        location,
        skip,
        limit
    ):

        return JobRepository.search(
            db,
            keyword,
            location,
            skip,
            limit
        )