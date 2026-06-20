import React from 'react';
import './HomeHero.css';

function HomeHero() {
  return (
    <div className="kemolt-hero-rectangle">
      {/* Dark overlay backdrop ensures white letters contrast safely over variable image colors */}
      <div className="hero-dark-overlay"></div>
      
      {/* Background Cover Asset */}
      <img 
        src="/pizza.jpg" 
        alt="Delicious local food" 
        className="hero-background-img"
      />

      {/* Main Interactive Text Content Area */}
      <div className="hero-content-frame">
        <span className="hero-badge">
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
        
        {/* Dynamic active status layout display */}
        <div className="hero-status-tag">
          <span className="status-dot"></span> Over 50+ couriers active nearby for instant dispatch
        </div>
      </div>
    </div>
  );
}

export default HomeHero;