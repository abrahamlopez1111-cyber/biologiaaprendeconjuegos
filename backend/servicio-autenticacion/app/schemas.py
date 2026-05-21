from pydantic import BaseModel


# ======================
# LOGIN GOOGLE
# ======================
class GoogleToken(BaseModel):

    token: str


# ======================
# ACTUALIZAR NOMBRE
# ======================
class NombreUpdate(BaseModel):

    nombre: str