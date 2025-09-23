from fastapi import APIRouter
from pydantic import BaseModel
import joblib
import os

from .mlloader import predict_all

router = APIRouter()

MODEL_DIR = os.path.join("src", "models")

# ---------------------------
# Existing Calculate route
# ---------------------------
class CalculateRequest(BaseModel):
    material: str
    route: str
    region: str
    stage: str = "Cradle-to-gate"
    scrap_pct: float
    throughput: float

class CalculateResponse(BaseModel):
    energy: float
    co2: float
    water: float

@router.post("/api/calculate", response_model=CalculateResponse)
def calculate(req: CalculateRequest):
    return predict_all(req.dict())

# ---------------------------
# 🔹 New Options route
# ---------------------------
@router.get("/api/options")
def get_options():
    try:
        encoder = joblib.load(os.path.join(MODEL_DIR, "categorical_encoder.pkl"))
        feature_names = encoder.feature_names_in_.tolist()
        
        categories = {}
        if hasattr(encoder, "categories_"):
            for i, cat_list in enumerate(encoder.categories_):
                categories[feature_names[i]] = list(cat_list)
        return categories
    except Exception as e:
        return {"error": str(e)}
