import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import ReviewStars from './ReviewStars';
import { ShoppingCart, Eye, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const { addToCart } = useContext(StoreContext);
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    navigate('/checkout');
  };

  const isLowStock = product.stock > 0 && product.stock <= 5;
  const isOutOfStock = product.stock === 0;
  const prodId = product.id || product._id;

  return (
    <div className="group bg-theme-card rounded-3xl border border-theme-border hover:border-primary overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full">
      {/* Product Image Panel */}
      <Link to={`/product/${prodId}`} className="relative block bg-neutral-dark/5 pt-[100%] overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <span className="bg-primary text-neutral-dark font-semibold text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-full shadow-md">
            {product.category}
          </span>
          {isOutOfStock && (
            <span className="bg-rose-600 text-white font-semibold text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-full shadow-md flex items-center gap-1">
              <AlertCircle size={10} /> Out of Stock
            </span>
          )}
          {isLowStock && (
            <span className="bg-amber-500 text-white font-semibold text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-full shadow-md flex items-center gap-1 animate-pulse">
              <AlertCircle size={10} /> Only {product.stock} Left!
            </span>
          )}
        </div>

        {/* Hover quick view overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
          <span className="bg-theme-card text-theme-text p-3.5 rounded-full shadow-lg hover:bg-primary hover:text-neutral-dark transition-all transform scale-75 group-hover:scale-100 duration-300">
            <Eye className="w-5.5 h-5.5" />
          </span>
        </div>
      </Link>

      {/* Info & Content */}
      <div className="p-6 flex-grow flex flex-col">
        <div className="mb-2 flex items-center justify-between">
          <ReviewStars rating={product.rating} />
          <span className="text-[11px] text-theme-text/60 font-medium">({product.reviewsCount} reviews)</span>
        </div>

        <Link to={`/product/${prodId}`} className="block mb-2">
          <h3 className="font-serif font-bold text-base sm:text-lg text-theme-text group-hover:text-primary transition-colors duration-200 line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <p className="text-theme-text/75 text-xs line-clamp-2 mb-4 leading-relaxed flex-grow">
          {product.description}
        </p>

        {/* Pricing */}
        <div className="flex items-baseline gap-2 mb-5">
          <span className="text-lg sm:text-xl font-bold text-primary">₹{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-xs text-theme-text/50 line-through">₹{product.originalPrice}</span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2 mt-auto">
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`flex items-center justify-center gap-1.5 py-3 text-xs font-bold rounded-2xl transition border ${
              isOutOfStock
                ? 'bg-neutral-dark/10 text-theme-text/40 border-theme-border cursor-not-allowed'
                : 'bg-theme-card hover:bg-primary/10 border-theme-border hover:border-primary text-theme-text hover:text-primary'
            }`}
          >
            <ShoppingCart className="w-4 h-4" /> Add
          </button>
          
          <button
            onClick={handleBuyNow}
            disabled={isOutOfStock}
            className={`py-3 text-xs font-bold rounded-2xl transition shadow-sm ${
              isOutOfStock
                ? 'bg-neutral-dark/15 text-theme-text/40 cursor-not-allowed shadow-none'
                : 'bg-primary hover:bg-primary/95 text-neutral-dark shadow-primary/10 hover:shadow-lg'
            }`}
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
