from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models import Usuario
from app.services.google_auth import verify_google_token
from app.auth import create_token
from app.schemas import (GoogleToken, NombreUpdate)


router = APIRouter()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/auth/google")
def login_google(data: GoogleToken, db: Session = Depends(get_db)):
    user_data = verify_google_token(data.token)

    if not user_data:
        raise HTTPException(status_code=401, detail="Token inválido")

    # 🔥 DATOS DE GOOGLE
    email = user_data["email"]
    nombre = user_data.get("name")
    google_id = user_data.get("sub")  # 🔥 CLAVE

    # 🔍 BUSCAR POR GOOGLE_ID (NO SOLO EMAIL)
    user = db.query(Usuario).filter(Usuario.google_id == google_id).first()

    # 🆕 SI NO EXISTE → CREAR
    if not user:
        user = Usuario(
            email=email,
            nombre=nombre,
            google_id=google_id
        )
        db.add(user)
        db.commit()
        db.refresh(user)

    # 🔐 TOKEN
    jwt_token = create_token({"sub": user.email})

    return {
        "access_token": jwt_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "email": user.email,
            "nombre": user.nombre
        }
    }
    
    
    
# ======================
# OBTENER USUARIO
# ======================
@router.get("/auth/usuarios/{usuario_id}")
def obtener_usuario(
    usuario_id: int,
    db: Session = Depends(get_db)
):

    usuario = db.query(
        Usuario
    ).filter(
        Usuario.id == usuario_id
    ).first()


    if not usuario:

        raise HTTPException(
            status_code=404,
            detail="Usuario no encontrado"
        )


    return usuario


# ======================
# ACTUALIZAR NOMBRE
# ======================
@router.put("/auth/usuarios/{usuario_id}")
def actualizar_nombre(
    usuario_id: int,
    data: NombreUpdate,
    db: Session = Depends(get_db)
):

    usuario = db.query(
        Usuario
    ).filter(
        Usuario.id == usuario_id
    ).first()


    if not usuario:

        raise HTTPException(
            status_code=404,
            detail="Usuario no encontrado"
        )


    usuario.nombre = data.nombre

    db.commit()

    db.refresh(usuario)


    return usuario