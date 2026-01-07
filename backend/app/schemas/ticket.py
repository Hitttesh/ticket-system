from typing import Optional, List, Dict, Any
from uuid import UUID
from datetime import datetime
from pydantic import BaseModel, Field
from app.models.ticket import TicketStatus


# -------------------------------------------------
# User creates a ticket
# -------------------------------------------------
class TicketCreate(BaseModel):
    title: str
    message: str


# -------------------------------------------------
# Admin updates ticket status
# -------------------------------------------------
class TicketUpdateStatus(BaseModel):
    status: TicketStatus
    response_message: Optional[str] = None


# -------------------------------------------------
# Ticket output (JSON-based messages)
# -------------------------------------------------
class TicketOut(BaseModel):
    id: UUID
    user_id: UUID
    title: str
    status: TicketStatus
    ticket_code: str

    # ✅ FIX: default empty list for old tickets
    messages: List[Dict[str, Any]] = Field(default_factory=list)

    created_at: datetime
    updated_at: Optional[datetime]
    resolved_at: Optional[datetime]
    closed_at: Optional[datetime]

    class Config:
        # ✅ Pydantic v2 compatible
        from_attributes = True
