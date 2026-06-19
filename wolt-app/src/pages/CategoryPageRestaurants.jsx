import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';

function CategoryPageRestaurants() {
    const { categoryName } = useParams();
    const navigate = useNavigate();
    const [restaurants, setRestaurants] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/api/restaurants')
            .then(res => res.json())
            .then(data => {
                // Filter locally by category
                const filtered = data.filter(r => r.category === categoryName);
                setRestaurants(filtered);
            })
            .catch(err => console.error(err));
    }, [categoryName]);

    return (
        <div className="home-container">
            <h1 className="section-title">{categoryName} Restaurants</h1>
            <div className="grid-layout">
                {restaurants.map(rest => (
                    <RestaurantCard 
                        key={rest.id} 
                        restaurant={rest} 
                        onClick={() => navigate(`/restaurant/${rest.id}`)} 
                    />
                ))}
            </div>
        </div>
    );
}
export default CategoryPageRestaurants;