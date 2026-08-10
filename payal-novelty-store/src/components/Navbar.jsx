import React, { useState, useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import { ShoppingCart, Menu, X, Settings, Heart, Sparkles, MessageCircle, Sun, Moon } from 'lucide-react';
import logoImg from '../assets/logo2.png';

export default function Navbar() {
  const { cart, currentCustomer, isAdminAuthenticated, theme, setTheme } = useContext(StoreContext);
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collections', path: '/products' },
    { name: 'Wholesale', path: '/wholesale' },
    { name: 'Care', path: '/blog' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Track', path: '/track' },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  // Hide customer navbar if we are on the admin pages
  const isAdminPage = location.pathname.startsWith('/admin');

  if (isAdminPage) {
    return null; // The admin panel will render its own sidebar/navbar
  }

  const handleWhatsAppChat = () => {
    window.open('https://wa.me/919825123456?text=Hi%20Payal%20Novelty%2C%20I%20am%20interested%20in%20your%20jewellery%20collection.', '_blank');
  };

  return (
    <nav className="bg-theme-card border-b border-theme-border sticky top-0 z-50 transition-colors duration-300">
      {/* Top Banner */}
      <div className="bg-neutral-dark text-primary text-[11px] sm:text-xs py-2.5 px-4 text-center font-medium tracking-wider border-b border-theme-border flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 animate-pulse text-primary" />
        <span>Luxury Imitation Jewellery Store — Main Bazar, Chanasma, Dist. Patan, Gujarat</span>
        <span className="hidden md:inline">| WhatsApp Support: +91 98251 23456</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <img 
                src={logoImg} 
                alt="Payal Novelty Logo" 
                className="h-12 w-12 object-contain rounded-full border border-primary/30 shadow-md bg-stone-900/40 p-0.5 group-hover:scale-105 transition-transform duration-300" 
              />
              <div className="flex flex-col text-left">
                <span className="font-serif font-extrabold text-lg sm:text-xl md:text-2xl tracking-[0.12em] text-primary block leading-none transition-colors group-hover:text-primary/90">
                  PAYAL NOVELTY
                </span>
                <span className="text-[8px] sm:text-[9px] text-primary/70 font-semibold uppercase tracking-[0.25em] block mt-1.5 leading-none">
                  Luxury Jewellery Store
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navlinks */}
          <div className="hidden lg:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold transition-all duration-200 py-1 hover:text-primary ${
                  isActive(link.path)
                    ? 'text-primary border-b-2 border-primary'
                    : 'text-theme-text/80'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Icons/Action buttons */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Light / Dark Mode Toggle */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2.5 bg-neutral-dark/10 hover:bg-neutral-dark/20 text-theme-text rounded-full transition cursor-pointer shadow-sm border border-theme-border flex items-center justify-center"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? (
                <Moon className="w-5 h-5 text-primary" />
              ) : (
                <Sun className="w-5 h-5 text-primary" />
              )}
            </button>

            {/* WhatsApp Chat button */}
            <button
              onClick={handleWhatsAppChat}
              className="p-2.5 bg-green-600/10 hover:bg-green-600/20 text-green-600 rounded-full transition cursor-pointer"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </button>

            {/* Shopping Cart */}
            <Link to="/cart" className="relative p-2.5 bg-neutral-dark/10 hover:bg-primary/20 text-theme-text hover:text-primary rounded-full transition-all duration-300">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-primary text-neutral-dark font-extrabold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-theme-card animate-pulse">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Customer Portal Shortcut */}
            {currentCustomer ? (
              <Link
                to="/customer/dashboard"
                className="flex items-center gap-1.5 px-4 py-2 border border-theme-border hover:border-primary text-theme-text hover:text-primary rounded-full text-xs font-semibold shadow-sm transition bg-primary/10"
              >
                <Heart className="w-4 h-4 text-primary" />
                My Account
              </Link>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1.5 px-4 py-2 border border-theme-border hover:border-primary text-theme-text hover:text-primary rounded-full text-xs font-semibold shadow-sm transition"
              >
                Sign In
              </Link>
            )}

            {/* Admin Panel Portal Shortcut */}
            {isAdminAuthenticated && (
              <Link
                to="/admin"
                className="flex items-center gap-1.5 px-3 py-1.5 border border-primary bg-primary/10 text-primary rounded-full text-[10px] font-semibold transition hover:bg-primary/25"
              >
                <Settings className="w-3.5 h-3.5 text-primary" />
                Admin
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden gap-3">
            
            {/* Theme switcher for mobile */}
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 bg-neutral-dark/10 text-theme-text rounded-full cursor-pointer flex items-center justify-center"
              title="Toggle Theme"
            >
              {theme === 'dark' ? (
                <Moon className="w-5 h-5 text-primary" />
              ) : (
                <Sun className="w-5 h-5 text-primary" />
              )}
            </button>

            <Link to="/cart" className="relative p-2 bg-neutral-dark/10 text-theme-text rounded-full">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-neutral-dark font-extrabold text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-theme-text/80 hover:text-primary transition cursor-pointer"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-theme-card border-t border-theme-border px-4 pt-2 pb-6 space-y-2 shadow-inner">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2.5 rounded-xl text-base font-semibold transition ${
                isActive(link.path)
                  ? 'bg-primary/10 text-primary'
                  : 'text-theme-text/85 hover:bg-neutral-dark/10 hover:text-primary'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-theme-border flex flex-col gap-2">
            <button
              onClick={handleWhatsAppChat}
              className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-green-600/10 hover:bg-green-600/25 border border-green-600/20 text-green-500 font-semibold rounded-xl text-sm transition cursor-pointer"
            >
              <MessageCircle className="w-4.5 h-4.5" />
              Chat on WhatsApp
            </button>
            {currentCustomer ? (
              <Link
                to="/customer/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary font-semibold rounded-xl text-sm transition"
              >
                <Heart className="w-4 h-4 text-primary" />
                My Account
              </Link>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-neutral-dark/10 hover:bg-neutral-dark/20 border border-theme-border text-theme-text font-semibold rounded-xl text-sm transition"
              >
                Sign In
              </Link>
            )}
            {isAdminAuthenticated && (
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-primary/10 hover:bg-primary/20 border border-primary/30 text-primary font-semibold rounded-xl text-sm transition"
              >
                <Settings className="w-4 h-4 text-primary" />
                Admin Dashboard
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
