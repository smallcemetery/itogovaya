import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext/AuthContext'
import './SignInButton.css'

const SignInButton = () => {
  const navigate = useNavigate()
  const { isAuthenticated, logout } = useAuth()

  const handleClick = () => {
    if (isAuthenticated) {
      logout()
      navigate('/auth')
    } else {
      navigate('/auth')
    }
  }

  return (
    <button className="sign-in-button" onClick={handleClick}>
      {isAuthenticated ? 'Sign out' : 'Sign in'}
    </button>
  )
}

export default SignInButton


