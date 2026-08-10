import React, { createContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import adChokerImg from '../assets/ad_choker.png';
import kundanSetImg from '../assets/kundan_set.png';
import silverPayalImg from '../assets/silver_payal.png';
import bridalSetImg from '../assets/bridal_set.png';

export const StoreContext = createContext();

const DEFAULT_PRODUCTS = [
  {
    id: 'prod-1',
    name: 'Imperial AD Choker Set',
    category: 'AD Jewellery',
    price: 1850,
    originalPrice: 2450,
    rating: 4.9,
    reviewsCount: 142,
    stock: 25,
    images: [adChokerImg],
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
      { id: 1, user: 'Kiran Patel', rating: 5, comment: 'Absolutely gorgeous! It looks exactly like real diamonds. Wore it to a wedding reception and got so many compliments.', date: '2026-05-12' },
      { id: 2, user: 'Meera Shah', rating: 4, comment: 'Very beautiful shine. Plating is excellent.', date: '2026-05-18' }
    ]
  },
  {
    id: 'prod-2',
    name: 'Royal Kundan Heritage Set',
    category: 'Kundan Sets',
    price: 2250,
    originalPrice: 3200,
    rating: 4.8,
    reviewsCount: 96,
    stock: 15,
    images: [kundanSetImg],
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
      { id: 1, user: 'Priyal Amin', rating: 5, comment: 'Stunning meenakari design on the back too! Very royal feel.', date: '2026-05-20' }
    ]
  },
  {
    id: 'prod-3',
    name: 'Classic Sterling Silver Anklets (Payal)',
    category: 'Payal',
    price: 1250,
    originalPrice: 1750,
    rating: 4.7,
    reviewsCount: 88,
    stock: 40,
    images: [silverPayalImg],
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
      { id: 1, user: 'Dhara Vyas', rating: 5, comment: 'The sound is so sweet and not too loud. Best quality payal I have bought online.', date: '2026-05-15' }
    ]
  },
  {
    id: 'prod-4',
    name: 'Heritage Emerald & Kundan Bridal Set',
    category: 'Bridal Collection',
    price: 3450,
    originalPrice: 5000,
    rating: 5.0,
    reviewsCount: 54,
    stock: 8,
    images: [bridalSetImg],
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
      { id: 1, user: 'Riddhi Patel', rating: 5, comment: 'Used it for my wedding! Literally saved me lakhs from buying real gold. Looked extremely rich.', date: '2026-05-10' }
    ]
  }
];

