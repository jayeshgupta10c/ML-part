from app.utils.constants import SKILL_RESOURCES

def generate_recommendations(missing_skills):
    recommendations = []

    for skill in missing_skills:
        skill_lower = skill.lower()

        if skill_lower in SKILL_RESOURCES:
            data = SKILL_RESOURCES[skill_lower]

            recommendations.append({
                "skill": skill,
                "platform": data["platform"],
                "link": data["link"],
                "suggestion": data["suggestion"]
            })
        else:
            recommendations.append({
                "skill": skill,
                "platform": "General Learning",
                "link": "https://www.google.com/search?q=" + skill.replace(" ", "+"),
                "suggestion": "Learn basics and build a project"
            })

    return recommendations
