import React from 'react';
import './RestaurantCard.css';

function RestaurantCard({ restaurant, onClick }) {
    // 1. Guard clause: If there's no data yet, don't crash
    if (!restaurant) return null; 

    const imageUrl = restaurant.imageUrl || 'https://placehold.co/300x200?text=No+Image';

    return (
        <div className="restaurant-card" onClick={onClick}>
            {/* 2. Optional chaining and fallback image */}
            <img 
                src={restaurant?.imageUrl || 'https://placehold.co/300x200?text=No+Image'} 
                alt={restaurant?.name || 'Restaurant'} 
                className="restaurant-image" 
            />
            <div className="restaurant-info">
                <h3>{restaurant?.name}</h3>
                <p>{restaurant?.description}</p>
            </div>
        </div>
    );
}

export default RestaurantCard;