from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy.sql import func

from app.database import SessionLocal
from app.models import Tema, Ejercicio

router = APIRouter()


# ==========================
# CONEXIÓN DB
# ==========================
def get_db():

    db = SessionLocal()

    try:

        yield db

    finally:

        db.close()


# ==========================
# OBTENER TEMAS
# ==========================
@router.get("/temas")
def obtener_temas(
    db: Session = Depends(get_db)
):

    temas = db.query(Tema)\
        .order_by(Tema.orden)\
        .all()

    resultado = []

    for tema in temas:

        resultado.append({

            "id": tema.id,

            "nombre": tema.titulo,

            "descripcion":
                tema.descripcion,

            # 🔥 NUEVO CAMPO
            "imagen":
                tema.imagen,

            # 🔥 SECUENCIA BIOAPP
            "ejercicios": [

                {
                    "id": tema.id,
                    "nombre": "Teoría",
                    "tipo": "teoria"
                },

                {
                    "id": tema.id,
                    "nombre": "Discusión",
                    "tipo": "discusion"
                },

                {
                    "id": tema.id,
                    "nombre": "Video",
                    "tipo": "video"
                }

            ]

        })

    return resultado


# ==========================
# OBTENER EJERCICIOS
# ==========================
@router.get("/ejercicios/{tema_id}")
def obtener_ejercicios(

    tema_id: int,

    tipo: str = Query(
        default="teoria"
    ),

    db: Session = Depends(get_db)

):

    query = db.query(Ejercicio)\
        .filter(
            Ejercicio.tema_id == tema_id
        )\
        .filter(
            Ejercicio.tipo == tipo
        )


    # ==========================
    # TEORÍA
    # Aleatorio + solo 4
    # ==========================
    if tipo == "teoria":

        ejercicios = query\
            .order_by(
                func.random()
            )\
            .limit(4)\
            .all()


    # ==========================
    # DISCUSIÓN / VIDEO
    # Orden normal
    # ==========================
    else:

        ejercicios = query\
            .order_by(
                Ejercicio.orden
            )\
            .all()


    return [

        {

            "id":
                e.id,

            "tema_id":
                e.tema_id,

            "tipo":
                e.tipo,

            "titulo":
                e.titulo,

            "contenido":
                e.contenido,

            "pregunta":
                e.pregunta,

            "opciones":
                e.opciones

        }

        for e in ejercicios

    ]