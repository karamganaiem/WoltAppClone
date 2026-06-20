import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartSidebar from './CartSidebar';
import './NavBar.css';

// Base backend static destination prefix mapping local media assets
const BACKEND_URL = 'http://localhost:3000';

function Navbar({ theme, toggleTheme, user, setUser, setIsAuthenticated }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [showDropdown, setShowDropdown] = useState(false);
  const [currentLocation, setCurrentLocation] = useState('Select Location Address...');
  const [searchTerm, setSearchTerm] = useState(''); 
  const { totalItems, clearCart } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Parse location and session details safely into visual states
  useEffect(() => {
    const savedLocation = localStorage.getItem('user_geolocation');
    if (savedLocation) {
      setCurrentLocation(savedLocation);
      return;
    }

    let currentUserData = user;
    if (!currentUserData) {
      try {
        const storedSession = localStorage.getItem('user_session');
        if (storedSession) {
          currentUserData = JSON.parse(storedSession);
        }
      } catch (e) {
        console.error("Error parsing stored user session:", e);
      }
    }

    // Format visual coords fallbacks cleanly
    if (currentUserData && (currentUserData.latitude || currentUserData.longitude)) {
      setCurrentLocation(`Lat: ${currentUserData.latitude || 'N/A'}, Lon: ${currentUserData.longitude || 'N/A'}`);
    } else {
      setCurrentLocation('Select Location Address...');
    }
  }, [user, location.pathname]);

  // Flush system tokens completely on active logouts
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user_session');
    localStorage.removeItem('user_geolocation');
    localStorage.removeItem('owned_restaurant_id');
    clearCart();
    setUser(null);
    if (setIsAuthenticated) setIsAuthenticated(false);
    navigate('/');
  };

  const getInitials = (username) => {
    if (!username) return 'U';
    return username.substring(0, 2).toUpperCase();
  };

  // Maps backend static domain to raw uploaded local profile strings
  const userImage = user?.profileImage
    ? (user.profileImage.startsWith('http') ? user.profileImage : `${BACKEND_URL}/${user.profileImage}`)
    : null;

  // Handle cross-navigation clicks gracefully from brand element
  const handleLogoClick = (e) => {
    e.preventDefault(); 
    if (location.pathname === '/home') {
      navigate('/', { state: { fromLogoClick: true } });
    } else {
      navigate('/home');
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  return (
    <>
      <header className="wolt-navbar">
        <div className="navbar-container">

          {/* LEFT SECTION: Branding & Current Geolocation */}
          <div className="navbar-left">
            <Link to="#" onClick={handleLogoClick} className="wolt-logo">
              <img src="/logo.svg" alt="Wolt" style={{ height: '32px', display: 'block' }} />
            </Link>

            <div className="location-picker" onClick={() => navigate('/')}>
              <div className="location-icon-container">
                <i className="bi bi-geo-alt-fill location-icon"></i>
              </div>
              <span className="location-text">{currentLocation}</span>
              <i className="bi bi-caret-down-fill location-dropdown-arrow"></i>
            </div>
          </div>

          {/* CENTER SECTION: Catalog/Restaurant Search Engine */}
          <div className="navbar-center">
            <form className="search-bar-wrapper" onSubmit={handleSearch}>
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

          {/* RIGHT SECTION: Cart Widget, Profile Management, & Global Theme Toggle */}
          <div className="navbar-right">
            {user ? (
              <div className="authenticated-actions">
                <div className="cart-badge-wrapper" onClick={() => setIsCartOpen(true)}>
                  <i className="bi bi-bag cart-icon"></i>
                  {totalItems > 0 && (
                    <span className="cart-count-badge">{totalItems}</span>
                  )}
                </div>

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
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          display: 'block'
                        }}
                        onError={(e) => {
                          // Swap view to backup initials layout on faulty asset resolution strings
                          e.target.style.display = 'none';
                          const fallbackCircle = e.target.parentElement.querySelector('.user-initials-circle');
                          if (fallbackCircle) fallbackCircle.style.display = 'flex';
                        }}
                      />
                    ) : (
                      <div className="user-initials-circle">
                        {getInitials(user.username)}
                      </div>
                    )}

                    {/* Hidden backup target initialized for error handler fallbacks */}
                    {userImage && (
                      <div className="user-initials-circle" style={{ display: 'none' }}>
                        {getInitials(user.username)}
                      </div>
                    )}
                    <i className="bi bi-caret-down-fill dropdown-arrow-icon"></i>
                  </button>

                  {showDropdown && (
                    <div className="dropdown-menu-box">
                      <div 
                        className="dropdown-header-info"
                        onClick={() => { navigate('/profile'); setShowDropdown(false); }}
                        style={{ cursor: 'pointer' }}
                      >
                        <strong>{user.username || 'User'}</strong>
                        <span className="user-role-badge">
                          {user.isAdmin || user.role === 'admin' || user.role === 'restaurantadmin' || user.ownedRestaurantId 
                            ? 'Restaurant Admin' 
                            : 'Regular User'}
                        </span>
                      </div>
                      <hr className="dropdown-divider" />

                      {user.isAdmin && (
                        <button onClick={() => { navigate('/admin'); setShowDropdown(false); }} className="dropdown-item">
                          <i className="bi bi-gear dropdown-item-icon"></i> Management Workspace
                        </button>
                      )}

                      <button onClick={() => { navigate('/home'); setShowDropdown(false); }} className="dropdown-item">
                        <i className="bi bi-house dropdown-item-icon"></i> Home Feed
                      </button>
                      <button onClick={handleLogout} className="dropdown-item text-danger">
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

            <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Toggle Theme">
              {theme === 'light' ? (
                <i className="bi bi-moon-stars-fill theme-icon"></i>
              ) : (
                <i className="bi bi-sun-fill theme-icon"></i>
              )}
            </button>
          </div>

        </div>
      </header>

      {/* Persistent Shopping Basket Drawer */}
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}

export default Navbar;