import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Eye, Heart, Compass, CheckCircle } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-theme-bg min-h-screen text-left transition-colors duration-300">
      
      {/* Hero Banner */}
      <section className="bg-neutral-dark text-accent py-16 px-4 md:py-24 border-b border-theme-border">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Our Heritage & Mission</span>
          <h1 className="text-3xl md:text-5xl font-serif font-black tracking-wide text-accent m-0">
            Crafting Premium Imitation Jewellery
          </h1>
          <p className="text-accent/80 text-sm md:text-base max-w-xl mx-auto">
            Located at Main Bazar, Chanasma, Dist. Patan, Gujarat, Payal Novelty is dedicated to providing traditional Gujarati and contemporary luxury jewellery.
          </p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">How We Started</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-theme-text m-0">The Payal Novelty Journey</h2>
            <p className="text-theme-text/80 text-sm sm:text-base leading-relaxed">
              Payal Novelty Store was founded in Chanasma, Gujarat with a simple vision: to offer high-quality bridal and festive jewellery that rivals the look of solid gold and diamonds. We recognized that women seek breathtaking artistry for weddings and festivals, but buying solid gold is often expensive and risky.
            </p>
            <p className="text-theme-text/80 text-sm sm:text-base leading-relaxed">
              By working with master craftsmen who specialize in gold-foil Kundan settings, high-refraction American Diamonds, and sterling silver anklets (Payal), we created a luxury catalog. Today, we serve thousands of retail clients and wholesale distributors across Gujarat with durable, hypoallergenic, and stunning imitation jewellery.
            </p>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=600"
              alt="Artisan assembling Indian bridal jewelry"
              className="rounded-3xl shadow-lg w-full object-cover aspect-video lg:aspect-square border border-theme-border"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision cards */}
      <section className="py-16 bg-theme-card border-y border-theme-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="p-8 bg-theme-bg rounded-3xl border border-theme-border space-y-4">
            <div className="p-3 bg-primary/10 text-primary rounded-2xl w-fit">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-theme-text m-0">Our Mission</h3>
            <p className="text-theme-text/75 text-xs sm:text-sm leading-relaxed">
              To provide exquisite, high-durability traditional and contemporary imitation jewellery that celebrates self-expression. We strive to maintain absolute transparency, skin-safe materials, and customer-first support.
            </p>
          </div>

          <div className="p-8 bg-theme-bg rounded-3xl border border-theme-border space-y-4">
            <div className="p-3 bg-primary/10 text-primary rounded-2xl w-fit">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-theme-text m-0">Our Vision</h3>
            <p className="text-theme-text/75 text-xs sm:text-sm leading-relaxed">
              To be recognized as Gujarat’s premier destination for imitation bridal jewelry and anklets, trusted by boutique merchants for bulk wholesaling, and loved by customers for secure retail buying.
            </p>
          </div>

        </div>
      </section>

      {/* Crafting & Quality */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <img
              src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=600"
              alt="Quality jewelry catalog"
              className="rounded-3xl shadow-lg w-full object-cover aspect-video lg:aspect-square border border-theme-border"
            />
          </div>
          <div className="space-y-6 order-1 lg:order-2">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">Our Quality Benchmarks</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-theme-text m-0">Exacting Standards of Brilliance</h2>
            <p className="text-theme-text/80 text-sm leading-relaxed">
              Each necklace, anklet, and earring set undergoes multiple inspections. We verify stone mounting tightness, clasp security, and plating depth to ensure long-lasting luster.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'Double-Layered 22k Gold Plating',
                'Hypoallergenic Lead & Nickel Free',
                'Handmade Meenakari Enamel Backing',
                'AAA-Grade Cubic Zirconia Stones',
                'melodious Sterling Silver Anklets',
                'Custom Padded Velvet Packaging'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-xs font-semibold text-theme-text/85">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Distributor Info Section */}
      <section className="py-16 bg-neutral-dark text-accent border-t border-theme-border">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold m-0 text-accent">Grow Your Business With Us</h2>
          <p className="text-accent/80 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
            Payal Novelty supplies retail boutiques, bridal coordinators, gift emporiums, and online sellers across Patan, Ahmedabad, Rajkot, and Surat. Enjoy premium margins, catalog sheets, and fast logistics.
          </p>
          <div className="pt-2">
            <Link
              to="/wholesale"
              className="inline-block px-8 py-4 bg-primary hover:bg-primary/95 text-neutral-dark font-bold rounded-2xl shadow-lg transition"
            >
              Wholesale Application Portal
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
