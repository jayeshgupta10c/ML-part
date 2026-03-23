from fastapi import APIRouter, UploadFile, Form
import fitz  # PyMuPDF

from app.services.trait_analyzer import analyze_traits
from app.services.job_recommender import recommend_jobs
from app.services.recommender import generate_recommendations
from app.services.vectorizer import load_vectorizer
from app.services.similarity import load_dataset, compute_similarity
from app.services.skill_matcher import (
    extract_user_skills,
    get_required_skills,
    match_skills
)
from app.services.ranking import calculate_match_score, calculate_rank
from app.services.text_cleaner import clean_text

router = APIRouter()


# =========================
# PDF TEXT EXTRACTION
# =========================
def extract_text_from_pdf(file):
    try:
        content = file.file.read()
        file.file.seek(0)

        if not content:
            return ""

        doc = fitz.open(stream=content, filetype="pdf")

        text = ""
        for page in doc:
            text += page.get_text()

        return text

    except Exception as e:
        print("PDF Error:", str(e))
        return ""


# =========================
# MAIN ANALYSIS API
# =========================
@router.post("/analyze")
async def analyze_resume(
    file: UploadFile,
    job_role: str = Form(...)
):
    try:
        # 1. Load models and data
        vectorizer = load_vectorizer()
        df = load_dataset()

        # 2. Extract and Clean text
        raw_text = extract_text_from_pdf(file)
        if not raw_text:
            return {"error": "Could not read PDF properly"}

        cleaned_text = clean_text(raw_text)
        traits = analyze_traits(raw_text)

        # 3. Job Role Matching
        job_role = job_role.lower().strip()
        filtered_df = df[df["Job_Role"].str.contains(job_role, case=False, na=False)]

        if filtered_df.empty:
            words = job_role.split()
            for word in words:
                temp_df = df[df["Job_Role"].str.contains(word, case=False, na=False)]
                if not temp_df.empty:
                    filtered_df = temp_df
                    break

        if filtered_df.empty:
            return {"error": f"No data found for role: {job_role}"}

        # 4. Safe dataset handling
        if "clean_resume" not in filtered_df.columns:
            return {"error": "Dataset missing 'clean_resume' column"}

        filtered_df = filtered_df.dropna(subset=["clean_resume"])

        # 5. Vectorization
        user_vector = vectorizer.transform([cleaned_text])
        dataset_vectors = vectorizer.transform(filtered_df["clean_resume"].astype(str))

        # 6. Job Recommendations
        recommended_jobs = recommend_jobs(user_vector, df, vectorizer)

        # 7. Similarity
        similarities = compute_similarity(user_vector, dataset_vectors)

        if similarities is None or len(similarities) == 0:
            return {"error": "Similarity calculation failed"}

        best_score = max(similarities)

        # 8. Ranking
        match_score = calculate_match_score(best_score)
        rank = calculate_rank(similarities, best_score)

        # 9. Skill Analysis
        required_skills = get_required_skills(filtered_df) or []
        user_skills = extract_user_skills(raw_text, required_skills)

        matched, missing = match_skills(user_skills, required_skills)

        matched = matched[:10]
        missing = missing[:10]

        recommendations = generate_recommendations(missing)

        # 10. Summary
        summary_text = (
            f"Your resume shows a {match_score}% match for this role. "
            f"You have strengths in {', '.join(matched[:3]) if matched else 'no major areas'}. "
            f"However, you should focus on improving {', '.join(missing[:3]) if missing else 'nothing significant'}."
        )

        # 11. Final Response
        return {
            "status": "success",
            "summary": summary_text,
            "analysis": {
                "match_score": match_score,
                "rank": rank
            },
            "skills": {
                "present": matched if matched else ["No strong matching skills found"],
                "missing": missing if missing else ["Your profile is already well-aligned!"]
            },
            "recommendations": recommendations,
            "traits": traits,
            "career": {
                "recommended_jobs": recommended_jobs
            }
        }

    except Exception as e:
        import traceback
        print("CRITICAL ERROR:")
        traceback.print_exc()
        return {"error": "Internal server error", "details": str(e)}
