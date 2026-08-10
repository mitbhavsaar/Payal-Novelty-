import React, { useState, useEffect, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import { LayoutDashboard, ShoppingBag, ShoppingCart, Users2, FileSpreadsheet, LogOut, ArrowLeft, Bell, BellOff, X, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminSidebar({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { notifications, clearNotifications, markNotificationSeen, setIsAdminAuthenticated } = useContext(StoreContext);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showNotificationDrawer, setShowNotificationDrawer] = useState(false);

  // Auth Protection Guard
  const isAuthenticated = localStorage.getItem('payal_admin_auth') === 'true';

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return null; // Don't render sidebar if not logged in
  }

  const handleLogout = () => {
    localStorage.removeItem('payal_admin_auth');
    localStorage.removeItem('payal_admin_token');
    setIsAdminAuthenticated(false);
    toast.success('Logged out successfully.');
    navigate('/admin/login');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={18} /> },
    { name: 'Products Management', path: '/admin/products', icon: <ShoppingBag size={18} /> },
    { name: 'Order Management', path: '/admin/orders', icon: <ShoppingCart size={18} /> },
    { name: 'Wholesale Inquiries', path: '/admin/inquiries', icon: <FileSpreadsheet size={18} /> },
    { name: 'Customer Database', path: '/admin/customers', icon: <Users2 size={18} /> },
    { name: 'Festival Settings', path: '/admin/festival-themes', icon: <Sparkles size={18} /> }
  ];

  const unseenNotificationsCount = notifications.filter(n => !n.seen).length;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row text-left font-sans">
      
      {/* 1. ADMIN HEADER (Mobile View only) */}
      <header className="md:hidden bg-slate-900 text-white px-4 py-4 flex justify-between items-center sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-2">
          <span className="bg-primary text-neutral-dark px-2 py-1 rounded-lg font-bold text-xs">PN</span>
          <span className="font-extrabold text-sm uppercase tracking-wide">Payal Novelty Admin</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Notification Bell */}
          <button
            onClick={() => setShowNotificationDrawer(true)}
            className="p-2 hover:bg-slate-800 rounded-lg relative cursor-pointer"
          >
            <Bell size={18} />
            {unseenNotificationsCount > 0 && (
              <span className="absolute top-1 right-1 bg-primary w-2 h-2 rounded-full"></span>
            )}
          </button>

          {/* Menu Toggle */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-semibold cursor-pointer"
          >
            {isMobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {/* 2. SIDEBAR NAVIGATION */}
      <aside className={`w-full md:w-64 bg-slate-900 text-slate-300 flex-shrink-0 flex flex-col justify-between p-6 z-20 transition-all ${
        isMobileOpen ? 'block' : 'hidden md:flex'
      } border-r border-slate-800 md:min-h-screen fixed md:sticky top-0 h-[calc(100vh-60px)] md:h-screen`}>
        
        <div className="space-y-8">
          
          {/* Brand Logo */}
          <div className="hidden md:flex items-center gap-2">
            <span className="bg-primary text-neutral-dark p-2 rounded-xl font-bold text-md tracking-wider">
              PN
            </span>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-white block leading-none">
                PAYAL NOVELTY
              </span>
              <span className="text-[9px] text-primary font-semibold uppercase tracking-widest">
                Admin Center
              </span>
            </div>
          </div>

          {/* Menu Items */}
          <nav className="flex flex-col gap-1.5">
            {menuItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold transition ${
                    active
                      ? 'bg-primary text-neutral-dark shadow-lg shadow-primary/10'
                      : 'hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  {item.icon}
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer shortcuts */}
        <div className="space-y-4 pt-6 border-t border-slate-800">
          
          {/* Notification bell desktop */}
          <button
            onClick={() => setShowNotificationDrawer(true)}
            className="hidden md:flex items-center justify-between w-full px-4 py-2.5 hover:bg-slate-850 hover:text-white rounded-xl text-xs font-semibold relative transition cursor-pointer"
          >
            <span className="flex items-center gap-3">
              <Bell size={18} /> Alerts Feed
            </span>
            {unseenNotificationsCount > 0 ? (
              <span className="bg-primary text-neutral-dark font-bold text-[9px] px-2 py-0.5 rounded-full">
                {unseenNotificationsCount} new
              </span>
            ) : null}
          </button>

          {/* Return to website */}
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-2.5 hover:bg-slate-800/60 hover:text-white rounded-xl text-xs font-semibold"
          >
            <ArrowLeft size={16} /> View Client Site
          </Link>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 hover:bg-rose-950/40 hover:text-rose-400 text-rose-500 rounded-xl text-xs font-semibold transition border border-dashed border-rose-950/20 cursor-pointer"
          >
            <LogOut size={16} /> Secure Logout
          </button>

        </div>

      </aside>

      {/* 3. MAIN WORKPLACE CONTENT AREA */}
      <main className="flex-grow p-4 sm:p-8 overflow-y-auto">
        {children}
      </main>

      {/* 4. NOTIFICATION DRAWER OVERLAY */}
      {showNotificationDrawer && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex justify-end">
          <div className="bg-white border-l border-slate-200 w-full max-w-sm h-full flex flex-col justify-between shadow-2xl p-6">
            
            <div className="space-y-6 flex-grow overflow-y-auto">
              
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-primary" />
                  <span className="font-extrabold text-slate-800 text-base">Alerts Center</span>
                </div>
                <button
                  onClick={() => setShowNotificationDrawer(false)}
                  className="p-1 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              {/* List */}
              <div className="space-y-3">
                {notifications.length > 0 ? (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => markNotificationSeen(notif.id)}
                      className={`p-4 rounded-2xl border text-xs leading-relaxed cursor-pointer transition flex flex-col gap-1 ${
                        notif.seen
                          ? 'bg-slate-50 border-slate-150 text-slate-500'
                          : 'bg-primary/5 border-primary/20 text-slate-700 font-medium hover:bg-primary/10'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className={`font-bold uppercase tracking-wider text-[9px] ${
                          notif.type.includes('Stock') ? 'text-amber-600' :
                          notif.type.includes('Order') ? 'text-primary' : 'text-slate-500'
                        }`}>
                          {notif.type}
                        </span>
                        <span className="text-[8px] text-slate-400 font-semibold">{notif.date}</span>
                      </div>
                      <p>{notif.message}</p>
                    </div>
                  ))
                ) : (
                  <div className="py-12 text-center text-slate-400 space-y-3">
                    <BellOff size={24} className="mx-auto" />
                    <span className="text-xs italic block">No active alert logs</span>
                  </div>
                )}
              </div>
            </div>

            {/* Clear All action */}
            {notifications.length > 0 && (
              <button
                onClick={() => {
                  clearNotifications();
                  toast.success('Notification feed cleared.');
                }}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs transition border border-slate-200 mt-4 cursor-pointer"
              >
                Clear Notification Drawer
              </button>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
