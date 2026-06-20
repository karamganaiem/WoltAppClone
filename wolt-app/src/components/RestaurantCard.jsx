import React from 'react';
import './RestaurantCard.css';

const BACKEND_URL = 'http://localhost:3000'; // Base backend URL to prefix local static images

function RestaurantCard({ restaurant, onClick, distance }) {
    if (!restaurant) return null; 

    // Compute the accurate full asset URL cleanly
    const restaurantImgUrl = restaurant?.imageUrl
        ? (restaurant.imageUrl.startsWith('http') ? restaurant.imageUrl : `${BACKEND_URL}/${restaurant.imageUrl}`)
        : 'https://placehold.co/300x200?text=No+Image';

    return (
        <div className="restaurant-card" onClick={onClick}>
            <img 
                src={restaurantImgUrl} 
                alt={restaurant?.name || 'Restaurant'} 
                className="restaurant-image" 
                onError={(e) => { e.target.src = 'https://placehold.co/300x200?text=No+Image'; }}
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