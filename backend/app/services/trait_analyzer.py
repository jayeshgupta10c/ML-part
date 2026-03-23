def analyze_traits(text):
    text = text.lower()

    traits = {
        "confidence": ["led", "managed", "developed", "achieved", "built"],
        "teamwork": ["team", "collaborated", "worked with", "group"],
        "creativity": ["designed", "created", "innovated", "developed"],
        "communication": ["presented", "explained", "communicated"]
    }

    scores = {}

    total_words = len(text.split()) if text else 1

    for trait, keywords in traits.items():
        count = sum(text.count(word) for word in keywords)

        # Normalize score
        score = min(100, (count / total_words) * 1000)

        scores[trait] = round(score, 2)

    return scores
