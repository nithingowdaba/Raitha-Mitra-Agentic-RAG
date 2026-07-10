import { t } from '../i18n/translations'
import LanguageSelector from './LanguageSelector'

const CATEGORIES = ['General', 'SC', 'ST', 'OBC', 'Minority']

export default function Sidebar({ profile, setProfile, onDemoQuestion, language, setLanguage }) {

  const handleChange = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <aside className="sidebar">

      <div className="sidebar-header">
        <div className="sidebar-brand">
          <span className="sidebar-brand-icon">👨‍🌾</span>
          <span className="sidebar-brand-text">{t('sidebar.farmerProfile', language)}</span>
        </div>
        <p className="sidebar-subtitle">{t('sidebar.personalize', language)}</p>
      </div>

      <div className="sidebar-content">

        {/* Language Selector */}
        <div className="sidebar-section">
          <div className="sidebar-section-title">
            <span>🌐</span> {t('language.label', language)}
          </div>
          <LanguageSelector language={language} setLanguage={setLanguage} />
        </div>

        {/* Profile Form */}
        <div className="sidebar-section">
          <div className="sidebar-section-title">
            <span>📋</span> {t('sidebar.details', language)}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="land-size">
              {t('sidebar.landSize', language)}
            </label>
            <input
              id="land-size"
              type="number"
              className="form-input"
              min="0"
              step="0.5"
              value={profile.landSize}
              onChange={(e) => handleChange('landSize', parseFloat(e.target.value) || 0)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="category">
              {t('sidebar.category', language)}
            </label>
            <select
              id="category"
              className="form-select"
              value={profile.category}
              onChange={(e) => handleChange('category', e.target.value)}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {t(`sidebar.categories.${cat}`, language)}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="crop">
              {t('sidebar.crop', language)}
            </label>
            <input
              id="crop"
              type="text"
              className="form-input"
              placeholder={t('sidebar.cropPlaceholder', language)}
              value={profile.crop}
              onChange={(e) => handleChange('crop', e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="district">
              {t('sidebar.district', language)}
            </label>
            <input
              id="district"
              type="text"
              className="form-input"
              placeholder={t('sidebar.districtPlaceholder', language)}
              value={profile.district}
              onChange={(e) => handleChange('district', e.target.value)}
            />
          </div>
        </div>

        {/* Demo Questions */}
        <div className="sidebar-section">
          <div className="sidebar-section-title">
            <span>💡</span> {t('sidebar.tryThese', language)}
          </div>
          <div className="demo-questions">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <button
                key={i}
                className="demo-question-btn"
                onClick={() => onDemoQuestion(t(`demo.${i}`, language))}
              >
                {t(`demo.${i}`, language)}
              </button>
            ))}
          </div>
        </div>

      </div>
    </aside>
  )
}
