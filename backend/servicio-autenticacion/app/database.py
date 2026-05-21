import os
import time
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# =========================
# 🔥 VARIABLES DE ENTORNO
# =========================
DB_HOST = os.getenv("DB_HOST", "db_auth")
DB_PORT = os.getenv("DB_PORT", "5432")
DB_NAME = os.getenv("DB_NAME", "auth_db")
DB_USER = os.getenv("DB_USER", "postgres")
DB_PASSWORD = os.getenv("DB_PASSWORD", "123456")

# =========================
# 🔗 URL DE CONEXIÓN
# =========================
DATABASE_URL = f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

# =========================
# ⚙️ ENGINE
# =========================
engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True  # 🔥 evita errores de conexión caída
)

# =========================
# 📦 SESIONES
# =========================
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

# =========================
# 🧬 BASE
# =========================
Base = declarative_base()

# =========================
# ⏳ ESPERAR DB
# =========================
def wait_for_db():
    for i in range(10):
        try:
            conn = engine.connect()
            conn.close()
            print("✅ DB auth lista")
            return
        except Exception:
            print("⏳ Esperando DB auth...")
            time.sleep(3)

    raise Exception("❌ No conecta DB auth")

# =========================
# 🔄 DEPENDENCIA FASTAPI
# =========================
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()