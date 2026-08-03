"""Alzheimer's prediction classification models using scikit-learn and TensorFlow."""

import numpy as np
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import cross_val_score, cross_validate
from sklearn.metrics import (
    classification_report,
    confusion_matrix,
    accuracy_score,
    roc_auc_score,
    f1_score,
)
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
import joblib


class AlzheimersClassifier:
    """Multi-model approach for Alzheimer's prediction."""

    def __init__(self):
        self.scaler = StandardScaler()
        self.models = {}
        self.trained = False
        self.label_map = {0: "Normal Cognition", 1: "Mild Cognitive Impairment", 2: "Dementia"}

    def train_logistic_regression(self, X_train, y_train):
        """Train Logistic Regression model."""
        print("\n" + "="*60)
        print("Training Logistic Regression Model")
        print("="*60)

        model = LogisticRegression(
            max_iter=1000,
            multi_class="multinomial",
            random_state=42,
            class_weight="balanced",
        )
        model.fit(X_train, y_train)
        self.models["logistic_regression"] = model

        # Evaluate
        train_score = model.score(X_train, y_train)
        print(f"Training Accuracy: {train_score:.4f}")
        return model

    def train_random_forest(self, X_train, y_train):
        """Train Random Forest model."""
        print("\n" + "="*60)
        print("Training Random Forest Model")
        print("="*60)

        model = RandomForestClassifier(
            n_estimators=100,
            max_depth=15,
            min_samples_split=5,
            min_samples_leaf=2,
            random_state=42,
            class_weight="balanced",
            n_jobs=-1,
        )
        model.fit(X_train, y_train)
        self.models["random_forest"] = model

        # Evaluate
        train_score = model.score(X_train, y_train)
        print(f"Training Accuracy: {train_score:.4f}")

        # Feature importance
        self._print_feature_importance(model, X_train.columns)
        return model

    def train_gradient_boosting(self, X_train, y_train):
        """Train Gradient Boosting model."""
        print("\n" + "="*60)
        print("Training Gradient Boosting Model")
        print("="*60)

        model = GradientBoostingClassifier(
            n_estimators=100,
            learning_rate=0.1,
            max_depth=5,
            min_samples_split=5,
            min_samples_leaf=2,
            random_state=42,
        )
        model.fit(X_train, y_train)
        self.models["gradient_boosting"] = model

        # Evaluate
        train_score = model.score(X_train, y_train)
        print(f"Training Accuracy: {train_score:.4f}")

        # Feature importance
        self._print_feature_importance(model, X_train.columns)
        return model

    def train_neural_network(self, X_train, y_train, epochs=50, batch_size=32):
        """Train TensorFlow/Keras neural network model."""
        print("\n" + "="*60)
        print("Training Neural Network Model (TensorFlow/Keras)")
        print("="*60)

        input_dim = X_train.shape[1]
        num_classes = len(np.unique(y_train))

        model = keras.Sequential(
            [
                layers.Input(shape=(input_dim,)),
                layers.Dense(64, activation="relu"),
                layers.Dropout(0.3),
                layers.Dense(32, activation="relu"),
                layers.Dropout(0.3),
                layers.Dense(16, activation="relu"),
                layers.Dropout(0.2),
                layers.Dense(num_classes, activation="softmax"),
            ]
        )

        model.compile(
            optimizer="adam",
            loss="sparse_categorical_crossentropy",
            metrics=["accuracy"],
        )

        # Convert labels to numpy if needed
        y_train_array = np.array(y_train)

        history = model.fit(
            X_train,
            y_train_array,
            epochs=epochs,
            batch_size=batch_size,
            validation_split=0.2,
            verbose=0,
        )

        self.models["neural_network"] = model
        print(f"\nTraining complete!")
        print(
            f"Final Training Accuracy: {history.history['accuracy'][-1]:.4f}"
        )
        print(
            f"Final Validation Accuracy: {history.history['val_accuracy'][-1]:.4f}"
        )

        return model

    def _print_feature_importance(self, model, feature_names, top_n=10):
        """Print top N important features."""
        importances = model.feature_importances_
        indices = np.argsort(importances)[::-1][:top_n]
        print("\nTop 10 Most Important Features:")
        for i, idx in enumerate(indices, 1):
            print(f"{i}. {feature_names[idx]}: {importances[idx]:.4f}")

    def evaluate_all_models(self, X_test, y_test):
        """Evaluate all trained models."""
        print("\n" + "="*60)
        print("MODEL EVALUATION ON TEST SET")
        print("="*60)

        results = {}

        for model_name, model in self.models.items():
            print(f"\n{model_name.upper()}:")
            print("-" * 60)

            if model_name == "neural_network":
                y_pred = np.argmax(model.predict(X_test, verbose=0), axis=1)
            else:
                y_pred = model.predict(X_test)

            accuracy = accuracy_score(y_test, y_pred)
            print(f"Accuracy: {accuracy:.4f}")
            print(f"\nClassification Report:")
            print(
                classification_report(
                    y_test, y_pred, target_names=list(self.label_map.values())
                )
            )
            print(f"\nConfusion Matrix:")
            cm = confusion_matrix(y_test, y_pred)
            print(cm)

            results[model_name] = {"accuracy": accuracy, "predictions": y_pred}

        return results

    def predict(self, X, model_name="random_forest"):
        """Make predictions using specified model."""
        if model_name not in self.models:
            raise ValueError(
                f"Model '{model_name}' not trained. Available: {list(self.models.keys())}"
            )

        model = self.models[model_name]

        if model_name == "neural_network":
            predictions = np.argmax(model.predict(X, verbose=0), axis=1)
            probabilities = model.predict(X, verbose=0)
        else:
            predictions = model.predict(X)
            probabilities = model.predict_proba(X)

        return predictions, probabilities

    def predict_single(self, X_single, model_name="random_forest"):
        """Make prediction for a single patient."""
        if len(X_single.shape) == 1:
            X_single = X_single.reshape(1, -1)

        predictions, probabilities = self.predict(X_single, model_name)

        result = {
            "diagnosis": self.label_map[predictions[0]],
            "diagnosis_code": int(predictions[0]),
            "confidence": float(probabilities[0].max()),
            "probabilities": {
                self.label_map[i]: float(prob)
                for i, prob in enumerate(probabilities[0])
            },
        }

        return result

    def save_model(self, model_name, filepath):
        """Save model to disk."""
        if model_name not in self.models:
            raise ValueError(f"Model '{model_name}' not trained.")

        model = self.models[model_name]

        if model_name == "neural_network":
            model.save(filepath)
        else:
            joblib.dump(model, filepath)

        print(f"Model '{model_name}' saved to {filepath}")

    def load_model(self, model_name, filepath):
        """Load model from disk."""
        if model_name == "neural_network":
            model = keras.models.load_model(filepath)
        else:
            model = joblib.load(filepath)

        self.models[model_name] = model
        print(f"Model '{model_name}' loaded from {filepath}")

    def get_model_info(self):
        """Get information about trained models."""
        info = {}
        for model_name, model in self.models.items():
            if model_name == "neural_network":
                info[model_name] = {
                    "type": "TensorFlow/Keras Neural Network",
                    "layers": len(model.layers),
                    "parameters": model.count_params(),
                }
            else:
                info[model_name] = {
                    "type": type(model).__name__,
                    "parameters": model.get_params(),
                }
        return info
