from sentence_transformers import SentenceTransformer


class EmbeddingService:

    _model = SentenceTransformer(
        "all-MiniLM-L6-v2"
    )

    @classmethod
    def encode(
        cls,
        text: str,
    ):

        return cls._model.encode(
            text,
            convert_to_numpy=True,
            normalize_embeddings=True,
        )