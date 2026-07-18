const express = require('express');
const router = express.Router();
const asyncHandler = require('express-async-handler');
const Restaurant = require('../models/Restaurant');

router.get('/', asyncHandler(async (req, res) => {
  const { search, cuisine, minRating, pureVeg, sortBy } = req.query;
  const query = {};
  if (search) query.$or = [{ name: { $regex: search, $options: 'i' } }, { cuisine: { $regex: search, $options: 'i' } }, { 'menuItems.name': { $regex: search, $options: 'i' } }];
  if (cuisine && cuisine !== 'All') query.cuisine = { $regex: cuisine, $options: 'i' };
  if (minRating) query.rating = { $gte: parseFloat(minRating) };
  if (pureVeg === 'true') query.badges = { $in: ['Pure Veg'] };

  const sortOption = sortBy === 'rating' ? { rating: -1 } : sortBy === 'deliveryTime' ? { deliveryTime: 1 } : { createdAt: -1 };
  res.json(await Restaurant.find(query).sort(sortOption));
}));

router.get('/categories', asyncHandler(async (req, res) => {
  const restaurants = await Restaurant.find().select('cuisine');
  const cuisineSet = new Set(['All']);
  restaurants.forEach(r => r.cuisine?.forEach(c => cuisineSet.add(c)));
  res.json(Array.from(cuisineSet));
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) { res.status(404); throw new Error('Restaurant not found'); }
  res.json(restaurant);
}));

module.exports = router;
