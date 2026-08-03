import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const AssessmentForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    Age: '',
    MMSE_Score: '',
    MoCA_Score: '',
    APOE4_Alleles: '',
    Years_Education: '',
    Memory_Complaints: '',
    Functional_Decline: '',
    Depression_Score: '',
    Sleep_Quality: '',
    Cardiovascular_Health: '',
    Diabetes: 0,
    Hypertension: 0,
  });

  const [expandedSections, setExpandedSections] = useState({
    cognitive: true,
    genetic: false,
    lifestyle: false,
    health: false,
  });

  const handleInputChange = (e) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target.checked ? 1 : 0) : parseFloat(value) || value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const FormSection = ({ title, icon, section, children }) => (
    <div className="card mb-4">
      <button
        type="button"
        onClick={() => toggleSection(section)}
        className="card-header w-full flex items-center justify-between hover:bg-slate-50 transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-2">
          <span className="text-2xl">{icon}</span>
          <h3 className="font-semibold text-slate-900">{title}</h3>
        </div>
        <ChevronDown
          className={`w-5 h-5 text-slate-600 transition-transform ${
            expandedSections[section] ? 'rotate-180' : ''
          }`}
        />
      </button>
      {expandedSections[section] && (
        <div className="card-body space-y-4">{children}</div>
      )}
    </div>
  );

  const FormField = ({ label, name, type = 'number', min, max, step, help }) => (
    <div>
      <label className="label" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        min={min}
        max={max}
        step={step || '1'}
        value={formData[name]}
        onChange={handleInputChange}
        className="input"
        required
      />
      {help && <p className="text-xs text-slate-500 mt-1">{help}</p>}
    </div>
  );

  const CheckboxField = ({ label, name, help }) => (
    <label className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 cursor-pointer">
      <input
        name={name}
        type="checkbox"
        checked={formData[name] === 1}
        onChange={handleInputChange}
        className="w-5 h-5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
      />
      <div>
        <p className="font-medium text-slate-900">{label}</p>
        {help && <p className="text-sm text-slate-500">{help}</p>}
      </div>
    </label>
  );

  return (
    <form onSubmit={handleSubmit} className="w-full">
      {/* Demographic Section */}
      <FormSection title="Basic Information" icon="👤" section="cognitive">
        <FormField
          label="Age (years)"
          name="Age"
          min="40"
          max="90"
          help="Patient age between 40-90 years"
        />
        <FormField
          label="Years of Education"
          name="Years_Education"
          min="6"
          max="20"
          help="Formal education duration"
        />
      </FormSection>

      {/* Cognitive Assessment */}
      <FormSection title="Cognitive Assessment" icon="🧠" section="cognitive">
        <FormField
          label="MMSE Score (0-30)"
          name="MMSE_Score"
          min="0"
          max="30"
          help="Mini Mental State Exam - Higher scores indicate better cognition"
        />
        <FormField
          label="MoCA Score (0-30)"
          name="MoCA_Score"
          min="0"
          max="30"
          help="Montreal Cognitive Assessment - Higher scores indicate better cognition"
        />
        <FormField
          label="Memory Complaints (0-10)"
          name="Memory_Complaints"
          min="0"
          max="10"
          step="0.5"
          help="Self-reported memory issues (0=none, 10=severe)"
        />
        <FormField
          label="Functional Decline (0-10)"
          name="Functional_Decline"
          min="0"
          max="10"
          step="0.5"
          help="Decline in daily living activities"
        />
      </FormSection>

      {/* Genetic Risk */}
      <FormSection title="Genetic Risk Factor" icon="🧬" section="genetic">
        <FormField
          label="APOE4 Alleles (0-2)"
          name="APOE4_Alleles"
          min="0"
          max="2"
          help="Number of APOE4 alleles (genetic risk for Alzheimer's)"
        />
      </FormSection>

      {/* Lifestyle Factors */}
      <FormSection title="Lifestyle & Mental Health" icon="🏃" section="lifestyle">
        <FormField
          label="Sleep Quality (1-10)"
          name="Sleep_Quality"
          min="1"
          max="10"
          step="0.5"
          help="Self-reported sleep quality"
        />
        <FormField
          label="Depression Score (0-27)"
          name="Depression_Score"
          min="0"
          max="27"
          help="PHQ-9 depression assessment score"
        />
      </FormSection>

      {/* Health Conditions */}
      <FormSection title="Health Conditions" icon="❤️" section="health">
        <FormField
          label="Cardiovascular Health (1-10)"
          name="Cardiovascular_Health"
          min="1"
          max="10"
          step="0.5"
          help="Self-rated cardiovascular condition (1=poor, 10=excellent)"
        />
        <CheckboxField
          name="Diabetes"
          label="Has Diabetes"
          help="Check if patient has diabetes diagnosis"
        />
        <CheckboxField
          name="Hypertension"
          label="Has Hypertension"
          help="Check if patient has high blood pressure diagnosis"
        />
      </FormSection>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading}
        className="btn btn-primary w-full mt-6"
      >
        {isLoading ? 'Analyzing...' : 'Run Assessment'}
      </button>
    </form>
  );
};

export default AssessmentForm;
