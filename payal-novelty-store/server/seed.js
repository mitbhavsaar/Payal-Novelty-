import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Models
import Product from './models/Product.js';
import Inquiry from './models/Inquiry.js';
import Order from './models/Order.js';
import Admin from './models/Admin.js';
import Festival from './models/Festival.js';
import FestivalSettings from './models/FestivalSettings.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/payal_novelty';

// Copy assets function
function copyStaticAssets() {
  const srcDir = path.join(__dirname, '../src/assets');
  const destDir = path.join(__dirname, 'public/uploads');

  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  const assets = ['ad_choker.png', 'kundan_set.png', 'silver_payal.png', 'bridal_set.png'];
  
  assets.forEach(asset => {
    const srcPath = path.join(srcDir, asset);
    const destPath = path.join(destDir, asset);

    if (fs.existsSync(srcPath)) {
      fs.copyFileSync(srcPath, destPath);
      console.log(`Copied asset: ${asset} to uploads folder.`);
    } else {
      console.warn(`Asset not found at: ${srcPath}`);
    }
  });
}

const DEFAULT_PRODUCTS = [
  {
    name: 'Imperial AD Choker Set',
    category: 'AD Jewellery',
    price: 1850,
    originalPrice: 2450,
    rating: 4.9,
    reviewsCount: 142,
    stock: 25,
    images: ['/uploads/ad_choker.png'],
    description: 'Stunning high-quality American Diamond choker necklace with matching drop earrings. Radiates a brilliant diamond-like sparkle, perfect for cocktail parties and modern celebrations.',
    benefits: [
      'Handcrafted with AAA-grade cubic zirconia (American Diamonds)',
      'High-polish silver plating for enduring tarnish resistance',
      'Flexible choker strand adjusts to fit all neck sizes comfortably',
      'Comes with a luxury padded storage box to prevent oxidation'
    ],
    ingredients: 'AAA Cubic Zirconia, Sterling Silver Plating, Brass base alloy, lobster claw clasp.',
    usage: 'Store in airtight box after use. Keep away from water, perfumes, and other chemicals. Wipe with a dry microfiber cloth.',
    reviews: [
      { user: 'Kiran Patel', rating: 5, comment: 'Absolutely gorgeous! It looks exactly like real diamonds. Wore it to a wedding reception and got so many compliments.', date: '2026-05-12' },
      { user: 'Meera Shah', rating: 4, comment: 'Very beautiful shine. Plating is excellent.', date: '2026-05-18' }
    ]
  },
  {
    name: 'Royal Kundan Heritage Set',
    category: 'Kundan Sets',
    price: 2250,
    originalPrice: 3200,
    rating: 4.8,
    reviewsCount: 96,
    stock: 15,
    images: ['/uploads/kundan_set.png'],
    description: 'Exquisite traditional Kundan necklace handcrafted with intricate meenakari work and semi-precious bead droplets. Includes matching Jhumkas and Maang Tikka.',
    benefits: [
      'Features high-grade faux kundan stones set in traditional gold foil',
      'Intricate hand-painted meenakari backing for heritage authenticity',
      'Comes as a full set including earrings and traditional maang tikka',
      'Adjustable dori thread closure for customizable necklace drop length'
    ],
    ingredients: 'Faux Kundan, Glass beads, Gold plating, Copper alloy base, Silk thread dori.',
    usage: 'Avoid moisture and direct heat. Clean with a dry cotton swab. Always store back in its velvet-lined box.',
    reviews: [
      { user: 'Priyal Amin', rating: 5, comment: 'Stunning meenakari design on the back too! Very royal feel.', date: '2026-05-20' }
    ]
  },
  {
    name: 'Classic Sterling Silver Anklets (Payal)',
    category: 'Payal',
    price: 1250,
    originalPrice: 1750,
    rating: 4.7,
    reviewsCount: 88,
    stock: 40,
    images: ['/uploads/silver_payal.png'],
    description: 'Pure sterling silver payal pair featuring delicate tinkling bell charms (ghungroo). Hand-polished to a beautiful mirror finish, ideal for daily wear and festive occasions.',
    benefits: [
      'Made of premium quality 925 sterling silver alloy plating',
      'Fitted with secure S-hook clasp and extra ring links',
      'Tinkles gently with movement, producing a melodious soft sound',
      'Skin-friendly, lead and nickel-free, suitable for sensitive skin'
    ],
    ingredients: '92.5 Sterling Silver Plating, Base Copper-Zinc Alloy, Silver Ghungroos.',
    usage: 'Suitable for regular wear. Clean occasionally with baking soda and warm water paste to restore original silver luster.',
    reviews: [
      { user: 'Dhara Vyas', rating: 5, comment: 'The sound is so sweet and not too loud. Best quality payal I have bought online.', date: '2026-05-15' }
    ]
  },
  {
    name: 'Heritage Emerald & Kundan Bridal Set',
    category: 'Bridal Collection',
    price: 3450,
    originalPrice: 5000,
    rating: 5.0,
    reviewsCount: 54,
    stock: 8,
    images: ['/uploads/bridal_set.png'],
    description: 'A majestic heritage-themed bridal necklace set with premium Kundan stones and rich emerald green bead embellishments, representing true Gujarati royalty.',
    benefits: [
      'Grand multi-layered design for standard bridal and heirloom wear',
      'Premium dark emerald green bead drops and micro-pearl lines',
      '22k gold plating with lifetime micro-plating guarantee',
      'Includes matching heavy Jhumkas and layered hair chains'
    ],
    ingredients: 'Gold foil Kundan, Hydro-emerald beads, Synthetic pearls, 22k gold plated brass.',
    usage: 'Strictly dry clean only. Store wrapped in soft tissue paper or cotton inside a box. Never use jewelry cleaning solutions.',
    reviews: [
      { user: 'Riddhi Patel', rating: 5, comment: 'Used it for my wedding! Literally saved me lakhs from buying real gold. Looked extremely rich.', date: '2026-05-10' }
    ]
  }
];

