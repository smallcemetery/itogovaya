import './ChatHeader.css'

interface ChatHeaderProps {
  nickname: string
  avatar?: string
}

const ChatHeader = ({ nickname, avatar }: ChatHeaderProps) => {
  return (
    <div className="chat-header">
      <div className="chat-header-avatar">
        {avatar ? (
          <img src={avatar} alt={nickname} />
        ) : (
          <div className="chat-header-avatar-placeholder">👤</div>
        )}
      </div>
      <div className="chat-header-nickname">{nickname}</div>
    </div>
  )
}

export default ChatHeader

