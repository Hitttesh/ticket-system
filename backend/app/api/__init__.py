# app/api/__init__.py
from fastapi import APIRouter
from .auth import router as auth_router
from .tickets import router as tickets_router

api_router = APIRouter()
api_router.include_router(auth_router)
api_router.include_router(tickets_router)
