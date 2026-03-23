import pandas as pd
import re
import nltk
import joblib
from sklearn.feature_extraction.text import TfidfVectorizer
from nltk.corpus import stopwords

# =========================
# 1. DOWNLOAD NLTK DATA
# =========================
nltk.download('stopwords')

STOPWORDS = set(stopwords.words('english'))

# =========================
# 2. PATHS (DO NOT CHANGE)
# =========================
DATA_PATH = "app/data/dataset.csv"
PROCESSED_PATH = "app/data/processed.pkl"
VECTORIZER_PATH = "app/models/tfidf_vectorizer.pkl"

# =========================
# 3. CLEAN TEXT FUNCTION
# =========================
def clean_text(text):
    if pd.isna(text):
        return ""

    text = str(text).lower()

    # remove special characters
    text = re.sub(r'[^a-zA-Z0-9\s]', ' ', text)

    # remove extra spaces
    text = re.sub(r'\s+', ' ', text).strip()

    # remove stopwords
    words = text.split()
    words = [word for word in words if word not in STOPWORDS]

    return " ".join(words)

# =========================
# 4. LOAD DATASET
# =========================
print("Loading dataset...")
df = pd.read_csv(DATA_PATH)

# =========================
# 5. BASIC CLEANING
# =========================
print("Cleaning dataset...")

# Drop rows with missing important fields
df = df.dropna(subset=["Job_Role", "Skills", "Resume"])

# Normalize columns
df["Job_Role"] = df["Job_Role"].str.strip().str.lower()

# =========================
# 6. PROCESS SKILLS
# =========================
def process_skills(skill_text):
    if pd.isna(skill_text):
        return []
    
    return [skill.strip().lower() for skill in skill_text.split("|")]

df["skills_list"] = df["Skills"].apply(process_skills)

# =========================
# 7. CLEAN RESUME TEXT
# =========================
print("Cleaning resume text...")
df["clean_resume"] = df["Resume"].apply(clean_text)

# =========================
# 8. TRAIN TF-IDF VECTORIZER
# =========================
print("Training TF-IDF model...")

vectorizer = TfidfVectorizer(
    max_features=5000,
    ngram_range=(1, 2)
)

tfidf_matrix = vectorizer.fit_transform(df["clean_resume"])

# =========================
# 9. SAVE EVERYTHING
# =========================
print("Saving processed data...")

# Save dataframe
joblib.dump(df, PROCESSED_PATH)

# Save vectorizer
joblib.dump(vectorizer, VECTORIZER_PATH)

print("✅ Preprocessing completed successfully!")
