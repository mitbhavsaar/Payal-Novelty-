import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import { CreditCard, Truck, ShieldCheck, CheckCircle2, ChevronRight, X, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Checkout() {
  const { cart, placeOrder, currentCustomer, customerRegisterAfterCheckout } = useContext(StoreContext);
  const navigate = useNavigate();

  // Stable transaction ID for Razorpay simulation to preserve purity
  const [transactionId] = useState(() => `TXN-${Date.now().toString().slice(-6)}`);

  // Completed Order State
  const [completedOrderId, setCompletedOrderId] = useState(null);

  // Post-checkout password states
  const [regPassword, setRegPassword] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);

  // Redirect if cart empty (and no completed order to show)
  useEffect(() => {
    if (cart.length === 0 && !completedOrderId) {
      navigate('/cart');
    }
  }, [cart, completedOrderId]);

  // Form Fields
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    address: '',
    city: '',
    state: '',
    zip: ''
  });

  // Auto pre-fill if customer is logged in
  useEffect(() => {
    if (currentCustomer) {
      const savedAddr = currentCustomer.savedAddresses && currentCustomer.savedAddresses.length > 0
        ? currentCustomer.savedAddresses[0]
        : { address: '', city: '', state: '', zip: '' };

      setFormData({
        name: currentCustomer.name || '',
        email: currentCustomer.email || '',
        mobile: currentCustomer.mobile || '',
        address: savedAddr.address || '',
        city: savedAddr.city || '',
        state: savedAddr.state || '',
        zip: savedAddr.zip || ''
      });
    }
  }, [currentCustomer]);

  const [paymentMethod, setPaymentMethod] = useState('COD'); // COD or Online
  const [selectedOnlineMethod, setSelectedOnlineMethod] = useState('upi'); // upi, card, phonepe, gpay
  const [showRazorpayModal, setShowRazorpayModal] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);

  // Retrieve pricing from sessionStorage
  const [summary, setSummary] = useState({
    subtotal: 0,
    discountCode: '',
    discountRate: 0,
    discountAmount: 0,
    deliveryCharge: 0,
    total: 0
  });

  useEffect(() => {
    const savedCheckout = sessionStorage.getItem('payal_checkout_discount');
    if (savedCheckout) {
      const parsed = JSON.parse(savedCheckout);
      setSummary({
        subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        discountCode: parsed.couponCode || '',
        discountRate: parsed.discountRate || 0,
        discountAmount: parsed.discountAmount || 0,
        deliveryCharge: parsed.deliveryCharge || 0,
        total: parsed.total || 0
      });
    } else {
      // Calculate basic if not stored
      const sub = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
      const delivery = sub >= 499 || sub === 0 ? 0 : 50;
      setSummary({
        subtotal: sub,
        discountCode: '',
        discountRate: 0,
        discountAmount: 0,
        deliveryCharge: delivery,
        total: sub + delivery
      });
    }
  }, [cart]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic Validation
    if (!formData.name || !formData.email || !formData.mobile || !formData.address || !formData.city || !formData.state || !formData.zip) {
      toast.error('Please fill in all shipping details!');
      return;
    }

    if (paymentMethod === 'Online') {
      setShowRazorpayModal(true);
    } else {
      // Process COD immediately
      const summaryDetails = {
        subtotal: summary.subtotal,
        discount: summary.discountAmount,
        delivery: summary.deliveryCharge,
        total: summary.total
      };
      const paymentDetails = {
        method: 'COD',
        gateway: 'Cash on Delivery'
      };
      try {
        const orderId = await placeOrder(formData, cart, summaryDetails, paymentDetails);
        setCompletedOrderId(orderId);
        sessionStorage.removeItem('payal_checkout_discount');
        toast.success('Order placed successfully (COD)!');
      } catch (err) {
        toast.error('Failed to place order. Please try again.');
      }
    }
  };

  // Complete Online Payment Simulation
  const handleSimulatePayment = () => {
    setPaymentProcessing(true);
    setTimeout(async () => {
      try {
        const summaryDetails = {
          subtotal: summary.subtotal,
          discount: summary.discountAmount,
          delivery: summary.deliveryCharge,
          total: summary.total
        };
        
        const gatewayName = selectedOnlineMethod === 'upi' ? 'UPI' : 
                            selectedOnlineMethod === 'phonepe' ? 'PhonePe' : 
                            selectedOnlineMethod === 'gpay' ? 'Google Pay' : 'Cards';

        const paymentDetails = {
          method: 'Online',
          gateway: `Razorpay (${gatewayName})`
        };

        const orderId = await placeOrder(formData, cart, summaryDetails, paymentDetails);
        setCompletedOrderId(orderId);
        sessionStorage.removeItem('payal_checkout_discount');
        toast.success('Online Payment Success! Order confirmed.');
      } catch (err) {
        toast.error('Failed to place order. Please try again.');
      } finally {
        setPaymentProcessing(false);
        setShowRazorpayModal(false);
      }
    }, 2000);
  };

  // If order was successfully completed, show confirmation panel
  if (completedOrderId) {
    const handleRegisterAfterCheckout = async (e) => {
      e.preventDefault();
      if (!regPassword || regPassword.length < 6) {
        toast.error('Password must be at least 6 characters long.');
        return;
      }
      setRegisterLoading(true);
      try {
        await customerRegisterAfterCheckout(completedOrderId, regPassword);
        setIsRegistered(true);
        toast.success('Account created successfully! Welcome to Payal Novelty.');
      } catch (err) {
        toast.error(err.response?.data?.message || 'Failed to create account.');
      } finally {
        setRegisterLoading(false);
      }
    };

    return (
      <div className="bg-slate-50 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 text-left">
        <div className="bg-white border border-slate-200 p-8 sm:p-12 rounded-3xl max-w-xl w-full shadow-lg space-y-6 text-center">
          
          <div className="w-20 h-20 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto border-4 border-white shadow-xl shadow-teal-100">
            <CheckCircle2 size={44} />
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase font-extrabold tracking-widest text-teal-600">Order Confirmed!</span>
            <h2 className="text-3xl font-extrabold text-teal-950 m-0">Thank You For Your Purchase</h2>
            <p className="text-slate-500 text-sm">Your order is being processed and will be shipped within 24 hours.</p>
          </div>

          {/* Details Card */}
          <div className="p-6 bg-slate-50 border border-slate-200 rounded-2xl text-left space-y-4">
            <div className="flex justify-between items-center border-b border-slate-200 pb-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Order ID</span>
              <span className="font-extrabold text-teal-600 text-sm sm:text-base">{completedOrderId}</span>
            </div>
            
            <div className="space-y-1 text-xs text-slate-600">
              <p className="font-bold text-slate-800">Delivery Address:</p>
              <p>{formData.name}</p>
              <p>{formData.address}, {formData.city}, {formData.state} - {formData.zip}</p>
              <p>Contact: {formData.mobile}</p>
            </div>

            <div className="flex justify-between items-center border-t border-slate-200 pt-3 text-xs">
              <span className="font-semibold text-slate-500">Payment Method</span>
              <span className="font-bold text-slate-800">{paymentMethod === 'COD' ? 'Cash on Delivery' : 'Online Payment'}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-slate-800">Total Paid / Due</span>
              <span className="font-black text-teal-950 text-base">₹{summary.total.toFixed(2)}</span>
            </div>
          </div>

          {/* Hybrid Registration Box */}
          {!currentCustomer && (
            <div className="p-6 border border-teal-200 bg-teal-50/50 rounded-2xl text-left space-y-4">
              <h3 className="font-extrabold text-sm text-teal-950 m-0 flex items-center gap-1.5">
                ✨ Save your details for next time?
              </h3>
              <p className="text-slate-500 text-xs leading-relaxed m-0">
                Set a password below to register an account. We will securely save your address and order history so you can track it easily.
              </p>
              
              {isRegistered ? (
                <div className="bg-teal-100 text-teal-800 p-3 rounded-xl text-xs font-bold text-center">
                  ✓ Account created successfully! You are now logged in.
                </div>
              ) : (
                <form onSubmit={handleRegisterAfterCheckout} className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Choose a password (min 6 chars)"
                    className="flex-grow px-4 py-2.5 bg-white border border-teal-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                    required
                  />
                  <button
                    type="submit"
                    disabled={registerLoading}
                    className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs transition disabled:opacity-50 whitespace-nowrap"
                  >
                    {registerLoading ? 'Saving...' : 'Create Account'}
                  </button>
                </form>
              )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              to={`/track?orderId=${completedOrderId}`}
              className="flex-grow text-center py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl text-xs sm:text-sm transition shadow-lg"
            >
              Track Order Status
            </Link>
            <Link
              to="/products"
              className="flex-grow text-center py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl text-xs sm:text-sm transition border border-slate-200"
            >
              Continue Shopping
            </Link>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Navigation Breadcrumb */}
        <div className="text-xs text-slate-500 font-semibold mb-6 flex gap-2">
          <Link to="/" className="hover:text-teal-600 transition">Home</Link>
          <span>/</span>
          <Link to="/cart" className="hover:text-teal-600 transition">Cart</Link>
          <span>/</span>
          <span className="text-slate-800">Checkout</span>
        </div>

        <h1 className="text-3xl font-extrabold text-teal-950 mb-8 m-0">Secure Checkout</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Shipping fields */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Address Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3 m-0">Shipping & Billing Address</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="space-y-1.5 col-span-2 sm:col-span-1">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter full name"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                    required
                  />
                </div>

                <div className="space-y-1.5 col-span-2 sm:col-span-1">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Mobile Number</label>
                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    placeholder="10-digit mobile number"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                    required
                  />
                </div>

                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@gmail.com"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                    required
                  />
                </div>

                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Shipping Address</label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Flat, House no., Building, Street address"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="City Name"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">State</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    placeholder="State Name"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">ZIP Code / Pin Code</label>
                  <input
                    type="text"
                    name="zip"
                    value={formData.zip}
                    onChange={handleInputChange}
                    placeholder="6-digit PIN code"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
                    required
                  />
                </div>

              </div>
            </div>

            {/* Payment Method Selector Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
              <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-3 m-0">Select Payment Method</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Cash on Delivery (COD) */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('COD')}
                  className={`p-5 rounded-2xl border text-left flex items-start gap-4 transition ${
                    paymentMethod === 'COD'
                      ? 'border-teal-600 bg-teal-50/50 ring-2 ring-teal-500/20'
                      : 'border-slate-200 hover:border-teal-500'
                  }`}
                >
                  <div className="p-3 bg-teal-100 text-teal-600 rounded-xl mt-0.5">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-extrabold text-slate-800 text-xs sm:text-sm block">Cash on Delivery (COD)</span>
                    <span className="text-[10px] text-slate-400 font-semibold block">Pay in cash upon physical package delivery.</span>
                  </div>
                </button>

                {/* Online Payment */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('Online')}
                  className={`p-5 rounded-2xl border text-left flex items-start gap-4 transition ${
                    paymentMethod === 'Online'
                      ? 'border-teal-600 bg-teal-50/50 ring-2 ring-teal-500/20'
                      : 'border-slate-200 hover:border-teal-500'
                  }`}
                >
                  <div className="p-3 bg-teal-100 text-teal-600 rounded-xl mt-0.5">
                    <CreditCard className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <span className="font-extrabold text-slate-800 text-xs sm:text-sm block">Razorpay Secure Online</span>
                    <span className="text-[10px] text-slate-400 font-semibold block">UPI, Cards, GPay, Netbanking support.</span>
                  </div>
                </button>

              </div>
            </div>

          </div>

          {/* Pricing calculations sidebar & Place Order */}
          <div className="space-y-6">
            
            {/* Items inside checkout list */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm text-xs">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Review Cart Items</span>
              <div className="max-h-48 overflow-y-auto space-y-3 pr-1">
                {cart.map((item) => (
                  <div key={item.productId} className="flex justify-between items-center">
                    <div className="line-clamp-1 max-w-[150px] font-semibold text-slate-700">
                      {item.name} <span className="text-[10px] text-slate-400 font-bold">x {item.quantity}</span>
                    </div>
                    <span className="font-bold text-slate-900">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Calculations Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
              <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider block">Pricing Breakdown</span>
              
              <div className="space-y-2.5 text-xs text-slate-600 border-b border-slate-100 pb-4">
                <div className="flex justify-between">
                  <span>Cart Subtotal</span>
                  <span className="font-semibold text-slate-800">₹{summary.subtotal.toFixed(2)}</span>
                </div>
                {summary.discountAmount > 0 && (
                  <div className="flex justify-between text-teal-600 font-medium">
                    <span>Applied Coupon ({summary.discountCode})</span>
                    <span>- ₹{summary.discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping Fee</span>
                  {summary.deliveryCharge === 0 ? (
                    <span className="text-teal-600 font-semibold">FREE</span>
                  ) : (
                    <span className="font-semibold text-slate-800">₹{summary.deliveryCharge.toFixed(2)}</span>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-baseline pt-2">
                <span className="font-bold text-slate-800 text-sm">Grand Total</span>
                <span className="text-2xl font-black text-teal-950">₹{summary.total.toFixed(2)}</span>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl text-sm transition shadow-lg shadow-teal-600/10 flex items-center justify-center gap-1"
              >
                <ShieldCheck size={16} /> Place Order
              </button>
            </div>

          </div>

        </form>

      </div>

      {/* RAZORPAY GATEWAY MOCKUP MODAL */}
      {showRazorpayModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 text-white border border-slate-800 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
            
            {/* Modal Header */}
            <div className="bg-slate-800 px-6 py-4 flex justify-between items-center border-b border-slate-700">
              <div className="flex items-center gap-2">
                <span className="bg-indigo-600 text-white font-black px-2 py-1 rounded text-xs">R</span>
                <div>
                  <span className="font-extrabold text-sm tracking-tight text-white block">Razorpay Secure Checkout</span>
                  <span className="text-[9px] text-slate-400 block">Transaction ID: {transactionId}</span>
                </div>
              </div>
              <button
                onClick={() => setShowRazorpayModal(false)}
                className="p-1 hover:bg-slate-700 rounded-lg transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              
              {/* Amount Bar */}
              <div className="flex justify-between items-center bg-slate-950/40 p-4 rounded-2xl border border-slate-800">
                <span className="text-xs text-slate-400">Paying Payal Novelty</span>
                <span className="text-xl font-black text-white">₹{summary.total.toFixed(2)}</span>
              </div>

              {paymentProcessing ? (
                <div className="py-12 flex flex-col items-center justify-center space-y-4">
                  <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm font-semibold text-slate-300">Processing secure transaction...</span>
                  <span className="text-[10px] text-slate-500">Do not refresh or close this window.</span>
                </div>
              ) : (
                <div className="space-y-4">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Select Online Method</span>
                  
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    
                    {/* UPI GPay / PhonePe */}
                    <button
                      type="button"
                      onClick={() => setSelectedOnlineMethod('upi')}
                      className={`p-4 rounded-xl border text-left transition flex flex-col justify-between h-20 ${
                        selectedOnlineMethod === 'upi'
                          ? 'border-indigo-500 bg-indigo-500/10'
                          : 'border-slate-800 bg-slate-950/20 hover:border-slate-700'
                      }`}
                    >
                      <span className="font-bold">UPI Payments</span>
                      <span className="text-[10px] text-slate-400">BHIM, GPay, PhonePe</span>
                    </button>

                    {/* Cards */}
                    <button
                      type="button"
                      onClick={() => setSelectedOnlineMethod('card')}
                      className={`p-4 rounded-xl border text-left transition flex flex-col justify-between h-20 ${
                        selectedOnlineMethod === 'card'
                          ? 'border-indigo-500 bg-indigo-500/10'
                          : 'border-slate-800 bg-slate-950/20 hover:border-slate-700'
                      }`}
                    >
                      <span className="font-bold">Credit/Debit Cards</span>
                      <span className="text-[10px] text-slate-400">Visa, MasterCard, Rupay</span>
                    </button>

                    {/* PhonePe */}
                    <button
                      type="button"
                      onClick={() => setSelectedOnlineMethod('phonepe')}
                      className={`p-4 rounded-xl border text-left transition flex flex-col justify-between h-20 ${
                        selectedOnlineMethod === 'phonepe'
                          ? 'border-indigo-500 bg-indigo-500/10'
                          : 'border-slate-800 bg-slate-950/20 hover:border-slate-700'
                      }`}
                    >
                      <span className="font-bold">PhonePe Wallet</span>
                      <span className="text-[10px] text-slate-400">Instant direct auth</span>
                    </button>

                    {/* Google Pay */}
                    <button
                      type="button"
                      onClick={() => setSelectedOnlineMethod('gpay')}
                      className={`p-4 rounded-xl border text-left transition flex flex-col justify-between h-20 ${
                        selectedOnlineMethod === 'gpay'
                          ? 'border-indigo-500 bg-indigo-500/10'
                          : 'border-slate-800 bg-slate-950/20 hover:border-slate-700'
                      }`}
                    >
                      <span className="font-bold">Google Pay</span>
                      <span className="text-[10px] text-slate-400">Fast Google sandbox</span>
                    </button>

                  </div>

                  {/* Sandbox notice */}
                  <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl flex gap-2 text-[10px] text-amber-400 leading-relaxed">
                    <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
                    <span><strong>Sandbox Environment:</strong> Click Pay Now below to simulate the transaction. It will instantly return success and confirm the order.</span>
                  </div>

                  <button
                    onClick={handleSimulatePayment}
                    className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl text-sm transition shadow-lg shadow-indigo-600/10"
                  >
                    Pay Securely ₹{summary.total.toFixed(2)}
                  </button>
                </div>
              )}

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
