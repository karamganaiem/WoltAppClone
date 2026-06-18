import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';

import Home from './pages/homePage';
import Login from './pages/loginPage';
import Register from './pages/registerPage';
import AdminDashboard from './pages/adminDashboard';
import RestaurantPage from './pages/RestaurantPage';
import ProfilePage from './pages/ProfilePage';
import LandingPage from './pages/LandingPage';
import './App.css';

function App() {
    // 1. הגדרת הסטייט המשותף עבור ה-user
    const [user, setUser] = useState(null);
    const [theme, setTheme] = useState('dark');

    // 2. טעינת הסשן הקיים (אם ישנו) בזמן שהאפליקציה עולה לראשונה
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
                {/* העברת הסטייט והפונקציה ל-Navbar */}
                <Navbar theme={theme} toggleTheme={toggleTheme} user={user} setUser={setUser} />
                
                <main className="main-content">
                    <Routes>
                        <Route path="/profile" element={<ProfilePage />} />
                        
                        <Route path="/" element={<LandingPage />} />
                        <Route path="/home" element={<Home />} />
                        
                        <Route path="/login" element={<Login setUser={setUser} />} />
                        <Route path="/register" element={<Register />} />

                        <Route
                            path="/admin"
                            element={
                                <ProtectedRoute>
                                    <AdminDashboard />
                                </ProtectedRoute>
                            }
                        />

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