from app.ai.index_manager import IndexManager


class HybridRecommendationEngine:

    @staticmethod
    def combine(
        recommendations,
        profile,
    ):

        semantic = IndexManager.search(profile)

        semantic_scores = {
            item["job_id"]: item["similarity"]
            for item in semantic
        }

        for recommendation in recommendations:

            similarity = semantic_scores.get(
                recommendation["job_id"],
                0,
            )

            semantic_score = round(
                similarity * 100,
                2,
            )

            recommendation["semantic_score"] = semantic_score

            recommendation["final_score"] = round(
                recommendation["match_score"] * 0.7
                + semantic_score * 0.3,
                2,
            )

        recommendations.sort(
            key=lambda x: x["final_score"],
            reverse=True,
        )

        return recommendations