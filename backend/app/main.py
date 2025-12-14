from fastapi import FastAPI
from .database import Base, engine
from .routers import sweets_routes

# Create tables
from . import models
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Sweet Shop API")

# Include routers
app.include_router(sweets_routes.router)

@app.get("/")
def home():
    return {"message": "Sweet Shop Backend Running"}
