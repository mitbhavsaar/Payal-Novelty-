import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import compression from 'compression';

// Routes
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import inquiryRoutes from './routes/inquiries.js';
import orderRoutes from './routes/orders.js';
import customerAuthRoutes from './routes/customerAuth.js';
import festivalRoutes from './routes/festivals.js';

// Middlewares
import errorHandler from './middleware/errorHandler.js';
import { apiLimiter } from './middleware/securityMiddleware.js';

dotenv.config();

// Ensure critical environment variables exist in production
if (process.env.NODE_ENV === 'production') {
  if (!process.env.JWT_SECRET) {
    console.error('FATAL: JWT_SECRET environment variable is missing.');
    process.exit(1);
  }
}

const app = express();
const PORT = process.env.PORT || 5000;

// Resolve __dirname in ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. Security Headers
app.use(helmet({
  contentSecurityPolicy: false, // Disabled for static assets simplicity
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

// 2. CORS setup
const allowedOrigins = process.env.ALLOWED_ORIGINS 
  ? process.env.ALLOWED_ORIGINS.split(',') 
  : ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:5000', 'http://127.0.0.1:5173', 'http://127.0.0.1:3000'];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true
}));

// 3. Request Parsers
app.use(express.json({ limit: '10kb' })); // Body limit to prevent payload attacks
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// 4. Data Sanitization against NoSQL Query Injection
app.use(mongoSanitize());

// 5. Response Gzip Compression
app.use(compression());

// 6. Global API Rate Limiting
app.use('/api', apiLimiter);

// Ensure public/uploads folder exists and serve it statically
const uploadDir = path.join(__dirname, 'public/uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Mount API routes
app.use('/api/admin', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/customer', customerAuthRoutes);
app.use('/api/festivals', festivalRoutes);

// Welcome message for root
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Payal Novelty Store API Server',
    status: 'Running',
    endpoints: {
      health: '/health',
      festivals: '/api/festivals',
      products: '/api/products'
    }
  });
});

// Health Check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected' });
});

// Serve frontend SPA in production (if dist exists)
const distDir = path.join(__dirname, '../dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

// 7. Centralized Error Handling Middleware (must be registered last)
app.use(errorHandler);

// Database Connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/payal_novelty')
  .then(() => {
    console.log('MongoDB database connected successfully.');
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);

      // Self-ping to keep Render service awake on Free Tier
      const selfUrl = process.env.RENDER_EXTERNAL_URL;
      if (selfUrl) {
        const INTERVAL = 14 * 60 * 1000; // 14 minutes
        setInterval(() => {
          fetch(`${selfUrl}/health`)
            .then((res) => {
              console.log(`[Self-Ping] Keep-alive ping sent successfully. Status: ${res.status}`);
            })
            .catch((err) => {
              console.error(`[Self-Ping] Keep-alive ping failed:`, err.message);
            });
        }, INTERVAL);
      }
    });
  })
  .catch(err => {
    console.error('Database connection failed: ', err.message);
  });
