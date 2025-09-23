import joblib
import os
import numpy as np
import pandas as pd

MODEL_DIR = os.path.join("src", "models")

# ---------------------------
# Load Encoder + Feature Names
# ---------------------------
try:
    encoder = joblib.load(os.path.join(MODEL_DIR, "categorical_encoder.pkl"))
    print("✅ Loaded categorical encoder")
except Exception as e:
    print("⚠️ Could not load encoder:", e)
    encoder = None

try:
    feature_names = joblib.load(os.path.join(MODEL_DIR, "model_features.pkl"))
    print("✅ Loaded model feature names")
except Exception as e:
    print("⚠️ Could not load feature names:", e)
    feature_names = None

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

        class DummyModel:
            def predict(self, X):
                return [0]

        return DummyModel()

co2_model = safe_load("final_co2.pkl")
energy_model = safe_load("final_energy_model.pkl")
water_model = safe_load("final_water_model.pkl")

# ---------------------------
# Prediction Function
# ---------------------------
def predict_all(features: dict):
    try:
        # Input DF for encoder
        df = pd.DataFrame([{
            "material": features.get("material"),
            "route": features.get("route"),
            "region": features.get("region"),
            "stage": features.get("stage", "Cradle-to-gate")
        }])

        # Encode categorical
        X_cat = encoder.transform(df) if encoder else np.zeros((1, 0))
        if hasattr(X_cat, "toarray"):
            X_cat = X_cat.toarray()

        # Numeric
        X_num = np.array([[features.get("scrap_pct", 50)]])  # ✅ only scrap_pct
        # ⚠️ throughput is NOT in training features

        # Combine
        X_full = np.hstack([X_num, X_cat])

        results = {}
        for name, model in {
            "energy": energy_model,
            "co2": co2_model,
            "water": water_model
        }.items():
            try:
                # Build DataFrame aligned to this model’s feature names
                expected_features = model.feature_names_in_
                df_X = pd.DataFrame(0, index=[0], columns=expected_features)

                # Fill available values
                for col in expected_features:
                    if col == "net_scrap_content_pct":
                        df_X[col] = features.get("scrap_pct", 50)
                    elif col.startswith("material_"):
                        df_X[col] = 1 if col == f"material_{features.get('material')}" else 0
                    elif col.startswith("route_"):
                        df_X[col] = 1 if col == f"route_{features.get('route')}" else 0
                    elif col.startswith("region_"):
                        df_X[col] = 1 if col == f"region_{features.get('region')}" else 0
                    elif col.startswith("stage_"):
                        df_X[col] = 1 if col == f"stage_{features.get('stage','Cradle-to-gate')}" else 0

                # Predict with aligned input
                results[name] = float(model.predict(df_X.values)[0])

            except Exception as e:
                print(f"❌ {name} prediction failed:", e)
                results[name] = 0

        return results

    except Exception as e:
        print("❌ Prediction error:", e)
        return {"energy": 0, "co2": 0, "water": 0}
