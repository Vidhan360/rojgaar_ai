from datetime import datetime

from sqlalchemy import (
    String,
    Integer,
    DateTime,
    ForeignKey,
    Text,
)

from sqlalchemy.dialects.postgresql import ARRAY

from sqlalchemy.orm import (
    Mapped,
    mapped_column,
)

from app.database.base import Base


class CandidateProfile(Base):

    __tablename__ = "candidate_profiles"

    id: Mapped[int] = mapped_column(
        primary_key=True,
        index=True
    )

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        unique=True,
        nullable=False
    )

    headline: Mapped[str] = mapped_column(
        String(200),
        default=""
    )

    bio: Mapped[str] = mapped_column(
        Text,
        default=""
    )

    skills: Mapped[list[str]] = mapped_column(
        ARRAY(String),
        default=list
    )

    education: Mapped[str] = mapped_column(
        String(300),
        default=""
    )

    experience_years: Mapped[int] = mapped_column(
        Integer,
        default=0
    )

    preferred_location: Mapped[str] = mapped_column(
        String(150),
        default=""
    )

    expected_salary: Mapped[int] = mapped_column(
        Integer,
        default=0
    )

    resume_url: Mapped[str] = mapped_column(
        String(500),
        default=""
    )

    linkedin_url: Mapped[str] = mapped_column(
        String(500),
        default=""
    )

    github_url: Mapped[str] = mapped_column(
        String(500),
        default=""
    )

    portfolio_url: Mapped[str] = mapped_column(
        String(500),
        default=""
    )

    certifications: Mapped[list[str]] = mapped_column(
        ARRAY(String),
        default=list
    )

    projects: Mapped[list[str]] = mapped_column(
        ARRAY(String),
        default=list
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