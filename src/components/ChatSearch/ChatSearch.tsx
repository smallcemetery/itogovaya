import { useState } from 'react'
import './ChatSearch.css'

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
)

const ChatSearch = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Поиск чатов:', searchQuery)
  }

  return (
    <form className="chat-search-form" onSubmit={handleSearch}>
      <div className="chat-search-container">
        <input
          type="text"
          className="chat-search-input"
          placeholder="Введите имя"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <span className="chat-search-icon">
          <SearchIcon />
        </span>
      </div>
    </form>
  )
}

export default ChatSearch

