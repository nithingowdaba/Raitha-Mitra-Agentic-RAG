import { t } from '../i18n/translations'
import ChatMessage from './ChatMessage'

export default function ChatArea({ messages, loading, chatEndRef, language }) {

  if (messages.length === 0 && !loading) {
    return (
      <div className="chat-area">
        <div className="chat-empty">
          <div className="chat-empty-icon">🌾</div>
          <h2 className="chat-empty-title">{t('chat.welcome', language)}</h2>
          <p className="chat-empty-subtitle">
            {t('chat.welcomeSubtitle', language)}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="chat-area">
      {messages.map((msg) => (
        <ChatMessage key={msg.id} message={msg} language={language} />
      ))}

      {loading && (
        <div className="chat-message chat-message-assistant">
          <div className="loading-indicator">
            <div className="loading-dots">
              <span className="loading-dot" />
              <span className="loading-dot" />
              <span className="loading-dot" />
            </div>
            <span className="loading-text">{t('chat.analyzing', language)}</span>
          </div>
        </div>
      )}

      <div ref={chatEndRef} />
    </div>
  )
}
