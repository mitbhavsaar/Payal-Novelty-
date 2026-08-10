import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import logoImg from '../assets/logo2.png';

export default function Footer() {
  const [email, setEmail] = useState('');
  const location = useLocation();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success('Thank you for subscribing to our luxury jewellery newsletter!');
    setEmail('');
  };

  // Hide footer on admin pages
  const isAdminPage = location.pathname.startsWith('/admin');
  if (isAdminPage) {
    return null;
  }

  return (
    <footer className="bg-neutral-dark text-accent border-t border-theme-border transition-colors duration-300">
      {/* Top Banner section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Brand Summary */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoImg} alt="Payal Novelty Logo" className="h-12 w-12 object-contain rounded-full border border-primary/30 shadow-md bg-stone-900/40 p-0.5" />
            <div>
              <span className="font-serif font-extrabold text-xl tracking-tight text-primary block leading-none">
                PAYAL NOVELTY
              </span>
              <span className="text-[9px] text-primary/80 font-bold uppercase tracking-widest block mt-1">
                Luxury Jewellery
              </span>
            </div>
          </Link>
          <p className="text-sm text-accent/70 leading-relaxed">
            Payal Novelty is a premium imitation jewellery boutique located in Gujarat, offering AAA-grade American Diamond choker sets, hand-painted Kundan sets, classic silver anklets, and heritage bridal collections.
          </p>
          {/* Social Links */}
          <div className="flex gap-4 pt-2">
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 bg-theme-border/50 hover:bg-primary hover:text-neutral-dark rounded-lg transition" aria-label="Instagram">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 bg-theme-border/50 hover:bg-primary hover:text-neutral-dark rounded-lg transition" aria-label="Facebook">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-primary font-serif font-semibold text-md mb-4 tracking-wide">Quick Links</h3>
          <ul className="space-y-2 text-sm text-accent/80">
            <li>
              <Link to="/" className="hover:text-primary transition">Home</Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-primary transition">Collections</Link>
            </li>
            <li>
              <Link to="/wholesale" className="hover:text-primary transition">Bulk / Wholesale Inquiry</Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-primary transition">Jewellery Care Guide</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-primary transition">Our Story</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary transition">Contact Store</Link>
            </li>
          </ul>
        </div>

        {/* Customer Support policies */}
        <div>
          <h3 className="text-primary font-serif font-semibold text-md mb-4 tracking-wide">Customer Support</h3>
          <ul className="space-y-2 text-sm text-accent/80">
            <li>
              <Link to="/shipping-policy" className="hover:text-primary transition">Shipping Policy</Link>
            </li>
            <li>
              <Link to="/refund-policy" className="hover:text-primary transition">Return & Refund Policy</Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="hover:text-primary transition">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/terms-conditions" className="hover:text-primary transition">Terms & Conditions</Link>
            </li>
            <li>
              <Link to="/track" className="text-primary hover:underline flex items-center gap-1">
                Track Your Order <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter & Contact */}
        <div className="space-y-4">
          <h3 className="text-primary font-serif font-semibold text-md tracking-wide">Newsletter Subscription</h3>
          <p className="text-xs text-accent/70">Subscribe to receive exclusive launches, traditional design guides, and festive discount updates.</p>
          <form onSubmit={handleSubscribe} className="flex gap-2">
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-theme-border/20 border border-theme-border text-accent px-3 py-2 text-xs rounded-xl focus:outline-none focus:border-primary flex-grow"
              required
            />
            <button type="submit" className="bg-primary hover:bg-primary/95 text-neutral-dark px-3 py-2 text-xs font-semibold rounded-xl transition">
              Join
            </button>
          </form>

          <div className="pt-2 border-t border-theme-border space-y-2 text-xs text-accent/75">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-primary flex-shrink-0" />
              <span>+91 98251 23456</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-primary flex-shrink-0" />
              <span>info@payalnovelty.com</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0 mt-0.5" />
              <span>Main Bazar, Chanasma, Dist. Patan, Gujarat - 384220</span>
            </div>
          </div>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="bg-black/55 py-6 text-center text-xs text-accent/50 border-t border-theme-border">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <span>&copy; {new Date().getFullYear()} Payal Novelty. All Rights Reserved. Luxury Jewellery Boutique.</span>
          <div className="flex gap-4">
            <span className="hover:underline cursor-pointer">Sitemap</span>
            <span className="hover:underline cursor-pointer">100% Secure Checkout</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
