import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <nav className={`shadow-sm transition-colors duration-300 ${
      darkMode ? 'bg-gray-800' : 'bg-white'
    }`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          <Link 
            to="/" 
            className={`text-2xl font-bold tracking-wide ${
              darkMode ? 'text-white' : 'text-primary'
            }`}
          >
            Elizabeth
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <span className="navbar-toggler-icon">☰</span>
          </button>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`nav-link font-medium transition-colors duration-200 ${
                isActive('/') 
                  ? 'nav-link-active' 
                  : darkMode 
                    ? 'text-white hover:text-primary' 
                    : 'text-gray-700 hover:text-primary'
              }`}
            >
              Home
            </Link>
            <Link
              to="/projects"
              className={`nav-link font-medium transition-colors duration-200 ${
                isActive('/projects') 
                  ? 'nav-link-active' 
                  : darkMode 
                    ? 'text-white hover:text-primary' 
                    : 'text-gray-700 hover:text-primary'
              }`}
            >
              Projects
            </Link>
            <Link
              to="/contact"
              className={`nav-link font-medium transition-colors duration-200 ${
                isActive('/contact') 
                  ? 'nav-link-active' 
                  : darkMode 
                    ? 'text-white hover:text-primary' 
                    : 'text-gray-700 hover:text-primary'
              }`}
            >
              Contact
            </Link>
            <button
              onClick={toggleDarkMode}
              className={`text-xl cursor-pointer ${
                darkMode ? 'text-white' : 'text-gray-700'
              }`}
              aria-label="Toggle dark/light mode"
            >
              <i className={darkMode ? 'fa-solid fa-sun' : 'fa-regular fa-moon'}></i>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-2">
              <Link
                to="/"
                className={`nav-link font-medium py-2 ${
                  isActive('/') 
                    ? 'text-primary' 
                    : darkMode 
                      ? 'text-white' 
                      : 'text-gray-700'
                }`}
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/projects"
                className={`nav-link font-medium py-2 ${
                  isActive('/projects') 
                    ? 'text-primary' 
                    : darkMode 
                      ? 'text-white' 
                      : 'text-gray-700'
                }`}
                onClick={() => setIsOpen(false)}
              >
                Projects
              </Link>
              <Link
                to="/contact"
                className={`nav-link font-medium py-2 ${
                  isActive('/contact') 
                    ? 'text-primary' 
                    : darkMode 
                      ? 'text-white' 
                      : 'text-gray-700'
                }`}
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              <button
                onClick={toggleDarkMode}
                className={`text-left text-xl py-2 ${
                  darkMode ? 'text-white' : 'text-gray-700'
                }`}
              >
                <i className={darkMode ? 'fa-solid fa-sun' : 'fa-regular fa-moon'}></i>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar