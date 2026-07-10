import React from 'react';
import { t } from '../../i18n/translations';
import RecommendationCard from './RecommendationCard';

function PlannerResults({ results, language }) {
  const hasRecommendations =
    results &&
    results.recommendations &&
    results.recommendations.length > 0;

  if (!hasRecommendations) {
    return (
      <div className="planner-results">
        <div className="planner-results-empty">
          <span className="planner-results-empty-icon">📭</span>
          <p className="planner-results-empty-text">
            {t('planner.noRecommendations', language)}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="planner-results">
      <h2 className="planner-results-title">
        {t('planner.recommendationsTitle', language)}
      </h2>
      <div className="planner-results-grid">
        {results.recommendations.map((rec, i) => (
          <RecommendationCard
            key={i}
            recommendation={rec}
            language={language}
          />
        ))}
      </div>
    </div>
  );
}

export default PlannerResults;
