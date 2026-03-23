import joblib

VECTORIZER_PATH = "app/models/tfidf_vectorizer.pkl"

def load_vectorizer():
    return joblib.load(VECTORIZER_PATH)
