import React, { useState } from 'react';
import './ProductCard.css';

function ProductCard({ data, onAddToCart, restaurantName, onRestaurantClick }) {
    const [imgSrc, setImgSrc] = useState(data.imageUrl || 'https://placehold.co/400x400?text=No+Image');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleImageError = () => {
        setImgSrc('https://placehold.co/400x400?text=Image+Unavailable');
    };

    return (
        <>
            {/* ORIGINAL BASE CARD STRUCTURE RESTORED */}
            <div className="product-card">
                <div onClick={() => setIsModalOpen(true)} className="product-clickable-area">
                    <img
                        src={imgSrc}
                        alt={data.name}
                        className="product-image"
                        onError={handleImageError}
                    />

                    <div className="product-info">
                        <h4>{data.name}</h4>
                        <p className="category-tag">{data.category}</p>

                        {restaurantName && (
                            <div 
                                className="restaurant-badge"
                                onClick={(e) => {
                                    e.stopPropagation(); 
                                    if (onRestaurantClick) onRestaurantClick();
                                }}
                            >
                                From: {restaurantName}
                            </div>
                        )}

                        <p className="description">{data.description}</p>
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

            {/* UPGRADED HORIZONTAL MODAL STRUCTURE */}
            {isModalOpen && (
                <div className="product-modal-overlay" onClick={() => setIsModalOpen(false)}>
                    <div className="product-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="product-modal-close" onClick={() => setIsModalOpen(false)}>✕</button>
                        
                        <img 
                            src={imgSrc} 
                            alt={data.name} 
                            className="product-modal-image"
                        />
                        
                        <div className="product-modal-info">
                            <h2>{data.name}</h2>
                            <p className="category-tag">{data.category}</p>
                            <p className="description">{data.description}</p>
                            <p className="price">₪{data.price}</p>
                            <button 
                                className="add-to-cart-btn modal-cart-btn" 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (onAddToCart) onAddToCart(data);
                                    setIsModalOpen(false); 
                                }}
                            >
                                Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default ProductCard;