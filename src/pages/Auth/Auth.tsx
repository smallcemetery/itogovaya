import { Navigate } from 'react-router-dom'
import { useAuth } from '../../components/AuthContext/AuthContext'
import AuthForm from '../../components/AuthForm/AuthForm'
import './Auth.css'

const Auth = () => {
  const { isAuthenticated } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <AuthForm />
      </div>
    </div>
  )
}

export default Auth

