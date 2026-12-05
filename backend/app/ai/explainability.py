class Explainability:

    @staticmethod
    def generate(
        matched_skills: list[str],
        missing_skills: list[str],
    ):

        matched = len(matched_skills)
        total = matched + len(missing_skills)

        if total == 0:
            return (
                "No skill information available."
            )

        if not missing_skills:
            return (
                "Excellent profile. You satisfy all required skills for this job."
            )

        return (
            f"You match {matched} out of {total} required skills. "
            f"Improve {', '.join(missing_skills)} to become a stronger candidate."
        )