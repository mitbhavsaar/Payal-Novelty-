import mongoose from 'mongoose';

const festivalSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  theme: { type: String, required: true },
  coupon: { type: String, default: '' },
  greeting: { type: String, default: '' },
  particleType: { 
    type: String, 
    enum: ['marigold', 'sparkle', 'snowflake', 'heart', 'confetti', 'peacock'], 
    default: 'confetti' 
  },
  startDate: { type: String, required: true }, // YYYY-MM-DD
  endDate: { type: String, required: true },   // YYYY-MM-DD
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

// Optimize active festival search queries
festivalSchema.index({ startDate: 1, endDate: 1, isActive: 1 });

// Configure virtual id
festivalSchema.virtual('virtualId').get(function() {
  return this._id.toHexString();
});

festivalSchema.set('toJSON', {
  virtuals: true,
  transform: function (doc, ret) {
    delete ret._id;
    delete ret.__v;
    return ret;
  }
});

const Festival = mongoose.model('Festival', festivalSchema);
export default Festival;
