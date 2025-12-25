import { useState } from 'react'
import './MessageInput.css'

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

const SendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
)

interface MessageInputProps {
  onSend: (message: string) => void
}

const MessageInput = ({ onSend }: MessageInputProps) => {
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim()) {
      onSend(message.trim())
      setMessage('')
    }
  }

  const handleAttach = () => {
    console.log('Прикрепить файл')
  }

  return (
    <div className="message-input-container">
      <form className="message-input-form" onSubmit={handleSubmit}>
        <button
          type="button"
          className="message-input-attach"
          onClick={handleAttach}
        >
          <PlusIcon />
        </button>
        <input
          type="text"
          className="message-input"
          placeholder="Сообщение"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit" className="message-input-send">
          <SendIcon />
        </button>
      </form>
    </div>
  )
}

export default MessageInput

