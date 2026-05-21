from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import Video, VideoPregunta

router = APIRouter()


# =========================
# DB
# =========================
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# =========================
# OBTENER VIDEO + PREGUNTAS
# =========================
@router.get("/videos/{tema_id}")
def obtener_video(tema_id: int, db: Session = Depends(get_db)):

    video = db.query(Video).filter(
        Video.tema_id == tema_id
    ).first()

    if not video:
        raise HTTPException(
            status_code=404,
            detail="Video no encontrado"
        )

    preguntas = db.query(VideoPregunta).filter(
        VideoPregunta.video_id == video.id
    ).order_by(
        VideoPregunta.orden
    ).all()

    resultado_preguntas = []

    for p in preguntas:
        resultado_preguntas.append({
            "id": p.id,
            "pregunta": p.pregunta,
            "opciones": p.opciones
        })

    return {
        "video": {
            "id": video.id,
            "titulo": video.titulo,
            "youtube_url": video.youtube_url
        },
        "preguntas": resultado_preguntas
    }