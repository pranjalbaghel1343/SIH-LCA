# backend/src/api.py

from fastapi import APIRouter
from pydantic import BaseModel
import joblib
import os
import pandas as pd
from fastapi.responses import FileResponse

from .report_generator import generate_lca_report
from .mlloader import predict_all

router = APIRouter()

MODEL_DIR = os.path.join("src", "models")
DATA_FILE_PATH = os.path.join("src", "material.csv") 

# --- Code for loading data and calculating score thresholds (no changes) ---
try:
    raw_data_df = pd.read_csv(DATA_FILE_PATH)
    thresholds = {}
    for impact in ['CO2_kg_per_t', 'energy_MJ_per_t', 'water_m3_per_t']:
        if impact in raw_data_df.columns:
            thresholds[impact] = raw_data_df.groupby('material')[impact].quantile([0.25, 0.5, 0.75]).unstack().to_dict('index')
    print(f"✅ Loaded data from '{DATA_FILE_PATH}' and calculated scoring thresholds.")
except FileNotFoundError:
    print(f"❌ WARNING: '{DATA_FILE_PATH}' not found. Scoring will be unavailable.")
    raw_data_df = pd.DataFrame()
    thresholds = {}

def get_score(value, material, impact_key):
    if not thresholds or material not in thresholds.get(impact_key, {}):
        return "N/A"
    material_thresholds = thresholds[impact_key][material]
    q25, q50, q75 = material_thresholds[0.25], material_thresholds[0.50], material_thresholds[0.75]
    if value <= q25: return "Excellent"
    elif value <= q50: return "Good"
    elif value <= q75: return "Moderate"
    else: return "High Impact"

# --- Pydantic Models (no changes) ---
class CalculateRequest(BaseModel):
    material: str
    route: str
    region: str
    stage: str = "Cradle-to-gate"
    scrap_pct: float
    throughput: float

class CalculateResponse(BaseModel):
    energy: float; co2: float; water: float
    energy_score: str; co2_score: str; water_score: str

# --- API Endpoints (no changes to /calculate or /options) ---
@router.post("/api/calculate", response_model=CalculateResponse)
def calculate(req: CalculateRequest):
    predictions = predict_all(req.dict())
    predictions['co2_score'] = get_score(predictions['co2'], req.material, 'CO2_kg_per_t')
    predictions['energy_score'] = get_score(predictions['energy'], req.material, 'energy_MJ_per_t')
    predictions['water_score'] = get_score(predictions['water'], req.material, 'water_m3_per_t')
    return predictions

@router.get("/api/options")
def get_options():
    try:
        encoder = joblib.load(os.path.join(MODEL_DIR, "categorical_encoder.pkl"))
        feature_names = encoder.feature_names_in_.tolist()
        categories = {name: list(cats) for name, cats in zip(feature_names, encoder.categories_)}
        return categories
    except Exception as e:
        return {"error": str(e)}

# --- 🔹 1. UPGRADED PDF REPORT ENDPOINT ---
@router.post("/api/generate-report")
def get_report(req: CalculateRequest):
    user_inputs = req.dict()
    
    # --- A. Run the single, main prediction ---
    predictions = predict_all(user_inputs)
    
    # --- B. Calculate the performance scores for the main prediction ---
    scores = {
        'co2_score': get_score(predictions['co2'], req.material, 'CO2_kg_per_t'),
        'energy_score': get_score(predictions['energy'], req.material, 'energy_MJ_per_t'),
        'water_score': get_score(predictions['water'], req.material, 'water_m3_per_t')
    }

    # --- C. Run the full scrap analysis simulation for the report charts ---
    analysis_data = []
    base_inputs = req.dict()
    for i in range(1, 101):
        base_inputs['scrap_pct'] = i
        sim_predictions = predict_all(base_inputs)
        analysis_data.append({
            "scrap_pct": i,
            "co2": sim_predictions['co2'],
            "energy": sim_predictions['energy'],
            "water": sim_predictions['water']
        })
    
    # --- D. Pass ALL data to the new report generator ---
    pdf_path = generate_lca_report(user_inputs, predictions, scores, analysis_data, raw_data_df)
    
    return FileResponse(pdf_path, media_type='application/pdf', filename="LCA_Report_Enhanced.pdf")

# --- What-If Analysis Endpoint for Dashboard (no changes) ---
class ScrapAnalysisDataPoint(BaseModel):
    scrap_pct: int; co2: float; energy: float; water: float

@router.post("/api/scrap-analysis", response_model=list[ScrapAnalysisDataPoint])
def scrap_analysis(req: CalculateRequest):
    analysis_results = []
    base_inputs = req.dict()
    for i in range(1, 101):
        base_inputs['scrap_pct'] = i
        predictions = predict_all(base_inputs)
        analysis_results.append({
            "scrap_pct": i,
            "co2": predictions['co2'],
            "energy": predictions['energy'],
            "water": predictions['water']
        })
    return analysis_results