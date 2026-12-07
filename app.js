const API_BASE =" https://churnguard-k7du.onrender.com"
  window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost"
    ? "http://127.0.0.1:8000"
    : window.location.origin;

// Check GET /Existed health endpoint on page load
async function checkHealth() {
  const statusEl = document.getElementById("apiStatus");
  try {
    const res = await fetch(`${API_BASE}/Existed`);
    if (res.ok) {
      statusEl.style.color = "#10b981";
      statusEl.textContent = "● FastAPI Online";
    } else {
      statusEl.textContent = "● API Error";
    }
  } catch {
    statusEl.style.color = "#f43f5e";
    statusEl.textContent = "● API Offline";
  }
}
checkHealth();

// Submit form data to POST /Account
document.getElementById("churnForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = document.getElementById("subBtn");
  const err = document.getElementById("errBox");
  err.style.display = "none";
  btn.disabled = true;
  btn.textContent = "Scoring...";

  const fd = new FormData(e.target);
  const payload = {
    CreditScore: Number(fd.get("CreditScore")),
    Geography: fd.get("Geography"),
    Gender: fd.get("Gender"),
    Age: Number(fd.get("Age")),
    Tenure: Number(fd.get("Tenure")),
    Balance: Number(fd.get("Balance")),
    NumOfProducts: Number(fd.get("NumOfProducts")),
    HasCrCard: Number(fd.get("HasCrCard")),
    IsActiveMember: Number(fd.get("IsActiveMember")),
    EstimatedSalary: Number(fd.get("EstimatedSalary")),
  };

  try {
    const res = await fetch(`${API_BASE}/Account`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.detail ? JSON.stringify(data.detail) : "Prediction failed");
    }

    const willChurn = data.prediction_code === 1;
    const badge = document.getElementById("resBadge");
    badge.className = "badge " + (willChurn ? "churn" : "stay");
    badge.textContent = willChurn ? "High Churn Risk" : "Likely to Retain";

    document.getElementById("resMain").textContent = willChurn ? "EXIT RISK" : "RETAINED";
    document.getElementById("resSub").textContent = `${data.status} (${data.churn_probability_percent}% probability)`;
  } catch (error) {
    err.textContent = "Error: " + error.message;
    err.style.display = "block";
  } finally {
    btn.disabled = false;
    btn.textContent = "Predict Churn Risk";
  }
});
