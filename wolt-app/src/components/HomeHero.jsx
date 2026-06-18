import React from 'react';
import './HomeHero.css';

function HomeHero() {
  return (
    <div className="kemolt-hero-rectangle">
      {/* Visual Overlay to ensure description text remains perfectly readable */}
      <div className="hero-dark-overlay"></div>
      
      {/* Background Image Asset */}
      <img 
        src="/pizza.jpg" 
        alt="Delicious local food" 
        className="hero-background-img"
      />

      {/* Content Layer */}
      <div className="hero-content-frame">
        <span className="hero-badge">
          {/* החלפת הברק של גוגל באייקון ברק רשמי של Bootstrap */}
          <i className="bi bi-lightning-charge-fill hero-badge-icon"></i> 
          KEMOLT DELIVERY
        </span>
        
        <h1 className="hero-main-title">
          Your favorite local flavors, <br />
          delivered straight to your door.
        </h1>
        <p className="hero-sub-description">
          Craving something delicious? Discover top-rated neighborhood restaurants and daily essentials, picked fresh and delivered to you in minutes.
        </p>
        
        {/* Decorative elements or call-to-action hint */}
        <div className="hero-status-tag">
          <span className="status-dot"></span> Over 50+ couriers active nearby for instant dispatch
        </div>
      </div>
    </div>
  );
}

export default HomeHero;