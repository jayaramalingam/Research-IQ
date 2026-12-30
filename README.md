# ResearchIQ

Full-stack research intelligence platform combining a **React + TypeScript + Vite** frontend with a **FastAPI + SQLAlchemy** backend for scholarly paper discovery, structured paper analysis, cross-paper AI synthesis, and research mapping.

## Features

- **Project Workspace & Dashboard:** Organize research questions into projects with paper counts, analysis coverage, insight summaries, and relationship metrics.
- **Scholarly Search & Ingestion:** Search papers via Semantic Scholar and attach or import papers directly into a project.
- **Structured Paper Analysis:** Generate and inspect AI-extracted summaries, problems, methodologies, datasets, results, limitations, contributions, and future work per paper.
- **Cross-Paper AI Synthesis:** Analyze a project's paper collection to extract similarities, differences, trends, research gaps, innovations, contradictions, opportunities, and future scope.
- **Interactive Research Map & Comparison:** Visualize paper relationship graphs, compare papers side by side, inspect evidence threads, and review literature.
- **Report Generation:** Create, list, and retrieve structured project research reports.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Recharts, Motion, Lucide React
- **Backend:** FastAPI, Uvicorn, SQLAlchemy 2, Alembic, Pydantic, httpx, python-dotenv
- **Database:** PostgreSQL (`psycopg`) or SQLite (for local development)
- **External Integrations:** OpenRouter (AI paper analysis & synthesis) and Semantic Scholar (scholarly paper search)

## Repository Structure

```text
Research-IQ/
├── backend/
│   ├── alembic/                  # Database migrations
│   ├── app/
│   │   ├── api/routes/           # FastAPI route modules (/api/*)
│   │   ├── core/                 # Environment & app configuration
│   │   ├── database/             # SQLAlchemy base & session setup
│   │   ├── models/               # ORM models
│   │   ├── schemas/              # Pydantic request/response schemas
│   │   ├── services/             # AI & Semantic Scholar services
│   │   └── main.py               # FastAPI app entrypoint
│   ├── tests/                    # Backend pytest suite
│   ├── .env.example              # Backend environment template
│   └── requirements.txt          # Python dependencies
├── src/
│   ├── components/               # Layout shell, modals, and shared UI
│   ├── data/                     # Demo dataset
│   ├── screens/                  # Application screens
│   ├── services/api.ts           # Backend API client (http://127.0.0.1:8000/api)
│   ├── App.tsx                   # Main app routing & state
│   └── types.ts                  # TypeScript types
├── package.json                  # Frontend scripts & dependencies
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- **Node.js** (for the React/Vite frontend)
- **Python 3.10+** (for the FastAPI backend)
- **PostgreSQL** (recommended) or **SQLite** for local runs

### 1. Backend Setup

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
```

Edit `backend/.env` and configure your environment variables:

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL (`postgresql+psycopg://...`) or SQLite (`sqlite:///./researchiq.db`) connection string |
| `BACKEND_HOST` / `BACKEND_PORT` | Host and port for the API server (defaults: `127.0.0.1:8000`) |
| `FRONTEND_URL` | Frontend origin for CORS |
| `OPENROUTER_API_KEY` | OpenRouter API key for AI paper analysis and synthesis |
| `OPENROUTER_MODEL` | Model identifier for OpenRouter requests |
| `SEMANTIC_SCHOLAR_API_KEY` | Optional Semantic Scholar API key for higher rate limits |

Run database migrations (when using PostgreSQL/Alembic):

```powershell
alembic upgrade head
```

Start the FastAPI server:

```powershell
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Interactive API documentation is available at `http://127.0.0.1:8000/docs`, and a health check is at `http://127.0.0.1:8000/health`.

### 2. Frontend Setup

From the repository root:

```powershell
npm install
npm run dev
```

The frontend runs on `http://localhost:3000` and connects to the backend at `http://127.0.0.1:8000/api`.

### Available Frontend Scripts

- `npm run dev` — Start the Vite development server on port `3000`
- `npm run build` — Build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run TypeScript type checking (`tsc --noEmit`)

### Running Backend Tests

From `backend/`:

```powershell
pytest
```

## API Overview

All API endpoints are mounted under `/api`:

- `/api/projects` — Create, list, fetch projects, attach papers, and seed demo data
- `/api/projects/{project_id}/search` — Search scholarly papers and add/attach results to a project
- `/api/papers` & `/api/papers/{paper_id}/analysis` — Manage papers and AI paper analyses
- `/api/projects/{project_id}/analyze-collection` & `/api/projects/{project_id}/ai-synthesis` — Run batch analysis and cross-paper AI synthesis
- `/api/projects/{project_id}/insights` — Create and list project insights
- `/api/projects/{project_id}/research-map` — Retrieve graph nodes, edges, and stats
- `/api/projects/{project_id}/evidence` & `/api/papers/{paper_id}/sources` — Evidence threads and paper sources
- `/api/projects/{project_id}/dashboard` — Aggregated project and global dashboard metrics
- `/api/projects/{project_id}/reports` & `/api/reports/{report_id}` — Generate and retrieve project reports

## License

Licensed under the [MIT License](LICENSE).
