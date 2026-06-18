import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Slider from './slider';
import ProductCard from '../components/ProductCard';
import './homePage.css';

function RestaurantPage() {
    const { id } = useParams();

    const [products, setProducts] = useState([]);
    const [restaurant, setRestaurant] = useState(null);
    const [cart, setCart] = useState([]); // Local shopping cart

    // Load restaurant details and products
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

    // Add selected product to cart
    const handleAddToCart = (product) => {
        setCart(prevCart => [...prevCart, product]);
        console.log('Cart:', [...cart, product]);
    };

    return (
        <div className="home-container">
            <h1 style={{ padding: '0 1rem', color: 'var(--text-primary)' }}>
                {restaurant ? restaurant.name : 'Loading...'} Menu
            </h1>

            <p style={{ padding: '0 1rem', color: 'var(--text-secondary)' }}>
                Cart items: {cart.length}
            </p>

            {products.length > 0 ? (
                <Slider
                    title="Popular Items"
                    items={products}
                    renderItem={(product) => (
                        <ProductCard
                            data={product}
                            isAdmin={false}
                            onAddToCart={handleAddToCart}
                        />
                    )}
                />
            ) : (
                <p style={{ padding: '0 1rem', color: 'var(--text-secondary)' }}>
                    No products found for this restaurant yet.
                </p>
            )}
        </div>
    );
}

export default RestaurantPage;