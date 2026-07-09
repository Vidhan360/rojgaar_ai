export interface CandidateProfile {
  id: number;
  user_id: number;

  headline: string;
  bio: string;

  skills: string[];

  education: string;

  experience_years: number;

  preferred_location: string;

  expected_salary: number;

  resume_url: string | null;

  linkedin_url: string | null;

  github_url: string | null;

  portfolio_url: string | null;

  certifications: string[];

  projects: string[];
}

export type CandidateProfileCreate =
  Omit<
    CandidateProfile,
    "id" | "user_id"
  >;

export type CandidateProfileUpdate =
  Partial<CandidateProfileCreate>;