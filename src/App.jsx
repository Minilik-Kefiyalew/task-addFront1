import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Register from './components/Auth/Register' // Add this import
import Navbar from './components/Layout/Navbar'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)

  const setAuth = (boolean) => {
    setIsAuthenticated(boolean)
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar isAuthenticated={isAuthenticated} setAuth={setAuth} user={user} setUser={setUser} />
        <Routes>
          <Route path="/" element={<Home isAuthenticated={isAuthenticated} setAuth={setAuth} setUser={setUser} />} />
          <Route path="/register" element={<Register setAuth={setAuth} />} /> {/* Add this line */}
          <Route path="/dashboard" element={<Dashboard isAuthenticated={isAuthenticated} setAuth={setAuth} user={user} />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App