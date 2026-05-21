from sqlalchemy import Column, Integer, String
from app.database import Base


class Usuario(Base):
    __tablename__ = "usuarios"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    usuario_id = Column(
        Integer,
        unique=True
    )

    avatar = Column(
        String,
        default="/avatars/default.png"
    )

    nivel = Column(
        Integer,
        default=1
    )

    xp = Column(
        Integer,
        default=0
    )