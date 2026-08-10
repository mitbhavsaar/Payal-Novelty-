import React, { useState, useContext } from 'react';
import { StoreContext } from '../context/StoreContext';
import { Send, FileText, Users, Award, ShieldCheck, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Wholesale() {
  const { submitInquiry } = useContext(StoreContext);

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    mobile: '',
    email: '',
    city: '',
    state: '',
    productRequirement: '',
    quantity: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.fullName || !formData.companyName || !formData.mobile || !formData.email || !formData.city || !formData.state || !formData.productRequirement || !formData.quantity) {
      toast.error('Please fill in all inquiry fields!');
      return;
    }

    if (isNaN(Number(formData.quantity)) || Number(formData.quantity) <= 0) {
      toast.error('Please specify a valid quantity requirement!');
      return;
    }

    submitInquiry(formData);
    setSubmitted(true);
    toast.success('Wholesale Inquiry submitted successfully!');
  };

  return (
    <div className="bg-theme-bg min-h-screen text-left transition-colors duration-300">
      
      {/* Header Banner */}
      <section className="bg-neutral-dark text-accent py-16 px-4 border-b border-theme-border">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Bulk Distributors & Retailers</span>
          <h1 className="text-3xl md:text-5xl font-serif font-black tracking-wide text-accent m-0">
            Wholesale Inquiry Portal
          </h1>
          <p className="text-accent/80 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Register as a regional distributor or request bulk pricing. Access tiered discounts, fast Gujarat-wide shipping, and dedicated dealer catalogs.
          </p>
        </div>
      </section>

      {/* Main Content split */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          
          {/* Why partner benefits */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-2">
              <h2 className="text-2xl font-serif font-bold text-theme-text m-0">Why partner with Payal Novelty?</h2>
              <p className="text-theme-text/70 text-xs sm:text-sm">We provide wholesale merchants with direct-from-source pricing and fast turnaround.</p>
            </div>

            <div className="space-y-6">
              {[
                { title: 'High Margin Tiers', desc: 'Enjoy up to 45% profit margins based on order quantity tiers starting from 100 units.', icon: <Award className="w-5.5 h-5.5 text-primary" /> },
                { title: 'Gujarat & National Logistics', desc: 'Secure transit channels across all districts of Gujarat and major metros in India.', icon: <Users className="w-5.5 h-5.5 text-primary" /> },
                { title: 'Marketing Catalog Sheets', desc: 'Free access to high-res product photos, catalogues, and social banners for your shop.', icon: <FileText className="w-5.5 h-5.5 text-primary" /> },
                { title: 'Plating & Quality Guarantee', desc: 'Dual micro-plating and skin-safe alloys ensure that your customers enjoy durable luxury.', icon: <ShieldCheck className="w-5.5 h-5.5 text-primary" /> }
              ].map((benefit, idx) => (
                <div key={idx} className="flex gap-4 items-start bg-theme-card border border-theme-border p-5 rounded-2xl shadow-sm">
                  <div className="p-3 bg-primary/10 rounded-xl flex-shrink-0">
                    {benefit.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-theme-text text-sm sm:text-base mb-1">{benefit.title}</h4>
                    <p className="text-theme-text/70 text-xs leading-relaxed">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form container */}
          <div className="lg:col-span-3 bg-theme-card border border-theme-border rounded-3xl p-6 sm:p-8 shadow-sm">
            
            {submitted ? (
              <div className="py-12 text-center space-y-6">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto border-4 border-theme-card shadow-xl">
                  <CheckCircle2 size={32} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-serif font-bold text-theme-text m-0">Inquiry Logged</h3>
                  <p className="text-theme-text/70 text-sm max-w-sm mx-auto">
                    Your wholesale query has been saved. A regional sales manager will review your business details and call you back within 24 hours.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: '',
                      companyName: '',
                      mobile: '',
                      email: '',
                      city: '',
                      state: '',
                      productRequirement: '',
                      quantity: ''
                    });
                  }}
                  className="px-6 py-2.5 bg-primary hover:bg-primary/95 text-neutral-dark font-bold rounded-xl text-xs transition"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-theme-border pb-3">
                  <h3 className="text-lg font-serif font-bold text-theme-text m-0">Distributor Registration Form</h3>
                  <span className="text-xs text-theme-text/60 font-medium">Please provide accurate business details for fast pricing dispatch.</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider">Contact Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Jatin Modi"
                      className="w-full px-4 py-3 bg-theme-bg border border-theme-border focus:border-primary focus:outline-none rounded-xl text-xs text-theme-text"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider">Company Name</label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      placeholder="e.g. Modi Gift House"
                      className="w-full px-4 py-3 bg-theme-bg border border-theme-border focus:border-primary focus:outline-none rounded-xl text-xs text-theme-text"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider">Mobile Number</label>
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      placeholder="10-digit mobile phone"
                      className="w-full px-4 py-3 bg-theme-bg border border-theme-border focus:border-primary focus:outline-none rounded-xl text-xs text-theme-text"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="business@company.com"
                      className="w-full px-4 py-3 bg-theme-bg border border-theme-border focus:border-primary focus:outline-none rounded-xl text-xs text-theme-text"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider">City</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      placeholder="e.g. Chanasma"
                      className="w-full px-4 py-3 bg-theme-bg border border-theme-border focus:border-primary focus:outline-none rounded-xl text-xs text-theme-text"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider">State</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      placeholder="e.g. Gujarat"
                      className="w-full px-4 py-3 bg-theme-bg border border-theme-border focus:border-primary focus:outline-none rounded-xl text-xs text-theme-text"
                      required
                    />
                  </div>

                  <div className="space-y-1.5 col-span-1 sm:col-span-2">
                    <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider">Product Requirement Details</label>
                    <input
                      type="text"
                      name="productRequirement"
                      value={formData.productRequirement}
                      onChange={handleInputChange}
                      placeholder="e.g. 50 sets of AD Chokers, 100 pairs of Silver Payal"
                      className="w-full px-4 py-3 bg-theme-bg border border-theme-border focus:border-primary focus:outline-none rounded-xl text-xs text-theme-text"
                      required
                    />
                  </div>

                  <div className="space-y-1.5 col-span-1 sm:col-span-2">
                    <label className="text-xs font-bold text-theme-text/80 uppercase tracking-wider">Estimated Monthly Volume (Quantity in Units)</label>
                    <input
                      type="number"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      placeholder="e.g. 250"
                      className="w-full px-4 py-3 bg-theme-bg border border-theme-border focus:border-primary focus:outline-none rounded-xl text-xs text-theme-text"
                      required
                    />
                  </div>

                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-primary hover:bg-primary/95 text-neutral-dark font-bold rounded-2xl text-xs sm:text-sm transition flex items-center justify-center gap-1.5"
                >
                  <Send size={16} /> Submit Bulk Inquiry
                </button>

              </form>
            )}

          </div>

        </div>
      </section>

    </div>
  );
}
