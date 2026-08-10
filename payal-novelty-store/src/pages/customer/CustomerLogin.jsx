import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { StoreContext } from '../../context/StoreContext';
import { User, Mail, Lock, Phone, MapPin, ArrowRight, Compass } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CustomerLogin() {
  const { customerLogin, customerRegister, currentCustomer } = useContext(StoreContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/customer/dashboard';

  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'
  const [loading, setLoading] = useState(false);

  // Form states
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    name: '',
    email: '',
    password: '',
    mobile: '',
    address: '',
    city: '',
    state: '',
    zip: ''
  });

  useEffect(() => {
    if (currentCustomer) {
      navigate(redirect);
    }
  }, [currentCustomer, navigate, redirect]);

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({ ...registerData, [e.target.name]: e.target.value });
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      toast.error('Please fill in all fields!');
      return;
    }
    setLoading(true);
    try {
      await customerLogin(loginData.email, loginData.password);
      toast.success('Successfully logged in!');
      navigate(redirect);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (!registerData.name || !registerData.email || !registerData.password) {
      toast.error('Name, email, and password are required!');
      return;
    }
    if (registerData.password.length < 6) {
      toast.error('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      await customerRegister(registerData);
      toast.success('Account created successfully!');
      navigate(redirect);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to register account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 text-left font-sans">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl shadow-xl overflow-hidden">
        
        {/* Brand Banner */}
        <div className="bg-neutral-dark text-white p-8 text-center space-y-2 relative border-b border-theme-border">
          <div className="absolute top-3 left-3 bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase flex items-center gap-1 border border-primary/20">
            <Compass size={10} /> Payal Novelty
          </div>
          <h2 className="text-2xl font-serif font-black tracking-tight text-primary m-0 pt-2">Welcome to Payal Novelty</h2>
          <p className="text-accent/80 text-xs font-medium">Premium Luxury Imitation Jewellery Store</p>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-100">
          <button
            onClick={() => setActiveTab('login')}
            className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
              activeTab === 'login'
                ? 'text-primary border-b-2 border-primary font-extrabold'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setActiveTab('register')}
            className={`flex-1 py-4 text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
              activeTab === 'register'
                ? 'text-primary border-b-2 border-primary font-extrabold'
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Create Account
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'login' ? (
            /* Login Form */
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    value={loginData.email}
                    onChange={handleLoginChange}
                    placeholder="name@example.com"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-primary focus:outline-none rounded-xl text-xs"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    name="password"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-primary focus:outline-none rounded-xl text-xs"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-primary hover:bg-primary/90 text-neutral-dark font-bold rounded-2xl text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
              >
                {loading ? 'Authenticating...' : 'Authorize Sign In'} <ArrowRight size={14} />
              </button>
            </form>
          ) : (
            /* Register Form */
            <form onSubmit={handleRegisterSubmit} className="space-y-4 max-h-[420px] overflow-y-auto pr-1">
              
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    name="name"
                    value={registerData.name}
                    onChange={handleRegisterChange}
                    placeholder="Enter full name"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-primary focus:outline-none rounded-xl text-xs"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    name="email"
                    value={registerData.email}
                    onChange={handleRegisterChange}
                    placeholder="name@example.com"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-primary focus:outline-none rounded-xl text-xs"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    name="password"
                    value={registerData.password}
                    onChange={handleRegisterChange}
                    placeholder="Minimum 6 characters"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-primary focus:outline-none rounded-xl text-xs"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Mobile Number (Optional)</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-3.5 w-4 h-4 text-slate-400" />
                  <input
                    type="tel"
                    name="mobile"
                    value={registerData.mobile}
                    onChange={handleRegisterChange}
                    placeholder="10-digit number"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 focus:border-primary focus:outline-none rounded-xl text-xs"
                  />
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3 mt-3">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">Shipping Info (Optional)</p>
                
                <div className="space-y-3">
                  <div className="space-y-1">
                    <input
                      type="text"
                      name="address"
                      value={registerData.address}
                      onChange={handleRegisterChange}
                      placeholder="Street Address"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-primary focus:outline-none rounded-xl text-xs"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      name="city"
                      value={registerData.city}
                      onChange={handleRegisterChange}
                      placeholder="City"
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 focus:border-primary focus:outline-none rounded-xl text-xs"
                    />
                    <input
                      type="text"
                      name="state"
                      value={registerData.state}
                      onChange={handleRegisterChange}
                      placeholder="State"
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 focus:border-primary focus:outline-none rounded-xl text-xs"
                    />
                    <input
                      type="text"
                      name="zip"
                      value={registerData.zip}
                      onChange={handleRegisterChange}
                      placeholder="ZIP"
                      className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 focus:border-primary focus:outline-none rounded-xl text-xs"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-4 py-4 bg-primary hover:bg-primary/90 text-neutral-dark font-bold rounded-2xl text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
              >
                {loading ? 'Creating...' : 'Register Profile'} <ArrowRight size={14} />
              </button>
            </form>
          )}
        </div>

        {/* Back Link */}
        <div className="px-8 pb-8 text-center">
          <Link to="/" className="text-xs font-semibold text-slate-500 hover:text-primary transition">
            ← Back to Customer Store
          </Link>
        </div>

      </div>
    </div>
  );
}
