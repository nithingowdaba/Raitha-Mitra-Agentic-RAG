import React from 'react';
import { t } from '../../i18n/translations';

function getRankClass(rank) {
  if (rank === 1) return 'rec-card-rank-1';
  if (rank === 2) return 'rec-card-rank-2';
  if (rank === 3) return 'rec-card-rank-3';
  return '';
}

function getRiskTagClass(riskLevel) {
  if (!riskLevel) return 'rec-card-tag';
  const lower = riskLevel.toLowerCase();
  if (lower.includes('low')) return 'rec-card-tag rec-card-tag-low';
  if (lower.includes('medium') || lower.includes('moderate')) return 'rec-card-tag rec-card-tag-medium';
  if (lower.includes('high')) return 'rec-card-tag rec-card-tag-high';
  return 'rec-card-tag';
}

function RecommendationCard({ recommendation, language }) {
  const {
    rank,
    name,
    suitability_score,
    why_it_matches,
    initial_investment,
    monthly_income,
    annual_income,
    required_resources,
    risk_level,
    time_to_profit,
    government_schemes
  } = recommendation;

  return (
    <div className={`rec-card ${getRankClass(rank)}`}>
      <div className="rec-card-header">
        <span className="rec-card-rank-badge">#{rank}</span>
        <h3 className="rec-card-name">{name}</h3>
        <div className="rec-card-score" style={{ '--score': suitability_score }}>
          <svg viewBox="0 0 36 36" className="rec-card-score-ring">
            <path
              className="rec-card-score-bg"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              strokeWidth="3"
            />
            <path
              className="rec-card-score-fill"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              strokeWidth="3"
              strokeDasharray={`${suitability_score}, 100`}
            />
          </svg>
          <span className="rec-card-score-value">{suitability_score}</span>
        </div>
      </div>

      <div className="rec-card-why">
        <span className="rec-card-why-label">{t('planner.whyItMatches', language)}</span>
        <p className="rec-card-why-text">{why_it_matches}</p>
      </div>

      <div className="rec-card-metrics">
        <div className="rec-card-metric">
          <span className="rec-card-metric-value">{initial_investment}</span>
          <span className="rec-card-metric-label">{t('planner.investment', language)}</span>
        </div>
        <div className="rec-card-metric">
          <span className="rec-card-metric-value">{monthly_income}</span>
          <span className="rec-card-metric-label">{t('planner.monthlyIncome', language)}</span>
        </div>
        <div className="rec-card-metric">
          <span className="rec-card-metric-value">{annual_income}</span>
          <span className="rec-card-metric-label">{t('planner.annualIncome', language)}</span>
        </div>
      </div>

      <div className="rec-card-tags">
        <span className={getRiskTagClass(risk_level)}>{risk_level}</span>
        <span className="rec-card-tag">{time_to_profit}</span>
      </div>

      {required_resources && (
        <div className="rec-card-resources">
          <span className="rec-card-resources-label">
            {t('planner.requiredResources', language)}
          </span>
          <span className="rec-card-resources-text">{required_resources}</span>
        </div>
      )}

      {government_schemes && government_schemes.length > 0 && (
        <div className="rec-card-schemes">
          <span className="rec-card-schemes-label">
            {t('planner.governmentSchemes', language)}
          </span>
          <div className="rec-card-schemes-list">
            {(Array.isArray(government_schemes)
              ? government_schemes
              : [government_schemes]
            ).map((scheme, i) => (
              <span key={i} className="rec-card-scheme-chip">{scheme}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default RecommendationCard;
