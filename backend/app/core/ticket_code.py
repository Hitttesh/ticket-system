#backend/app/core/ticket_code.py
import secrets
import string

ALPHABET = string.ascii_uppercase + string.digits  # A-Z0-9

def generate_ticket_code(length: int = 10) -> str:
    """
    Generates a random 10-character ticket code.
    Example: TKT9F3A2C8
    """
    random_part = "".join(secrets.choice(ALPHABET) for _ in range(length - 3))
    return f"TKT{random_part}"
