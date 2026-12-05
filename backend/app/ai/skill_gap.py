class SkillGapAnalyzer:

    @staticmethod
    def analyze(missing_skills: list[str]):

        if not missing_skills:
            return {
                "critical": [],
                "optional": []
            }

        critical = missing_skills[:3]
        optional = missing_skills[3:]

        return {
            "critical": critical,
            "optional": optional,
        }