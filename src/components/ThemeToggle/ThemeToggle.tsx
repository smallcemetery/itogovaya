import { useState } from 'react'
import './ThemeToggle.css'

interface ThemeToggleProps {
  initialValue?: boolean
  onChange?: (value: boolean) => void
}

const ThemeToggle = ({ initialValue = true, onChange }: ThemeToggleProps) => {
  const [isOn, setIsOn] = useState(initialValue)

  const handleToggle = () => {
    const newValue = !isOn
    setIsOn(newValue)
    onChange?.(newValue)
  }

  return (
    <div className="theme-toggle-container">
      <button
        type="button"
        className={`theme-toggle ${isOn ? 'theme-toggle-on' : ''}`}
        onClick={handleToggle}
        aria-label="Toggle theme"
      >
        <span className="theme-toggle-slider" />
      </button>
    </div>
  )
}

export default ThemeToggle