const DEFAULT_INQUIRIES = [
  {
    fullName: 'Jatin Modi',
    companyName: 'Modi Novelties & Gift House',
    mobile: '9825123456',
    email: 'jatin@modinovelties.com',
    city: 'Patan',
    state: 'Gujarat',
    productRequirement: 'AD Jewellery & Kundan Sets Bulk',
    quantity: 500,
    status: 'New',
    date: '2026-06-02'
  },
  {
    fullName: 'Shradha Shah',
    companyName: 'Royal Bride Boutique',
    mobile: '9979876543',
    email: 'shradha@royalbride.in',
    city: 'Ahmedabad',
    state: 'Gujarat',
    productRequirement: 'Heritage Emerald & Kundan Bridal Set',
    quantity: 50,
    status: 'In Discussion',
    date: '2026-06-04'
  }
];

const DEFAULT_ORDERS = [
  {
    id: 'PNL-7001',
    customer: {
      name: 'Anjali Sharma',
      email: 'anjali@gmail.com',
      mobile: '9879001122',
      address: 'B-302, Gokul Dham, Main Road',
      city: 'Chanasma',
      state: 'Gujarat',
      zip: '384220'
    },
    items: [
      { productId: 'PLACEHOLDER_ID_1', name: 'Imperial AD Choker Set', price: 1850, quantity: 1 },
      { productId: 'PLACEHOLDER_ID_2', name: 'Classic Sterling Silver Anklets (Payal)', price: 1250, quantity: 1 }
    ],
    summary: {
      subtotal: 3100,
      discount: 310, // 10% coupon
      delivery: 0,
      total: 2790
    },
    paymentMethod: 'Online',
    paymentGateway: 'Razorpay',
    paymentStatus: 'Paid',
    orderStatus: 'Processing',
    date: '2026-06-03'
  }
];

