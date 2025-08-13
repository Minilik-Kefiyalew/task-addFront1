import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Register from './components/Auth/Register' // Add this import
import Navbar from './components/Layout/Navbar'

import { useEffect } from 'react'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(() => {
    const userObj = JSON.parse(localStorage.getItem('user'));
    return userObj ? userObj.user : null;
  });

  const setAuth = (boolean) => {
    setIsAuthenticated(boolean)
  }

  useEffect(() => {
    const syncUserFromStorage = () => {
      const userObj = JSON.parse(localStorage.getItem('user'));
      if (userObj && userObj.user) {
        setUser(userObj.user);
        setIsAuthenticated(true);
      } else {
        setUser(null);
        setIsAuthenticated(false);
      }
    };
    syncUserFromStorage();
    window.addEventListener('storage', syncUserFromStorage);
    return () => window.removeEventListener('storage', syncUserFromStorage);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navbar isAuthenticated={isAuthenticated} setAuth={setAuth} user={user} setUser={setUser} />
        <Routes>
          <Route path="/" element={<Home isAuthenticated={isAuthenticated} setAuth={setAuth} setUser={setUser} />} />
          <Route path="/register" element={<Register setAuth={setAuth} />} />
          <Route path="/dashboard" element={<Dashboard isAuthenticated={isAuthenticated} setAuth={setAuth} user={user} />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App