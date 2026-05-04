import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const location = useLocation()

  return (
    <nav className="navbar">
      {/* Logo / Brand */}
      <div className="navbar-brand">
        <Link to="/">
          <span className="brand-icon">🌱</span>
          <span className="brand-name">CultivAid</span>
        </Link>
      </div>

      {/* Navigation Links */}
      <ul className="navbar-links">
        <li>
          <Link
            to="/"
            className={location.pathname === '/' ? 'active' : ''}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/guidance"
            className={location.pathname === '/guidance' ? 'active' : ''}
          >
            Guidance & Resources
          </Link>
        </li>
      </ul>

      {/* Auth Buttons */}
      <div className="navbar-auth">
        <Link to="/login" className="btn-login">Login</Link>
        <Link to="/signup" className="btn-signup">Sign Up</Link>
      </div>
    </nav>
  )
}

export default Navbar