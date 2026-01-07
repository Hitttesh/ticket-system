import smtplib
from email.message import EmailMessage
from typing import Optional, Dict, Any

from app.core.config import get_settings
from app.models.user import User
from app.models.ticket import Ticket

settings = get_settings()


# -------------------------------------------------------------
# Low-level SMTP sender
# -------------------------------------------------------------
def _send_email(to_email: str, subject: str, body: str) -> None:
    msg = EmailMessage()
    msg["From"] = f"{settings.EMAIL_FROM_NAME} <{settings.EMAIL_FROM}>"
    msg["To"] = to_email
    msg["Subject"] = subject
    msg.set_content(body)

    with smtplib.SMTP(settings.SMTP_HOST, settings.SMTP_PORT) as server:
        if settings.SMTP_TLS:
            server.starttls()
        if settings.SMTP_USER and settings.SMTP_PASSWORD:
            server.login(settings.SMTP_USER, settings.SMTP_PASSWORD)
        server.send_message(msg)


# -------------------------------------------------------------
# Helpers
# -------------------------------------------------------------
def _ticket_code(ticket: Ticket) -> str:
    return ticket.ticket_code


def _status_text(ticket: Ticket) -> str:
    raw = ticket.status
    if hasattr(raw, "value"):
        return raw.value.capitalize()
    return str(raw).capitalize()


# -------------------------------------------------------------
# Email: Ticket Created
# -------------------------------------------------------------
def send_ticket_created_email(user: User, ticket: Ticket) -> None:
    subject = f"[{_ticket_code(ticket)}] We received your support request"

    body = f"""Hi {user.name},

Your support request has been created successfully.

Ticket ID : {_ticket_code(ticket)}
Title     : {ticket.title}
Status    : {_status_text(ticket)}

Our support team will get back to you shortly.

Thanks,
{settings.EMAIL_FROM_NAME}
"""
    _send_email(user.email, subject, body)


# -------------------------------------------------------------
# Email: Ticket Reply (JSON-based)
# -------------------------------------------------------------
def send_ticket_reply_email(
    user: User,
    ticket: Ticket,
    message: Optional[Dict[str, Any]],
) -> None:
    subject = f"[{_ticket_code(ticket)}] New reply on your ticket"

    reply_text = (
        message.get("message")
        if isinstance(message, dict)
        else "A new update has been added to your ticket."
    )

    body = f"""Hi {user.name},

You have received a new reply on your support ticket.

Ticket ID : {_ticket_code(ticket)}
Title     : {ticket.title}
Status    : {_status_text(ticket)}

Message:
{reply_text}

You can reply anytime from your support portal.

Thanks,
{settings.EMAIL_FROM_NAME}
"""
    _send_email(user.email, subject, body)


# -------------------------------------------------------------
# Email: Ticket Resolved
# -------------------------------------------------------------
def send_ticket_resolved_email(
    user: User,
    ticket: Ticket,
    resolution_message: Optional[str],
) -> None:
    subject = f"[{_ticket_code(ticket)}] Your ticket has been resolved"

    body = f"""Hi {user.name},

Your support ticket has been marked as {_status_text(ticket).upper()}.

Ticket ID : {_ticket_code(ticket)}
Title     : {ticket.title}

Resolution:
{resolution_message or "No additional details were provided."}

If the issue still persists, you may reply or open a new ticket.

Regards,
{settings.EMAIL_FROM_NAME}
"""
    _send_email(user.email, subject, body)
