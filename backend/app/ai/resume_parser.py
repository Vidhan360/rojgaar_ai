import re


class ResumeParser:

    SKILLS = [
        "Python",
        "Java",
        "C++",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Node.js",
        "Express",
        "FastAPI",
        "Django",
        "Flask",
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Docker",
        "Kubernetes",
        "AWS",
        "Azure",
        "GCP",
        "TensorFlow",
        "PyTorch",
        "Machine Learning",
        "Deep Learning",
        "SQLAlchemy",
        "Git",
        "Redis",
        "FAISS"
    ]

    EDUCATION = [
        "B.Tech",
        "B.E",
        "M.Tech",
        "MCA",
        "BCA",
        "B.Sc",
        "M.Sc",
        "Bachelor",
        "Master"
    ]

    CERTIFICATIONS = [
        "AWS",
        "Azure",
        "Google Cloud",
        "Oracle",
        "Cisco",
        "Red Hat"
    ]

    @staticmethod
    def parse(text: str):

        lower = text.lower()

        skills = []

        for skill in ResumeParser.SKILLS:

            if skill.lower() in lower:
                skills.append(skill)

        education = ""

        for degree in ResumeParser.EDUCATION:

            if degree.lower() in lower:
                education = degree
                break

        certifications = []

        for cert in ResumeParser.CERTIFICATIONS:

            if cert.lower() in lower:
                certifications.append(cert)

        github = None

        linkedin = None

        email = None

        github_match = re.search(
            r"https?://github\.com/[A-Za-z0-9_-]+",
            text,
            re.I,
        )

        if github_match:
            github = github_match.group()

        linkedin_match = re.search(
            r"https?://(www\.)?linkedin\.com/in/[A-Za-z0-9_-]+",
            text,
            re.I,
        )

        if linkedin_match:
            linkedin = linkedin_match.group()

        email_match = re.search(
            r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}",
            text,
        )

        if email_match:
            email = email_match.group()

        projects = []

        for line in text.splitlines():

            line = line.strip()

            if len(line) > 10 and len(line) < 80:

                if any(
                    keyword in line.lower()
                    for keyword in [
                        "management",
                        "system",
                        "application",
                        "platform",
                        "dashboard",
                        "website",
                        "project",
                    ]
                ):

                    projects.append(line)

        return {

            "skills": sorted(set(skills)),

            "education": education,

            "certifications": certifications,

            "projects": list(set(projects)),

            "github": github,

            "linkedin": linkedin,

            "email": email,
        }