const DEFAULT_FESTIVALS = [
  {
    id: 'new-year',
    name: 'New Year Celebrations',
    theme: 'new-year',
    coupon: 'NEWYEAR26',
    greeting: '✨ Welcome 2026! Kick off the year with sparkle & style. Enjoy 10% off site-wide! ✨',
    particleType: 'sparkle',
    startDate: '2026-12-17', // 15 days before Jan 1
    endDate: '2027-01-02',
    isActive: true
  },
  {
    id: 'raksha-bandhan',
    name: 'Raksha Bandhan',
    theme: 'raksha-bandhan',
    coupon: 'RAKHI10',
    greeting: '🎀 Celebrate the bond of love! Free traditional gift box with every purchase + 10% off! 🎀',
    particleType: 'marigold',
    startDate: '2026-08-13', // 15 days before Aug 28
    endDate: '2026-08-29',
    isActive: true
  },
  {
    id: 'janmashtami',
    name: 'Krishna Janmashtami',
    theme: 'janmashtami-festive',
    coupon: 'KANHA15',
    greeting: '🪶 Celebrate Kanha\'s birth with divine Peacock style! 15% off heavy bridal and Kundan necklaces! 🪶',
    particleType: 'peacock',
    startDate: '2026-08-20', // 15 days before Sept 4
    endDate: '2026-09-05',
    isActive: true
  },
  {
    id: 'independence-day',
    name: 'Independence Day',
    theme: 'patriotic-pride',
    coupon: 'AZADI15',
    greeting: '🇮🇳 Happy Independence Day! Celebrate freedom of style with 15% discount on all collections! 🇮🇳',
    particleType: 'confetti',
    startDate: '2026-07-31', // 15 days before Aug 15
    endDate: '2026-08-16',
    isActive: true
  },
  {
    id: 'ganesh-chaturthi',
    name: 'Ganesh Chaturthi',
    theme: 'ganesh-chaturthi',
    coupon: 'GANESH20',
    greeting: '🌺 Bappa Moriya! Welcome Lord Ganesha with auspicious styles. Get 20% off classic silver payals! 🌺',
    particleType: 'marigold',
    startDate: '2026-08-30', // 15 days before Sept 14
    endDate: '2026-09-16',
    isActive: true
  },
  {
    id: 'onam',
    name: 'Onam Harvest Festival',
    theme: 'onam-harvest',
    coupon: 'ONAM10',
    greeting: '🌾 Wishing you a prosperous and colorful Onam! Enjoy 10% off traditional heritage collections! 🌾',
    particleType: 'marigold',
    startDate: '2026-08-11', // 15 days before Aug 26
    endDate: '2026-08-27',
    isActive: true
  },
  {
    id: 'navratri',
    name: 'Navratri Fiesta',
    theme: 'navratri-fiesta',
    coupon: 'GARBA15',
    greeting: '💃 Dandiya Nights are here! Style your Garba outfit with 15% off premium AD and oxidised sets! 💃',
    particleType: 'marigold',
    startDate: '2026-09-26', // 15 days before Oct 11
    endDate: '2026-10-20',
    isActive: true
  },
  {
    id: 'durga-puja',
    name: 'Durga Puja',
    theme: 'durga-puja',
    coupon: 'UTSAV20',
    greeting: '🌸 Subho Sharadiya! Shine bright this Durga Puja with 20% off premium bridal collections! 🌸',
    particleType: 'marigold',
    startDate: '2026-10-02', // 15 days before Oct 17
    endDate: '2026-10-22',
    isActive: true
  },
  {
    id: 'dussehra',
    name: 'Dussehra',
    theme: 'dussehra-festive',
    coupon: 'VIJAYA10',
    greeting: '🏹 Celebrate the victory of good over evil! Special 10% discount on all novelty jewellery! 🏹',
    particleType: 'sparkle',
    startDate: '2026-10-05', // 15 days before Oct 20
    endDate: '2026-10-21',
    isActive: true
  },
  {
    id: 'diwali',
    name: 'Diwali Spark',
    theme: 'diwali-spark',
    coupon: 'SHUBH20',
    greeting: '🪔 Happy Diwali! Light up your celebrations with 20% off all Kundan and gold-plated sets! 🪔',
    particleType: 'sparkle',
    startDate: '2026-10-24', // 15 days before Nov 8
    endDate: '2026-11-09',
    isActive: true
  },
  {
    id: 'gujarati-new-year',
    name: 'Gujarati New Year (Bestu Varas)',
    theme: 'gujarati-new-year',
    coupon: 'SALMUBARAK',
    greeting: '✨ Nutan Varshabh अभिनंदन! Celebrate Bestu Varas with 10% off and free shipping! ✨',
    particleType: 'marigold',
    startDate: '2026-10-26', // 15 days before Nov 10
    endDate: '2026-11-11',
    isActive: true
  },
  {
    id: 'bhai-dooj',
    name: 'Bhai Dooj',
    theme: 'bhai-dooj',
    coupon: 'BHAGINI15',
    greeting: '💖 Gift your sister the shine she deserves! Special 15% discount on Bhai Dooj collections! 💖',
    particleType: 'heart',
    startDate: '2026-10-26', // 15 days before Nov 10
    endDate: '2026-11-11',
    isActive: true
  },
  {
    id: 'christmas',
    name: 'Christmas Cheer',
    theme: 'christmas-cheer',
    coupon: 'SANTA15',
    greeting: '❄️ Merry Christmas! Spread joy and elegance with 15% off and luxury gift wrapping! ❄️',
    particleType: 'snowflake',
    startDate: '2026-12-10', // 15 days before Dec 25
    endDate: '2026-12-26',
    isActive: true
  }
];

