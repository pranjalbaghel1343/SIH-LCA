#put ml model.....pkl file in this


import joblib

try:
    co2_model = joblib.load("models/co2_prediction_model.joblib")
    energy_model = joblib.load("models/energy_prediction_model.joblib")
    water_model = joblib.load("models/water_prediction_model.joblib")
except Exception as e:
    print("Warning: Could not load one or more models.", e)


def predict_all(features: dict):
    """
    features: {material, route, region, scrap_pct, throughput, etc.}
    Convert to ML-ready format and predict using 3 models.
    """

    X = [[
        features.get("scrap_pct", 50),
        features.get("throughput", 1),
        
    ]]

    energy = energy_model.predict(X)[0]
    co2 = co2_model.predict(X)[0]
    water = water_model.predict(X)[0]

    return {"energy": energy, "co2": co2, "water": water}
