import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';
import ProductCard from '../components/ProductCard';
import Slider from './slider';
import './SearchResults.css';

function SearchResults() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q')?.toLowerCase() || "";
    
    const [restaurants, setRestaurants] = useState([]);
    const [products, setProducts] = useState([]);
    const [allRestaurants, setAllRestaurants] = useState([]); // Database retention for ID lookup
    const navigate = useNavigate();
    
    useEffect(() => {
        if (!query) return;

        fetch('http://localhost:3000/api/restaurants')
            .then(res => res.json())
            .then(data => {
                setAllRestaurants(data); 
                const filtered = data.filter(r => 
                    r.name?.toLowerCase().includes(query) || 
                    (r.description && r.description.toLowerCase().includes(query))
                );
                setRestaurants(filtered);
            });

        fetch('http://localhost:3000/api/products') 
            .then(res => res.json())
            .then(data => {
                const filtered = data.filter(p => 
                    p.name?.toLowerCase().includes(query) || 
                    (p.description && p.description.toLowerCase().includes(query))
                );
                setProducts(filtered);
            });
    }, [query]);

    return (
        <div className="wolt-search-page">
            <div className="wolt-search-header-container">
                <h1 className="wolt-huge-title">Search Results for "{searchParams.get('q')}"</h1>
            </div>

            {restaurants.length > 0 ? (
                <div className="wolt-slider-section">
                    <Slider 
                        title={`Restaurants (${restaurants.length})`}
                        items={restaurants} 
                        itemsPerPage={5} 
                        renderItem={(rest) => (
                            <RestaurantCard 
                                key={rest.id} 
                                restaurant={rest} 
                                distance={null}
                                onClick={() => navigate(`/restaurant/${rest.id}`)} 
                            />
                        )} 
                    />
                </div>
            ) : null}

            {products.length > 0 ? (
                <div className="wolt-slider-section">
                    <Slider 
                        title={`Products (${products.length})`}
                        items={products} 
                        itemsPerPage={5} 
                        renderItem={(prod) => {
                            // Resolve restaurant name via ID lookup
                            const parentRest = allRestaurants.find(r => r.id === prod.restaurantId);
                            
                            return (
                                <ProductCard 
                                    key={prod.id} 
                                    data={prod}
                                    restaurantName={parentRest ? parentRest.name : null}
                                    onRestaurantClick={() => navigate(`/restaurant/${prod.restaurantId}`)} 
                                    onClick={() => navigate(`/product/${prod.id}`)} 
                                />
                            );
                        }} 
                    />
                </div>
            ) : null}

            {restaurants.length === 0 && products.length === 0 && (
                <p className="no-results-msg">No results found matching your search.</p>
            )}
        </div>
    );
}

export default SearchResults;