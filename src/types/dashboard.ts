export interface DashboardUser {
  id: number;
  full_name: string;
  email: string;
  role: string;
  created_at: string;
}

export interface Job {
  id: number;
  title: string;
  company: string;
  description: string;
  location: string;
  salary_min: number;
  salary_max: number;
  experience_min: number;
  experience_max: number;
  required_skills: string[];
  job_type: string;
  status: string;
  created_by: number;
  created_at: string;
  updated_at: string;
}

export interface Recommendation {
  job_id: number;
  title: string;
  company: string;
  location: string;
  salary_min: number;
  salary_max: number;
  experience_min: number;
  experience_max: number;
  job_type: string;
  match_score: number;
  recommendation: string;
  matched_skills: string[];
  missing_skills: string[];
  skill_gap: string;
  learning_roadmap: string[];
  explanation: string;
}