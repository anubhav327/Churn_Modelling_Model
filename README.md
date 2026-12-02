# Bank Customer Churn Prediction Service

A Machine Learning inference service built with **FastAPI**, **Pydantic**, and **Scikit-Learn** to predict whether banking customers are likely to churn (exit) based on account activity, credit score, tenure, and demographics.

## Tech Stack
- **Machine Learning:** Python, Scikit-Learn, Pandas, Joblib
- **Backend & Validation:** FastAPI, Pydantic (`Literal` & range validation), CORS Middleware
- **Deployment:** Docker

## Key Features
- **Real-Time Churn Scoring:** Predicts customer retention status along with churn probability percentage via a low-latency REST endpoint.
- **Schema Enforcement:** Validates regional categories (`France`, `Spain`, `Germany`), credit score bounds (`300–900`), and product counts automatically.
- **Interactive API Documentation:** Built-in Swagger UI (`/docs`) for instant testing and integration with frontend dashboards.

## Project Structure
```text
├── app.py              # FastAPI inference API & Pydantic schemas
├── churn_model.ipynb    # Data cleaning, feature encoding & model evaluation
├── model.pkl            # Trained classification model
└── requirements.txt     # Python dependencies
```

## Quick Start
1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```
2. **Run the API:**
   ```bash
   uvicorn app:app --reload
   ```
3. **Send a Test Request (`POST /predict-churn`):**
   Open `http://127.0.0` and test with sample customer data:
   ```json
   {
     "CreditScore": 650,
     "Geography": "France",
     "Gender": "Male",
     "Age": 38,
     "Tenure": 4,
     "Balance": 75000.0,
     "NumOfProducts": 2,
     "HasCrCard": 1,
     "IsActiveMember": 1,
     "EstimatedSalary": 85000.0
   }
   ```
