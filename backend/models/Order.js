const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  menuItemId: { type: mongoose.Schema.Types.ObjectId },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
  isVeg: { type: Boolean, default: true }
});

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false, // Optional for guest checkout/instant demo
  },
  guestInfo: {
    name: { type: String, default: 'Swiggy Foodie' },
    phone: { type: String, default: '+91 98765 43210' }
  },
  restaurant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true,
  },
  restaurantName: {
    type: String,
    required: true,
  },
  items: [orderItemSchema],
  itemTotal: { type: Number, required: true },
  deliveryFee: { type: Number, default: 40 },
  taxes: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  totalAmount: { type: Number, required: true },
  deliveryAddress: {
    street: { type: String, required: true },
    city: { type: String, default: 'Bengaluru' },
    pincode: { type: String, default: '560001' }
  },
  paymentMethod: {
    type: String,
    enum: ['Card', 'UPI', 'COD'],
    default: 'UPI',
  },
  status: {
    type: String,
    enum: ['Placed', 'Preparing', 'OutForDelivery', 'Delivered', 'Cancelled'],
    default: 'Placed',
  },
  statusHistory: [
    {
      status: { type: String },
      timestamp: { type: Date, default: Date.now },
      note: { type: String }
    }
  ],
  estimatedDeliveryTime: {
    type: String,
    default: '25-30 mins'
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Order', orderSchema);
