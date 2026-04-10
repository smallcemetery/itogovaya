
interface User {
  id: string
  name: string
  email: string
  passwordHash: string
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

const hashPassword = async (password: string): Promise<string> => {
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
}

const generateToken = (): string => {
  const randomBytes = new Uint8Array(32)
  crypto.getRandomValues(randomBytes)
  const tokenBody = Array.from(randomBytes)
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
  const expiry = Date.now() + 24 * 60 * 60 * 1000
  return `${tokenBody}.${expiry}`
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

    const passwordHash = await hashPassword(data.password)

    const newUser: User = {
      id: `user_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`,
      name: data.name,
      email: data.email.toLowerCase(),
      passwordHash,
      dateOfBirth: data.dateOfBirth,
    }

    users.push(newUser)
    saveUsers(users)

    const token = generateToken()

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

    const passwordHash = await hashPassword(data.password)
    if (user.passwordHash !== passwordHash) {
      throw new Error('Неверный пароль')
    }

    const token = generateToken()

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

