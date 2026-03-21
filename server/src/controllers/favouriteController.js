const { validationResult } = require('express-validator');
const prisma = require('../config/prisma');

/**
 * GET /api/favourites
 * Get all favourites for the authenticated user
 */
const getFavourites = async (req, res) => {
  try {
    const favourites = await prisma.favourite.findMany({
      where: { userId: req.user.id },
      orderBy: { createdAt: 'desc' },
    });

    res.status(200).json({
      success: true,
      count: favourites.length,
      data: favourites,
    });
  } catch (error) {
    console.error('GetFavourites error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching favourites',
    });
  }
};

/**
 * POST /api/favourites
 * Add a property to favourites
 */
const addFavourite = async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array().map((err) => ({
          field: err.path,
          message: err.msg,
        })),
      });
    }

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
      return res.status(409).json({
        success: false,
        message: 'Property is already in your favourites',
      });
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
  } catch (error) {
    console.error('AddFavourite error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while adding favourite',
    });
  }
};

/**
 * DELETE /api/favourites/:id
 * Remove a property from favourites
 */
const removeFavourite = async (req, res) => {
  try {
    const favouriteId = req.params.id;

    const favourite = await prisma.favourite.findUnique({
      where: { id: favouriteId },
    });
    if (!favourite) {
      return res.status(404).json({
        success: false,
        message: 'Favourite not found',
      });
    }

    // Ensure the favourite belongs to the authenticated user
    if (favourite.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to remove this favourite',
      });
    }

    await prisma.favourite.delete({
      where: { id: favouriteId },
    });

    res.status(200).json({
      success: true,
      message: 'Property removed from favourites',
    });
  } catch (error) {
    console.error('RemoveFavourite error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while removing favourite',
    });
  }
};

module.exports = { getFavourites, addFavourite, removeFavourite };
