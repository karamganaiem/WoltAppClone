import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';
import Slider from './slider'; 
import HomeHero from '../components/HomeHero';
import './homePage.css';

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

        if (activeUser && activeUser.latitude && activeUser.longitude) {
            const lat = parseFloat(activeUser.latitude);
            const lng = parseFloat(activeUser.longitude);
            
            setUserLocation({ lat, lng });
            
            // Execute concurrent fetches to capture both original order and backend distances
            Promise.all([
                fetch('http://localhost:3000/api/restaurants').then(res => res.json()),
                fetch(`http://localhost:3000/api/restaurants?userLat=${lat}&userLon=${lng}`).then(res => res.json())
            ])
            .then(([rawRestaurants, distancedRestaurants]) => {
                // Map the backend distances onto the unsorted base array
                const mergedRestaurants = rawRestaurants.map(rest => {
                    const matchingRest = distancedRestaurants.find(dr => dr.id === rest.id);
                    return { ...rest, distance: matchingRest ? matchingRest.distance : undefined };
                });
                setRestaurants(mergedRestaurants);
            })
            .catch(err => console.error("Error fetching concurrent restaurants:", err));
            
        } else {
            fetch('http://localhost:3000/api/restaurants') 
                .then(res => res.json())
                .then(data => setRestaurants(data))
                .catch(err => console.error("Error fetching raw restaurants:", err));
        }
    }, []);

    // 1. All Restaurants: Maintains unsorted original order but includes distance data
    const filteredRestaurants = selectedCategory 
        ? restaurants.filter(rest => rest.category?.toLowerCase() === selectedCategory.toLowerCase()) 
        : restaurants;

    // 2. Nearby Restaurants: Filters by 60km radius and sorts closest to furthest
    const nearbyRestaurants = [...restaurants]
        .filter(rest => rest.distance !== undefined && rest.distance !== null && rest.distance <= 60)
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