const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const Order = require('../models/Order');
const { optionalProtect } = require('../middleware/authMiddleware');

router.post('/', optionalProtect, asyncHandler(async (req, res) => {
  const {
    restaurantId, restaurantName, items, itemTotal, deliveryFee = 40,
    taxes = Math.round((itemTotal || 0) * 0.05), discount = 0, totalAmount,
    deliveryAddress = { street: '4th Block, Koramangala', city: 'Bengaluru', pincode: '560034' },
    paymentMethod = 'UPI', guestInfo
  } = req.body;

  if (!items?.length) {
    res.status(400);
    throw new Error('No order items provided');
  }

  const order = await Order.create({
    user: req.user ? req.user._id : null,
    guestInfo: req.user ? { name: req.user.name, phone: req.user.phone } : (guestInfo || { name: 'Swiggy User', phone: '+91 98765 43210' }),
    restaurant: restaurantId, restaurantName, items, itemTotal, deliveryFee, taxes, discount, totalAmount, deliveryAddress, paymentMethod,
    status: 'Placed', statusHistory: [{ status: 'Placed', timestamp: new Date(), note: 'Order received by restaurant & awaiting confirmation' }]
  });
  res.status(201).json(order);
}));

router.get('/my-orders', optionalProtect, asyncHandler(async (req, res) => {
  res.json(await Order.find(req.user ? { user: req.user._id } : {}).sort({ createdAt: -1 }).limit(20));
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) { res.status(404); throw new Error('Order not found'); }
  res.json(order);
}));

router.patch('/:id/status', asyncHandler(async (req, res) => {
  const { status, note } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) { res.status(404); throw new Error('Order not found'); }
  order.status = status;
  order.statusHistory.push({ status, timestamp: new Date(), note: note || `Order transitioned to ${status}` });
  res.json(await order.save());
}));

router.post('/:id/advance-status', asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) { res.status(404); throw new Error('Order not found'); }
  const sequence = ['Placed', 'Preparing', 'OutForDelivery', 'Delivered'];
  const idx = sequence.indexOf(order.status);
  if (idx !== -1 && idx < sequence.length - 1) {
    const nextStatus = sequence[idx + 1];
    const notes = { Preparing: 'Kitchen accepted your order and started preparation.', OutForDelivery: 'Valet rider assigned and picked up your food.', Delivered: 'Order delivered successfully. Enjoy your meal!' };
    order.status = nextStatus;
    order.statusHistory.push({ status: nextStatus, timestamp: new Date(), note: notes[nextStatus] || 'Order status updated.' });
    await order.save();
  }
  res.json(order);
}));

module.exports = router;
