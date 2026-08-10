import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Truck, RotateCcw, ShieldCheck, FileText, CheckCircle, Mail, Phone } from 'lucide-react';

export default function Policies() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('shipping');

  // Set active tab based on pathname or query parameters
  useEffect(() => {
    const path = location.pathname.toLowerCase();
    if (path.includes('shipping')) {
      setActiveTab('shipping');
    } else if (path.includes('refund') || path.includes('return')) {
      setActiveTab('returns');
    } else if (path.includes('privacy')) {
      setActiveTab('privacy');
    } else if (path.includes('terms')) {
      setActiveTab('terms');
    } else {
      const params = new URLSearchParams(location.search);
      const tab = params.get('tab');
      if (tab && ['shipping', 'returns', 'privacy', 'terms'].includes(tab)) {
        setActiveTab(tab);
      }
    }
  }, [location]);

  const tabs = [
    { id: 'shipping', name: 'Shipping Policy', icon: Truck },
    { id: 'returns', name: 'Return & Refund Policy', icon: RotateCcw },
    { id: 'privacy', name: 'Privacy Policy', icon: ShieldCheck },
    { id: 'terms', name: 'Terms & Conditions', icon: FileText },
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-left">
      {/* Page Header */}
      <section className="bg-neutral-dark text-white py-12 px-4 text-center border-b border-theme-border">
        <div className="max-w-4xl mx-auto space-y-3">
          <span className="text-primary font-bold uppercase tracking-widest text-xs">Customer Service Hub</span>
          <h1 className="text-3xl md:text-4xl font-serif font-black tracking-tight text-primary m-0">
            Policies & Support
          </h1>
          <p className="text-accent text-xs sm:text-sm max-w-xl mx-auto">
            Everything you need to know about our jewelry shipping, quality standards, security protocols, and terms.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Tab Selector */}
          <div className="md:col-span-1 space-y-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                   key={tab.id}
                   onClick={() => setActiveTab(tab.id)}
                   className={`w-full flex items-center gap-3 px-5 py-4 rounded-2xl text-xs sm:text-sm font-bold transition-all text-left ${
                    isActive
                      ? 'bg-teal-600 text-white shadow-md shadow-teal-600/10'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-teal-600'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {tab.name}
                </button>
              );
            })}

            {/* Quick Contact Box */}
            <div className="mt-8 p-6 bg-white border border-slate-200 rounded-3xl space-y-4">
              <h4 className="font-extrabold text-teal-950 text-sm m-0">Need Quick Help?</h4>
              <p className="text-slate-500 text-[11px] leading-relaxed">
                Our customer care support team is active Monday to Saturday from 9 AM to 6 PM.
              </p>
              <div className="space-y-2.5 pt-2 border-t border-slate-100 font-sans">
                <a href="mailto:info@payalnovelty.com" className="flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-teal-600">
                  <Mail className="w-3.5 h-3.5 text-teal-600" />
                  info@payalnovelty.com
                </a>
                <a href="tel:+919825123456" className="flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-teal-600">
                  <Phone className="w-3.5 h-3.5 text-teal-600" />
                  +91 98251 23456
                </a>
              </div>
            </div>
          </div>

          {/* Content Pane */}
          <div className="md:col-span-3 bg-white border border-slate-200 p-8 sm:p-10 rounded-3xl shadow-sm min-h-[400px]">
            {activeTab === 'shipping' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-teal-950 m-0">Shipping & Delivery Policy</h2>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1">Updated on June 2026</p>
                </div>
                
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  At Payal Novelty, we ensure that your exquisite handcrafted American Diamond chokers, Kundan sets, anklets, and other luxury imitation jewellery items reach your doorstep in pristine condition. All jewellery items are packaged in luxury padded boxes and bubble wrap wrappers to prevent transit damage or metal oxidation.
                </p>

                <div className="space-y-4">
                  <h3 className="text-base font-extrabold text-teal-900 m-0">Key Delivery Guidelines:</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      'Free Delivery on all orders above ₹499 (Standard rate of ₹50 otherwise).',
                      'Average dispatch time is 24-48 hours from order placement.',
                      'Delivery takes 3-5 business days for major Indian metros and 5-7 days for tier-2/3 towns.',
                      'Full tracking coordinates are shared via SMS and Email once dispatched.',
                      'Cash on Delivery (COD) orders require a quick OTP verification call on your registered phone.',
                      'We use premium logistics networks including BlueDart, Delhivery, and Xpressbees.'
                    ].map((bullet, idx) => (
                      <div key={idx} className="flex gap-2">
                        <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-slate-600 leading-relaxed">{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-slate-500 text-[11px] leading-relaxed border-t border-slate-100 pt-4">
                  *Note: Weather discrepancies or festive season peaks may occasionally impact dispatch timelines. We appreciate your patience and support.
                </p>
              </div>
            )}

            {activeTab === 'returns' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-teal-950 m-0">Return, Exchange & Refund Policy</h2>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1">Updated on June 2026</p>
                </div>

                <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-900 text-xs sm:text-sm leading-relaxed">
                  <strong>Jewellery Hygiene Warning:</strong> Due to health, sanitation, and hygiene standards associated with luxury imitation jewellery, we cannot accept returns or exchanges on items that have been worn, unsealed, or customized.
                </div>

                <div className="space-y-4">
                  <h3 className="text-base font-extrabold text-teal-900 m-0">Eligible Cases for Return & Refund:</h3>
                  <ul className="space-y-3 pl-0 list-none">
                    {[
                      {
                        title: 'Transit Damages or Missing Components',
                        desc: 'If you receive products with broken links, missing diamonds, or cracked stones, please report it within 48 hours of delivery.'
                      },
                      {
                        title: 'Incorrect Items Received',
                        desc: 'If the items delivered do not match the invoice or your online order, we will dispatch the correct replacement immediately at no extra charge.'
                      },
                      {
                        title: 'Unboxing Video Requirement',
                        desc: 'To process damage claims smoothly, we request a brief unboxing video showing the shipping label and the condition of the physical item.'
                      }
                    ].map((item, idx) => (
                      <li key={idx} className="space-y-1">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-800 flex items-center gap-2 m-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-600"></span>
                          {item.title}
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed pl-3.5">{item.desc}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 border-t border-slate-100 pt-4">
                  <h3 className="text-sm font-extrabold text-teal-900 m-0">Refund Timelines:</h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    Once our claims team approves a return, the refund is initiated directly:
                  </p>
                  <ul className="text-xs text-slate-600 list-disc pl-5 space-y-1">
                    <li>Prepaid Orders: Refund credited to source credit/debit card, net banking, or wallet within 5-7 business days.</li>
                    <li>COD Orders: Refund paid via UPI transfer or bank account details shared by the customer within 4-6 business days.</li>
                  </ul>
                </div>
              </div>
            )}

            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-teal-950 m-0">Privacy & Data Security Policy</h2>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1">Updated on June 2026</p>
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Your privacy is of paramount importance to Payal Novelty. This policy explains what information we collect when you order jewellery items or submit wholesale inquiries, and how we protect it.
                </p>

                <div className="space-y-4">
                  <h3 className="text-base font-extrabold text-teal-900 m-0">How We Protect & Use Your Data:</h3>
                  <div className="grid grid-cols-1 gap-4">
                    {[
                      {
                        title: 'Secure Checkout Transactions',
                        desc: 'All payments are handled by certified, encrypted gateways (Razorpay Secure / Visa / Mastercard PCI-DSS compliant standards). We never collect or store your card CVVs or bank credentials.'
                      },
                      {
                        title: 'Wholesale & Retail Registration',
                        desc: 'Contact details, business license/GST numbers, and addresses collected during inquiries are strictly secured and used solely for authenticating merchant partnerships.'
                      },
                      {
                        title: 'Zero Third-Party Advertising sharing',
                        desc: 'We do not trade, lease, or sell your emails, mobile numbers, or browsing patterns to data-brokers or external marketers. Your details are only shared with courier partners to facilitate shipping.'
                      }
                    ].map((item, idx) => (
                      <div key={idx} className="p-4 bg-slate-50 rounded-2xl border border-slate-150 space-y-1">
                        <h4 className="text-xs sm:text-sm font-bold text-teal-950 m-0">{item.title}</h4>
                        <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'terms' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-teal-950 m-0">Terms & Conditions of Service</h2>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1">Updated on June 2026</p>
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Welcome to Payal Novelty. By using this website, ordering our luxury imitation jewellery sets, or submitting bulk applications, you agree to comply with the terms specified below.
                </p>

                <div className="space-y-4">
                  <h3 className="text-base font-extrabold text-teal-900 m-0">Core Agreements:</h3>
                  <ul className="space-y-3.5 list-none pl-0">
                    {[
                      {
                        title: 'Product Materials & Care Recommendations',
                        desc: 'Payal Novelty items are crafted with gold/silver plating, AAA-grade American Diamonds, and delicate pearls. While lead and nickel-free to prevent skin allergies, we advise customers with highly sensitive skin to wear for short durations initially. Store in airtight boxes to prevent oxidation.'
                      },
                      {
                        title: 'Imitation Jewellery Disclaimers',
                        desc: 'Product benefits, weight, and visual representations shared on this portal are approximate. The gold foil and lacquer look replicates traditional Indian jewellery, but these do not hold real precious metal value.'
                      },
                      {
                        title: 'Wholesale Application Integrity',
                        desc: 'Merchant accounts and distributor pricing requests submitted through the wholesale system are subject to physical business authentication and licensing verification by our corporate office before access is approved.'
                      }
                    ].map((item, idx) => (
                      <li key={idx} className="space-y-1">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-800 m-0">{item.title}</h4>
                        <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
