import { useEffect, useRef } from 'react'
import ChatHeader from '../ChatHeader/ChatHeader'
import Message from '../Message/Message'
import MessageInput from '../MessageInput/MessageInput'
import './ChatArea.css'

interface Message {
  id: string
  image?: string
  text: string
  isOwn: boolean
}

interface ChatAreaProps {
  selectedChatId?: string
  chatNickname?: string
  chatAvatar?: string
  messages: Message[]
  onSendMessage: (text: string) => void
}

const ChatArea = ({ 
  selectedChatId, 
  chatNickname = 'Nickname', 
  chatAvatar,
  messages,
  onSendMessage
}: ChatAreaProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  if (!selectedChatId) {
    return (
      <div className="chat-area-empty">
        <div className="chat-area-empty-content">
          <p className="chat-area-empty-text">
            Выберите чат и начните общение или{' '}
            <span className="chat-area-empty-link">
              создайте новый
              <span className="chat-area-empty-icon">💬</span>
            </span>
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="chat-area">
      <ChatHeader nickname={chatNickname} avatar={chatAvatar} />
      <div className="chat-area-content">
        <div className="chat-messages">
          {messages.map((message) => (
            <Message key={message.id} {...message} />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>
      <MessageInput onSend={onSendMessage} />
    </div>
  )
}

export default ChatArea

