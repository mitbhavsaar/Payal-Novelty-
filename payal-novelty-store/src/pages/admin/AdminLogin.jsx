import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, User, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { StoreContext } from '../../context/StoreContext';

export default function AdminLogin() {
  const { fetchAdminData, setIsAdminAuthenticated } = useContext(StoreContext);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      toast.error('Please enter both username and password.');
      return;
    }
    const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
    try {
      const res = await axios.post(`${BACKEND_URL}/api/admin/login`, {
        username,
        password
      });
      localStorage.setItem('payal_admin_token', res.data.token);
      localStorage.setItem('payal_admin_auth', 'true');
      setIsAdminAuthenticated(true);
      await fetchAdminData();
      toast.success('Admin authorized successfully!');
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid admin credentials!');
    }
  };

  return (
    <div className="bg-slate-950 min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 text-left relative overflow-hidden">
      
      {/* Background radial glow using brand primary color */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-md w-full space-y-8 bg-slate-900 border border-slate-800 p-8 sm:p-10 rounded-3xl relative z-10 text-white shadow-2xl">
        
        {/* Back Link */}
        <button
          onClick={() => navigate('/')}
          className="text-xs font-bold text-primary hover:text-primary/80 flex items-center gap-1 hover:underline cursor-pointer"
        >
          <ArrowLeft size={14} /> Back to Customer Store
        </button>

        <div className="text-center space-y-2">
          <span className="bg-primary/10 text-primary font-extrabold text-[10px] uppercase tracking-widest px-3 py-1.5 rounded-full border border-primary/20">
            Control Center
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight m-0 text-white">Admin Portal Access</h2>
          <p className="text-slate-400 text-xs sm:text-sm">Please log in to manage products, orders, and review analytics.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Username</label>
            <div className="relative">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
                className="w-full pl-9 pr-4 py-3 bg-slate-950 border border-slate-800 focus:border-primary text-white focus:outline-none rounded-xl text-xs"
                required
              />
              <User className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">Password</label>
            <div className="relative">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-4 py-3 bg-slate-950 border border-slate-800 focus:border-primary text-white focus:outline-none rounded-xl text-xs"
                required
              />
              <Lock className="absolute left-3 top-3.5 w-4 h-4 text-slate-500" />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-primary hover:bg-primary/95 text-neutral-dark font-bold rounded-xl text-xs sm:text-sm transition shadow-lg shadow-primary/10 cursor-pointer"
          >
            Authorize Connection
          </button>

        </form>

      </div>
    </div>
  );
}
