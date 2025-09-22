from pydantic import BaseModel

class CalculateRequest(BaseModel):
    material: str
    route: str
    region: str
    throughput: float = 1
    scrap_pct: float = 50

class CalculateResponse(BaseModel):
    energy: float
    co2: float
    water: float

