from typing import List

from pydantic import BaseModel, Field, HttpUrl, ConfigDict


class CandidateProfileBase(BaseModel):
    headline: str = Field(default="", max_length=200)
    bio: str = ""

    skills: List[str] = []

    education: str = ""

    experience_years: int = Field(default=0, ge=0)

    preferred_location: str = ""

    expected_salary: int = Field(default=0, ge=0)

    resume_url: HttpUrl | None = None
    linkedin_url: HttpUrl | None = None
    github_url: HttpUrl | None = None
    portfolio_url: HttpUrl | None = None

    certifications: List[str] = []

    projects: List[str] = []


class CandidateProfileCreate(CandidateProfileBase):
    pass


class CandidateProfileUpdate(BaseModel):
    headline: str | None = None
    bio: str | None = None

    skills: List[str] | None = None

    education: str | None = None
    experience_years: int | None = Field(default=None, ge=0)

    preferred_location: str | None = None
    expected_salary: int | None = Field(default=None, ge=0)

    resume_url: HttpUrl | None = None
    linkedin_url: HttpUrl | None = None
    github_url: HttpUrl | None = None
    portfolio_url: HttpUrl | None = None

    certifications: List[str] | None = None
    projects: List[str] | None = None


class CandidateProfileResponse(CandidateProfileBase):
    id: int
    user_id: int

    model_config = ConfigDict(from_attributes=True)