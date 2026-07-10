import { t } from '../i18n/translations'

function formatSourceName(filename) {
  return filename
    .replace('.txt', '')
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

export default function SourcesPanel({ documentSnippets, language }) {

  if (!documentSnippets || documentSnippets.length === 0) {
    return (
      <div className="right-panel-section">
        <div className="right-panel-title">
          <span>📄</span> {t('sources.title', language)}
        </div>
        <div className="right-panel-empty">
          <span className="right-panel-empty-icon">📂</span>
          {t('sources.idle', language)}
        </div>
      </div>
    )
  }

  return (
    <div className="right-panel-section">
      <div className="right-panel-title">
        <span>📄</span> {t('sources.title', language)} ({documentSnippets.length})
      </div>
      <div className="doc-snippet-list">
        {documentSnippets.map((doc, i) => (
          <div key={i} className="doc-snippet-card">
            <div className="doc-snippet-header">
              <span className="doc-snippet-status">
                {doc.relevant ? '✓' : '✗'}
              </span>
              <span className="doc-snippet-name">
                {formatSourceName(doc.source)}
              </span>
              <span className={`doc-snippet-badge ${doc.relevant ? 'doc-snippet-badge-relevant' : 'doc-snippet-badge-filtered'}`}>
                {doc.relevant ? t('sources.relevant', language) : t('sources.filtered', language)}
              </span>
            </div>
            {doc.snippet && doc.relevant && (
              <div className="doc-snippet-preview">
                {doc.snippet}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
