from fastapi import APIRouter
from src.calculator import compute_impacts
from src.schemas import CalculateRequest, CalculateResponse

router = APIRouter()

@router.post("/calculate", response_model=CalculateResponse)
def calculate(req: CalculateRequest):
    return compute_impacts(req)
