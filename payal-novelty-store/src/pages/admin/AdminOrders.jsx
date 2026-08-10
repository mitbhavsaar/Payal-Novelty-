import React, { useContext, useState } from 'react';
import { StoreContext } from '../../context/StoreContext';
import AdminSidebar from '../../components/AdminSidebar';
import { Eye, Check, X, Printer, Phone, Mail, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminOrders() {
  const { orders, updateOrderStatus } = useContext(StoreContext);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [statusFilter, setStatusFilter] = useState('All');

  // Filter orders
  const filteredOrders = orders.filter((o) => {
    if (statusFilter === 'All') return true;
    return o.orderStatus === statusFilter;
  });

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
    toast.success(`Order ${orderId} marked as ${newStatus}!`);
  };

  const handlePrintInvoice = () => {
    toast.success('Initiating invoice print dialog...');
    window.print();
  };

  return (
    <AdminSidebar>
      <div className="space-y-6">
        
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-teal-950 m-0">Order Management</h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">Review customer sales invoices, update delivery statuses, and track payment conditions.</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex border-b border-slate-200 gap-2 overflow-x-auto pb-1.5">
          {['All', 'Pending', 'Processing', 'Shipped', 'Delivered'].map((status) => {
            const count = status === 'All' ? orders.length : orders.filter(o => o.orderStatus === status).length;
            return (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex-shrink-0 flex items-center gap-1.5 ${
                  statusFilter === status
                    ? 'bg-teal-600 text-white shadow-md shadow-teal-600/10'
                    : 'text-slate-600 bg-white hover:bg-slate-50 border border-slate-200'
                }`}
              >
                <span>{status}</span>
                <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                  statusFilter === status ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Orders Table Card */}
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-slate-700">
              
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-6 py-4">Order ID</th>
                  <th className="px-6 py-4">Customer Details</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Payment Method</th>
                  <th className="px-6 py-4">Grand Total</th>
                  <th className="px-6 py-4 text-center">Delivery Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredOrders.map((o) => {
                  return (
                    <tr key={o.id} className="hover:bg-slate-50/50 transition">
                      
                      {/* Order ID */}
                      <td className="px-6 py-4 whitespace-nowrap font-extrabold text-teal-950">
                        {o.id}
                      </td>

                      {/* Customer info */}
                      <td className="px-6 py-4">
                        <span className="font-bold text-slate-800 block">{o.customer.name}</span>
                        <span className="text-[10px] text-slate-400 font-semibold block">{o.customer.city}, {o.customer.state}</span>
                      </td>

                      {/* Date */}
                      <td className="px-6 py-4 whitespace-nowrap text-slate-500 font-medium">
                        {o.date}
                      </td>

                      {/* Payment */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-bold text-slate-800 block">{o.paymentMethod}</span>
                        <span className={`text-[9px] font-bold uppercase tracking-widest ${
                          o.paymentStatus === 'Paid' ? 'text-teal-600' : 'text-amber-500'
                        }`}>
                          {o.paymentStatus}
                        </span>
                      </td>

                      {/* Total */}
                      <td className="px-6 py-4 whitespace-nowrap font-black text-slate-800">
                        ₹{o.summary.total.toFixed(2)}
                      </td>

                      {/* Dropdown status update */}
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <select
                          value={o.orderStatus}
                          onChange={(e) => handleStatusChange(o.id, e.target.value)}
                          className={`text-[11px] font-bold py-1.5 px-3 rounded-xl focus:outline-none border ${
                            o.orderStatus === 'Delivered' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            o.orderStatus === 'Shipped' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' :
                            o.orderStatus === 'Processing' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Processing">Processing</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>

                      {/* View Invoice */}
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <button
                          onClick={() => { setSelectedOrder(o); setShowInvoiceModal(true); }}
                          className="px-4 py-2 border border-slate-200 hover:border-teal-500 text-slate-600 hover:text-teal-600 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ml-auto"
                        >
                          <Eye size={13} /> Invoice
                        </button>
                      </td>

                    </tr>
                  );
                })}
              </tbody>

            </table>
          </div>
        </div>

      </div>

      {/* DETAILED TAX INVOICE MODAL */}
      {showInvoiceModal && selectedOrder && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-3xl shadow-2xl overflow-hidden max-h-[95vh] flex flex-col justify-between">
            
            {/* Modal Header */}
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center no-print">
              <span className="font-extrabold text-slate-700 text-sm">Tax Receipt Invoice</span>
              <div className="flex gap-2">
                <button
                  onClick={handlePrintInvoice}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl text-xs transition flex items-center gap-1"
                >
                  <Printer size={13} /> Print Invoice
                </button>
                <button
                  onClick={() => { setShowInvoiceModal(false); setSelectedOrder(null); }}
                  className="p-2 hover:bg-slate-200 rounded-lg transition"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Printable Invoice Body */}
            <div id="printable-invoice-area" className="p-8 sm:p-12 overflow-y-auto space-y-8 text-left bg-white text-slate-800">
              
              {/* Branding and invoice codes */}
              <div className="flex flex-col sm:flex-row justify-between items-start gap-6 border-b border-slate-200 pb-6">
                
                {/* Brand Details */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-teal-600 text-white p-2 rounded-xl font-bold text-sm tracking-wider">PN</span>
                    <span className="font-extrabold text-xl tracking-tight text-teal-950">PAYAL NOVELTY</span>
                  </div>
                  <div className="text-[10px] text-slate-400 space-y-0.5 leading-relaxed">
                    <p className="flex items-center gap-1"><MapPin size={10} /> Main Bazar, Chanasma, Dist. Patan, Gujarat - 384220</p>
                    <p className="flex items-center gap-1"><Phone size={10} /> Support Line: +91 98251 23456</p>
                    <p className="flex items-center gap-1"><Mail size={10} /> Email: info@payalnovelty.com</p>
                    <p className="font-semibold text-slate-600 uppercase tracking-widest text-[9px] mt-1">GSTIN: 24AAFCP9201L1ZS</p>
                  </div>
                </div>

                {/* Receipt Codes */}
                <div className="text-left sm:text-right space-y-1">
                  <span className="bg-teal-50 text-teal-700 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-teal-100">
                    Tax Invoice
                  </span>
                  <h3 className="text-xl font-black text-slate-800 m-0 pt-1">{selectedOrder.id}</h3>
                  <p className="text-[11px] text-slate-400 font-semibold">Date of Supply: {selectedOrder.date}</p>
                </div>

              </div>

              {/* Billing Address Coordinates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-xs leading-relaxed">
                <div>
                  <h4 className="font-bold text-slate-400 uppercase tracking-wider mb-2">Billed To (Customer Details)</h4>
                  <div className="space-y-1">
                    <p className="font-extrabold text-slate-800 text-sm">{selectedOrder.customer.name}</p>
                    <p className="text-slate-500">{selectedOrder.customer.address}</p>
                    <p className="text-slate-500">{selectedOrder.customer.city}, {selectedOrder.customer.state} - {selectedOrder.customer.zip}</p>
                    <p className="text-slate-500">Mobile: {selectedOrder.customer.mobile}</p>
                  </div>
                </div>
                
                <div className="text-left sm:text-right">
                  <h4 className="font-bold text-slate-400 uppercase tracking-wider mb-2">Transaction Details</h4>
                  <div className="space-y-1">
                    <p className="text-slate-500"><strong className="text-slate-700">Payment Gateway:</strong> {selectedOrder.paymentGateway}</p>
                    <p className="text-slate-500"><strong className="text-slate-700">Payment Status:</strong> {selectedOrder.paymentStatus}</p>
                    <p className="text-slate-500"><strong className="text-slate-700">Fulfillment Method:</strong> Standard Parcel Courier</p>
                  </div>
                </div>
              </div>

              {/* Itemized Table */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <table className="w-full text-xs text-slate-700">
                  <thead className="bg-slate-50 border-b border-slate-200 font-bold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="px-4 py-3 text-left">Item Name</th>
                      <th className="px-4 py-3 text-center">Unit Price</th>
                      <th className="px-4 py-3 text-center">Qty</th>
                      <th className="px-4 py-3 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {selectedOrder.items.map((item, idx) => (
                      <tr key={idx} className="font-medium">
                        <td className="px-4 py-3 font-bold text-slate-800">{item.name}</td>
                        <td className="px-4 py-3 text-center">₹{item.price}</td>
                        <td className="px-4 py-3 text-center">{item.quantity}</td>
                        <td className="px-4 py-3 text-right font-bold">₹{item.price * item.quantity}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pricing Math */}
              <div className="flex justify-end text-xs sm:text-sm">
                <div className="w-64 space-y-2.5">
                  <div className="flex justify-between text-slate-500">
                    <span>Taxable Value (Subtotal)</span>
                    <span className="font-semibold text-slate-800">₹{selectedOrder.summary.subtotal.toFixed(2)}</span>
                  </div>
                  {selectedOrder.summary.discount > 0 && (
                    <div className="flex justify-between text-teal-600 font-bold">
                      <span>Promo Coupon Discount</span>
                      <span>- ₹{selectedOrder.summary.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-500">
                    <span>Shipping Charges</span>
                    <span>{selectedOrder.summary.delivery === 0 ? 'FREE' : `₹${selectedOrder.summary.delivery.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2 border-t border-slate-200 text-sm font-bold text-slate-800">
                    <span>Grand Total Paid</span>
                    <span className="text-xl font-black text-teal-950">₹{selectedOrder.summary.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Signature & declaration */}
              <div className="flex flex-col sm:flex-row justify-between items-end gap-6 pt-6 border-t border-slate-150 text-[10px] text-slate-400">
                <p className="max-w-md leading-relaxed">
                  <strong>Declaration:</strong> This is a digitally generated tax receipt under Section 31 of GST guidelines. Goods represent quality imitation and fashion jewellery. Subject to Patan Jurisdiction.
                </p>
                <div className="text-center w-40 border-t border-slate-350 pt-2 font-semibold text-slate-700">
                  Authorized Signatory <span className="block text-[8px] text-slate-400 font-medium mt-1">PAYAL NOVELTY</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </AdminSidebar>
  );
}
