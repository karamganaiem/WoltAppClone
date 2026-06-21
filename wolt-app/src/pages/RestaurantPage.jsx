import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import Slider from './slider';
import ProductCard from '../components/ProductCard';
import './RestaurantPage.css';
import { useNavigate } from 'react-router-dom'; 
import { useCart } from '../context/CartContext';

const BACKEND_URL = 'http://localhost:3000'; // Base backend URL to prefix local static images

function RestaurantPage() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [products, setProducts] = useState([]);
    const [restaurant, setRestaurant] = useState(null);
    const { addToCart, totalItems } = useCart();

    // 1. Initialize the reference silently
    const menuRef = useRef(null);

    useEffect(() => {
        fetch(`http://localhost:3000/api/restaurants/${id}`)
            .then(res => res.json())
            .then(data => setRestaurant(data))
            .catch(err => console.error("Restaurant fetch error:", err));

        fetch(`http://localhost:3000/api/restaurants/${id}/products`)
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error("Products fetch error:", err));
    }, [id]);

    const handleAddToCart = (product) => {
        addToCart(product);
    };

    if (!restaurant) {
        return <div style={{ padding: '2rem', color: 'white' }}>Loading menu...</div>;
    }

    // --- MAP THE BANNER PATH SECURELY WITH BACKEND DOMAIN ORIGIN ---
    const restaurantBannerUrl = restaurant.imageUrl
        ? (restaurant.imageUrl.startsWith('http') ? restaurant.imageUrl : `${BACKEND_URL}/${restaurant.imageUrl}`)
        : 'https://placehold.co/1200x400?text=No+Image';

    return (
        <div className="restaurant-page-container">
            {/* WIDE BANNER HEADER */}
            <div className="restaurant-banner-wrapper">
                <img 
                    src={restaurantBannerUrl} 
                    alt={restaurant.name} 
                    className="restaurant-banner-image"
                    onError={(e) => { e.target.src = 'https://placehold.co/1200x400?text=No+Image'; }}
                />
                <div className="restaurant-banner-content">
                    <h1 className="banner-title">{restaurant.name}</h1>
                    <span className="banner-category">{restaurant.category}</span>
                    <p className="banner-description">{restaurant.description}</p>
                </div>
            </div>

            {/* MENU SECTION */}
            {/* 2. Attach the reference to the target element */}
            <div className="restaurant-menu-section" ref={menuRef}>
                <div className="menu-header">
                    <h2>Popular Items</h2>
                    <span className="cart-counter">Cart items: {totalItems}</span>
                </div>

                {products.length > 0 ? (
                    <Slider
                        items={products}
                        itemsPerPage={5} /* Force 5 items to match slider.css */
                        renderItem={(product) => (
                            <ProductCard
                                key={product.id}
                                data={product}
                                onAddToCart={() => handleAddToCart(product)}
                                onClick={() => navigate(`/product/${product.id}`)} // Navigate to product details
                            />
                        )}
                    />
                ) : (
                    <p className="no-products-msg">No products found for this restaurant.</p>
                )}
            </div>
        </div>
    );
}

export default RestaurantPage;