import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';
import Slider from './slider'; 
import HomeHero from '../components/HomeHero';
import './homePage.css';

// Haversine formula to calculate straight-line distance between two coordinates in kilometers
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    if (!lat1 || !lon1 || !lat2 || !lon2) return null;
    const R = 6371; 
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
};

function Home() { 
    const [restaurants, setRestaurants] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [userLocation, setUserLocation] = useState(null);
    const navigate = useNavigate();

    const allRestaurantsRef = useRef(null);

    const categories = [
        { id: 1, name: "Burgers", icon: "🍔" },
        { id: 2, name: "Sushi", icon: "🍣" },
        { id: 3, name: "Pizza", icon: "🍕" },
        { id: 4, name: "Asian", icon: "🍜" },
        { id: 5, name: "Mexican", icon: "🌮" },
        { id: 6, name: "Desserts", icon: "🍰" },
        { id: 7, name: "Breakfast", icon: "🍳" },
        { id: 8, name: "Vegan", icon: "🌿" },
        { id: 9, name: "Italian", icon: "🍝" },
        { id: 10, name: "Street Food", icon: "🌯" },
        { id: 11, name: "Healthy", icon: "🥗" },
        { id: 12, name: "Indian", icon: "🍛" }
    ];

    useEffect(() => {
        const activeUser = JSON.parse(localStorage.getItem('user_session'));

        // 1. Extract location but DO NOT send to backend
        if (activeUser && activeUser.latitude && activeUser.longitude) {
            setUserLocation({ 
                lat: parseFloat(activeUser.latitude), 
                lng: parseFloat(activeUser.longitude) 
            });
        }

        // 2. Fetch raw, unsorted array from the database
        fetch('http://localhost:3000/api/restaurants')
            .then(res => res.json())
            .then(data => setRestaurants(data))
            .catch(err => console.error("Error fetching restaurants:", err));
    }, []);

    // 3. Calculate distance for EVERY restaurant first
    const restaurantsWithDistance = restaurants.map(rest => ({
        ...rest,
        distance: userLocation 
            ? calculateDistance(userLocation.lat, userLocation.lng, rest.latitude, rest.longitude) 
            : null
    }));

    // 4. Apply category filters (Remains Unsorted)
    const filteredRestaurants = selectedCategory 
        ? restaurantsWithDistance.filter(rest => rest.category?.toLowerCase() === selectedCategory.toLowerCase()) 
        : restaurantsWithDistance;

    // 5. Filter by radius AND sort ascending by distance for the Nearby section
    const nearbyRestaurants = restaurantsWithDistance
        .filter(rest => rest.distance !== null && rest.distance <= 60)
        .sort((a, b) => a.distance - b.distance);

    return (
        <div className="home-container">
            <HomeHero/>

            <div className="section-header">
                <h2 className="section-title">Categories</h2>
                <p className="helper-text">Select a category to discover your favorite food.</p>
            </div>
            
            <Slider 
                items={categories} 
                itemsPerPage={5}
                renderItem={(cat) => (
                    <div 
                        className={`category-card ${selectedCategory === cat.name ? 'active' : ''}`} 
                        onClick={() => setSelectedCategory(prev => prev === cat.name ? null : cat.name)}
                    >
                        <span className="cat-icon">{cat.icon}</span>
                        <span className="cat-name">{cat.name}</span>
                    </div>
                )} 
            />

            <h2 className="section-title" ref={allRestaurantsRef}>
                {selectedCategory ? `${selectedCategory} Restaurants` : "All Restaurants"}
            </h2>
            
            {filteredRestaurants.length > 0 ? (
                <Slider 
                    items={filteredRestaurants} 
                    itemsPerPage={Math.min(filteredRestaurants.length, 5)} 
                    renderItem={(rest) => (
                        <RestaurantCard 
                            key={rest.id} 
                            restaurant={rest} 
                            distance={rest.distance || null}
                            onClick={() => navigate(`/restaurant/${rest.id}`)} 
                        />
                    )} 
                />
            ) : (
                <p className="no-results-msg">No restaurants found in this category.</p>
            )}

            <h2 className="section-title">Restaurants Near You</h2>
            
            {userLocation ? (
                nearbyRestaurants.length > 0 ? (
                    <Slider 
                        items={nearbyRestaurants} 
                        itemsPerPage={5}
                        renderItem={(rest) => (
                            <RestaurantCard 
                                key={rest.id} 
                                restaurant={rest} 
                                distance={rest.distance}
                                onClick={() => navigate(`/restaurant/${rest.id}`)} 
                            />
                        )} 
                    />
                ) : (
                    <p className="no-results-msg">No restaurants found near your location yet.</p>
                )
            ) : (
                <div className="location-prompt-banner">
                    <p>Sign up or log in to discover restaurants close to you!</p>
                </div>
            )}
        </div>
    );
}

export default Home;