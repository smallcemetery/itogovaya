import { useState } from 'react'
import './RegisterForm.css'

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    date: '',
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
    <div className="register-form-container">
      <div className="form-tabs">
        <button className="form-tab">авторизация</button>
        <button className="form-tab form-tab-active">регистрация</button>
      </div>
      <form className="register-form" onSubmit={handleSubmit}>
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
            value={formData.name}
            onChange={handleChange}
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
            value={formData.email}
            onChange={handleChange}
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
            value={formData.password}
            onChange={handleChange}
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
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="form-submit-button">
          Регистрация
        </button>
      </form>
    </div>
  )
}

export default RegisterForm

