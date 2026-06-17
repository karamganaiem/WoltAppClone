import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Slider from './slider';
import ProductCard from '../components/ProductCard';
import './homePage.css'; // Reusing the container styles

function RestaurantPage() {
    const { id } = useParams(); // Extracts the ID from the URL
    const [products, setProducts] = useState([]);
    const [restaurant, setRestaurant] = useState(null);

    useEffect(() => {
        // 1. Fetch restaurant details (for the page title)
        fetch(`http://localhost:3000/api/restaurants/${id}`)
            .then(res => res.json())
            .then(data => setRestaurant(data))
            .catch(err => console.error("Restaurant fetch error:", err));

        // 2. Fetch the products for this specific restaurant
        fetch(`http://localhost:3000/api/restaurants/${id}/products`)
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.error("Products fetch error:", err));
    }, [id]);

    return (
        <div className="home-container">
            <h1 style={{ padding: '0 1rem', color: 'var(--text-primary)' }}>
                {restaurant ? restaurant.name : 'Loading...'} Menu
            </h1>

            {products.length > 0 ? (
                <Slider 
                    title="Popular Items" 
                    items={products} 
                    renderItem={(product) => (
                        <ProductCard 
                            data={product} 
                            isAdmin={false} // Ensures edit/remove buttons remain hidden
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