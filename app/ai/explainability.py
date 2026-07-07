class Explainability:

    @staticmethod
    def generate(
        matched_skills: list[str],
        missing_skills: list[str],
    ) -> str:

        matched = len(matched_skills)
        total = matched + len(missing_skills)

        if total == 0:
            return "No skills available for comparison."

        if not missing_skills:
            return (
                f"You match all {matched} required skills."
            )

        missing = ", ".join(missing_skills)

        return (
            f"You match {matched} out of {total} required skills. "
            f"Improve: {missing}."
        )