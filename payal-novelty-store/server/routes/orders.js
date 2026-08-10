import express from 'express';
import { z } from 'zod';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { submissionLimiter, validateRequest } from '../middleware/securityMiddleware.js';

const router = express.Router();

// Helper to generate a unique Order Tracking ID (e.g., LJO-8291)
async function generateOrderId() {
  let unique = false;
  let orderId = '';
  while (!unique) {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    orderId = `LJO-${randomNum}`;
    const existing = await Order.findOne({ id: orderId });
    if (!existing) {
      unique = true;
    }
  }
  return orderId;
}

// Order Submission Validation Schema
const placeOrderSchema = {
  body: z.object({
    customerId: z.string().nullable().optional(),
    customer: z.object({
      name: z.string().min(2, 'Name must be at least 2 characters.'),
      email: z.string().email('Please enter a valid email address.'),
      mobile: z.string().regex(/^[6-9]\d{9}$/, 'Please enter a valid 10-digit mobile number.'),
      address: z.string().min(5, 'Address is too short.'),
      city: z.string().min(2, 'City name is too short.'),
      state: z.string().min(2, 'State name is too short.'),
      zip: z.string().regex(/^\d{6}$/, 'ZIP code must be a 6-digit number.')
    }),
    items: z.array(z.object({
      productId: z.string().min(1, 'Product ID is required.'),
      name: z.string().min(1, 'Product name is required.'),
      price: z.number().min(0, 'Price cannot be negative.'),
      quantity: z.number().int().min(1, 'Quantity must be at least 1.')
    })).min(1, 'Order must contain at least one item.'),
    summary: z.object({
      subtotal: z.number().min(0),
      discount: z.number().min(0).default(0),
      delivery: z.number().min(0).default(0),
      total: z.number().min(0)
    }),
    paymentMethod: z.enum(['COD', 'Online']),
    paymentGateway: z.string().optional()
  })
};

const updateStatusSchema = {
  body: z.object({
    orderStatus: z.enum(['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled']).optional(),
    paymentStatus: z.enum(['Pending', 'Paid', 'Failed', 'Refunded']).optional()
  })
};

// @route   POST /api/orders
// @desc    Place a new order (Checkout)
router.post('/', submissionLimiter, validateRequest(placeOrderSchema), async (req, res, next) => {
  const { customerId, customer, items, summary, paymentMethod, paymentGateway } = req.body;

  try {
    const orderId = await generateOrderId();

    // Verify stock and prepare updates
    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (product) {
        // Deduct stock (floor at 0)
        product.stock = Math.max(0, product.stock - item.quantity);
        await product.save();
      }
    }

    const newOrder = new Order({
      id: orderId,
      customerId: customerId || null, // FIX: Saving customerId correctly
      customer,
      items,
      summary,
      paymentMethod,
      paymentGateway: paymentGateway || (paymentMethod === 'COD' ? 'Cash on Delivery' : 'Online'),
      paymentStatus: paymentMethod === 'COD' ? 'Pending' : 'Paid',
      orderStatus: 'Pending',
      date: new Date().toISOString().split('T')[0]
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/orders
// @desc    Get all orders (Admin only)
router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/orders/:id
// @desc    Get details of a single order by Tracking ID (Public for order tracking)
router.get('/:id', async (req, res, next) => {
  try {
    const order = await Order.findOne({ id: req.params.id.toUpperCase() });
    if (!order) {
      return res.status(404).json({ message: 'Order tracking ID not found.' });
    }
    res.json(order);
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/orders/:id/status
// @desc    Update order and payment status (Admin only)
router.put('/:id/status', authMiddleware, validateRequest(updateStatusSchema), async (req, res, next) => {
  const { orderStatus, paymentStatus } = req.body;

  try {
    const order = await Order.findOne({ id: req.params.id.toUpperCase() });
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    if (orderStatus) {
      order.orderStatus = orderStatus;
      if (orderStatus === 'Delivered' && order.paymentMethod === 'COD') {
        order.paymentStatus = 'Paid';
      }
    }

    if (paymentStatus) {
      order.paymentStatus = paymentStatus;
    }

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    next(error);
  }
});

export default router;
