def extract_user_skills(user_text, skill_pool):
    user_text = user_text.lower()
    found_skills = []

    for skill in skill_pool:
        if skill in user_text:
            found_skills.append(skill)

    return list(set(found_skills))


def get_required_skills(filtered_df):
    all_skills = []

    for skills in filtered_df["skills_list"]:
        all_skills.extend(skills)

    return list(set(all_skills))


def match_skills(user_skills, required_skills):
    user_set = set(user_skills)
    required_set = set(required_skills)

    matched = list(user_set.intersection(required_set))
    missing = list(required_set.difference(user_set))

    return matched, missing
