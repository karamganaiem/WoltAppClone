import React from 'react';
import './RestaurantCard.css';

function RestaurantCard({ data, onClick }) {
    return (
        <div className="restaurant-card" onClick={onClick}>
            <img src={data.imageUrl} alt={data.name} className="restaurant-image" />
            <div className="restaurant-info">
                <h3>{data.name}</h3>
                <p className="description">{data.description}</p>
            </div>
        </div>
    );
}

export default RestaurantCard;