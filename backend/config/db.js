const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const seedDatabase = require('../data/seedData');
const Restaurant = require('../models/Restaurant');

let mongoServer;

const connectDB = async () => {
  try {
    let uri = process.env.MONGODB_URI;
    let isMemory = false;

    if (!uri) {
      console.log('⚡ No MONGODB_URI provided in environment. Starting MongoMemoryServer for out-of-the-box local execution...');
      mongoServer = await MongoMemoryServer.create();
      uri = mongoServer.getUri();
      isMemory = true;
    }

    try {
      await mongoose.connect(uri);
      console.log(`✅ MongoDB Connected (${isMemory ? 'In-Memory Zero-Config Instance' : uri})`);
    } catch (connectError) {
      if (!isMemory) {
        console.warn(`⚠️ Failed to connect to external/local MongoDB at ${uri}. Falling back to MongoMemoryServer...`);
        mongoServer = await MongoMemoryServer.create();
        uri = mongoServer.getUri();
        await mongoose.connect(uri);
        isMemory = true;
        console.log(`✅ MongoDB Connected (In-Memory Fallback Instance: ${uri})`);
      } else {
        throw connectError;
      }
    }

    // Auto-seed if database is empty
    const count = await Restaurant.countDocuments();
    if (count === 0) {
      console.log('🌱 Database is empty. Auto-seeding with rich Swiggy gourmet dataset...');
      await seedDatabase();
    } else {
      console.log(`🍱 Database already contains ${count} restaurants.`);
    }
  } catch (error) {
    console.error(`❌ Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
