const jwt = require('jsonwebtoken');
const User = require('../models/User');

const SECRET = process.env.JWT_SECRET || 'swiggy_secret_key_2026';

const protect = async (req, res, next) => {
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      const decoded = jwt.verify(req.headers.authorization.split(' ')[1], SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      return next();
    } catch (error) {
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }
  res.status(401).json({ message: 'Not authorized, no token' });
};

const optionalProtect = async (req, res, next) => {
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      const decoded = jwt.verify(req.headers.authorization.split(' ')[1], SECRET);
      req.user = await User.findById(decoded.id).select('-password');
    } catch (error) {}
  }
  next();
};

module.exports = { protect, optionalProtect };
