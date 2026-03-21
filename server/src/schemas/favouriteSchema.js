const { z } = require('zod');

const addFavouriteSchema = z.object({
  body: z.object({
    propertyId: z.string({ required_error: 'Property ID is required' }).trim(),
    propertyTitle: z.string({ required_error: 'Property title is required' }).trim(),
    propertyPrice: z.coerce
      .number({ required_error: 'Property price is required' })
      .min(0, 'Price cannot be negative'),
    propertyLocation: z.string({ required_error: 'Property location is required' }).trim(),
    propertyType: z
      .enum(['apartment', 'house', 'condo', 'townhouse', 'land', 'commercial'], {
        error_map: () => ({ message: 'Invalid property type' }),
      })
      .optional(),
    propertyImage: z.string().optional(),
    bedrooms: z.coerce.number().optional(),
    bathrooms: z.coerce.number().optional(),
    area: z.coerce.number().optional(),
  }),
});

module.exports = { addFavouriteSchema };
