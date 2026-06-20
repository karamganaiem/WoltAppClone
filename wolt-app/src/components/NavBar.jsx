import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import './NavBar.css';

// Receives user and setUser state handlers from App.jsx properties
function Navbar({ theme, toggleTheme, user, setUser }) {
  const navigate = useNavigate();
  const location = useLocation(); // Hook to inspect the current active URL path
  const [showDropdown, setShowDropdown] = useState(false);
  const [currentLocation, setCurrentLocation] = useState('Select Location Address...');
  const [searchTerm, setSearchTerm] = useState(''); // New state for search input

  useEffect(() => {
    // Reads user geolocation saved from the landing page view
    const savedLocation = localStorage.getItem('user_geolocation');
    if (savedLocation) {
      setCurrentLocation(savedLocation);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user_session');
    localStorage.removeItem('token');
    
    if (setUser) {
      setUser(null);
    }
    
    setShowDropdown(false);
    navigate('/login');
  };

  const getInitials = (username) => {
    if (!username) return 'U';
    return username.substring(0, 2).toUpperCase();
  };

  // Maps custom system user schema image field
  const userImage = user?.profileImage;

  // Handles custom programmatic navigation logic when user clicks the Wolt Logo icon
  const handleLogoClick = (e) => {
    e.preventDefault(); 
    
    if (location.pathname === '/home') {
      // Pass state data indicating an intentional navigation action from inside the app
      navigate('/', { state: { fromLogoClick: true } });
    } else {
      navigate('/home');
    }
  };

  // Handles search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <header className="wolt-navbar">
      <div className="navbar-container">
        
        {/* LEFT SIDE: Brand Logo & Dynamic Location */}
        <div className="navbar-left">
          {/* Custom logo action link wrapping */}
          <Link to="#" onClick={handleLogoClick} className="wolt-logo">
            <img src="/logo.svg" alt="Wolt" style={{ height: '32px', display: 'block' }} />
          </Link>

          <div className="location-picker" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
            <div className="location-icon-container">
              {/* Bootstrap Icon: geo-alt-fill */}
              <i className="bi bi-geo-alt-fill location-icon"></i>
            </div>
            <span className="location-text">{currentLocation}</span>
            {/* Bootstrap Icon: caret-down-fill */}
            <i className="bi bi-caret-down-fill location-dropdown-arrow"></i>
          </div>
        </div>

        {/* CENTER SIDE: Search Bar */}
        <div className="navbar-center">
          <form className="search-bar-wrapper" onSubmit={handleSearch}>
            {/* Bootstrap Icon: search */}
            <i className="bi bi-search search-icon"></i>
            <input 
              type="text" 
              placeholder="Search restaurants or products..." 
              className="search-input" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </form>
        </div>

        {/* RIGHT SIDE: Auth Actions, Cart, Profile, & Theme Toggle */}
        <div className="navbar-right">
          {user ? (
            <div className="authenticated-actions">
              {/* Shopping Cart Icon Container */}
              <div className="cart-badge-wrapper">
                {/* Bootstrap Icon: bag */}
                <i className="bi bi-bag cart-icon"></i>
              </div>

              {/* User Dropdown Profile Menu */}
              <div className="user-profile-dropdown-wrapper">
                <button 
                  className="avatar-toggle-pill" 
                  onClick={() => setShowDropdown(!showDropdown)}
                  aria-expanded={showDropdown}
                  style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  {userImage ? (
                    <img 
                      src={userImage} 
                      alt={user.username} 
                      className="user-avatar-image"
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        display: 'block'
                      }}
                    />
                  ) : (
                    <div className="user-initials-circle">
                      {getInitials(user.username)}
                    </div>
                  )}
                  
                  {/* Bootstrap Icon: caret-down-fill */}
                  <i className="bi bi-caret-down-fill dropdown-arrow-icon"></i>
                </button>

                {showDropdown && (
                  <div className="dropdown-menu-box">
                    <div className="dropdown-header-info" 
                    onClick={() => { navigate('/profile'); setShowDropdown(false); }}
                    style={{ cursor: 'pointer' }}>
                      <strong>{user.username || 'User'}</strong>
                      <span className="user-role-badge">
                        {user.role === 'admin' || user.role === 'restaurantadmin' || user.ownedRestaurantId ? 'Restaurant Admin' : 'Regular User'}
                      </span>
                    </div>
                    <hr className="dropdown-divider" />
  
                    {user.isAdmin && (
                      <button onClick={() => { navigate('/admin'); setShowDropdown(false); }} className="dropdown-item">
                        {/* Bootstrap Icon: gear */}
                        <i className="bi bi-gear dropdown-item-icon"></i> Management Workspace
                      </button>
                    )}
  
                    <button onClick={() => { navigate('/home'); setShowDropdown(false); }} className="dropdown-item">
                      {/* Bootstrap Icon: house */}
                      <i className="bi bi-house dropdown-item-icon"></i> Home Feed
                    </button>
                    <button onClick={handleLogout} className="dropdown-item text-danger">
                      {/* Bootstrap Icon: box-arrow-right */}
                      <i className="bi bi-box-arrow-right dropdown-item-icon"></i> Sign Out
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="auth-buttons">
              <button onClick={() => navigate('/login')} className="btn-login">Sign in</button>
              <button onClick={() => navigate('/register')} className="btn-register">Sign up</button>
            </div>
          )}
          
          {/* Theme Toggle Button */}
          <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle Theme" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            {theme === 'light' ? (
              /* Bootstrap Icon: moon-stars-fill */
              <i className="bi bi-moon-stars-fill theme-icon"></i>
            ) : (
              /* Bootstrap Icon: sun-fill */
              <i className="bi bi-sun-fill theme-icon"></i>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}

export default Navbar;