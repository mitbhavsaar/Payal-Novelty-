import React, { useContext, useState } from 'react';
import { StoreContext } from '../../context/StoreContext';
import AdminSidebar from '../../components/AdminSidebar';
import { FileText, Phone, Mail, User, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminInquiries() {
  const { inquiries, updateInquiryStatus } = useContext(StoreContext);
  const [filter, setFilter] = useState('All');

  const filteredInquiries = inquiries.filter((inq) => {
    if (filter === 'All') return true;
    return inq.status === filter;
  });

  const handleStatusChange = (id, newStatus) => {
    updateInquiryStatus(id, newStatus);
    toast.success(`Inquiry status updated to ${newStatus}!`);
  };

  const handleSimulateContact = (method, emailOrPhone) => {
    toast.success(`Simulating B2B Sales response via ${method} (${emailOrPhone})...`);
  };

  return (
    <AdminSidebar>
      <div className="space-y-6">
        
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-teal-950 m-0">Wholesale Inquiries</h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">Review bulk distributor requirements, follow up with business leads, and approve dealer applications.</p>
          </div>
        </div>

        {/* Filters Row */}
        <div className="flex border-b border-slate-200 gap-2 overflow-x-auto pb-1.5">
          {['All', 'New', 'In Discussion', 'Approved', 'Rejected'].map((status) => {
            const count = status === 'All' ? inquiries.length : inquiries.filter(inq => inq.status === status).length;
            return (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex-shrink-0 flex items-center gap-1.5 ${
                  filter === status
                    ? 'bg-teal-600 text-white shadow-md shadow-teal-600/10'
                    : 'text-slate-600 bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <span>{status}</span>
                <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                  filter === status ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Inquiries Table Card */}
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-slate-700">
              
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-6 py-4">Inquiry ID</th>
                  <th className="px-6 py-4">Company Details</th>
                  <th className="px-6 py-4">State & City</th>
                  <th className="px-6 py-4">Requirements</th>
                  <th className="px-6 py-4 text-center">Volume (Units)</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4 text-right">Quick Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredInquiries.map((inq) => {
                  return (
                    <tr key={inq.id} className="hover:bg-slate-50/50 transition">
                      
                      {/* ID */}
                      <td className="px-6 py-4 whitespace-nowrap font-extrabold text-teal-950">
                        {inq.id}
                      </td>

                      {/* Company & Name */}
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-800 block">{inq.companyName}</span>
                        <span className="text-[10px] text-slate-400 font-semibold block flex items-center gap-1">
                          <User size={10} /> {inq.fullName}
                        </span>
                      </td>

                      {/* State */}
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-500">
                        {inq.city}, {inq.state}
                      </td>

                      {/* Products */}
                      <td className="px-6 py-4 text-slate-600 max-w-[200px] truncate font-semibold">
                        {inq.productRequirement}
                      </td>

                      {/* Volume */}
                      <td className="px-6 py-4 text-center whitespace-nowrap font-black text-teal-950">
                        {inq.quantity.toLocaleString()}
                      </td>

                      {/* Status select dropdown */}
                      <td className="px-6 py-4 text-center whitespace-nowrap">
                        <select
                          value={inq.status}
                          onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                          className={`text-[11px] font-bold py-1.5 px-3 rounded-xl focus:outline-none border ${
                            inq.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            inq.status === 'In Discussion' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' :
                            inq.status === 'New' ? 'bg-slate-50 text-slate-700 border-slate-200' : 'bg-rose-50 text-rose-700 border-rose-200'
                          }`}
                        >
                          <option value="New">New</option>
                          <option value="In Discussion">In Discussion</option>
                          <option value="Approved">Approved</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => handleSimulateContact('Call', inq.mobile)}
                            className="p-2 border border-slate-200 hover:border-teal-500 text-slate-500 hover:text-teal-600 rounded-xl transition"
                            title="Call Distributor"
                          >
                            <Phone size={13} />
                          </button>
                          <button
                            onClick={() => handleSimulateContact('Email', inq.email)}
                            className="p-2 border border-slate-200 hover:border-teal-500 text-slate-500 hover:text-teal-600 rounded-xl transition"
                            title="Email Distributor"
                          >
                            <Mail size={13} />
                          </button>
                        </div>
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
