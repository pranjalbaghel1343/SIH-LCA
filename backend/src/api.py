# backend/api.py

from fastapi import APIRouter
from pydantic import BaseModel
import joblib
import os
import pandas as pd # Make sure pandas is imported
from fastapi.responses import FileResponse

from .report_generator import generate_lca_report
from .mlloader import predict_all

router = APIRouter()

MODEL_DIR = os.path.join("src", "models")

# -------------------------------------------------------------------
# 🔹 CORRECTED PATH: Pointing to your material.csv file
# -------------------------------------------------------------------
# The server runs from the 'backend/' directory, so the path is relative to that.
DATA_FILE_PATH = os.path.join("src", "material.csv") 

try:
    raw_data_df = pd.read_csv(DATA_FILE_PATH)
    print(f"✅ Loaded data from '{DATA_FILE_PATH}' for report generation.")
except FileNotFoundError:
    print(f"❌ WARNING: '{DATA_FILE_PATH}' not found. Report features will be limited.")
    raw_data_df = pd.DataFrame()


# (The rest of your api.py file remains exactly the same)
# ...


# --- Pydantic Models ---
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

# --- API Endpoints ---

@router.post("/api/calculate", response_model=CalculateResponse)
def calculate(req: CalculateRequest):
    return predict_all(req.dict())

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

@router.post("/api/generate-report")
def get_report(req: CalculateRequest):
    """
    This endpoint runs predictions and generates the enhanced PDF report.
    """
    predictions = predict_all(req.dict())
    user_inputs = req.dict()
    
    # --- 🔹 THE FIX: Pass the 'raw_data_df' to the function call ---
    pdf_path = generate_lca_report(user_inputs, predictions, raw_data_df)
    
    return FileResponse(pdf_path, media_type='application/pdf', filename="LCA_Report_Enhanced.pdf")