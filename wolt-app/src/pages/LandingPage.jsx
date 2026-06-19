import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom'; // Added useLocation
import './LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();
  const location = useLocation(); // Allows us to read state passed via navigate()
  const [address, setAddress] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [fadeClass, setFadeClass] = useState('fade-in');

  useEffect(() => {
    const token = localStorage.getItem('token');
    
    // Check if the user reached here by clicking the internal Navbar logo
    const arrivedFromLogo = location.state?.fromLogoClick;

    // Only auto-redirect to /home if the user has a token AND did NOT intentionally click the navbar logo
    if (token && !arrivedFromLogo) {
      navigate('/home', { replace: true });
    }
  }, [navigate, location]);

  // ---------------------------------------

  const alternatingWords = ["EVERYTHING.", "PIZZA.", "BURGERS.", "SUSHI.", "DESSERTS."];

  // Auto-swapping typographic text alternator interval loop
  useEffect(() => {
    const intervalId = setInterval(() => {
      setFadeClass('fade-out');
      
      setTimeout(() => {
        setWordIndex((prevIndex) => (prevIndex + 1) % alternatingWords.length);
        setFadeClass('fade-in');
      }, 400); // Wait for fade out animation to finish before updating string value

    }, 2800); // Swap every 2.8 seconds

    return () => clearInterval(intervalId);
  }, []);

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!address.trim()) return;

    // Inject geolocation address directly to update top Navbar lookup values globally
    localStorage.setItem('user_geolocation', address.trim());
    
    // Smoothly push layout context forward into home restaurant feed slider workspace
    navigate('/home');
  };

  return (
    <div className="wolt-landing-wrapper">
      
      {/* 1. TOP HERO SECTION BLOCKS (Matches image_d262c2.jpg) */}
      <section className="landing-blue-hero">
        <div className="hero-inner-frame">
          {/* החלפת הלב באייקון לב מלא של Bootstrap */}
          <span className="sustainability-capsule">
            <i className="bi bi-heart-fill sustainability-icon"></i> Delivered sustainably ›
          </span>
          
          <h1 className="alternating-hero-title">
            <span className={`dynamic-swap-word ${fadeClass}`}>
              {alternatingWords[wordIndex]}
            </span>
            <br />
            DELIVERED.
          </h1>

          <form onSubmit={handleAddressSubmit} className="landing-search-form">
            <div className="address-input-pill-wrapper">
              <i className="bi bi-geo-alt-fill pill-geo-icon"></i>
              <input 
                type="text" 
                placeholder="Enter your geolocation" 
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="address-pill-input"
                required
              />
              <button type="submit" className="pill-target-locate-btn" aria-label="Locate me">
                <i className="bi bi-crosshair"></i>
              </button>
            </div>
          </form>
        </div>

        {/* Brand Horizontal Logo Track Layer (Matches bottom overlay of image_d262c2.jpg) */}
        <div className="brand-logo-carousel-track">
          <div className="mock-brand-icon b-ice-cream">Ice Cream</div>
          <div className="mock-brand-icon b-coffee-shop">Coffee</div>
          <div className="mock-brand-icon b-super-market">Super Market</div>
          <div className="mock-brand-icon b-drive">Kemolt Drive</div>
          <div className="mock-brand-icon b-shoes">Shoes</div>
          <div className="mock-brand-icon b-pharmacy">Pharmacy</div>
          <div className="mock-brand-icon b-mini-market">Mini Market</div>
          <div className="mock-brand-icon b-drinks">Drinks</div>
        </div>
      </section>

      {/* 2. LOWER SECTION SCROLL PANELS (Matches image_d26244.jpg & image_d261ed.jpg layout rules) */}
      <section className="landing-scroll-body">
        <div className="scroll-content-max">
          
          <h2 className="scroll-headline-title">Life tastes better with Kemolt</h2>
          <p className="scroll-subtitle-text">Almost everything delivered to you – quickly, reliably, and affordably</p>

          <div className="promo-cards-grid-row">
            
            {/* CARD 1: Courier Logistics Info Block */}
            <div className="promo-display-card text-white card-courier">
              <div className="promo-card-overlay"></div>
              <img 
                src="/deliveryMan.jpg" 
                alt="Courier delivery" 
                className="promo-bg-image"
              />
              <div className="promo-card-content">
                <h3>Become a courier partner</h3>
                <p>Earn competitive money by delivering food and orders to local customers. Set your own flexible node schedules seamlessly.</p>
              </div>
            </div>

            {/* CARD 2: Merchant Sign up Marketplace Hub */}
            <div className="promo-display-card text-white card-merchant">
              <div className="promo-card-overlay"></div>
              <img 
                src="/customers.jpg" 
                alt="Store frontline restaurant chef" 
                className="promo-bg-image"
              />
              <div className="promo-card-content">
                <h3>Reach new customers</h3>
                <p>We help you grow your business by helping thousands of hungry users discover and buy your signature menu items.</p>
              </div>
            </div>

            {/* CARD 3: World-Class Direct Support Grid Panel */}
            <div className="promo-display-card text-dark card-support">
              <img 
                src="/laptop.jpg" 
                alt="Customer support team assistance" 
                className="promo-bg-image-light"
              />
              <div className="promo-card-content">
                <h3>Real support from real people</h3>
                <p>Our world-class local customer care and support team has your back at every stage, with friendly assistance and blazing fast response times.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default LandingPage;