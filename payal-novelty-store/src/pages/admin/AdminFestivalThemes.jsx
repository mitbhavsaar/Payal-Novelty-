import React, { useContext, useState, useEffect } from 'react';
import { StoreContext } from '../../context/StoreContext';
import AdminSidebar from '../../components/AdminSidebar';
import { Edit2, Save, Calendar, Sparkles, Sliders, Check, AlertTriangle, X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminFestivalThemes() {
  const {
    festivals,
    festivalSettings,
    updateFestivalSettings,
    updateFestival,
    fetchFestivals
  } = useContext(StoreContext);

  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedFestival, setSelectedFestival] = useState(null);
  const [globalLoading, setGlobalLoading] = useState(false);

  // Global Settings Form States
  const [autoEnabled, setAutoEnabled] = useState(true);
  const [forcedFestival, setForcedFestival] = useState('');

  // Festival Edit Form States
  const [editFormData, setEditFormData] = useState({
    name: '',
    startDate: '',
    endDate: '',
    coupon: '',
    greeting: '',
    particleType: 'confetti',
    isActive: true
  });

  // Sync state with settings context
  useEffect(() => {
    if (festivalSettings) {
      setAutoEnabled(festivalSettings.autoEnabled);
      setForcedFestival(festivalSettings.forcedFestival || '');
    }
  }, [festivalSettings]);

  const handleGlobalSave = async () => {
    setGlobalLoading(true);
    try {
      await updateFestivalSettings({
        autoEnabled,
        forcedFestival: forcedFestival === '' ? null : forcedFestival
      });
      toast.success('Global festival settings updated!');
    } catch (err) {
      toast.error('Failed to save settings: ' + err.message);
    } finally {
      setGlobalLoading(false);
    }
  };

  const handleOpenEdit = (fest) => {
    setSelectedFestival(fest);
    setEditFormData({
      name: fest.name,
      startDate: fest.startDate,
      endDate: fest.endDate,
      coupon: fest.coupon || '',
      greeting: fest.greeting || '',
      particleType: fest.particleType || 'confetti',
      isActive: fest.isActive
    });
    setShowEditModal(true);
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFestival) return;

    try {
      await updateFestival(selectedFestival.id, {
        startDate: editFormData.startDate,
        endDate: editFormData.endDate,
        coupon: editFormData.coupon,
        greeting: editFormData.greeting,
        particleType: editFormData.particleType,
        isActive: editFormData.isActive
      });
      setShowEditModal(false);
      setSelectedFestival(null);
      toast.success(`${editFormData.name} configurations updated successfully!`);
    } catch (err) {
      toast.error('Failed to update: ' + err.message);
    }
  };

  const particleTypes = ['marigold', 'sparkle', 'snowflake', 'heart', 'confetti', 'peacock'];

  return (
    <AdminSidebar>
      <div className="space-y-6">
        
        {/* Header Title */}
        <div>
          <h1 className="text-3xl font-extrabold text-teal-950 m-0">Festival Themes Configuration</h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-1">
            Manage automated, calendar-aware theme transitions or manually simulate festival themes for the store interface.
          </p>
        </div>

        {/* Global Controls Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm lg:col-span-2 space-y-5">
            <h2 className="text-lg font-extrabold text-teal-950 flex items-center gap-2 m-0 border-b border-slate-100 pb-3">
              <Sliders className="w-5 h-5 text-teal-600" />
              Global Settings
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Auto Switcher Switch */}
              <div className="flex items-start justify-between p-4 bg-slate-50 rounded-2xl border border-slate-150">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Automatic Switching</span>
                  <p className="text-slate-500 text-[10px] sm:text-xs leading-relaxed pr-2">
                    Enable automatic theme swapping based on seasonal date ranges defined below.
                  </p>
                </div>
                <button
                  onClick={() => setAutoEnabled(!autoEnabled)}
                  className={`w-12 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none flex ${
                    autoEnabled ? 'bg-teal-600 justify-end' : 'bg-slate-350 justify-start'
                  }`}
                >
                  <span className="w-5 h-5 bg-white rounded-full shadow-md" />
                </button>
              </div>

              {/* Force Override Simulation Dropdown */}
              <div className="space-y-1.5 p-4 bg-slate-50 rounded-2xl border border-slate-150 flex flex-col justify-center">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Force Simulation Override</label>
                <select
                  value={forcedFestival}
                  onChange={(e) => setForcedFestival(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs font-bold text-slate-800"
                >
                  <option value="">None (Run Automatically)</option>
                  {festivals.map(fest => (
                    <option key={fest.id} value={fest.id}>
                      Force: {fest.name} ({fest.theme})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-100">
              <button
                onClick={handleGlobalSave}
                disabled={globalLoading}
                className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl text-xs sm:text-sm transition shadow-lg shadow-teal-600/10 flex items-center gap-1.5 disabled:opacity-50"
              >
                <Save className="w-4 h-4" /> Save Global Configuration
              </button>
            </div>
          </div>

          {/* Quick Stats / Info card */}
          <div className="bg-gradient-to-br from-teal-900 to-teal-950 text-white rounded-3xl p-6 shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute right-0 bottom-0 opacity-10 translate-x-1/4 translate-y-1/4">
              <Sparkles className="w-48 h-48 text-white" />
            </div>

            <div className="space-y-3 relative z-10">
              <span className="px-2.5 py-1 bg-white/20 text-white rounded-lg text-[9px] font-black uppercase tracking-widest">
                Active Theme Status
              </span>
              
              {/* Show which festival is active */}
              {festivals.some(f => f.id === forcedFestival) ? (
                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold m-0 text-amber-300">Forced Simulation</h3>
                  <p className="text-white/80 text-xs leading-relaxed">
                    The theme is locked to <strong>{festivals.find(f => f.id === forcedFestival)?.name}</strong> for all customers, ignoring calendar dates.
                  </p>
                </div>
              ) : festivals.find(f => {
                const today = new Date().toISOString().split('T')[0];
                return f.isActive && today >= f.startDate && today <= f.endDate;
              }) ? (
                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold m-0 text-emerald-300">Calendar Active</h3>
                  <p className="text-white/80 text-xs leading-relaxed">
                    Theme <strong>{festivals.find(f => {
                      const today = new Date().toISOString().split('T')[0];
                      return f.isActive && today >= f.startDate && today <= f.endDate;
                    })?.name}</strong> is currently live based on the date range.
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  <h3 className="text-xl font-extrabold m-0 text-white/90">Standard Theme Active</h3>
                  <p className="text-white/70 text-xs leading-relaxed">
                    No festival is currently active. The standard site themes (e.g. Royal Gold, Rose Gold) are available.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-8 border-t border-white/10 pt-4 text-xs text-white/60 relative z-10">
              Check out the client homepage to verify visual animations and banners.
            </div>
          </div>
        </div>

        {/* Festivals List Table / Cards */}
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
          <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
            <h2 className="text-base font-extrabold text-teal-950 m-0">2026 Festival Calendar Schedule</h2>
            <button
              onClick={fetchFestivals}
              className="px-3 py-1.5 hover:bg-slate-200 text-teal-900 border border-slate-300 font-bold rounded-xl text-xs transition"
            >
              Sync Calendar
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-slate-700">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-6 py-4 text-left">Festival Name</th>
                  <th className="px-6 py-4 text-left">CSS Theme Name</th>
                  <th className="px-6 py-4 text-left">Date Schedule (2026)</th>
                  <th className="px-6 py-4 text-left">Promo Coupon</th>
                  <th className="px-6 py-4 text-left">Particle Type</th>
                  <th className="px-6 py-4 text-center">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {festivals.map(fest => {
                  const todayStr = new Date().toISOString().split('T')[0];
                  const isCurrent = todayStr >= fest.startDate && todayStr <= fest.endDate && fest.isActive;

                  return (
                    <tr key={fest.id} className={`hover:bg-slate-50/50 transition duration-150 ${isCurrent ? 'bg-emerald-50/10' : ''}`}>
                      <td className="px-6 py-4 font-bold text-teal-950">
                        <div className="flex items-center gap-1.5">
                          {fest.name}
                          {isCurrent && (
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                          )}
                        </div>
                        <span className="block text-[9px] text-slate-400 font-medium">ID: {fest.id}</span>
                      </td>
                      <td className="px-6 py-4 text-slate-600 font-mono text-[11px]">{fest.theme}</td>
                      <td className="px-6 py-4 text-slate-700">
                        <div className="flex items-center gap-1 text-slate-800">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          {fest.startDate} to {fest.endDate}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {fest.coupon ? (
                          <span className="bg-teal-50 text-teal-800 border border-teal-200/50 font-black px-2 py-0.5 rounded text-[10px]">
                            {fest.coupon}
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[10px]">No coupon</span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-slate-100 text-slate-800 px-2 py-0.5 rounded font-bold capitalize text-[10px]">
                          {fest.particleType}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider ${
                          fest.isActive ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                        }`}>
                          {fest.isActive ? 'Active' : 'Disabled'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => handleOpenEdit(fest)}
                          className="p-2 text-slate-500 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition"
                          aria-label="Edit Configuration"
                        >
                          <Edit2 size={15} />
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

      {/* EDIT FESTIVAL MODAL */}
      {showEditModal && selectedFestival && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col">
            
            {/* Header */}
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-extrabold text-teal-950 text-base sm:text-lg m-0">
                Configure: {selectedFestival.name}
              </h3>
              <button
                onClick={() => { setShowEditModal(false); setSelectedFestival(null); }}
                className="p-1.5 hover:bg-slate-200 rounded-lg transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleEditSubmit} className="p-6 space-y-4 text-left">
              
              <div className="grid grid-cols-2 gap-4">
                
                {/* Start Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Start Date</label>
                  <input
                    type="date"
                    value={editFormData.startDate}
                    onChange={(e) => setEditFormData({ ...editFormData, startDate: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs text-slate-800"
                    required
                  />
                </div>

                {/* End Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">End Date</label>
                  <input
                    type="date"
                    value={editFormData.endDate}
                    onChange={(e) => setEditFormData({ ...editFormData, endDate: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs text-slate-800"
                    required
                  />
                </div>

                {/* Coupon Code */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Discount Coupon</label>
                  <input
                    type="text"
                    value={editFormData.coupon}
                    onChange={(e) => setEditFormData({ ...editFormData, coupon: e.target.value.toUpperCase() })}
                    placeholder="e.g. DIWALI20"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs font-bold text-slate-800"
                  />
                </div>

                {/* Particle Effect Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Floating Particle Effect</label>
                  <select
                    value={editFormData.particleType}
                    onChange={(e) => setEditFormData({ ...editFormData, particleType: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs font-bold text-slate-800"
                  >
                    {particleTypes.map(type => (
                      <option key={type} value={type}>{type.toUpperCase()}</option>
                    ))}
                  </select>
                </div>

                {/* Greeting Text */}
                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Greeting Banner Message</label>
                  <textarea
                    value={editFormData.greeting}
                    onChange={(e) => setEditFormData({ ...editFormData, greeting: e.target.value })}
                    placeholder="Enter welcome promotional message for banner..."
                    rows={3}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs text-slate-800 resize-none leading-relaxed"
                  />
                </div>

                {/* Switch Toggle for active status */}
                <div className="col-span-2 flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                  <div className="space-y-0.5">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Festival Enabled</span>
                    <p className="text-slate-500 text-[10px] m-0">If disabled, this theme will not automatically trigger.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditFormData({ ...editFormData, isActive: !editFormData.isActive })}
                    className={`w-12 h-6 rounded-full p-0.5 transition-colors duration-200 focus:outline-none flex ${
                      editFormData.isActive ? 'bg-teal-600 justify-end' : 'bg-slate-350 justify-start'
                    }`}
                  >
                    <span className="w-5 h-5 bg-white rounded-full shadow-md" />
                  </button>
                </div>

              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => { setShowEditModal(false); setSelectedFestival(null); }}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl text-xs transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl text-xs transition shadow-lg shadow-teal-600/10"
                >
                  Save Modifications
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </AdminSidebar>
  );
}
