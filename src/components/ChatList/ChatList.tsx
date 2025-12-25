import './ChatList.css'

interface Chat {
  id: string
  nickname: string
  avatar?: string
  lastMessage: string
}

interface ChatListProps {
  chats: Chat[]
  onChatSelect: (chatId: string) => void
  selectedChatId?: string
}

const ChatList = ({ chats, onChatSelect, selectedChatId }: ChatListProps) => {
  return (
    <div className="chat-list">
      {chats.map((chat) => (
        <div
          key={chat.id}
          className={`chat-item ${selectedChatId === chat.id ? 'chat-item-active' : ''}`}
          onClick={() => onChatSelect(chat.id)}
        >
          <div className="chat-avatar">
            {chat.avatar ? (
              <img src={chat.avatar} alt={chat.nickname} />
            ) : (
              <div className="chat-avatar-placeholder">👤</div>
            )}
          </div>
          <div className="chat-info">
            <div className="chat-nickname">{chat.nickname}</div>
            <div className="chat-last-message">{chat.lastMessage}</div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ChatList

