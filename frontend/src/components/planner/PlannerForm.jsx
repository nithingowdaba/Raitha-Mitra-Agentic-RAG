import React from 'react';
import { t } from '../../i18n/translations';

const IRRIGATION_OPTIONS = ['Available', 'Partially Available', 'Not Available'];

const INFRASTRUCTURE_OPTIONS = [
  'Dairy Shed',
  'Borewell',
  'Drip Irrigation',
  'Poultry Shed',
  'Tractor',
  'Farm Pond',
  'Storage Facility',
  'Greenhouse'
];

function PlannerForm({ formData, setFormData, onSubmit, loading, currentStep, setCurrentStep, language }) {
  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleInfrastructure = (item) => {
    setFormData(prev => {
      const current = prev.existing_infrastructure;
      const updated = current.includes(item)
        ? current.filter(i => i !== item)
        : [...current, item];
      return { ...prev, existing_infrastructure: updated };
    });
  };

  const handleNext = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form className="planner-form" onSubmit={handleSubmit}>
      <div className="planner-form-header">
        <h2>{t('planner.formTitle', language)}</h2>
      </div>

      <div className="planner-progress">
        {[1, 2, 3].map(step => (
          <div
            key={step}
            className={`planner-progress-step ${
              currentStep === step ? 'planner-progress-step-active' : ''
            } ${currentStep > step ? 'planner-progress-step-done' : ''}`}
          >
            <span className="planner-progress-step-number">{step}</span>
            <span className="planner-progress-step-label">
              {step === 1 && t('planner.stepLand', language)}
              {step === 2 && t('planner.stepFarm', language)}
              {step === 3 && t('planner.stepResources', language)}
            </span>
          </div>
        ))}
      </div>

      <div className="planner-step-content">
        {currentStep === 1 && (
          <StepLandDetails
            formData={formData}
            updateField={updateField}
            language={language}
          />
        )}
        {currentStep === 2 && (
          <StepFarmDetails
            formData={formData}
            updateField={updateField}
            language={language}
          />
        )}
        {currentStep === 3 && (
          <StepResources
            formData={formData}
            updateField={updateField}
            toggleInfrastructure={toggleInfrastructure}
            language={language}
          />
        )}
      </div>

      <div className="planner-form-actions">
        {currentStep > 1 && (
          <button
            type="button"
            className="planner-btn planner-btn-secondary"
            onClick={handleBack}
          >
            {t('planner.back', language)}
          </button>
        )}
        {currentStep < 3 && (
          <button
            type="button"
            className="planner-btn planner-btn-primary"
            onClick={handleNext}
          >
            {t('planner.next', language)}
          </button>
        )}
        {currentStep === 3 && (
          <button
            type="submit"
            className="planner-btn planner-btn-primary"
            disabled={loading}
          >
            {loading ? t('planner.submitting', language) : t('planner.submit', language)}
          </button>
        )}
      </div>
    </form>
  );
}

function StepLandDetails({ formData, updateField, language }) {
  return (
    <>
      <div className="form-group">
        <label className="form-label">{t('planner.district', language)}</label>
        <input
          type="text"
          className="form-input"
          value={formData.district}
          onChange={(e) => updateField('district', e.target.value)}
          placeholder={t('planner.districtPlaceholder', language)}
        />
      </div>

      <div className="form-group">
        <label className="form-label">{t('planner.totalLand', language)}</label>
        <input
          type="number"
          className="form-input"
          value={formData.total_land}
          onChange={(e) => updateField('total_land', parseFloat(e.target.value) || 0)}
          min="0"
          step="0.5"
        />
      </div>

      <div className="form-group">
        <label className="form-label">{t('planner.cultivatedLand', language)}</label>
        <input
          type="number"
          className="form-input"
          value={formData.cultivated_land}
          onChange={(e) => updateField('cultivated_land', parseFloat(e.target.value) || 0)}
          min="0"
          step="0.5"
        />
      </div>

      <div className="form-group">
        <label className="form-label">{t('planner.freeLand', language)}</label>
        <input
          type="number"
          className="form-input"
          value={formData.free_land}
          onChange={(e) => updateField('free_land', parseFloat(e.target.value) || 0)}
          min="0"
          step="0.5"
        />
      </div>
    </>
  );
}

function StepFarmDetails({ formData, updateField, language }) {
  return (
    <>
      <div className="form-group">
        <label className="form-label">{t('planner.currentCrops', language)}</label>
        <input
          type="text"
          className="form-input"
          value={formData.current_crops}
          onChange={(e) => updateField('current_crops', e.target.value)}
          placeholder={t('planner.currentCropsPlaceholder', language)}
        />
      </div>

      <div className="form-group">
        <label className="form-label">{t('planner.irrigation', language)}</label>
        <select
          className="form-select"
          value={formData.irrigation}
          onChange={(e) => updateField('irrigation', e.target.value)}
        >
          {IRRIGATION_OPTIONS.map(option => (
            <option key={option} value={option}>
              {t(`planner.irrigation${option.replace(/\s/g, '')}`, language)}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label className="form-label">{t('planner.waterSource', language)}</label>
        <input
          type="text"
          className="form-input"
          value={formData.water_source}
          onChange={(e) => updateField('water_source', e.target.value)}
          placeholder={t('planner.waterSourcePlaceholder', language)}
        />
      </div>

      <div className="form-group">
        <label className="form-label">{t('planner.soilType', language)}</label>
        <input
          type="text"
          className="form-input"
          value={formData.soil_type}
          onChange={(e) => updateField('soil_type', e.target.value)}
          placeholder={t('planner.soilTypePlaceholder', language)}
        />
      </div>
    </>
  );
}

function StepResources({ formData, updateField, toggleInfrastructure, language }) {
  return (
    <>
      <div className="form-group">
        <label className="form-label">{t('planner.capitalAvailable', language)}</label>
        <input
          type="number"
          className="form-input"
          value={formData.capital_available}
          onChange={(e) => updateField('capital_available', parseFloat(e.target.value) || 0)}
          min="0"
          step="1000"
        />
      </div>

      <div className="form-group">
        <label className="form-label">{t('planner.existingLivestock', language)}</label>
        <input
          type="text"
          className="form-input"
          value={formData.existing_livestock}
          onChange={(e) => updateField('existing_livestock', e.target.value)}
          placeholder={t('planner.existingLivestockPlaceholder', language)}
        />
      </div>

      <div className="form-group">
        <label className="form-label">{t('planner.existingInfrastructure', language)}</label>
        <div className="planner-checkbox-group">
          {INFRASTRUCTURE_OPTIONS.map(item => {
            const isChecked = formData.existing_infrastructure.includes(item);
            return (
              <button
                key={item}
                type="button"
                className={`planner-checkbox-item ${isChecked ? 'planner-checkbox-item-checked' : ''}`}
                onClick={() => toggleInfrastructure(item)}
              >
                {t(`planner.infra${item.replace(/\s/g, '')}`, language)}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default PlannerForm;
