import React from 'react';
import { Heart, Brain, Activity, Moon, Pill } from 'lucide-react';

const RecommendationsList = ({ recommendations, diagnosis }) => {
  if (!recommendations || recommendations.length === 0) {
    return (
      <div className="card">
        <div className="card-body text-center text-slate-500">
          <p>No recommendations available</p>
        </div>
      </div>
    );
  }

  const icons = {
    exercise: <Activity className="w-5 h-5" />,
    cognitive: <Brain className="w-5 h-5" />,
    nutrition: <Heart className="w-5 h-5" />,
    sleep: <Moon className="w-5 h-5" />,
    medication: <Pill className="w-5 h-5" />,
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="font-semibold text-slate-900">Personalized Recommendations</h3>
        <p className="text-sm text-slate-500 mt-1">Based on {diagnosis} diagnosis</p>
      </div>
      <div className="card-body">
        <div className="space-y-4">
          {recommendations.map((rec, index) => (
            <div
              key={index}
              className="flex gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600">
                {icons[rec.category] || icons.activity}
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-slate-900">{rec.title}</h4>
                <p className="text-sm text-slate-600 mt-1">{rec.description}</p>
                {rec.frequency && (
                  <p className="text-xs text-slate-500 mt-2 font-semibold">
                    Frequency: {rec.frequency}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecommendationsList;
