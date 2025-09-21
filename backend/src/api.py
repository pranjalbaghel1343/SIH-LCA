from fastapi import APIRouter
from src.schemas import CalculateRequest, CalculateResponse
from src.mlloader import predict_all

router = APIRouter()

@router.post("/calculate", response_model=CalculateResponse)
def calculate(req: CalculateRequest):
    # Convert request to dict
    features = req.dict()
    predictions = predict_all(features)
    return predictions
