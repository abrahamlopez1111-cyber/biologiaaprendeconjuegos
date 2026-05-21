from pydantic import BaseModel
from typing import List


class VideoOut(BaseModel):
    id: int
    tema_id: int
    titulo: str
    youtube_url: str

    class Config:
        from_attributes = True