from fastapi import APIRouter
from pydantic import BaseModel
from .mlloader import predict_all

router = APIRouter()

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
    result = predict_all(req.dict())
    return result
