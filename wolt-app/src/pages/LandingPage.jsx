import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  const navigate = useNavigate();
  const location = useLocation(); // Extracts the router navigation state properties
  
  // Local states for address lookup field input and dynamic text banner animations
  const [address, setAddress] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [fadeClass, setFadeClass] = useState('fade-in');

  const alternatingWords = ["EVERYTHING.", "PIZZA.", "BURGERS.", "SUSHI.", "DESSERTS."];

  // 1. SESSION MANAGEMENT & RE-ROUTING EVALUATOR
  useEffect(() => {
    const token = localStorage.getItem('token');
    
    // Checks if the user explicitly clicked the logo link inside an internal navbar wrapper
    const arrivedFromLogo = location.state?.fromLogoClick;

    // Direct existing valid user sessions straight back to main dashboard workspace, 
    // unless they specifically wanted to preview this marketing landing view from a logo press.
    if (token && !arrivedFromLogo) {
      navigate('/home', { replace: true });
    }
  }, [navigate, location]);

  // 2. AUTO-SWAPPING TYPOGRAPHIC TEXT ALTERNATOR LOOP
  useEffect(() => {
    const intervalId = setInterval(() => {
      // Trigger out-fade transition first
      setFadeClass('fade-out');
      
      setTimeout(() => {
        // Increment array index loops safely using modulo
        setWordIndex((prevIndex) => (prevIndex + 1) % alternatingWords.length);
        // Fade word back into focus
        setFadeClass('fade-in');
      }, 400); // 400ms duration aligns with CSS transition values

    }, 2800); // Swaps keywords every 2.8 seconds

    // Clean up timer loop on component unmount to prevent resource memory leaks
    return () => clearInterval(intervalId);
  }, [alternatingWords.length]);

  // 3. LOOKUP LOCATION SUBMIT TRANSACTION HANDLER
  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (!address.trim()) return;

    // Cache the verified delivery address input string to coordinate backend API feeds globally
    localStorage.setItem('user_geolocation', address.trim());
    
    // Route user into home view feeds
    navigate('/home');
  };

  return (
    <div className="wolt-landing-wrapper">
      
      {/* ==========================================
         TOP HERO SECTION VIEWPORTS
         ========================================== */}
      <section className="landing-blue-hero">
        <div className="hero-inner-frame">
          
          {/* Sustainability Status Capsule */}
          <span className="sustainability-capsule">
            <i className="bi bi-heart-fill sustainability-icon"></i> Delivered sustainably ›
          </span>
          
          {/* Animated Dynamic Focus Header Titles */}
          <h1 className="alternating-hero-title">
            <span className={`dynamic-swap-word ${fadeClass}`}>
              {alternatingWords[wordIndex]}
            </span>
            <br />
            DELIVERED.
          </h1>

          {/* Search Location Form Input Element */}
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

        {/* Brand Overlay Logo Track Carousel Layout */}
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

      {/* ==========================================
         LOWER fold MARKETING CONTENT MATRIX PANELS
         ========================================== */}
      <section className="landing-scroll-body">
        <div className="scroll-content-max">
          
          <h2 className="scroll-headline-title">Life tastes better with Kemolt</h2>
          <p className="scroll-subtitle-text">Almost everything delivered to you – quickly, reliably, and affordably</p>

          <div className="promo-cards-grid-row">
            
            {/* CARD 1: Logistics & Fleet Driver Sign-up Portal Card */}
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

            {/* CARD 2: Restaurant Merchants Onboarding Channel Card */}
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

            {/* CARD 3: Direct Customer Support Care Services Grid Item Card */}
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