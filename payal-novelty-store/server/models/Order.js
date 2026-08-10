import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  productId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true }
});

const orderSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // Order tracking ID (e.g. LJO-1234)
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', default: null },
  customer: {
    name: { type: String, required: true },
    email: { type: String, required: true },
    mobile: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zip: { type: String, required: true }
  },
  items: [orderItemSchema],
  summary: {
    subtotal: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    delivery: { type: Number, default: 0 },
    total: { type: Number, required: true }
  },
  paymentMethod: { type: String, required: true },
  paymentGateway: { type: String, default: 'COD' },
  paymentStatus: { 
    type: String, 
    default: 'Pending', 
    enum: ['Pending', 'Paid', 'Failed', 'Refunded'] 
  },
  orderStatus: { 
    type: String, 
    default: 'Pending', 
    enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'] 
  },
  date: { type: String, default: () => new Date().toISOString().split('T')[0] }
}, {
  timestamps: true
});

// Optimize order fetching query by customerId and creation date sorting
orderSchema.index({ customerId: 1, createdAt: -1 });

orderSchema.set('toJSON', {
  transform: function (doc, ret) {
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

const Order = mongoose.model('Order', orderSchema);
export default Order;
