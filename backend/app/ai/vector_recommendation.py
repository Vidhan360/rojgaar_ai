from app.ai.embedding_service import (
    EmbeddingService,
)

from app.ai.faiss_index import (
    FaissIndex,
)


class VectorRecommendationEngine:

    def __init__(self):

        self.index = FaissIndex()

    def build_index(
        self,
        jobs,
    ):

        embeddings = []

        ids = []

        for job in jobs:

            text = (
                job.title
                + " "
                + job.description
                + " "
                + " ".join(job.required_skills)
            )

            embeddings.append(
                EmbeddingService.encode(text)
            )

            ids.append(job.id)

        self.index.build(
            embeddings,
            ids,
        )

    def recommend(
        self,
        profile,
        top_k=10,
    ):

        profile_text = (
            profile.headline
            + " "
            + profile.bio
            + " "
            + " ".join(profile.skills)
        )

        embedding = EmbeddingService.encode(
            profile_text
        )

        return self.index.search(
            embedding,
            top_k,
        )