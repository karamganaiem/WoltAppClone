import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

// Core structural components
import Navbar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';

// View workspace page routing paths
import SearchResults from './pages/SearchResults';
import Home from './pages/homePage';
import Login from './pages/loginPage';
import Register from './pages/registerPage';
import AdminDashboard from './pages/adminDashboard';
import RestaurantPage from './pages/RestaurantPage';
import ProfilePage from './pages/ProfilePage';
import LandingPage from './pages/LandingPage';
import CategoryPageRestaurants from './pages/CategoryPageRestaurants';
import CategoryPageProducts from './pages/CategoryPageProducts';

import './App.css';

/**
 * 1. ROOT PATH DISPATCHER COMPONENT
 * Conditionally serves either the Home feed dashboard or the marketing LandingPage view.
 * Respects internal history location states passed when an authenticated user 
 * explicitly requests to review the landing view by clicking the Navbar logo icon.
 */
function RootRoute({ isAuthenticated, user }) {
    const location = useLocation();
    
    // Check if the router state signals an intentional click on the header branding logo
    const forcedLanding = location.state?.fromLogoClick;

    // Route active user sessions directly to their main feed, unless they clicked the logo
    if (isAuthenticated && !forcedLanding) {
        return <Home user={user} />;
    }
    
    // Fallback for guest users or users intentionally viewing marketing details
    return <LandingPage />;
}

/**
 * 2. MAIN APPLICATION CORE MODULE
 * Houses global application lifecycle tracks, themes, and global Context Providers.
 */
function App() {
    // Initialize session state records directly from local cache layers
    const [user, setUser] = useState(() => {
        const sessionData = localStorage.getItem('user_session');
        return sessionData ? JSON.parse(sessionData) : null;
    });
    
    const [theme, setTheme] = useState('dark');
    const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

    // Sync global state values whenever session tokens are written or purged
    useEffect(() => {
        const token = localStorage.getItem('token');
        const sessionData = localStorage.getItem('user_session');
        
        if (sessionData && !user) {
            setUser(JSON.parse(sessionData));
        } else if (!sessionData && user) {
            setUser(null);
        }
        
        setIsAuthenticated(!!token);
    }, [user, isAuthenticated]);    

    // Synchronize global visual theme attributes with the root DOM element node
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    };

    return (
        <CartProvider>
        <Router>
            <div className="app-layout">
                {/* Global Top Banner Navigation Wrapper */}
                <Navbar 
                    theme={theme} 
                    toggleTheme={toggleTheme} 
                    user={user} 
                    setUser={setUser} 
                    setIsAuthenticated={setIsAuthenticated} 
                />
                
                {/* Main Content Workspace Router Layouts */}
                <main className="main-content">
                    <Routes>
                        {/* Root Path Conditional Routing Switch */}
                        <Route 
                            path="/" 
                            element={<RootRoute isAuthenticated={isAuthenticated} user={user} />} 
                        />
                        
                        <Route path="/home" element={<Home user={user} />} />

                        {/* Category and Catalog Filter Sliders */}
                        <Route path="/category/restaurants/:categoryName" element={<CategoryPageRestaurants />} />
                        <Route path="/category/products/:categoryName" element={<CategoryPageProducts />} />
                        
                        {/* Guest Authentication Routing Paths */}
                        <Route 
                            path="/login" 
                            element={isAuthenticated ? <Navigate to="/home" replace /> : <Login setUser={setUser} setIsAuthenticated={setIsAuthenticated} />} 
                        />
                        <Route 
                            path="/register" 
                            element={isAuthenticated ? <Navigate to="/home" replace /> : <Register />} 
                        />

                        {/* Role-Gated Admin Management Panels */}
                        <Route
                            path="/admin"
                            element={
                                <ProtectedRoute allowedRoles={['admin', 'restaurantOwner']}>
                                    <AdminDashboard />
                                </ProtectedRoute>
                            }
                        />

                        <Route path="/search" element={<SearchResults />} />

                        {/* Standard Authenticated Customer Settings Views */}
                        <Route
                            path="/profile"
                            element={
                                <ProtectedRoute>
                                    <ProfilePage />
                                </ProtectedRoute>
                            }
                        />
                        
                        <Route path="/restaurant/:id" element={<RestaurantPage />} />

                        {/* Wildcard Catch-All Fallback Redirect */}
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
            </div>
        </Router>
        </CartProvider>
    );
}

export default App;