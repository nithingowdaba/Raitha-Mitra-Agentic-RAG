import { t } from '../i18n/translations'

export default function TabBar({ activeTab, setActiveTab, language }) {
  return (
    <nav className="tab-bar">
      <button
        className={`tab-btn ${activeTab === 'advisor' ? 'tab-btn-active' : ''}`}
        onClick={() => setActiveTab('advisor')}
      >
        <span className="tab-icon">🌾</span>
        {t('tabs.schemeAdvisor', language)}
      </button>
      <button
        className={`tab-btn ${activeTab === 'planner' ? 'tab-btn-active' : ''}`}
        onClick={() => setActiveTab('planner')}
      >
        <span className="tab-icon">📊</span>
        {t('tabs.incomePlanner', language)}
      </button>
    </nav>
  )
}
