import os
import shutil

from fastapi import UploadFile, HTTPException
from sqlalchemy.orm import Session

from app.ai.resume_extractor import ResumeExtractor
from app.ai.resume_parser import ResumeParser
from app.ai.profile_builder import ProfileBuilder

from app.repositories.candidate_profile_repository import (
    CandidateProfileRepository,
)
from app.repositories.candidate_profile_repository import (
    CandidateProfileRepository as Repository,
)


UPLOAD_DIR = "uploads"


class ResumeService:

    @staticmethod
    def upload_resume(
        db: Session,
        user_id: int,
        file: UploadFile,
    ):

        if not file.filename.lower().endswith(".pdf"):
            raise HTTPException(
                status_code=400,
                detail="Only PDF resumes are allowed."
            )

        os.makedirs(
            UPLOAD_DIR,
            exist_ok=True,
        )

        file_path = os.path.join(
            UPLOAD_DIR,
            f"{user_id}.pdf",
        )

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(
                file.file,
                buffer,
            )

        text = ResumeExtractor.extract(
            file_path,
        )

        parsed = ResumeParser.parse(
            text,
        )

        profile = CandidateProfileRepository.get_by_user_id(
            db=db,
            user_id=user_id,
        )

        if profile is None:
            raise HTTPException(
                status_code=404,
                detail="Candidate profile not found."
            )

        profile = ProfileBuilder.update(
            profile,
            parsed,
        )

        Repository.update(
            db=db,
            profile=profile,
        )

        return {
            "message": "Resume parsed successfully.",
            "parsed_data": parsed,
        }