from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import auth
from app.database import engine, wait_for_db
from app.models import Base



wait_for_db()

Base.metadata.create_all(bind=engine)

app = FastAPI()

# 🔥 CORS (CLAVE)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)