# app/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.scheduler import start_scheduler
from app.api import api_router
from app.db.session import engine
from app.db.init_db import init_db


app = FastAPI(title="Ticket System API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],      # adjust in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def startup_event():
    start_scheduler()

app.include_router(api_router)
