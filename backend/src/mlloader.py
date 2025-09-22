<<<<<<< HEAD
#put ml model.....pkl file in this

=======
>>>>>>> c95bbd2bc195a5abe0b9b5c4792f2312b478f8c4
import joblib
import os

# ---------------------------
# 🔑 Encoding Maps
# ---------------------------
MATERIAL_MAP = {"Steel": 0, "Aluminum": 1, "Copper": 2}
ROUTE_MAP = {"BOF": 0, "EAF": 1, "Primary": 2, "Secondary": 3, "Mixed": 4}
REGION_MAP = {"Global": 0, "Europe": 1, "USA": 2, "Asia": 3}

# ---------------------------
# 🔑 Model Loader
# ---------------------------
MODEL_DIR = os.path.join("src", "models")

def safe_load(model_name):
    try:
        model_path = os.path.join(MODEL_DIR, model_name)
        abs_path = os.path.abspath(model_path)
        print(f"🔎 Looking for: {abs_path}")
        
        model = joblib.load(model_path)
        print(f"✅ Loaded model: {model_name}")
        return model
    except Exception as e:
        print(f"⚠️ Could not load {model_name}: {e}")

        class DummyModel:
            def predict(self, X):
                return [0]
        return DummyModel()

<<<<<<< HEAD
=======

# Load models
co2_model = safe_load("co2_prediction_model.joblib")
energy_model = safe_load("energy_prediction_model.joblib")
water_model = safe_load("water_prediction_model.joblib")

# ---------------------------
# 🔑 Prediction Function
# ---------------------------
>>>>>>> c95bbd2bc195a5abe0b9b5c4792f2312b478f8c4
def predict_all(features: dict):
    """
    features = {material, route, region, scrap_pct, throughput}
    Converts to ML-ready input vector, predicts with 3 models.
    """

    try:
        # Build feature vector
        X = [[
            MATERIAL_MAP.get(features.get("material"), -1),
            ROUTE_MAP.get(features.get("route"), -1),
            REGION_MAP.get(features.get("region"), -1),
            features.get("scrap_pct", 50),
            features.get("throughput", 1)
        ]]

        # Try 5 features first
        try:
            energy = float(energy_model.predict(X)[0])
            co2 = float(co2_model.predict(X)[0])
            water = float(water_model.predict(X)[0])
        except Exception as e:
            print("⚠️ Model rejected 5 features, retrying with 2 features:", e)
            # Use only scrap_pct + throughput
            X = [[features.get("scrap_pct", 50), features.get("throughput", 1)]]
            energy = float(energy_model.predict(X)[0])
            co2 = float(co2_model.predict(X)[0])
            water = float(water_model.predict(X)[0])

<<<<<<< HEAD
    return {"energy": energy, "co2": co2, "water": water}
=======
        return {"energy": energy, "co2": co2, "water": water}

    except Exception as e:
        print("❌ Prediction error:", e)
        return {"energy": 0, "co2": 0, "water": 0}
>>>>>>> c95bbd2bc195a5abe0b9b5c4792f2312b478f8c4
