const mongoose = require('mongoose');

const connectDB = async () => {
    // Uses Compose variable if present, otherwise falls back to local machine mongo
    const dbUri = process.env.MONGO_URI || 'mongodb://localhost:27017/woltapp';

    try {
        await mongoose.connect(dbUri);
            console.log(`MongoDB Connected to: ${dbUri}`);
    } catch (error) {
        console.error('MongoDB Connection Error:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;