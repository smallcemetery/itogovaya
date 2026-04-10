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

  const handleLanguageChange = (_value: string) => {
    // language change handler
  }

  const handleColorChange = (_color: string) => {
    // color change handler
  }

  const handleLogout = () => {
    // logout handler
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


