import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RestaurantCard from '../components/RestaurantCard';
import Slider from './slider'; // Import your Slider component
import HomeHero from '../components/HomeHero';
import './homePage.css';

function Home() { 
    const [restaurants, setRestaurants] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetch('http://localhost:3000/api/restaurants') 
            .then(res => res.json())
            .then(data => setRestaurants(data))
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="home-container">
            <HomeHero/>
            <h2>Restaurants</h2>
            
            {/* Replace the grid div with Slider */}
            <Slider 
                title="" // Slider handles the layout, title inside slider if needed
                items={restaurants} 
                itemsPerPage={6} // Force 6 items per view
                renderItem={(rest) => (
                    <RestaurantCard 
                        key={rest.id} 
                        restaurant={rest} 
                        onClick={() => navigate(`/restaurant/${rest.id}`)} 
                    />
                )} 
            />
        </div>
    );
}

export default Home;