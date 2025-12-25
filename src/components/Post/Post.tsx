import './Post.css'

interface PostProps {
  id: string
  nickname: string
  avatar?: string
  image?: string
  title: string
  likes: number
  comments: number
  createdAt?: string
}

const Post = ({ nickname, avatar, image, title, likes, comments, createdAt }: PostProps) => {
  return (
    <div className="post">
      <div className="post-header">
        <div className="post-avatar">
          {avatar ? (
            <img src={avatar} alt={nickname} />
          ) : (
            <div className="post-avatar-placeholder">❤️ </div>
          )}
        </div>
        <span className="post-nickname">smallcemetery</span>
      </div>
      {image && (
        <div className="post-image-container">
          <img src={image} alt={title} className="post-image" />
        </div>
      )}
      <div className="post-content">
        <p className="post-title">{title}</p>
        <div className="post-interactions">
          <div className="post-interaction">
            <span className="post-icon">❤️</span>
            <span className="post-count">{likes}</span>
          </div>
          <div className="post-interaction">
            <span className="post-icon">💬</span>
            <span className="post-count">{comments}</span>
          </div>
        </div>
        {createdAt && <div className="post-date">{createdAt}</div>}
      </div>
    </div>
  )
}

export default Post

