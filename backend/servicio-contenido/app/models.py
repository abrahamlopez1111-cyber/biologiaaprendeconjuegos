from sqlalchemy import (
    Column,
    Integer,
    String,
    ForeignKey,
    JSON,
    Text
)

from sqlalchemy.orm import (
    relationship
)

from app.database import Base


# ==========================
# TEMAS
# ==========================
class Tema(Base):

    __tablename__ = "temas"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    titulo = Column(
        String
    )

    descripcion = Column(
        Text
    )

    orden = Column(
        Integer
    )

    # 🔥 NUEVO CAMPO
    imagen = Column(
        String
    )

    ejercicios = relationship(
        "Ejercicio",
        back_populates="tema"
    )


# ==========================
# EJERCICIOS
# ==========================
class Ejercicio(Base):

    __tablename__ = "ejercicios"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    tema_id = Column(
        Integer,
        ForeignKey("temas.id")
    )

    tipo = Column(
        String
    )

    orden = Column(
        Integer
    )

    titulo = Column(
        String
    )

    contenido = Column(
        Text
    )

    pregunta = Column(
        Text
    )

    opciones = Column(
        JSON
    )

    tema = relationship(
        "Tema",
        back_populates="ejercicios"
    )