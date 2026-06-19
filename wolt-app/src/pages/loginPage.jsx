import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './loginPage.css';

function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState([]);

    const validateForm = () => {
        const newErrors = [];

        if (!username) {
            newErrors.push('Username is required');
        }

        if (!password) {
            newErrors.push('Password is required');
        }

        setErrors(newErrors);
        return newErrors.length === 0;
    };

    const handleLogin = async () => {
        const isValid = validateForm();

        if (!isValid) {
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/api/tokens', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username,
                    password
                })
            });

            const data = await response.json();

            if (response.status === 200) {
                localStorage.setItem('token', data.token);
                navigate('/');
                return;
            }

            setErrors([data.error || 'Login failed']);
        } catch (error) {
            setErrors(['Server is not available. Please try again later.']);
        }
    };

    return (
        <div className="login-container">
            <h1>Login</h1>

            {errors.map((error, index) => (
                <p className="login-error" key={index}>
                    {error}
                </p>
            ))}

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