import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from '../components/Auth/Login'
import Register from '../components/Auth/Register'

const Home = ({ isAuthenticated, setAuth, setUser }) => {
  const [showRegister, setShowRegister] = useState(false)

  if (isAuthenticated) {
    return null
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Login
            setAuth={setAuth}
            setUser={setUser}
            setShowRegister={setShowRegister}
          />
        }
      />
      <Route
        path="/register"
        element={
          <Register
            setAuth={setAuth}
            setShowRegister={setShowRegister}
          />
        }
      />
    </Routes>
  )
}

export default Home;