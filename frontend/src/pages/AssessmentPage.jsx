import React, { useState } from 'react';
import AssessmentForm from '../components/AssessmentForm';
import DiagnosisCard from '../components/DiagnosisCard';
import RecommendationsList from '../components/RecommendationsList';
import Alert from '../components/Alert';
import { predictionAPI } from '../services/api';
import useStore from '../store/store';

const AssessmentPage = () => {
  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recommendations, setRecommendations] = useState([]);

  const handleAssessmentSubmit = async (formData) => {
    setIsLoading(true);
    setError(null);

    try {
      // Make prediction
      const result = await predictionAPI.predictPatient(formData, 'random_forest');

      setPrediction(result);

      // Get recommendations if successful
      if (result.success) {
        try {
          const recs = await predictionAPI.getRecommendations(result.diagnosis);
          setRecommendations(recs);
        } catch (err) {
          console.log('Recommendations not available yet');
        }
      }
    } catch (err) {
      setError({
        title: 'Assessment Error',
        message: err.message || 'Failed to process assessment. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Cognitive Assessment</h1>
          <p className="text-lg text-slate-600">
            Complete the assessment to receive a personalized cognitive evaluation
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-6">
            <Alert
              type="error"
              title={error.title}
              message={error.message}
              onClose={() => setError(null)}
            />
          </div>
        )}

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-1">
            <div className="card sticky top-24">
              <div className="card-header">
                <h2 className="font-semibold text-slate-900">Patient Information</h2>
              </div>
              <div className="card-body">
                <AssessmentForm onSubmit={handleAssessmentSubmit} isLoading={isLoading} />
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-2 space-y-6">
            {/* Diagnosis Card */}
            {prediction && (
              <>
                <DiagnosisCard
                  diagnosis={prediction.diagnosis}
                  confidence={prediction.confidence}
                  probabilities={prediction.probabilities}
                  isLoading={false}
                />

                {/* Recommendations */}
                {recommendations.length > 0 && (
                  <RecommendationsList
                    recommendations={recommendations}
                    diagnosis={prediction.diagnosis}
                  />
                )}

                {/* Next Steps */}
                <div className="card">
                  <div className="card-header">
                    <h3 className="font-semibold text-slate-900">Next Steps</h3>
                  </div>
                  <div className="card-body space-y-3">
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-sm font-semibold">
                        1
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Schedule Follow-up</p>
                        <p className="text-sm text-slate-600">Discuss results with your healthcare provider</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-sm font-semibold">
                        2
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Track Progress</p>
                        <p className="text-sm text-slate-600">Conduct regular assessments to monitor changes</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-sm font-semibold">
                        3
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">Implement Lifestyle Changes</p>
                        <p className="text-sm text-slate-600">Follow personalized recommendations from above</p>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* Empty State */}
            {!prediction && !isLoading && (
              <div className="card text-center py-16">
                <div className="text-5xl mb-4">📋</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  Start Your Assessment
                </h3>
                <p className="text-slate-600 max-w-md mx-auto">
                  Fill in the patient information form on the left to begin the cognitive assessment.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentPage;
