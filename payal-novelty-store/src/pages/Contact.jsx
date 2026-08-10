import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    subject: '',
    message: ''
  });

  const [warnings, setWarnings] = useState({
    name: '',
    email: '',
    subject: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    let val = value;
    let warningMsg = '';

    if (name === 'name') {
      // Allow only alphabets and spaces
      if (/[^a-zA-Z\s]/.test(val)) {
        warningMsg = 'Full Name can only contain alphabets and spaces.';
      }
      setWarnings(prev => ({ ...prev, name: warningMsg }));
    }

    if (name === 'email') {
      // Check for capital letters
      if (/[A-Z]/.test(val)) {
        warningMsg = 'Email address must be in lowercase only.';
      }
      // Force lowercase representation
      val = val.toLowerCase();
      setWarnings(prev => ({ ...prev, email: warningMsg }));
    }

    if (name === 'mobile') {
      // Allow only numeric characters (strip non-numeric characters)
      val = val.replace(/[^0-9]/g, '');
    }

    if (name === 'subject') {
      // Allow only alphabets and spaces
      if (/[^a-zA-Z\s]/.test(val)) {
        warningMsg = 'Subject can only contain alphabets and spaces.';
      }
      setWarnings(prev => ({ ...prev, subject: warningMsg }));
    }

    setFormData({ ...formData, [name]: val });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please enter name, email, and message!');
      return;
    }
    if (warnings.name || warnings.email || warnings.subject) {
      toast.error('Please resolve the warnings before sending your message.');
      return;
    }
    if (/[^a-zA-Z\s]/.test(formData.name)) {
      toast.error('Full Name can only contain alphabets and spaces!');
      return;
    }
    if (formData.subject && /[^a-zA-Z\s]/.test(formData.subject)) {
      toast.error('Subject can only contain alphabets and spaces!');
      return;
    }
    toast.success('Your message has been dispatched to Customer Support!');
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    toast.success('Opening secure WhatsApp API line (+91 98251 23456)...');
    window.open('https://wa.me/919825123456?text=Hello%20Payal%20Novelty%20Support', '_blank');
  };

  return (
    <div className="bg-theme-bg min-h-screen text-left transition-colors duration-300">
      
      {/* Hero Header */}
      <section className="bg-neutral-dark text-accent py-16 px-4 border-b border-theme-border">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Reach Out Anytime</span>
          <h1 className="text-3xl md:text-5xl font-serif font-black tracking-wide text-accent m-0">
            Contact Support & Store
          </h1>
          <p className="text-accent/80 text-sm md:text-base max-w-xl mx-auto">
            Have questions about an order, jewellery care, or custom wholesale terms? Contact our Chanasma store.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          
          {/* Support Info Panel */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-serif font-bold text-theme-text m-0">Our Store Location</h2>
            <p className="text-theme-text/80 text-xs sm:text-sm leading-relaxed">
              We operate our retail store and distribution center from the historic market of Chanasma in Dist. Patan, Gujarat.
            </p>

            <div className="space-y-4 text-xs sm:text-sm text-theme-text">
              
              {/* Address */}
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Payal+Novelty+Main+Bazar+Chanasma+Gujarat"
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-4 items-start bg-theme-card border border-theme-border p-5 rounded-2xl cursor-pointer hover:border-primary transition-all duration-300"
              >
                <div className="p-3 bg-primary/10 text-primary rounded-xl mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-theme-text mb-1 flex items-center gap-1">
                    Store Address <span className="text-[10px] text-primary">(Get Directions)</span>
                  </h4>
                  <p className="text-theme-text/70 leading-relaxed text-xs">
                    Main Bazar, Chanasma, Dist. Patan, Gujarat - 384220
                  </p>
                </div>
              </a>

              {/* Call support */}
              <div className="flex gap-4 items-start bg-theme-card border border-theme-border p-5 rounded-2xl">
                <div className="p-3 bg-primary/10 text-primary rounded-xl mt-0.5">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-theme-text mb-1">Phone Numbers</h4>
                  <p className="text-theme-text/70 text-xs">Retail Support: +91 98251 23456</p>
                  <p className="text-theme-text/70 text-xs">Wholesale Support: +91 98251 23488</p>
                </div>
              </div>

              {/* Email support */}
              <div className="flex gap-4 items-start bg-theme-card border border-theme-border p-5 rounded-2xl">
                <div className="p-3 bg-primary/10 text-primary rounded-xl mt-0.5">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-theme-text mb-1">Email Inquiries</h4>
                  <p className="text-theme-text/70 text-xs">Customer Support: info@payalnovelty.com</p>
                  <p className="text-theme-text/70 text-xs">Wholesale Deals: wholesale@payalnovelty.com</p>
                </div>
              </div>

              {/* Hours support */}
              <div className="flex gap-4 items-start bg-theme-card border border-theme-border p-5 rounded-2xl">
                <div className="p-3 bg-primary/10 text-primary rounded-xl mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-theme-text mb-1">Store Hours</h4>
                  <p className="text-theme-text/70 text-xs">Monday - Saturday: 9:35 AM - 7:30 PM IST</p>
                  <p className="text-theme-text/70 text-xs">Sunday: Closed (Online Catalog Active)</p>
                </div>
              </div>

            </div>

            {/* Quick WhatsApp CTA */}
            <button
              onClick={handleWhatsApp}
              className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-2xl text-xs sm:text-sm transition shadow-lg flex items-center justify-center gap-2 border border-green-600/10"
            >
              <MessageCircle size={18} /> Chat live on WhatsApp
            </button>
          </div>

          {/* Form and Map Panel */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Form */}
            <div className="bg-theme-card border border-theme-border rounded-3xl p-6 sm:p-8 shadow-sm">
              {submitted ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-theme-text">Thank You!</h3>
                  <p className="text-theme-text/70 text-xs max-w-xs mx-auto">
                    Your message was logged. Our jewellery support representatives will review it and reply within 12 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', mobile: '', subject: '', message: '' });
                    }}
                    className="px-6 py-2 bg-primary text-neutral-dark font-bold rounded-xl text-xs"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="text-lg font-serif font-bold text-theme-text border-b border-theme-border pb-3 m-0">Send a Message</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your full name"
                        className={`w-full px-4 py-3 bg-theme-bg border focus:outline-none rounded-xl text-xs text-theme-text ${warnings.name ? 'border-red-500 focus:border-red-500' : 'border-theme-border focus:border-primary'}`}
                        required
                      />
                      {warnings.name && (
                        <p className="text-[10px] text-red-500 font-semibold mt-1">{warnings.name}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="name@example.com"
                        className={`w-full px-4 py-3 bg-theme-bg border focus:outline-none rounded-xl text-xs text-theme-text ${warnings.email ? 'border-red-500 focus:border-red-500' : 'border-theme-border focus:border-primary'}`}
                        required
                      />
                      {warnings.email && (
                        <p className="text-[10px] text-red-500 font-semibold mt-1">{warnings.email}</p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider">Mobile (Optional)</label>
                      <input
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleInputChange}
                        placeholder="Mobile number"
                        className="w-full px-4 py-3 bg-theme-bg border border-theme-border focus:border-primary focus:outline-none rounded-xl text-xs text-theme-text"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        placeholder="Subject of message"
                        className={`w-full px-4 py-3 bg-theme-bg border focus:outline-none rounded-xl text-xs text-theme-text ${warnings.subject ? 'border-red-500 focus:border-red-500' : 'border-theme-border focus:border-primary'}`}
                      />
                      {warnings.subject && (
                        <p className="text-[10px] text-red-500 font-semibold mt-1">{warnings.subject}</p>
                      )}
                    </div>

                    <div className="space-y-1.5 col-span-1 sm:col-span-2">
                      <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider">Message Description</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="How can we help you today?"
                        rows={4}
                        className="w-full px-4 py-3 bg-theme-bg border border-theme-border focus:border-primary focus:outline-none rounded-xl text-xs text-theme-text resize-none"
                        required
                      />
                    </div>

                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-primary hover:bg-primary/95 text-neutral-dark font-bold rounded-2xl text-xs sm:text-sm transition flex items-center justify-center gap-1.5"
                  >
                    <Send size={15} /> Send Message
                  </button>

                </form>
              )}
            </div>

            {/* Mock Map Card */}
            <div className="bg-theme-card border border-theme-border rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-serif font-bold text-theme-text m-0">Payal Novelty Store Locator Map</h4>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Payal+Novelty+Main+Bazar+Chanasma+Gujarat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline text-xs font-bold flex items-center gap-1"
                >
                  Open in Google Maps
                </a>
              </div>
              
              {/* Visual Mock Map Graphic */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Payal+Novelty+Main+Bazar+Chanasma+Gujarat"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-theme-bg rounded-2xl border border-theme-border h-64 overflow-hidden relative flex items-center justify-center cursor-pointer hover:border-primary transition-all duration-300 group"
              >
                {/* Visual grid lines to mock a map */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--theme-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--theme-border)_1px,transparent_1px)] bg-[size:30px_30px] opacity-20 group-hover:opacity-30 transition-opacity"></div>
                
                {/* Route markers */}
                <div className="absolute top-1/3 left-1/4 w-12 h-0.5 bg-primary/20"></div>
                <div className="absolute top-1/2 left-1/2 w-0.5 h-16 bg-primary/20"></div>

                {/* Main Marker */}
                <div className="relative z-10 flex flex-col items-center gap-1 bg-theme-card p-3 rounded-2xl border border-theme-border shadow-lg -translate-y-4 group-hover:scale-105 transition-transform duration-300">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-neutral-dark border-2 border-theme-card shadow animate-bounce">
                    <MapPin size={12} className="fill-neutral-dark" />
                  </div>
                  <span className="font-serif font-bold text-[10px] text-theme-text">PAYAL NOVELTY</span>
                  <span className="text-[8px] text-theme-text/60">Main Bazar, Chanasma</span>
                </div>

                <div className="absolute bottom-3 right-3 bg-theme-card px-2 py-1 border border-theme-border rounded-lg text-[9px] text-theme-text/60 font-semibold uppercase tracking-wider group-hover:text-primary transition-colors">
                  Click to Navigate 📍
                </div>
              </a>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
