import rateLimit from 'express-rate-limit';

// Standard rate limiter for generic API routes
export const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200, // Limit each IP to 200 requests per windowMs
  standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  message: {
    message: 'Too many requests from this IP, please try again after 15 minutes.'
  }
});

// Strict rate limiter for authentication routes (prevent brute force)
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 login/register attempts per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Too many authentication attempts, please try again after 15 minutes.'
  }
});

// Strict rate limiter for checkout/inquiries submissions (prevent spamming)
export const submissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 checkout/inquiries submissions per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: 'Too many submission requests, please try again after 15 minutes.'
  }
});

/**
 * Reusable Express request validation middleware using Zod.
 * @param {object} schemaObj - Object containing body, query, or params Zod schemas
 */
export const validateRequest = (schemaObj) => {
  return async (req, res, next) => {
    try {
      if (schemaObj.body) {
        req.body = await schemaObj.body.parseAsync(req.body);
      }
      if (schemaObj.query) {
        req.query = await schemaObj.query.parseAsync(req.query);
      }
      if (schemaObj.params) {
        req.params = await schemaObj.params.parseAsync(req.params);
      }
      next();
    } catch (error) {
      next(error); // Pass ZodError to the centralized error handler
    }
  };
};
