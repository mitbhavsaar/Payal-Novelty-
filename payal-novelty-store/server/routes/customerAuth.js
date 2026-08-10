import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import Customer from '../models/Customer.js';
import Order from '../models/Order.js';
import customerAuthMiddleware from '../middleware/customerAuthMiddleware.js';
import { authLimiter, validateRequest } from '../middleware/securityMiddleware.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'payal_novelty_super_secret_jwt_key_2026_xYz';

// Validation Schemas
const registerSchema = {
  body: z.object({
    name: z.string().min(2, 'Name must be at least 2 characters.'),
    email: z.string().email('Please provide a valid email address.'),
    password: z.string().min(6, 'Password must be at least 6 characters.'),
    mobile: z.string().regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian mobile number.').optional().or(z.literal('')),
    address: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    zip: z.string().regex(/^\d{6}$/, 'ZIP code must be 6 digits.').optional().or(z.literal(''))
  })
};

const registerAfterCheckoutSchema = {
  body: z.object({
    orderId: z.string().min(1, 'Order ID is required.'),
    password: z.string().min(6, 'Password must be at least 6 characters.')
  })
};

const loginSchema = {
  body: z.object({
    email: z.string().email('Please enter a valid email.'),
    password: z.string().min(1, 'Password is required.')
  })
};

// @route   POST /api/customer/register
// @desc    Register a new customer (Standard Sign-up)
router.post('/register', authLimiter, validateRequest(registerSchema), async (req, res, next) => {
  const { name, email, password, mobile, address, city, state, zip } = req.body;

  try {
    const customerExists = await Customer.findOne({ email });
    if (customerExists) {
      return res.status(400).json({ message: 'Account already exists with this email.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const savedAddresses = [];
    if (address && city && state && zip) {
      savedAddresses.push({ address, city, state, zip });
    }

    const newCustomer = new Customer({
      name,
      email,
      password: hashedPassword,
      mobile,
      savedAddresses
    });

    await newCustomer.save();

    // Retroactively link any past guest orders matching this email
    await Order.updateMany(
      { "customer.email": email.toLowerCase(), customerId: null },
      { customerId: newCustomer._id }
    );

    const token = jwt.sign(
      { id: newCustomer._id, email: newCustomer.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      customer: newCustomer
    });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/customer/register-after-checkout
// @desc    Register a customer using details from an order
router.post('/register-after-checkout', authLimiter, validateRequest(registerAfterCheckoutSchema), async (req, res, next) => {
  const { orderId, password } = req.body;

  try {
    const order = await Order.findOne({ id: orderId.toUpperCase() });
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    const email = order.customer.email.toLowerCase();
    const customerExists = await Customer.findOne({ email });
    if (customerExists) {
      return res.status(400).json({ message: 'Account already exists with this email. Please sign in instead.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newCustomer = new Customer({
      name: order.customer.name,
      email,
      password: hashedPassword,
      mobile: order.customer.mobile,
      savedAddresses: [{
        address: order.customer.address,
        city: order.customer.city,
        state: order.customer.state,
        zip: order.customer.zip
      }]
    });

    await newCustomer.save();

    // Link this order and all other matching guest orders to this customer ID
    await Order.updateMany(
      { "customer.email": email, customerId: null },
      { customerId: newCustomer._id }
    );

    const token = jwt.sign(
      { id: newCustomer._id, email: newCustomer.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      token,
      customer: newCustomer
    });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/customer/login
// @desc    Authenticate customer & get token
router.post('/login', authLimiter, validateRequest(loginSchema), async (req, res, next) => {
  const { email, password } = req.body;

  try {
    const customer = await Customer.findOne({ email: email.toLowerCase() });
    if (!customer) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const isMatch = await bcrypt.compare(password, customer.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const token = jwt.sign(
      { id: customer._id, email: customer.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      customer
    });
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/customer/profile
// @desc    Get customer profile
router.get('/profile', customerAuthMiddleware, async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.customer.id);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found.' });
    }
    res.json(customer);
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/customer/orders
// @desc    Get all orders placed by the customer
router.get('/orders', customerAuthMiddleware, async (req, res, next) => {
  try {
    const orders = await Order.find({ customerId: req.customer.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
});

export default router;