const DEFAULT_INQUIRIES = [
  {
    id: 'inq-101',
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
    id: 'inq-102',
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
      { productId: 'prod-1', name: 'Imperial AD Choker Set', price: 1850, quantity: 1 },
      { productId: 'prod-3', name: 'Classic Sterling Silver Anklets (Payal)', price: 1250, quantity: 1 }
    ],
    summary: {
      subtotal: 3100,
      discount: 310,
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

const DEFAULT_BLOGS = [
  {
    id: 'blog-1',
    title: 'How to Store and Care for Your Premium Imitation Jewellery',
    excerpt: 'Imitation jewellery can last for years if cared for correctly. Learn the science of preventing metal oxidation and gemstone dullness.',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600',
    category: 'Jewellery Care',
    readTime: '3 min read',
    date: '2026-06-10',
    content: `Imitation jewellery uses micro-plated gold and silver layers over brass or copper base alloys. The primary enemy of these layers is moisture and chemical exposure.

Here are core guidelines to maximize your jewelry lifetime:
1. Keep it dry: Always wear your jewelry after applying makeup, perfumes, and hairsprays.
2. Store carefully: Wrap each item in soft tissue paper or cotton wool and store inside airtight plastic zip bags or velvet-lined boxes.
3. Clean gently: Never use chemical liquid cleaners. Wipe gently with a dry microfiber cloth after wearing to remove sweat deposits.`
  },
  {
    id: 'blog-2',
    title: 'Understanding Kundan, Polki, and AD: A Buyer Guide',
    excerpt: 'Confused between Kundan, Polki, and American Diamonds? Here is an elegant breakdown of the craft, materials, and styles.',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600',
    category: 'Buying Guide',
    readTime: '5 min read',
    date: '2026-06-12',
    content: `Choosing the right accessory is essential for setting the perfect mood:
- **Kundan**: Refers to highly refined gold foil used to mount glass stones. It features beautiful meenakari enamel artwork on the reverse side.
- **Polki**: Uses raw, uncut diamonds. Premium imitation Polki uses high-end raw glass crystals to mimic this natural, antique finish.
- **AD (American Diamonds)**: AAA-grade Cubic Zirconia crystals. Cut precisely to mimic the high-refraction sparkle of real diamonds, ideal for modern Western and Indo-Western outfits.`
  }
];

const LOCAL_FESTIVALS_FALLBACK = [
  { id: 'new-year', name: 'New Year Celebrations', theme: 'new-year', coupon: 'NEWYEAR26', greeting: '✨ Welcome 2026! Kick off the year with sparkle & style. Enjoy 10% off site-wide! ✨', particleType: 'sparkle', startDate: '2026-12-17', endDate: '2027-01-02', isActive: true },
  { id: 'raksha-bandhan', name: 'Raksha Bandhan', theme: 'raksha-bandhan', coupon: 'RAKHI10', greeting: '🎀 Celebrate the bond of love! Free traditional gift box with every purchase + 10% off! 🎀', particleType: 'marigold', startDate: '2026-08-13', endDate: '2026-08-29', isActive: true },
  { id: 'janmashtami', name: 'Krishna Janmashtami', theme: 'janmashtami-festive', coupon: 'KANHA15', greeting: '🪶 Celebrate Kanha\'s birth with divine Peacock style! 15% off heavy bridal and Kundan necklaces! 🪶', particleType: 'peacock', startDate: '2026-08-20', endDate: '2026-09-05', isActive: true },
  { id: 'independence-day', name: 'Independence Day', theme: 'patriotic-pride', coupon: 'AZADI15', greeting: '🇮🇳 Happy Independence Day! Celebrate freedom of style with 15% discount on all collections! 🇮🇳', particleType: 'confetti', startDate: '2026-07-31', endDate: '2026-08-16', isActive: true },
  { id: 'ganesh-chaturthi', name: 'Ganesh Chaturthi', theme: 'ganesh-chaturthi', coupon: 'GANESH20', greeting: '🌺 Bappa Moriya! Welcome Lord Ganesha with auspicious styles. Get 20% off classic silver payals! 🌺', particleType: 'marigold', startDate: '2026-08-30', endDate: '2026-09-16', isActive: true },
  { id: 'onam', name: 'Onam Harvest Festival', theme: 'onam-harvest', coupon: 'ONAM10', greeting: '🌾 Wishing you a prosperous and colorful Onam! Enjoy 10% off traditional heritage collections! 🌾', particleType: 'marigold', startDate: '2026-08-11', endDate: '2026-08-27', isActive: true },
  { id: 'navratri', name: 'Navratri Fiesta', theme: 'navratri-fiesta', coupon: 'GARBA15', greeting: '💃 Dandiya Nights are here! Style your Garba outfit with 15% off premium AD and oxidised sets! 💃', particleType: 'marigold', startDate: '2026-09-26', endDate: '2026-10-20', isActive: true },
  { id: 'durga-puja', name: 'Durga Puja', theme: 'durga-puja', coupon: 'UTSAV20', greeting: '🌸 Subho Sharadiya! Shine bright this Durga Puja with 20% off premium bridal collections! 🌸', particleType: 'marigold', startDate: '2026-10-02', endDate: '2026-10-22', isActive: true },
  { id: 'dussehra', name: 'Dussehra', theme: 'dussehra-festive', coupon: 'VIJAYA10', greeting: '🏹 Celebrate the victory of good over evil! Special 10% discount on all novelty jewellery! 🏹', particleType: 'sparkle', startDate: '2026-10-05', endDate: '2026-10-21', isActive: true },
  { id: 'diwali', name: 'Diwali Spark', theme: 'diwali-spark', coupon: 'SHUBH20', greeting: '🪔 Happy Diwali! Light up your celebrations with 20% off all Kundan and gold-plated sets! 🪔', particleType: 'sparkle', startDate: '2026-10-24', endDate: '2026-11-09', isActive: true },
  { id: 'gujarati-new-year', name: 'Gujarati New Year (Bestu Varas)', theme: 'gujarati-new-year', coupon: 'SALMUBARAK', greeting: '✨ Nutan Varshabh अभिनंदन! Celebrate Bestu Varas with 10% off and free shipping! ✨', particleType: 'marigold', startDate: '2026-10-26', endDate: '2026-11-11', isActive: true },
  { id: 'bhai-dooj', name: 'Bhai Dooj', theme: 'bhai-dooj', coupon: 'BHAGINI15', greeting: '💖 Gift your sister the shine she deserves! Special 15% discount on Bhai Dooj collections! 💖', particleType: 'heart', startDate: '2026-10-26', endDate: '2026-11-11', isActive: true },
  { id: 'christmas', name: 'Christmas Cheer', theme: 'christmas-cheer', coupon: 'SANTA15', greeting: '❄️ Merry Christmas! Spread joy and elegance with 15% off and luxury gift wrapping! ❄️', particleType: 'snowflake', startDate: '2026-12-10', endDate: '2026-12-26', isActive: true }
];


export const StoreProvider = ({ children }) => {
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || (import.meta.env.DEV ? 'http://localhost:5000' : '');
  const API_URL = `${BACKEND_URL}/api`;

  const [products, setProducts] = useState(DEFAULT_PRODUCTS);
  const [orders, setOrders] = useState(DEFAULT_ORDERS);
  const [inquiries, setInquiries] = useState(DEFAULT_INQUIRIES);
  const [blogs] = useState(DEFAULT_BLOGS);
  const [notifications, setNotifications] = useState([]);
  
  // Theme & Festival Switching Logic
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('payal_theme');
    return saved || 'dark';
  });

  const [festivals, setFestivals] = useState([]);
  const [festivalSettings, setFestivalSettings] = useState({ autoEnabled: true, forcedFestival: null });
  const [activeFestival, setActiveFestival] = useState(null);

  const getLocalDateStr = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!festivals.length) return;

    let matched = null;
    if (festivalSettings.forcedFestival) {
      matched = festivals.find(f => f.id === festivalSettings.forcedFestival) || null;
    } else if (festivalSettings.autoEnabled) {
      const todayStr = getLocalDateStr();
      matched = festivals.find(f => f.isActive && todayStr >= f.startDate && todayStr <= f.endDate) || null;
    }

    setActiveFestival(matched);

    if (matched) {
      const dismissed = localStorage.getItem('payal_dismissed_festival');
      if (dismissed !== matched.id) {
        setTheme(matched.theme);
      }
    } else {
      const saved = localStorage.getItem('payal_theme');
      const festivalThemes = festivals.map(f => f.theme);
      if (saved && festivalThemes.includes(saved)) {
        setTheme('dark');
        localStorage.setItem('payal_theme', 'dark');
      } else if (saved) {
        setTheme(saved);
      }
    }
  }, [festivals, festivalSettings]);

  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('payal_theme', newTheme);
    
    if (activeFestival && newTheme !== activeFestival.theme) {
      localStorage.setItem('payal_dismissed_festival', activeFestival.id);
    } else if (activeFestival && newTheme === activeFestival.theme) {
      localStorage.removeItem('payal_dismissed_festival');
    }
  };

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('payal_cart_v1');
    return saved ? JSON.parse(saved) : [];
  });

  // Customer Auth States
  const [customerToken, setCustomerToken] = useState(() => {
    return localStorage.getItem('payal_customer_token') || '';
  });
  const [currentCustomer, setCurrentCustomer] = useState(() => {
    const saved = localStorage.getItem('payal_customer_profile');
    return saved ? JSON.parse(saved) : null;
  });
  const [customerOrders, setCustomerOrders] = useState([]);

  // Admin Auth State
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    return localStorage.getItem('payal_admin_auth') === 'true';
  });

  // Coupons registry
  const coupons = {
    'PAYAL10': 0.10,
    'JEWEL15': 0.15
  };

  const fetchFestivals = useCallback(async () => {
    try {
      const [festRes, settingsRes] = await Promise.all([
        axios.get(`${API_URL}/festivals`),
        axios.get(`${API_URL}/festivals/settings`)
      ]);
      setFestivals(festRes.data);
      setFestivalSettings(settingsRes.data);
    } catch (error) {
      console.warn('Backend server unreachable, running in fallback mode with local festival themes:', error.message);
      setFestivals(LOCAL_FESTIVALS_FALLBACK);
      setFestivalSettings({ autoEnabled: true, forcedFestival: null });
    }
  }, [API_URL]);

  const updateFestivalSettings = async (settingsPayload) => {
    const token = localStorage.getItem('payal_admin_token');
    try {
      const res = await axios.put(`${API_URL}/festivals/settings`, settingsPayload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFestivalSettings(res.data);
      return res.data;
    } catch (error) {
      console.error('Failed to update festival settings:', error);
      throw error;
    }
  };

  const updateFestival = async (id, updatedFields) => {
    const token = localStorage.getItem('payal_admin_token');
    try {
      const res = await axios.put(`${API_URL}/festivals/${id}`, updatedFields, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFestivals(prev => prev.map(f => f.id === id ? res.data : f));
      return res.data;
    } catch (error) {
      console.error('Failed to update festival details:', error);
      throw error;
    }
  };

  // Resolve relative server paths to absolute backend URLs
  const resolveImageUrls = useCallback((productsList) => {
    return productsList.map(p => ({
      ...p,
      images: p.images ? p.images.map(img => {
        if (img && img.startsWith('/uploads/')) {
          return `${BACKEND_URL}${img}`;
        }
        return img;
      }) : []
    }));
  }, [BACKEND_URL]);

  // Fetch Products on Mount
  const fetchProducts = useCallback(async () => {
    try {
      const res = await axios.get(`${API_URL}/products`);
      if (res.data && res.data.length > 0) {
        setProducts(resolveImageUrls(res.data));
      }
    } catch (error) {
      console.warn('Backend server unreachable, running in fallback mode with local jewelry catalog:', error.message);
    }
  }, [API_URL, resolveImageUrls]);

  // Fetch Admin-only Data (Orders, Inquiries)
  const fetchAdminData = useCallback(async () => {
    const token = localStorage.getItem('payal_admin_token');
    if (!token) return;
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const [ordersRes, inquiriesRes] = await Promise.all([
        axios.get(`${API_URL}/orders`, config),
        axios.get(`${API_URL}/inquiries`, config)
      ]);
      setOrders(ordersRes.data);
      setInquiries(inquiriesRes.data);
    } catch (error) {
      console.error('Failed to fetch admin details:', error);
    }
  }, [API_URL]);

  useEffect(() => {
    fetchProducts();
    fetchFestivals();
    const token = localStorage.getItem('payal_admin_token');
    if (token) {
      fetchAdminData();
    }
  }, [fetchProducts, fetchAdminData, fetchFestivals]);

  // Customer Data Fetching & Auth Actions
  const fetchCustomerOrders = useCallback(async () => {
    const token = localStorage.getItem('payal_customer_token');
    if (!token) return;
    try {
      const res = await axios.get(`${API_URL}/customer/orders`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCustomerOrders(res.data);
    } catch (error) {
      console.error('Failed to fetch customer orders:', error);
    }
  }, [API_URL]);

  const customerLogout = useCallback(() => {
    setCustomerToken('');
    setCurrentCustomer(null);
    setCustomerOrders([]);
    localStorage.removeItem('payal_customer_token');
    localStorage.removeItem('payal_customer_profile');
  }, []);

  const fetchCustomerProfile = useCallback(async () => {
    const token = localStorage.getItem('payal_customer_token');
    if (!token) return;
    try {
      const res = await axios.get(`${API_URL}/customer/profile`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCurrentCustomer(res.data);
      localStorage.setItem('payal_customer_profile', JSON.stringify(res.data));
    } catch (error) {
      console.error('Failed to fetch customer profile:', error);
      if (error.response?.status === 401) {
        customerLogout();
      }
    }
  }, [API_URL, customerLogout]);

  const customerLogin = async (email, password) => {
    try {
      const res = await axios.post(`${API_URL}/customer/login`, { email, password });
      setCustomerToken(res.data.token);
      setCurrentCustomer(res.data.customer);
      localStorage.setItem('payal_customer_token', res.data.token);
      localStorage.setItem('payal_customer_profile', JSON.stringify(res.data.customer));
      
      const ordersRes = await axios.get(`${API_URL}/customer/orders`, {
        headers: { Authorization: `Bearer ${res.data.token}` }
      });
      setCustomerOrders(ordersRes.data);
      return res.data.customer;
    } catch (error) {
      console.error('Customer login failed:', error);
      throw error;
    }
  };

  const customerRegister = async (details) => {
    try {
      const res = await axios.post(`${API_URL}/customer/register`, details);
      setCustomerToken(res.data.token);
      setCurrentCustomer(res.data.customer);
      localStorage.setItem('payal_customer_token', res.data.token);
      localStorage.setItem('payal_customer_profile', JSON.stringify(res.data.customer));
      setCustomerOrders([]);
      return res.data.customer;
    } catch (error) {
      console.error('Customer registration failed:', error);
      throw error;
    }
  };

  const customerRegisterAfterCheckout = async (orderId, password) => {
    try {
      const res = await axios.post(`${API_URL}/customer/register-after-checkout`, { orderId, password });
      setCustomerToken(res.data.token);
      setCurrentCustomer(res.data.customer);
      localStorage.setItem('payal_customer_token', res.data.token);
      localStorage.setItem('payal_customer_profile', JSON.stringify(res.data.customer));
      
      const ordersRes = await axios.get(`${API_URL}/customer/orders`, {
        headers: { Authorization: `Bearer ${res.data.token}` }
      });
      setCustomerOrders(ordersRes.data);
      return res.data.customer;
    } catch (error) {
      console.error('Post-checkout registration failed:', error);
      throw error;
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('payal_customer_token');
    if (token) {
      fetchCustomerProfile();
      fetchCustomerOrders();
    }
  }, [fetchCustomerProfile, fetchCustomerOrders]);

  // Persist Cart
  useEffect(() => {
    localStorage.setItem('payal_cart_v1', JSON.stringify(cart));
  }, [cart]);

  // Alert builder for Low Stock on startup
  useEffect(() => {
    if (!products.length) return;
    const lowStockAlerts = products
      .filter(p => p.stock < 5)
      .map(p => ({
        id: `lowstock-${p.id}`,
        type: 'Low Stock',
        message: `Stock warning: ${p.name} is running low (${p.stock} left).`,
        date: new Date().toLocaleDateString(),
        seen: false
      }));

    setNotifications(prev => {
      const filtered = prev.filter(n => !n.id.startsWith('lowstock-'));
      return [...filtered, ...lowStockAlerts];
    });
  }, [products]);

  // Product CRUD
  const addProduct = async (prod) => {
    const token = localStorage.getItem('payal_admin_token');
    try {
      let payload;
      let headers = { Authorization: `Bearer ${token}` };

      if (prod instanceof FormData) {
        payload = prod;
      } else {
        payload = {
          ...prod,
          price: Number(prod.price),
          originalPrice: Number(prod.originalPrice),
          stock: Number(prod.stock)
        };
      }

      const res = await axios.post(`${API_URL}/products`, payload, { headers });
      
      const resolved = resolveImageUrls([res.data])[0];
      setProducts(prev => [resolved, ...prev]);
      addNotification('Product Added', `New product "${res.data.name}" has been registered.`);
      return resolved;
    } catch (error) {
      console.error('Failed to create product:', error);
      throw error;
    }
  };

  const updateProduct = async (id, updatedFields) => {
    const token = localStorage.getItem('payal_admin_token');
    try {
      let payload;
      let headers = { Authorization: `Bearer ${token}` };

      if (updatedFields instanceof FormData) {
        payload = updatedFields;
      } else {
        payload = updatedFields;
      }

      const res = await axios.put(`${API_URL}/products/${id}`, payload, { headers });

      const resolved = resolveImageUrls([res.data])[0];
      setProducts(prev => prev.map(p => p.id === id || p._id === id ? resolved : p));
      return resolved;
    } catch (error) {
      console.error('Failed to update product:', error);
      throw error;
    }
  };

  const deleteProduct = async (id) => {
    const token = localStorage.getItem('payal_admin_token');
    try {
      await axios.delete(`${API_URL}/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(prev => prev.filter(p => p.id !== id && p._id !== id));
      addNotification('Product Deleted', `Product ID ${id} was removed.`);
    } catch (error) {
      console.error('Failed to delete product:', error);
      throw error;
    }
  };

  // Cart Handlers
  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id || item.productId === product._id);
      const prodId = product.id || product._id;
      if (existing) {
        return prev.map(item =>
          item.productId === prodId
            ? { ...item, quantity: Math.min(item.quantity + qty, product.stock) }
            : item
        );
      }
      return [...prev, { productId: prodId, name: product.name, price: product.price, image: product.images[0], quantity: qty, maxStock: product.stock }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const updateCartQuantity = (productId, qty) => {
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        return { ...item, quantity: Math.max(1, Math.min(qty, item.maxStock)) };
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Orders Placement & Management
  const placeOrder = async (customerDetails, items, summaryDetails, paymentDetails) => {
    try {
      const payload = {
        customerId: currentCustomer ? (currentCustomer.id || currentCustomer._id) : null,
        customer: customerDetails,
        items: items.map(item => ({
          productId: item.productId,
          name: item.name,
          price: Number(item.price),
          quantity: Number(item.quantity)
        })),
        summary: summaryDetails,
        paymentMethod: paymentDetails.method,
        paymentGateway: paymentDetails.gateway || 'COD'
      };

      const res = await axios.post(`${API_URL}/orders`, payload);
      
      setProducts(prev => prev.map(p => {
        const pId = p.id || p._id;
        const cartItem = items.find(item => item.productId === pId);
        if (cartItem) {
          return { ...p, stock: Math.max(0, p.stock - cartItem.quantity) };
        }
        return p;
      }));

      setOrders(prev => [res.data, ...prev]);
      addNotification('New Order', `Order ${res.data.id || res.data._id} received from ${customerDetails.name} for ₹${summaryDetails.total.toFixed(2)}.`);
      clearCart();
      
      if (currentCustomer) {
        fetchCustomerOrders();
      }
      
      return res.data.id || res.data._id;
    } catch (error) {
      console.error('Failed to place order:', error);
      throw error;
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    const token = localStorage.getItem('payal_admin_token');
    try {
      const res = await axios.put(`${API_URL}/orders/${orderId}/status`, { orderStatus: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setOrders(prev => prev.map(order => order.id === orderId || order._id === orderId ? res.data : order));
      addNotification('Order Updated', `Order ${orderId} marked as ${newStatus}.`);
    } catch (error) {
      console.error('Failed to update order status:', error);
      throw error;
    }
  };

  // Wholesale Inquiries
  const submitInquiry = async (inquiryForm) => {
    try {
      const res = await axios.post(`${API_URL}/inquiries`, inquiryForm);
      setInquiries(prev => [res.data, ...prev]);
      addNotification('Wholesale Lead', `New bulk inquiry for ${inquiryForm.quantity} units from ${inquiryForm.companyName}.`);
      return res.data;
    } catch (error) {
      console.error('Failed to submit wholesale inquiry:', error);
      throw error;
    }
  };

  const updateInquiryStatus = async (id, newStatus) => {
    const token = localStorage.getItem('payal_admin_token');
    try {
      const res = await axios.put(`${API_URL}/inquiries/${id}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setInquiries(prev => prev.map(inq => inq.id === id || inq._id === id ? res.data : inq));
    } catch (error) {
      console.error('Failed to update inquiry status:', error);
      throw error;
    }
  };

  // Notification engine
  const addNotification = (type, message) => {
    const newNotif = {
      id: `notif-${Date.now()}-${Math.random()}`,
      type,
      message,
      date: new Date().toLocaleDateString(),
      seen: false
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationSeen = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, seen: true } : n));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <StoreContext.Provider value={{
      theme,
      setTheme: changeTheme,
      festivals,
      festivalSettings,
      activeFestival,
      updateFestivalSettings,
      updateFestival,
      fetchFestivals,
      products,
      orders,
      inquiries,
      blogs,
      notifications,
      cart,
      coupons,
      fetchAdminData,
      addProduct,
      updateProduct,
      deleteProduct,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      placeOrder,
      updateOrderStatus,
      submitInquiry,
      updateInquiryStatus,
      addNotification,
      markNotificationSeen,
      clearNotifications,
      // Customer Auth
      customerToken,
      currentCustomer,
      customerOrders,
      customerLogin,
      customerRegister,
      customerRegisterAfterCheckout,
      customerLogout,
      fetchCustomerOrders,
      fetchCustomerProfile,
      // Admin Auth
      isAdminAuthenticated,
      setIsAdminAuthenticated
    }}>
      {children}
    </StoreContext.Provider>
  );
};
