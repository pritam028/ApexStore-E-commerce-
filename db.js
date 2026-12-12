require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Check karein process.env.MONGO_URI pass ho raha hai ya nahi
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected Successfully!');
  } catch (error) {
    console.error('MongoDB Connection Failed:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;