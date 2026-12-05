class ProfileBuilder:

    @staticmethod
    def update(profile, parsed):

        if parsed["skills"]:
            profile.skills = parsed["skills"]

        if parsed.get("github"):
            profile.github_url = parsed["github"]

        if parsed.get("linkedin"):
            profile.linkedin_url = parsed["linkedin"]

        if parsed.get("education"):
            profile.education = parsed["education"]

        if parsed.get("projects"):
            profile.projects = parsed["projects"]

        if parsed.get("certifications"):
            profile.certifications = parsed["certifications"]

        return profile