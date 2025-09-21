from fastapi import FastAPI
from src import api

app = FastAPI(title="AI-Driven LCA Tool", version="0.2.0")
app.include_router(api.router, prefix="/api")

@app.get("/")
def root():
    return {"msg": "Backend is running 🚀"}
