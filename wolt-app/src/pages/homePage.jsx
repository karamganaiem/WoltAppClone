import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';
import Slider from './slider'; 
import HomeHero from '../components/HomeHero';
import { calculateDistance } from '../utils/geoUtils'; 
import './homePage.css';

function Home() { 
    const [restaurants, setRestaurants] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [userLocation, setUserLocation] = useState(null);
    const navigate = useNavigate();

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
        fetch('http://localhost:3000/api/restaurants') 
            .then(res => res.json())
            .then(data => setRestaurants(data))
            .catch(err => console.error("Error fetching restaurants:", err));

        navigator.geolocation.getCurrentPosition(
            (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
            (err) => console.warn("Location access denied:", err)
        );
    }, []);

    const filteredRestaurants = selectedCategory 
        ? restaurants.filter(rest => rest.category?.toLowerCase() === selectedCategory.toLowerCase()) 
        : restaurants;

    const nearbyRestaurants = [...restaurants].sort((a, b) => {
        if (!userLocation || !a.latitude || !a.longitude || !b.latitude || !b.longitude) return 0;
        
        const distA = calculateDistance(userLocation.lat, userLocation.lng, a.latitude, a.longitude);
        const distB = calculateDistance(userLocation.lat, userLocation.lng, b.latitude, b.longitude);
        return distA - distB;
    });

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

            {/* MOVED: Category Restaurants / All Restaurants */}
            <h2 className="section-title">
                {selectedCategory ? `${selectedCategory} Restaurants` : "All Restaurants"}
            </h2>
            
            {filteredRestaurants.length > 0 ? (
                <Slider 
                    items={filteredRestaurants} 
                    itemsPerPage={Math.min(filteredRestaurants.length, 5)} 
                    renderItem={(rest) => {
                        const dist = (userLocation && rest.latitude && rest.longitude) 
                            ? calculateDistance(userLocation.lat, userLocation.lng, rest.latitude, rest.longitude) 
                            : null;
                        return (
                            <RestaurantCard 
                                key={rest.id} 
                                restaurant={rest} 
                                distance={dist}
                                onClick={() => navigate(`/restaurant/${rest.id}`)} 
                            />
                        );
                    }} 
                />
            ) : (
                <p className="no-results-msg">No restaurants found in this category.</p>
            )}

            {/* MOVED: Restaurants Near You */}
            {userLocation && (
                <>
                    <h2 className="section-title">Restaurants Near You</h2>
                    <Slider 
                        items={nearbyRestaurants} 
                        itemsPerPage={5}
                        renderItem={(rest) => {
                            const dist = (rest.latitude && rest.longitude) 
                                ? calculateDistance(userLocation.lat, userLocation.lng, rest.latitude, rest.longitude) 
                                : null;
                            return (
                                <RestaurantCard 
                                    key={rest.id} 
                                    restaurant={rest} 
                                    distance={dist}
                                    onClick={() => navigate(`/restaurant/${rest.id}`)} 
                                />
                            );
                        }} 
                    />
                </>
            )}
        </div>
    );
}

export default Home;