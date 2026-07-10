import ReactMarkdown from 'react-markdown'

export default function ChatMessage({ message }) {

  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div className="chat-message chat-message-user">
        <div className="message-bubble message-bubble-user">
          {message.content}
        </div>
      </div>
    )
  }

  return (
    <div className="chat-message chat-message-assistant">
      <div>
        <div className="message-bubble message-bubble-assistant">
          <ReactMarkdown>{message.content}</ReactMarkdown>
        </div>
      </div>
    </div>
  )
}
