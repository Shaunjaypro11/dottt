import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

const Navbar = () => {
  const { user, logout } = useAuth()

  return (
    <div className="topbar">
      <div className="logo">DOT AQUATiCS</div>

      <div className="nav-right">
        <ul className="nav-links">
          <li><Link to="/shop">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        {user ? (
          <div className="user-profile">
            <Link to="/orders">📦 My Orders</Link>
            <span>👤 {user}</span>
            <button onClick={logout}>Logout</button>
          </div>
        ) : (
          <div className="auth-buttons">
            <Link to="/">Login</Link>
          </div>
        )}
      </div>
    </div>
  )
}

export default Navbar