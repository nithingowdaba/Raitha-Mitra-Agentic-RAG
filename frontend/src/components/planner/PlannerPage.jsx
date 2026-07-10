import React, { useState, useCallback } from 'react';
import { t } from '../../i18n/translations';
import PlannerForm from './PlannerForm';
import PlannerResults from './PlannerResults';
import PlannerInsights from './PlannerInsights';

const DEFAULT_FORM_DATA = {
  district: '',
  total_land: 0,
  cultivated_land: 0,
  free_land: 0,
  current_crops: '',
  irrigation: 'Available',
  water_source: '',
  soil_type: '',
  capital_available: 0,
  existing_livestock: '',
  existing_infrastructure: []
};

function PlannerPage({ language }) {
  const [formData, setFormData] = useState(DEFAULT_FORM_DATA);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const handleSubmit = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch('/income-planner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, language })
      });
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error('Failed to fetch planner results:', error);
    } finally {
      setLoading(false);
    }
  }, [formData, language]);

  return (
    <div className="planner-layout">
      <div className="planner-left">
        <PlannerForm
          formData={formData}
          setFormData={setFormData}
          onSubmit={handleSubmit}
          loading={loading}
          currentStep={currentStep}
          setCurrentStep={setCurrentStep}
          language={language}
        />
      </div>

      <div className="planner-center">
        {results ? (
          <PlannerResults results={results} language={language} />
        ) : (
          <PlannerEmpty language={language} />
        )}
      </div>

      <div className="planner-right">
        {results && results.summary && (
          <PlannerInsights summary={results.summary} language={language} />
        )}
      </div>
    </div>
  );
}

function PlannerEmpty({ language }) {
  return (
    <div className="planner-empty">
      <div className="planner-empty-illustration">
        <span className="planner-empty-emoji">🌾</span>
        <span className="planner-empty-emoji-secondary">📊</span>
      </div>
      <h3 className="planner-empty-title">
        {t('planner.emptyTitle', language)}
      </h3>
      <p className="planner-empty-description">
        {t('planner.emptyDescription', language)}
      </p>
    </div>
  );
}

export default PlannerPage;
