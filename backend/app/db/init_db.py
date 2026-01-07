# app/db/init_db.py
from app.db.base import Base
from app.models import user, ticket  # noqa: F401

# We don't actually use these names; importing is enough so SQLAlchemy
# knows about all models and registers their tables on Base.metadata.

def init_db(engine):
    Base.metadata.create_all(bind=engine)
