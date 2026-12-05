from typing import List


class SkillMatcher:
    @staticmethod
    def normalize(skills: List[str]) -> set[str]:
        """
        Normalize skills for comparison.
        """
        return {
            skill.strip().lower()
            for skill in skills
            if skill and skill.strip()
        }

    @staticmethod
    def match(
        candidate_skills: List[str],
        job_skills: List[str],
    ) -> dict:

        candidate = SkillMatcher.normalize(candidate_skills)
        required = SkillMatcher.normalize(job_skills)

        matched = sorted(candidate.intersection(required))
        missing = sorted(required.difference(candidate))

        total_required = len(required)

        score = (
            round((len(matched) / total_required) * 100, 2)
            if total_required > 0
            else 0
        )

        return {
            "match_score": score,
            "matched_skills": matched,
            "missing_skills": missing,
        }