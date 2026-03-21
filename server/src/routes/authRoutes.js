const express = require('express');
const { register, login, getMe } = require('../controllers/authController');
const { protectedRoute } = require('../middleware/auth');
const validateRequest = require('../middleware/validate');
const { registerSchema, loginSchema } = require('../schemas/authSchema');

const router = express.Router();

// POST /api/auth/register
router.post('/register', validateRequest(registerSchema), register);

// POST /api/auth/login
router.post('/login', validateRequest(loginSchema), login);

// GET /api/auth/me  (protected)
router.get('/me', protectedRoute, getMe);

module.exports = router;

