import { useState } from 'react'
import ProfileHeader from '../../components/ProfileHeader/ProfileHeader'
import Post from '../../components/Post/Post'
import ProfileInfo from '../../components/ProfileInfo/ProfileInfo'
import './Profile.css'

interface PostData {
  id: string
  nickname: string
  title: string
  likes: number
  comments: number
  createdAt: string
  image?: string
}

const Profile = () => {
  const [posts, setPosts] = useState<PostData[]>([
    {
      id: '1',
      nickname: 'nickname',
      title: 'text for image title',
      likes: 0,
      comments: 0,
      createdAt: new Date().toLocaleDateString('ru-RU'),
    },
    {
      id: '2',
      nickname: 'nickname',
      title: 'text for image title',
      likes: 0,
      comments: 0,
      createdAt: new Date().toLocaleDateString('ru-RU'),
    },
  ])
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newPostTitle, setNewPostTitle] = useState('')
  const [newPostImage, setNewPostImage] = useState('')

  const handleCreatePost = () => {
    setShowCreateModal(true)
  }

  const isValidImageUrl = (url: string): boolean => {
    try {
      const parsed = new URL(url)
      return parsed.protocol === 'https:' || parsed.protocol === 'http:'
    } catch {
      return false
    }
  }

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault()
    if (newPostTitle.trim()) {
      const sanitizedImage = newPostImage && isValidImageUrl(newPostImage) ? newPostImage : undefined
      const newPost: PostData = {
        id: Date.now().toString(),
        nickname: 'nickname',
        title: newPostTitle,
        likes: 0,
        comments: 0,
        createdAt: new Date().toLocaleDateString('ru-RU'),
        image: sanitizedImage,
      }
      setPosts((prev) => [newPost, ...prev])
      setNewPostTitle('')
      setNewPostImage('')
      setShowCreateModal(false)
    }
  }

  const handleCancelPost = () => {
    setNewPostTitle('')
    setNewPostImage('')
    setShowCreateModal(false)
  }

  return (
    <div className="profile-page">
      {showCreateModal && (
        <div className="create-post-modal-overlay" onClick={handleCancelPost}>
          <div className="create-post-modal" onClick={(e) => e.stopPropagation()}>
            <h2>Создать пост</h2>
            <form onSubmit={handleSubmitPost}>
              <div className="create-post-field">
                <label>Текст поста:</label>
                <textarea
                  value={newPostTitle}
                  onChange={(e) => setNewPostTitle(e.target.value)}
                  placeholder="Что у вас нового?"
                  rows={4}
                  required
                />
              </div>
              <div className="create-post-field">
                <label>URL изображения (необязательно):</label>
                <input
                  type="url"
                  value={newPostImage}
                  onChange={(e) => setNewPostImage(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              <div className="create-post-buttons">
                <button type="button" onClick={handleCancelPost}>
                  Отмена
                </button>
                <button type="submit">Опубликовать</button>
              </div>
            </form>
          </div>
        </div>
      )}
      <div className="profile-content">
        <div className="profile-main">
          <ProfileHeader onCreatePost={handleCreatePost} />
          <div className="profile-posts">
            {posts.length === 0 ? (
              <div className="profile-posts-empty">
                <p>Пока нет постов. Создайте первый пост!</p>
              </div>
            ) : (
              posts.map((post) => (
                <Post key={post.id} {...post} />
              ))
            )}
          </div>
        </div>
        <div className="profile-sidebar">
          <ProfileInfo />
        </div>
      </div>
    </div>
  )
}

export default Profile


