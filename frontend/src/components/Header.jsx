import { t } from '../i18n/translations'

export default function Header({ onToggleSidebar, language }) {
  return (
    <header className="header">
      <button
        className="header-toggle"
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>

      <div className="header-info">
        <h1 className="header-title">🌾 {t('header.title', language)}</h1>
        <p className="header-description">
          {t('header.subtitle', language)}
        </p>
      </div>

      <div className="header-status">
        <span className="header-status-dot" />
        {t('header.online', language)}
      </div>
    </header>
  )
}
