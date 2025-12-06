import { Link, useLocation } from 'react-router-dom'
import 'bootstrap-icons/font/bootstrap-icons.css'
import './Layout.css'

const Layout = ({ children }) => {
  const location = useLocation()

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <i className="bi bi-heart-pulse-fill text-turquoise-300"></i>
            <span>NomadCare</span>
          </div>
          <ul className="nav-links">
            <li>
              <Link 
                to="/" 
                className={location.pathname === '/' ? 'active' : ''}
              >
                <i className="bi bi-house-door"></i>
                <span>Home</span>
              </Link>
            </li>
            <li>
              <Link 
                to="/about" 
                className={location.pathname === '/about' ? 'active' : ''}
              >
                <i className="bi bi-info-circle"></i>
                <span>About</span>
              </Link>
            </li>
            <li>
              <Link 
                to="/sample" 
                className={location.pathname === '/sample' ? 'active' : ''}
              >
                <i className="bi bi-chat-dots"></i>
                <span>Chatbot</span>
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      <main className="main-content">
        {children}
      </main>
    </div>
  )
}

export default Layout

