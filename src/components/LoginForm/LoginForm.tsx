import { useState } from 'react'
import './LoginForm.css'

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // credentials intentionally not logged
  }

  return (
    <div className="login-form-container">
      <div className="form-tabs">
        <button className="form-tab form-tab-active">авторизация</button>
        <button className="form-tab">регистрация</button>
      </div>
      <form className="login-form" onSubmit={handleSubmit}>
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
            value={formData.email}
            onChange={handleChange}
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
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="form-submit-button">
          Авторизация
        </button>
      </form>
    </div>
  )
}

export default LoginForm

