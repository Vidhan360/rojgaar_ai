export interface Application {
  id: number;

  user_id: number;

  job_id: number;

  status: string;

  created_at: string;
}

export interface CreateApplication {
  job_id: number;
}