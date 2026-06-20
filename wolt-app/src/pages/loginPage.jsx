import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateLoginForm } from '../utils/registerValidation';
import './loginPage.css';

// Read profile fields embedded in the token by API auth.js generateToken()
function readProfileFromAuthToken(token) {
    try {
        const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        const payload = JSON.parse(atob(base64));
        const role = payload.role || 'user';

        return {
            id: payload.id,
            username: payload.username,
            email: payload.email || null,
            phonenumber: payload.phonenumber || null,
            role,
            profileImage: payload.profileImage || null,
            isAdmin: role === 'admin' || role === 'restaurant admin' || role === 'restaurantOwner',
            latitude: payload.latitude ?? null,
            longitude: payload.longitude ?? null,
        };
    } catch {
        return null;
    }
}

// Added setIsAuthenticated prop directly to receive the function hook passed down from App.jsx
function Login({ setUser, setIsAuthenticated }) {
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState([]);

    const handleLogin = async () => {
        // Run local frontend validation using the utility function
        const validationErrors = validateLoginForm({ username, password });

        if (validationErrors.length > 0) {
            setErrors(validationErrors);
            return;
        }

        setErrors([]); // Clear local errors if inputs pass validation checks

        try {
            const response = await fetch('http://localhost:3000/api/tokens', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ username, password })
            });

            const data = await response.json();

            if (response.status === 200) {
                localStorage.setItem('token', data.token);

                const userSessionPayload = readProfileFromAuthToken(data.token);

                if (!userSessionPayload?.id) {
                    setErrors(['Login succeeded but user profile could not be loaded. Please try again.']);
                    return;
                }

                localStorage.setItem('user_session', JSON.stringify(userSessionPayload));

                // 3. Inform App state immediately to re-render layouts and sync navbar data context
                if (setUser) {
                    setUser(userSessionPayload);
                }
                
                if (setIsAuthenticated) {
                    setIsAuthenticated(true);
                }

                // Smooth routing straight into home workspace dashboard
                navigate('/home');
                return;
            }

            // Handle backend errors cleanly (ensuring array safety)
            if (data.error) {
                setErrors(Array.isArray(data.error) ? data.error : [data.error]);
            } else {
                setErrors(['Login failed']);
            }
        } catch (error) {
            console.error("Login connection error:", error);
            setErrors(['Server is not available. Please try again later.']);
        }
    };

    return (
        <div className="login-container">
            <h1>Login</h1>

            {errors.length > 0 && (
                <div className="login-errors-container">
                    {errors.map((error, index) => (
                        <p className="login-error" key={index}>
                            {error}
                        </p>
                    ))}
                </div>
            )}

            <form className="login-form">
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    type="button"
                    onClick={handleLogin}
                >
                    Login
                </button>
            </form>
        </div>
    );
}

export default Login;