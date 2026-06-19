import React from 'react';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children, allowedRoles }) {
    const token = localStorage.getItem('token');
    const sessionData = localStorage.getItem('user_session');
    
    // 1. If not logged in at all, redirect to login page
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // 2. If role restrictions are specified, verify the user's role
    if (allowedRoles && sessionData) {
        try {
            const user = JSON.parse(sessionData);
            
            // Check if the user's role matches any of the allowed roles for this route
            if (!allowedRoles.includes(user.role)) {
                // Redirect unauthorized users to the safe home page
                return <Navigate to="/home" replace />;
            }
        } catch (e) {
            console.error("Error parsing user session in ProtectedRoute:", e);
            return <Navigate to="/login" replace />;
        }
    }

    // If authenticated and authorized, render the page
    return children;
}

export default ProtectedRoute;