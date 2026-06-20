import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateRegisterForm } from '../utils/registerValidation';
import './registerPage.css';

function Register() {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [phonenumber, setPhonenumber] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [profileImage, setProfileImage] = useState(null);
    const [role, setRole] = useState('user'); 
    const [errors, setErrors] = useState([]);
    const [latitude, setLatitude] = useState(''); 
    const [longitude, setLongitude] = useState('');

// Replace your existing handleRegister function with this:
const handleRegister = async () => {
    // Run validation using the imported utility function
    const validationErrors = validateRegisterForm({
        username,
        email,
        phonenumber,
        password,
        confirmPassword
    });

    if (validationErrors.length > 0) {
        setErrors(validationErrors);
        return;
    }
    
    setErrors([]); // Clear errors if valid

    // --- USE FORMDATA INSTEAD OF JSON TO ALLOW BINARY FILE UPLOADS ---
    const formData = new FormData();
    formData.append('username', username);
    formData.append('email', email);
    formData.append('phonenumber', phonenumber);
    formData.append('password', password);
    formData.append('role', role);
    formData.append('latitude', latitude ? parseFloat(latitude) : '');
    formData.append('longitude', longitude ? parseFloat(longitude) : '');

    // Append the actual physical binary file object matching backend field intercept name ('image')
    if (profileImage) {
        formData.append('image', profileImage); 
    }

    try {
        // NOTE: DO NOT explicitly set a 'Content-Type' header here! 
        // The browser automatically sets it to multipart/form-data with the correct boundary token.
        const response = await fetch('http://localhost:3000/api/users', {
            method: 'POST',
            body: formData 
        });

        const data = await response.json();
        console.log("Registration Response:", data);

        if (response.status === 201) {
            console.log("Navigating to login...");
            navigate('/login');
        } else if (response.status === 400 || data.error) {
            if (Array.isArray(data.error)) {
                setErrors(data.error);
            } else if (typeof data.error === 'string') {
                setErrors([data.error]);
            } else {
                setErrors(["Registration failed. Username or contact info may already be in use."]);
            }
        } else {
            setErrors(["An unexpected server error occurred."]);
        }
    } catch (err) {
        console.error("Network error during registration:", err);
        setErrors(["Failed to connect to server. Please try again later."]);
    }
};
    return (
        <div className="register-page">
            <div className="register-card">
                <div className="register-logo">KEMOLT</div>
                <h1 className="register-title">Create your account</h1>

                {errors.length > 0 && (
                    <div className="register-errors">
                        {errors.map((error, index) => (
                            <div key={index}>{error}</div>
                        ))}
                    </div>
                )}

                <form className="register-form">
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Phone Number"
                        value={phonenumber}
                        onChange={(e) => setPhonenumber(e.target.value)}
                    />

                    <div className="form-row">
                        <input
                            type="number"
                            step="any"
                            placeholder="Latitude"
                            value={latitude}
                            onChange={(e) => setLatitude(e.target.value)}
                        />
                        <input
                            type="number"
                            step="any"
                            placeholder="Longitude"
                            value={longitude}
                            onChange={(e) => setLongitude(e.target.value)}
                        />
                    </div>

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />

                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setProfileImage(e.target.files[0])}
                    />
                    {profileImage && (
                        <img
                            className="image-preview"
                            src={URL.createObjectURL(profileImage)}
                            alt="Preview"
                        />
                    )}

                    <div className="role-selection">
                        <label className="role-option">
                            <input
                                type="radio"
                                name="role"
                                value="user"
                                checked={role === 'user'}
                                onChange={(e) => setRole(e.target.value)}
                            />
                            Regular User
                        </label>
                        <label className="role-option">
                            <input
                                type="radio"
                                name="role"
                                value="restaurantOwner"
                                checked={role === 'restaurantOwner'}
                                onChange={(e) => setRole(e.target.value)}
                            />
                            Restaurant Owner
                        </label>
                    </div>

                    <button
                        type="button"
                        className="register-button"
                        onClick={handleRegister}
                    >
                        Create Account
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Register;