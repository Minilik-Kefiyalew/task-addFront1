import { createContext, useContext, useState, useEffect } from 'react'
import { login as authLogin, register as authRegister, logout as authLogout, getCurrentUser } from '../services/auth'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await getCurrentUser()
        setUser(currentUser)
      } catch (error) {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [])

  const login = async (email, password) => {
    const userObj = await authLogin(email, password)
    setUser(userObj.user)
  }

  const register = async (userData) => {
    const userObj = await authRegister(userData)
    setUser(userObj.user)
  }

  const logout = async () => {
    await authLogout()
    setUser(null)
  }

  const value = {
    user,
    login,
    register,
    logout,
    loading
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}