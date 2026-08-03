import React from 'react';
import { Loader } from 'lucide-react';

const DiagnosisCard = ({ diagnosis, confidence, probabilities, isLoading }) => {
  if (isLoading) {
    return (
      <div className="card">
        <div className="card-body flex items-center justify-center py-12">
          <Loader className="w-8 h-8 animate-spin text-primary-600" />
          <p className="ml-3 text-slate-600">Analyzing patient data...</p>
        </div>
      </div>
    );
  }

  if (!diagnosis) return null;

  const diagnosisColors = {
    'Normal Cognition': {
      bg: 'bg-green-50',
      border: 'border-green-200',
      badge: 'bg-green-100 text-green-800',
      text: 'text-green-700',
    },
    'Mild Cognitive Impairment': {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      badge: 'bg-yellow-100 text-yellow-800',
      text: 'text-yellow-700',
    },
    Dementia: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      badge: 'bg-red-100 text-red-800',
      text: 'text-red-700',
    },
  };

  const colors = diagnosisColors[diagnosis] || diagnosisColors['Normal Cognition'];

  return (
    <div className={`card border-2 ${colors.border} ${colors.bg} animate-fade-in`}>
      <div className="card-body">
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-sm text-slate-600 mb-2">Diagnosis</p>
            <h2 className={`text-3xl font-bold ${colors.text}`}>{diagnosis}</h2>
          </div>
          <div className={`px-4 py-2 rounded-full ${colors.badge} font-semibold text-sm`}>
            {(confidence * 100).toFixed(1)}% Confidence
          </div>
        </div>

        {/* Confidence Meter */}
        <div className="mb-6">
          <p className="text-sm font-medium text-slate-700 mb-2">Confidence Level</p>
          <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                confidence > 0.8
                  ? 'bg-green-500'
                  : confidence > 0.6
                  ? 'bg-yellow-500'
                  : 'bg-red-500'
              }`}
              style={{ width: `${confidence * 100}%` }}
            />
          </div>
        </div>

        {/* Probability Distribution */}
        {probabilities && (
          <div>
            <p className="text-sm font-medium text-slate-700 mb-3">Diagnosis Probabilities</p>
            <div className="space-y-2">
              {Object.entries(probabilities).map(([label, prob]) => (
                <div key={label}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-slate-600">{label}</span>
                    <span className="text-sm font-semibold text-slate-900">
                      {(prob * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                      className="h-full bg-primary-500 rounded-full transition-all duration-500"
                      style={{ width: `${prob * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiagnosisCard;
