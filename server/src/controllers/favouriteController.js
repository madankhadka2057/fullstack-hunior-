const prisma = require('../config/prisma');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/AppError');

// GET /api/favourites
const getFavourites = catchAsync(async (req, res) => {
  const favourites = await prisma.favourite.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: 'desc' },
  });

  res.status(200).json({
    success: true,
    count: favourites.length,
    data: favourites,
  });
});

// POST /api/favourites
const addFavourite = catchAsync(async (req, res, next) => {
  const {
    propertyId,
    propertyTitle,
    propertyType,
    propertyPrice,
    propertyLocation,
    propertyImage,
    bedrooms,
    bathrooms,
    area,
  } = req.body;

  // Use Prisma's upsert or check manually
  const existing = await prisma.favourite.findUnique({
    where: {
      userId_propertyId: {
        userId: req.user.id,
        propertyId: propertyId,
      },
    },
  });

  if (existing) {
    return next(new AppError('Property is already in your favourites', 409));
  }

  const favourite = await prisma.favourite.create({
    data: {
      userId: req.user.id,
      propertyId,
      propertyTitle,
      propertyType: propertyType || 'apartment',
      propertyPrice: parseFloat(propertyPrice),
      propertyLocation,
      propertyImage: propertyImage || '',
      bedrooms: parseInt(bedrooms) || 0,
      bathrooms: parseInt(bathrooms) || 0,
      area: parseInt(area) || 0,
    },
  });

  res.status(201).json({
    success: true,
    message: 'Property added to favourites',
    data: favourite,
  });
});

// DELETE /api/favourites/:id
const removeFavourite = catchAsync(async (req, res, next) => {
  const favouriteId = req.params.id;

  const favourite = await prisma.favourite.findUnique({
    where: { id: favouriteId },
  });
  
  if (!favourite) {
    return next(new AppError('Favourite not found', 404));
  }

  // Ensure the favourite belongs to the authenticated user
  if (favourite.userId !== req.user.id) {
    return next(new AppError('Not authorized to remove this favourite', 403));
  }

  await prisma.favourite.delete({
    where: { id: favouriteId },
  });

  res.status(200).json({
    success: true,
    message: 'Property removed from favourites',
  });
});

module.exports = { getFavourites, addFavourite, removeFavourite };

