import axios from 'axios'
import { use } from 'react'

const API_URL = 'http://localhost:5000/api/auth'


const login = async (email, password) => {
  const response = await axios.post(`${API_URL}/login`, { email, password });
  // Store only the data object (with token and user)
  if (response.data?.data?.token) {
    localStorage.setItem('user', JSON.stringify(response.data.data));
  }
  return response.data;
}


const register = async (userData) => {
  const response = await axios.post(`${API_URL}/register`, userData);
  if (response.data?.data?.token) {
    localStorage.setItem('user', JSON.stringify(response.data.data));
  }
  return response.data;
}

const logout = () => {
  localStorage.removeItem('user')
}


const getCurrentUser = () => {
  const userObj = JSON.parse(localStorage.getItem('user'));
  // userObj may contain user and token
  return userObj ? userObj.user || userObj : null;
}

export default {
  login,
  register,
  logout,
  getCurrentUser
}