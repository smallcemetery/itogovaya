import ThemeToggle from '../../components/ThemeToggle/ThemeToggle'
import LanguageSelect from '../../components/LanguageSelect/LanguageSelect'
import ColorPicker from '../../components/ColorPicker/ColorPicker'
import LogoutButton from '../../components/LogoutButton/LogoutButton'
import { useTheme } from '../../components/ThemeContext/ThemeContext'
import './Settings.css'

const Settings = () => {
  const { toggleTheme, isDark } = useTheme()
  
  const handleThemeChange = (value: boolean) => {
    if (value !== isDark) {
      toggleTheme()
    }
  }

  const handleLanguageChange = (value: string) => {
    console.log('Language changed:', value)
  }

  const handleColorChange = (color: string) => {
    console.log('Color changed:', color)
  }

  const handleLogout = () => {
    console.log('User logged out')
  }

  return (
    <div className="settings-page">
      <div className="settings-section">
        <label className="settings-label">Тема:</label>
        <ThemeToggle initialValue={isDark} onChange={handleThemeChange} />
      </div>

      <div className="settings-section">
        <label className="settings-label">Язык:</label>
        <LanguageSelect
          placeholder="Select an animal"
          onChange={handleLanguageChange}
        />
      </div>

      <div className="settings-section">
        <label className="settings-label">Цвет контекста:</label>
        <ColorPicker initialColor="#4a90e2" onChange={handleColorChange} />
      </div>

      <div className="settings-section settings-section-logout">
        <LogoutButton onLogout={handleLogout} />
      </div>
    </div>
  )
}

export default Settings


