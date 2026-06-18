import React from 'react';
import './RestaurantCard.css';

function RestaurantCard({ data, onClick, onAddToCart }) {
    return (
        <div className="restaurant-card">
            <div onClick={onClick}>
                <img
                    src={data.imageUrl}
                    alt={data.name}
                    className="restaurant-image"
                />

                <div className="restaurant-info">
                    <h3>{data.name}</h3>
                    <p className="description">{data.description}</p>
                </div>
            </div>

            <button
                className="add-to-cart-btn"
                onClick={(e) => {
                    e.stopPropagation(); // Prevent card click when adding to cart
                    onAddToCart(data); // Add selected product to cart
                }}
            >
                Add to Cart
            </button>
        </div>
    );
}

export default RestaurantCard;