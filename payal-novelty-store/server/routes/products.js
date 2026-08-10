import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { z } from 'zod';
import Product from '../models/Product.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { validateRequest } from '../middleware/securityMiddleware.js';

const router = express.Router();

// Multer Config for Local Image Uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = 'public/uploads';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // Limit file size to 5MB
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|webp|gif/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only image files are allowed (jpeg, jpg, png, webp, gif)!'));
  }
});

// Zod Validation Schemas
const productBodySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  category: z.string().min(2, 'Category must be at least 2 characters.'),
  price: z.coerce.number().min(0, 'Price must be a positive number.'),
  originalPrice: z.coerce.number().min(0, 'Original price must be positive.').optional(),
  stock: z.coerce.number().int().min(0, 'Stock cannot be negative.').default(0),
  description: z.string().min(5, 'Description must be at least 5 characters.'),
  benefits: z.string().optional().or(z.array(z.string())),
  ingredients: z.string().optional(),
  usage: z.string().optional()
});

const reviewBodySchema = {
  body: z.object({
    user: z.string().min(2, 'Name must be at least 2 characters.'),
    rating: z.coerce.number().int().min(1).max(5),
    comment: z.string().min(3, 'Comment must be at least 3 characters.')
  })
};

// @route   GET /api/products
// @desc    Get all products
router.get('/', async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    next(error);
  }
});

// @route   GET /api/products/:id
// @desc    Get a single product
router.get('/:id', async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/products
// @desc    Create a product (Admin only, supports image upload)
router.post('/', authMiddleware, upload.array('images', 5), async (req, res, next) => {
  try {
    // Validate fields manually inside handler as files are uploaded
    const validated = productBodySchema.parse(req.body);

    const { 
      name, category, price, originalPrice, stock, 
      description, benefits, ingredients, usage 
    } = validated;

    // Build benefits array
    let benefitsArray = [];
    if (benefits) {
      if (typeof benefits === 'string') {
        try {
          benefitsArray = JSON.parse(benefits);
        } catch (e) {
          benefitsArray = benefits.split(',').map(b => b.trim());
        }
      } else if (Array.isArray(benefits)) {
        benefitsArray = benefits;
      }
    }

    // Process images
    let imageUrls = [];
    if (req.files && req.files.length > 0) {
      imageUrls = req.files.map(file => `/uploads/${file.filename}`);
    } else if (req.body.images) {
      // Allow passing array of strings directly for seeding/Unsplash URLs
      imageUrls = Array.isArray(req.body.images) ? req.body.images : [req.body.images];
    }

    const newProduct = new Product({
      name,
      category,
      price: Number(price),
      originalPrice: originalPrice ? Number(originalPrice) : undefined,
      stock: Number(stock || 0),
      images: imageUrls,
      description,
      benefits: benefitsArray,
      ingredients,
      usage
    });

    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/products/:id
// @desc    Update a product (Admin only)
router.put('/:id', authMiddleware, upload.array('images', 5), async (req, res, next) => {
  try {
    const validated = productBodySchema.partial().parse(req.body);

    const { 
      name, category, price, originalPrice, stock, 
      description, benefits, ingredients, usage 
    } = validated;

    let product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    // Build benefits array
    let benefitsArray = undefined;
    if (benefits) {
      if (typeof benefits === 'string') {
        try {
          benefitsArray = JSON.parse(benefits);
        } catch (e) {
          benefitsArray = benefits.split(',').map(b => b.trim());
        }
      } else if (Array.isArray(benefits)) {
        benefitsArray = benefits;
      }
    }

    // Process images
    let imageUrls = product.images;
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => `/uploads/${file.filename}`);
      imageUrls = newImages; 
    } else if (req.body.images) {
      imageUrls = Array.isArray(req.body.images) ? req.body.images : [req.body.images];
    }

    const updatedData = {
      name: name || product.name,
      category: category || product.category,
      price: price !== undefined ? Number(price) : product.price,
      originalPrice: originalPrice !== undefined ? Number(originalPrice) : product.originalPrice,
      stock: stock !== undefined ? Number(stock) : product.stock,
      images: imageUrls,
      description: description || product.description,
      benefits: benefitsArray !== undefined ? benefitsArray : product.benefits,
      ingredients: ingredients || product.ingredients,
      usage: usage || product.usage
    };

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { $set: updatedData },
      { new: true }
    );

    res.json(updatedProduct);
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/products/:id
// @desc    Delete a product (Admin only)
router.delete('/:id', authMiddleware, async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    // Delete associated local files if present
    product.images.forEach(imgUrl => {
      if (imgUrl.startsWith('/uploads/')) {
        const filePath = path.join('public', imgUrl);
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      }
    });

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted successfully.' });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/products/:id/reviews
// @desc    Add a product review (Public)
router.post('/:id/reviews', validateRequest(reviewBodySchema), async (req, res, next) => {
  const { user, rating, comment } = req.body;

  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    const newReview = {
      user,
      rating: Number(rating),
      comment,
      date: new Date().toISOString().split('T')[0]
    };

    product.reviews.unshift(newReview);
    product.reviewsCount = product.reviews.length;
    
    // Recalculate average rating
    const totalRating = product.reviews.reduce((acc, item) => item.rating + acc, 0);
    product.rating = Number((totalRating / product.reviews.length).toFixed(1));

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
});

export default router;
