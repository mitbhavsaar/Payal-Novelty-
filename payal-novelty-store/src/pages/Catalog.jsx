import React, { useState, useContext, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal, ArrowUpDown, EyeOff } from 'lucide-react';
import SEO from '../components/SEO';

export default function Catalog() {
  const { products } = useContext(StoreContext);
  const [searchParams, setSearchParams] = useSearchParams();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState(5000);
  const [sortBy, setSortBy] = useState('popular');
  const [hideOutOfStock, setHideOutOfStock] = useState(false);

  // Sync Category with search query URL parameters (?category=...)
  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam) {
      setSelectedCategory(catParam);
    }
  }, [searchParams]);

  const categories = ['All', 'AD Jewellery', 'Kundan Sets', 'Payal', 'Bridal Collection'];

  // Filter Logic
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesPrice = p.price <= maxPrice;
    const matchesStock = !hideOutOfStock || p.stock > 0;

    return matchesSearch && matchesCategory && matchesPrice && matchesStock;
  });

  // Sort Logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return b.reviewsCount - a.reviewsCount; // popular as default
  });

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setMaxPrice(5000);
    setSortBy('popular');
    setHideOutOfStock(false);
    searchParams.delete('category');
    setSearchParams(searchParams);
  };

  const catalogSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `${selectedCategory === 'All' ? 'Complete' : selectedCategory} Jewellery Collection | Payal Novelty`,
    "description": `Browse our beautiful handcrafted ${selectedCategory === 'All' ? 'American Diamond, Kundan, bridal, and silver payal' : selectedCategory} sets. Handcrafted premium luxury imitation jewellery designs.`,
    "url": `https://payalnovelty.com/products?category=${encodeURIComponent(selectedCategory)}`,
    "numberOfItems": sortedProducts.length
  };

  return (
    <div className="bg-theme-bg min-h-screen text-left transition-colors duration-300">
      <SEO
        title={selectedCategory === 'All' ? 'Luxury Imitation Jewellery Collections' : `${selectedCategory} Collection`}
        description={`Explore our premium luxury ${selectedCategory === 'All' ? 'imitation jewellery catalog' : selectedCategory + ' collection'}. Purchase high-quality handcrafted pieces at Payal Novelty Store.`}
        keywords={`artificial jewellery, designer ${selectedCategory.toLowerCase()}, handcrafted jewellery, wholesale jewellery`}
        jsonLd={catalogSchema}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Header Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-serif font-bold text-theme-text m-0">Our Jewellery Catalog</h1>
          <p className="text-theme-text/70 text-sm mt-1">Explore our premium handcrafted imitation collections.</p>
        </div>

        {/* Filter Controls Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar Filters */}
          <div className="bg-theme-card border border-theme-border rounded-3xl p-6 h-fit space-y-6">
            <div className="flex items-center justify-between border-b border-theme-border pb-4">
              <span className="font-serif font-bold text-theme-text flex items-center gap-1.5 text-sm uppercase tracking-wider">
                <SlidersHorizontal size={16} /> Filters
              </span>
              <button
                onClick={handleResetFilters}
                className="text-xs text-primary hover:text-primary/80 font-bold hover:underline"
              >
                Reset All
              </button>
            </div>

            {/* Search Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider">Search Jewellery</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. AD Choker"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-theme-bg border border-theme-border focus:border-primary focus:outline-none rounded-2xl text-xs text-theme-text"
                />
                <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-theme-text/45" />
              </div>
            </div>

            {/* Category Filter */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider block">Categories</label>
              <div className="flex flex-col gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => handleCategorySelect(cat)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold transition ${
                      selectedCategory === cat
                        ? 'bg-primary text-neutral-dark shadow-md'
                        : 'text-theme-text/80 hover:bg-primary/10 hover:text-primary'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-bold text-theme-text/80 uppercase tracking-wider">
                <span>Max Price</span>
                <span className="text-primary">₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min="500"
                max="5000"
                step="100"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-theme-text/50 font-bold">
                <span>₹500</span>
                <span>₹5000</span>
              </div>
            </div>

            {/* In Stock Only Checkbox */}
            <div className="flex items-center gap-2 border-t border-theme-border pt-4">
              <input
                type="checkbox"
                id="hideOutOfStock"
                checked={hideOutOfStock}
                onChange={(e) => setHideOutOfStock(e.target.checked)}
                className="w-4 h-4 accent-primary border-theme-border rounded"
              />
              <label htmlFor="hideOutOfStock" className="text-xs font-semibold text-theme-text/80 cursor-pointer select-none">
                Hide Out of Stock
              </label>
            </div>
          </div>

          {/* Product Grid Area */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Sorting and Count header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-theme-card border border-theme-border rounded-3xl px-6 py-4 gap-4">
              <span className="text-xs font-bold text-theme-text/60 uppercase tracking-wider">
                Showing {sortedProducts.length} {sortedProducts.length === 1 ? 'Product' : 'Products'}
              </span>

              <div className="flex items-center gap-2 self-stretch sm:self-auto justify-between">
                <span className="text-xs text-theme-text/60 font-semibold flex items-center gap-1">
                  <ArrowUpDown size={14} /> Sort By
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-theme-bg border border-theme-border text-xs font-bold text-theme-text py-2.5 px-4 rounded-xl focus:outline-none focus:border-primary"
                >
                  <option value="popular">Popularity</option>
                  <option value="rating">Average Rating</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Grid */}
            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id || product._id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-theme-card border border-theme-border rounded-3xl p-16 text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                  <EyeOff size={32} />
                </div>
                <h3 className="text-xl font-serif font-bold text-theme-text m-0">No Products Found</h3>
                <p className="text-theme-text/70 text-sm max-w-sm mx-auto">
                  Try adjusting your search criteria or resetting filters to browse our standard products.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 bg-primary hover:bg-primary/95 text-neutral-dark font-bold rounded-xl text-xs transition"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
