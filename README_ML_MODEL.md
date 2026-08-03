# Alzheimer's Prediction ML Model

## Overview

This module contains a complete machine learning pipeline for predicting Alzheimer's disease and cognitive decline using multiple classification algorithms.

## Features

### 12 Clinical Features

1. **Age** - Patient age in years (40-90)
2. **MMSE Score** - Mini Mental State Exam (0-30, higher is better)
3. **MoCA Score** - Montreal Cognitive Assessment (0-30, higher is better)
4. **APOE4 Alleles** - Genetic risk factor (0-2 copies)
5. **Years of Education** - Protective factor (6-20 years)
6. **Memory Complaints** - Self-reported issues (0-10 scale)
7. **Functional Decline** - ADL decline (0-10 scale)
8. **Depression Score** - PHQ-9 assessment (0-27)
9. **Sleep Quality** - Sleep rating (1-10 scale)
10. **Cardiovascular Health** - Heart/vascular condition (1-10 scale)
11. **Diabetes** - Presence of diabetes (Binary)
12. **Hypertension** - Presence of hypertension (Binary)

### 3-Class Classification

Models predict one of three diagnoses:

- **0: Normal Cognition** - Healthy cognitive function
- **1: Mild Cognitive Impairment (MCI)** - Noticeable decline but functional
- **2: Dementia (Alzheimer's)** - Significant cognitive and functional impairment

## Models Included

### 1. Logistic Regression
- **Type**: Linear classifier
- **Pros**: Fast, interpretable, probabilistic output
- **Use Case**: Baseline model, feature analysis

### 2. Random Forest
- **Type**: Ensemble of decision trees
- **Pros**: Handles non-linear relationships, feature importance, robust
- **Use Case**: Production model, balanced performance
- **Configuration**: 100 trees, max depth 15, balanced class weights

### 3. Gradient Boosting
- **Type**: Sequential ensemble learning
- **Pros**: High accuracy, captures complex patterns
- **Use Case**: High-performance predictions
- **Configuration**: 100 boosters, learning rate 0.1

### 4. Neural Network (TensorFlow/Keras)
- **Type**: Deep learning feedforward network
- **Architecture**:
  - Input layer: 12 features
  - Dense(64, relu) → Dropout(0.3)
  - Dense(32, relu) → Dropout(0.3)
  - Dense(16, relu) → Dropout(0.2)
  - Output layer: 3 neurons (softmax)
- **Use Case**: Complex pattern recognition

## Quick Start

### Installation

```bash
pip install -r requirements.txt
```

### Training Models

```bash
cd ml_model
python train.py
```

This will:
1. Generate 500 synthetic patient samples
2. Train all 4 models
3. Evaluate on test set
4. Display example predictions
5. Save models to `models/` directory

### Making Predictions

```bash
python predict.py
```

Demo predictions with 3 example patients.

### Using the Prediction API

```python
from predict import PredictionAPI

# Initialize API
api = PredictionAPI()
api.load_models()

# Make single prediction
patient_data = {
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

result = api.predict_from_dict(patient_data, model_name="random_forest")
print(f"Diagnosis: {result['diagnosis']}")
print(f"Confidence: {result['confidence']:.2%}")
```

## Model Architecture

```
ml_model/
├── data_generator.py          # Synthetic data generation
├── alzheimers_classifier.py   # Multi-model classifier
├── train.py                   # Training pipeline
├── predict.py                 # Inference API
└── models/                    # Trained model artifacts
    ├── logistic_regression.pkl
    ├── random_forest.pkl
    ├── gradient_boosting.pkl
    └── neural_network.h5
```

## Expected Performance

### Model Accuracy (on test set)

- **Logistic Regression**: ~75-80%
- **Random Forest**: ~85-90%
- **Gradient Boosting**: ~87-92%
- **Neural Network**: ~84-89%

*Note: Performance varies with data distribution and random seeds*

## Feature Importance (Random Forest)

Typically highest importance:
1. MMSE Score
2. MoCA Score
3. Age
4. Memory Complaints
5. Functional Decline

## Data Format

### Single Prediction Input
```json
{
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
}
```

### Prediction Output
```json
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

## Clinical Considerations

⚠️ **IMPORTANT DISCLAIMERS**:

1. This is a prototype model trained on synthetic data
2. For clinical use, requires validation with real patient data
3. Should be used as a screening tool, NOT diagnostic tool
4. Always requires clinical validation by medical professionals
5. Complementary to, not replacement for, professional assessment

## Next Steps

1. **Data Collection**: Gather real patient data (with proper consent)
2. **Model Validation**: Test on real clinical cohorts
3. **API Integration**: Connect to web frontend
4. **Caregiver Features**: Add progress tracking and recommendations
5. **Clinical Trial**: Formal evaluation with healthcare providers

## Contributing

To improve the model:

- Add real patient data (anonymized)
- Test additional algorithms
- Implement feature scaling optimizations
- Add explainability features (SHAP, LIME)
- Develop confidence calibration

## License

MIT License - See LICENSE file for details

## References

- MMSE: Folstein et al. (1975)
- MoCA: Nasreddine et al. (2005)
- APOE4 & Alzheimer's: Saunders et al. (1993)
- scikit-learn: Pedregosa et al. (2011)
- TensorFlow/Keras: Chollet et al. (2015)
