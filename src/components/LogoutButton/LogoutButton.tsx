import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext/AuthContext'
import './LogoutButton.css'

const LogoutIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
)

interface LogoutButtonProps {
  onLogout?: () => void
}

const LogoutButton = ({ onLogout }: LogoutButtonProps) => {
  const navigate = useNavigate()
  const { logout } = useAuth()

  const handleLogout = () => {
    if (window.confirm('Вы уверены, что хотите выйти из аккаунта?')) {
      logout()
      
      onLogout?.()
      
      navigate('/auth')
    }
  }

  return (
    <button className="logout-button" onClick={handleLogout}>
      <span className="logout-icon">
        <LogoutIcon />
      </span>
      <span className="logout-text">Выйти с аккаунта</span>
    </button>
  )
}

export default LogoutButton

