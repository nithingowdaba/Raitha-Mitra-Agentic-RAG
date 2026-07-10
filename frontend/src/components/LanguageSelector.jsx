import { t } from '../i18n/translations'

export default function LanguageSelector({ language, setLanguage }) {
  return (
    <div className="language-selector">
      <button
        className={`lang-btn ${language === 'en' ? 'lang-btn-active' : ''}`}
        onClick={() => setLanguage('en')}
      >
        {t('language.english', language)}
      </button>
      <button
        className={`lang-btn ${language === 'kn' ? 'lang-btn-active' : ''}`}
        onClick={() => setLanguage('kn')}
      >
        {t('language.kannada', language)}
      </button>
    </div>
  )
}
