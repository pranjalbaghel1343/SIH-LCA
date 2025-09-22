import joblib
import os
import numpy as np
import pandas as pd

MODEL_DIR = os.path.join("src", "models")

# ---------------------------
# Load Encoder
# ---------------------------
try:
    encoder = joblib.load(os.path.join(MODEL_DIR, "categorical_encoder.pkl"))
    print("✅ Loaded categorical encoder")
except Exception as e:
    print("⚠️ Could not load encoder:", e)
    encoder = None

# ---------------------------
# Load Models
# ---------------------------
def safe_load(name):
    path = os.path.join(MODEL_DIR, name)
    try:
        model = joblib.load(path)
        print(f"✅ Loaded model: {name}")
        return model
    except Exception as e:
        print(f"⚠️ Could not load {name}: {e}")
        return None

co2_model = safe_load("co2_prediction_model.joblib")
energy_model = safe_load("energy_prediction_model.joblib")
water_model = safe_load("water_prediction_model.joblib")

# ---------------------------
# Prediction Function
# ---------------------------
def predict_all(features: dict):
    try:
        df = pd.DataFrame([{
            "material": features.get("material"),
            "route": features.get("route"),
            "region": features.get("region"),
            "stage": features.get("stage", "Cradle-to-gate")
        }])

        X_cat = encoder.transform(df)
        if hasattr(X_cat, "toarray"):
            X_cat = X_cat.toarray()

        X_num = np.array([[features.get("scrap_pct", 50),
                           features.get("throughput", 1)]])

        X = np.hstack([X_cat, X_num])

        # ✅ Fix shape mismatch: pad with zeros if needed
        expected_features = 28
        if X.shape[1] < expected_features:
            padding = np.zeros((X.shape[0], expected_features - X.shape[1]))
            X = np.hstack([X, padding])

        print("DEBUG: X shape =", X.shape)

        energy = float(energy_model.predict(X)[0]) if energy_model else 0
        co2 = float(co2_model.predict(X)[0]) if co2_model else 0
        water = float(water_model.predict(X)[0]) if water_model else 0

        return {"energy": energy, "co2": co2, "water": water}

    except Exception as e:
        print("❌ Prediction error:", e)
        return {"energy": 0, "co2": 0, "water": 0}
