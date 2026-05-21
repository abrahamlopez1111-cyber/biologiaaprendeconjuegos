from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import Usuario
from app.schemas import UsuarioCreate, UsuarioUpdate

router = APIRouter()


# ======================
# DB
# ======================
def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


# ======================
# CREAR PERFIL
# ======================
@router.post("/usuarios")
def crear_usuario(
    data: UsuarioCreate,
    db: Session = Depends(get_db)
):

    usuario = db.query(
        Usuario
    ).filter(
        Usuario.usuario_id == data.usuario_id
    ).first()


    if usuario:

        return usuario


    nuevo = Usuario(

        usuario_id=data.usuario_id,

        avatar=data.avatar

    )

    db.add(nuevo)

    db.commit()

    db.refresh(nuevo)

    return nuevo


# ======================
# OBTENER PERFIL
# ======================
@router.get("/usuarios/{usuario_id}")
def obtener_usuario(
    usuario_id: int,
    db: Session = Depends(get_db)
):

    usuario = db.query(
        Usuario
    ).filter(
        Usuario.usuario_id == usuario_id
    ).first()


    if not usuario:

        raise HTTPException(
            status_code=404,
            detail="Perfil no encontrado"
        )

    return usuario


# ======================
# ACTUALIZAR PERFIL
# ======================
@router.put("/usuarios/{usuario_id}")
def actualizar_usuario(
    usuario_id: int,
    data: UsuarioUpdate,
    db: Session = Depends(get_db)
):

    usuario = db.query(
        Usuario
    ).filter(
        Usuario.usuario_id == usuario_id
    ).first()


    # Si no existe → crear perfil
    if not usuario:

        usuario = Usuario(

            usuario_id=usuario_id,

            avatar=data.avatar

        )

        db.add(usuario)

    else:

        usuario.avatar = data.avatar


    db.commit()

    db.refresh(usuario)

    return usuario