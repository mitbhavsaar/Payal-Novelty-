import React, { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import AdminSidebar from '../../components/AdminSidebar';
import { User, DollarSign, ShoppingCart, Award } from 'lucide-react';

export default function AdminCustomers() {
  const { orders } = useContext(StoreContext);

  // Aggregate customer details from all orders
  const customerMap = {};

  orders.forEach((o) => {
    const email = o.customer.email.trim().toLowerCase();
    if (!customerMap[email]) {
      customerMap[email] = {
        name: o.customer.name,
        email: o.customer.email,
        mobile: o.customer.mobile,
        city: o.customer.city,
        state: o.customer.state,
        zip: o.customer.zip,
        orderCount: 0,
        totalSpend: 0,
        lastOrderDate: o.date
      };
    }

    customerMap[email].orderCount += 1;
    customerMap[email].totalSpend += o.summary.total;
    // Keep track of latest order date
    if (new Date(o.date) > new Date(customerMap[email].lastOrderDate)) {
      customerMap[email].lastOrderDate = o.date;
    }
  });

  const customerList = Object.values(customerMap);

  return (
    <AdminSidebar>
      <div className="space-y-6">
        
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-teal-950 m-0">Customer Database</h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">Review registered client details, verify individual shopping logs, and monitor high-value repeat buyers.</p>
          </div>
        </div>

        {/* Customer Metrics Brief */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Total Registered Customers</span>
              <span className="text-2xl font-black text-teal-950">{customerList.length}</span>
            </div>
            <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl">
              <User size={20} />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Repeat Buyers (2+ Orders)</span>
              <span className="text-2xl font-black text-teal-950">{customerList.filter(c => c.orderCount > 1).length}</span>
            </div>
            <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl">
              <Award size={20} />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">Average Customer spend</span>
              <span className="text-2xl font-black text-teal-950">
                ₹{customerList.length > 0 ? (customerList.reduce((sum, c) => sum + c.totalSpend, 0) / customerList.length).toFixed(2) : '0.00'}
              </span>
            </div>
            <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl">
              <ShoppingCart size={20} />
            </div>
          </div>
        </div>

        {/* Customer Table Card */}
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-slate-700">
              
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-6 py-4">Customer Name</th>
                  <th className="px-6 py-4">Email Address</th>
                  <th className="px-6 py-4">Contact Phone</th>
                  <th className="px-6 py-4">Location</th>
                  <th className="px-6 py-4 text-center">Orders Placed</th>
                  <th className="px-6 py-4 text-right">Lifetime Spend</th>
                  <th className="px-6 py-4 text-right">Last Purchase</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {customerList.map((c, idx) => {
                  const isRepeatBuyer = c.orderCount > 1;

                  return (
                    <tr key={idx} className="hover:bg-slate-50/50 transition">
                      
                      {/* Name & Badge */}
                      <td className="px-6 py-4 whitespace-nowrap font-bold text-teal-950">
                        <div className="flex items-center gap-2">
                          <span>{c.name}</span>
                          {isRepeatBuyer && (
                            <span className="bg-teal-105 text-teal-700 font-bold text-[8px] uppercase tracking-wider px-2 py-0.5 rounded-full border border-teal-200 animate-pulse">
                              Repeat Buyer
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Email */}
                      <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-semibold">
                        {c.email}
                      </td>

                      {/* Phone */}
                      <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-medium">
                        {c.mobile}
                      </td>

                      {/* City State */}
                      <td className="px-6 py-4 whitespace-nowrap text-slate-500">
                        {c.city}, {c.state}
                      </td>

                      {/* Orders Count */}
                      <td className="px-6 py-4 text-center whitespace-nowrap font-bold text-slate-800">
                        {c.orderCount}
                      </td>

                      {/* Lifetime Spend */}
                      <td className="px-6 py-4 text-right whitespace-nowrap font-black text-teal-950">
                        ₹{c.totalSpend.toFixed(2)}
                      </td>

                      {/* Last order date */}
                      <td className="px-6 py-4 text-right whitespace-nowrap text-slate-400 font-semibold">
                        {c.lastOrderDate}
                      </td>

                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>
        </div>

      </div>
    </AdminSidebar>
  );
}
