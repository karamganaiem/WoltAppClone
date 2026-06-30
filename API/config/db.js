const mongoose = require('mongoose');

const connectDB = async () => {
    // Priority given to environment variables (crucial for Docker orchestration environments)
    const dbUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/woltapp';

    try {
        await mongoose.connect(dbUri);
        console.log(`MongoDB Connected to: ${dbUri}`);
    } catch (error) {
        console.error('MongoDB Connection Error:', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;