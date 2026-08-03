import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const predictionAPI = {
  // Make prediction for a patient
  predictPatient: async (patientData, modelName = 'random_forest') => {
    try {
      const response = await api.post('/predict', {
        patient_data: patientData,
        model_name: modelName,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Batch predictions
  predictBatch: async (patients, modelName = 'random_forest') => {
    try {
      const response = await api.post('/predict/batch', {
        patients,
        model_name: modelName,
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get model info
  getModelInfo: async () => {
    try {
      const response = await api.get('/models/info');
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get recommendations based on diagnosis
  getRecommendations: async (diagnosis) => {
    try {
      const response = await api.get(`/recommendations/${diagnosis}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default api;
