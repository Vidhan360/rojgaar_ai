from sqlalchemy.orm import Session

from app.database.database import SessionLocal

from app.repositories.job_repository import JobRepository

from app.ai.index_manager import IndexManager


def build_faiss_index():

    db: Session = SessionLocal()

    try:

        jobs = JobRepository.get_all(db).all()

        if jobs:

            IndexManager.build(jobs)

    finally:

        db.close()