import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './NavBar.css';

function Navbar({ theme, toggleTheme }) {
  const navigate = useNavigate();

  return (
    <header className="wolt-navbar">
      <div className="navbar-container">
        
        {/* Left Side: Auth Actions & Theme Toggle */}
        <div className="navbar-left">
          <div className="auth-buttons">
            <button onClick={() => navigate('/register')} className="btn-register">Sign up</button>
            <button onClick={() => navigate('/login')} className="btn-login">Sign in</button>
          </div>
          
          {/* Theme Toggle Switch */}
          <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle Theme">
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </button>
        </div>

        {/* Center: Search Bar Placeholder */}
        <div className="navbar-center">
          <div className="search-bar-wrapper">
            <span className="search-icon">🔍</span>
            <input type="text" placeholder="Search ..." className="search-input" disabled />
          </div>
        </div>

        {/* Right Side: Brand Logo & Location */}
        <div className="navbar-right">
          <div className="location-picker">
            <span className="location-icon">📍</span>
            <span className="location-text">Karmiel </span>
          </div>
            <Link to="/" className="wolt-logo">
              <img src="/logo.svg" alt="KEMOLT" style={{ height: '32px', display: 'block' }} />
            </Link>     
        </div>

      </div>
    </header>
  );
}

export default Navbar;