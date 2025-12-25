import './ProfileHeader.css'

interface ProfileHeaderProps {
  onCreatePost: () => void
}

const ProfileHeader = ({ onCreatePost }: ProfileHeaderProps) => {
  return (
    <div className="profile-header">
      <div className="profile-header-content">
        <div className="profile-avatar-container">
          <div className="profile-avatar">
           
            <div className="profile-avatar-placeholder">❤️ </div>
          </div>
        </div>
        <div className="profile-header-info">
          <h1 className="profile-nickname">Дарья Шведкой</h1>
          <div className="profile-header-buttons">
            <button 
              className="profile-button profile-button-primary"
              onClick={onCreatePost}
            >
              <span className="button-icon">+</span>
              Создать пост
            </button>
            <button className="profile-button profile-button-secondary">
              Редактировать профиль
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileHeader

