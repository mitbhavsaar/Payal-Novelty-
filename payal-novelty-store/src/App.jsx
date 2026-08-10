import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Toaster } from 'react-hot-toast';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';

// Global Effects
import FestivalEffects from './components/FestivalEffects';

// Customer Portal Pages (Lazily Loaded)
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Catalog = lazy(() => import('./pages/Catalog'));
const ProductDetail = lazy(() => import('./pages/ProductDetail'));
const Cart = lazy(() => import('./pages/Cart'));
const Checkout = lazy(() => import('./pages/Checkout'));
const Wholesale = lazy(() => import('./pages/Wholesale'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Contact = lazy(() => import('./pages/Contact'));
const TrackOrder = lazy(() => import('./pages/TrackOrder'));
const Policies = lazy(() => import('./pages/Policies'));

// Customer Auth Pages (Lazily Loaded)
const CustomerLogin = lazy(() => import('./pages/customer/CustomerLogin'));
const CustomerDashboard = lazy(() => import('./pages/customer/CustomerDashboard'));

// Admin Portal Pages (Lazily Loaded)
const AdminLogin = lazy(() => import('./pages/admin/AdminLogin'));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard'));
const AdminProducts = lazy(() => import('./pages/admin/AdminProducts'));
const AdminOrders = lazy(() => import('./pages/admin/AdminOrders'));
const AdminInquiries = lazy(() => import('./pages/admin/AdminInquiries'));
const AdminCustomers = lazy(() => import('./pages/admin/AdminCustomers'));
const AdminFestivalThemes = lazy(() => import('./pages/admin/AdminFestivalThemes'));

export default function App() {
  return (
    <StoreProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-slate-50">
          
          {/* Global Toast Alerts container */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                background: '#0f172a',
                color: '#fff',
                fontSize: '12px',
                fontWeight: 'bold',
                borderRadius: '16px',
                padding: '12px 24px',
              },
              success: {
                iconTheme: {
                  primary: '#10b981',
                  secondary: '#fff',
                },
              },
              error: {
                iconTheme: {
                  primary: '#f43f5e',
                  secondary: '#fff',
                },
              },
            }}
          />

          {/* Navigation bar (automatically hidden on admin views) */}
          <Navbar />

          {/* Festival overlay animations and coupon greeting banner */}
          <FestivalEffects />

          {/* Route views container with Chunk-Splitting Suspense Fallback */}
          <main className="flex-grow">
            <Suspense fallback={<Loader />}>
              <Routes>
                
                {/* Customer Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/products" element={<Catalog />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/wholesale" element={<Wholesale />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:id" element={<BlogPost />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/track" element={<TrackOrder />} />
                <Route path="/policies" element={<Policies />} />
                <Route path="/shipping-policy" element={<Policies />} />
                <Route path="/refund-policy" element={<Policies />} />
                <Route path="/privacy-policy" element={<Policies />} />
                <Route path="/terms-conditions" element={<Policies />} />

                {/* Customer Portal Routes */}
                <Route path="/login" element={<CustomerLogin />} />
                <Route path="/customer/dashboard" element={<CustomerDashboard />} />

                {/* Admin Portal Routes */}
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/products" element={<AdminProducts />} />
                <Route path="/admin/orders" element={<AdminOrders />} />
                <Route path="/admin/inquiries" element={<AdminInquiries />} />
                <Route path="/admin/customers" element={<AdminCustomers />} />
                <Route path="/admin/festival-themes" element={<AdminFestivalThemes />} />

                {/* Catch-all fallback redirect */}
                <Route path="*" element={<Navigate to="/" replace />} />

              </Routes>
            </Suspense>
          </main>

          {/* Footer quicklinks (automatically hidden on admin views) */}
          <Footer />

        </div>
      </Router>
    </StoreProvider>
  );
}
