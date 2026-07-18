const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  category: { type: String, required: true }, // e.g., 'Recommended', 'Main Course', 'Starters', 'Desserts'
  isVeg: { type: Boolean, default: true },
  isBestSeller: { type: Boolean, default: false },
  imageUrl: { type: String },
  rating: { type: Number, default: 4.3 }
});

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a restaurant name'],
    trim: true,
  },
  cuisine: [{ type: String, required: true }], // e.g., ['Biryani', 'North Indian', 'Chinese']
  rating: {
    type: Number,
    default: 4.2,
  },
  ratingCount: {
    type: String,
    default: '1K+ ratings'
  },
  deliveryTime: {
    type: String,
    default: '25-30 mins',
  },
  priceRange: {
    type: String,
    default: '₹400 for two',
  },
  location: {
    type: String,
    default: 'Koramangala, Bengaluru'
  },
  imageUrl: {
    type: String,
    required: true,
  },
  bannerImage: {
    type: String,
  },
  discountBanner: {
    type: String,
    default: '₹125 OFF ABOVE ₹349 | CODE: SWIGGYIT',
  },
  badges: [{ type: String }], // e.g., ['Gourmet', 'Free Delivery', 'Pure Veg']
  menuItems: [menuItemSchema],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Restaurant', restaurantSchema);
