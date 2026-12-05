export interface JobSummary {
  id: number;

  title: string;

  company: string;

  location: string;

  salary_min: number;

  salary_max: number;

  experience_min: number;

  experience_max: number;

  job_type: string;
}

export interface Application {
  id: number;

  user_id: number;

  job_id: number;

  status: string;

  created_at: string;

  job: JobSummary;
}

export interface CreateApplication {
  job_id: number;
}