import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Slider from './slider';
import ProductCard from '../components/ProductCard';
import './RestaurantPage.css';
import { useNavigate } from 'react-router-dom'; // 1. Import this
import { useCart } from '../context/CartContext';

function RestaurantPage() {
    const navigate = useNavigate(); // 2. Add this line inside the function
    const { id } = useParams();
    const [products, setProducts] = useState([]);
    const [restaurant, setRestaurant] = useState(null);
    const { addToCart, totalItems } = useCart();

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

    return (
        <div className="restaurant-page-container">
            {/* WIDE BANNER HEADER */}
            <div className="restaurant-banner-wrapper">
                <img 
                    src={restaurant.imageUrl || 'https://placehold.co/1200x400?text=No+Image'} 
                    alt={restaurant.name} 
                    className="restaurant-banner-image"
                />
                <div className="restaurant-banner-content">
                    <h1 className="banner-title">{restaurant.name}</h1>
                    <span className="banner-category">{restaurant.category}</span>
                    <p className="banner-description">{restaurant.description}</p>
                </div>
            </div>

            {/* MENU SECTION */}
            <div className="restaurant-menu-section">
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