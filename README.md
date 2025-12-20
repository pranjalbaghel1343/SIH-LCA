# AI-Powered Life Cycle Assessment (LCA) Platform

An advanced full-stack application designed to predict industrial environmental footprints—including CO2 emissions, water usage, and energy consumption—using machine learning. The platform allows users to conduct "What-If" analysis for industrial processes, even with incomplete datasets, by leveraging Multi-Output Regression models.

## 🚀 Tech Stack

* **Frontend:** React.js, Vite, Material UI (MUI).
* **Backend:** FastAPI (Python), Pydantic.
* **Machine Learning:** Scikit-learn (Multi-Output Regression), Pandas, NumPy.
* **API Testing:** Postman.

## 🏗️ Project Structure

Based on the backend architecture:

```text
backend/
├── main.py           # Application entry point
├── src/              # Core logic directory
│   ├── api.py        # FastAPI route definitions
│   ├── mlloader.py   # Model loading and prediction logic
│   └── schemas.py    # Pydantic data models for validation
├── requirements.txt  # Project dependencies
└── models/           # Pre-trained Scikit-learn models (.joblib/.pkl)

```

## 🛠️ Getting Started

### 1. Prerequisites

* Python 3.9+
* Node.js & npm

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
# Create a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI server
uvicorn main:app --reload

```

*The API will be available at `http://127.0.0.1:8000`. You can view the interactive Swagger documentation at `/docs`.*

### 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd frontend
# Install packages
npm install

# Run the development server (Vite)
npm run dev

```

## 🧠 Key Features

* **Predictive Modeling:** Uses Multi-Output Regression to estimate missing industrial parameters, ensuring data-driven reporting.
* **Clean Architecture:** Implements a strict separation of concerns between API routing, data validation (schemas), and ML inference.
* **Real-time Visualization:** High-performance dashboard built with MUI for immediate impact analysis.



AI-Driven Life Cycle Assessment (LCA) Tool for Advancing Circulanty and Sustainability in Metallurgy and Mining
team members :
SAURABH JADHAV
LAKSHUKI HATWAR
SIDDHI DHOKE
NESS DUBEY
PRANJAL BAGHEL
ANKUR YADAV
