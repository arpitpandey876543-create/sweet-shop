from sqlalchemy.orm import Session
from . import models, schemas

def create_sweet(db: Session, sweet: schemas.SweetCreate):
    db_sweet = models.Sweet(
        name=sweet.name,
        category=sweet.category,
        price=sweet.price,
        quantity=sweet.quantity
    )
    db.add(db_sweet)
    db.commit()
    db.refresh(db_sweet)
    return db_sweet

def get_all_sweets(db: Session):
    return db.query(models.Sweet).all()
