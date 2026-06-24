const User = require('../models/user');
const crypto = require('crypto');
const { generateToken } = require('../utils/auth'); 

const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Configure multer to store files in the 'userimg' folder
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = './userimg';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir); // Create the folder if it doesn't exist
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Use timestamp for unique file names
    }
});

const upload = multer({ storage: storage }).fields([
    { name: 'image', maxCount: 1 }, // Handle image upload matching frontend form field name
]);

// 1. Method to create a new user
const createUser = (req, res) => {
    // RUN MULTER INTERCEPTOR FIRST
    upload(req, res, async (err) => {
        if (err) {
            console.error("Multer file upload error:", err.message);
            return res.status(400).json({ "error": "Failed to upload image file." });
        }

        let { username, password, email, phonenumber, role, latitude, longitude } = req.body;

        // Extract the filename from req.files if an image was provided
        let profileImage = null;
        if (req.files && req.files['image'] && req.files['image'][0]) {
            // Saves the path pattern like: "userimg/1718915000000.jpg"
            profileImage = req.files['image'][0].path; 
        }

        // Safe trimming for layout mapping
        username = username ? username.trim() : null;
        email = email ? email.trim() : null;
        phonenumber = phonenumber ? phonenumber.trim() : null;

        // Validation checks
        const errors = User.validateUserInput({ username, password, email, phonenumber, profileImage });
        if (errors.length > 0) {
            // CLEANUP: Delete the uploaded image if validations fail so your storage doesn't pile up garbage files
            if (profileImage && fs.existsSync(profileImage)) {
                fs.unlinkSync(profileImage);
            }
            return res.status(400).json({ "error": errors });
        }

        try {
            // Business Logic Checks (Duplicates)
            if (email && await User.findByEmail(email)) {
                if (profileImage && fs.existsSync(profileImage)) fs.unlinkSync(profileImage);
                return res.status(400).json({ "error": "User with the provided email already exists!" });
            }
            if (phonenumber && await User.findByPhoneNumber(phonenumber)) {
                if (profileImage && fs.existsSync(profileImage)) fs.unlinkSync(profileImage);
                return res.status(400).json({ "error": "User with the provided phone number already exists!" });
            }
            if (await User.findByUsername(username)) {
                if (profileImage && fs.existsSync(profileImage)) fs.unlinkSync(profileImage);
                return res.status(400).json({ "error": "User with the provided username already exists!" });
            }

            // --- GENERATE UUID NATIVELY USING CRYPTO ---
            const id = crypto.randomUUID(); 

            // Convert raw location strings to float coordinates
            const parsedLat = latitude ? parseFloat(latitude) : null;
            const parsedLng = longitude ? parseFloat(longitude) : null;

            // Save to in-memory store
            const newUser = await User.createUser(id, { 
                username, 
                password, 
                email, 
                phonenumber, 
                profileImage, // Saved local path string pointer
                role, 
                latitude: parsedLat, 
                longitude: parsedLng 
            });

            // Set Headers and respond according to Exercise guidelines
            res.setHeader('Location', `/api/users/${newUser.id}`);
            return res.status(201).json(newUser);

        } catch (err) {
            // CLEANUP on unexpected crashing
            if (profileImage && fs.existsSync(profileImage)) fs.unlinkSync(profileImage);
            console.error("Error creating user:", err.message);
            return res.status(500).json({ "error": "Internal Server Error" });
        }
    });
};

// 2. Method to get a specific user's details
const getUser = async (req, res) => {
    const { id } = req.params;

    try {
        // Fetch data instantly from your volatile array layer 
        const user = await User.findById(id);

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
const loginUser = async (req, res) => {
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
        const user = await User.findByUsername(username);
        
        // Match user existence and strictly check raw password match
        if (!user || user.password !== password) {
            return res.status(400).json({ "error": "Username or Password not correct" });
        }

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