import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import { Trash2, Plus, Minus, ArrowRight, Tag, Percent } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Cart() {
  const { cart, coupons, updateCartQuantity, removeFromCart, clearCart } = useContext(StoreContext);
  const navigate = useNavigate();

  // Coupon state
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [discountRate, setDiscountRate] = useState(0);

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Apply Coupon
  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (coupons[code]) {
      setAppliedCoupon(code);
      setDiscountRate(coupons[code]);
      toast.success(`Coupon "${code}" applied successfully!`);
    } else {
      toast.error('Invalid coupon code!');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setDiscountRate(0);
    setCouponInput('');
    toast.success('Coupon removed.');
  };

  // Calculations
  const discountAmount = subtotal * discountRate;
  const deliveryCharge = subtotal >= 499 || subtotal === 0 ? 0 : 50;
  const grandTotal = subtotal - discountAmount + deliveryCharge;

  // Proceed to Checkout
  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error('Your cart is empty!');
      return;
    }
    // Store discount info temporarily in sessionStorage to read during checkout
    sessionStorage.setItem('payal_checkout_discount', JSON.stringify({
      couponCode: appliedCoupon,
      discountRate: discountRate,
      discountAmount: discountAmount,
      deliveryCharge: deliveryCharge,
      total: grandTotal
    }));
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className="bg-slate-50 min-h-screen flex items-center justify-center py-20 text-left">
        <div className="bg-white border border-slate-200 p-8 sm:p-12 rounded-3xl text-center space-y-6 max-w-md shadow-sm">
          <div className="w-20 h-20 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center mx-auto">
            <Trash2 size={36} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-teal-950 m-0">Your Cart is Empty</h2>
            <p className="text-slate-500 text-sm mt-2">Looks like you haven't added any products to your cart yet.</p>
          </div>
          <Link to="/products" className="inline-block w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl text-sm transition">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        <h1 className="text-3xl font-extrabold text-teal-950 mb-8 m-0">Your Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => (
              <div key={item.productId} className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                
                {/* Product Detail Brief */}
                <div className="flex gap-4 items-center">
                  <img src={item.image} alt={item.name} className="w-16 h-16 rounded-2xl object-cover border border-slate-100 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-800 text-sm sm:text-base leading-snug line-clamp-1">{item.name}</h3>
                    <span className="text-xs font-semibold text-teal-600">₹{item.price} each</span>
                  </div>
                </div>

                {/* Quantity adjustments & delete */}
                <div className="flex items-center justify-between w-full sm:w-auto gap-6 border-t sm:border-t-0 pt-4 sm:pt-0">
                  
                  {/* Quantity controls */}
                  <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-2 py-1.5">
                    <button
                      onClick={() => updateCartQuantity(item.productId, item.quantity - 1)}
                      className="p-1 text-slate-500 hover:text-teal-600 hover:bg-white rounded-lg transition"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-xs font-extrabold text-slate-800 w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.productId, item.quantity + 1)}
                      className="p-1 text-slate-500 hover:text-teal-600 hover:bg-white rounded-lg transition"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  {/* Pricing and delete */}
                  <div className="flex items-center gap-4">
                    <span className="font-extrabold text-teal-950 text-base">₹{item.price * item.quantity}</span>
                    <button
                      onClick={() => {
                        removeFromCart(item.productId);
                        toast.success(`${item.name} removed.`);
                      }}
                      className="p-2.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                </div>

              </div>
            ))}

            {/* Clear Cart Shortcut */}
            <div className="text-right">
              <button
                onClick={() => {
                  clearCart();
                  toast.success('Cart cleared.');
                }}
                className="text-xs font-bold text-rose-600 hover:text-rose-700 hover:underline"
              >
                Clear Entire Cart
              </button>
            </div>
          </div>

          {/* Pricing summary & promo code */}
          <div className="space-y-6">
            
            {/* Promo Code Apply */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
              <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider block">Apply Promo Coupon</span>
              
              {appliedCoupon ? (
                <div className="p-4 bg-teal-50 border border-teal-100 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Percent size={16} className="text-teal-600" />
                    <div>
                      <span className="font-extrabold text-teal-950 text-xs">{appliedCoupon}</span>
                      <span className="text-[10px] text-teal-600 block">{(discountRate * 100)}% Discount Applied</span>
                    </div>
                  </div>
                  <button onClick={handleRemoveCoupon} className="text-xs font-bold text-rose-600 hover:underline">
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-grow">
                    <input
                      type="text"
                      placeholder="e.g. PAYAL10"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="w-full pl-8 pr-3 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs uppercase"
                    />
                    <Tag className="absolute left-2.5 top-3.5 w-4 h-4 text-slate-400" />
                  </div>
                  <button type="submit" className="bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs px-4 py-3 rounded-xl transition">
                    Apply
                  </button>
                </form>
              )}
              <p className="text-[10px] text-slate-400 font-semibold leading-relaxed">
                👉 Tips: Try <strong>PAYAL10</strong> (10% off) or <strong>JEWEL15</strong> (15% off).
              </p>
            </div>

            {/* Price Calculations Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-sm">
              <span className="text-xs font-extrabold text-slate-700 uppercase tracking-wider block">Order Summary</span>
              
              <div className="space-y-2.5 text-xs text-slate-600 border-b border-slate-100 pb-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-800">₹{subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-teal-600 font-medium">
                    <span>Discount</span>
                    <span>- ₹{discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charge</span>
                  {deliveryCharge === 0 ? (
                    <span className="text-teal-600 font-semibold">FREE</span>
                  ) : (
                    <span className="font-semibold text-slate-800">₹{deliveryCharge.toFixed(2)}</span>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-baseline pt-2">
                <span className="font-bold text-slate-800 text-sm">Grand Total</span>
                <span className="text-2xl font-black text-teal-950">₹{grandTotal.toFixed(2)}</span>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl text-sm transition shadow-lg shadow-teal-600/10 flex items-center justify-center gap-1.5"
              >
                Proceed to Checkout <ArrowRight size={16} />
              </button>

              <Link
                to="/products"
                className="block text-center text-xs font-bold text-teal-600 hover:text-teal-700 hover:underline"
              >
                Continue Shopping
              </Link>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
