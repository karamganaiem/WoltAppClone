const jwt = require('jsonwebtoken');

// Generate JWT with all required user profile properties
const generateToken = (userData) => {
    try {        
        const user = userData.user || userData;  // Flexible check if object is wrapped or flat

        if (!user || (!user._id && !user.id)) {
            throw new Error("Invalid user object: missing unique id");
        }

        // CRITICAL: Construct payload with all exact fields required by your frontend profile page
        const payload = {
            id: (user._id || user.id).toString(),  
            username: user.username,
            email: user.email,
            phonenumber: user.phonenumber,
            profileImage: user.profileImage || null,
            role: user.role, // 'regular user' or 'restaurant admin'
            latitude: user.latitude,
            longitude: user.longitude
        };

        // Sign the token using your environment variable secret key
        const token = jwt.sign(payload, process.env.JWT_SECRET || 'woltapp-dev-secret', { expiresIn: '24h' });

        return token;
    } catch (error) {
        console.error("Error generating token:", error.message);
        throw new Error("Failed to generate token");
    }
};

// Middleware to authorize incoming HTTP requests using Bearer header tokens
const authenticateToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1]; 

    if (!token) {
        return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    jwt.verify(token, process.env.JWT_SECRET || 'woltapp-dev-secret', (err, decodedPayload) => {
        if (err) {
            return res.status(403).json({ message: "Forbidden: Invalid token" });
        }
        req.user = decodedPayload; // Attaches the full user data payload onto the request object
        next();
    });
};

// Middleware to enforce restaurant admin access restrictions
const requireAdmin = (req, res, next) => {
    const roleLower = req.user?.role?.toLowerCase();
    if (roleLower !== 'admin' && roleLower !== 'restaurantadmin') {
        return res.status(403).json({ message: "Forbidden: Restaurant Admins only" });
    }
    next();
};

// Middleware to check if user token context is signed in
const requireAuthenticatedUser = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ message: "Unauthorized: User must be logged in" });
    }
    next();
};

module.exports = { 
    generateToken, 
    authenticateToken, 
    requireAdmin, 
    requireAuthenticatedUser 
};
