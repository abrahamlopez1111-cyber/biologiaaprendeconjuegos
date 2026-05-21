from sqlalchemy import Column, Integer, String, ForeignKey, Text, JSON
from app.database import Base


class Video(Base):
    
    __tablename__ = "videos"
    
    id = Column(Integer, primary_key=True, index=True)
    tema_id = Column(Integer, nullable=False)
    titulo = Column(String(150), nullable=False)
    youtube_url = Column(Text, nullable=False)
    orden = Column(Integer, default=1)


class VideoPregunta(Base):
    
    __tablename__ = "video_preguntas"
    
    id = Column(Integer, primary_key=True, index=True)
    video_id = Column(
        
        Integer,
        ForeignKey("videos.id"),
        nullable=False
    )

    pregunta = Column(Text, nullable=False)
    opciones = Column(JSON, nullable=False)
    orden = Column(Integer, default=1)