import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import { Calendar, Clock, ArrowRight, Search, Heart } from 'lucide-react';

export default function Blog() {
  const { blogs } = useContext(StoreContext);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredBlogs = blogs.filter((b) =>
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen text-left">
      
      {/* Hero Header */}
      <section className="bg-neutral-dark text-white py-16 px-4 border-b border-theme-border">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Payal Novelty Jewellery Portal</span>
          <h1 className="text-3xl md:text-5xl font-serif font-black tracking-tight text-primary m-0">
            Jewellery Care & Style Guide
          </h1>
          <p className="text-accent text-sm md:text-base max-w-xl mx-auto">
            Discover expert tips on maintaining the shine of your American Diamond chokers, storing Kundan sets, and choosing the perfect imitation jewellery.
          </p>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search bar & count */}
        <div className="flex flex-col sm:flex-row justify-between items-center bg-white border border-slate-200 p-5 rounded-3xl mb-8 gap-4">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
            Showing {filteredBlogs.length} articles
          </span>
          <div className="relative w-full sm:w-80">
            <input
              type="text"
              placeholder="Search jewellery care topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs"
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
          </div>
        </div>

        {/* Blogs grid */}
        {filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <article key={blog.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col h-full group">
                <Link to={`/blog/${blog.id}`} className="block relative pt-[56.25%] overflow-hidden bg-slate-100">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-103 transition duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-teal-600 text-white font-bold text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-full">
                    {blog.category}
                  </span>
                </Link>

                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex gap-4 items-center text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> {blog.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} /> {blog.readTime}
                      </span>
                    </div>

                    <Link to={`/blog/${blog.id}`} className="block">
                      <h3 className="font-extrabold text-base sm:text-lg text-slate-900 group-hover:text-teal-600 transition line-clamp-2 m-0">
                        {blog.title}
                      </h3>
                    </Link>

                    <p className="text-slate-500 text-xs sm:text-sm line-clamp-3 leading-relaxed">
                      {blog.excerpt}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center">
                    <Link
                      to={`/blog/${blog.id}`}
                      className="text-teal-600 hover:text-teal-700 font-bold text-xs flex items-center gap-1 group-hover:underline"
                    >
                      Read Article <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-3xl p-16 text-center">
            <h3 className="text-xl font-bold text-teal-950">No Articles Found</h3>
            <p className="text-slate-500 text-xs mt-2 max-w-xs mx-auto">We couldn't find any articles matching your search criteria. Try a different keyword.</p>
          </div>
        )}

      </section>

    </div>
  );
}
