from pydantic import BaseModel

class SweetCreate(BaseModel):
    name: str
    category: str
    price: float
    quantity: int

class SweetOut(BaseModel):
    id: int
    name: str
    category: str
    price: float
    quantity: int

    class Config:
        from_attributes = True  # Pydantic v2 replacement for orm_mode
