from fastapi import APIRouter, Query
import httpx

router = APIRouter()

# URLs internas Docker
# 🔥 Se usa el nombre del SERVICE de docker-compose
SERVICIOS = {
    "auth": "http://auth-service:8000",
    "contenido": "http://contenido-service:8000",
    "proceso": "http://proceso-service:8000",
    "multimedia": "http://multimedia-service:8000",
    "usuario": "http://usuario-service:8000"
}


# ======================
# AUTH
# ======================
@router.post("/auth/google")
async def login_google(data: dict):

    async with httpx.AsyncClient() as client:

        res = await client.post(
            f"{SERVICIOS['auth']}/auth/google",
            json=data
        )

    return res.json()


# ======================
# AUTH - USUARIOS
# ======================
@router.get("/auth/usuarios/{usuario_id}")
async def obtener_usuario_auth(
    usuario_id: int
):

    async with httpx.AsyncClient() as client:

        response = await client.get(
            f"{SERVICIOS['auth']}/auth/usuarios/{usuario_id}"
        )

    return response.json()


@router.put("/auth/usuarios/{usuario_id}")
async def actualizar_usuario_auth(
    usuario_id: int,
    data: dict
):

    async with httpx.AsyncClient() as client:

        response = await client.put(
            f"{SERVICIOS['auth']}/auth/usuarios/{usuario_id}",
            json=data
        )

    return response.json()


# ======================
# TEMAS
# ======================
@router.get("/temas")
async def get_temas():

    async with httpx.AsyncClient() as client:

        res = await client.get(
            f"{SERVICIOS['contenido']}/temas"
        )

    return res.json()


# ======================
# EJERCICIOS
# ======================
@router.get("/ejercicios/{tema_id}")
async def get_ejercicios(
    tema_id: int,
    tipo: str = Query(default="teoria")
):

    async with httpx.AsyncClient() as client:

        res = await client.get(
            f"{SERVICIOS['contenido']}/ejercicios/{tema_id}",
            params={
                "tipo": tipo
            }
        )

    return res.json()


# ======================
# PROGRESO
# ======================
@router.get("/progreso/{usuario_id}")
async def get_progreso(usuario_id: int):

    async with httpx.AsyncClient() as client:

        res = await client.get(
            f"{SERVICIOS['proceso']}/progreso/{usuario_id}"
        )

    return res.json()


@router.post("/progreso")
async def guardar_progreso(data: dict):

    async with httpx.AsyncClient() as client:

        res = await client.post(
            f"{SERVICIOS['proceso']}/progreso",
            json=data
        )

    return res.json()


# ======================
# VIDEO
# ======================
@router.get("/videos/{tema_id}")
async def get_video(tema_id: int):

    async with httpx.AsyncClient() as client:

        res = await client.get(
            f"{SERVICIOS['multimedia']}/videos/{tema_id}"
        )

    return res.json()


# ======================
# USUARIOS
# ======================
@router.post("/usuarios")
async def crear_usuario(data: dict):

    async with httpx.AsyncClient() as client:

        response = await client.post(
            f"{SERVICIOS['usuario']}/usuarios",
            json=data
        )

    return response.json()


@router.get("/usuarios/{usuario_id}")
async def obtener_usuario(usuario_id: int):

    async with httpx.AsyncClient() as client:

        response = await client.get(
            f"{SERVICIOS['usuario']}/usuarios/{usuario_id}"
        )

    return response.json()


@router.put("/usuarios/{usuario_id}")
async def actualizar_usuario(
    usuario_id: int,
    data: dict
):

    async with httpx.AsyncClient() as client:

        response = await client.put(
            f"{SERVICIOS['usuario']}/usuarios/{usuario_id}",
            json=data
        )

    return response.json()