from sqlalchemy.orm import Session
from sqlalchemy.orm.attributes import flag_modified
from fastapi import HTTPException, BackgroundTasks
from datetime import datetime, timezone

from app.models.ticket import Ticket, TicketStatus
from app.models.user import User
from app.schemas.ticket import TicketCreate, TicketUpdateStatus
from app.core.email import (
    send_ticket_created_email,
    send_ticket_reply_email,
)
from app.core.ticket_code import generate_ticket_code


# --------------------------------------------------
# Generate UNIQUE ticket code (DB-safe)
# --------------------------------------------------
def generate_unique_ticket_code(db: Session) -> str:
    while True:
        code = generate_ticket_code()
        exists = (
            db.query(Ticket.id)
            .filter(Ticket.ticket_code == code)
            .first()
        )
        if not exists:
            return code


# --------------------------------------------------
# CREATE TICKET OR APPEND MESSAGE
# --------------------------------------------------
def create_ticket_or_append_message(
    db: Session,
    user: User,
    ticket_in: TicketCreate,
    background_tasks: BackgroundTasks,
):
    now = datetime.now(timezone.utc)

    # ✅ ACTIVE ticket = OPEN or RESOLVED
    ticket = (
        db.query(Ticket)
        .filter(
            Ticket.user_id == user.id,
            Ticket.status.in_([TicketStatus.OPEN, TicketStatus.RESOLVED]),
        )
        .order_by(Ticket.created_at.desc())
        .first()
    )

    message = {
        "author": "user",
        "author_id": str(user.id),
        "message": ticket_in.message,
        "created_at": now.isoformat(),
    }

    # -------------------------------
    # APPEND TO EXISTING ACTIVE TICKET
    # -------------------------------
    if ticket:
        ticket.messages.append(message)

        # 🔥 REQUIRED for JSON mutation
        flag_modified(ticket, "messages")

        db.commit()

        background_tasks.add_task(
            send_ticket_reply_email,
            user,
            ticket,
            message,
        )
        return ticket

    # -------------------------------
    # CREATE NEW TICKET (ONLY IF ALL CLOSED)
    # -------------------------------
    ticket = Ticket(
        user_id=user.id,
        title=ticket_in.title,
        ticket_code=generate_unique_ticket_code(db),
        status=TicketStatus.OPEN,
        messages=[message],
    )

    db.add(ticket)
    db.commit()

    background_tasks.add_task(
        send_ticket_created_email,
        user,
        ticket,
    )

    return ticket


# --------------------------------------------------
# ADMIN: UPDATE STATUS + OPTIONAL REPLY
# --------------------------------------------------
def update_ticket_status(
    db: Session,
    ticket_id,
    status_in: TicketUpdateStatus,
    current_user: User,
    background_tasks: BackgroundTasks,
):
    ticket = db.query(Ticket).filter(Ticket.id == ticket_id).first()

    if not ticket:
        raise HTTPException(status_code=404, detail="Ticket not found")

    if ticket.status == TicketStatus.CLOSED:
        raise HTTPException(
            status_code=403,
            detail="Closed tickets cannot be modified",
        )

    ticket.status = status_in.status

    if status_in.response_message:
        ticket.messages.append({
            "author": "admin",
            "author_id": str(current_user.id),
            "message": status_in.response_message,
            "created_at": datetime.now(timezone.utc).isoformat(),
        })

        # 🔥 REQUIRED for JSON mutation
        flag_modified(ticket, "messages")

        ticket_owner = (
            db.query(User)
            .filter(User.id == ticket.user_id)
            .first()
        )

        if ticket_owner and ticket_owner.email:
            background_tasks.add_task(
                send_ticket_reply_email,
                ticket_owner,
                ticket,
                status_in.response_message,
            )

    db.commit()
    return ticket
