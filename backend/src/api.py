# backend/api.py

from fastapi import APIRouter
from pydantic import BaseModel
import joblib
import os
from fastapi.responses import FileResponse # Import FileResponse

# Import the new report generator function
from .report_generator import generate_lca_report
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
# Existing Options route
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


# ---------------------------------------------
# 🔹 New Endpoint for PDF Report Generation
# ---------------------------------------------
@router.post("/api/generate-report")
def get_report(req: CalculateRequest):
    """
    This endpoint takes user selections, runs a fresh prediction,
    generates a PDF report, and returns it as a file.
    """
    # 1. Run a fresh prediction using your existing logic
    predictions = predict_all(req.dict())
    
    # 2. Call the report generator function
    user_inputs = req.dict()
    pdf_path = generate_lca_report(user_inputs, predictions)
    
    # 3. Return the generated file to the user for download
    return FileResponse(pdf_path, media_type='application/pdf', filename="LCA_Report.pdf")