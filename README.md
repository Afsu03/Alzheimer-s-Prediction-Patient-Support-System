# 🧠 Alzheimer's Prediction & Patient Support System

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.8+](https://img.shields.io/badge/Python-3.8+-blue.svg)](https://www.python.org/downloads/)
[![React 18.2](https://img.shields.io/badge/React-18.2-61dafb.svg)](https://react.dev)
[![Status: Beta](https://img.shields.io/badge/Status-Beta-orange.svg)](#)

An AI-assisted platform for **early Alzheimer's detection** and **personalized patient support**. Uses machine learning to predict cognitive decline, classify disease stages, and generate tailored cognitive activities and lifestyle recommendations.

## 🎯 Overview

This system combines:
- **Machine Learning Models** for cognitive assessment
- **Modern Web UI** for easy patient evaluation
- **Personalized Recommendations** based on diagnosis
- **Progress Tracking** for caregivers and clinicians

### Key Features

✅ **Multiple ML Models**
- Logistic Regression (baseline)
- Random Forest (recommended)
- Gradient Boosting (high accuracy)
- Neural Network (TensorFlow)

✅ **Clinical Assessments**
- MMSE Score (Mini Mental State Exam)
- MoCA Score (Montreal Cognitive Assessment)
- Risk factor analysis (APOE4 genetics)
- Lifestyle & health factors

✅ **3-Class Diagnosis**
- Normal Cognition ✅
- Mild Cognitive Impairment ⚠️
- Dementia/Alzheimer's 🚨

✅ **Humanized Interface**
- Intuitive patient assessment forms
- Color-coded diagnosis display
- Confidence metrics and probabilities
- Personalized care recommendations
- Progress visualization charts

## 📋 Project Structure

```
Alzheimer-s-Prediction-Patient-Support-System/
│
├── 📁 ml_model/                    # Machine Learning Pipeline
│   ├── data_generator.py          # Synthetic patient data generation
│   ├── alzheimers_classifier.py   # Multi-model classifier (4 models)
│   ├── train.py                   # Training pipeline
│   ├── predict.py                 # Inference API
│   ├── models/                    # Trained model artifacts
│   │   ├── logistic_regression.pkl
│   │   ├── random_forest.pkl
│   │   ├── gradient_boosting.pkl
│   │   └── neural_network.h5
│   └── README_ML_MODEL.md         # ML documentation
│
├── 📁 frontend/                    # React Frontend UI
│   ├── src/
│   │   ├── components/            # Reusable UI components
│   │   │   ├── AssessmentForm.jsx
│   │   │   ├── DiagnosisCard.jsx
│   │   │   ├── ProgressChart.jsx
│   │   │   ├── RecommendationsList.jsx
│   │   │   ├── Alert.jsx
│   │   │   ├── Header.jsx
│   │   │   └── StatCard.jsx
│   │   ├── pages/                 # Full page components
│   │   │   ├── Dashboard.jsx
│   │   │   └── AssessmentPage.jsx
│   │   ├── services/              # API integration
│   │   │   └── api.js
│   │   ├── store/                 # Global state (Zustand)
│   │   │   └── store.js
│   │   ├── styles/                # Tailwind CSS
│   │   │   └── index.css
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   └── README.md                  # Frontend documentation
│
├── requirements.txt               # Python dependencies
├── README.md                      # This file
└── .gitignore
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Installation

#### 1. Clone Repository
```bash
git clone https://github.com/Afsu03/Alzheimer-s-Prediction-Patient-Support-System.git
cd Alzheimer-s-Prediction-Patient-Support-System
```

#### 2. Setup ML Model
```bash
# Install Python dependencies
pip install -r requirements.txt

# Navigate to ML module
cd ml_model

# Train models
python train.py

# Test predictions
python predict.py
```

#### 3. Setup Frontend
```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend runs on `http://localhost:3000`

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend (React)                     │
│  Dashboard | Assessment Form | Results | Recommendations
│         (Vite + Tailwind CSS + Zustand)                 │
└────────────────┬────────────────────────────────────────┘
                 │ HTTP API (Axios)
                 │
┌────────────────▼────────────────────────────────────────┐
│              Backend API (Flask/FastAPI)                │
│  /predict | /batch | /recommendations | /models/info   │
└────────────────┬────────────────────────────────────────┘
                 │
┌────────────────▼────────────────────────────────────────┐
│              ML Pipeline (scikit-learn)                 │
│  Data → Feature Engineering → 4 Classification Models   │
└─────────────────────────────────────────────────────────┘
```

## 📊 ML Model Details

### Supported Features (12 Total)

| Category | Features |
|----------|----------|
| **Demographics** | Age, Years of Education |
| **Cognitive** | MMSE Score, MoCA Score, Memory Complaints, Functional Decline |
| **Genetic** | APOE4 Alleles (risk factor) |
| **Lifestyle** | Sleep Quality, Depression Score |
| **Health** | Cardiovascular Health, Diabetes, Hypertension |

### Model Performance

| Model | Accuracy | Speed | Interpretability |
|-------|----------|-------|------------------|
| Logistic Regression | 75-80% | Very Fast | Excellent |
| Random Forest | **85-90%** | Fast | Good |
| Gradient Boosting | 87-92% | Medium | Fair |
| Neural Network | 84-89% | Medium | Fair |

**Recommended: Random Forest** (best balance)

### Training Data
- **Dataset**: 500 synthetic patient samples
- **Classes**: 3 (Normal, MCI, Dementia)
- **Split**: 80/20 (train/test)
- **Features**: Scaled + normalized

## 🎨 Frontend Components

### Pages

#### Dashboard
- Patient statistics overview
- Cognitive progress trends
- Recent assessments list
- Key metrics display

#### Assessment Page
- **Form** (left): Patient data input with collapsible sections
- **Results** (right): Diagnosis card + recommendations + next steps

### Components

```javascript
// Assessment Form - Organized by category
<AssessmentForm onSubmit={handleSubmit} />

// Diagnosis Display - Color-coded results
<DiagnosisCard diagnosis="MCI" confidence={0.85} probabilities={{...}} />

// Recommendations - Personalized care activities
<RecommendationsList recommendations={recs} diagnosis="MCI" />

// Progress Chart - Cognitive trends
<ProgressChart data={historicalData} />
```

## 🔌 API Endpoints

*Note: Backend API needs to be implemented*

```bash
# Single Prediction
POST /api/predict
Content-Type: application/json

{
  "patient_data": {
    "Age": 72,
    "MMSE_Score": 20,
    "MoCA_Score": 19,
    "APOE4_Alleles": 1,
    "Years_Education": 12,
    "Memory_Complaints": 6,
    "Functional_Decline": 4,
    "Depression_Score": 10,
    "Sleep_Quality": 5,
    "Cardiovascular_Health": 5,
    "Diabetes": 1,
    "Hypertension": 1
  },
  "model_name": "random_forest"
}

Response:
{
  "success": true,
  "diagnosis": "Mild Cognitive Impairment",
  "diagnosis_code": 1,
  "confidence": 0.85,
  "probabilities": {
    "Normal Cognition": 0.12,
    "Mild Cognitive Impairment": 0.85,
    "Dementia": 0.03
  },
  "model_used": "random_forest"
}
```

## 💾 Technology Stack

### Backend
- **Python 3.8+**
- **scikit-learn 1.3** - ML models
- **TensorFlow 2.13** - Neural network
- **pandas 2.0** - Data processing
- **numpy 1.24** - Numerical computing

### Frontend
- **React 18.2** - UI framework
- **Vite 4.4** - Build tool
- **Tailwind CSS 3.3** - Styling
- **React Router 6** - Navigation
- **Zustand 4.3** - State management
- **Axios 1.4** - HTTP client
- **Recharts 2.7** - Data visualization

## 📖 Usage Examples

### Making Predictions (Python)

```python
from ml_model.predict import PredictionAPI

# Initialize API
api = PredictionAPI()
api.load_models()

# Make prediction
patient = {
    "Age": 72,
    "MMSE_Score": 20,
    "MoCA_Score": 19,
    "APOE4_Alleles": 1,
    "Years_Education": 12,
    "Memory_Complaints": 6,
    "Functional_Decline": 4,
    "Depression_Score": 10,
    "Sleep_Quality": 5,
    "Cardiovascular_Health": 5,
    "Diabetes": 1,
    "Hypertension": 1,
}

result = api.predict_from_dict(patient, "random_forest")
print(f"Diagnosis: {result['diagnosis']}")
print(f"Confidence: {result['confidence']:.2%}")
```

### Using Frontend

1. Open http://localhost:3000
2. Navigate to Assessment page
3. Fill in patient information
4. Click "Run Assessment"
5. View diagnosis, probabilities, and recommendations

## ⚠️ Disclaimer

**IMPORTANT CLINICAL CONSIDERATIONS:**

🔴 **This is a prototype/research tool, NOT for clinical diagnosis**

- Trained on **synthetic data**, not real patient records
- Should be used as a **screening tool only**
- Requires **validation** with real clinical data
- Always requires **professional medical evaluation**
- Complementary to, NOT replacement for, clinical assessment
- For research and educational purposes

**Before Clinical Use:**
1. Validate with real patient cohorts
2. Conduct formal clinical trials
3. Obtain regulatory approval (FDA, EMA)
4. Implement proper data privacy (HIPAA, GDPR)
5. Train healthcare professionals

## 🔄 Branches

- **main** - Stable releases
- **ml-model-dev** - ML model development
- **frontend-ui-dev** - Frontend UI development
- **api-dev** - Backend API (to be created)

## 🛣️ Development Roadmap

### Phase 1: ✅ Foundation
- [x] ML models (4 classifiers)
- [x] React frontend UI
- [ ] Flask/FastAPI backend

### Phase 2: 📋 Enhancement
- [ ] Patient management system
- [ ] Assessment history tracking
- [ ] Progress reports
- [ ] Caregiver portal

### Phase 3: 🚀 Advanced
- [ ] Real patient data validation
- [ ] Mobile app (React Native)
- [ ] Explainability features (SHAP, LIME)
- [ ] Integration with EHR systems
- [ ] Multi-language support

### Phase 4: 🏥 Clinical Deployment
- [ ] HIPAA/GDPR compliance
- [ ] FDA clearance process
- [ ] Healthcare provider training
- [ ] Patient-facing app

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

MIT License - See LICENSE file for details

## 📞 Support & Contact

- **Issues**: [GitHub Issues](https://github.com/Afsu03/Alzheimer-s-Prediction-Patient-Support-System/issues)
- **Discussions**: [GitHub Discussions](https://github.com/Afsu03/Alzheimer-s-Prediction-Patient-Support-System/discussions)
- **Email**: afsuanish03@gmail.com

## 🙏 Acknowledgments

- MMSE: Folstein et al. (1975)
- MoCA: Nasreddine et al. (2005)
- APOE4 & Alzheimer's: Saunders et al. (1993)
- scikit-learn documentation
- TensorFlow/Keras community

## 📚 References

- [Alzheimer's Association - Statistics](https://www.alz.org/)
- [MMSE Assessment Tool](https://en.wikipedia.org/wiki/Mini-Cog)
- [MoCA Assessment](https://www.mocatest.org/)
- [Machine Learning in Healthcare](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6983961/)

---

**Last Updated**: August 3, 2026

**Status**: 🟡 Beta (ML + Frontend Complete, API Pending)
