from fastapi import APIRouter
from app.api.routes import projects, papers, research_map

api_router = APIRouter()

api_router.include_router(projects.router)
api_router.include_router(papers.router)
api_router.include_router(research_map.router)
