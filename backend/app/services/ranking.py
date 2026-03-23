def calculate_match_score(similarity_score):
    score = similarity_score * 100

    # boost low scores slightly for better UX
    if score < 30:
        score += 20

    return round(min(score, 95), 2)


def calculate_rank(similarities, user_score):
    total = len(similarities)
    better = sum(1 for score in similarities if score > user_score)

    percentile = ((total - better) / total) * 100

    return f"Top {round(percentile, 2)}%"
