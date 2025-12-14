from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..schemas import SweetCreate, SweetOut
from ..crud import create_sweet, get_all_sweets

router = APIRouter(prefix="/api/sweets", tags=["Sweets"])

@router.get("/", response_model=list[SweetOut])
def list_sweets(db: Session = Depends(get_db)):
    return get_all_sweets(db)

@router.post("/", response_model=SweetOut)
def add_sweet(sweet: SweetCreate, db: Session = Depends(get_db)):
    return create_sweet(db, sweet)
