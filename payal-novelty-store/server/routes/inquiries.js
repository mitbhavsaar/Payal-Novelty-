import express from 'express';
import { z } from 'zod';
import Inquiry from '../models/Inquiry.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { submissionLimiter, validateRequest } from '../middleware/securityMiddleware.js';

const router = express.Router();

// Inquiry Form Validation Schema
const placeInquirySchema = {
  body: z.object({
    fullName: z.string().min(2, 'Full Name must be at least 2 characters.'),
    companyName: z.string().min(2, 'Company/Store Name must be at least 2 characters.'),
    mobile: z.string().regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit mobile number.'),
    email: z.string().email('Please enter a valid email address.'),
    city: z.string().min(2, 'City is too short.'),
    state: z.string().min(2, 'State is too short.'),
    productRequirement: z.string().min(5, 'Requirement description must be at least 5 characters.'),
    quantity: z.coerce.number().int().min(1, 'Quantity must be at least 1.')
  })
};

const updateStatusSchema = {
  body: z.object({
    status: z.enum(['New', 'In Discussion', 'Approved', 'Rejected'])
  })
};

// @route   POST /api/inquiries
// @desc    Submit a new wholesale inquiry
router.post('/', submissionLimiter, validateRequest(placeInquirySchema), async (req, res, next) => {
  const { 
    fullName, companyName, mobile, email, 
    city, state, productRequirement, quantity 
  } = req.body;

  try {
    const newInquiry = new Inquiry({
      fullName,
      companyName,
      mobile,
      email,
      city,
      state,
      productRequirement,
      quantity: Number(quantity)
    });

    const savedInquiry = await newInquiry.save();
    res.status(201).json(savedInquiry);
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/inquiries
// @desc    Get all wholesale inquiries (Admin only)
router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/inquiries/:id/status
// @desc    Update inquiry status (Admin only)
router.put('/:id/status', authMiddleware, validateRequest(updateStatusSchema), async (req, res, next) => {
  const { status } = req.body;

  try {
    const inquiry = await Inquiry.findById(req.params.id);
    if (!inquiry) {
      return res.status(404).json({ message: 'Inquiry not found.' });
    }

    inquiry.status = status;
    const updatedInquiry = await inquiry.save();
    res.json(updatedInquiry);
  } catch (error) {
    next(error);
  }
});

export default router;
