# RojgaarAI

**RojgaarAI** is a full-stack AI-powered career intelligence and job recommendation platform combining a **FastAPI + PostgreSQL + FAISS** backend with an **Expo (React Native + TypeScript)** mobile client.

It helps candidates manage profiles, upload PDF resumes for automated parsing, browse and apply to jobs, and receive hybrid AI job recommendations complete with match scores, natural-language explanations, skill-gap analysis, and learning roadmaps.

---

## Architecture

RojgaarAI follows a layered client-server architecture:

```
┌───────────────────────────────────────────┐
│   Mobile Client (rojgaarai-mobile)        │
│   Expo Router • React Native • TypeScript │
│   Zustand • TanStack Query • Axios (JWT)  │
└─────────────────────┬─────────────────────┘
                      │ HTTP / REST (JSON + Bearer JWT)
                      ▼
┌───────────────────────────────────────────┐
│   API Layer (backend/app/api/v1)          │
│   FastAPI • OAuth2 Bearer • Pydantic v2   │
└─────────────────────┬─────────────────────┘
                      │
          ┌───────────┴───────────┐
          ▼                       ▼
┌───────────────────┐   ┌───────────────────────────────┐
│ Service & Repo    │   │ AI & Resume Engine            │
│ SQLAlchemy 2.0    │   │ PyMuPDF • SkillMatcher        │
│ PostgreSQL        │   │ SentenceTransformers          │
│                   │   │ (all-MiniLM-L6-v2) + FAISS    │
│                   │   │ Explainability • SkillGap     │
│                   │   │ LearningRoadmap               │
└───────────────────┘   └───────────────────────────────┘
```

### Application Flow

1. **Authentication**: Users register (`/auth/register`) and log in (`/auth/login`) using OAuth2 password flow. The backend hashes passwords with `bcrypt` (`passlib`) and issues HS256 JWT access tokens (`python-jose`). The mobile app persists the token in `AsyncStorage` and attaches it via an Axios request interceptor.
2. **Candidate Profile & Resume Parsing**: Candidates create or update their profile (`/candidate-profile`) or upload a PDF resume (`/resume/upload`). `PyMuPDF` extracts raw text, `ResumeParser` extracts skills, education, certifications, projects, GitHub/LinkedIn URLs, and email, and `ProfileBuilder` populates the candidate profile.
3. **FAISS Semantic Index Startup**: On FastAPI startup (`lifespan`), `build_faiss_index()` loads open jobs from PostgreSQL, encodes job titles, descriptions, and required skills with `all-MiniLM-L6-v2`, and builds an in-memory FAISS vector index.
4. **Hybrid AI Recommendations (`/recommendations`)**:
   - **Rule/Skill Match (`70%` weight)**: `SkillMatcher` computes `match_score`, `matched_skills`, and `missing_skills`.
   - **Semantic Similarity (`30%` weight)**: `IndexManager` queries the FAISS index using the candidate profile embedding (`headline + bio + skills`).
   - **Hybrid Ranking & XAI**: `HybridRecommendationEngine` combines both scores (`final_score = match_score * 0.7 + semantic_score * 0.3`), attaches human-readable explanations (`Explainability`), skill-gap breakdowns (`SkillGapAnalyzer`), and learning steps (`LearningRoadmap`).
5. **Jobs & Applications**: Users browse/search jobs (`/jobs`, `/jobs/search`), view job details, submit applications (`/applications`), and track application status (`/applications/me`).

---

## Tech Stack

### Backend (`backend/`)
- **Framework**: FastAPI, Uvicorn, Pydantic v2 (`pydantic-settings`)
- **Database & ORM**: PostgreSQL, SQLAlchemy 2.0, `psycopg2-binary`, Alembic
- **Authentication & Security**: `python-jose` (JWT HS256), `passlib` + `bcrypt`
- **AI / NLP & Vector Search**: `sentence-transformers` (`all-MiniLM-L6-v2`), `faiss-cpu`, `torch`, `scikit-learn`, `numpy`
- **Resume Processing**: `pymupdf` (PDF text extraction), `python-multipart`

### Mobile (`rojgaarai-mobile/`)
- **Framework**: React Native (`0.86`), Expo (`~57`), Expo Router (typed routes), TypeScript
- **Styling & UI**: NativeWind (Tailwind CSS v3), `expo-linear-gradient`, `expo-blur`, `lucide-react-native`
- **State & Data**: Zustand, TanStack React Query (`@tanstack/react-query`), Axios, AsyncStorage
- **Forms & Validation**: React Hook Form, Zod (`@hookform/resolvers`)

---

## Major Features

- **JWT Authentication**: Registration, login, persistent mobile session verification (`/users/me`), and logout.
- **Candidate Profiles**: Full CRUD for candidate headline, bio, skills, education, experience years, preferred location, expected salary, certifications, projects, and social/portfolio links.
- **Automated PDF Resume Parsing**: Upload a PDF resume to extract skills, education, certifications, projects, and profile links automatically.
- **Job Listings & Search**: Create, update, delete, list, and search jobs by keyword, location, and job type (`Full Time`, `Part Time`, `Internship`, `Remote`, `Hybrid`).
- **Application Tracking**: Apply to jobs with duplicate-application prevention, view submitted applications with nested job summaries ordered by newest first, and update application statuses.
- **Explainable Hybrid AI Recommendations**: Combines exact skill matching with FAISS vector similarity, plus skill-gap analysis and learning roadmap suggestions.

---

## Project Structure

