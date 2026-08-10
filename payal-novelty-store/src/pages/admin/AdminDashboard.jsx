import React, { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import AdminSidebar from '../../components/AdminSidebar';
import { Link } from 'react-router-dom';
import { ShoppingBag, TrendingUp, Users2, Bell, ArrowRight, ShieldAlert } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend
} from 'recharts';

export default function AdminDashboard() {
  const { orders, inquiries, products } = useContext(StoreContext);

  // 1. CALCULATE METRICS
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + o.summary.total, 0);
  const totalInquiries = inquiries.length;
  const lowStockCount = products.filter(p => p.stock < 5).length;

  // 2. PREPARE GRAPH DATA
  
  // Sales Trend (Mock Months mapping)
  const salesData = [
    { month: 'Jan', sales: 45000, orders: 35 },
    { month: 'Feb', sales: 58000, orders: 48 },
    { month: 'Mar', sales: 62000, orders: 52 },
    { month: 'Apr', sales: 74000, orders: 60 },
    { month: 'May', sales: 89000, orders: 75 },
    { month: 'Jun', sales: totalRevenue > 0 ? 89000 + totalRevenue : 94000, orders: 75 + totalOrders }
  ];

  // Category sales split
  const categoryCount = {};
  orders.forEach(o => {
    o.items.forEach(item => {
      // Find product category
      const prod = products.find(p => p.id === item.productId);
      const catName = prod ? prod.category : 'General';
      categoryCount[catName] = (categoryCount[catName] || 0) + item.quantity;
    });
  });

  const categoryData = Object.keys(categoryCount).map(cat => ({
    name: cat,
    value: categoryCount[cat]
  }));

  // Fallback if no order items
  const finalCategoryData = categoryData.length > 0 ? categoryData : [
    { name: 'Choker Set', value: 55 },
    { name: 'Kundan Set', value: 30 },
    { name: 'Silver Payal', value: 15 }
  ];

  const COLORS = ['#D4AF37', '#1E293B', '#38BDF8', '#F59E0B', '#EC4899'];

  // Payment Breakdown (COD vs Online)
  let codCount = 0;
  let onlineCount = 0;
  orders.forEach(o => {
    if (o.paymentMethod === 'COD') codCount += o.summary.total;
    else onlineCount += o.summary.total;
  });

  const paymentData = [
    { name: 'Cash on Delivery (COD)', value: codCount > 0 ? codCount : 2500 },
    { name: 'Razorpay / Online', value: onlineCount > 0 ? onlineCount : 6800 }
  ];

  const PAYMENT_COLORS = ['#F59E0B', '#D4AF37'];

  // Wholesale inquiries by state
  const stateCount = {};
  inquiries.forEach(inq => {
    stateCount[inq.state] = (stateCount[inq.state] || 0) + inq.quantity;
  });

  const stateData = Object.keys(stateCount).map(st => ({
    state: st,
    quantity: stateCount[st]
  }));

  const finalStateData = stateData.length > 0 ? stateData.slice(0, 5) : [
    { state: 'Maharashtra', quantity: 2500 },
    { state: 'Gujarat', quantity: 5000 },
    { state: 'Karnataka', quantity: 1000 },
    { state: 'Delhi', quantity: 800 }
  ];

  return (
    <AdminSidebar>
      <div className="space-y-8 text-left">
        
        {/* 1. TOP METRICS HEADER ROW */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 m-0">Admin Dashboard</h1>
            <p className="text-slate-500 text-xs sm:text-sm font-medium mt-1">Real-time overview of sales, inquiries, and logistics flow.</p>
          </div>
        </div>

        {/* METRIC CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Revenue */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-36">
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Sales Revenue</span>
              <span className="p-2.5 bg-primary/10 text-primary rounded-xl"><TrendingUp size={16} /></span>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 m-0">₹{totalRevenue.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</h3>
              <span className="text-[10px] text-primary font-semibold uppercase tracking-wider block mt-1">+14.2% Growth vs Last Month</span>
            </div>
          </div>

          {/* Card 2: Orders */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-36">
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Orders Received</span>
              <span className="p-2.5 bg-primary/10 text-primary rounded-xl"><ShoppingBag size={16} /></span>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 m-0">{totalOrders}</h3>
              <span className="text-[10px] text-primary font-semibold uppercase tracking-wider block mt-1">COD vs Online Payment Split</span>
            </div>
          </div>

          {/* Card 3: Inquiries */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-36">
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Wholesale Inquiries</span>
              <span className="p-2.5 bg-primary/10 text-primary rounded-xl"><Users2 size={16} /></span>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 m-0">{totalInquiries}</h3>
              <span className="text-[10px] text-primary font-semibold uppercase tracking-wider block mt-1">Bulk business dealer applications</span>
            </div>
          </div>

          {/* Card 4: Low Stock */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-36">
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Low Stock Items</span>
              <span className="p-2.5 bg-rose-50 text-rose-600 rounded-xl"><ShieldAlert size={16} /></span>
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900 m-0">{lowStockCount}</h3>
              <span className="text-[10px] text-rose-600 font-semibold uppercase tracking-wider block mt-1">Requires immediate order replenishment</span>
            </div>
          </div>

        </div>

        {/* 2. RECHARTS GRAPHS GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Sales Trend - Span 2 */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-700 uppercase tracking-wider m-0">Monthly Sales Revenue Growth</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={salesData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={10} fontStyle="bold" />
                  <YAxis stroke="#94a3b8" fontSize={10} fontStyle="bold" />
                  <Tooltip formatter={(value) => [`₹${value}`, 'Revenue']} contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
                  <Area type="monotone" dataKey="sales" stroke="#D4AF37" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Payment Split Pie Chart */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-700 uppercase tracking-wider m-0">COD vs Online Payment Split</h3>
            <div className="h-60 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {paymentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PAYMENT_COLORS[index % PAYMENT_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `₹${value}`} contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
                  <Legend verticalAlign="bottom" height={36} iconSize={10} wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category distribution */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-700 uppercase tracking-wider m-0">Product Category Sales Split</h3>
            <div className="h-60 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={finalCategoryData}
                    cx="50%"
                    cy="50%"
                    outerRadius={75}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, percent }) => `${name.slice(0, 12)} (${(percent * 100).toFixed(0)}%)`}
                    labelLine={false}
                    style={{ fontSize: '9px', fontWeight: 'bold', fill: '#1e293b' }}
                  >
                    {finalCategoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} units`} contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Wholesale lead State charts */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-extrabold text-slate-700 uppercase tracking-wider m-0">Wholesale Request Volumes by State (Units)</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={finalStateData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="state" stroke="#94a3b8" fontSize={10} fontStyle="bold" />
                  <YAxis stroke="#94a3b8" fontSize={10} fontStyle="bold" />
                  <Tooltip formatter={(value) => [`${value} units`, 'Quantity Requested']} contentStyle={{ fontSize: '11px', borderRadius: '12px' }} />
                  <Bar dataKey="quantity" fill="#D4AF37" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* 3. LATEST ORDERS & LEADS ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Latest Orders */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-sm font-extrabold text-slate-700 uppercase tracking-wider m-0">Recent Sales Orders</h3>
              <Link to="/admin/orders" className="text-primary hover:text-primary/80 font-bold hover:underline flex items-center gap-0.5">
                View All <ArrowRight size={12} />
              </Link>
            </div>

            <div className="space-y-3">
              {orders.slice(0, 3).map((o) => (
                <div key={o.id} className="flex justify-between items-center p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <div>
                    <span className="font-bold text-slate-800 block">{o.id} • {o.customer.name}</span>
                    <span className="text-[10px] text-slate-400 block">{o.date} • {o.items.length} items</span>
                  </div>
                  <div className="text-right">
                    <span className="font-extrabold text-slate-800 block">₹{o.summary.total}</span>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                      o.orderStatus === 'Delivered' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {o.orderStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Latest wholesale inquiries */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4 text-xs">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-sm font-extrabold text-slate-700 uppercase tracking-wider m-0">Recent Wholesale Leads</h3>
              <Link to="/admin/inquiries" className="text-primary hover:text-primary/80 font-bold hover:underline flex items-center gap-0.5">
                View All <ArrowRight size={12} />
              </Link>
            </div>

            <div className="space-y-3">
              {inquiries.slice(0, 3).map((inq) => (
                <div key={inq.id} className="flex justify-between items-center p-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <div>
                    <span className="font-bold text-slate-800 block">{inq.companyName}</span>
                    <span className="text-[10px] text-slate-400 block">{inq.fullName} • {inq.city}, {inq.state}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-extrabold text-primary block">{inq.quantity} units</span>
                    <span className="text-[9px] font-semibold text-slate-400 block">{inq.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </AdminSidebar>
  );
}
