"""Main training script for Alzheimer's prediction models."""

import numpy as np
from sklearn.model_selection import train_test_split
from data_generator import AlzheimersDataGenerator
from alzheimers_classifier import AlzheimersClassifier
import os


def main():
    print("\n" + "="*70)
    print("ALZHEIMER'S PREDICTION - ML MODEL TRAINING PIPELINE")
    print("="*70)

    # Step 1: Generate synthetic dataset
    print("\nStep 1: Generating Synthetic Patient Dataset...")
    data_gen = AlzheimersDataGenerator(seed=42)
    X, y = data_gen.generate_dataset(n_samples=500)

    print(f"Dataset generated: {X.shape[0]} samples, {X.shape[1]} features")
    print(f"\nClass distribution:")
    for label in sorted(y.unique()):
        count = (y == label).sum()
        percentage = (count / len(y)) * 100
        label_name = {
            0: "Normal Cognition",
            1: "Mild Cognitive Impairment",
            2: "Dementia",
        }[label]
        print(f"  {label_name}: {count} samples ({percentage:.1f}%)")

    print(f"\nFeature Descriptions:")
    feature_desc = data_gen.get_feature_descriptions()
    for feat, desc in feature_desc.items():
        print(f"  • {feat}: {desc}")

    # Step 2: Prepare data
    print("\n" + "="*70)
    print("Step 2: Preparing Data for Training...")
    print("="*70)

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    print(f"Training set: {X_train.shape[0]} samples")
    print(f"Test set: {X_test.shape[0]} samples")

    # Step 3: Initialize classifier
    print("\n" + "="*70)
    print("Step 3: Training Multiple Models...")
    print("="*70)

    classifier = AlzheimersClassifier()

    # Train all models
    classifier.train_logistic_regression(X_train, y_train)
    classifier.train_random_forest(X_train, y_train)
    classifier.train_gradient_boosting(X_train, y_train)
    classifier.train_neural_network(X_train, y_train, epochs=50)

    # Step 4: Evaluate models
    print("\n" + "="*70)
    print("Step 4: Evaluating Models...")
    print("="*70)

    results = classifier.evaluate_all_models(X_test, y_test)

    # Step 5: Save models
    print("\n" + "="*70)
    print("Step 5: Saving Models...")
    print("="*70)

    os.makedirs("models", exist_ok=True)

    classifier.save_model("logistic_regression", "models/logistic_regression.pkl")
    classifier.save_model("random_forest", "models/random_forest.pkl")
    classifier.save_model("gradient_boosting", "models/gradient_boosting.pkl")
    classifier.save_model("neural_network", "models/neural_network.h5")

    # Step 6: Demo predictions
    print("\n" + "="*70)
    print("Step 6: Example Patient Predictions")
    print("="*70)

    # Example 1: Young, healthy patient
    print("\n--- Example 1: Healthy Middle-Aged Patient ---")
    patient1 = X_test.iloc[0:1]
    print(f"Patient Profile:")
    for col in patient1.columns:
        print(f"  {col}: {patient1[col].values[0]:.2f}")
    result1 = classifier.predict_single(patient1.values, "random_forest")
    print(f"\nPrediction (Random Forest):")
    print(f"  Diagnosis: {result1['diagnosis']}")
    print(f"  Confidence: {result1['confidence']:.2%}")
    print(f"  Probabilities:")
    for label, prob in result1["probabilities"].items():
        print(f"    - {label}: {prob:.2%}")

    # Example 2: Patient with possible MCI
    print("\n--- Example 2: Patient with Possible Cognitive Issues ---")
    patient2 = X_test.iloc[100:101]
    print(f"Patient Profile:")
    for col in patient2.columns:
        print(f"  {col}: {patient2[col].values[0]:.2f}")
    result2 = classifier.predict_single(patient2.values, "random_forest")
    print(f"\nPrediction (Random Forest):")
    print(f"  Diagnosis: {result2['diagnosis']}")
    print(f"  Confidence: {result2['confidence']:.2%}")
    print(f"  Probabilities:")
    for label, prob in result2["probabilities"].items():
        print(f"    - {label}: {prob:.2%}")

    print("\n" + "="*70)
    print("TRAINING PIPELINE COMPLETE!")
    print("="*70)
    print("\nModels saved in 'models/' directory:")
    print("  ✓ logistic_regression.pkl")
    print("  ✓ random_forest.pkl")
    print("  ✓ gradient_boosting.pkl")
    print("  ✓ neural_network.h5")
    print("\nReady for integration with frontend!")


if __name__ == "__main__":
    main()
