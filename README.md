# DelinqAI

DelinqAI is a predictive risk intelligence platform designed to identify financially stressed customers before they default. By combining traditional tabular models with deep learning sequence embeddings, it provides high-fidelity risk scoring and automated intervention recommendations.

---

## 🚀 Overview

The system operates as a full-stack risk management pipeline:
1.  **Synthetic Data Engine**: Generates realistic, time-series financial behaviors.
2.  **Dual-Model Scoring**:
    *   **Tabular Stack**: XGBoost and LightGBM for snapshot risk assessment.
    *   **Sequence Stack**: PyTorch-based LSTMs to capture temporal stress signals.
3.  **Proactive Interventions**: Logic-based recommendation engine for early customer support.
4.  **Operational Dashboard**: A React-based interface for risk analysts and portfolio managers.

---

## 🛠 Tech Stack

*   **Backend**: Python 3.12, FastAPI, SQLAlchemy
*   **Intelligence**: XGBoost, LightGBM, PyTorch (LSTMs)
*   **Database**: SQLite (local dev), CSV-backed fallbacks
*   **Frontend**: React, Vite, Tailwind CSS
*   **CI/CD**: GitHub Actions (Automatic Pages Deployment)

---

## 🏁 Quick Start

### 1. Prerequisites
Ensure you have Python 3.12+ and Node.js 20+ installed.

```bash
# Clone and enter
git clone https://github.com/RushilGargash08/DelinqAI.git
cd DelinqAI
```

### 2. Backend Setup
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# Run the full data-to-prediction pipeline
python3 src/data_pipeline/run_pipeline.py
python3 src/models/train_xgboost.py
python3 src/inference/predict.py
```

### 3. Frontend Setup
```bash
npm install
npm run dev
```

### 4. API Documentation
Once the server is running (`uvicorn src.api.app:app`), visit:
*   **Swagger UI**: `http://127.0.0.1:8000/docs`

---

## 🏗 Repository Structure

*   `src/data_pipeline/`: Data generation and feature engineering.
*   `src/models/`: Training logic for XGBoost and LightGBM.
*   `src/sequence_model/`: LSTM architecture for temporal risk patterns.
*   `src/api/`: FastAPI endpoints for scoring and analytics.
*   `src/components/`: Reusable UI components for the risk dashboard.

---

## 🚧 Status & Roadmap

- [x] Initial risk scoring models (XGBoost/LightGBM)
- [x] LSTM sequence embeddings
- [x] Automated GitHub Pages deployment
- [ ] Transition from SQLite to PostgreSQL for production scaling
- [ ] Real-time streaming ingestion for live risk monitoring
- [ ] Enhanced LLM-based intent detection for customer interactions

---

**DelinqAI** is a prototype developed for advanced financial risk management research.
