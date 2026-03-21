const AppError = require('../utils/AppError');

const globalErrorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // Log only serious errors
  if (err.statusCode >= 500) {
    console.error('SERVER ERROR 💥:', err);
  }

  // Handle Prisma errors
  if (err.code === 'P2002') {
    const field = err.meta.target;
    err = new AppError(`Duplicate field value: ${field}. Please use another value!`, 400);
  }

  if (err.code === 'P2025') {
    err = new AppError('Record not found', 404);
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    err = new AppError('Invalid token. Please log in again!', 401);
  }

  if (err.name === 'TokenExpiredError') {
    err = new AppError('Your token has expired! Please log in again.', 401);
  }

  res.status(err.statusCode).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = globalErrorHandler;
