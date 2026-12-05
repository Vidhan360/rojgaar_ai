export interface SkillGap {
  critical: string[];

  optional: string[];
}

export interface RoadmapItem {
  priority: number;

  skill: string;

  estimated_days: number;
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

  skill_gap: SkillGap;

  learning_roadmap: RoadmapItem[];

  explanation: string;

  semantic_score: number;

  final_score: number;
}