from threading import Lock

from app.ai.vector_recommendation import VectorRecommendationEngine


class IndexManager:

    _engine = VectorRecommendationEngine()

    _lock = Lock()

    _initialized = False

    @classmethod
    def build(cls, jobs):

        with cls._lock:

            cls._engine.build_index(jobs)

            cls._initialized = True

    @classmethod
    def search(
        cls,
        profile,
        top_k=10,
    ):

        if not cls._initialized:
            return []

        return cls._engine.recommend(
            profile,
            top_k,
        )