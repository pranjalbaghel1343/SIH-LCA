# src/data_preprocessing.py
import pandas as pd
import numpy as np
from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline

def load_data(path=""):
    df = pd.read_csv(path)
    return df

def preprocess_data(df):
    """
    Preprocess dataset:
    - Impute missing values
    - Normalize numerical features
    """

    numeric_cols = df.select_dtypes(include=[np.number]).columns.tolist()
    
    # Pipeline: Impute (mean) -> Scale
    pipeline = Pipeline(steps=[
        ("imputer", SimpleImputer(strategy="mean")),
        ("scaler", StandardScaler())
    ])

    df[numeric_cols] = pipeline.fit_transform(df[numeric_cols])

    return df, pipeline

if __name__ == "__main__":
    df = load_data()
    df_clean, pipeline = preprocess_data(df)
    df_clean.to_csv("lca_mvp/data/processed.csv", index=False)
    print("✅ Cleaned dataset saved at data/processed/cleaned.csv")
