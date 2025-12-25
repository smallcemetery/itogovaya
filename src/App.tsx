import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './components/AuthContext/AuthContext'
import { ThemeProvider } from './components/ThemeContext/ThemeContext'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import Layout from './components/Layout/Layout'
import Profile from './pages/Profile/Profile'
import Feed from './pages/Feed/Feed'
import Messenger from './pages/Messenger/Messenger'
import Friends from './pages/Friends/Friends'
import Photos from './pages/Photos/Photos'
import Settings from './pages/Settings/Settings'
import Auth from './pages/Auth/Auth'

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Routes>
                      <Route path="/" element={<Feed />} />
                      <Route path="/profile" element={<Profile />} />
                      <Route path="/feed" element={<Feed />} />
                      <Route path="/messenger" element={<Messenger />} />
                      <Route path="/friends" element={<Friends />} />
                      <Route path="/photos" element={<Photos />} />
                      <Route path="/settings" element={<Settings />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                  </Layout>
                </ProtectedRoute>
              }
            />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App

