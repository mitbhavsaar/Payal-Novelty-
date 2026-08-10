import React, { useState, useContext, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import ReviewStars from '../components/ReviewStars';
import ProductCard from '../components/ProductCard';
import { ShoppingCart, Check, ShieldAlert, Award, RefreshCw, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../components/SEO';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useContext(StoreContext);
  const [activeTab, setActiveTab] = useState('benefits');
  
  // Find current product
  const product = products.find((p) => p.id === id);

  // Active image index
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Zoom effect coordinates
  const [zoomStyle, setZoomStyle] = useState({ transformOrigin: 'center center' });

  // Reset image index when product changes
  useEffect(() => {
    setActiveImageIdx(0);
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="bg-slate-50 min-h-screen flex items-center justify-center py-20">
        <div className="bg-white border border-slate-200 p-8 rounded-3xl text-center space-y-4 max-w-sm">
          <h2 className="text-2xl font-bold text-teal-950">Product Not Found</h2>
          <p className="text-slate-500 text-sm">The product you are trying to view does not exist or has been deleted.</p>
          <Link to="/products" className="inline-block px-6 py-2.5 bg-teal-600 text-white font-bold rounded-xl text-xs">
            Back to Catalog
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, 1);
    toast.success(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    addToCart(product, 1);
    navigate('/checkout');
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.pageX - left - window.scrollX) / width) * 100;
    const y = ((e.pageY - top - window.scrollY) / height) * 100;
    setZoomStyle({ transformOrigin: `${x}% ${y}%` });
  };

  // Get related products
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "image": product.images,
    "description": product.description,
    "category": product.category,
    "offers": {
      "@type": "Offer",
      "price": product.price,
      "priceCurrency": "INR",
      "availability": product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      "url": window.location.href
    },
    "aggregateRating": product.reviewsCount > 0 ? {
      "@type": "AggregateRating",
      "ratingValue": product.rating,
      "reviewCount": product.reviewsCount
    } : undefined
  };

  return (
    <div className="bg-slate-50 min-h-screen text-left">
      <SEO
        title={product.name}
        description={product.description.substring(0, 160)}
        keywords={`${product.name}, premium ${product.category.toLowerCase()}, artificial jewellery online, payal novelty`}
        ogImage={product.images[0]}
        jsonLd={productSchema}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Breadcrumbs */}
        <div className="text-xs text-slate-500 font-semibold mb-6 flex gap-2">
          <Link to="/" className="hover:text-teal-600 transition">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-teal-600 transition">Products</Link>
          <span>/</span>
          <span className="text-slate-800">{product.name}</span>
        </div>

        {/* Product core specs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 mb-12">
          
          {/* Images Gallery */}
          <div className="space-y-4">
            
            {/* Active image view with hover zoom */}
            <div className="relative pt-[100%] bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden zoom-container">
              <img
                src={product.images[activeImageIdx]}
                alt={product.name}
                onMouseMove={handleMouseMove}
                style={zoomStyle}
                className="absolute inset-0 w-full h-full object-cover zoom-image"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                <span className="bg-teal-600 text-white font-bold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full">
                  {product.category}
                </span>
                {isOutOfStock ? (
                  <span className="bg-rose-600 text-white font-bold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full">
                    Out of Stock
                  </span>
                ) : isLowStock ? (
                  <span className="bg-amber-500 text-white font-bold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full animate-pulse">
                    Only {product.stock} Left!
                  </span>
                ) : (
                  <span className="bg-emerald-600 text-white font-bold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full">
                    In Stock
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail carousel */}
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border bg-slate-50 flex-shrink-0 transition ${
                      activeImageIdx === idx
                        ? 'border-teal-500 ring-2 ring-teal-500/20'
                        : 'border-slate-200 hover:border-teal-500'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product configuration panel */}
          <div className="space-y-6 flex flex-col justify-center">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-teal-950 mb-2">{product.name}</h1>
              <div className="flex items-center gap-3">
                <ReviewStars rating={product.rating} />
                <span className="text-xs text-slate-500 font-semibold">{product.rating} ({product.reviewsCount} verified reviews)</span>
              </div>
            </div>

            {/* Pricing block */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-teal-950">₹{product.price}</span>
                {product.originalPrice > product.price && (
                  <>
                    <span className="text-base text-slate-400 line-through">₹{product.originalPrice}</span>
                    <span className="text-xs font-bold text-teal-600 bg-teal-100 px-2 py-1 rounded-lg">
                      Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                    </span>
                  </>
                )}
              </div>
              <p className="text-[10px] text-slate-400 mt-1 font-semibold">Inclusive of all local GST and manufacturing taxes.</p>
            </div>

            {/* Core brief */}
            <p className="text-slate-600 text-sm leading-relaxed">{product.description}</p>

            {/* Buy and Cart Actions */}
            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={handleAddToCart}
                  disabled={isOutOfStock}
                  className={`flex items-center justify-center gap-2 py-4 font-bold rounded-2xl text-sm transition border ${
                    isOutOfStock
                      ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
                      : 'bg-white hover:bg-teal-50 border-slate-200 hover:border-teal-300 text-slate-700 hover:text-teal-600'
                  }`}
                >
                  <ShoppingCart className="w-5 h-5" /> Add To Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  disabled={isOutOfStock}
                  className={`py-4 font-bold rounded-2xl text-sm transition shadow-md ${
                    isOutOfStock
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                      : 'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-600/10 hover:shadow-teal-700/20'
                  }`}
                >
                  Buy Now
                </button>
              </div>
              <Link
                to="/wholesale"
                className="block text-center py-3 border border-dashed border-teal-500/50 hover:border-teal-600 text-teal-700 font-bold rounded-2xl text-xs bg-teal-50/30 transition"
              >
                Inquiring for bulk orders? Save up to 45% as a distributor
              </Link>
            </div>

            {/* Small trust widgets */}
            <div className="grid grid-cols-3 gap-2 border-t border-slate-100 pt-6 text-center">
              <div className="flex flex-col items-center gap-1">
                <Award className="w-5 h-5 text-teal-600" />
                <span className="text-[10px] font-bold text-slate-700">100% Certified</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <RefreshCw className="w-5 h-5 text-teal-600" />
                <span className="text-[10px] font-bold text-slate-700">7 Days Returns</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <ShieldAlert className="w-5 h-5 text-teal-600" />
                <span className="text-[10px] font-bold text-slate-700">Secure Checkout</span>
              </div>
            </div>

          </div>
        </div>

        {/* Tabbed Info details */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 mb-12">
          <div className="flex border-b border-slate-100 mb-6 gap-4 overflow-x-auto">
            {['benefits', 'ingredients', 'usage'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors flex-shrink-0 ${
                  activeTab === tab
                    ? 'border-b-2 border-teal-600 text-teal-600'
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div>
            {activeTab === 'benefits' && (
              <div className="space-y-4 animate-fade-in">
                <h3 className="font-extrabold text-lg text-teal-950 m-0">Primary Product Benefits</h3>
                <ul className="space-y-3">
                  {product.benefits.map((b, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start text-xs sm:text-sm text-slate-600">
                      <Check className="w-4 h-4 text-teal-600 mt-0.5 flex-shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'ingredients' && (
              <div className="space-y-4 animate-fade-in">
                <h3 className="font-extrabold text-lg text-teal-950 m-0">Active Formulation & Ingredients</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{product.ingredients}</p>
                <div className="p-4 bg-teal-50/50 rounded-2xl text-[11px] text-teal-800 leading-relaxed">
                  📢 <strong>Free from:</strong> gluten, wheat, dairy, soy, yeast, artificial preservatives, sweeteners, and chemical binding agents.
                </div>
              </div>
            )}

            {activeTab === 'usage' && (
              <div className="space-y-4 animate-fade-in">
                <h3 className="font-extrabold text-lg text-teal-950 m-0">Recommended Usage Directions</h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{product.usage}</p>
              </div>
            )}
          </div>
        </div>

        {/* Customer reviews listing */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 mb-12 space-y-6">
          <h3 className="text-xl font-extrabold text-teal-950 m-0">Customer Reviews</h3>
          
          <div className="space-y-4">
            {product.reviews && product.reviews.length > 0 ? (
              product.reviews.map((rev) => (
                <div key={rev.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-800 text-xs sm:text-sm">{rev.user}</span>
                    <span className="text-[10px] text-slate-400 font-semibold">{rev.date}</span>
                  </div>
                  <ReviewStars rating={rev.rating} size={14} />
                  <p className="text-slate-600 text-xs leading-relaxed">"{rev.comment}"</p>
                </div>
              ))
            ) : (
              <p className="text-slate-500 text-xs italic">No reviews submitted yet for this product. Be the first to try it!</p>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6">
            <h3 className="text-xl font-extrabold text-teal-950 m-0">Related Products</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
