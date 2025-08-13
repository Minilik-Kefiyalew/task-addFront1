import { createContext, useContext, useState, useEffect } from 'react'
import { login as authLogin, register as authRegister, logout as authLogout, getCurrentUser } from '../services/auth'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token') // ✅ load saved token
        if (token) {
          const currentUser = await getCurrentUser()
          setUser(currentUser)
        } else {
          setUser(null)
        }
      } catch (error) {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [])

  const login = async (email, password) => {
    const userObj = await authLogin(email, password);
    const data = userObj.data ? userObj.data : userObj;
    if (data.token) {
      localStorage.setItem('token', data.token) // ✅ save token
    }
    setUser(data.user || data);
  }

  const register = async (userData) => {
    const userObj = await authRegister(userData);
    const data = userObj.data ? userObj.data : userObj;
    if (data.token) {
      localStorage.setItem('token', data.token) // ✅ save token
    }
    setUser(data.user || data);
  }

  const logout = async () => {
    await authLogout()
    localStorage.removeItem('token') // ✅ clear token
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
