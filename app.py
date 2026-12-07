from fastapi import FastAPI,Depends
from pydantic import BaseModel,Field
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from typing import Literal
import joblib


Model = joblib.load("model.pkl")

class ExistPrediction(BaseModel):
    CreditScore	: int = Field(...,gt=300,lt=900)
    Geography	: Literal['France' , 'Spain', 'Germany'] = Field(...,description= "It's only for France,Spain and Germany region")
    Gender	: Literal["Male","Female"]= Field(...)
    Age	: int = Field(...,ge=0,le=100)
    Tenure	: int = Field(...,ge=0,le=10)
    Balance	: float =  Field(...,ge = 0.00)
    NumOfProducts : int = Field(...,gt=0,lt=5)
    HasCrCard	: int =Field(...,ge=0,lt=2)
    IsActiveMember	: int =Field(...,ge=0,lt=2)
    EstimatedSalary : float = Field(...,gt=0.00)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials= True,
    allow_headers= ["*"],
    allow_methods= ["*"]
)

geomap = {'France':0, 'Spain':1, 'Germany':2}
genmap = {"Male":1,"Female":0}

@app.get("/Existed")
def Existed():
    return{"status":"ok"}
@app.get("/")
def serve_frontend():
    return FileResponse("index.html")
@app.get("/app.js")
def serve_js():
    return FileResponse("app.js")
@app.post("/Account")
def Account(E:ExistPrediction):
    Feature = [[E.CreditScore,geomap[E.Geography],genmap[E.Gender],E.Age,E.Tenure,E.Balance,
                E.NumOfProducts,E.HasCrCard,E.IsActiveMember,E.EstimatedSalary]]
    Ans = int(Model.predict(Feature)[0])
    churn_prob = round(float(Model.predict_proba(Feature)[0][1]) * 100, 2)
    status = "Customer Likely to Churn (Exit)" if Ans == 1 else "Customer Likely to Stay"

    return {
        "prediction_code": Ans,
        "status": status,
        "churn_probability_percent": churn_prob,
    }