```text
RojgaarAI/
├── backend/
│   ├── alembic/                    # Alembic migration scaffold
│   ├── app/
│   │   ├── ai/                     # Embedding service, FAISS index, hybrid engine,
│   │   │                           # resume extractor/parser, XAI, skill gap, roadmap
│   │   ├── api/
│   │   │   ├── dependencies.py     # JWT OAuth2 dependency (get_current_user)
│   │   │   └── v1/                 # auth, users, jobs, applications,
│   │   │                           # candidate_profiles, recommendations, resume
│   │   ├── core/                   # Settings, security, logger, exceptions, startup
│   │   ├── database/               # SQLAlchemy Base, engine, SessionLocal
│   │   ├── models/                 # User, CandidateProfile, Job, Application, Recruiter
│   │   ├── repositories/           # Data-access repositories
│   │   ├── schemas/                # Pydantic request/response schemas
│   │   ├── services/               # Business logic services
│   │   ├── utils/                  # Response utilities
│   │   └── main.py                 # FastAPI app, CORS, lifespan, routers
│   ├── tests/                      # Backend test directory
│   ├── uploads/                    # Local resume upload directory (.gitkeep only)
│   ├── .env.example                # Backend environment variable template
│   └── requirements.txt            # Python dependencies
├── rojgaarai-mobile/
│   ├── app/                        # Expo Router pages
│   │   ├── (auth)/                 # login.tsx, register.tsx
│   │   ├── (tabs)/                 # home, applications, recommendations, profile
│   │   ├── jobs/[id].tsx           # Job detail & apply screen
│   │   ├── _layout.tsx             # Root QueryProvider & Stack navigation
│   │   └── index.tsx               # Auth bootstrap & redirect entry
│   ├── assets/                     # App icons, splash & tab assets
│   ├── src/
│   │   ├── api/client.ts           # Axios client with JWT interceptor
│   │   ├── components/             # auth, dashboard, applications, profile, common, ui
│   │   ├── constants/env.ts        # Environment-driven EXPO_PUBLIC_API_URL
│   │   ├── hooks/                  # React Query & auth hooks
│   │   ├── providers/              # QueryProvider
│   │   ├── screens/                # Screen implementations
│   │   ├── services/               # API service modules
│   │   ├── store/authStore.ts      # Zustand auth store
│   │   ├── theme/                  # Colors, spacing, typography
│   │   ├── types/                  # TypeScript API/domain types
│   │   └── utils/storage.ts        # AsyncStorage token helpers
│   ├── .env.example                # Mobile environment variable template
│   ├── app.json                    # Expo configuration
│   ├── package.json                # Node dependencies & scripts
│   ├── tailwind.config.js          # NativeWind/Tailwind configuration
│   └── tsconfig.json               # TypeScript configuration
├── .gitignore                      # Root monorepo ignore rules
└── README.md                       # Project documentation
```

> **Note on Docker & Empty Placeholders**: The local workspace may contain empty placeholder directories (`database/`, `docker/`, `docs/`) and an empty `docker-compose.yml` (`0` bytes). Containerized deployment via Docker is **not** currently configured; follow the local setup steps below.

---

## API Overview

| Prefix | Router | Key Endpoints |
| :--- | :--- | :--- |
| `/auth` | Authentication | `POST /auth/register`, `POST /auth/login` |
| `/users` | Users | `GET /users/me` |
| `/candidate-profile` | Candidate Profile | `POST /candidate-profile`, `GET /candidate-profile/me`, `PUT /candidate-profile/me`, `DELETE /candidate-profile/me` |
| `/jobs` | Jobs | `POST /jobs`, `GET /jobs`, `GET /jobs/search`, `GET /jobs/{job_id}`, `PUT /jobs/{job_id}`, `DELETE /jobs/{job_id}` |
| `/applications` | Applications | `POST /applications`, `GET /applications/me`, `GET /applications/job/{job_id}`, `PUT /applications/{application_id}/status` |
| `/recommendations` | AI Recommendations | `GET /recommendations` |
| `/resume` | Resume | `POST /resume/upload` |

Interactive Swagger documentation is available at `http://localhost:8000/docs` when the backend server is running.

---

## Setup & Local Development

### Prerequisites
- **Python 3.11+**
- **PostgreSQL** (running locally with a database created, e.g. `rojgaar_ai`)
- **Node.js 18+** & **npm**
- **Expo Go** (for physical-device testing) or Android/iOS emulator

### 1. Backend Setup (`backend/`)

```bash
cd backend

# Create and activate a virtual environment
python -m venv venv
# Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# macOS / Linux:
# source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env
# Edit .env with your PostgreSQL DATABASE_URL and a strong SECRET_KEY

# Start the FastAPI server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

> **Note**: On first startup, `sentence-transformers` downloads the `all-MiniLM-L6-v2` model weights if not cached locally, and SQLAlchemy creates tables via `Base.metadata.create_all(bind=engine)`.

### 2. Mobile App Setup (`rojgaarai-mobile/`)

```bash
cd rojgaarai-mobile

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
```

Set `EXPO_PUBLIC_API_URL` in `rojgaarai-mobile/.env`:
- **Emulator / Local Web**: `EXPO_PUBLIC_API_URL=http://localhost:8000` (Android emulator may require `http://10.0.2.2:8000`)
- **Physical Device (same Wi-Fi / LAN)**: `EXPO_PUBLIC_API_URL=http://<YOUR_MACHINE_LAN_IP>:8000`

Start the Expo dev server:

```bash
npx expo start
```

---

## Security Notes

- Never commit `.env` files, database credentials, `SECRET_KEY` values, signing certificates (`*.jks`, `*.p8`, `*.p12`, `*.key`, `*.pem`), or uploaded user resumes (`backend/uploads/*`).
- All sensitive files are excluded via the root `.gitignore`.
