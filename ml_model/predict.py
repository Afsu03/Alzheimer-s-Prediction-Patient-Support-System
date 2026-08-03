"""API module for making predictions with trained models."""

import numpy as np
import pandas as pd
from alzheimers_classifier import AlzheimersClassifier
import joblib
from tensorflow import keras


class PredictionAPI:
    """API for Alzheimer's prediction inference."""

    def __init__(self):
        self.classifier = AlzheimersClassifier()
        self.feature_names = [
            "Age",
            "MMSE_Score",
            "MoCA_Score",
            "APOE4_Alleles",
            "Years_Education",
            "Memory_Complaints",
            "Functional_Decline",
            "Depression_Score",
            "Sleep_Quality",
            "Cardiovascular_Health",
            "Diabetes",
            "Hypertension",
        ]
        self.diagnosis_labels = {
            0: "Normal Cognition",
            1: "Mild Cognitive Impairment",
            2: "Dementia",
        }

    def load_models(self, model_dir="models"):
        """Load all trained models."""
        try:
            self.classifier.load_model(
                "logistic_regression", f"{model_dir}/logistic_regression.pkl"
            )
            self.classifier.load_model(
                "random_forest", f"{model_dir}/random_forest.pkl"
            )
            self.classifier.load_model(
                "gradient_boosting", f"{model_dir}/gradient_boosting.pkl"
            )
            self.classifier.load_model(
                "neural_network", f"{model_dir}/neural_network.h5"
            )
            print("All models loaded successfully!")
            return True
        except Exception as e:
            print(f"Error loading models: {e}")
            return False

    def predict_from_dict(self, patient_data, model_name="random_forest"):
        """
        Make prediction from patient data dictionary.

        Args:
            patient_data: Dictionary with patient features
            model_name: Name of model to use

        Returns:
            Dictionary with prediction results
        """
        try:
            # Convert to DataFrame
            df = pd.DataFrame([patient_data])

            # Ensure correct feature order and presence
            df = df[self.feature_names]

            # Make prediction
            prediction, probabilities = self.classifier.predict(
                df.values, model_name
            )

            result = {
                "success": True,
                "diagnosis": self.diagnosis_labels[prediction[0]],
                "diagnosis_code": int(prediction[0]),
                "confidence": float(probabilities[0].max()),
                "probabilities": {
                    self.diagnosis_labels[i]: float(prob)
                    for i, prob in enumerate(probabilities[0])
                },
                "model_used": model_name,
            }
            return result
        except Exception as e:
            return {"success": False, "error": str(e)}

    def predict_batch(self, patients_list, model_name="random_forest"):
        """
        Make batch predictions for multiple patients.

        Args:
            patients_list: List of dictionaries with patient data
            model_name: Name of model to use

        Returns:
            List of prediction results
        """
        results = []
        for patient_data in patients_list:
            result = self.predict_from_dict(patient_data, model_name)
            results.append(result)
        return results

    def get_model_info(self):
        """Get information about available models."""
        return self.classifier.get_model_info()


def demo_predictions():
    """Demo function with example patients."""
    print("\n" + "="*70)
    print("ALZHEIMER'S PREDICTION API - DEMO")
    print("="*70)

    api = PredictionAPI()

    # Load models
    print("\nLoading trained models...")
    if not api.load_models():
        print("Failed to load models. Make sure to run train.py first.")
        return

    # Example patients
    patients = [
        {
            "Age": 60,
            "MMSE_Score": 28,
            "MoCA_Score": 27,
            "APOE4_Alleles": 0,
            "Years_Education": 16,
            "Memory_Complaints": 1,
            "Functional_Decline": 0,
            "Depression_Score": 2,
            "Sleep_Quality": 8,
            "Cardiovascular_Health": 8,
            "Diabetes": 0,
            "Hypertension": 0,
        },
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
            "Hypertension": 1,
        },
        {
            "Age": 80,
            "MMSE_Score": 10,
            "MoCA_Score": 9,
            "APOE4_Alleles": 2,
            "Years_Education": 10,
            "Memory_Complaints": 9,
            "Functional_Decline": 8,
            "Depression_Score": 16,
            "Sleep_Quality": 3,
            "Cardiovascular_Health": 3,
            "Diabetes": 1,
            "Hypertension": 1,
        },
    ]

    print("\nMaking predictions for 3 example patients...")
    print("="*70)

    results = api.predict_batch(patients, "random_forest")

    for i, result in enumerate(results, 1):
        print(f"\nPatient {i}:")
        print(f"  Diagnosis: {result['diagnosis']}")
        print(f"  Confidence: {result['confidence']:.2%}")
        print(f"  Probabilities:")
        for label, prob in result["probabilities"].items():
            print(f"    - {label}: {prob:.2%}")

    print("\n" + "="*70)
    print("Demo completed!")


if __name__ == "__main__":
    demo_predictions()
