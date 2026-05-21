from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Progreso

router = APIRouter()

# 🔥 GUARDAR PROGRESO
@router.post("/progreso")
def guardar_progreso(data: dict, db: Session = Depends(get_db)):

    existente = db.query(Progreso).filter(
        Progreso.usuario_id == data["usuario_id"],
        Progreso.tema_id == data["tema_id"],
        Progreso.tipo == data["tipo"]
    ).first()

    if existente:
        return {"msg": "Ya existe"}

    nuevo = Progreso(
        usuario_id=data["usuario_id"],
        tema_id=data["tema_id"],
        tipo=data["tipo"],
        completado=True
    )

    db.add(nuevo)
    db.commit()
    db.refresh(nuevo)

    return nuevo


# 🔥 OBTENER PROGRESO
@router.get("/progreso/{usuario_id}")
def obtener_progreso(usuario_id: int, db: Session = Depends(get_db)):
    return db.query(Progreso).filter(
        Progreso.usuario_id == usuario_id
    ).all()