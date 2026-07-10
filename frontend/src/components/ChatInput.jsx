import { useState } from 'react'
import { t } from '../i18n/translations'

export default function ChatInput({ onSend, disabled, language }) {

  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!value.trim() || disabled) return
    onSend(value.trim())
    setValue('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  return (
    <div className="chat-input-container">
      <form onSubmit={handleSubmit} className="chat-input-wrapper">
        <input
          type="text"
          className="chat-input"
          placeholder={t('chat.placeholder', language)}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          autoFocus
        />
        <button
          type="submit"
          className="chat-send-btn"
          disabled={disabled || !value.trim()}
          aria-label="Send message"
        >
          ➤
        </button>
      </form>
      <p className="chat-input-hint">
        {t('chat.poweredBy', language)}
      </p>
    </div>
  )
}
