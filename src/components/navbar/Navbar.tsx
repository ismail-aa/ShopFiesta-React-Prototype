import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import logo from '../../assets/logo.jpg';
import './Navbar.css';

export default function Navbar() {

  const [user, setUser] = useState(() => {
    const userData = localStorage.getItem('user');
    return userData ? JSON.parse(userData) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null); // Update state immediately
  };

  // Listen for storage changes (for login from other tabs)
  useEffect(() => {
    const handleStorageChange = () => {
      const userData = localStorage.getItem('user');
      setUser(userData ? JSON.parse(userData) : null);
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo-link">
          <img 
            src={logo}
            alt="ShopFiesta Logo"
            className="logo"
          />
        </Link>
        <Link to="/home" className="nav-link">Home</Link>
        <Link to="/catalog" className="nav-link">Catalog</Link>
      </div>
      <div className="nav-center">
        <span className="app-name">ShopFiesta</span>
      </div>
      <div className="nav-right">
        {user ? (
          <div className="user-greeting">
            <span>Welcome, {user.username}</span>
            <span className="login-time">Logged in : {user.loginTime}</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        ) : (
          <Link to="/signin" className="nav-link">Sign In</Link>
        )}
      </div>
    </nav>
  );
}