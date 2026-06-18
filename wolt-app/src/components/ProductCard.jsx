import React, { useState } from 'react';
import './ProductCard.css';

function ProductCard({ data, onClick, onAddToCart }) {
    // Initialize image state with the prop URL, or a direct fallback if missing
    const [imgSrc, setImgSrc] = useState(data.imageUrl || 'https://placehold.co/400x400?text=No+Image');

    // Triggered automatically by the browser if the image URL returns a 404/403
    const handleImageError = () => {
        setImgSrc('https://placehold.co/400x400?text=Image+Unavailable');
    };

    return (
        <div className="product-card">
            <div onClick={onClick} className="product-clickable-area">
                <img
                    src={imgSrc}
                    alt={data.name}
                    className="product-image"
                    onError={handleImageError}
                />

                <div className="product-info">
                    <h4>{data.name}</h4>
                    <p className="category-tag">{data.category}</p>
                    <p className="description">{data.description}</p>
                    {/* Add currency symbol if your database stores raw numbers */}
                    <p className="price">₪{data.price}</p> 
                </div>
            </div>

            <button
                className="add-to-cart-btn"
                onClick={(e) => {
                    e.stopPropagation(); 
                    if (onAddToCart) onAddToCart(data); 
                }}
            >
                Add to Cart
            </button>
        </div>
    );
}

export default ProductCard;