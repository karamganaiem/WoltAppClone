// In-memory data store (volatile list - wiped upon server restart)
const users = [];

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
const findById = (id) => {
    return users.find(user => user.id === id) || null;
};

// Find a user by their unique username
const findByUsername = (username) => {
    if (!username) return null;
    return users.find(user => user.username.toLowerCase() === username.trim().toLowerCase()) || null;
};

// Find a user by their unique email
const findByEmail = (email) => {
    if (!email) return null;
    return users.find(user => user.email.toLowerCase() === email.trim().toLowerCase()) || null;
};

// Find a user by their unique phone number 
const findByPhoneNumber = (phonenumber) => {
    if (!phonenumber) return null;
    return users.find(user => user.phonenumber.trim() === phonenumber.trim()) || null;
};

// Create and store a new user safely
const create = (id, userData) => {
    const newUser = {
        id: id,
        username: userData.username.trim(),
        password: userData.password, // Keep intact without forcing a premature trim 
        email: userData.email ? userData.email.trim() : null,
        phonenumber: userData.phonenumber ? userData.phonenumber.trim() : null,
        profileImage: userData.profileImage ? userData.profileImage.trim() : null,
        role: userData.role || 'user',
        latitude: userData.latitude ? Number(userData.latitude) : null,
        longitude: userData.longitude ? Number(userData.longitude) : null
    };

    // Save to volatile in-memory list
    users.push(newUser);
    return newUser;
};

// Export functions directly as a clean data-access object 
module.exports = {
    validateUserInput,
    findById,
    findByUsername,
    findByEmail,
    findByPhoneNumber, 
    create
};