import { useState } from 'react'
import ChatSearch from '../../components/ChatSearch/ChatSearch'
import ChatList from '../../components/ChatList/ChatList'
import ChatArea from '../../components/ChatArea/ChatArea'
import './Messenger.css'

interface Chat {
  id: string
  nickname: string
  avatar?: string
  lastMessage: string
}

interface Message {
  id: string
  image?: string
  text: string
  isOwn: boolean
}

const Messenger = () => {
  const [selectedChatId, setSelectedChatId] = useState<string | undefined>(undefined)
  const [chats, setChats] = useState<Chat[]>([
    {
      id: '1',
      nickname: 'Nickname 1',
      lastMessage: 'last message test to lorem ipsun',
    },
    {
      id: '2',
      nickname: 'Nickname 2',
      lastMessage: 'last message test to lorem ipsun',
    },
    {
      id: '3',
      nickname: 'Nickname 3',
      lastMessage: 'last message test to lorem ipsun',
    },
  ])
  
  const [messagesByChat, setMessagesByChat] = useState<Record<string, Message[]>>({
    '1': [
      {
        id: '1',
        image: undefined,
        text: 'текст для сообщения',
        isOwn: false,
      },
    ],
    '2': [],
    '3': [],
  })

  const handleChatSelect = (chatId: string) => {
    setSelectedChatId(chatId)
  }

  const handleSendMessage = (chatId: string, text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      image: undefined,
      text,
      isOwn: true,
    }
    
    setMessagesByChat((prev) => ({
      ...prev,
      [chatId]: [...(prev[chatId] || []), newMessage],
    }))
    
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? { ...chat, lastMessage: text }
          : chat
      )
    )
  }

  const selectedChat = chats.find((chat) => chat.id === selectedChatId)

  return (
    <div className="messenger-page">
      <div className="messenger-chat-list-container">
        <ChatSearch />
        <ChatList 
          chats={chats}
          onChatSelect={handleChatSelect} 
          selectedChatId={selectedChatId} 
        />
      </div>
      <ChatArea
        selectedChatId={selectedChatId}
        chatNickname={selectedChat?.nickname}
        chatAvatar={selectedChat?.avatar}
        messages={selectedChatId ? messagesByChat[selectedChatId] || [] : []}
        onSendMessage={(text) => selectedChatId && handleSendMessage(selectedChatId, text)}
      />
    </div>
  )
}

export default Messenger


