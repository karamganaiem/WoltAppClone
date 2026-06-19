import React from 'react';
import './RestaurantCard.css';

function RestaurantCard({ restaurant, onClick, distance }) {
    if (!restaurant) return null; 

    return (
        <div className="restaurant-card" onClick={onClick}>
            <img 
                src={restaurant?.imageUrl || 'https://placehold.co/300x200?text=No+Image'} 
                alt={restaurant?.name || 'Restaurant'} 
                className="restaurant-image" 
            />
            <div className="restaurant-info">
                <h3>{restaurant?.name}</h3>
                <p className="description">{restaurant?.description}</p>
                {/* Render distance if provided */}
                {distance !== null && distance !== undefined && (
                    <span className="distance-label">
                        • {distance.toFixed(1)} km away
                    </span>
                )}
            </div>
        </div>
    );
}

export default RestaurantCard;