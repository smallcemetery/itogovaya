
interface User {
  id: string
  name: string
  email: string
  password: string
  dateOfBirth: string
}

interface RegisterData {
  name: string
  email: string
  password: string
  dateOfBirth: string
}

interface LoginData {
  email: string
  password: string
}

interface AuthResponse {
  token: string
  user?: {
    id: string
    name: string
    email: string
  }
}

const STORAGE_KEY = 'mock_users'
const TOKEN_PREFIX = 'mock_token_'

const generateToken = (userId: string): string => {
  return `${TOKEN_PREFIX}${userId}_${Date.now()}`
}

const getUsers = (): User[] => {
  const stored = localStorage.getItem(STORAGE_KEY)
  return stored ? JSON.parse(stored) : []
}

const saveUsers = (users: User[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
}

const delay = (ms: number = 500): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export const authApi = {
  async register(data: RegisterData): Promise<AuthResponse> {
    await delay()

    const users = getUsers()

    const existingUser = users.find(u => u.email.toLowerCase() === data.email.toLowerCase())
    if (existingUser) {
      throw new Error('Пользователь с таким email уже существует')
    }

    const newUser: User = {
      id: `user_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`,
      name: data.name,
      email: data.email.toLowerCase(),
      password: data.password, 
      dateOfBirth: data.dateOfBirth,
    }

    users.push(newUser)
    saveUsers(users)

    const token = generateToken(newUser.id)

    return {
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      },
    }
  },

  async login(data: LoginData): Promise<AuthResponse> {
    await delay()

    const users = getUsers()

    const user = users.find(u => u.email.toLowerCase() === data.email.toLowerCase())
    
    if (!user) {
      throw new Error('Пользователь с таким email не найден')
    }

    if (user.password !== data.password) {
      throw new Error('Неверный пароль')
    }

    const token = generateToken(user.id)

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    }
  },
}

