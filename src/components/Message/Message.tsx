import './Message.css'

interface MessageProps {
  id: string
  image?: string
  text?: string
  isOwn?: boolean
}

const Message = ({ image, text, isOwn = false }: MessageProps) => {
  return (
    <div className={`message ${isOwn ? 'message-own' : ''}`}>
      {image && (
        <div className="message-image-container">
          <img src={image} alt="Message" className="message-image" />
        </div>
      )}
      {text && <div className="message-text">{text}</div>}
    </div>
  )
}

export default Message

