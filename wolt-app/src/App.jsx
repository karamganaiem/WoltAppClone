import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';
import SearchResults from './pages/SearchResults';
import Home from './pages/homePage';
import Login from './pages/loginPage';
import Register from './pages/registerPage';
import AdminDashboard from './pages/adminDashboard';
import RestaurantPage from './pages/RestaurantPage';
import ProfilePage from './pages/ProfilePage';

import CategoryPageRestaurants from './pages/CategoryPageRestaurants';
import CategoryPageProducts from './pages/CategoryPageProducts';

import LandingPage from './pages/LandingPage';
import './App.css';

function App() {
    const [user, setUser] = useState(null);
    const [theme, setTheme] = useState('dark');
    
    // Check if the user currently holds an active token
    const isAuthenticated = !!localStorage.getItem('token');

    useEffect(() => {
        const sessionData = localStorage.getItem('user_session');
        if (sessionData) {
            setUser(JSON.parse(sessionData));
        }
    }, []);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    };

    return (
        <Router>
            <div className="app-layout">
                <Navbar theme={theme} toggleTheme={toggleTheme} user={user} setUser={setUser} />
                
                <main className="main-content">
                    <Routes>
                        <Route path="/profile" element={<ProfilePage />} />
                        
                        <Route path="/" element={<LandingPage />} />
                        <Route path="/home" element={<Home />} />
                        

                        <Route path="/category/restaurants/:categoryName" element={<CategoryPageRestaurants />} />
                        <Route path="/category/products/:categoryName" element={<CategoryPageProducts />} />

                        <Route 
                            path="/" 
                            element={isAuthenticated ? <Navigate to="/home" replace /> : <LandingPage />} 
                        />
                        
                        
                        <Route 
                            path="/login" 
                            element={isAuthenticated ? <Navigate to="/home" replace /> : <Login />} 
                        />
                        
                        <Route 
                            path="/register" 
                            element={isAuthenticated ? <Navigate to="/home" replace /> : <Register />} 
                        />

                        <Route
                            path="/admin"
                            element={
                                <ProtectedRoute>
                                    <AdminDashboard />
                                </ProtectedRoute>
                            }
                        />

                        <Route path="/search" element={<SearchResults />} />

                        <Route
                            path="/restaurant/:id"
                            element={<RestaurantPage />}
                        />

                        <Route
                            path="*"
                            element={<Navigate to="/" replace />}
                        />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;