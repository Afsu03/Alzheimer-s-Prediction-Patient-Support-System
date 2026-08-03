import create from 'zustand';

const useStore = create((set) => ({
  // Patient data
  patients: [],
  setPatients: (patients) => set({ patients }),
  addPatient: (patient) => set((state) => ({
    patients: [...state.patients, patient],
  })),
  updatePatient: (id, updates) => set((state) => ({
    patients: state.patients.map((p) => (p.id === id ? { ...p, ...updates } : p)),
  })),

  // Current patient
  currentPatient: null,
  setCurrentPatient: (patient) => set({ currentPatient: patient }),

  // UI state
  isLoading: false,
  setIsLoading: (loading) => set({ isLoading: loading }),

  error: null,
  setError: (error) => set({ error }),
  clearError: () => set({ error: null }),

  // Predictions
  predictions: {},
  setPrediction: (patientId, prediction) => set((state) => ({
    predictions: { ...state.predictions, [patientId]: prediction },
  })),
}));

export default useStore;
