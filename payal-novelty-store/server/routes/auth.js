import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import Admin from '../models/Admin.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { authLimiter, validateRequest } from '../middleware/securityMiddleware.js';

const router = express.Router();

// Admin Login Validation Schema
const loginSchema = {
  body: z.object({
    username: z.string().min(1, 'Username is required.'),
    password: z.string().min(1, 'Password is required.')
  })
};

// @route   POST /api/admin/login
// @desc    Authenticate admin & get token
router.post('/login', authLimiter, validateRequest(loginSchema), async (req, res, next) => {
  const { username, password } = req.body;

  try {
    const admin = await Admin.findOne({ username });
    if (!admin) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign(
      { id: admin._id, username: admin.username },
      process.env.JWT_SECRET || 'payal_novelty_super_secret_jwt_key_2026_xYz',
      { expiresIn: '7d' }
    );

    res.json({
      token,
      admin: {
        id: admin.id,
        username: admin.username
      }
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/admin/verify
// @desc    Verify admin token
router.get('/verify', authMiddleware, async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.admin.id);
    if (!admin) {
      return res.status(404).json({ message: 'Admin not found.' });
    }
    res.json({ valid: true, admin: { id: admin.id, username: admin.username } });
  } catch (error) {
    next(error);
  }
});

export default router;
