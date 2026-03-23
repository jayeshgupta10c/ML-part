import joblib
from sklearn.metrics.pairwise import cosine_similarity

PROCESSED_PATH = "app/data/processed.pkl"

def load_dataset():
    return joblib.load(PROCESSED_PATH)

def compute_similarity(user_vector, dataset_vectors):
    similarities = cosine_similarity(user_vector, dataset_vectors)
    return similarities[0]

def get_top_matches(similarities, top_n=5):
    indexed_scores = list(enumerate(similarities))
    sorted_scores = sorted(indexed_scores, key=lambda x: x[1], reverse=True)
    return sorted_scores[:top_n]
