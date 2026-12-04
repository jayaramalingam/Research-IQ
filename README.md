# 🔬 ResearchIQ – AI Research Intelligence Platform

**ResearchIQ** is a full-stack AI-powered research intelligence platform designed to simplify academic research. It helps researchers discover scholarly papers, extract structured insights, analyze multiple research papers, identify research gaps, and visualize relationships between studies using AI-powered analysis.

Built with React, TypeScript, FastAPI, and SQLAlchemy, ResearchIQ combines modern web technologies with AI integrations to make literature review and research analysis more efficient.

## ✨ Features

- **Project Workspace & Dashboard** – Organize research questions into projects and track paper counts, analysis coverage, insights, and research relationships.

- **Scholarly Paper Search** – Discover academic papers using Semantic Scholar and import relevant papers directly into research projects.

- **AI Paper Analysis** – Automatically extract structured information, including summaries, research problems, methodologies, datasets, results, limitations, contributions, and future work.

- **Cross-Paper AI Synthesis** – Analyze multiple papers together to identify similarities, differences, trends, research gaps, innovations, contradictions, and future opportunities.

- **Interactive Research Map** – Visualize relationships between scholarly papers through interactive research graphs.

- **Paper Comparison** – Compare research papers side by side and explore their methodologies, findings, and contributions.

- **Evidence & Literature Review** – Inspect evidence threads, paper sources, and research connections.

- **Research Report Generation** – Generate, manage, and retrieve structured research reports for individual projects.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React 19, TypeScript |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Animations | Motion |
| Icons | Lucide React |
| Backend | Python, FastAPI |
| API Server | Uvicorn |
| ORM | SQLAlchemy 2 |
| Database Migrations | Alembic |
| Validation | Pydantic |
| HTTP Client | httpx |
| Database | PostgreSQL / SQLite |
| AI Integration | OpenRouter |
| Research API | Semantic Scholar |

## 🚀 Getting Started

### Prerequisites

Make sure the following tools are installed:

- Node.js
- npm
- Python 3.10+
- PostgreSQL (recommended) or SQLite
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/jayaramalingam/Research-IQ.git
```

Navigate to the project directory:

```bash
cd Research-IQ
```

## ⚙️ Backend Setup

**1. Navigate to the backend directory**

```powershell
cd backend
```

**2. Create a Python virtual environment**

```powershell
python -m venv .venv
```

**3. Activate the virtual environment**

```powershell
.\.venv\Scripts\Activate.ps1
```

**4. Install dependencies**

```powershell
pip install -r requirements.txt
```

**5. Configure environment variables**

```powershell
copy .env.example .env
```

Open `backend/.env` and configure the following variables:

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL or SQLite database connection |
| `BACKEND_HOST` | Backend server host |
| `BACKEND_PORT` | Backend server port |
| `FRONTEND_URL` | Frontend URL for CORS |
| `OPENROUTER_API_KEY` | API key for AI analysis |
| `OPENROUTER_MODEL` | OpenRouter model identifier |
| `SEMANTIC_SCHOLAR_API_KEY` | Optional API key for Semantic Scholar |

**6. Run database migrations**

```powershell
alembic upgrade head
```

**7. Start the FastAPI server**

```powershell
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend API:

```text
http://127.0.0.1:8000
```

Interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

Health check:

```text
http://127.0.0.1:8000/health
```

## 💻 Frontend Setup

Open a new terminal from the project root.

**1. Install dependencies**

```bash
npm install
```

**2. Start the development server**

```bash
npm run dev
```

Frontend application:

```text
http://localhost:3000
```

The frontend communicates with the FastAPI backend through:

```text
http://127.0.0.1:8000/api
```

## 📜 Available Scripts

### Frontend

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production application |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run TypeScript type checking |

### Backend

| Command | Description |
|---|---|
| `pytest` | Run backend tests |
| `alembic upgrade head` | Apply database migrations |
| `python -m uvicorn app.main:app --reload` | Start the FastAPI development server |

## 📂 Project Structure

```text
Research-IQ/
│
├── backend/
│   ├── alembic/                  # Database migrations
│   │
│   ├── app/
│   │   ├── api/
│   │   │   └── routes/           # FastAPI API endpoints
│   │   │
│   │   ├── core/                 # Application configuration
│   │   ├── database/             # Database connection and sessions
│   │   ├── models/               # SQLAlchemy ORM models
│   │   ├── schemas/              # Pydantic schemas
│   │   ├── services/             # AI and research services
│   │   └── main.py               # FastAPI entry point
│   │
│   ├── tests/                    # Backend test suite
│   ├── .env.example              # Environment template
│   └── requirements.txt          # Python dependencies
│
├── src/
│   ├── components/               # Reusable UI components
│   ├── data/                     # Demo datasets
│   ├── screens/                  # Application screens
│   ├── services/
│   │   └── api.ts                # Backend API client
│   ├── App.tsx                   # Main application
│   └── types.ts                  # TypeScript definitions
│
├── package.json                  # Frontend dependencies
├── tsconfig.json                 # TypeScript configuration
├── vite.config.ts                # Vite configuration
└── README.md                     # Project documentation
```

## 🔗 API Overview

All backend API endpoints are mounted under `/api`.

| Endpoint | Description |
|---|---|
| `/api/projects` | Create and manage research projects |
| `/api/projects/{project_id}/search` | Search scholarly papers |
| `/api/papers` | Manage research papers |
| `/api/papers/{paper_id}/analysis` | Retrieve AI paper analysis |
| `/api/projects/{project_id}/analyze-collection` | Analyze a collection of papers |
| `/api/projects/{project_id}/ai-synthesis` | Generate cross-paper AI synthesis |
| `/api/projects/{project_id}/insights` | Manage research insights |
| `/api/projects/{project_id}/research-map` | Retrieve research relationship graphs |
| `/api/projects/{project_id}/evidence` | Retrieve evidence threads |
| `/api/projects/{project_id}/dashboard` | Retrieve dashboard metrics |
| `/api/projects/{project_id}/reports` | Generate research reports |
| `/api/reports/{report_id}` | Retrieve generated reports |

## 🎯 Project Objectives

- Simplify academic paper discovery and literature review.
- Automate structured research paper analysis.
- Identify research gaps and emerging trends.
- Compare findings across multiple scholarly papers.
- Visualize relationships between research studies.
- Generate organized research reports using AI.
- Demonstrate full-stack development and AI integration.

## 🔮 Future Enhancements

- Export research reports in PDF and DOCX formats.
- Advanced citation and reference management.
- Improved research recommendation algorithms.
- Support for additional scholarly databases.
- Enhanced collaborative research workspaces.

## 👨‍💻 Developer

**Jaya Ramalingam K**

- GitHub: [@jayaramalingam](https://github.com/jayaramalingam)
- LinkedIn: [jayaramalingam](https://www.linkedin.com/in/jayaramalingam/)

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

**ResearchIQ – Discover Research. Connect Ideas. Generate Insights.**