async function seed() {
  try {
    console.log('Connecting to database...');
    await mongoose.connect(MONGODB_URI);
    console.log('Database connected. Clearing collections...');

    // Clear old data
    await Product.deleteMany({});
    await Inquiry.deleteMany({});
    await Order.deleteMany({});
    await Admin.deleteMany({});
    await Festival.deleteMany({});
    await FestivalSettings.deleteMany({});

    console.log('Copying static product images...');
    copyStaticAssets();

    // Seed Admin
    console.log('Seeding default administrator account...');
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('admin', salt);
    
    const adminUser = new Admin({
      username: 'admin',
      password: hashedPassword
    });
    await adminUser.save();
    console.log('Admin user created successfully (username: "admin", password: "admin").');

    // Seed Products
    console.log('Seeding products...');
    const createdProducts = await Product.insertMany(DEFAULT_PRODUCTS);
    console.log(`Seeded ${createdProducts.length} products.`);

    // Seed Inquiries
    console.log('Seeding bulk wholesale inquiries...');
    const createdInquiries = await Inquiry.insertMany(DEFAULT_INQUIRIES);
    console.log(`Seeded ${createdInquiries.length} inquiries.`);

    // Map Product IDs to mock orders
    const adChoker = createdProducts.find(p => p.name.includes('AD Choker'));
    const payal = createdProducts.find(p => p.name.includes('Payal'));

    DEFAULT_ORDERS[0].items[0].productId = adChoker._id.toString();
    DEFAULT_ORDERS[0].items[1].productId = payal._id.toString();

    // Seed Orders
    console.log('Seeding customer orders...');
    const createdOrders = await Order.insertMany(DEFAULT_ORDERS);
    console.log(`Seeded ${createdOrders.length} orders.`);

    // Seed Festivals
    console.log('Seeding festivals...');
    const createdFestivals = await Festival.insertMany(DEFAULT_FESTIVALS);
    console.log(`Seeded ${createdFestivals.length} festivals.`);

    // Seed Festival Settings
    console.log('Seeding festival settings...');
    const settings = new FestivalSettings({
      autoEnabled: true,
      forcedFestival: null
    });
    await settings.save();
    console.log('Festival settings initialized.');

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error during database seeding: ', error);
    process.exit(1);
  }
}

seed();
