class RecommendationScoring:

    @staticmethod
    def recommendation(score: float) -> str:

        if score >= 90:
            return "Excellent Match"

        if score >= 75:
            return "Highly Recommended"

        if score >= 50:
            return "Recommended"

        if score >= 30:
            return "Moderate Match"

        return "Low Match"