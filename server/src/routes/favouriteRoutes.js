const express = require('express');
const {
  getFavourites,
  addFavourite,
  removeFavourite,
} = require('../controllers/favouriteController');
const { protectedRoute } = require('../middleware/auth');
const validateRequest = require('../middleware/validate');
const { addFavouriteSchema } = require('../schemas/favouriteSchema');

const router = express.Router();

// All favourite routes are protected
router.use(protectedRoute);

// GET /api/favourites
router.get('/', getFavourites);

// POST /api/favourites
router.post('/', validateRequest(addFavouriteSchema), addFavourite);

// DELETE /api/favourites/:id
router.delete('/:id', removeFavourite);

module.exports = router;

