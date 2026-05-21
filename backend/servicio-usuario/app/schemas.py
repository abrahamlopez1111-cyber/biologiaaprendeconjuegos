from pydantic import BaseModel


# ======================
# CREAR PERFIL
# ======================
class UsuarioCreate(BaseModel):

    usuario_id: int

    avatar: str


# ======================
# ACTUALIZAR PERFIL
# ======================
class UsuarioUpdate(BaseModel):

    avatar: str


# ======================
# RESPUESTA
# ======================
class UsuarioResponse(BaseModel):

    id: int

    usuario_id: int

    avatar: str

    nivel: int

    xp: int


    class Config:

        from_attributes = True