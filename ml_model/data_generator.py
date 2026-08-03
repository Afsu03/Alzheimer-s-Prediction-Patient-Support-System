"""Generate synthetic Alzheimer's patient data for model training."""

import numpy as np
import pandas as pd
from sklearn.preprocessing import StandardScaler


class AlzheimersDataGenerator:
    """Generate realistic synthetic data for Alzheimer's prediction."""

    # MMSE scores: 24-30 = Normal, 18-23 = Mild Cognitive Impairment, 0-17 = Dementia
    # MoCA scores: 26-30 = Normal, 18-25 = Mild Cognitive Impairment, <18 = Dementia

    def __init__(self, seed=42):
        np.random.seed(seed)
        self.scaler = StandardScaler()

    def generate_dataset(self, n_samples=500):
        """
        Generate synthetic Alzheimer's patient dataset.

        Features:
        - age: Patient age (40-90)
        - mmse_score: Mini Mental State Exam score (0-30)
        - moca_score: Montreal Cognitive Assessment score (0-30)
        - apoe_e4_alleles: APOE4 alleles count (0-2) - genetic risk factor
        - years_education: Years of formal education (6-20)
        - memory_complaints: Self-reported memory issues (0-10)
        - functional_decline: Decline in activities of daily living (0-10)
        - depression_score: PHQ-9 depression score (0-27)
        - sleep_quality: Sleep quality score (1-10)
        - cardiovascular_health: Cardiovascular condition score (1-10)
        - diabetes: Binary indicator (0/1)
        - hypertension: Binary indicator (0/1)

        Labels:
        - 0: Normal cognition
        - 1: Mild Cognitive Impairment (MCI)
        - 2: Dementia (Alzheimer's)
        """

        data = []
        labels = []

        # Generate Normal Cognition samples (label 0)
        for _ in range(n_samples // 3):
            age = np.random.normal(55, 8)  # Younger, more variation
            mmse_score = np.random.normal(27, 1.5)  # High scores
            moca_score = np.random.normal(27, 1.5)
            apoe_e4 = np.random.binomial(2, 0.2)  # Lower genetic risk
            years_edu = np.random.normal(14, 3)
            memory_complaints = np.random.normal(1, 1.5)
            functional_decline = np.random.normal(0.5, 0.8)
            depression = np.random.normal(3, 2)
            sleep = np.random.normal(7.5, 1.5)
            cardio_health = np.random.normal(7, 1.5)
            diabetes = np.random.binomial(1, 0.15)
            hypertension = np.random.binomial(1, 0.20)

            data.append(
                [
                    age,
                    mmse_score,
                    moca_score,
                    apoe_e4,
                    years_edu,
                    memory_complaints,
                    functional_decline,
                    depression,
                    sleep,
                    cardio_health,
                    diabetes,
                    hypertension,
                ]
            )
            labels.append(0)

        # Generate Mild Cognitive Impairment samples (label 1)
        for _ in range(n_samples // 3):
            age = np.random.normal(70, 7)
            mmse_score = np.random.normal(20.5, 2)  # Mid-range scores
            moca_score = np.random.normal(21, 2)
            apoe_e4 = np.random.binomial(2, 0.45)  # Moderate genetic risk
            years_edu = np.random.normal(12, 3)
            memory_complaints = np.random.normal(5.5, 2)
            functional_decline = np.random.normal(3.5, 2)
            depression = np.random.normal(8, 3)
            sleep = np.random.normal(5.5, 2)
            cardio_health = np.random.normal(5, 2)
            diabetes = np.random.binomial(1, 0.35)
            hypertension = np.random.binomial(1, 0.40)

            data.append(
                [
                    age,
                    mmse_score,
                    moca_score,
                    apoe_e4,
                    years_edu,
                    memory_complaints,
                    functional_decline,
                    depression,
                    sleep,
                    cardio_health,
                    diabetes,
                    hypertension,
                ]
            )
            labels.append(1)

        # Generate Dementia samples (label 2)
        for _ in range(n_samples - 2 * (n_samples // 3)):
            age = np.random.normal(78, 6)  # Older age
            mmse_score = np.random.normal(14, 3)  # Low scores
            moca_score = np.random.normal(13.5, 3)
            apoe_e4 = np.random.binomial(2, 0.65)  # High genetic risk
            years_edu = np.random.normal(10, 3)
            memory_complaints = np.random.normal(8.5, 1.5)
            functional_decline = np.random.normal(8, 1.5)
            depression = np.random.normal(14, 4)
            sleep = np.random.normal(4, 2)
            cardio_health = np.random.normal(3.5, 2)
            diabetes = np.random.binomial(1, 0.50)
            hypertension = np.random.binomial(1, 0.60)

            data.append(
                [
                    age,
                    mmse_score,
                    moca_score,
                    apoe_e4,
                    years_edu,
                    memory_complaints,
                    functional_decline,
                    depression,
                    sleep,
                    cardio_health,
                    diabetes,
                    hypertension,
                ]
            )
            labels.append(2)

        # Create DataFrame
        feature_names = [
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

        X = pd.DataFrame(data, columns=feature_names)
        y = pd.Series(labels, name="Diagnosis")

        # Clip values to realistic ranges
        X["Age"] = X["Age"].clip(40, 90)
        X["MMSE_Score"] = X["MMSE_Score"].clip(0, 30)
        X["MoCA_Score"] = X["MoCA_Score"].clip(0, 30)
        X["Years_Education"] = X["Years_Education"].clip(6, 20)
        X["Memory_Complaints"] = X["Memory_Complaints"].clip(0, 10)
        X["Functional_Decline"] = X["Functional_Decline"].clip(0, 10)
        X["Depression_Score"] = X["Depression_Score"].clip(0, 27)
        X["Sleep_Quality"] = X["Sleep_Quality"].clip(1, 10)
        X["Cardiovascular_Health"] = X["Cardiovascular_Health"].clip(1, 10)

        return X, y

    def get_feature_descriptions(self):
        """Return descriptions of features for interpretability."""
        return {
            "Age": "Patient age in years",
            "MMSE_Score": "Mini Mental State Exam (0-30, higher is better)",
            "MoCA_Score": "Montreal Cognitive Assessment (0-30, higher is better)",
            "APOE4_Alleles": "Number of APOE4 alleles (0-2, genetic risk factor)",
            "Years_Education": "Years of formal education",
            "Memory_Complaints": "Self-reported memory issues (0-10)",
            "Functional_Decline": "Decline in daily activities (0-10)",
            "Depression_Score": "PHQ-9 depression assessment (0-27)",
            "Sleep_Quality": "Sleep quality rating (1-10)",
            "Cardiovascular_Health": "Cardiovascular condition (1-10, higher is better)",
            "Diabetes": "Presence of diabetes (0=No, 1=Yes)",
            "Hypertension": "Presence of hypertension (0=No, 1=Yes)",
        }
