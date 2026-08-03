import React, { useState } from 'react';
import StatCard from '../components/StatCard';
import ProgressChart from '../components/ProgressChart';
import { Users, Activity, TrendingUp, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const [stats] = useState({
    totalPatients: 24,
    assessmentsThisWeek: 8,
    avgConfidence: 87.5,
    flaggedForReview: 3,
  });

  const [chartData] = useState([
    { date: 'Week 1', mmse_score: 26, moca_score: 27 },
    { date: 'Week 2', mmse_score: 25, moca_score: 26 },
    { date: 'Week 3', mmse_score: 24, moca_score: 25 },
    { date: 'Week 4', mmse_score: 23, moca_score: 24 },
  ]);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Dashboard</h1>
          <p className="text-lg text-slate-600">Welcome back! Here's your patient overview</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={Users}
            label="Total Patients"
            value={stats.totalPatients}
            trend="+3 this month"
            color="primary"
          />
          <StatCard
            icon={Activity}
            label="Assessments This Week"
            value={stats.assessmentsThisWeek}
            trend="+2 from last week"
            color="success"
          />
          <StatCard
            icon={TrendingUp}
            label="Average Confidence"
            value={`${stats.avgConfidence}%`}
            trend="Stable"
            color="primary"
          />
          <StatCard
            icon={AlertCircle}
            label="Flagged for Review"
            value={stats.flaggedForReview}
            trend="Requires attention"
            color="warning"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProgressChart data={chartData} title="Cognitive Assessment Trends" />
          
          {/* Recent Assessments */}
          <div className="card">
            <div className="card-header">
              <h3 className="font-semibold text-slate-900">Recent Assessments</h3>
            </div>
            <div className="card-body">
              <div className="space-y-4">
                {[
                  { name: 'John Doe', diagnosis: 'Normal Cognition', confidence: 92 },
                  { name: 'Jane Smith', diagnosis: 'Mild Cognitive Impairment', confidence: 78 },
                  { name: 'Robert Johnson', diagnosis: 'Normal Cognition', confidence: 85 },
                ].map((assessment, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="font-medium text-slate-900">{assessment.name}</p>
                      <p className="text-sm text-slate-500">{assessment.diagnosis}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-slate-900">{assessment.confidence}%</p>
                      <p className="text-xs text-slate-500">Confidence</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
