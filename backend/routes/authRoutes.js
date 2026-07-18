const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

const SECRET = process.env.JWT_SECRET || 'swiggy_secret_key_2026';
const generateToken = (id) => jwt.sign({ id }, SECRET, { expiresIn: '30d' });

router.post('/register', asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Please provide all required fields');
  }
  if (await User.findOne({ email })) {
    res.status(400);
    throw new Error('User already exists with this email');
  }
  const user = await User.create({
    name, email, password, phone: phone || '+91 98765 43210',
    savedAddresses: [{ label: 'Home', street: '4th Block, Koramangala', city: 'Bengaluru', pincode: '560034', isDefault: true }]
  });
  res.status(201).json({ _id: user._id, name: user.name, email: user.email, phone: user.phone, savedAddresses: user.savedAddresses, token: generateToken(user._id) });
}));

router.post('/login', asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select('+password');
  if (user && (await user.matchPassword(password))) {
    res.json({ _id: user._id, name: user.name, email: user.email, phone: user.phone, savedAddresses: user.savedAddresses, token: generateToken(user._id) });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
}));

router.get('/me', protect, asyncHandler(async (req, res) => res.json(await User.findById(req.user._id))));

module.exports = router;
