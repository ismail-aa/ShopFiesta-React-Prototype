import { Link } from 'react-router-dom';
import logo from '../../assets/logo.jpg';
import './Navbar.css';

export default function Navbar() {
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
        <Link to="/signin" className="nav-link">Sign In</Link>
      </div>
    </nav>
  );
}