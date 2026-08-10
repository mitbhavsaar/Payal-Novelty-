import React, { useContext, useState } from 'react';
import { StoreContext } from '../../context/StoreContext';
import AdminSidebar from '../../components/AdminSidebar';
import { Plus, Edit2, Trash2, X, AlertTriangle, Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminProducts() {
  const { products, addProduct, updateProduct, deleteProduct } = useContext(StoreContext);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Form Fields State
  const [formData, setFormData] = useState({
    name: '',
    category: 'ACE+',
    price: '',
    originalPrice: '',
    stock: '',
    description: '',
    benefits: '',
    ingredients: '',
    usage: ''
  });

  // File Upload States
  const [imageFiles, setImageFiles] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);

  const categories = ['ACE+', 'Skin Care', 'Hair Care'];

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'ACE+',
      price: '',
      originalPrice: '',
      stock: '',
      description: '',
      benefits: '',
      ingredients: '',
      usage: ''
    });
    imagePreviews.forEach(url => URL.revokeObjectURL(url));
    setImageFiles([]);
    setImagePreviews([]);
  };

  // Open Edit Modal & Populate Form
  const handleOpenEdit = (product) => {
    setSelectedProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      originalPrice: product.originalPrice ? product.originalPrice.toString() : '',
      stock: product.stock.toString(),
      description: product.description,
      benefits: product.benefits.join('\n'), // split benefits by line breaks
      ingredients: product.ingredients,
      usage: product.usage
    });
    setShowEditModal(true);
  };

  // Handlers
  const handleFormInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    if (files.length > 5) {
      toast.error('You can upload a maximum of 5 images.');
      return;
    }

    // Revoke old previews to prevent memory leaks
    imagePreviews.forEach(url => URL.revokeObjectURL(url));

    const newPreviews = files.map(file => URL.createObjectURL(file));
    setImageFiles(files);
    setImagePreviews(newPreviews);
  };

  const validateForm = () => {
    if (!formData.name || !formData.price || !formData.stock || !formData.description) {
      toast.error('Product Name, Price, Stock level, and Description are required!');
      return false;
    }
    if (Number(formData.price) <= 0 || Number(formData.stock) < 0) {
      toast.error('Price must be greater than 0, and Stock cannot be negative.');
      return false;
    }
    return true;
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Parse benefits lines into array
    const benefitsArr = formData.benefits.split('\n').filter(line => line.trim() !== '');

    const payformData = new FormData();
    payformData.append('name', formData.name);
    payformData.append('category', formData.category);
    payformData.append('price', formData.price);
    payformData.append('originalPrice', formData.originalPrice || formData.price);
    payformData.append('stock', formData.stock);
    payformData.append('description', formData.description);
    payformData.append('ingredients', formData.ingredients || 'Standard botanical blend');
    payformData.append('usage', formData.usage || 'Consume according to health professional recommendation.');
    
    payformData.append('benefits', JSON.stringify(benefitsArr.length > 0 ? benefitsArr : ['Premium organic ingredients']));

    if (imageFiles.length > 0) {
      imageFiles.forEach(file => {
        payformData.append('images', file);
      });
    }

    addProduct(payformData);
    setShowAddModal(false);
    resetForm();
    toast.success('New product registered successfully!');
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!validateForm() || !selectedProduct) return;

    const benefitsArr = formData.benefits.split('\n').filter(line => line.trim() !== '');

    const payformData = new FormData();
    payformData.append('name', formData.name);
    payformData.append('category', formData.category);
    payformData.append('price', formData.price);
    payformData.append('originalPrice', formData.originalPrice || formData.price);
    payformData.append('stock', formData.stock);
    payformData.append('description', formData.description);
    payformData.append('ingredients', formData.ingredients);
    payformData.append('usage', formData.usage);
    payformData.append('benefits', JSON.stringify(benefitsArr.length > 0 ? benefitsArr : ['Premium organic ingredients']));

    if (imageFiles.length > 0) {
      imageFiles.forEach(file => {
        payformData.append('images', file);
      });
    } else {
      selectedProduct.images.forEach(url => {
        payformData.append('images', url);
      });
    }

    updateProduct(selectedProduct.id, payformData);
    setShowEditModal(false);
    setSelectedProduct(null);
    resetForm();
    toast.success('Product details updated successfully!');
  };

  const handleDelete = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      deleteProduct(id);
      toast.success('Product deleted.');
    }
  };

  return (
    <AdminSidebar>
      <div className="space-y-6">
        
        {/* Header Title */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-teal-950 m-0">Products Inventory</h1>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">Manage active listings, configure pricing tags, and adjust stock counts.</p>
          </div>
          <button
            onClick={() => { resetForm(); setShowAddModal(true); }}
            className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl text-xs sm:text-sm transition shadow-lg shadow-teal-600/10 flex items-center gap-1.5"
          >
            <Plus size={16} /> Add New Product
          </button>
        </div>

        {/* Products Table Card */}
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-slate-700">
              
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-6 py-4">Thumbnail</th>
                  <th className="px-6 py-4">Product Name</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Price</th>
                  <th className="px-6 py-4 text-center">Stock Level</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {products.map((p) => {
                  const isLowStock = p.stock > 0 && p.stock <= 5;
                  const isOutOfStock = p.stock === 0;

                  return (
                    <tr key={p.id} className="hover:bg-slate-50/50 transition duration-150">
                      
                      {/* Image Thumbnail */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          className="w-12 h-12 rounded-xl object-cover border border-slate-100"
                        />
                      </td>

                      {/* Name & ID */}
                      <td className="px-6 py-4 font-bold text-teal-950">
                        <span>{p.name}</span>
                        <span className="block text-[10px] text-slate-400 font-medium">{p.id}</span>
                      </td>

                      {/* Category */}
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="bg-slate-100 text-slate-700 font-bold text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full">
                          {p.category}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="px-6 py-4 whitespace-nowrap font-extrabold text-slate-800">
                        ₹{p.price}
                        {p.originalPrice > p.price && (
                          <span className="block text-[10px] text-slate-400 font-semibold line-through">₹{p.originalPrice}</span>
                        )}
                      </td>

                      {/* Stock Level */}
                      <td className="px-6 py-4 text-center whitespace-nowrap">
                        <div className="flex flex-col items-center justify-center">
                          <span className={`font-black text-sm ${
                            isOutOfStock ? 'text-rose-600' :
                            isLowStock ? 'text-amber-500' : 'text-teal-600'
                          }`}>
                            {p.stock}
                          </span>
                          
                          {isOutOfStock && (
                            <span className="text-[8px] text-rose-500 font-bold uppercase tracking-wider flex items-center gap-0.5">
                              <AlertTriangle size={8} /> Out of Stock
                            </span>
                          )}
                          {isLowStock && (
                            <span className="text-[8px] text-amber-500 font-bold uppercase tracking-wider flex items-center gap-0.5 animate-pulse">
                              <AlertTriangle size={8} /> Low Stock
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleOpenEdit(p)}
                            className="p-2 text-slate-500 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition"
                            aria-label="Edit details"
                          >
                            <Edit2 size={15} />
                          </button>
                          <button
                            onClick={() => handleDelete(p.id, p.name)}
                            className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
                            aria-label="Delete product"
                          >
                            <Trash2 size={15} />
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

      {/* ADD / EDIT PRODUCT MODAL FRAME */}
      {(showAddModal || showEditModal) && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col justify-between">
            
            {/* Modal Header */}
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h3 className="font-extrabold text-teal-950 text-base sm:text-lg m-0">
                {showAddModal ? 'Register New Product' : 'Modify Product Specifications'}
              </h3>
              <button
                onClick={() => { setShowAddModal(false); setShowEditModal(false); setSelectedProduct(null); }}
                className="p-1.5 hover:bg-slate-200 rounded-lg transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Form Content */}
            <form onSubmit={showAddModal ? handleAddSubmit : handleEditSubmit} className="p-6 overflow-y-auto space-y-4 text-left">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Product Name */}
                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Product Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormInputChange}
                    placeholder="e.g. American Diamond Choker Necklace Set"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs font-semibold text-slate-800"
                    required
                  />
                </div>

                {/* Category */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Product Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleFormInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs font-bold text-slate-700"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Stock level */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Stock Inventory Level</label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleFormInputChange}
                    placeholder="e.g. 50"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs text-slate-800"
                    required
                  />
                </div>

                {/* Price */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Sale Price (₹)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleFormInputChange}
                    placeholder="e.g. 599"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs text-slate-800"
                    required
                  />
                </div>

                {/* Original Price */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Original MSRP Price (₹)</label>
                  <input
                    type="number"
                    name="originalPrice"
                    value={formData.originalPrice}
                    onChange={handleFormInputChange}
                    placeholder="e.g. 799"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs text-slate-800"
                  />
                </div>

                {/* Product Images File Picker */}
                <div className="space-y-2 col-span-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Product Images</label>
                  
                  {/* Image Preview Area */}
                  {((showEditModal && !imageFiles.length && selectedProduct?.images?.length) || imagePreviews.length > 0) && (
                    <div className="flex flex-wrap gap-3 p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                      {imagePreviews.length > 0 ? (
                        imagePreviews.map((url, index) => (
                          <div key={index} className="relative w-20 h-20 rounded-xl overflow-hidden border border-teal-200 shadow-sm group">
                            <img src={url} alt={`Preview ${index}`} className="w-full h-full object-cover" />
                            <span className="absolute top-1 left-1 bg-teal-600 text-white text-[8px] px-1 py-0.5 rounded font-black">NEW</span>
                          </div>
                        ))
                      ) : (
                        selectedProduct?.images?.map((url, index) => (
                          <div key={index} className="relative w-20 h-20 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                            <img src={url} alt={`Existing ${index}`} className="w-full h-full object-cover" />
                            <span className="absolute top-1 left-1 bg-slate-600 text-white text-[8px] px-1 py-0.5 rounded font-bold">CURRENT</span>
                          </div>
                        ))
                      )}
                    </div>
                  )}

                  {/* Drag and Drop zone */}
                  <div className="relative border-2 border-dashed border-slate-200 hover:border-teal-500 rounded-2xl p-6 transition flex flex-col items-center justify-center bg-slate-50/50 hover:bg-teal-50/10 cursor-pointer group">
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="text-center space-y-1">
                      <ImageIcon className="w-8 h-8 text-slate-400 group-hover:text-teal-600 mx-auto transition" />
                      <p className="text-xs font-bold text-slate-600 group-hover:text-teal-950 transition">
                        Drag & drop product images, or <span className="text-teal-600 hover:underline">browse files</span>
                      </p>
                      <p className="text-[10px] text-slate-400 font-medium">Supports JPG, PNG, WEBP or GIF (max 5 files)</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Product Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleFormInputChange}
                    placeholder="Enter complete clinical product description"
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs resize-none text-slate-800"
                    required
                  />
                </div>

                {/* Benefits */}
                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">Key Benefits (one per line)</label>
                  <textarea
                    name="benefits"
                    value={formData.benefits}
                    onChange={handleFormInputChange}
                    placeholder="e.g. Decreases daily cortisol levels by 44%&#10;Improves sleep efficiency and deep sleep patterns"
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs resize-none text-slate-800"
                  />
                </div>

                {/* Ingredients */}
                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Active Ingredients</label>
                  <input
                    type="text"
                    name="ingredients"
                    value={formData.ingredients}
                    onChange={handleFormInputChange}
                    placeholder="e.g. Ashwagandha Root Extract 600mg, Piperine 5mg"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs text-slate-800"
                  />
                </div>

                {/* Usage */}
                <div className="space-y-1.5 col-span-2">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Usage & dosage instructions</label>
                  <input
                    type="text"
                    name="usage"
                    value={formData.usage}
                    onChange={handleFormInputChange}
                    placeholder="e.g. Take 1 capsule twice daily with milk or warm water."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-teal-500 focus:outline-none rounded-xl text-xs text-slate-800"
                  />
                </div>

              </div>

              {/* Action buttons */}
              <div className="pt-4 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => { setShowAddModal(false); setShowEditModal(false); setSelectedProduct(null); }}
                  className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl text-xs transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-2xl text-xs transition shadow-lg shadow-teal-600/10"
                >
                  {showAddModal ? 'Register Product' : 'Save Changes'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </AdminSidebar>
  );
}
