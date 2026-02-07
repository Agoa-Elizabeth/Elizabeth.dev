import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Portfolio from "./pages/Portfolio.jsx";
import KglInventory from "./pages/KglInventory.jsx";
import Ecommerce from "./pages/Ecommerce.jsx";
import Fundezer from "./pages/Fundezer.jsx";  

function App() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode') === '1'
    setDarkMode(savedMode)
    if (savedMode) {
      document.documentElement.classList.add('dark')
    }
  }, [])

  const toggleDarkMode = () => {
    const newMode = !darkMode
    setDarkMode(newMode)
    localStorage.setItem('darkMode', newMode ? '1' : '0')
    if (newMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <Router>
      <div className={`min-h-screen transition-colors duration-300 ${
        darkMode ? 'bg-bg-dark text-text-dark' : 'bg-bg-light text-text-light'
      }`}>
        <Navbar darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <hr className={`border-gray-300 ${darkMode ? 'border-gray-600' : ''}`} />
        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projects/portfolio" element={<Portfolio />} />
            <Route path="/projects/kgl-inventory" element={<KglInventory />} />
            <Route path="/projects/ecommerce-site" element={<Ecommerce />} />
             <Route path="/projects/fundezer" element={<Fundezer />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App