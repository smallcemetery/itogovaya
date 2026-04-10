import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext/AuthContext'
import { authApi } from '../../services/authApi'
import './AuthForm.css'

type AuthMode = 'login' | 'register'

const AuthForm = () => {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [mode, setMode] = useState<AuthMode>('register')
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    date: '',
  })
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const formatDateInput = (value: string): string => {
    const numbers = value.replace(/\D/g, '')
    
    const limited = numbers.slice(0, 8)
    
    if (limited.length === 0) return ''
    if (limited.length <= 2) return limited
    if (limited.length <= 4) return `${limited.slice(0, 2)} / ${limited.slice(2)}`
    return `${limited.slice(0, 2)} / ${limited.slice(2, 4)} / ${limited.slice(4)}`
  }

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatDateInput(e.target.value)
    setRegisterData((prev) => ({
      ...prev,
      date: formatted,
    }))
  }

  const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    if (name === 'date') {
      handleDateChange(e)
      return
    }
    setRegisterData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleDateBlur = () => {
    const dateStr = registerData.date.replace(/\s/g, '').replace(/\//g, '')
    if (dateStr.length === 8) {
      const day = parseInt(dateStr.slice(0, 2))
      const month = parseInt(dateStr.slice(2, 4))
      const year = parseInt(dateStr.slice(4, 8))
      
      if (day < 1 || day > 31 || month < 1 || month > 12 || year < 1900 || year > 2100) {
        return
      }
      
      const date = new Date(year, month - 1, day)
      if (date.getDate() !== day || date.getMonth() !== month - 1 || date.getFullYear() !== year) {
        return
      }
    }
  }

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setLoginData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const parseDate = (dateStr: string): Date | null => {
    const cleaned = dateStr.replace(/\s/g, '').replace(/\//g, '')
    if (cleaned.length !== 8) return null
    
    const day = parseInt(cleaned.slice(0, 2))
    const month = parseInt(cleaned.slice(2, 4))
    const year = parseInt(cleaned.slice(4, 8))
    
    if (day < 1 || day > 31 || month < 1 || month > 12 || year < 1900 || year > 2100) {
      return null
    }
    
    const date = new Date(year, month - 1, day)
    if (date.getDate() !== day || date.getMonth() !== month - 1 || date.getFullYear() !== year) {
      return null
    }
    
    return date
  }

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    
    const date = parseDate(registerData.date)
    if (!date) {
      setError('Пожалуйста, введите корректную дату в формате dd / mm / yyyy')
      return
    }
    
    if (!registerData.name.trim()) {
      setError('Пожалуйста, введите имя')
      return
    }
    
    if (!registerData.email.trim()) {
      setError('Пожалуйста, введите email')
      return
    }
    
    if (registerData.password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов')
      return
    }
    
    const formattedDate = date.toISOString().split('T')[0]
    
    setIsLoading(true)
    
    try {
      await authApi.register({
        name: registerData.name.trim(),
        email: registerData.email.trim(),
        password: registerData.password,
        dateOfBirth: formattedDate,
      })
      
      setSuccess('Регистрация успешна! Вы можете войти в систему.')
      
      setRegisterData({
        name: '',
        email: '',
        password: '',
        date: '',
      })
      
      setTimeout(() => {
        setMode('login')
        setSuccess(null)
      }, 2000)
      
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('Произошла ошибка при регистрации. Попробуйте позже.')
      }
      // error already shown to user via setError
    } finally {
      setIsLoading(false)
    }
  }

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)
    
    if (!loginData.email.trim()) {
      setError('Пожалуйста, введите email')
      return
    }
    
    if (!loginData.password) {
      setError('Пожалуйста, введите пароль')
      return
    }
    
    setIsLoading(true)
    
    try {
      const data = await authApi.login({
        email: loginData.email.trim(),
        password: loginData.password,
      })
      
      if (data.token) {
        login(data.token)
        setSuccess('Авторизация успешна! Перенаправление...')
        
        setTimeout(() => {
          navigate('/')
        }, 1000)
      } else {
        setSuccess('Авторизация успешна!')
        setTimeout(() => {
          navigate('/')
        }, 1000)
      }
      
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message)
      } else {
        setError('Произошла ошибка при авторизации. Проверьте данные и попробуйте снова.')
      }
      // error already shown to user via setError
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-form-container">
      <div className="form-tabs">
        <button
          type="button"
          className={`form-tab ${mode === 'login' ? 'form-tab-active' : ''}`}
          onClick={() => setMode('login')}
        >
          авторизация
        </button>
        <button
          type="button"
          className={`form-tab ${mode === 'register' ? 'form-tab-active' : ''}`}
          onClick={() => setMode('register')}
        >
          регистрация
        </button>
      </div>

      {error && (
        <div className="form-message form-error">
          {error}
        </div>
      )}
      {success && (
        <div className="form-message form-success">
          {success}
        </div>
      )}

      {mode === 'register' ? (
        <form className="auth-form" onSubmit={handleRegisterSubmit}>
          <div className="form-field">
            <label htmlFor="name" className="form-label">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              className="form-input"
              placeholder="Enter your name"
              value={registerData.name}
              onChange={handleRegisterChange}
              disabled={isLoading}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="form-input"
              placeholder="Enter your email"
              value={registerData.email}
              onChange={handleRegisterChange}
              disabled={isLoading}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="form-input"
              placeholder="Enter your password"
              value={registerData.password}
              onChange={handleRegisterChange}
              disabled={isLoading}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="date" className="form-label">
              Date
            </label>
            <input
              type="text"
              id="date"
              name="date"
              className="form-input"
              placeholder="dd / mm / yyyy"
              value={registerData.date}
              onChange={handleRegisterChange}
              onBlur={handleDateBlur}
              maxLength={14}
              disabled={isLoading}
              required
            />
          </div>

          <button 
            type="submit" 
            className="form-submit-button"
            disabled={isLoading}
          >
            {isLoading ? 'Регистрация...' : 'Регистрация'}
          </button>
        </form>
      ) : (
        <form className="auth-form" onSubmit={handleLoginSubmit}>
          <div className="form-field">
            <label htmlFor="login-email" className="form-label">
              Email
            </label>
            <input
              type="email"
              id="login-email"
              name="email"
              className="form-input"
              placeholder="Enter your email"
              value={loginData.email}
              onChange={handleLoginChange}
              disabled={isLoading}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="login-password" className="form-label">
              Password
            </label>
            <input
              type="password"
              id="login-password"
              name="password"
              className="form-input"
              placeholder="Enter your password"
              value={loginData.password}
              onChange={handleLoginChange}
              disabled={isLoading}
              required
            />
          </div>

          <button 
            type="submit" 
            className="form-submit-button"
            disabled={isLoading}
          >
            {isLoading ? 'Авторизация...' : 'Авторизация'}
          </button>
        </form>
      )}
    </div>
  )
}

export default AuthForm

