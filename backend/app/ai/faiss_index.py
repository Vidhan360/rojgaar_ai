import faiss
import numpy as np


class FaissIndex:

    def __init__(self):

        self.index = faiss.IndexFlatIP(384)

        self.job_ids = []

    def build(
        self,
        embeddings,
        job_ids,
    ):

        vectors = np.array(
            embeddings,
            dtype="float32",
        )

        self.index.reset()

        self.index.add(vectors)

        self.job_ids = job_ids

    def search(
        self,
        embedding,
        top_k=10,
    ):

        embedding = np.array(
            [embedding],
            dtype="float32",
        )

        scores, indices = self.index.search(
            embedding,
            top_k,
        )

        results = []

        for score, idx in zip(
            scores[0],
            indices[0],
        ):

            if idx == -1:
                continue

            results.append(
                {
                    "job_id": self.job_ids[idx],
                    "similarity": float(score),
                }
            )

        return results