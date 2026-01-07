#backend/app/api/tickets.py
from fastapi import APIRouter, Depends, BackgroundTasks, HTTPException
from typing import List
from uuid import UUID
from sqlalchemy.orm import Session

from app.core.dependencies import get_db, get_current_user, require_agent_or_admin
from app.models.user import User
from app.models.ticket import Ticket
from app.schemas.ticket import TicketCreate, TicketOut, TicketUpdateStatus
from app.services.ticket_service import (
    create_ticket_or_append_message,
    update_ticket_status,
)

router = APIRouter(prefix="/tickets", tags=["tickets"])


# =====================================================
# ADMIN ENDPOINTS (STATIC PATHS FIRST)
# =====================================================
@router.get("/admin", response_model=List[TicketOut])
def list_all_tickets_admin(
    db: Session = Depends(get_db),
    current_user: User = Depends(require_agent_or_admin),
):
    return db.query(Ticket).order_by(Ticket.created_at.desc()).all()


@router.patch("/admin/{ticket_id}/status", response_model=TicketOut)
def admin_update_ticket_status(
    ticket_id: UUID,
    status_in: TicketUpdateStatus,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_agent_or_admin),
):
    return update_ticket_status(db, ticket_id, status_in, current_user, background_tasks)


# =====================================================
# USER ENDPOINTS
# =====================================================
@router.post("/", response_model=TicketOut)
def create_ticket(
    ticket_in: TicketCreate,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_ticket_or_append_message(
        db=db,
        user=current_user,
        ticket_in=ticket_in,
        background_tasks=background_tasks,
    )


@router.get("/", response_model=List[TicketOut])
def list_my_tickets(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return (
        db.query(Ticket)
        .filter(Ticket.user_id == current_user.id)
        .order_by(Ticket.created_at.desc())
        .all()
    )


@router.get("/{ticket_id}", response_model=TicketOut)
def get_ticket(
    ticket_id: UUID,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()

    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    if current_user.role == "user" and ticket.user_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not allowed")

    return ticket
