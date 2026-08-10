import React, { useContext, lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { StoreContext } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import ProductScroller from '../components/ProductScroller';
import { ShieldCheck, Truck, CreditCard, Gift, ArrowRight, MessageSquare } from 'lucide-react';
import ReviewStars from '../components/ReviewStars';
import bridalSetImg from '../assets/bridal_set.png';
import independenceDayHero from '../assets/independence_day_hero.png';
import SEO from '../components/SEO';

const ThreeDElement = lazy(() => import('../components/ThreeDElement'));

export default function Home() {
  const { products, activeFestival } = useContext(StoreContext);
  const [show3D, setShow3D] = useState(false);

  const isIndependenceDay = activeFestival && activeFestival.id === 'independence-day';
  const heroImage = isIndependenceDay ? independenceDayHero : bridalSetImg;

  // Take the first 4 products as featured/best selling
  const featuredProducts = products.slice(0, 4);

  const testimonials = [
    {
      id: 1,
      name: 'Riddhi Patel',
      role: 'Happy Bride',
      rating: 5,
      comment: 'The Heritage Emerald & Kundan Bridal Set was the highlight of my wedding. It looked and felt exactly like real gold! Got endless compliments.',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150'
    },
    {
      id: 2,
      name: 'Priyal Amin',
      role: 'Wholesale Partner',
      rating: 5,
      comment: 'We have been buying AD Sets in bulk from Payal Novelty for over 2 years. Excellent quality consistency and prompt dispatch to Patan.',
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=150'
    },
    {
      id: 3,
      name: 'Dhara Vyas',
      role: 'Regular Customer',
      rating: 5,
      comment: 'The sterling silver payal is beautiful. I wear it daily, and it has maintained its shine. The soft ghungroo sound is lovely.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
    }
  ];

  const faqs = [
    {
      q: 'What metal base is used in your jewellery?',
      a: 'We use high-grade copper, brass, and alloy bases with micro-plated 22k gold, sterling silver, or rhodium plating. All items are skin-friendly, lead, and nickel-free.'
    },
    {
      q: 'Do you offer Cash on Delivery (COD) across India?',
      a: 'Yes, we offer Cash on Delivery (COD) across 19,000+ pin codes in India. You can also pay securely online using UPI, cards, net banking, or GPay.'
    },
    {
      q: 'What is your return policy?',
      a: 'We offer a 7-day return policy for unused, damage-free items in original packaging. Please see our Return Policy for details.'
    },
    {
      q: 'Can I place a bulk custom wholesale order?',
      a: 'Yes! We specialize in wholesale supply. Visit our Bulk Inquiry page, specify requirements, and we will contact you within 24 hours with custom quotes.'
    }
  ];

  const localStoreSchema = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    "name": "Payal Novelty Store",
    "description": "Premium imitation and gold-plated jewellery boutique offering bridal, Kundan, and American Diamond collections.",
    "url": "https://payalnovelty.com",
    "logo": "https://payalnovelty.com/favicon.svg",
    "telephone": "+919825123456",
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Main Bazar",
      "addressLocality": "Chanasma",
      "addressRegion": "Gujarat",
      "postalCode": "384220",
      "addressCountry": "IN"
    }
  };

  return (
    <div className="bg-theme-bg text-theme-text min-h-screen transition-colors duration-300">
      <SEO
        title="Premium Luxury Imitation Jewellery Store"
        description="Shop elegant premium imitation jewellery online at Payal Novelty. Discover handcrafted AD choker sets, Kundan sets, designer silver payals, and royal bridal collections."
        keywords="imitation jewellery, artificial jewellery, Kundan necklace, AD choker, silver payal, bridal jewellery, Payal Novelty, Chanasma"
        jsonLd={localStoreSchema}
      />
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-neutral-dark text-accent py-20 px-4 md:py-28 md:px-8 border-b border-theme-border">
        {/* Subtle background decoration */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 items-center gap-12 relative z-10">
          
          {/* Hero Content */}
          <div className="space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary/15 border border-primary/30 rounded-full text-xs font-semibold text-primary tracking-wider">
              ✨ Handcrafted in Gujarat • Premium Quality
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-black tracking-wide leading-tight text-accent m-0">
              Exquisite Artistry, <br />
              <span className="text-primary">
                Heritage Sparkle.
              </span>
            </h1>

            <p className="text-accent/80 text-base sm:text-lg leading-relaxed max-w-xl">
              Elevate your style with <strong>Payal Novelty Store</strong>'s premium imitation jewellery. Discover bridal necklaces, custom Kundan sets, elegant AD sets, and traditional silver anklets handcrafted to perfection.
            </p>

            {/* Highlights bar */}
            <div className="grid grid-cols-2 gap-4 border-t border-theme-border pt-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-xs font-semibold text-accent/90">COD Available India</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-xs font-semibold text-accent/90">Free Shipping above ₹499</span>
              </div>
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-xs font-semibold text-accent/90">Secure Razorpay Gateway</span>
              </div>
              <div className="flex items-center gap-2">
                <Gift className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-xs font-semibold text-accent/90">Premium Gift Box Included</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/products"
                className="px-8 py-4 bg-primary hover:bg-primary/95 text-neutral-dark font-bold rounded-2xl shadow-lg transition-all flex items-center gap-2"
              >
                Explore Collections <ArrowRight className="w-4 h-4 text-neutral-dark" />
              </Link>
              <Link
                to="/wholesale"
                className="px-8 py-4 bg-transparent hover:bg-theme-card border border-theme-border text-primary hover:text-primary/90 font-semibold rounded-2xl transition"
              >
                Wholesale Inquiry
              </Link>
            </div>
          </div>

          {/* Hero Image / Visual Mockup */}
          <div className="relative flex flex-col items-center lg:items-end w-full gap-4">
            <div className="relative w-full max-w-md aspect-square bg-theme-card p-3 rounded-[2.25rem] shadow-[0_20px_50px_rgba(0,0,0,0.4)] border border-theme-border overflow-hidden">
              {show3D ? (
                <Suspense fallback={
                  <div className="w-full h-full flex items-center justify-center bg-theme-card rounded-[1.75rem]">
                    <div className="text-primary font-serif font-bold animate-pulse text-sm">Loading 3D Canvas...</div>
                  </div>
                }>
                  <ThreeDElement />
                </Suspense>
              ) : (
                <>
                  <img
                    src={heroImage}
                    alt={isIndependenceDay ? "Payal Novelty Independence Day Celebration" : "Payal Novelty Bridal Set Highlight"}
                    className="w-full h-full object-cover rounded-[1.75rem]"
                  />
                  {/* Product Label Badge */}
                  <div className="absolute bottom-6 left-6 bg-neutral-dark/90 backdrop-blur-md border border-theme-border p-4 rounded-2xl shadow-2xl text-left hidden sm:block">
                    <span className="text-[10px] uppercase font-bold text-primary block tracking-wider">
                      {isIndependenceDay ? 'Azadi Festive Offer' : 'Heritage Collection'}
                    </span>
                    <span className="text-sm font-serif font-extrabold text-accent block mt-1">
                      {isIndependenceDay ? 'Happy Independence Day' : 'Bridal Emerald Set'}
                    </span>
                    <span className="text-xs text-accent/70 block mt-0.5">
                      {isIndependenceDay ? 'Special 15% discount site-wide!' : '22k Micro Gold Plated'}
                    </span>
                  </div>
                </>
              )}
            </div>
            
            {/* View Mode Toggle Switch */}
            <div className="flex bg-neutral-dark/80 backdrop-blur-md border border-theme-border p-1 rounded-full shadow-lg z-20">
              <button
                onClick={() => setShow3D(false)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${!show3D ? 'bg-primary text-neutral-dark shadow-md' : 'text-accent/60 hover:text-accent'}`}
              >
                Photo View
              </button>
              <button
                onClick={() => setShow3D(true)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${show3D ? 'bg-primary text-neutral-dark shadow-md' : 'text-accent/60 hover:text-accent'}`}
              >
                Live 3D View
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* PRODUCT AUTO-SCROLLER BANNER */}
      <ProductScroller />

      {/* 2. CATEGORIES SECTION */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-theme-text mb-2">Shop by Category</h2>
        <p className="text-theme-text/70 text-xs sm:text-sm max-w-md mx-auto mb-10">Handpicked traditional and contemporary jewellery ranges designed for every special occasion.</p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { name: 'AD Jewellery', icon: '💎', desc: 'AAA Cubic Zirconia chokers & drop earrings', bg: 'bg-theme-card hover:bg-primary/10' },
            { name: 'Kundan Sets', icon: '👑', desc: 'Traditional meenakari & hand-crafted foil settings', bg: 'bg-theme-card hover:bg-primary/10' },
            { name: 'Payal', icon: '🔔', desc: 'Sterling silver plated traditional anklets & ghungroo', bg: 'bg-theme-card hover:bg-primary/10' },
            { name: 'Bridal Collection', icon: '🌹', desc: 'Heirloom heavy necklace sets & bridal combos', bg: 'bg-theme-card hover:bg-primary/10' }
          ].map((cat) => (
            <Link
              key={cat.name}
              to={`/products?category=${cat.name}`}
              className={`p-6 border border-theme-border rounded-3xl text-left transition-all duration-300 hover:scale-[1.02] block ${cat.bg}`}
            >
              <span className="text-3xl mb-3 block">{cat.icon}</span>
              <h3 className="font-serif font-bold text-base sm:text-lg text-theme-text mb-1">{cat.name}</h3>
              <p className="text-theme-text/75 text-xs">{cat.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS SECTION */}
      <section className="py-16 bg-theme-card border-y border-theme-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-10 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-theme-text mb-2">Best Sellers</h2>
              <p className="text-theme-text/70 text-xs sm:text-sm">Our most loved signature pieces crafted with premium stones and detailing.</p>
            </div>
            <Link
              to="/products"
              className="text-primary hover:text-primary/80 font-bold text-sm flex items-center gap-1.5 hover:underline"
            >
              View Full Catalog <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id || product._id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&q=80&w=600"
              alt="Artisans crafting premium imitation jewellery"
              className="rounded-3xl shadow-xl w-full object-cover aspect-video lg:aspect-square border border-theme-border"
            />
            <div className="absolute -bottom-6 -right-6 bg-primary text-neutral-dark p-6 rounded-3xl shadow-xl hidden md:block">
              <span className="text-3xl font-serif font-black block">100%</span>
              <span className="text-xs font-semibold uppercase tracking-widest text-neutral-dark/80">Skin Friendly</span>
            </div>
          </div>

          <div className="space-y-6 text-left">
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-theme-text leading-tight">
              A Guarantee of Luxury <br />
              <span className="text-primary">and High Durability.</span>
            </h2>
            <p className="text-theme-text/80 text-sm leading-relaxed">
              At Payal Novelty Store, we curate jewellery that represents the finest details of real gold and diamond crafts. From tarnish-resistant plating to comfortable wearability, our pieces are designed to dazzle.
            </p>

            <div className="space-y-4">
              {[
                { title: 'Premium Micro-Plating Guarantee', desc: 'Finished with double-layered 22k gold or rhodium plating to resist oxidation and tarnish over seasons.' },
                { title: 'Hypoallergenic Base Alloys', desc: 'Made using lead-free and nickel-free brass and copper bases. Safe for sensitive skin and prolonged wear.' },
                { title: 'Authentic Traditional Craftsmanship', desc: 'Intricate hand-painted meenakari backing, precise bezel stone sets, and meticulous ghungroo links.' }
              ].map((val, idx) => (
                <div key={idx} className="flex gap-3 items-start">
                  <span className="bg-primary/10 text-primary p-2.5 rounded-xl font-serif font-bold text-xs mt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <h4 className="font-bold text-theme-text text-sm mb-1">{val.title}</h4>
                    <p className="text-theme-text/70 text-xs leading-relaxed">{val.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 5. TESTIMONIALS */}
      <section className="py-16 bg-neutral-dark text-accent overflow-hidden relative border-y border-theme-border">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-radial-gradient from-primary/5 via-transparent to-transparent pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-accent mb-2">Store Reviews</h2>
          <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-10">Word of mouth from our regular patrons</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((test) => (
              <div key={test.id} className="bg-theme-card border border-theme-border p-8 rounded-3xl text-left space-y-4 shadow-lg hover:border-primary/50 transition">
                <div className="flex items-center gap-3">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    className="w-12 h-12 rounded-full object-cover border border-primary/30"
                  />
                  <div>
                    <h4 className="font-bold text-theme-text text-sm leading-none">{test.name}</h4>
                    <span className="text-[10px] text-primary font-medium mt-1 block">{test.role}</span>
                  </div>
                </div>
                <ReviewStars rating={test.rating} />
                <p className="text-theme-text/85 text-xs leading-relaxed italic">
                  "{test.comment}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHOLESALE DISTRIBUTOR CTA */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-neutral-dark border border-theme-border text-accent rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Decorative shapes */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-2xl"></div>

          <div className="space-y-4 max-w-xl text-left relative z-10">
            <span className="bg-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-primary/30">
              Bulk Wholesale Program
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight m-0 text-accent leading-tight">
              Expand Your Jewellery Retail Business With Us
            </h2>
            <p className="text-accent/80 text-sm leading-relaxed">
              Become a distributor. We supply wholesale lots to retail stores, boutique owners, and gift galleries across Patan, Gujarat, and nationwide with deep bulk discounts.
            </p>
          </div>

          <div className="relative z-10 flex-shrink-0 w-full sm:w-auto">
            <Link
              to="/wholesale"
              className="w-full sm:w-auto text-center inline-block px-8 py-4 bg-primary hover:bg-primary/95 text-neutral-dark font-bold rounded-2xl shadow-lg transition"
            >
              Submit Bulk Inquiry
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FAQS */}
      <section className="py-16 bg-theme-card border-t border-theme-border text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-theme-text mb-2">Frequently Asked Questions</h2>
          <p className="text-theme-text/70 text-xs sm:text-sm mb-10">Everything you need to know about our jewellery metals, care guidelines, and bulk terms.</p>

          <div className="space-y-4 text-left">
            {faqs.map((faq, idx) => (
              <div key={idx} className="p-6 bg-theme-bg border border-theme-border rounded-3xl">
                <h4 className="font-serif font-bold text-theme-text text-sm sm:text-base mb-2 flex items-start gap-2">
                  <span className="text-primary font-bold">Q.</span>
                  {faq.q}
                </h4>
                <p className="text-theme-text/75 text-xs sm:text-sm leading-relaxed pl-5">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PAYMENT PARTNERS */}
      <section className="py-10 bg-theme-bg border-t border-theme-border text-center">
        <div className="max-w-7xl mx-auto px-4">
          <span className="text-xs uppercase font-extrabold tracking-widest mb-6 block text-theme-text/50">We Accept Secure Payments</span>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-80 hover:opacity-100 transition-opacity duration-300 filter invert dark:invert-0">
            {/* Visa */}
            <svg className="h-6 w-auto" viewBox="0 0 85 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M30 9.5l-2.5 11h-2l2.5-11h2zm7.2 0c-.5-.2-1.3-.4-2.2-.4-2.4 0-4.1 1.3-4.1 3.2 0 1.4 1.2 2.1 2.2 2.6 1 .5 1.3.8 1.3 1.2 0 .6-.8 1-1.5 1-1 0-1.8-.2-2.5-.6l-.3-.2-.4 2.4c.6.3 1.8.6 3 .6 2.5 0 4.1-1.3 4.1-3.3 0-1.1-.6-2-2.1-2.7-.9-.5-1.5-.8-1.5-1.3 0-.5.5-.9 1.5-.9.7 0 1.3.2 1.7.3l.2.1.4-2.3zm6.2 0h-1.6c-.6 0-1.1.4-1.3 1l-3.8 9.5h2.1l.4-1.2h2.6l.2 1.2h1.9l-1.5-10.5zm-2.5 7.1l1.1-3.1.6 3.1h-1.7zm-20.9-7.1L18.4 17.2l-.2-1.1c-.4-1.4-1.6-2.9-3-3.6l1.9 7.5h2.2l3.3-10.5H20z" fill="#D4AF37"/>
              <path d="M13.2 9.5l.1.4 5 9.4-2.5-9.8h-2.6z" fill="#D4AF37"/>
            </svg>

            {/* Mastercard */}
            <svg className="h-7 w-auto" viewBox="0 0 50 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="20" cy="15" r="9" fill="#D4AF37"/>
              <circle cx="30" cy="15" r="9" fill="#D4AF37" fillOpacity="0.65"/>
            </svg>

            {/* UPI Logo */}
            <svg className="h-6 w-auto" viewBox="0 0 60 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="2" y="16" fill="#D4AF37" fontFamily="serif" fontWeight="900" fontStyle="italic" fontSize="16" letterSpacing="-0.5px">UPI</text>
              <path d="M34 16l4-12h3l-4 12h-3z" fill="#D4AF37" />
              <path d="M39 16l4-12h3l-4 12h-3z" fill="#D4AF37" />
            </svg>

            {/* Google Pay */}
            <svg className="h-6 w-auto" viewBox="0 0 65 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="1" y="14" fill="#D4AF37" fontFamily="sans-serif" fontWeight="bold" fontSize="13">Google Pay</text>
            </svg>

            {/* PhonePe */}
            <svg className="h-6 w-auto" viewBox="0 0 90 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="1" y="14" fill="#D4AF37" fontFamily="sans-serif" fontWeight="bold" fontSize="13">PhonePe</text>
            </svg>
          </div>
        </div>
      </section>

    </div>
  );
}
