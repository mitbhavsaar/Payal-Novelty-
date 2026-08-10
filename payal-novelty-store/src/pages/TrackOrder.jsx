import React, { useState, useContext, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import { Search, Package, Compass, Truck, CheckCircle, HelpCircle } from 'lucide-react';

import axios from 'axios';

export default function TrackOrder() {
  const [searchParams] = useSearchParams();

  const [orderIdInput, setOrderIdInput] = useState('');
  const [searchedOrder, setSearchedOrder] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';

  const triggerSearch = async (id) => {
    const idToSearch = id.trim().toUpperCase();
    try {
      const res = await axios.get(`${BACKEND_URL}/api/orders/${idToSearch}`);
      setSearchedOrder(res.data);
    } catch (err) {
      setSearchedOrder(null);
    }
    setHasSearched(true);
  };

  // Auto-search if orderId in query parameter (?orderId=LJO-8201)
  useEffect(() => {
    const queryId = searchParams.get('orderId');
    if (queryId) {
      setOrderIdInput(queryId);
      triggerSearch(queryId);
    }
  }, [searchParams]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!orderIdInput) return;
    triggerSearch(orderIdInput);
  };

  // Status mapping
  const statuses = [
    { label: 'Pending', desc: 'Order received & pending verification', icon: <Package size={18} /> },
    { label: 'Processing', desc: 'Stock allocated & packing in warehouse', icon: <Compass size={18} /> },
    { label: 'Shipped', desc: 'Handed over to courier. Tracking ID: LJO-TRK552', icon: <Truck size={18} /> },
    { label: 'Delivered', desc: 'Successfully delivered to customer', icon: <CheckCircle size={18} /> }
  ];

  const getActiveStatusIndex = (status) => {
    if (status === 'Pending') return 0;
    if (status === 'Processing') return 1;
    if (status === 'Shipped') return 2;
    if (status === 'Delivered') return 3;
    return 0;
  };

  const activeIdx = searchedOrder ? getActiveStatusIndex(searchedOrder.orderStatus) : 0;

  return (
    <div className="bg-slate-50 min-h-screen text-left">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        <div className="text-center space-y-4 mb-10">
          <h1 className="text-3xl font-extrabold text-teal-950 m-0">Track Your Order</h1>
          <p className="text-slate-500 text-sm max-w-sm mx-auto">Input your 8-character Payal Novelty Order ID to verify real-time logistics progress.</p>
          
          {/* Search bar */}
          <form onSubmit={handleSearchSubmit} className="flex gap-2 max-w-md mx-auto">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="e.g. PNL-7001"
                value={orderIdInput}
                onChange={(e) => setOrderIdInput(e.target.value)}
                className="w-full pl-10 pr-4 py-3.5 bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-2xl text-xs uppercase shadow-sm font-semibold text-slate-800"
                required
              />
              <Search className="absolute left-3.5 top-4 w-4.5 h-4.5 text-slate-400" />
            </div>
            <button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-6 py-3.5 rounded-2xl shadow transition">
              Track Status
            </button>
          </form>
        </div>

        {/* Search Results */}
        {hasSearched && (
          searchedOrder ? (
            <div className="space-y-8 animate-fade-in">
              
              {/* Stepper Progress Bar */}
              <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-8">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Tracking Order</span>
                    <h2 className="text-lg font-bold text-teal-950 m-0">{searchedOrder.id}</h2>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    searchedOrder.orderStatus === 'Delivered' ? 'bg-emerald-100 text-emerald-700' :
                    searchedOrder.orderStatus === 'Shipped' ? 'bg-indigo-100 text-indigo-700' :
                    searchedOrder.orderStatus === 'Processing' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {searchedOrder.orderStatus}
                  </span>
                </div>

                {/* Stepper Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
                  
                  {/* Stepper Line Background */}
                  <div className="hidden md:block absolute top-7 left-8 right-8 h-0.5 bg-slate-200 z-0"></div>
                  {/* Stepper Line Filled */}
                  <div
                    className="hidden md:block absolute top-7 left-8 h-0.5 bg-teal-600 z-0 transition-all duration-500"
                    style={{ width: `${(activeIdx / (statuses.length - 1)) * 80}%` }}
                  ></div>

                  {statuses.map((step, idx) => {
                    const isCompleted = idx <= activeIdx;
                    const isActive = idx === activeIdx;

                    return (
                      <div key={idx} className="flex md:flex-col items-center md:items-start gap-4 md:gap-2 relative z-10 text-left">
                        {/* Circle */}
                        <div className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition ${
                          isCompleted
                            ? 'bg-teal-600 border-teal-600 text-white shadow-md shadow-teal-600/10'
                            : 'bg-white border-slate-200 text-slate-400'
                        } ${isActive ? 'ring-4 ring-teal-600/10' : ''}`}>
                          {step.icon}
                        </div>

                        {/* Labels */}
                        <div className="space-y-1">
                          <span className={`font-extrabold text-sm block ${isCompleted ? 'text-teal-950' : 'text-slate-400'}`}>
                            {step.label}
                          </span>
                          <span className="text-[10px] text-slate-400 leading-snug block">
                            {step.desc}
                          </span>
                        </div>
                      </div>
                    );
                  })}

                </div>

              </div>

              {/* Order Specifics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Items */}
                <div className="md:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4 text-xs sm:text-sm">
                  <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3 m-0">Itemized Breakdown</h3>
                  
                  <div className="space-y-3">
                    {searchedOrder.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center">
                        <div className="font-semibold text-slate-700">
                          {item.name} <span className="text-[11px] text-slate-400 font-bold">x {item.quantity}</span>
                        </div>
                        <span className="font-extrabold text-slate-900">₹{item.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-slate-100 pt-4 space-y-2 text-xs text-slate-500">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>₹{searchedOrder.summary.subtotal}</span>
                    </div>
                    {searchedOrder.summary.discount > 0 && (
                      <div className="flex justify-between text-teal-600 font-semibold">
                        <span>Discount Coupon</span>
                        <span>- ₹{searchedOrder.summary.discount}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span>{searchedOrder.summary.delivery === 0 ? 'FREE' : `₹${searchedOrder.summary.delivery}`}</span>
                    </div>
                    <div className="flex justify-between items-baseline pt-2 border-t border-slate-100 text-sm font-bold text-slate-800">
                      <span>Total Price Paid</span>
                      <span className="text-lg font-black text-teal-950">₹{searchedOrder.summary.total}</span>
                    </div>
                  </div>
                </div>

                {/* Delivery details */}
                <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4 text-xs">
                  <h3 className="text-base font-bold text-slate-800 border-b border-slate-100 pb-3 m-0">Delivery Details</h3>
                  
                  <div className="space-y-3">
                    <div className="space-y-0.5">
                      <span className="text-slate-400 font-bold uppercase tracking-wider block">Recipient</span>
                      <span className="font-semibold text-slate-700">{searchedOrder.customer.name}</span>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-slate-400 font-bold uppercase tracking-wider block">Mobile Number</span>
                      <span className="font-semibold text-slate-700">{searchedOrder.customer.mobile}</span>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-slate-400 font-bold uppercase tracking-wider block">Shipping Address</span>
                      <span className="font-semibold text-slate-700 leading-relaxed block">
                        {searchedOrder.customer.address}, {searchedOrder.customer.city}, {searchedOrder.customer.state} - {searchedOrder.customer.zip}
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-slate-400 font-bold uppercase tracking-wider block">Payment Details</span>
                      <span className="font-semibold text-slate-700 block">
                        {searchedOrder.paymentMethod} • {searchedOrder.paymentStatus}
                      </span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-3xl p-16 text-center space-y-4">
              <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto">
                <HelpCircle size={32} />
              </div>
              <h3 className="text-xl font-bold text-teal-950 m-0">Order ID Not Found</h3>
              <p className="text-slate-500 text-sm max-w-sm mx-auto">
                We couldn't locate any order matching the ID "{orderIdInput.toUpperCase()}". Please verify the code on your invoice and try again.
              </p>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-left max-w-sm mx-auto">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Demo Order Codes to try:</span>
                <div className="flex gap-2 text-xs font-bold text-teal-600">
                  <span onClick={() => { setOrderIdInput('PNL-7001'); triggerSearch('PNL-7001'); }} className="cursor-pointer hover:underline">PNL-7001</span>
                </div>
              </div>
            </div>
          )
        )}

      </div>
    </div>
  );
}
