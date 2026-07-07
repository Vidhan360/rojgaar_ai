from datetime import datetime
from enum import Enum

from sqlalchemy import (
    String,
    Integer,
    DateTime,
    ForeignKey,
    Text,
    Enum as SqlEnum,
)

from sqlalchemy.dialects.postgresql import ARRAY

from sqlalchemy.orm import (
    Mapped,
    mapped_column,
)

from app.database.base import Base


class JobType(str, Enum):
    FULL_TIME = "Full Time"
    PART_TIME = "Part Time"
    INTERNSHIP = "Internship"
    REMOTE = "Remote"
    HYBRID = "Hybrid"


class JobStatus(str, Enum):
    OPEN = "Open"
    CLOSED = "Closed"
    DRAFT = "Draft"


class Job(Base):

    __tablename__ = "jobs"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True
    )

    title: Mapped[str] = mapped_column(
        String(200),
        nullable=False
    )

    company: Mapped[str] = mapped_column(
        String(200),
        nullable=False
    )

    description: Mapped[str] = mapped_column(
        Text,
        nullable=False
    )

    location: Mapped[str] = mapped_column(
        String(150)
    )

    salary_min: Mapped[int] = mapped_column(
        Integer
    )

    salary_max: Mapped[int] = mapped_column(
        Integer
    )

    experience_min: Mapped[int] = mapped_column(
        Integer
    )

    experience_max: Mapped[int] = mapped_column(
        Integer
    )

    required_skills: Mapped[list[str]] = mapped_column(
        ARRAY(String)
    )

    job_type: Mapped[JobType] = mapped_column(
        SqlEnum(JobType),
        default=JobType.FULL_TIME
    )

    status: Mapped[JobStatus] = mapped_column(
        SqlEnum(JobStatus),
        default=JobStatus.OPEN
    )

    created_by: Mapped[int] = mapped_column(
        ForeignKey("users.id")
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow
    )