class LearningRoadmap:

    @staticmethod
    def generate(missing_skills: list[str]):

        roadmap = []

        days = 7

        for index, skill in enumerate(missing_skills, start=1):

            roadmap.append(
                {
                    "priority": index,
                    "skill": skill,
                    "estimated_days": days,
                }
            )

            days += 7

        return roadmap