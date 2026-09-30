from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.models.paper import Paper
from app.models.paper_analysis import PaperAnalysis
from app.schemas.paper_analysis import (
    PaperAnalysisCreate,
    PaperAnalysisResponse,
    PaperAnalysisUpdate,
)


router = APIRouter(prefix="/papers", tags=["paper-analysis"])


@router.post(
    "/{paper_id}/analysis",
    response_model=PaperAnalysisResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_paper_analysis(
    paper_id: UUID,
    payload: PaperAnalysisCreate,
    db: Session = Depends(get_db),
):
    paper = db.get(Paper, paper_id)

    if paper is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Paper not found",
        )

    existing = db.scalar(
        select(PaperAnalysis).where(PaperAnalysis.paper_id == paper_id)
    )

    if existing is not None:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Paper analysis already exists",
        )

    analysis = PaperAnalysis(
        paper_id=paper_id,
        **payload.model_dump(),
    )

    db.add(analysis)
    db.commit()
    db.refresh(analysis)

    return analysis


@router.get(
    "/{paper_id}/analysis",
    response_model=PaperAnalysisResponse,
)
def get_paper_analysis(
    paper_id: UUID,
    db: Session = Depends(get_db),
):
    paper = db.get(Paper, paper_id)

    if paper is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Paper not found",
        )

    analysis = db.scalar(
        select(PaperAnalysis).where(PaperAnalysis.paper_id == paper_id)
    )

    if analysis is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Paper analysis not found",
        )

    return analysis


@router.put(
    "/{paper_id}/analysis",
    response_model=PaperAnalysisResponse,
)
def update_paper_analysis(
    paper_id: UUID,
    payload: PaperAnalysisUpdate,
    db: Session = Depends(get_db),
):
    paper = db.get(Paper, paper_id)

    if paper is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Paper not found",
        )

    analysis = db.scalar(
        select(PaperAnalysis).where(PaperAnalysis.paper_id == paper_id)
    )

    if analysis is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Paper analysis not found",
        )

    update_data = payload.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(analysis, field, value)

    db.commit()
    db.refresh(analysis)

    return analysis
