import React, { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { Calendar, Clock, ArrowLeft, Heart, Award } from 'lucide-react';

export default function BlogPost() {
  const { id } = useParams();
  const { blogs, products } = useContext(StoreContext);

  const blog = blogs.find((b) => b.id === id);

  if (!blog) {
    return (
      <div className="bg-slate-50 min-h-screen flex items-center justify-center py-20 text-left">
        <div className="bg-white border border-slate-200 p-8 rounded-3xl text-center space-y-4 max-w-sm">
          <h2 className="text-2xl font-bold text-teal-950">Article Not Found</h2>
          <p className="text-slate-500 text-sm">The beauty article you are trying to view does not exist.</p>
          <Link to="/blog" className="inline-block px-6 py-2.5 bg-teal-600 text-white font-bold rounded-xl text-xs">
            Back to Beauty Blogs
          </Link>
        </div>
      </div>
    );
  }

  // Find recommended product based on blog category
  const getRecommendedProduct = () => {
    if (blog.category === 'Skin Care') {
      return products.find(p => p.category === 'ACE+' || p.category === 'Skin Care');
    }
    if (blog.category === 'Hair Care') {
      return products.find(p => p.category === 'Hair Care');
    }
    return products[0]; // fallback
  };

  const recProduct = getRecommendedProduct();

  return (
    <div className="bg-slate-50 min-h-screen text-left">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Back Link */}
        <Link
          to="/blog"
          className="text-xs font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1.5 mb-8 hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Beauty Blogs
        </Link>

        {/* Article Container */}
        <article className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm p-6 sm:p-10 space-y-6">
          
          <span className="bg-teal-50 text-teal-700 font-bold text-xs uppercase tracking-widest px-3 py-1.5 rounded-full border border-teal-100 w-fit block">
            {blog.category}
          </span>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-teal-950 leading-tight m-0">
            {blog.title}
          </h1>

          <div className="flex gap-4 items-center text-xs text-slate-400 border-b border-slate-100 pb-6">
            <span className="flex items-center gap-1">
              <Calendar size={13} /> {blog.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock size={13} /> {blog.readTime}
            </span>
            <span>•</span>
            <span className="text-teal-600 font-semibold uppercase tracking-wider">Verified Health Review</span>
          </div>

          <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-100 relative">
            <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
          </div>

          {/* Article Paragraphs */}
          <div className="text-slate-600 text-sm sm:text-base leading-relaxed space-y-6 whitespace-pre-line pt-4 font-normal">
            {blog.content}
          </div>

        </article>

        {/* Recommended Product Box */}
        {recProduct && (
          <div className="mt-12 bg-teal-950 text-white rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center border border-teal-800 shadow-xl relative overflow-hidden">
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="md:col-span-2 space-y-4 text-left relative z-10">
              <div className="flex items-center gap-2 text-teal-400 font-extrabold text-xs uppercase tracking-wider">
                <Award className="w-4 h-4" /> Aligned Formulation Recommendation
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold m-0 text-white leading-tight">
                Enhance your routine with {recProduct.name}
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                Directly relevant to the topics covered in this article. Prepared with standardized active compounds.
              </p>
              <div className="flex items-baseline gap-2 pt-1">
                <span className="text-lg font-black text-white">Only ₹{recProduct.price}</span>
                {recProduct.originalPrice > recProduct.price && (
                  <span className="text-xs text-slate-400 line-through">₹{recProduct.originalPrice}</span>
                )}
              </div>
            </div>

            <div className="relative z-10">
              <ProductCard product={recProduct} />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
