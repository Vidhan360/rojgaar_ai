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

export interface CreateJobRequest {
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
}

export interface UpdateJobRequest
  extends CreateJobRequest {}