from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine, wait_for_db
from app.models import Base
from app.routes import contenido  # ajusta si tu router tiene otro nombre

app = FastAPI()

# Esperar que PostgreSQL esté listo
wait_for_db()

# 🔥 CREAR TABLAS AUTOMÁTICAMENTE
Base.metadata.create_all(bind=engine)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Rutas
app.include_router(contenido.router)