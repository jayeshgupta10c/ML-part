from sklearn.metrics.pairwise import cosine_similarity

def recommend_jobs(user_vector, df, vectorizer, top_n=3):
    # Transform all resumes
    dataset_vectors = vectorizer.transform(df["clean_resume"])

    similarities = cosine_similarity(user_vector, dataset_vectors)[0]

    df["similarity"] = similarities

    # Group by job role and get average similarity
    grouped = df.groupby("Job_Role")["similarity"].mean().reset_index()

    # Sort descending
    top_roles = grouped.sort_values(by="similarity", ascending=False).head(top_n)

    return top_roles["Job_Role"].tolist()
