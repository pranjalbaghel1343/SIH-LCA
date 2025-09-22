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
        # Input DataFrame for encoder
        df = pd.DataFrame([{
            "material": features.get("material"),
            "route": features.get("route"),
            "region": features.get("region"),
            "stage": features.get("stage", "Cradle-to-gate")
        }])

        # Encode categorical
        X_cat = encoder.transform(df) if encoder else np.zeros((1, 0))
        if hasattr(X_cat, "toarray"):  # sparse → dense
            X_cat = X_cat.toarray()

        # Numeric features
        X_num = np.array([[features.get("scrap_pct", 50),
                           features.get("throughput", 1)]])

        # Combine
        X = np.hstack([X_cat, X_num])

        # Align to training feature names if available
        if feature_names is not None:
            df_X = pd.DataFrame(X, columns=list(feature_names))
            X = df_X.values

        results = {}
        for name, model in {
            "energy": energy_model,
            "co2": co2_model,
            "water": water_model
        }.items():
            try:
                expected = getattr(model, "n_features_in_", X.shape[1])
                X_adj = X

                # Pad or trim
                if X_adj.shape[1] < expected:
                    padding = np.zeros((X_adj.shape[0], expected - X_adj.shape[1]))
                    X_adj = np.hstack([X_adj, padding])
                elif X_adj.shape[1] > expected:
                    X_adj = X_adj[:, :expected]

                results[name] = float(model.predict(X_adj)[0])
            except Exception as e:
                print(f"❌ {name} prediction failed:", e)
                results[name] = 0

        print("DEBUG shapes:",
              "energy→", getattr(energy_model, "n_features_in_", None),
              "co2→", getattr(co2_model, "n_features_in_", None),
              "water→", getattr(water_model, "n_features_in_", None))

        return results

    except Exception as e:
        print("❌ Prediction error:", e)
        return {"energy": 0, "co2": 0, "water": 0}
