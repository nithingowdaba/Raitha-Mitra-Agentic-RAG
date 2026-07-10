import { useEffect } from 'react'
import useSpeechToText from '../hooks/useSpeechToText'
import { t } from '../i18n/translations'

export default function MicButton({ language, onTranscript }) {
  const { isListening, transcript, isSupported, startListening, stopListening } =
    useSpeechToText(language)

  useEffect(() => {
    if (transcript && !isListening) {
      onTranscript(transcript)
    }
  }, [transcript, isListening, onTranscript])

  if (!isSupported) return null

  const handleClick = () => {
    if (isListening) {
      stopListening()
    } else {
      startListening()
    }
  }

  return (
    <button
      className={`mic-btn ${isListening ? 'mic-btn-active' : ''}`}
      onClick={handleClick}
      title={isListening ? t('speech.micStop', language) : t('speech.micStart', language)}
      aria-label={isListening ? 'Stop recording' : 'Start voice input'}
      type="button"
    >
      🎤
    </button>
  )
}
