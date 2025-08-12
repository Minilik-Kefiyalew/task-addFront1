import axios from 'axios'

const API_URL = 'http://localhost:5000/api/auth'

const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/login`, { email, password })
  if (response.data.token) {
    localStorage.setItem('user', JSON.stringify(response.data))
  }
  return response.data
}

const register = async (userData) => {
  const response = await axios.post(`${API_URL}/register`, userData)
  if (response.data.token) {
    localStorage.setItem('user', JSON.stringify(response.data))
  }
  return response.data
}

const logout = () => {
  localStorage.removeItem('user')
}

const getCurrentUser = () => {
  const user = JSON.parse(localStorage.getItem('user'))
  return user
}

export default {
  login,
  register,
  logout,
  getCurrentUser
}