const express = require('express');
const { body } = require('express-validator');
const {
  getFavourites,
  addFavourite,
  removeFavourite,
} = require('../controllers/favouriteController');
const { protectedRoute } = require('../middleware/auth');

const router = express.Router();

// All favourite routes are protected
router.use(protectedRoute);

// GET /api/favourites
router.get('/', getFavourites);

// POST /api/favourites
router.post(
  '/',
  [
    body('propertyId')
      .trim()
      .notEmpty()
      .withMessage('Property ID is required'),
    body('propertyTitle')
      .trim()
      .notEmpty()
      .withMessage('Property title is required'),
    body('propertyPrice')
      .notEmpty()
      .withMessage('Property price is required')
      .isNumeric()
      .withMessage('Price must be a number')
      .custom((value) => value >= 0)
      .withMessage('Price cannot be negative'),
    body('propertyLocation')
      .trim()
      .notEmpty()
      .withMessage('Property location is required'),
    body('propertyType')
      .optional()
      .isIn(['apartment', 'house', 'condo', 'townhouse', 'land', 'commercial'])
      .withMessage('Invalid property type'),
  ],
  addFavourite
);

// DELETE /api/favourites/:id
router.delete('/:id', removeFavourite);

module.exports = router;
