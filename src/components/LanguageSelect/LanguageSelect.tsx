import { useState } from 'react'
import './LanguageSelect.css'

interface LanguageSelectProps {
  options?: string[]
  placeholder?: string
  onChange?: (value: string) => void
}

const LanguageSelect = ({
  options = ['Русский', 'English', 'Deutsch', 'Français', 'Español'],
  placeholder = 'Select an animal',
  onChange,
}: LanguageSelectProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedValue, setSelectedValue] = useState<string>('')

  const handleSelect = (value: string) => {
    setSelectedValue(value)
    setIsOpen(false)
    onChange?.(value)
  }

  return (
    <div className="language-select-container">
      <div
        className={`language-select ${isOpen ? 'language-select-open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="language-select-content">
          <span className="language-select-label">Favorite Animal</span>
          <span className={`language-select-value ${!selectedValue ? 'language-select-placeholder' : ''}`}>
            {selectedValue || placeholder}
          </span>
        </div>
        <span className={`language-select-arrow ${isOpen ? 'language-select-arrow-open' : ''}`}>
          ▼
        </span>
      </div>
      {isOpen && (
        <div className="language-select-dropdown">
          {options.map((option) => (
            <div
              key={option}
              className={`language-select-option ${selectedValue === option ? 'language-select-option-selected' : ''}`}
              onClick={() => handleSelect(option)}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default LanguageSelect

