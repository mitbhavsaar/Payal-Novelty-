import React, { useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import { LogOut, Package, MapPin, User, Compass, Calendar, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CustomerDashboard() {
  const { currentCustomer, customerOrders, customerLogout, fetchCustomerProfile, fetchCustomerOrders } = useContext(StoreContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('payal_customer_token')) {
      navigate('/login?redirect=/customer/dashboard');
    } else {
      fetchCustomerProfile();
      fetchCustomerOrders();
    }
  }, [navigate]);

  const handleLogout = () => {
    customerLogout();
    toast.success('Logged out successfully.');
    navigate('/');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return 'bg-amber-50 text-amber-600 border border-amber-200';
      case 'Processing': return 'bg-blue-50 text-blue-600 border border-blue-200';
      case 'Shipped': return 'bg-purple-50 text-purple-600 border border-purple-200';
      case 'Delivered': return 'bg-emerald-50 text-emerald-600 border border-emerald-200';
      case 'Cancelled': return 'bg-rose-50 text-rose-600 border border-rose-200';
      default: return 'bg-slate-50 text-slate-600 border border-slate-200';
    }
  };

  if (!currentCustomer) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-slate-500 text-sm font-semibold animate-pulse">Loading dashboard profile...</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen text-left font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Navigation Breadcrumb */}
        <div className="text-xs text-slate-500 font-semibold mb-6 flex gap-2">
          <Link to="/" className="hover:text-teal-600 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-800">My Account</span>
        </div>

        {/* Dashboard Header Banner */}
        <div className="bg-gradient-to-r from-teal-950 to-teal-800 text-white rounded-3xl p-6 sm:p-10 mb-8 shadow-lg flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1 bg-teal-700/40 text-teal-300 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider">
              <Compass size={12} /> Customer Account
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white m-0">Hello, {currentCustomer.name}!</h1>
            <p className="text-teal-100/80 text-xs sm:text-sm font-medium">Manage your active orders, check deliveries, and edit shipping addresses.</p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 self-start md:self-center px-5 py-3 bg-teal-800 hover:bg-rose-700 text-white font-bold rounded-2xl text-xs uppercase tracking-wider transition shadow-md whitespace-nowrap"
          >
            <LogOut size={14} /> Log Out Account
          </button>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Profile & Saved Addresses Panel */}
          <div className="space-y-6">
            
            {/* Profile Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-3 m-0 flex items-center gap-1.5">
                <User size={16} className="text-teal-600" /> Account Profile
              </h2>
              <div className="space-y-3 text-xs">
                <div>
                  <span className="block text-slate-400 font-semibold mb-0.5">Full Name</span>
                  <span className="font-bold text-slate-800 text-sm">{currentCustomer.name}</span>
                </div>
                <div>
                  <span className="block text-slate-400 font-semibold mb-0.5">Email Address</span>
                  <span className="font-bold text-slate-800">{currentCustomer.email}</span>
                </div>
                <div>
                  <span className="block text-slate-400 font-semibold mb-0.5">Mobile Number</span>
                  <span className="font-bold text-slate-800">{currentCustomer.mobile || 'Not provided'}</span>
                </div>
              </div>
            </div>

            {/* Saved Addresses Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider border-b border-slate-100 pb-3 m-0 flex items-center gap-1.5">
                <MapPin size={16} className="text-teal-600" /> Default Shipping Address
              </h2>
              {currentCustomer.savedAddresses && currentCustomer.savedAddresses.length > 0 ? (
                currentCustomer.savedAddresses.map((addr, idx) => (
                  <div key={idx} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs space-y-1 text-slate-600">
                    <p className="font-bold text-slate-800">Address Location {idx + 1}:</p>
                    <p>{addr.address}</p>
                    <p>{addr.city}, {addr.state} - {addr.zip}</p>
                  </div>
                ))
              ) : (
                <p className="text-slate-400 text-xs italic m-0">No shipping address saved yet.</p>
              )}
            </div>

          </div>

          {/* Orders History Panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
              
              <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-4 m-0 flex items-center gap-2">
                <Package size={20} className="text-teal-600" /> Order Tracking & History
              </h2>

              {customerOrders.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-slate-200">
                    <Package size={28} />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-slate-800 text-sm">No Orders Placed Yet</p>
                    <p className="text-slate-400 text-xs">Once you purchase from the catalog, your order list will populate here.</p>
                  </div>
                  <Link
                    to="/products"
                    className="inline-flex items-center gap-1.5 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl text-xs uppercase tracking-wider transition shadow-md"
                  >
                    Start Shopping <ArrowRight size={12} />
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {customerOrders.map((order) => (
                    <div
                      key={order.id}
                      className="border border-slate-200 hover:border-teal-600 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
                    >
                      {/* Top Header Row */}
                      <div className="bg-slate-50/50 p-4 border-b border-slate-200 flex flex-wrap justify-between items-center gap-3">
                        <div className="space-y-0.5 text-xs text-left">
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Order ID</span>
                          <p className="font-extrabold text-teal-950 text-sm sm:text-base">{order.id}</p>
                        </div>

                        <div className="flex items-center gap-3">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${getStatusColor(order.orderStatus)}`}>
                            {order.orderStatus}
                          </span>
                          <Link
                            to={`/track?orderId=${order.id}`}
                            className="text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline transition"
                          >
                            Live Tracking
                          </Link>
                        </div>
                      </div>

                      {/* Detail Section */}
                      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5 text-slate-400 font-semibold mb-1">
                            <Calendar size={12} /> Order Placed On: <span className="text-slate-700 font-bold ml-0.5">{order.date}</span>
                          </div>
                          
                          <div className="space-y-1">
                            <p className="font-bold text-slate-800">Items Ordered:</p>
                            <ul className="list-none p-0 m-0 space-y-1 text-slate-500 font-medium">
                              {order.items.map((item, index) => (
                                <li key={index} className="flex justify-between">
                                  <span>{item.name} <span className="text-slate-400 font-bold">x{item.quantity}</span></span>
                                  <span className="font-bold text-slate-700">₹{(item.price * item.quantity).toFixed(2)}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* Summary Block */}
                        <div className="md:border-l border-slate-100 md:pl-4 flex flex-col justify-between text-right">
                          <div className="space-y-1">
                            <div className="flex justify-between text-slate-500">
                              <span>Subtotal</span>
                              <span>₹{order.summary.subtotal.toFixed(2)}</span>
                            </div>
                            {order.summary.discount > 0 && (
                              <div className="flex justify-between text-emerald-600">
                                <span>Discount</span>
                                <span>-₹{order.summary.discount.toFixed(2)}</span>
                              </div>
                            )}
                            <div className="flex justify-between text-slate-500">
                              <span>Delivery</span>
                              <span>{order.summary.delivery > 0 ? `₹${order.summary.delivery.toFixed(2)}` : 'FREE'}</span>
                            </div>
                          </div>

                          <div className="flex justify-between items-center border-t border-slate-100 pt-2 mt-2 font-bold text-slate-800">
                            <span className="text-[10px] text-slate-400 uppercase tracking-widest">Total Value</span>
                            <span className="text-sm font-black text-teal-950">₹{order.summary.total.toFixed(2)}</span>
                          </div>
                        </div>

                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
