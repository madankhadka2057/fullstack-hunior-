const express = require('express');
const { protectedRoute } = require('../middleware/auth');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

const router = express.Router();

// Sample properties data (simulating a property listing service)
const properties = [
  {
    id: 'prop-001',
    title: 'Luxury Penthouse in Downtown',
    type: 'apartment',
    price: 850000,
    location: 'Downtown Manhattan, NY',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400',
    bedrooms: 3,
    bathrooms: 2,
    area: 2200,
    description: 'Stunning penthouse with panoramic city views, modern finishes, and private terrace.',
  },
  {
    id: 'prop-002',
    title: 'Modern Family Home',
    type: 'house',
    price: 620000,
    location: 'Brooklyn Heights, NY',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400',
    bedrooms: 4,
    bathrooms: 3,
    area: 3100,
    description: 'Spacious family home with backyard, updated kitchen, and close to top-rated schools.',
  },
  {
    id: 'prop-003',
    title: 'Cozy Studio Apartment',
    type: 'apartment',
    price: 320000,
    location: 'Upper East Side, NY',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
    bedrooms: 1,
    bathrooms: 1,
    area: 650,
    description: 'Charming studio with exposed brick, hardwood floors, and great natural light.',
  },
  {
    id: 'prop-004',
    title: 'Waterfront Condo',
    type: 'condo',
    price: 475000,
    location: 'Jersey City, NJ',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
    bedrooms: 2,
    bathrooms: 2,
    area: 1400,
    description: 'Beautiful waterfront condo with stunning views of the Manhattan skyline.',
  },
  {
    id: 'prop-005',
    title: 'Classic Brownstone Townhouse',
    type: 'townhouse',
    price: 1250000,
    location: 'Park Slope, Brooklyn, NY',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400',
    bedrooms: 5,
    bathrooms: 4,
    area: 4200,
    description: 'Historic brownstone with original details, renovated kitchen, and private garden.',
  },
  {
    id: 'prop-006',
    title: 'Midtown Commercial Space',
    type: 'commercial',
    price: 980000,
    location: 'Midtown Manhattan, NY',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400',
    bedrooms: 0,
    bathrooms: 2,
    area: 3500,
    description: 'Prime commercial space in the heart of Midtown, perfect for offices or retail.',
  },
  {
    id: 'prop-007',
    title: 'Suburban Family Estate',
    type: 'house',
    price: 890000,
    location: 'Westchester County, NY',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400',
    bedrooms: 6,
    bathrooms: 4,
    area: 5500,
    description: 'Elegant estate on 2 acres with pool, home theater, and gourmet kitchen.',
  },
  {
    id: 'prop-008',
    title: 'Chic Loft in SoHo',
    type: 'apartment',
    price: 720000,
    location: 'SoHo, Manhattan, NY',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
    bedrooms: 2,
    bathrooms: 1,
    area: 1600,
    description: 'Industrial-chic loft with soaring ceilings, open floor plan, and designer finishes.',
  },
];

// GET /api/properties – public listing
router.get('/', protectedRoute, catchAsync(async (req, res) => {
  res.status(200).json({
    success: true,
    count: properties.length,
    data: properties,
  });
}));

// GET /api/properties/:id
router.get('/:id', protectedRoute, catchAsync(async (req, res, next) => {
  const property = properties.find((p) => p.id === req.params.id);

  if (!property) {
    return next(new AppError('Property not found', 404));
  }

  res.status(200).json({
    success: true,
    data: property,
  });
}));

module.exports = router;

