/**
 * Global Express Error Handling Middleware
 * Catch and format all database, authentication, and validation exceptions.
 */
export default function errorHandler(err, req, res, next) {
  // Log details
  console.error(`[ERROR] ${req.method} ${req.originalUrl}:`, err);

  const isProduction = process.env.NODE_ENV === 'production';

  // 1. Zod Validation Error formatting
  if (err.name === 'ZodError') {
    const issues = err.issues || err.errors || [];
    return res.status(400).json({
      message: 'Validation failed.',
      errors: issues.map(issue => ({
        field: issue.path.join('.'),
        message: issue.message
      }))
    });
  }

  // 2. Mongoose Duplicate Key Error
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    return res.status(400).json({
      message: `An account or record already exists with this ${field}.`
    });
  }

  // 3. Mongoose Cast Error (Invalid ObjectId)
  if (err.name === 'CastError') {
    return res.status(400).json({
      message: `Invalid identifier: ${err.value}`
    });
  }

  // 4. JWT Expiration / Signature Errors
  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ message: 'Token has expired.' });
  }
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ message: 'Invalid token signature.' });
  }

  // 5. Default Generic Server Error
  const status = err.status || 500;
  const message = isProduction ? 'An internal server error occurred.' : err.message;
  
  res.status(status).json({
    message,
    ...(isProduction ? {} : { stack: err.stack })
  });
}
