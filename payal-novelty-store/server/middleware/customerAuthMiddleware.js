import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'payal_novelty_super_secret_jwt_key_2026_xYz';

/**
 * Middleware to verify Customer JWT tokens
 */
export default function customerAuthMiddleware(req, res, next) {
  const authHeader = req.headers.authorization || req.header('Authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization denied. No token provided.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.customer = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is invalid or expired.' });
  }
}
