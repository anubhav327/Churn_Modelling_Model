# ChurnGuard — Bank Customer Attrition Predictor & ML API

A production-ready Machine Learning web application and REST API built with **FastAPI** and **Scikit-Learn** that predicts whether a bank customer is likely to exit (churn) or remain retained across European banking markets (`France`, `Spain`, `Germany`) with calibrated probability scoring.

**Live Application:** `https://<your-render-service>.onrender.com`  
**Interactive API Docs (Swagger):** `https://<your-render-service>about:sanitized`

---

## Tech Stack
* **Backend:** Python 3.12, FastAPI, Uvicorn, Pydantic V2
* **Machine Learning:** Scikit-Learn (`model.pkl`), Joblib
* **Frontend:** HTML5, CSS3, Vanilla JavaScript (`fetch` API)
* **DevOps & Deployment:** Docker, Docker Compose, Render Cloud

---

## Key Features
* **Real-Time Churn Risk Scoring:** Evaluates 10 customer profile and account metrics (`CreditScore`, `Geography`, `Gender`, `Age`, `Tenure`, `Balance`, `NumOfProducts`, `HasCrCard`, `IsActiveMember`, `EstimatedSalary`) to output binary classification and churn probability percentages.
* **Strict Input Validation:** Enforces domain bounds and regional literals (`France`, `Spain`, `Germany`) via Pydantic V2 schemas before model inference.
* **Interactive Web Interface:** Responsive dark-mode UI with live API health status monitoring (`GET /Existed`) and instant risk badges (`POST /Account`).
* **Containerized Microservice:** Packaged with a slim Python 3.12 `Dockerfile` and standalone `docker-compose.yml` for one-command deployment.

---

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | Serves the ChurnGuard web interface (`index.html`) |
| `GET` | `/Existed` | Health-check endpoint verifying API availability |
| `POST` | `/Account` | Validates customer profile, runs ML inference, and returns churn status and probability % |

---

## Local Setup & Execution

### Option 1: Run via Docker Compose
```bash
git clone https://github.com<your-username>/<your-repo-name>.git
cd <your-repo-name>
docker compose up --build
```
Open `http://127.0.0.1:8001` in your browser.

### Option 2: Run Locally with Python
1. Create a virtual environment and install dependencies:
   ```bash
   python -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   pip install -r requirements.txt
   ```
2. Start the FastAPI server:
   ```bash
   uvicorn app:app --reload
   ```
3. Open `http://127.0.0.1:8000` in your browser.
