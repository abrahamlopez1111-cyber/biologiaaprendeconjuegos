from pydantic import BaseModel
from typing import List, Dict

class Ejercicio(BaseModel):
    id: int
    tema_id: int
    tipo: str
    orden: int
    titulo: str
    contenido: str
    pregunta: str
    opciones: List[Dict]

    class Config:
        orm_mode = True

class Tema(BaseModel):
    id: int
    nombre: str
    ejercicios: list[Ejercicio]