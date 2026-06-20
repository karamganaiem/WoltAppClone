import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

import Navbar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';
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


// 1. Core Component to evaluate root navigation vs intentional navbar logo clicks
function RootRoute({ isAuthenticated, user }) {
    const location = useLocation();
    
    // Check if navigation passed a specialized history flag from Navbar logo clicks
    const forcedLanding = location.state?.fromLogoClick;

    // Default authenticated users go directly to Home feed, unless they intentionally clicked the logo
    if (isAuthenticated && !forcedLanding) {
        return <Home user={user} />;
    }
    
    // Guest users or logged-in users who clicked the logo see the LandingPage
    return <LandingPage />;
}

function App() {
    const [user, setUser] = useState(() => {
        const sessionData = localStorage.getItem('user_session');
        return sessionData ? JSON.parse(sessionData) : null;
    });
    
    const [theme, setTheme] = useState('dark');
    const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));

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
                <Navbar 
                    theme={theme} 
                    toggleTheme={toggleTheme} 
                    user={user} 
                    setUser={setUser} 
                    setIsAuthenticated={setIsAuthenticated} 
                />
                
                <main className="main-content">
                    <Routes>
                        {/* 2. Root path handles dynamic conditional mapping through our helper component */}
                        <Route 
                            path="/" 
                            element={<RootRoute isAuthenticated={isAuthenticated} user={user} />} 
                        />
                        
                        <Route path="/home" element={<Home user={user} />} />

                        <Route path="/category/restaurants/:categoryName" element={<CategoryPageRestaurants />} />
                        <Route path="/category/products/:categoryName" element={<CategoryPageProducts />} />
                        
                        {/* Authentication Routes */}
                        <Route 
                            path="/login" 
                            element={isAuthenticated ? <Navigate to="/home" replace /> : <Login setUser={setUser} setIsAuthenticated={setIsAuthenticated} />} 
                        />
                        
                        <Route 
                            path="/register" 
                            element={isAuthenticated ? <Navigate to="/home" replace /> : <Register />} 
                        />

                        {/* Protected views */}
                        <Route
                            path="/admin"
                            element={
                                <ProtectedRoute allowedRoles={['admin', 'restaurantOwner']}>
                                    <AdminDashboard />
                                </ProtectedRoute>
                            }
                        />

                        <Route path="/search" element={<SearchResults />} />

                        <Route
                            path="/profile"
                            element={
                                <ProtectedRoute>
                                    <ProfilePage />
                                </ProtectedRoute>
                            }
                        />
                        
                        <Route path="/restaurant/:id" element={<RestaurantPage />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
            </div>
        </Router>
        </CartProvider>
    );
}

export default App;