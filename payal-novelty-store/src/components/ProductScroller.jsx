import React, { useContext, useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import { ChevronLeft, ChevronRight, Play, Pause, Sparkles, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductScroller() {
  const { products, addToCart } = useContext(StoreContext);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const autoPlayRef = useRef(null);
  const navigate = useNavigate();

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  // Auto-play scroll interval
  useEffect(() => {
    if (isPlaying && products.length > 0) {
      autoPlayRef.current = setInterval(() => {
        handleNext();
      }, 3500); // changes card every 3.5 seconds
    }
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isPlaying, currentIndex, products.length]);

  if (!products || products.length === 0) return null;

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleFastCheckout = (product) => {
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
    navigate('/cart');
  };

  return (
    <section className="py-12 bg-neutral-dark/40 border-b border-theme-border relative overflow-hidden">
      {/* Decorative background light */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Area */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 border border-primary/25 rounded-full text-xs font-semibold text-primary tracking-wider mb-2">
              <Sparkles className="w-3 h-3 text-primary animate-pulse" />
              <span>Trending Highlights</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-theme-text m-0">
              Featured Showroom
            </h2>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="p-2.5 rounded-full border border-theme-border bg-theme-card text-primary hover:bg-primary hover:text-neutral-dark transition-all duration-300 shadow-md cursor-pointer"
              title={isPlaying ? 'Pause Auto-scroll' : 'Play Auto-scroll'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full border border-theme-border bg-theme-card text-primary hover:bg-primary hover:text-neutral-dark transition-all duration-300 shadow-md cursor-pointer"
              title="Previous Product"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              onClick={handleNext}
              className="p-2.5 rounded-full border border-theme-border bg-theme-card text-primary hover:bg-primary hover:text-neutral-dark transition-all duration-300 shadow-md cursor-pointer"
              title="Next Product"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Area */}
        <div 
          className="relative overflow-hidden py-4 px-1"
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          {/* Transition Wrapper */}
          <div 
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * 100}%)`
            }}
          >
            {products.map((product) => {
              const prodId = product.id || product._id;
              return (
                <div 
                  key={prodId} 
                  className="w-full flex-shrink-0 px-2 sm:px-4 flex justify-center"
                >
                  <div className="w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-3xl xl:max-w-4xl grid grid-cols-1 md:grid-cols-2 bg-theme-card/90 rounded-[2rem] border border-theme-border/80 hover:border-primary/50 overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
                    
                    {/* Image side */}
                    <Link to={`/product/${prodId}`} className="relative aspect-[4/3] md:aspect-auto overflow-hidden bg-neutral-dark/10 block">
                      <img 
                        src={product.images[0]} 
                        alt={product.name} 
                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                      />
                      <span className="absolute top-4 left-4 bg-primary text-neutral-dark font-extrabold text-[9px] uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-md z-10">
                        {product.category}
                      </span>
                    </Link>

                    {/* Content side */}
                    <div className="p-6 sm:p-8 flex flex-col justify-between text-left">
                      <div>
                        <div className="text-primary text-[10px] tracking-widest font-extrabold uppercase mb-2">
                          Premium Design
                        </div>
                        <Link to={`/product/${prodId}`}>
                          <h3 className="font-serif font-black text-xl sm:text-2xl text-theme-text hover:text-primary transition-colors duration-200 mb-3 leading-snug line-clamp-1">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="text-theme-text/80 text-xs sm:text-sm leading-relaxed line-clamp-3 mb-4">
                          {product.description}
                        </p>
                        
                        <div className="flex items-center gap-2 mb-6">
                          <span className="text-2xl font-black text-primary">₹{product.price}</span>
                          {product.originalPrice > product.price && (
                            <span className="text-sm text-theme-text/45 line-through">₹{product.originalPrice}</span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <Link
                          to={`/product/${prodId}`}
                          className="px-6 py-3 bg-transparent hover:bg-theme-border border border-theme-border text-theme-text hover:text-primary font-bold text-xs rounded-xl transition text-center flex-grow sm:flex-grow-0"
                        >
                          View Details
                        </Link>
                        <button
                          onClick={() => handleFastCheckout(product)}
                          className="px-6 py-3 bg-primary hover:bg-primary/95 text-neutral-dark font-extrabold text-xs rounded-xl shadow-lg transition-all text-center flex-grow sm:flex-grow-0 flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Buy Now</span>
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel indicators/dots */}
        <div className="flex justify-center items-center gap-2 mt-6">
          {products.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === idx 
                  ? 'w-6 bg-primary' 
                  : 'w-2 bg-theme-border hover:bg-primary/40'
              }`}
              title={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
