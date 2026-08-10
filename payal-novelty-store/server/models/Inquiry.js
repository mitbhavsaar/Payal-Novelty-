import mongoose from 'mongoose';

const inquirySchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  companyName: { type: String, required: true },
  mobile: { type: String, required: true },
  email: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  productRequirement: { type: String, required: true },
  quantity: { type: Number, required: true },
  status: { 
    type: String, 
    default: 'New', 
    enum: ['New', 'In Discussion', 'Approved', 'Rejected'] 
  },
  date: { type: String, default: () => new Date().toISOString().split('T')[0] }
}, {
  timestamps: true
});

// Optimize inquiry queries filtered by status and sorted by date
inquirySchema.index({ status: 1, createdAt: -1 });

inquirySchema.virtual('id').get(function() {
  return this._id.toHexString();
});

inquirySchema.set('toJSON', {
  virtuals: true,
  transform: function (doc, ret) {
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

const Inquiry = mongoose.model('Inquiry', inquirySchema);
export default Inquiry;
