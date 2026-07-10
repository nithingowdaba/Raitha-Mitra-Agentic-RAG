import useTextToSpeech from '../hooks/useTextToSpeech'
import { t } from '../i18n/translations'

export default function SpeechButton({ text, language }) {
  const { isSpeaking, isSupported, speak, stop } = useTextToSpeech(language)

  if (!isSupported) return null

  const handleClick = () => {
    if (isSpeaking) {
      stop()
    } else {
      speak(text)
    }
  }

  return (
    <button
      className={`speech-btn ${isSpeaking ? 'speech-btn-active' : ''}`}
      onClick={handleClick}
      title={isSpeaking ? t('speech.stop', language) : t('speech.listen', language)}
      aria-label={isSpeaking ? 'Stop reading' : 'Read aloud'}
    >
      {isSpeaking ? '⏹' : '🔊'}
    </button>
  )
}
