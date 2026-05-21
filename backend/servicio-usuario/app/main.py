from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import (engine, wait_for_db)

# IMPORTANTE:
# importar modelos antes de create_all
from app.models import Base

from app.routes import usuario


app = FastAPI()


# ==========================
# ESPERAR POSTGRES
# ==========================
wait_for_db()


# ==========================
# CREAR TABLAS
# ==========================
Base.metadata.create_all(
    bind=engine
)


# ==========================
# CORS
# ==========================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==========================
# RUTAS
# ==========================
app.include_router(
    usuario.router
)