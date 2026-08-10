import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  user: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  date: { type: String, default: () => new Date().toISOString().split('T')[0] }
});

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  rating: { type: Number, default: 5.0 },
  reviewsCount: { type: Number, default: 0 },
  stock: { type: Number, default: 0 },
  images: [{ type: String, required: true }],
  description: { type: String, required: true },
  benefits: [{ type: String }],
  ingredients: { type: String },
  usage: { type: String },
  reviews: [reviewSchema]
}, {
  timestamps: true
});

// Optimize category-based query filtering and sorting by creation date
productSchema.index({ category: 1, createdAt: -1 });

// Configure mongoose to convert _id to id in JSON output
productSchema.virtual('id').get(function() {
  return this._id.toHexString();
});

productSchema.set('toJSON', {
  virtuals: true,
  transform: function (doc, ret) {
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

const Product = mongoose.model('Product', productSchema);
export default Product;
