import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './registerPage.css';
function Register() {

    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [phonenumber, setPhonenumber] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [profileImage, setProfileImage] = useState(null);
    const [role, setRole] = useState('user'); // Selected account type
    const [errors, setErrors] = useState([]);
    const [latitude, setLatitude] = useState(''); // User location coordinates
    const [longitude, setLongitude] = useState('');

    // Validates all registration fields before submission
    const validateForm = () => {
        const newErrors = [];

        if (!username) {
            newErrors.push("Username is required");
        }

        if (username && (username.length < 3 || username.length > 30)) {
              newErrors.push("Username must be between 3 and 30 characters");
        }

        if (
            username && 
            !/^(?=.*[a-zA-Z])[a-zA-Z0-9](?!.*[._-]{2})[a-zA-Z0-9._-]*[a-zA-Z0-9]$/.test(username)
        ) {
            newErrors.push("Invalid username!");
        }

        if (!password) {
          newErrors.push("Password is required");
        }

        if (password && password.length < 8) {
            newErrors.push("Password must be at least 8 characters long");
        }

        if (password && !/[a-z]/.test(password)) {
            newErrors.push("Password must contain at least one lowercase letter");
        }

        if (password && !/[A-Z]/.test(password)) {
            newErrors.push("Password must contain at least one uppercase letter");
        }

        if (password && !/[0-9]/.test(password)) {
            newErrors.push("Password must contain at least one number");
        }

        if (password && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            newErrors.push("Password must contain at least one special character");
        }

        if (!email && !phonenumber) {
          newErrors.push("Either email or phone number is required");
        }

        if (email && !/^(?![.-])[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
            newErrors.push("Invalid email!");
        }

        if (phonenumber && !/^\+?[0-9]\d{1,14}$/.test(phonenumber)) {
            newErrors.push("Invalid phone number!");
        }

        if (password !== confirmPassword) {
          newErrors.push("Passwords do not match");
        }

        setErrors(newErrors);

        return newErrors.length === 0;
    };

    // Creates a new user account and redirects to login on success
    const handleRegister = async () => {
        const isValid = validateForm();

            if (!isValid) {
                return;
            }
            
            // Send registration request to the backend
            const response = await fetch('http://localhost:3000/api/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username,
                    password,
                    email,
                    phonenumber,
                    profileImage: profileImage ? profileImage.name : null,
                    role,
                    latitude,
                    longitude
            })
        });
        const data = await response.json();

        console.log(data);
        console.log(response.status);

        if (!response.ok) {
            setErrors([data.error]);
            return;
        }

        if (response.status === 201) {
            console.log("Navigating to login...");
            navigate('/login');
        }
    };

  return (
    <div className="register-page">
        <div className="register-card">

            <div className="register-logo">
                KEMOLT
            </div>

            <h1 className="register-title">
                Create your account
            </h1>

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
                {/* Display selected profile image preview */}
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
);}
export default Register;
