const User = require('../models/user');
const crypto = require('crypto');
//const { createToken } = require('../utils/jwt');
const { generateToken } = require('../utils/auth'); 
// 1. Method to create a new user
const createUser = (req, res) => {
    let { username, password, email, phonenumber, profileImage, role, latitude, longitude } = req.body;

    // Safe trimming for layout mapping
    username = username ? username.trim() : null;
    email = email ? email.trim() : null;
    phonenumber = phonenumber ? phonenumber.trim() : null;
    profileImage = profileImage ? profileImage.trim() : null;

    // Validation checks
    const errors = User.validateUserInput({ username, password, email, phonenumber, profileImage });
    if (errors.length > 0) {
        return res.status(400).json({ "error": errors });
    }

    try {
        // Business Logic Checks (Duplicates)
        if (email && User.findByEmail(email)) {
            return res.status(400).json({ "error": "User with the provided email already exists!" });
        }
        if (phonenumber && User.findByPhoneNumber(phonenumber)) {
            return res.status(400).json({ "error": "User with the provided phone number already exists!" });
        }
        if (User.findByUsername(username)) {
            return res.status(400).json({ "error": "User with the provided username already exists!" });
        }

        // --- GENERATE UUID NATIVELY USING CRYPTO ---
        const id = crypto.randomUUID(); 

        // Save to in-memory store
        const newUser = User.create(id, { username, password, email, phonenumber, profileImage, role, latitude, longitude });

        // Set Headers and respond according to Exercise guidelines
        res.setHeader('Location', `/api/users/${newUser.id}`);
        return res.status(201).json(newUser);

    } catch (err) {
        console.error("Error creating user:", err.message);
        return res.status(500).json({ "error": "Internal Server Error" });
    }
};

// 2. Method to get a specific user's details
const getUser = (req, res) => {
    const { id } = req.params;

    try {
        // Fetch data instantly from your volatile array layer 
        const user = User.findById(id);

        // If the array search returns null, immediately response with a 404
        if (!user) {
            return res.status(404).json({ "error": "User not found" });
        }

        // Successfully return the found details back to the client
        return res.status(200).json(user);
    } catch (err) {
        console.error("Error getting user:", err.message);
        return res.status(500).json({ "error": "Internal Server Error" });
    }
};

// 3. Method to validate credentials and return a token session ID
const loginUser = (req, res) => {
    let { username, password } = req.body;

    // Trim structural username keys safely
    username = username ? username.trim() : null;

    // Enforce basic validation required for structural checking
    if (!username) {
        return res.status(400).json({ "error": "Username is required" });
    }
    if (!password) {
        return res.status(400).json({ "error": "Password is required" });
    }

    try {
        // Lookup the user profile record by username
        const user = User.findByUsername(username);
        
        // Match user existence and strictly check raw password match
        if (!user || user.password !== password) {
            return res.status(400).json({ "error": "Username or Password not correct" });
        }

        // const token = createToken({
        //     id: user.id,
        //     username: user.username,
        //     role:user.role
        // });
        const token = generateToken(user);
        return res.status(200).json({
            token
        });
    } catch (err) {
        console.error("Error logging in user:", err.message);
        return res.status(500).json({ "error": "Internal Server Error" });
    }
};

module.exports = {
    createUser,
    getUser,
    loginUser
};
