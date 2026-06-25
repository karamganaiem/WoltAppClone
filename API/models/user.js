const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    id: {
        type: String,
        required: true,
        unique: true
    },
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        unique: true,
        sparse: true,
        trim: true
    },
    phonenumber: {
        type: String,
        unique: true,
        sparse: true,
        trim: true
    },
    profileImage: {
        type: String,
        default: null
    },
    role: {
        type: String,
        enum: ['user', 'restaurantOwner', 'admin'],
        default: 'user'
    },
    latitude: {
        type: Number,
        default: null
    },
    longitude: {
        type: Number,
        default: null
    }
}, {
    timestamps: true
});

const User = mongoose.model('User', userSchema);

/**
 * Validation Logic
 * Checks if required fields are present, trimmed, and structurally valid.
 * Returns an array of error messages, or an empty array if valid.
 */
const validateUserInput = (data) => {
    const { username, password, email, phonenumber, profileImage } = data;
    const errors = [];

    // 1. Check if required fields are provided
    if (!username) {
        errors.push("Username is required");
    }
    if (!password) {
        errors.push("Password is required");
    }
    
    // At least one contact method is required (email or phone number)
    if (!email && !phonenumber) {
        errors.push("Either email or phone number is required!");
    }

    // 2. Validate username rules (only if username is provided to prevent crashes)
    if (username) {
        if (username.length < 3 || username.length > 30) {
            errors.push("Invalid username! Must be between 3 and 30 characters.");
        }
        // Regex to validate username rules
        if (!/^(?=.*[a-zA-Z])[a-zA-Z0-9](?!.*[._-]{2})[a-zA-Z0-9._-]*[a-zA-Z0-9]$/.test(username)) {
            errors.push("Invalid username! Must contain at least one letter, can include letters, numbers, '.', '-', '_', but cannot start or end with a special character or have consecutive special characters.");
        }
    }

    // 3. Validate email format
    if (email && !/^(?![.-])[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)) {
        errors.push("Invalid email!");
    }

    // 4. Validate phone number
    if (phonenumber && !/^\+?[0-9]\d{1,14}$/.test(phonenumber)) {
        errors.push("Invalid phone number!");
    }

    // 5. Validate profile image type
    if (profileImage && !/\.(jpg|jpeg|png|webp|gif)$/i.test(profileImage)) {
        errors.push("Invalid file type. Only JPG, PNG, WEBP, and GIF are allowe!");
    }

    // 6. Validate password complexity rules (only if password is provided to prevent crashes)
    if (password) {
        // Minimum length of 8 characters
        if (password.length < 8) {
            errors.push("Password must be at least 8 characters long.");
        }
        
        // Must contain at least one lowercase letter
        if (!/[a-z]/.test(password)) {
            errors.push("Password must contain at least one lowercase letter.");
        }
        
        // Must contain at least one uppercase letter
        if (!/[A-Z]/.test(password)) {
            errors.push("Password must contain at least one uppercase letter.");
        }
        
        // Must contain at least one number
        if (!/[0-9]/.test(password)) {
            errors.push("Password must contain at least one number.");
        }
        
        // Optional: Allow special characters (like !, @, #, etc.)
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            errors.push("Password must contain at least one special character.");
        }
    }

    return errors;
};

/**
 * Data Access & Business Logic
 */

// Find a user by their unique ID
const findById = async (id) => {
    return await User.findOne({ id });
};

// Find a user by their unique username
const findByUsername = async (username) => {
    if (!username) return null;

    return await User.findOne({
        username: username.trim()
    });
};

// Find a user by their unique email
const findByEmail = async (email) => {
    if (!email) return null;

    return await User.findOne({
        email: email.trim()
    });
};

// Find a user by their unique phone number 
const findByPhoneNumber = async (phonenumber) => {
    if (!phonenumber) return null;

    return await User.findOne({
        phonenumber: phonenumber.trim()
    });
};

// Create and store a new user safely
const createUser = async (id, userData) => {
    const newUser = new User({
        id,
        username: userData.username.trim(),
        password: userData.password,
        email: userData.email
            ? userData.email.trim()
            : null,
        phonenumber: userData.phonenumber
            ? userData.phonenumber.trim()
            : null,
        profileImage: userData.profileImage
            ? userData.profileImage.trim()
            : null,
        role: userData.role || 'user',
        latitude: userData.latitude
            ? Number(userData.latitude)
            : null,
        longitude: userData.longitude
            ? Number(userData.longitude)
            : null
    });

    return await newUser.save();
};

// Export functions directly as a clean data-access object 
module.exports = {
    validateUserInput,
    findById,
    findByUsername,
    findByEmail,
    findByPhoneNumber, 
    createUser
};