from app.ai.skill_matcher import SkillMatcher
from app.ai.scoring import RecommendationScoring
from app.ai.explainability import Explainability
from app.ai.skill_gap import SkillGapAnalyzer
from app.ai.learning_roadmap import LearningRoadmap


class RecommendationEngine:

    @staticmethod
    def recommend(candidate_profile, jobs):

        recommendations = []

        candidate_skills = candidate_profile.skills or []

        for job in jobs:

            result = SkillMatcher.match(
                candidate_skills,
                job.required_skills or [],
            )

            gap = SkillGapAnalyzer.analyze(
                result["missing_skills"]
            )

            roadmap = LearningRoadmap.generate(
                result["missing_skills"]
            )

            recommendations.append(
                {
                    "job_id": job.id,
                    "title": job.title,
                    "company": job.company,
                    "location": job.location,
                    "salary_min": job.salary_min,
                    "salary_max": job.salary_max,
                    "experience_min": job.experience_min,
                    "experience_max": job.experience_max,
                    "job_type": job.job_type.value,
                    "match_score": result["match_score"],
                    "recommendation": RecommendationScoring.recommendation(
                        result["match_score"]
                    ),
                    "matched_skills": result["matched_skills"],
                    "missing_skills": result["missing_skills"],
                    "skill_gap": gap,
                    "learning_roadmap": roadmap,
                    "explanation": Explainability.generate(
                        result["matched_skills"],
                        result["missing_skills"],
                    ),
                }
            )

        recommendations.sort(
            key=lambda x: x["match_score"],
            reverse=True,
        )

        return recommendations