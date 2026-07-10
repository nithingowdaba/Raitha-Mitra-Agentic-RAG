import React from 'react';
import { t } from '../../i18n/translations';

const INSIGHT_CARDS = [
  {
    key: 'best_recommendation',
    className: 'insight-card-best',
    icon: '🏆',
    labelKey: 'planner.bestRecommendation'
  },
  {
    key: 'lowest_risk',
    className: 'insight-card-safe',
    icon: '🛡️',
    labelKey: 'planner.lowestRisk'
  },
  {
    key: 'lowest_investment',
    className: 'insight-card-budget',
    icon: '💰',
    labelKey: 'planner.lowestInvestment'
  },
  {
    key: 'fastest_return',
    className: 'insight-card-fast',
    icon: '⚡',
    labelKey: 'planner.fastestReturn'
  }
];

function PlannerInsights({ summary, language }) {
  if (!summary) return null;

  return (
    <div className="planner-insights">
      <h3 className="planner-insights-title">
        {t('planner.quickInsights', language)}
      </h3>

      {INSIGHT_CARDS.map(({ key, className, icon, labelKey }) => (
        <div key={key} className={`insight-card ${className}`}>
          <span className="insight-card-icon">{icon}</span>
          <span className="insight-card-label">{t(labelKey, language)}</span>
          <span className="insight-card-value">{summary[key]}</span>
        </div>
      ))}
    </div>
  );
}

export default PlannerInsights;
