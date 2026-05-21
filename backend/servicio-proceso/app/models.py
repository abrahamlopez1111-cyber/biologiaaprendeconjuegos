from sqlalchemy import Column, Integer, Boolean, String
from app.database import Base


class Progreso(Base):
    __tablename__ = "progreso"

    id = Column(Integer, primary_key=True, index=True)
    usuario_id = Column(Integer, nullable=False)

    tema_id = Column(Integer, nullable=False)
    tipo = Column(String(50), nullable=False)

    completado = Column(Boolean, default=True)