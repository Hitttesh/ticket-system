from datetime import datetime, timedelta, timezone
import logging

from sqlalchemy.orm import Session

from app.db.session import SessionLocal
from app.models.ticket import Ticket, TicketStatus
from app.models.user import User
from app.core.email import send_ticket_reply_email

logger = logging.getLogger(__name__)


def auto_close_resolved_tickets():
    """
    Close tickets that were RESOLVED more than 24 hours ago.
    """
    db: Session = SessionLocal()
    try:
        cutoff_time = datetime.now(timezone.utc) - timedelta(days=1)

        tickets = (
            db.query(Ticket)
            .filter(
                Ticket.status == TicketStatus.RESOLVED,
                Ticket.resolved_at <= cutoff_time,
            )
            .all()
        )

        if not tickets:
            return

        for ticket in tickets:
            ticket.status = TicketStatus.CLOSED
            ticket.closed_at = datetime.now(timezone.utc)

            owner = db.query(User).filter(User.id == ticket.user_id).first()
            if owner and owner.email:
                send_ticket_reply_email(
                    owner,
                    ticket,
                    "Your ticket was automatically closed after 24 hours."
                )

        db.commit()

    except Exception:
        logger.exception("Auto-close job failed")
        db.rollback()
    finally:
        db.close()
